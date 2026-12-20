const service = require("./parkingTicket.service");
const asyncHandler = require("../../utils/asyncHandler");

exports.checkIn = asyncHandler(async (req, res) => {
  const data = await service.checkIn(req.body);
  res.status(201).json({ success: true, message: "Vehicle checked in successfully", data });
});

exports.checkOut = asyncHandler(async (req, res) => {
  const data = await service.checkOut(req.body);
  res.status(200).json({ success: true, message: "Vehicle checked out successfully", data });
});

exports.getTickets = asyncHandler(async (req, res) => {
  const data = await service.getTickets(req.query.status);
  res.status(200).json({ success: true, message: "Parking tickets retrieved successfully", data });
});

exports.getTicketByNumber = asyncHandler(async (req, res) => {
  const data = await service.getTicketByNumber(req.params.ticketNumber);
  res.status(200).json({ success: true, message: "Parking ticket retrieved successfully", data });
});
