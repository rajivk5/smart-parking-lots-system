const { expect } = require("chai");
const { request, app, createLot } = require("../helpers");

describe("Parking Floor API", function () {
  let lot;

  beforeEach(async function () {
    lot = await createLot();
  });

  it("creates a floor", async function () {
    const res = await request(app).post("/api/v1/parking-floors").send({
      parkingLotId: lot._id, floorNumber: 0, floorName: "Ground Floor"
    });
    expect(res.status).to.equal(201);
    expect(res.body.data.floorName).to.equal("Ground Floor");
  });

  it("rejects duplicate floor numbers in the same lot", async function () {
    const payload = { parkingLotId: lot._id, floorNumber: 0, floorName: "Ground Floor" };
    await request(app).post("/api/v1/parking-floors").send(payload);
    const res = await request(app).post("/api/v1/parking-floors")
      .send({ ...payload, floorName: "Duplicate Floor" });
    expect(res.status).to.equal(409);
  });

  it("rejects a floor number outside the lot floor range", async function () {
    const res = await request(app).post("/api/v1/parking-floors").send({
      parkingLotId: lot._id, floorNumber: 4, floorName: "Invalid Floor"
    });
    expect(res.status).to.equal(400);
  });

  it("lists floors and filters by parking lot", async function () {
    await request(app).post("/api/v1/parking-floors").send({
      parkingLotId: lot._id, floorNumber: 0, floorName: "Ground Floor"
    });
    const res = await request(app).get(`/api/v1/parking-floors?parkingLotId=${lot._id}`);
    expect(res.status).to.equal(200);
    expect(res.body.data).to.have.length(1);
  });

  it("retrieves a floor by ID", async function () {
    const created = await request(app).post("/api/v1/parking-floors").send({
      parkingLotId: lot._id, floorNumber: 0, floorName: "Ground Floor"
    });
    const res = await request(app).get(`/api/v1/parking-floors/${created.body.data._id}`);
    expect(res.status).to.equal(200);
  });

  it("rejects a floor for a non-existent parking lot", async function () {
    const res = await request(app).post("/api/v1/parking-floors").send({
      parkingLotId: "507f1f77bcf86cd799439011", floorNumber: 0, floorName: "Ground Floor"
    });
    expect(res.status).to.equal(404);
  });
});
