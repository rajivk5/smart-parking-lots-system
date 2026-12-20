const mongoose = require("mongoose");

const parkingSpotSchema = new mongoose.Schema({
  parkingLotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ParkingLot",
    required: true
  },
  parkingFloorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ParkingFloor",
    required: true
  },
  spotNumber: { type: String, required: true, trim: true, uppercase: true },
  spotType: {
    type: String,
    enum: ["MOTORCYCLE", "CAR", "BUS"],
    required: true
  },
  status: {
    type: String,
    enum: ["AVAILABLE", "OCCUPIED", "MAINTENANCE"],
    default: "AVAILABLE"
  }
}, { timestamps: true });

parkingSpotSchema.index({ parkingFloorId: 1, spotNumber: 1 }, { unique: true });
parkingSpotSchema.index({ parkingLotId: 1, spotType: 1, status: 1 });

module.exports = mongoose.model("ParkingSpot", parkingSpotSchema);
