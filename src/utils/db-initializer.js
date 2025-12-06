const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const xml2js = require('xml2js');
const JobPosting = require('../models/job-posting');
const { jobPostings: seedJobPostings } = require('./seed-data');

// Path to the XML file
const xmlFilePath = path.join(__dirname, 'example-response.xml');

// Check if JobPostings collection is empty and seed if needed
const initializeDatabase = async () => {
  try {
    console.log('Checking if database needs to be initialized...');
    
    // Check if there are any job postings in the database
    const count = await JobPosting.countDocuments();
    
    if (count === 0) {
      console.log('No job postings found in database. Initializing with seed data...');
      
      // Determine which source to use for seeding
      // If XML file exists, use it first
      if (fs.existsSync(xmlFilePath)) {
        await importXmlData();
      } 
      // If no jobs were imported from XML or if XML import failed, use JS seed data
      const newCount = await JobPosting.countDocuments();
      if (newCount === 0) {
        await importJsData();
      }
      
      const finalCount = await JobPosting.countDocuments();
      console.log(`Database initialized with ${finalCount} job postings.`);
    } else {
      console.log(`Database already contains ${count} job postings. Skipping initialization.`);
    }
  } catch (error) {
    console.error(`Error initializing database: ${error.message}`);
    // Don't exit the process on error, just log it
  }
};

// Import data from XML file
const importXmlData = async () => {
  try {
    // Read the XML file
    const xmlData = fs.readFileSync(xmlFilePath, 'utf-8');
    
    // Parse XML to JSON
    const parser = new xml2js.Parser({ explicitArray: false });
    const result = await parser.parseStringPromise(xmlData);
    
    // Extract job postings from the parsed XML
    let jobPostings = [];
    
    // Handle both array and single object scenarios
    if (result.jobPostings && result.jobPostings.jobPosting) {
      if (Array.isArray(result.jobPostings.jobPosting)) {
        jobPostings = result.jobPostings.jobPosting;
      } else {
        jobPostings = [result.jobPostings.jobPosting];
      }
    }
    
    if (jobPostings.length === 0) {
      console.log('No job postings found in the XML file');
      return;
    }
    
    // Insert data from XML
    await JobPosting.insertMany(jobPostings);
    console.log(`${jobPostings.length} job postings imported from XML successfully`);
    
  } catch (error) {
    console.error(`Error importing XML data: ${error.message}`);
  }
};

// Import data from JS seed data
const importJsData = async () => {
  try {
    // Check if seedJobPostings exists and is an array
    if (!Array.isArray(seedJobPostings)) {
      console.log('No JS seed data available');
      return;
    }
    
    // Insert data from JS seed
    await JobPosting.insertMany(seedJobPostings);
    console.log(`${seedJobPostings.length} job postings imported from JS seed data successfully`);
    
  } catch (error) {
    console.error(`Error importing JS seed data: ${error.message}`);
  }
};

module.exports = { initializeDatabase };
