const service = require("./parkingFloor.service");
const asyncHandler = require("../../utils/asyncHandler");

exports.createParkingFloor = asyncHandler(async (req, res) => {
  const data = await service.createParkingFloor(req.body);
  res.status(201).json({ success: true, message: "Parking floor created successfully", data });
});

exports.getAllParkingFloors = asyncHandler(async (req, res) => {
  const data = await service.getAllParkingFloors(req.query.parkingLotId);
  res.status(200).json({ success: true, message: "Parking floors retrieved successfully", data });
});

exports.getParkingFloorById = asyncHandler(async (req, res) => {
  const data = await service.getParkingFloorById(req.params.id);
  res.status(200).json({ success: true, message: "Parking floor retrieved successfully", data });
});
