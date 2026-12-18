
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

const getAllParkingLots = async () => {
    const parkingLots = await ParkingLot.find().sort({
        createdAt: -1,
    });

    return parkingLots;
};

module.exports = {
    createParkingLot,
    getAllParkingLots,
};
