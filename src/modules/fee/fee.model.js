const mongoose = require("mongoose");

const feeConfigurationSchema = new mongoose.Schema({
  vehicleType: {
    type: String,
    enum: ["MOTORCYCLE", "CAR", "BUS"],
    required: true,
    unique: true
  },
  hourlyRate: { type: Number, required: true, min: 0 },
  dailyRate: { type: Number, required: true, min: 0 },
  gracePeriodMinutes: { type: Number, default: 0, min: 0 },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("FeeConfiguration", feeConfigurationSchema);
