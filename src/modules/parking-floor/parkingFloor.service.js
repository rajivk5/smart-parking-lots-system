
const ParkingFloor = require("./parkingFloor.model");
const ParkingLot = require("../parking-lot/parkingLot.model");

const createParkingFloor = async (floorData) => {
  // Check parking lot existence
  const parkingLot = await ParkingLot.findById(
    floorData.parkingLotId
  );

  if (!parkingLot) {
    const error = new Error("Parking lot not found");
    error.statusCode = 404;
    throw error;
  }

  // Check parking lot status
  if (!parkingLot.isActive) {
    const error = new Error("Parking lot is inactive");
    error.statusCode = 400;
    throw error;
  }

  // Check floor limit
  if (floorData.floorNumber >= parkingLot.totalFloors) {
    const error = new Error("Floor number exceeds parking lot floor limit");
    error.statusCode = 400;
    throw error;
  }

  // Check duplicate floor
  const existingFloor = await ParkingFloor.findOne({
    parkingLotId: floorData.parkingLotId,
    floorNumber: floorData.floorNumber,
  });

  if (existingFloor) {
    const error = new Error("Floor already exists in this parking lot");
    error.statusCode = 409;
    throw error;
  }

  // Create floor
  try {
    return await ParkingFloor.create(floorData);
  } catch (error) {
    // Handle simultaneous duplicate creation requests
    if (error.code === 11000) {
      const duplicateError = new Error("Floor already exists in this parking lot");
      duplicateError.statusCode = 409;
      throw duplicateError;
    }

    throw error;
  }
};

const getAllParkingFloors = async ({ parkingLotId, page, limit }) => {
  const filter = parkingLotId ? { parkingLotId } : {};
  const sort = parkingLotId
    ? { floorNumber: 1 }
    : { floorNumber: 1, _id: 1 };

  const floors = await ParkingFloor.find(filter)
    .populate("parkingLotId", "parkingLotCode name")
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit + 1)
    .lean();

  const hasMore = floors.length > limit;
  if (hasMore) {
    floors.pop();
  }

  return { data: floors, page, limit, hasMore };
};

module.exports = {
  createParkingFloor,
  getAllParkingFloors,
};
