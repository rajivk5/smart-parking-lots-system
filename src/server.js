require('dotenv').config();

const app = require('./app');
const dbConnection = require('./config/database');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await dbConnection();

    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    const shutdown = (signal) => {
      console.log(`${signal} received, shutting down`);
      server.close(() => process.exit(0));
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('Server failed to start:', error);
    process.exit(1);
  }
};

startServer();