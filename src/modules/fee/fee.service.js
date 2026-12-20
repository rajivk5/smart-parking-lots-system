const FeeConfiguration = require("./fee.model");

const getFees = async () => FeeConfiguration.find().sort({ vehicleType: 1 });

const upsertFee = async (data) => FeeConfiguration.findOneAndUpdate(
  { vehicleType: data.vehicleType },
  data,
  { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
);

const calculateParkingFee = async (vehicleType, entryTime, exitTime) => {
  const config = await FeeConfiguration.findOne({ vehicleType, isActive: true });
  if (!config) {
    const error = new Error(`Fee configuration not found for ${vehicleType}`);
    error.statusCode = 400;
    throw error;
  }

  const durationMinutes = Math.max(0, Math.ceil((exitTime - entryTime) / 60000));
  const billableMinutes = Math.max(0, durationMinutes - config.gracePeriodMinutes);
  const billableHours = Math.ceil(billableMinutes / 60);
  const hourlyTotal = billableHours * config.hourlyRate;

  // Daily rate is a cap for each 24-hour block, never exceeding the hourly total.
  const fullDays = Math.floor(billableMinutes / 1440);
  const remainingMinutes = billableMinutes % 1440;
  const remainingHours = Math.ceil(remainingMinutes / 60);
  const amount = fullDays * Math.min(config.dailyRate, 24 * config.hourlyRate) +
    Math.min(config.dailyRate, remainingHours * config.hourlyRate);

  return {
    durationMinutes,
    billableMinutes,
    billableHours,
    amount: billableMinutes === 0 ? 0 : Math.min(hourlyTotal, amount),
    currency: "INR",
    appliedHourlyRate: config.hourlyRate,
    appliedDailyRate: config.dailyRate,
    gracePeriodMinutes: config.gracePeriodMinutes
  };
};

module.exports = { getFees, upsertFee, calculateParkingFee };
