const mongoose = require("mongoose");

const parkingTicketSchema = new mongoose.Schema({
  ticketNumber: { type: String, required: true, unique: true },
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
  parkingLotId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingLot", required: true },
  parkingFloorId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingFloor", required: true },
  parkingSpotId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSpot", required: true },
  entryTime: { type: Date, required: true, default: Date.now },
  exitTime: { type: Date, default: null },
  durationMinutes: { type: Number, default: null },
  parkingFee: { type: Number, default: null, min: 0 },
  currency: { type: String, default: "INR" },
  feeBreakdown: { type: mongoose.Schema.Types.Mixed, default: null },
  paymentStatus: {
    type: String,
    enum: ["PENDING", "PAID", "FAILED"],
    default: "PENDING"
  },
  status: {
    type: String,
    enum: ["ACTIVE", "COMPLETED", "CANCELLED"],
    default: "ACTIVE"
  }
}, { timestamps: true });

parkingTicketSchema.index(
  { vehicleId: 1 },
  { unique: true, partialFilterExpression: { status: "ACTIVE" } }
);
parkingTicketSchema.index(
  { parkingSpotId: 1 },
  { unique: true, partialFilterExpression: { status: "ACTIVE" } }
);
parkingTicketSchema.index({ parkingLotId: 1, status: 1 });

module.exports = mongoose.model("ParkingTicket", parkingTicketSchema);
