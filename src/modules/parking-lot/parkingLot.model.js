
const mongoose = require("mongoose");

const parkingLotSchema = new mongoose.Schema(
  {
    parkingLotCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator: function (coordinates) {
            return (
              coordinates.length === 2 &&
              coordinates[0] >= -180 &&
              coordinates[0] <= 180 &&
              coordinates[1] >= -90 &&
              coordinates[1] <= 90
            );
          },
          message: "Invalid longitude or latitude",
        },
      },
    },

    totalFloors: {
      type: Number,
      required: true,
      min: 1,
    },

    totalSpots: {
      type: Number,
      required: true,
      min: 1,
    },

    availableSpots: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: function (value) {
          return value <= this.totalSpots;
        },
        message: "Available spots cannot exceed total spots",
      },
    },

    pricePerHour: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
    },

    openingHours: {
      open: {
        type: String,
        default: "00:00",
      },
      close: {
        type: String,
        default: "23:59",
      },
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

parkingLotSchema.index({ location: "2dsphere" });
parkingLotSchema.index({ createdAt: -1, _id: -1 });

module.exports = mongoose.model("ParkingLot", parkingLotSchema);
