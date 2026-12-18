
const parkingFloorService = require("./parkingFloor.service");

const createParkingFloor = async (req, res, next) => {
  try {
    const floor = await parkingFloorService.createParkingFloor(
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Parking floor created successfully",
      data: floor,
    });
  } catch (error) {
    next(error);
  }
};

const getAllParkingFloors = async (req, res, next) => {
  try {
    const result = await parkingFloorService.getAllParkingFloors(
      req.validatedQuery
    );

    return res.status(200).json({
      success: true,
      message: "Parking floors retrieved successfully",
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
  createParkingFloor,
  getAllParkingFloors,
};
