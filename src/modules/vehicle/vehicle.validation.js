const Joi = require("joi");

const createVehicleSchema = Joi.object({
  vehicleNumber: Joi.string().trim().uppercase().min(5).max(20)
    .pattern(/^[A-Z0-9-]+$/).required(),
  vehicleType: Joi.string().valid("MOTORCYCLE", "CAR", "BUS").required()
});

module.exports = { createVehicleSchema };
