const express = require('express');
const jobController = require('../controllers/job-controller');
const validationMiddleware = require('../middleware/validation-middleware');

const router = express.Router();

// Main endpoint for job postings
router.route('/job-postings')
  .get(validationMiddleware.validatePagination, jobController.getAllJobPostings)
  .post(validationMiddleware.validateJobPostingBody, jobController.createJobPosting);

// Operations on specific job posting by ID
router.route('/job-postings/:id')
  .get(validationMiddleware.validateMongoId, jobController.getJobPostingById)
  .patch(
    validationMiddleware.validateMongoId,
    validationMiddleware.validateJobPostingBody,
    jobController.updateJobPosting
  )
  .delete(validationMiddleware.validateMongoId, jobController.deleteJobPosting);

module.exports = router;
