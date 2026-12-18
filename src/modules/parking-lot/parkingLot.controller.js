
const parkingLotService = require("./parkingLot.service");

// Create Parking Lot
const createParkingLot = async (req, res, next) => {
  try {
    const parkingLot = await parkingLotService.createParkingLot(req.body);

    return res.status(201).json({
      success: true,
      message: "Parking lot created successfully",
      data: parkingLot,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Parking Lots
const getAllParkingLots = async (req, res, next) => {
  try {
    const parkingLots = await parkingLotService.getAllParkingLots();

    return res.status(200).json({
      success: true,
      message: "Parking lots retrieved successfully",
      data: parkingLots,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createParkingLot,
  getAllParkingLots,
};
