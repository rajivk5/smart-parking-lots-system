const ParkingFloor = require("./parkingFloor.model");
const ParkingLot = require("../parking-lot/parkingLot.model");
const createError = require("../../utils/createError");

const createParkingFloor = async (data) => {
  const lot = await ParkingLot.findById(data.parkingLotId);
  if (!lot) throw createError("Parking lot not found", 404);
  if (!lot.isActive) throw createError("Parking lot is inactive", 400);
  if (data.floorNumber >= lot.totalFloors) {
    throw createError(`Floor number must be between 0 and ${lot.totalFloors - 1}`, 400);
  }
  try {
    return await ParkingFloor.create(data);
  } catch (error) {
    if (error.code === 11000) throw createError("Floor number already exists in this parking lot", 409);
    throw error;
  }
};

const getAllParkingFloors = async (parkingLotId) => {
  const filter = parkingLotId ? { parkingLotId } : {};
  return ParkingFloor.find(filter)
    .populate("parkingLotId", "parkingLotCode name")
    .sort({ parkingLotId: 1, floorNumber: 1 });
};

const getParkingFloorById = async (id) => {
  const floor = await ParkingFloor.findById(id).populate("parkingLotId", "name parkingLotCode");
  if (!floor) throw createError("Parking floor not found", 404);
  return floor;
};

module.exports = { createParkingFloor, getAllParkingFloors, getParkingFloorById };
