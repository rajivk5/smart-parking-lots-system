const service = require("./parkingSpot.service");
const asyncHandler = require("../../utils/asyncHandler");

exports.createParkingSpot = asyncHandler(async (req, res) => {
  const data = await service.createParkingSpot(req.body);
  res.status(201).json({ success: true, message: "Parking spot created successfully", data });
});

exports.bulkCreateParkingSpots = asyncHandler(async (req, res) => {
  const data = await service.bulkCreateParkingSpots(req.body);
  res.status(201).json({ success: true, message: "Parking spots created successfully", count: data.length, data });
});

exports.getParkingSpots = asyncHandler(async (req, res) => {
  const data = await service.getParkingSpots(req.query);
  res.status(200).json({ success: true, message: "Parking spots retrieved successfully", count: data.length, data });
});

exports.updateParkingSpot = asyncHandler(async (req, res) => {
  const data = await service.updateParkingSpot(req.params.id, req.body);
  res.status(200).json({ success: true, message: "Parking spot updated successfully", data });
});

exports.getAvailability = asyncHandler(async (req, res) => {
  const data = await service.getAvailability(req.query.parkingLotId);
  res.status(200).json({ success: true, message: "Parking availability retrieved successfully", data });
});
