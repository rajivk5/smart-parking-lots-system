const router = require("express").Router();
const controller = require("./parkingLot.controller");
const validate = require("../../middleware/validateRequest");
const { createParkingLotSchema, updateParkingLotSchema } = require("./parkingLot.validation");

router.post("/", validate(createParkingLotSchema), controller.createParkingLot);
router.get("/", controller.getAllParkingLots);
router.get("/:id", controller.getParkingLotById);
router.patch("/:id", validate(updateParkingLotSchema), controller.updateParkingLot);

module.exports = router;
