const { expect } = require("chai");
const { request, app } = require("../helpers");

describe("Vehicle API", function () {
  it("registers a vehicle", async function () {
    const res = await request(app).post("/api/v1/vehicles").send({
      vehicleNumber: "UP16AB1234", vehicleType: "CAR"
    });
    expect(res.status).to.equal(201);
    expect(res.body.data.vehicleNumber).to.equal("UP16AB1234");
  });

  it("rejects duplicate vehicle registration", async function () {
    const payload = { vehicleNumber: "UP16AB1234", vehicleType: "CAR" };
    await request(app).post("/api/v1/vehicles").send(payload);
    const res = await request(app).post("/api/v1/vehicles").send(payload);
    expect(res.status).to.equal(409);
  });

  it("validates vehicle type", async function () {
    const res = await request(app).post("/api/v1/vehicles").send({
      vehicleNumber: "UP16AB1234", vehicleType: "TRACTOR"
    });
    expect(res.status).to.equal(400);
  });

  it("lists vehicles", async function () {
    await request(app).post("/api/v1/vehicles").send({
      vehicleNumber: "UP16AB1234", vehicleType: "CAR"
    });
    const res = await request(app).get("/api/v1/vehicles");
    expect(res.status).to.equal(200);
    expect(res.body.data).to.have.length(1);
  });

  it("retrieves a vehicle by ID", async function () {
    const created = await request(app).post("/api/v1/vehicles").send({
      vehicleNumber: "UP16AB1234", vehicleType: "CAR"
    });
    const res = await request(app).get(`/api/v1/vehicles/${created.body.data._id}`);
    expect(res.status).to.equal(200);
  });

  it("returns 404 for an unknown vehicle", async function () {
    const res = await request(app).get("/api/v1/vehicles/507f1f77bcf86cd799439011");
    expect(res.status).to.equal(404);
  });
});
