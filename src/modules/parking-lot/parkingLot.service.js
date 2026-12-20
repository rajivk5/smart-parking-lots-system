const ParkingLot = require("./parkingLot.model");
const createError = require("../../utils/createError");

const createParkingLot = async (data) => {
  const existing = await ParkingLot.findOne({ parkingLotCode: data.parkingLotCode });
  if (existing) throw createError("Parking lot code already exists", 409);
  return ParkingLot.create(data);
};

const getAllParkingLots = async () =>
  ParkingLot.find().sort({ createdAt: -1 });

const getParkingLotById = async (id) => {
  const lot = await ParkingLot.findById(id);
  if (!lot) throw createError("Parking lot not found", 404);
  return lot;
};

const updateParkingLot = async (id, data) => {
  const lot = await ParkingLot.findByIdAndUpdate(id, data, {
    new: true, runValidators: true
  });
  if (!lot) throw createError("Parking lot not found", 404);
  return lot;
};

module.exports = { createParkingLot, getAllParkingLots, getParkingLotById, updateParkingLot };
