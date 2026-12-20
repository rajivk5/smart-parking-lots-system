const { expect } = require("chai");
const { request, app, lotPayload } = require("../helpers");

describe("Parking Lot API", function () {
  it("creates a parking lot", async function () {
    const res = await request(app).post("/api/v1/parking-lots").send(lotPayload());
    expect(res.status).to.equal(201);
    expect(res.body.success).to.equal(true);
    expect(res.body.data.parkingLotCode).to.equal("PL-TEST-001");
  });

  it("rejects a duplicate parking lot code", async function () {
    await request(app).post("/api/v1/parking-lots").send(lotPayload());
    const res = await request(app).post("/api/v1/parking-lots")
      .send(lotPayload({ name: "Second Parking Lot" }));
    expect(res.status).to.equal(409);
  });

  it("validates required fields", async function () {
    const res = await request(app).post("/api/v1/parking-lots").send({});
    expect(res.status).to.equal(400);
  });

  it("retrieves all parking lots", async function () {
    await request(app).post("/api/v1/parking-lots").send(lotPayload());
    const res = await request(app).get("/api/v1/parking-lots");
    expect(res.status).to.equal(200);
    expect(res.body.data).to.have.length(1);
  });

  it("retrieves a parking lot by ID", async function () {
    const created = await request(app).post("/api/v1/parking-lots").send(lotPayload());
    const res = await request(app).get(`/api/v1/parking-lots/${created.body.data._id}`);
    expect(res.status).to.equal(200);
    expect(res.body.data._id).to.equal(created.body.data._id);
  });

  it("updates a parking lot", async function () {
    const created = await request(app).post("/api/v1/parking-lots").send(lotPayload());
    const res = await request(app)
      .patch(`/api/v1/parking-lots/${created.body.data._id}`)
      .send({ name: "Updated Parking Facility" });
    expect(res.status).to.equal(200);
    expect(res.body.data.name).to.equal("Updated Parking Facility");
  });

  it("returns 404 for an unknown parking lot", async function () {
    const res = await request(app).get("/api/v1/parking-lots/507f1f77bcf86cd799439011");
    expect(res.status).to.equal(404);
  });
});
