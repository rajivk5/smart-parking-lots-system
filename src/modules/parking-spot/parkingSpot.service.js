const mongoose = require("mongoose");
const ParkingSpot = require("./parkingSpot.model");
const ParkingFloor = require("../parking-floor/parkingFloor.model");
const ParkingLot = require("../parking-lot/parkingLot.model");
const createError = require("../../utils/createError");

const verifyParents = async (parkingLotId, parkingFloorId) => {
  const [lot, floor] = await Promise.all([
    ParkingLot.findById(parkingLotId),
    ParkingFloor.findById(parkingFloorId)
  ]);
  if (!lot) throw createError("Parking lot not found", 404);
  if (!floor) throw createError("Parking floor not found", 404);
  if (!lot.isActive || !floor.isActive) throw createError("Parking lot or floor is inactive", 400);
  if (String(floor.parkingLotId) !== String(lot._id)) {
    throw createError("Parking floor does not belong to this parking lot", 400);
  }
  return lot;
};

// Keep the denormalized ParkingLot.availableSpots counter aligned
// with the actual AVAILABLE ParkingSpot documents.
const syncAvailableCount = async (parkingLotId) => {
  const availableSpots = await ParkingSpot.countDocuments({
    parkingLotId,
    status: "AVAILABLE"
  });
  await ParkingLot.updateOne({ _id: parkingLotId }, { $set: { availableSpots } });
};

const createParkingSpot = async (data) => {
  const lot = await verifyParents(data.parkingLotId, data.parkingFloorId);
  const currentCount = await ParkingSpot.countDocuments({ parkingLotId: lot._id });
  if (currentCount >= lot.totalSpots) throw createError("Parking lot spot capacity reached", 409);

  const spot = await ParkingSpot.create(data);
  await syncAvailableCount(lot._id);
  return spot;
};

const bulkCreateParkingSpots = async (data) => {
  const lot = await verifyParents(data.parkingLotId, data.parkingFloorId);
  const currentCount = await ParkingSpot.countDocuments({ parkingLotId: lot._id });
  if (currentCount + data.spots.length > lot.totalSpots) {
    throw createError("Requested spots exceed parking lot capacity", 409);
  }

  const documents = data.spots.map((spot) => ({
    ...spot,
    parkingLotId: data.parkingLotId,
    parkingFloorId: data.parkingFloorId
  }));

  try {
    const created = await ParkingSpot.insertMany(documents, { ordered: true });
    await syncAvailableCount(lot._id);
    return created;
  } catch (error) {
    if (error.code === 11000) {
      throw createError("One or more spot numbers already exist on this floor", 409);
    }
    throw error;
  }
};

const getParkingSpots = async (filters) => {
  const query = {};
  if (filters.parkingLotId) query.parkingLotId = filters.parkingLotId;
  if (filters.parkingFloorId) query.parkingFloorId = filters.parkingFloorId;
  if (filters.spotType) query.spotType = filters.spotType;
  if (filters.status) query.status = filters.status;
  return ParkingSpot.find(query)
    .populate("parkingFloorId", "floorNumber floorName")
    .sort({ spotNumber: 1 });
};

const updateParkingSpot = async (id, data) => {
  const spot = await ParkingSpot.findById(id);
  if (!spot) throw createError("Parking spot not found", 404);
  if (spot.status === "OCCUPIED") {
    throw createError("An occupied spot cannot be changed", 409);
  }
  spot.status = data.status;
  await spot.save();
  await syncAvailableCount(spot.parkingLotId);
  return spot;
};


const getAvailability = async (parkingLotId) => {
  const match = {};

  if (parkingLotId) {
    if (!mongoose.isValidObjectId(parkingLotId)) {
      throw createError("Invalid parking lot ID", 400);
    }

    match.parkingLotId = new mongoose.Types.ObjectId(parkingLotId);
  }

  return ParkingSpot.aggregate([
    {
      $match: match
    },
    {
      $group: {
        _id: {
          spotType: "$spotType",
          status: "$status"
        },
        count: {
          $sum: 1
        }
      }
    },
    {
      $sort: {
        "_id.spotType": 1,
        "_id.status": 1
      }
    }
  ]);
};


module.exports = {
  createParkingSpot,
  bulkCreateParkingSpots,
  getParkingSpots,
  updateParkingSpot,
  getAvailability
};
