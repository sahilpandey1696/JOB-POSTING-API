const { formatErrorResponse } = require('../utils/response-formatter');

/**
 * Error handling middleware
 */

// Not Found Error - 404
exports.notFoundHandler = (req, res, next) => {
  res.status(404).json(formatErrorResponse('Resource not found', 404));
};

// Global Error Handler
exports.errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let errors = err.errors || [];
  
  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    errors = Object.values(err.errors).map(e => e.message);
  }
  
  // Handle Mongoose cast errors (like invalid ObjectId)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid data format';
  }
  
  // Handle duplicate key errors
  if (err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate value entered';
  }
  
  res.status(statusCode).json(
    formatErrorResponse(message, statusCode, errors)
  );
};
