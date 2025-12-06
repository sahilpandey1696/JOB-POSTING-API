const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const jobRoutes = require('./routes/job-routes');
const { notFoundHandler, errorHandler } = require('./middleware/error-middleware');
const { formatSuccessResponse } = require('./utils/response-formatter');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', jobRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json(formatSuccessResponse({ status: 'ok' }));
});

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

module.exports = app;
