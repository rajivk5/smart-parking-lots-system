const router = require("express").Router();
const controller = require("./vehicle.controller");
const validate = require("../../middleware/validateRequest");
const { createVehicleSchema } = require("./vehicle.validation");

router.post("/", validate(createVehicleSchema), controller.createVehicle);
router.get("/", controller.getVehicles);
router.get("/:id", controller.getVehicleById);

module.exports = router;
