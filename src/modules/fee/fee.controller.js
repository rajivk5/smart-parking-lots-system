const service = require("./fee.service");
const asyncHandler = require("../../utils/asyncHandler");

exports.getFees = asyncHandler(async (req, res) => {
  const data = await service.getFees();
  res.status(200).json({ success: true, message: "Fee configurations retrieved successfully", data });
});

exports.upsertFee = asyncHandler(async (req, res) => {
  const data = await service.upsertFee(req.body);
  res.status(200).json({ success: true, message: "Fee configuration saved successfully", data });
});
