const router = require("express").Router();
const controller = require("./parkingTicket.controller");
const validate = require("../../middleware/validateRequest");
const { checkInSchema, checkOutSchema } = require("./parkingTicket.validation");

router.post("/check-in", validate(checkInSchema), controller.checkIn);
router.post("/check-out", validate(checkOutSchema), controller.checkOut);
router.get("/tickets", controller.getTickets);
router.get("/tickets/:ticketNumber", controller.getTicketByNumber);

module.exports = router;
