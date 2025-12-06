const mongoose = require('mongoose');
const config = require('./config');

/**
 * Database connection handler
 * Manages connection to MongoDB
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.database.uri, config.database.options);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    throw error; // Let the caller handle the error instead of exiting
  }
};

module.exports = { connectDB };
