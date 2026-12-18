const express = require('express');
const parkingLotRoutes = require("./modules/parking-lot/parkingLot.routes");
const parkingFloorRoutes = require("./modules/parking-floor/parkingFloor.routes");


const app = express();

app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/v1/parking-lots", parkingLotRoutes);
app.use("/api/v1/parking-floors", parkingFloorRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

module.exports = app;