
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
    const result = await parkingLotService.getAllParkingLots(
      req.validatedQuery
    );

    return res.status(200).json({
      success: true,
      message: "Parking lots retrieved successfully",
      data: result.data,
      pagination: {
        page: result.page,
        limit: result.limit,
        hasMore: result.hasMore,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createParkingLot,
  getAllParkingLots,
};
