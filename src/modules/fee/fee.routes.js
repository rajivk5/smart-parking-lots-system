const router = require("express").Router();
const controller = require("./fee.controller");
const validate = require("../../middleware/validateRequest");
const { upsertFeeSchema } = require("./fee.validation");

router.get("/", controller.getFees);
router.put("/", validate(upsertFeeSchema), controller.upsertFee);

module.exports = router;
