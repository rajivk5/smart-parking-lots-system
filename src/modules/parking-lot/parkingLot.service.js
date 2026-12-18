
const ParkingLot = require("./parkingLot.model");

const createParkingLot = async (parkingLotData) => {
    const existingParkingLot = await ParkingLot.findOne({
        parkingLotCode: parkingLotData.parkingLotCode,
    });

    if (existingParkingLot) {
        throw new Error("Parking lot code already exists");
    }

    const parkingLot = await ParkingLot.create(parkingLotData);

    return parkingLot;
};

const getAllParkingLots = async ({ page, limit }) => {
    const parkingLots = await ParkingLot.find()
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit + 1)
        .lean();

    const hasMore = parkingLots.length > limit;
    if (hasMore) {
        parkingLots.pop();
    }

    return { data: parkingLots, page, limit, hasMore };
};

module.exports = {
    createParkingLot,
    getAllParkingLots,
};
