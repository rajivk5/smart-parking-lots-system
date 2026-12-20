const service = require("./vehicle.service");
const asyncHandler = require("../../utils/asyncHandler");

exports.createVehicle = asyncHandler(async (req, res) => {
  const data = await service.createVehicle(req.body);
  res.status(201).json({ success: true, message: "Vehicle registered successfully", data });
});

exports.getVehicles = asyncHandler(async (req, res) => {
  const data = await service.getVehicles();
  res.status(200).json({ success: true, message: "Vehicles retrieved successfully", data });
});

exports.getVehicleById = asyncHandler(async (req, res) => {
  const data = await service.getVehicleById(req.params.id);
  res.status(200).json({ success: true, message: "Vehicle retrieved successfully", data });
});
