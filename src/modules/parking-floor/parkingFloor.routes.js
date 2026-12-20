const router = require("express").Router();
const controller = require("./parkingFloor.controller");
const validate = require("../../middleware/validateRequest");
const { createParkingFloorSchema } = require("./parkingFloor.validation");

router.post("/", validate(createParkingFloorSchema), controller.createParkingFloor);
router.get("/", controller.getAllParkingFloors);
router.get("/:id", controller.getParkingFloorById);

module.exports = router;
