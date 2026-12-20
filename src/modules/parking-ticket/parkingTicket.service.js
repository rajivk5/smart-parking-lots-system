const mongoose = require("mongoose");
const ParkingLot = require("../parking-lot/parkingLot.model");
const ParkingFloor = require("../parking-floor/parkingFloor.model");
const ParkingSpot = require("../parking-spot/parkingSpot.model");
const Vehicle = require("../vehicle/vehicle.model");
const ParkingTicket = require("./parkingTicket.model");
const feeService = require("../fee/fee.service");
const generateTicket = require("../../utils/generateTicket");
const createError = require("../../utils/createError");

const checkIn = async ({ vehicleNumber, vehicleType, parkingLotId }) => {
  const session = await mongoose.startSession();
  let createdTicket;

  try {
    await session.withTransaction(async () => {
      const lot = await ParkingLot.findById(parkingLotId).session(session);
      if (!lot) throw createError("Parking lot not found", 404);
      if (!lot.isActive) throw createError("Parking lot is inactive", 400);

      let vehicle = await Vehicle.findOne({ vehicleNumber }).session(session);
      if (vehicle && vehicle.vehicleType !== vehicleType) {
        throw createError("Vehicle type does not match the registered vehicle", 409);
      }
      if (!vehicle) {
        [vehicle] = await Vehicle.create([{ vehicleNumber, vehicleType }], { session });
      }

      const activeTicket = await ParkingTicket.findOne({
        vehicleId: vehicle._id, status: "ACTIVE"
      }).session(session);
      if (activeTicket) throw createError("Vehicle already has an active parking ticket", 409);

      const spot = await ParkingSpot.findOneAndUpdate(
        {
          parkingLotId: lot._id,
          spotType: vehicleType,
          status: "AVAILABLE"
        },
        { $set: { status: "OCCUPIED" } },
        { new: true, session, sort: { createdAt: 1 } }
      );

      if (!spot) throw createError(`No available ${vehicleType} parking spot`, 409);

      const floor = await ParkingFloor.findById(spot.parkingFloorId).session(session);
      if (!floor || !floor.isActive) throw createError("Allocated floor is inactive", 409);

      const updatedLot = await ParkingLot.findOneAndUpdate(
        { _id: lot._id, availableSpots: { $gt: 0 } },
        { $inc: { availableSpots: -1 } },
        { new: true, session }
      );
      if (!updatedLot) throw createError("Parking lot availability is inconsistent or full", 409);

      [createdTicket] = await ParkingTicket.create([{
        ticketNumber: generateTicket(),
        vehicleId: vehicle._id,
        parkingLotId: lot._id,
        parkingFloorId: floor._id,
        parkingSpotId: spot._id,
        entryTime: new Date()
      }], { session });
    });
    return ParkingTicket.findById(createdTicket._id)
      .populate("vehicleId", "vehicleNumber vehicleType")
      .populate("parkingLotId", "name parkingLotCode")
      .populate("parkingFloorId", "floorNumber floorName")
      .populate("parkingSpotId", "spotNumber spotType");
  } finally {
    await session.endSession();
  }
};

const checkOut = async ({ ticketNumber }) => {
  const session = await mongoose.startSession();
  let completedTicket;

  try {
    await session.withTransaction(async () => {
      const ticket = await ParkingTicket.findOne({
        ticketNumber, status: "ACTIVE"
      }).session(session);

      if (!ticket) throw createError("Active parking ticket not found", 404);

      const exitTime = new Date();
      const vehicle = await Vehicle.findById(ticket.vehicleId).session(session);
      if (!vehicle) throw createError("Vehicle record not found", 404);

      const fee = await feeService.calculateParkingFee(
        vehicle.vehicleType, ticket.entryTime, exitTime
      );

      const updated = await ParkingTicket.findOneAndUpdate(
        { _id: ticket._id, status: "ACTIVE" },
        {
          $set: {
            exitTime,
            durationMinutes: fee.durationMinutes,
            parkingFee: fee.amount,
            currency: fee.currency,
            feeBreakdown: fee,
            paymentStatus: "PAID",
            status: "COMPLETED"
          }
        },
        { new: true, session }
      );

      if (!updated) throw createError("Ticket has already been checked out", 409);

      const releasedSpot = await ParkingSpot.findOneAndUpdate(
        { _id: ticket.parkingSpotId, status: "OCCUPIED" },
        { $set: { status: "AVAILABLE" } },
        { new: true, session }
      );
      if (!releasedSpot) throw createError("Parking spot state is inconsistent", 409);

      await ParkingLot.updateOne(
        { _id: ticket.parkingLotId },
        { $inc: { availableSpots: 1 } },
        { session }
      );

      completedTicket = updated;
    });

    return ParkingTicket.findById(completedTicket._id)
      .populate("vehicleId", "vehicleNumber vehicleType")
      .populate("parkingSpotId", "spotNumber spotType")
      .populate("parkingFloorId", "floorNumber floorName")
      .populate("parkingLotId", "name parkingLotCode");
  } finally {
    await session.endSession();
  }
};

const getTickets = async (status) => {
  const filter = status ? { status } : {};
  return ParkingTicket.find(filter)
    .populate("vehicleId", "vehicleNumber vehicleType")
    .populate("parkingSpotId", "spotNumber spotType")
    .populate("parkingFloorId", "floorNumber floorName")
    .populate("parkingLotId", "name parkingLotCode")
    .sort({ createdAt: -1 });
};

const getTicketByNumber = async (ticketNumber) => {
  const ticket = await ParkingTicket.findOne({ ticketNumber })
    .populate("vehicleId", "vehicleNumber vehicleType")
    .populate("parkingSpotId", "spotNumber spotType")
    .populate("parkingFloorId", "floorNumber floorName")
    .populate("parkingLotId", "name parkingLotCode");
  if (!ticket) throw createError("Parking ticket not found", 404);
  return ticket;
};

module.exports = { checkIn, checkOut, getTickets, getTicketByNumber };
