const Joi = require("joi");

const createParkingLotSchema = Joi.object({
  parkingLotCode: Joi.string().trim().uppercase().min(3).max(30).required(),
  name: Joi.string().trim().min(3).max(100).required(),
  address: Joi.string().trim().min(3).required(),
  location: Joi.object({
    type: Joi.string().valid("Point").default("Point"),
    coordinates: Joi.array().items(Joi.number()).length(2).required()
      .custom(([longitude, latitude], helpers) => {
        if (longitude < -180 || longitude > 180 || latitude < -90 || latitude > 90) {
          return helpers.error("any.invalid");
        }
        return [longitude, latitude];
      })
  }).required(),
  totalFloors: Joi.number().integer().min(1).required(),
  totalSpots: Joi.number().integer().min(1).required(),
  availableSpots: Joi.number().integer().min(0).max(Joi.ref("totalSpots")).required(),
  pricePerHour: Joi.number().min(0).required(),
  currency: Joi.string().length(3).uppercase().default("INR"),
  openingHours: Joi.object({
    open: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).default("00:00"),
    close: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).default("23:59")
  }).default(),
  isActive: Joi.boolean().default(true)
});

const updateParkingLotSchema = createParkingLotSchema.fork(
  ["parkingLotCode", "name", "address", "location", "totalFloors", "totalSpots",
   "availableSpots", "pricePerHour"],
  (field) => field.optional()
).min(1);

module.exports = { createParkingLotSchema, updateParkingLotSchema };
