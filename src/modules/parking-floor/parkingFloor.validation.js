
const Joi = require("joi");

const createParkingFloorSchema = Joi.object({
  parkingLotId: Joi.string()
    .hex()
    .length(24)
    .required(),

  floorNumber: Joi.number()
    .integer()
    .min(0)
    .required(),

  floorName: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required(),

  isActive: Joi.boolean()
    .default(true),
});

module.exports = {
  createParkingFloorSchema,
};
