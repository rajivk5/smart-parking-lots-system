const { expect } = require("chai");
const { request, app, createLot, createFloor, createSpot, configureFee } = require("../helpers");
const ParkingSpot = require("../../src/modules/parking-spot/parkingSpot.model");
const ParkingLot = require("../../src/modules/parking-lot/parkingLot.model");
const ParkingTicket = require("../../src/modules/parking-ticket/parkingTicket.model");

describe("Parking Operations API", function () {
  let lot;
  let floor;

  beforeEach(async function () {
    lot = await createLot();
    floor = await createFloor(lot._id);
    await createSpot(lot._id, floor._id, { spotNumber: "CAR-001", spotType: "CAR" });
    await configureFee({ vehicleType: "CAR", hourlyRate: 30, dailyRate: 300 });
  });

  it("checks in a vehicle and allocates a spot", async function () {
    const res = await request(app).post("/api/v1/parking/check-in").send({
      vehicleNumber: "UP16AB1234", vehicleType: "CAR", parkingLotId: lot._id
    });
    expect(res.status).to.equal(201);
    expect(res.body.data.status).to.equal("ACTIVE");
    expect(res.body.data.ticketNumber).to.be.a("string");
    const spot = await ParkingSpot.findById(res.body.data.parkingSpotId._id);
    expect(spot.status).to.equal("OCCUPIED");
  });

  it("prevents a second active ticket for the same vehicle", async function () {
    const payload = { vehicleNumber: "UP16AB1234", vehicleType: "CAR", parkingLotId: lot._id };
    await request(app).post("/api/v1/parking/check-in").send(payload);
    const res = await request(app).post("/api/v1/parking/check-in").send(payload);
    expect(res.status).to.equal(409);
  });

  it("rejects check-in when no compatible spot is available", async function () {
    const res = await request(app).post("/api/v1/parking/check-in").send({
      vehicleNumber: "UP16AB5678", vehicleType: "BUS", parkingLotId: lot._id
    });
    expect(res.status).to.equal(409);
  });

  it("checks out a vehicle, completes ticket and releases spot", async function () {
    const checkedIn = await request(app).post("/api/v1/parking/check-in").send({
      vehicleNumber: "UP16AB1234", vehicleType: "CAR", parkingLotId: lot._id
    });
    const ticketNumber = checkedIn.body.data.ticketNumber;

    const res = await request(app).post("/api/v1/parking/check-out")
      .send({ ticketNumber });

    expect(res.status).to.equal(200);
    expect(res.body.data.status).to.equal("COMPLETED");
    expect(res.body.data.paymentStatus).to.equal("PAID");

    const spot = await ParkingSpot.findById(checkedIn.body.data.parkingSpotId._id);
    expect(spot.status).to.equal("AVAILABLE");
    const updatedLot = await ParkingLot.findById(lot._id);
    expect(updatedLot.availableSpots).to.equal(1);
  });

  it("rejects checkout for an unknown ticket", async function () {
    const res = await request(app).post("/api/v1/parking/check-out")
      .send({ ticketNumber: "NOT-A-REAL-TICKET" });
    expect(res.status).to.equal(404);
  });

  it("retrieves tickets", async function () {
    await request(app).post("/api/v1/parking/check-in").send({
      vehicleNumber: "UP16AB1234", vehicleType: "CAR", parkingLotId: lot._id
    });
    const res = await request(app).get("/api/v1/parking/tickets");
    expect(res.status).to.equal(200);
    expect(res.body.data).to.have.length(1);
  });

  it("retrieves a ticket by ticket number", async function () {
    const created = await request(app).post("/api/v1/parking/check-in").send({
      vehicleNumber: "UP16AB1234", vehicleType: "CAR", parkingLotId: lot._id
    });
    const res = await request(app)
      .get(`/api/v1/parking/tickets/${created.body.data.ticketNumber}`);
    expect(res.status).to.equal(200);
    expect(res.body.data.ticketNumber).to.equal(created.body.data.ticketNumber);
  });

  it("rolls back check-in when no matching spot exists", async function () {
    const res = await request(app).post("/api/v1/parking/check-in").send({
      vehicleNumber: "UP16AB9999", vehicleType: "BUS", parkingLotId: lot._id
    });
    expect(res.status).to.equal(409);
    const ticketCount = await ParkingTicket.countDocuments();
    expect(ticketCount).to.equal(0);
  });
});
