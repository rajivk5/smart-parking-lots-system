const request = require("supertest");
const app = require("../src/app");

const lotPayload = (overrides = {}) => ({
  parkingLotCode: "PL-TEST-001",
  name: "Test Parking Lot",
  address: "Sector 18, Noida",
  location: { type: "Point", coordinates: [77.391, 28.5355] },
  totalFloors: 4,
  totalSpots: 20,
  availableSpots: 0,
  pricePerHour: 30,
  ...overrides
});

async function createLot(overrides = {}) {
  const response = await request(app)
    .post("/api/v1/parking-lots")
    .send(lotPayload(overrides));
  if (response.status !== 201) {
    throw new Error(`createLot failed (${response.status}): ${JSON.stringify(response.body)}`);
  }
  return response.body.data;
}

async function createFloor(parkingLotId, overrides = {}) {
  const response = await request(app)
    .post("/api/v1/parking-floors")
    .send({
      parkingLotId,
      floorNumber: 0,
      floorName: "Ground Floor",
      ...overrides
    });
  if (response.status !== 201) {
    throw new Error(`createFloor failed (${response.status}): ${JSON.stringify(response.body)}`);
  }
  return response.body.data;
}

async function createSpot(parkingLotId, parkingFloorId, overrides = {}) {
  const response = await request(app)
    .post("/api/v1/parking-spots")
    .send({
      parkingLotId,
      parkingFloorId,
      spotNumber: "A-001",
      spotType: "CAR",
      ...overrides
    });
  if (response.status !== 201) {
    throw new Error(`createSpot failed (${response.status}): ${JSON.stringify(response.body)}`);
  }
  return response.body.data;
}

async function configureFee(overrides = {}) {
  const response = await request(app)
    .put("/api/v1/fees")
    .send({
      vehicleType: "CAR",
      hourlyRate: 30,
      dailyRate: 300,
      gracePeriodMinutes: 0,
      ...overrides
    });
  if (response.status !== 200) {
    throw new Error(`configureFee failed (${response.status}): ${JSON.stringify(response.body)}`);
  }
  return response.body.data;
}

module.exports = {
  request,
  app,
  lotPayload,
  createLot,
  createFloor,
  createSpot,
  configureFee
};
