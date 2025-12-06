/**
 * Formats API responses consistently
 */

/**
 * Formats a successful response
 * @param {Object} data - Data to include in response
 * @param {Object} meta - Additional metadata
 * @returns {Object} Formatted response object
 */
exports.formatSuccessResponse = (data, meta = {}) => {
  return {
    success: true,
    data,
    ...meta
  };
};

/**
 * Formats an error response
 * @param {String} message - Error message
 * @param {Number} statusCode - HTTP status code
 * @param {Array} errors - Detailed error messages
 * @returns {Object} Formatted error response
 */
exports.formatErrorResponse = (message, statusCode = 500, errors = []) => {
  return {
    success: false,
    error: {
      message,
      statusCode,
      errors: errors.length > 0 ? errors : undefined
    }
  };
};
