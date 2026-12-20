const router = require("express").Router();
const controller = require("./parkingSpot.controller");
const validate = require("../../middleware/validateRequest");
const {
  createParkingSpotSchema,
  bulkCreateParkingSpotsSchema,
  updateParkingSpotSchema
} = require("./parkingSpot.validation");

router.post("/", validate(createParkingSpotSchema), controller.createParkingSpot);
router.post("/bulk", validate(bulkCreateParkingSpotsSchema), controller.bulkCreateParkingSpots);
router.get("/", controller.getParkingSpots);
router.get("/availability", controller.getAvailability);
router.patch("/:id", validate(updateParkingSpotSchema), controller.updateParkingSpot);

module.exports = router;
