require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const JobPosting = require('../models/job-posting');
const { jobPostings } = require('./seed-data');

// Import data into DB
const importData = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await JobPosting.deleteMany();
    console.log('Existing job postings deleted');
    
    // Insert new data
    await JobPosting.insertMany(jobPostings);
    console.log('Sample job postings imported successfully');
    
    process.exit();
  } catch (error) {
    console.error(`Error importing data: ${error.message}`);
    process.exit(1);
  }
};

// Delete all data from DB
const deleteData = async () => {
  try {
    await connectDB();
    
    await JobPosting.deleteMany();
    console.log('All job postings deleted successfully');
    
    process.exit();
  } catch (error) {
    console.error(`Error deleting data: ${error.message}`);
    process.exit(1);
  }
};

// Process command line arguments
if (process.argv[2] === '--import') {
  importData();
} else if (process.argv[2] === '--delete') {
  deleteData();
} else {
  console.log('Please provide an option: --import or --delete');
  process.exit();
}
