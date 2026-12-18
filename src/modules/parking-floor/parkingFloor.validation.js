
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

const listParkingFloorsSchema = Joi.object({
  parkingLotId: Joi.string().hex().length(24),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
});

module.exports = {
  createParkingFloorSchema,
  listParkingFloorsSchema,
};
