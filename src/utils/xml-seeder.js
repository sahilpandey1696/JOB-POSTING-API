require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const xml2js = require('xml2js');
const { connectDB } = require('../config/db');
const JobPosting = require('../models/job-posting');

// Path to the XML file
const xmlFilePath = path.join(__dirname, 'example-response.xml');

// Import data from XML file into DB
const importXmlData = async () => {
  try {
    await connectDB();
    
    // Read the XML file
    const xmlData = fs.readFileSync(xmlFilePath, 'utf-8');
    
    // Parse XML to JSON
    const parser = new xml2js.Parser({ explicitArray: false });
    const result = await parser.parseStringPromise(xmlData);
    
    // Extract job postings from the parsed XML
    let jobPostings = [];
    
    // Handle both array and single object scenarios
    if (Array.isArray(result.jobPostings.jobPosting)) {
      jobPostings = result.jobPostings.jobPosting;
    } else if (result.jobPostings.jobPosting) {
      jobPostings = [result.jobPostings.jobPosting];
    }
    
    if (jobPostings.length === 0) {
      console.log('No job postings found in the XML file');
      process.exit();
    }
    
    // Clear existing data
    await JobPosting.deleteMany();
    console.log('Existing job postings deleted');
    
    // Insert new data from XML
    await JobPosting.insertMany(jobPostings);
    console.log(`${jobPostings.length} job postings imported from XML successfully`);
    
    process.exit();
  } catch (error) {
    console.error(`Error importing XML data: ${error.message}`);
    process.exit(1);
  }
};

// Process command line arguments
if (process.argv[2] === '--import-xml') {
  importXmlData();
} else {
  console.log('Please provide the option: --import-xml');
  process.exit();
}
