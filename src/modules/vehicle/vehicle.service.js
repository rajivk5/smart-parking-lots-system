const Vehicle = require("./vehicle.model");
const createError = require("../../utils/createError");

const createVehicle = async (data) => {
  const existing = await Vehicle.findOne({ vehicleNumber: data.vehicleNumber });
  if (existing) throw createError("Vehicle is already registered", 409);
  return Vehicle.create(data);
};

const getVehicles = async () => Vehicle.find().sort({ createdAt: -1 });

const getVehicleById = async (id) => {
  const vehicle = await Vehicle.findById(id);
  if (!vehicle) throw createError("Vehicle not found", 404);
  return vehicle;
};

module.exports = { createVehicle, getVehicles, getVehicleById };
