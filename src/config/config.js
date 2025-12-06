/**
 * Application configuration
 * Centralizes all configuration settings
 */
module.exports = {
  // Environment
  env: process.env.NODE_ENV || 'development',
  
  // Server config
  server: {
    port: parseInt(process.env.PORT, 10) || 3000,
  },
  
  // Database config
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/job-postings',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true
    }
  },
  
  // API config
  api: {
    defaultPageSize: 20,
    maxPageSize: 100,
    defaultResponseFormat: 'xml' // 'xml' or 'json'
  },
  
  // CORS settings
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    preflightContinue: false,
    optionsSuccessStatus: 204
  }
};
