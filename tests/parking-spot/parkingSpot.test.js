const { expect } = require("chai");
const { request, app, createLot, createFloor, createSpot } = require("../helpers");
const ParkingLot = require("../../src/modules/parking-lot/parkingLot.model");

describe("Parking Spot API", function () {
  let lot;
  let floor;

  beforeEach(async function () {
    lot = await createLot();
    floor = await createFloor(lot._id);
  });

  it("creates a parking spot and synchronizes available count", async function () {
    const spot = await createSpot(lot._id, floor._id);
    expect(spot.status).to.equal("AVAILABLE");
    const updatedLot = await ParkingLot.findById(lot._id);
    expect(updatedLot.availableSpots).to.equal(1);
  });

  it("bulk creates parking spots", async function () {
    const res = await request(app).post("/api/v1/parking-spots/bulk").send({
      parkingLotId: lot._id,
      parkingFloorId: floor._id,
      spots: [
        { spotNumber: "C-001", spotType: "CAR" },
        { spotNumber: "C-002", spotType: "CAR" }
      ]
    });
    expect(res.status).to.equal(201);
    expect(res.body.count).to.equal(2);
  });

  it("rejects duplicate spot numbers on the same floor", async function () {
    await createSpot(lot._id, floor._id);
    const res = await request(app).post("/api/v1/parking-spots").send({
      parkingLotId: lot._id, parkingFloorId: floor._id,
      spotNumber: "A-001", spotType: "CAR"
    });
    expect(res.status).to.equal(409);
  });

  it("lists and filters parking spots", async function () {
    await createSpot(lot._id, floor._id);
    const res = await request(app).get(`/api/v1/parking-spots?parkingLotId=${lot._id}&status=AVAILABLE`);
    expect(res.status).to.equal(200);
    expect(res.body.data).to.have.length(1);
  });

  it("returns availability grouped by spot type and status", async function () {
    await createSpot(lot._id, floor._id);
    const res = await request(app).get(`/api/v1/parking-spots/availability?parkingLotId=${lot._id}`);
    expect(res.status).to.equal(200);
    expect(res.body.data).to.deep.include({
      _id: { spotType: "CAR", status: "AVAILABLE" }, count: 1
    });
  });

  it("updates an available spot to maintenance and synchronizes count", async function () {
    const spot = await createSpot(lot._id, floor._id);
    const res = await request(app).patch(`/api/v1/parking-spots/${spot._id}`)
      .send({ status: "MAINTENANCE" });
    expect(res.status).to.equal(200);
    const updatedLot = await ParkingLot.findById(lot._id);
    expect(updatedLot.availableSpots).to.equal(0);
  });

  it("rejects spot creation beyond parking lot capacity", async function () {
    const smallLot = await createLot({
      parkingLotCode: "PL-SMALL-01", totalSpots: 1, availableSpots: 0
    });
    const smallFloor = await createFloor(smallLot._id);
    await createSpot(smallLot._id, smallFloor._id, { spotNumber: "S-001" });
    const res = await request(app).post("/api/v1/parking-spots").send({
      parkingLotId: smallLot._id, parkingFloorId: smallFloor._id,
      spotNumber: "S-002", spotType: "CAR"
    });
    expect(res.status).to.equal(409);
  });
});
