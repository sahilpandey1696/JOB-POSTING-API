const mongoose = require('mongoose');
const JobPosting = require('../../src/models/job-posting');

// No need for connection setup - handled by jest.setup.js

describe('JobPosting Model', () => {
  // Test valid job posting
  it('should create a valid job posting', async () => {
    jest.setTimeout(15000); // Increase timeout to 15 seconds
    const validJobPosting = {
      title: 'Test Job Title',
      description: 'Test job description',
      url: 'https://example.com/jobs/test'
    };

    const job = await JobPosting.create(validJobPosting);
    expect(job.title).toBe(validJobPosting.title);
    expect(job.description).toBe(validJobPosting.description);
    expect(job.url).toBe(validJobPosting.url);
  });

  // Test title validation
  it('should fail validation if title is missing', async () => {
    const invalidJob = {
      description: 'Test job description',
      url: 'https://example.com/jobs/test'
    };

    await expect(JobPosting.create(invalidJob)).rejects.toThrow();
  });

  // Test URL validation
  it('should fail validation for invalid URL format', async () => {
    const invalidJob = {
      title: 'Test Job Title',
      description: 'Test job description',
      url: 'invalid-url'
    };

    await expect(JobPosting.create(invalidJob)).rejects.toThrow();
  });
});

// Clean up handled by jest.setup.js
