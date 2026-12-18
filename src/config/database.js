const mongoose = require('mongoose');

const dbConnection = async () => {
  const url = process.env.MONGO_URL;

  if (!url) {
    throw new Error('MONGO_URL is not defined');
  }

  const connection = await mongoose.connect(url);

  console.log(`MongoDB connected: ${connection.connection.host}`);

  return connection;
};

module.exports = dbConnection;