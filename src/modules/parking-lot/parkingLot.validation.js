
const Joi = require("joi");

const createParkingLotSchema = Joi.object({
  parkingLotCode: Joi.string()
    .trim()
    .uppercase()
    .required(),

  name: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required(),

  address: Joi.string()
    .trim()
    .required(),

  location: Joi.object({
    type: Joi.string()
      .valid("Point")
      .default("Point"),

    coordinates: Joi.array()
      .items(Joi.number())
      .length(2)
      .required()
      .custom((coordinates, helpers) => {
        const [longitude, latitude] = coordinates;

        if (longitude < -180 || longitude > 180) {
          return helpers.error("any.invalid");
        }

        if (latitude < -90 || latitude > 90) {
          return helpers.error("any.invalid");
        }

        return coordinates;
      }),
  }).required(),

  totalFloors: Joi.number()
    .integer()
    .min(1)
    .required(),

  totalSpots: Joi.number()
    .integer()
    .min(1)
    .required(),

  availableSpots: Joi.number()
    .integer()
    .min(0)
    .max(Joi.ref("totalSpots"))
    .required(),

  pricePerHour: Joi.number()
    .min(0)
    .required(),

  currency: Joi.string()
    .length(3)
    .uppercase()
    .default("INR"),

  openingHours: Joi.object({
    open: Joi.string()
      .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
      .default("00:00"),

    close: Joi.string()
      .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
      .default("23:59"),
  }).default(),

  isActive: Joi.boolean()
    .default(true),
});

const listParkingLotsSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
});

module.exports = {
  createParkingLotSchema,
  listParkingLotsSchema,
};
