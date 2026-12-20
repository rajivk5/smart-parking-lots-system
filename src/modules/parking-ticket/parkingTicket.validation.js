const Joi = require("joi");

const checkInSchema = Joi.object({
  vehicleNumber: Joi.string().trim().uppercase().min(5).max(20).required(),
  vehicleType: Joi.string().valid("MOTORCYCLE", "CAR", "BUS").required(),
  parkingLotId: Joi.string().hex().length(24).required()
});

const checkOutSchema = Joi.object({
  ticketNumber: Joi.string().trim().required()
});

module.exports = { checkInSchema, checkOutSchema };
