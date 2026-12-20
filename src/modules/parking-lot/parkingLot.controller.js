const service = require("./parkingLot.service");
const asyncHandler = require("../../utils/asyncHandler");

exports.createParkingLot = asyncHandler(async (req, res) => {
  const data = await service.createParkingLot(req.body);
  res.status(201).json({ success: true, message: "Parking lot created successfully", data });
});

exports.getAllParkingLots = asyncHandler(async (req, res) => {
  const data = await service.getAllParkingLots();
  res.status(200).json({ success: true, message: "Parking lots retrieved successfully", data });
});

exports.getParkingLotById = asyncHandler(async (req, res) => {
  const data = await service.getParkingLotById(req.params.id);
  res.status(200).json({ success: true, message: "Parking lot retrieved successfully", data });
});

exports.updateParkingLot = asyncHandler(async (req, res) => {
  const data = await service.updateParkingLot(req.params.id, req.body);
  res.status(200).json({ success: true, message: "Parking lot updated successfully", data });
});
