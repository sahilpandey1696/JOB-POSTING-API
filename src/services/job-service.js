const JobPosting = require('../models/job-posting');
const xml2js = require('xml2js');

/**
 * Service layer for job posting operations
 * Handles business logic related to job postings
 */
class JobService {
  /**
   * Build XML from job postings
   * @param {Array} jobPostings - Array of job posting objects
   * @returns {String} XML string representation of job postings
   */
  buildXml(jobPostings) {
    const builder = new xml2js.Builder({
      rootName: 'jobPostings',
      renderOpts: { 'pretty': true, 'indent': '  ', 'newline': '\n' }
    });

    const xmlObj = {
      jobPosting: jobPostings.map(job => ({
        title: job.title,
        description: job.description,
        url: job.url,
        ...(job.company && { company: job.company }),
        ...(job.location && { location: job.location }),
        ...(job.salary && { salary: job.salary })
      }))
    };

    return builder.buildObject(xmlObj);
  }

  /**
   * Get all job postings with pagination
   * @param {Number} page - Page number
   * @param {Number} limit - Items per page
   * @returns {Object} Object containing job postings and pagination info
   */
  async getAllJobPostings(page = 1, limit = 20) {
    // Get count for pagination
    const total = await JobPosting.countDocuments();
    
    // Get job postings with pagination
    const jobPostings = await JobPosting.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    // Prepare pagination info
    const totalPages = Math.ceil(total / limit);
    const pagination = {
      page,
      pageSize: limit,
      totalPages,
      totalItems: total,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    };

    return { jobPostings, pagination };
  }

  /**
   * Get job posting by ID
   * @param {String} id - Job posting ID
   * @returns {Object} Job posting or null if not found
   */
  async getJobPostingById(id) {
    return await JobPosting.findById(id);
  }

  /**
   * Create new job posting
   * @param {Object} jobData - Job posting data
   * @returns {Object} Created job posting
   */
  async createJobPosting(jobData) {
    return await JobPosting.create(jobData);
  }

  /**
   * Update job posting
   * @param {String} id - Job posting ID
   * @param {Object} jobData - Updated job posting data
   * @returns {Object} Updated job posting or null if not found
   */
  async updateJobPosting(id, jobData) {
    return await JobPosting.findByIdAndUpdate(
      id, 
      jobData, 
      { new: true, runValidators: true }
    );
  }

  /**
   * Delete job posting
   * @param {String} id - Job posting ID
   * @returns {Object} Deleted job posting or null if not found
   */
  async deleteJobPosting(id) {
    return await JobPosting.findByIdAndDelete(id);
  }
}

module.exports = new JobService();
