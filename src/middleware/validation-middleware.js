const mongoose = require('mongoose');

/**
 * Validation middleware for job posting routes
 */

// Validate job posting request body
exports.validateJobPostingBody = (req, res, next) => {
  const { title, description, url } = req.body;
  
  const errors = [];
  
  // Required fields validation
  if (!title) errors.push('Job title is required');
  if (!description) errors.push('Job description is required');
  if (!url) errors.push('Job URL is required');
  
  // Field length validations
  if (title && title.length > 100) {
    errors.push('Job title cannot exceed 100 characters');
  }
  
  // URL format validation
  if (url && !/^https?:\/\/.+\..+/.test(url)) {
    errors.push('Please provide a valid URL');
  }
  
  // If there are validation errors, return them
  if (errors.length > 0) {
    return res.status(400).json({
      errors
    });
  }
  
  next();
};

// Validate MongoDB ID
exports.validateMongoId = (req, res, next) => {
  const id = req.params.id;
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      error: 'Invalid ID format'
    });
  }
  
  next();
};

// Validate pagination parameters
exports.validatePagination = (req, res, next) => {
  // Only validate if parameters are present
  if (req.query.page !== undefined) {
    const page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) {
      return res.status(400).json({
        error: 'Page must be a positive integer'
      });
    }
  }
  
  if (req.query.pageSize !== undefined) {
    const pageSize = parseInt(req.query.pageSize, 10);
    if (isNaN(pageSize) || pageSize < 1 || pageSize > 100) {
      return res.status(400).json({
        error: 'Page size must be between 1 and 100'
      });
    }
  }
  
  next();
};
