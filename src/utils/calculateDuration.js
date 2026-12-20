const calculateDuration = (entryTime, exitTime) => {
  const milliseconds = new Date(exitTime) - new Date(entryTime);
  if (milliseconds < 0) throw new Error("Exit time cannot be before entry time");
  return Math.ceil(milliseconds / 60000);
};

module.exports = calculateDuration;
