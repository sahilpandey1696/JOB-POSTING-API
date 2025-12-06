const express = require('express');
const jobController = require('../controllers/job-controller');

const router = express.Router();

// Main endpoint for job postings
router.route('/job-postings')
  .get(jobController.getAllJobPostings)
  .post(jobController.createJobPosting);

// Operations on specific job posting by ID
router.route('/job-postings/:id')
  .get(jobController.getJobPostingById)
  .patch(jobController.updateJobPosting)
  .delete(jobController.deleteJobPosting);

module.exports = router;
