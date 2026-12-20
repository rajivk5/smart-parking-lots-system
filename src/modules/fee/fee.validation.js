const Joi = require("joi");

const upsertFeeSchema = Joi.object({
  vehicleType: Joi.string().valid("MOTORCYCLE", "CAR", "BUS").required(),
  hourlyRate: Joi.number().min(0).required(),
  dailyRate: Joi.number().min(0).required(),
  gracePeriodMinutes: Joi.number().integer().min(0).default(0),
  isActive: Joi.boolean().default(true)
});

module.exports = { upsertFeeSchema };
