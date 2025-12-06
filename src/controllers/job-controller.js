const xml2js = require('xml2js');
const JobPosting = require('../models/job-posting');

// Build XML from job postings
const buildXml = (jobPostings) => {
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
};

// Get all job postings
exports.getAllJobPostings = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.pageSize, 10) || 20;
    const skip = (page - 1) * limit;
    
    // Get count for pagination
    const total = await JobPosting.countDocuments();
    
    // Get job postings with pagination
    const jobPostings = await JobPosting.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Determine response format (XML is default, JSON if specified)
    const format = req.query.format?.toLowerCase() === 'json' || 
                  (req.headers['accept']?.toLowerCase().includes('application/json') && 
                   !req.query.format) ? 'json' : 'xml';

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

    // Return response based on requested format
    if (format === 'json') {
      return res.status(200).json({
        data: jobPostings,
        pagination
      });
    } else {
      // XML format (default)
      const xmlResponse = buildXml(jobPostings);
      res.set('Content-Type', 'application/xml');
      return res.status(200).send(xmlResponse);
    }
  } catch (err) {
    next(err);
  }
};

// Get job posting by ID
exports.getJobPostingById = async (req, res, next) => {
  try {
    const jobPosting = await JobPosting.findById(req.params.id);
    
    if (!jobPosting) {
      return res.status(404).json({ error: 'Job posting not found' });
    }

    const format = req.query.format?.toLowerCase() === 'json' || 
                  req.headers['accept']?.toLowerCase().includes('application/json') ? 'json' : 'xml';

    if (format === 'json') {
      return res.status(200).json({
        data: jobPosting
      });
    } else {
      // XML format
      const xmlResponse = buildXml([jobPosting]);
      res.set('Content-Type', 'application/xml');
      return res.status(200).send(xmlResponse);
    }
  } catch (err) {
    next(err);
  }
};

// Create new job posting
exports.createJobPosting = async (req, res, next) => {
  try {
    const jobPosting = await JobPosting.create(req.body);
    res.status(201).json({
      data: jobPosting
    });
  } catch (err) {
    next(err);
  }
};

// Update job posting
exports.updateJobPosting = async (req, res, next) => {
  try {
    const jobPosting = await JobPosting.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!jobPosting) {
      return res.status(404).json({ error: 'Job posting not found' });
    }

    res.status(200).json({
      data: jobPosting
    });
  } catch (err) {
    next(err);
  }
};

// Delete job posting
exports.deleteJobPosting = async (req, res, next) => {
  try {
    const jobPosting = await JobPosting.findByIdAndDelete(req.params.id);
    
    if (!jobPosting) {
      return res.status(404).json({ error: 'Job posting not found' });
    }

    res.status(204).json({
      data: null
    });
  } catch (err) {
    next(err);
  }
};
