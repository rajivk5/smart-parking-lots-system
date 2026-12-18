
const express = require("express");
const router = express.Router();

const parkingFloorController = require("./parkingFloor.controller");

const validateRequest = require("../../middleware/validateRequest");

const {
    createParkingFloorSchema,
    listParkingFloorsSchema,
} = require("./parkingFloor.validation");

// Create parking floor
router.post(
    "/",
    validateRequest(createParkingFloorSchema),
    parkingFloorController.createParkingFloor
);

// Get all parking floors
router.get(
    "/",
    validateRequest(listParkingFloorsSchema, "query"),
    parkingFloorController.getAllParkingFloors
);

module.exports = router;
