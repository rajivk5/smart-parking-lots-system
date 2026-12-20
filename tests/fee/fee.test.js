const { expect } = require("chai");
const { request, app, configureFee } = require("../helpers");
const feeService = require("../../src/modules/fee/fee.service");

describe("Fee Configuration API and calculation", function () {
  it("creates a fee configuration", async function () {
    const fee = await configureFee();
    expect(fee.vehicleType).to.equal("CAR");
    expect(fee.hourlyRate).to.equal(30);
  });

  it("updates an existing fee configuration instead of duplicating it", async function () {
    await configureFee();
    const res = await request(app).put("/api/v1/fees").send({
      vehicleType: "CAR", hourlyRate: 40, dailyRate: 350, gracePeriodMinutes: 10
    });
    expect(res.status).to.equal(200);
    expect(res.body.data.hourlyRate).to.equal(40);
  });

  it("lists fee configurations", async function () {
    await configureFee();
    const res = await request(app).get("/api/v1/fees");
    expect(res.status).to.equal(200);
    expect(res.body.data).to.have.length(1);
  });

  it("rejects an unsupported vehicle type", async function () {
    const res = await request(app).put("/api/v1/fees").send({
      vehicleType: "TRACTOR", hourlyRate: 20, dailyRate: 100
    });
    expect(res.status).to.equal(400);
  });

  it("calculates a fee using hourly rate", async function () {
    await configureFee({ hourlyRate: 30, dailyRate: 300, gracePeriodMinutes: 0 });
    const entry = new Date("2026-01-01T10:00:00.000Z");
    const exit = new Date("2026-01-01T11:10:00.000Z");
    const result = await feeService.calculateParkingFee("CAR", entry, exit);
    expect(result.durationMinutes).to.equal(70);
    expect(result.billableHours).to.equal(2);
    expect(result.amount).to.equal(60);
  });

  it("applies the grace period", async function () {
    await configureFee({ hourlyRate: 30, dailyRate: 300, gracePeriodMinutes: 15 });
    const entry = new Date("2026-01-01T10:00:00.000Z");
    const exit = new Date("2026-01-01T10:10:00.000Z");
    const result = await feeService.calculateParkingFee("CAR", entry, exit);
    expect(result.amount).to.equal(0);
  });

  it("fails when fee configuration is missing", async function () {
    try {
      await feeService.calculateParkingFee(
        "BUS", new Date("2026-01-01T10:00:00Z"), new Date("2026-01-01T11:00:00Z")
      );
      throw new Error("Expected fee calculation to fail");
    } catch (error) {
      expect(error.statusCode).to.equal(400);
    }
  });
});
