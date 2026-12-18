
const mongoose = require("mongoose");

const parkingFloorSchema = new mongoose.Schema(
    {
        parkingLotId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "ParkingLot",
            required: true,
        },

        floorNumber: {
            type: Number,
            required: true,
            min: 0,
        },

        floorName: {
            type: String,
            required: true,
            trim: true,
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

// Prevent duplicate floor numbers within the same parking lot
parkingFloorSchema.index(
    { parkingLotId: 1, floorNumber: 1 },
    { unique: true }
);
parkingFloorSchema.index({ floorNumber: 1, _id: 1 });

module.exports = mongoose.model("ParkingFloor", parkingFloorSchema);
