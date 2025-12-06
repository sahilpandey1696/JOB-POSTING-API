const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../src/app');
const JobPosting = require('../../src/models/job-posting');
const { connectDB } = require('../../src/config/db');

// Mock database connection
jest.mock('../../src/config/db', () => ({
  connectDB: jest.fn().mockResolvedValue()
}));

describe('Job Postings API', () => {
  beforeAll(async () => {
    // Set up test database connection
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/job-postings-test');
  });

  beforeEach(async () => {
    // Clear the database before each test
    await JobPosting.deleteMany({});
  });

  afterAll(async () => {
    // Close database connection after all tests
    await mongoose.disconnect();
  });

  // Test GET /api/job-postings
  describe('GET /api/job-postings', () => {
    it('should return an empty list of job postings in XML format', async () => {
      const response = await request(app).get('/api/job-postings');
      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toContain('application/xml');
      expect(response.text).toContain('<jobPostings/>');
    });

    it('should return an empty list of job postings in JSON format', async () => {
      const response = await request(app).get('/api/job-postings?format=json');
      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toContain('application/json');
      expect(response.body.data).toEqual([]);
      expect(response.body.pagination).toBeDefined();
    });

    it('should return job postings when they exist', async () => {
      // Create test job posting
      await JobPosting.create({
        title: 'Test Job',
        description: 'Test Description',
        url: 'https://example.com/test'
      });

      const response = await request(app).get('/api/job-postings?format=json');
      expect(response.status).toBe(200);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].title).toBe('Test Job');
    });
  });

  // Test XML output
  describe('XML Output', () => {
    it('should format job postings correctly in XML', async () => {
      // Create test job posting
      await JobPosting.create({
        title: 'XML Test Job',
        description: 'XML Test Description',
        url: 'https://example.com/xml-test'
      });

      const response = await request(app).get('/api/job-postings');
      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toContain('application/xml');
      expect(response.text).toContain('<title>XML Test Job</title>');
      expect(response.text).toContain('<description>XML Test Description</description>');
      expect(response.text).toContain('<url>https://example.com/xml-test</url>');
    });
  });

  // Test Pagination
  describe('Pagination', () => {
    it('should paginate results correctly', async () => {
      // Create multiple test job postings
      const jobPostings = [];
      for (let i = 1; i <= 25; i++) {
        jobPostings.push({
          title: `Job ${i}`,
          description: `Description ${i}`,
          url: `https://example.com/job-${i}`
        });
      }
      await JobPosting.insertMany(jobPostings);

      // Test first page with 10 items
      const response1 = await request(app).get('/api/job-postings?page=1&pageSize=10&format=json');
      expect(response1.status).toBe(200);
      expect(response1.body.data).toHaveLength(10);
      expect(response1.body.pagination.page).toBe(1);
      expect(response1.body.pagination.pageSize).toBe(10);
      expect(response1.body.pagination.totalItems).toBe(25);
      expect(response1.body.pagination.totalPages).toBe(3);
      expect(response1.body.pagination.hasNextPage).toBe(true);
      expect(response1.body.pagination.hasPrevPage).toBe(false);

      // Test second page
      const response2 = await request(app).get('/api/job-postings?page=2&pageSize=10&format=json');
      expect(response2.status).toBe(200);
      expect(response2.body.data).toHaveLength(10);
      expect(response2.body.pagination.page).toBe(2);
      expect(response2.body.pagination.hasNextPage).toBe(true);
      expect(response2.body.pagination.hasPrevPage).toBe(true);
    });
  });
});
