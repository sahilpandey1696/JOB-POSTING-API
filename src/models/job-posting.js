const mongoose = require('mongoose');

const jobPostingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A job posting must have a title'],
      trim: true,
      maxlength: [100, 'A title cannot be longer than 100 characters']
    },
    description: {
      type: String,
      required: [true, 'A job posting must have a description'],
      trim: true
    },
    url: {
      type: String,
      required: [true, 'A job posting must have a URL'],
      trim: true,
      validate: {
        validator: function(v) {
          // Basic URL validation
          return /^https?:\/\/.+\..+/.test(v);
        },
        message: 'Please provide a valid URL'
      }
    },
    company: {
      type: String,
      trim: true
    },
    location: {
      type: String,
      trim: true
    },
    salary: {
      type: String,
      trim: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

const JobPosting = mongoose.model('JobPosting', jobPostingSchema);

module.exports = JobPosting;
