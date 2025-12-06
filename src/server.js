require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
const { connectDB } = require('./config/db');
const { initializeDatabase } = require('./utils/db-initializer');
const config = require('./config/config');

const PORT = config.server.port;

// Connect to MongoDB
connectDB()
  .then(async () => {
    // Check if database is empty and seed if necessary
    await initializeDatabase();
  })
  .catch(err => {
    console.error('Failed to initialize database:', err);
  });

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.log('UNHANDLED REJECTION! Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

// Handle SIGTERM
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
  });
});
