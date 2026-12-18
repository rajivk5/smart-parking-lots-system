
const express = require("express");
const router = express.Router();

const parkingFloorController = require("./parkingFloor.controller");

const validateRequest = require("../../middleware/validateRequest");

const {
    createParkingFloorSchema,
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
    parkingFloorController.getAllParkingFloors
);

module.exports = router;
