const express = require("express");
const router = express.Router();

router.use("/parking-lots", require("../modules/parking-lot/parkingLot.routes"));
router.use("/parking-floors", require("../modules/parking-floor/parkingFloor.routes"));
router.use("/parking-spots", require("../modules/parking-spot/parkingSpot.routes"));
router.use("/vehicles", require("../modules/vehicle/vehicle.routes"));
router.use("/parking", require("../modules/parking-ticket/parkingTicket.routes"));
router.use("/fees", require("../modules/fee/fee.routes"));

module.exports = router;
