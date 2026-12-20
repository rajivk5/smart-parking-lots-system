const Joi = require("joi");

const createParkingSpotSchema = Joi.object({
  parkingLotId: Joi.string().hex().length(24).required(),
  parkingFloorId: Joi.string().hex().length(24).required(),
  spotNumber: Joi.string().trim().uppercase().min(1).max(20).required(),
  spotType: Joi.string().valid("MOTORCYCLE", "CAR", "BUS").required(),
  status: Joi.string().valid("AVAILABLE", "MAINTENANCE").default("AVAILABLE")
});

const bulkCreateParkingSpotsSchema = Joi.object({
  parkingLotId: Joi.string().hex().length(24).required(),
  parkingFloorId: Joi.string().hex().length(24).required(),
  spots: Joi.array().items(Joi.object({
    spotNumber: Joi.string().trim().uppercase().min(1).max(20).required(),
    spotType: Joi.string().valid("MOTORCYCLE", "CAR", "BUS").required()
  })).min(1).required()
});

const updateParkingSpotSchema = Joi.object({
  status: Joi.string().valid("AVAILABLE", "MAINTENANCE").required()
});

module.exports = { createParkingSpotSchema, bulkCreateParkingSpotsSchema, updateParkingSpotSchema };
