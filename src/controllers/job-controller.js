const jobService = require('../services/job-service');

const { formatSuccessResponse } = require('../utils/response-formatter');
const config = require('../config/config');

// Get all job postings
exports.getAllJobPostings = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.pageSize, 10) || config.api.defaultPageSize;
    
    // Get job postings and pagination info from service
    const { jobPostings, pagination } = await jobService.getAllJobPostings(page, limit);

    // Determine response format (XML is default, JSON if specified)
    const format = req.query.format?.toLowerCase() === 'json' || 
                  (req.headers['accept']?.toLowerCase().includes('application/json') && 
                   !req.query.format) ? 'json' : config.api.defaultResponseFormat;

    // Return response based on requested format
    if (format === 'json') {
      return res.status(200).json(formatSuccessResponse(jobPostings, { pagination }));
    } else {
      // XML format (default)
      const xmlResponse = jobService.buildXml(jobPostings);
      res.set('Content-Type', 'application/xml');
      return res.status(200).send(xmlResponse);
    }
  } catch (err) {
    next(err);
  }
};

// Get job posting by ID
exports.getJobPostingById = async (req, res, next) => {
  try {
    const jobPosting = await jobService.getJobPostingById(req.params.id);
    
    if (!jobPosting) {
      return res.status(404).json(formatSuccessResponse(null, { 
        error: 'Job posting not found' 
      }));
    }

    const format = req.query.format?.toLowerCase() === 'json' || 
                  req.headers['accept']?.toLowerCase().includes('application/json') ? 'json' : config.api.defaultResponseFormat;

    if (format === 'json') {
      return res.status(200).json(formatSuccessResponse(jobPosting));
    } else {
      // XML format
      const xmlResponse = jobService.buildXml([jobPosting]);
      res.set('Content-Type', 'application/xml');
      return res.status(200).send(xmlResponse);
    }
  } catch (err) {
    next(err);
  }
};

// Create new job posting
exports.createJobPosting = async (req, res, next) => {
  try {
    const jobPosting = await jobService.createJobPosting(req.body);
    res.status(201).json(formatSuccessResponse(jobPosting));
  } catch (err) {
    next(err);
  }
};

// Update job posting
exports.updateJobPosting = async (req, res, next) => {
  try {
    const jobPosting = await jobService.updateJobPosting(req.params.id, req.body);
    
    if (!jobPosting) {
      return res.status(404).json(formatSuccessResponse(null, { 
        error: 'Job posting not found' 
      }));
    }

    res.status(200).json(formatSuccessResponse(jobPosting));
  } catch (err) {
    next(err);
  }
};

// Delete job posting
exports.deleteJobPosting = async (req, res, next) => {
  try {
    const jobPosting = await jobService.deleteJobPosting(req.params.id);
    
    if (!jobPosting) {
      return res.status(404).json(formatSuccessResponse(null, { 
        error: 'Job posting not found' 
      }));
    }

    res.status(204).json(formatSuccessResponse(null, {
      message: 'Job posting deleted successfully'
    }));
  } catch (err) {
    next(err);
  }
};
