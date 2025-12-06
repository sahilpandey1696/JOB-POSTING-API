# Job Postings API

A service that exposes job postings in XML format for the Swedish Public Employment Service 

## Overview

This application provides a RESTful API that:
- Connects to MongoDB to store and retrieve job postings
- Exposes a public endpoint to access job listings
- Returns job postings in XML format (with optional JSON support)
- Supports pagination for large datasets
- Comes with Docker setup for easy deployment

## Features

- XML and JSON output formats
- Pagination support
- CRUD operations for job postings
- Docker and docker-compose setup
- Unit and integration tests
- CI setup with GitHub Actions

## Tech Stack

- Node.js and Express
- MongoDB and Mongoose
- Docker and docker-compose
- Jest for testing

## API Endpoints

### Get All Job Postings
```
GET /api/job-postings
```

#### Query Parameters
- `page`: Page number (default: 1)
- `pageSize`: Number of results per page (default: 20)
- `format`: Response format (xml or json, default: xml)

#### Example Response (XML)
```xml
<jobPostings>
  <jobPosting>
    <title>Senior Fullstack Developer</title>
    <description>Work with Next.js, Node.js, AWS...</description>
    <url>https://example.com/jobs/1</url>
    <company>Tech Innovators Inc.</company>
    <location>Stockholm, Sweden</location>
    <salary>45,000 - 65,000 SEK monthly</salary>
  </jobPosting>
  <!-- More job postings -->
</jobPostings>
```

#### Example Response (JSON)
```json
{
  "data": [
    {
      "title": "Senior Fullstack Developer",
      "description": "Work with Next.js, Node.js, AWS...",
      "url": "https://example.com/jobs/1",
      "company": "Tech Innovators Inc.",
      "location": "Stockholm, Sweden",
      "salary": "45,000 - 65,000 SEK monthly",
      "createdAt": "2025-12-06T12:00:00.000Z",
      "_id": "60c72b2f9b1d8b2a98f1e3a1"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalPages": 1,
    "totalItems": 1,
    "hasNextPage": false,
    "hasPrevPage": false
  }
}
```

### Get Job Posting by ID
```
GET /api/job-postings/:id
```

### Create Job Posting
```
POST /api/job-postings
```

### Update Job Posting
```
PATCH /api/job-postings/:id
```

### Delete Job Posting
```
DELETE /api/job-postings/:id
```

## Setup Instructions

### Prerequisites
- Docker and docker-compose
- Node.js 16+ (for local development)

### Running with Docker

1. Clone the repository
   ```bash
   git clone https://github.com/sahilpandey1696/job-postings-api.git
   cd job-postings-api
   ```

2. Create a .env file based on the example
   ```bash
   cp env.example .env
   ```

3. Start the application and database with docker-compose
   ```bash
   docker-compose up
   ```

4. The API will be available at http://localhost:3000

### Development Setup

1. Clone the repository
   ```bash
   git clone https://github.com/sahilpandey1696/job-postings-api.git
   cd job-postings-api
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a .env file based on the example
   ```bash
   cp env.example .env
   ```

4. Start MongoDB (using Docker or locally)
   ```bash
   docker-compose up mongodb
   ```

5. Run the development server
   ```bash
   npm run dev
   ```

### Seeding the Database

To populate the database with sample job postings:
```bash
npm run seed or npm run seed:xml
```

### Running Tests

```bash
npm test
```

## Architecture and Design Decisions

### Project Structure
The application follows a clean architecture pattern:
- **Models**: Database schemas and models
- **Controllers**: Request handlers and business logic
- **Routes**: API endpoint definitions
- **Config**: Application configuration
- **Utils**: Utility functions and helpers
- **Tests**: Unit and integration tests

### Design Decisions

1. **XML as Default Format**: XML is the primary output format to meet the requirements of the Swedish Public Employment Service, with JSON as an alternative option.

2. **Pagination**: Implemented to handle potentially large datasets and improve performance.

3. **Docker Setup**: Containerized application and database for easy deployment and consistency across environments.

4. **MongoDB**: NoSQL database chosen for its flexibility with document structures and scalability.

5. **Validation**: Basic validation for input data to ensure data integrity.

### Scaling Considerations

1. **Caching**: For a production environment, implementing Redis caching would improve performance for frequently accessed job postings.

2. **Database Indexing**: The MongoDB collection has appropriate indexes to speed up queries.

3. **Load Balancing**: For high-traffic scenarios, multiple instances behind a load balancer would enhance throughput.

4. **Rate Limiting**: Could be implemented to prevent API abuse.

## License

MIT
