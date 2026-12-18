
const express = require("express");
const router = express.Router();

const parkingLotController = require("./parkingLot.controller");

const validateRequest = require("../../middleware/validateRequest");
const {
  createParkingLotSchema,
  listParkingLotsSchema,
} = require("./parkingLot.validation");

// Create Parking Lot
router.post(
  "/",
  validateRequest(createParkingLotSchema),
  parkingLotController.createParkingLot
);

// Get All Parking Lots
router.get(
  "/",
  validateRequest(listParkingLotsSchema, "query"),
  parkingLotController.getAllParkingLots
);

module.exports = router;
