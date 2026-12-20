const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: { type: String, required: true, unique: true, trim: true, uppercase: true },
  vehicleType: {
    type: String,
    enum: ["MOTORCYCLE", "CAR", "BUS"],
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);
