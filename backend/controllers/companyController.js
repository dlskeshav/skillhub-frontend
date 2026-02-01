const Job = require('../models/Job');
const Application = require('../models/Application');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const { getTopShortlistedCandidates } = require('../utils/helpers');

// Create Job Posting
exports.createJob = async (req, res) => {
  try {
    const {
      jobTitle,
      jobDescription,
      requiredSkills,
      assignmentType,
      maxSubmissions,
      applicationDeadline,
      salaryRange,
      location,
      jobType,
      experience,
    } = req.body;

    if (!jobTitle || !jobDescription || !assignmentType || !jobType) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const newJob = new Job({
      companyId: req.user.id,
      jobTitle,
      jobDescription,
      requiredSkills: requiredSkills || [],
      assignmentType,
      maxSubmissions: maxSubmissions || 100,
      applicationDeadline,
      salaryRange,
      location,
      jobType,
      experience,
    });

    await newJob.save();

    res.status(201).json({
      success: true,
      message: 'Job posted successfully',
      job: newJob,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Jobs Posted by Company
exports.getCompanyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ companyId: req.user.id });

    res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Job Details
exports.getJobDetails = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId).populate('assignmentTemplate');

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Jobs (Public)
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true }).populate('companyId', 'companyName');

    res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Application Count for a Job
exports.getApplicationCount = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.companyId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    const applicationCount = await Application.countDocuments({ jobId: req.params.jobId });

    res.status(200).json({
      success: true,
      applicationCount,
      maxSubmissions: job.maxSubmissions,
      currentSubmissions: job.currentSubmissions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Top 50 Shortlisted Candidates
exports.getShortlistedCandidates = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.companyId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    const applications = await Application.find({ jobId: req.params.jobId })
      .populate('applicantId', 'firstName lastName email')
      .populate('submissionId');

    const shortlisted = getTopShortlistedCandidates(applications, 50);

    res.status(200).json({
      success: true,
      shortlistedCandidates: shortlisted,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Applications for a Job
exports.getJobApplications = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.companyId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    const applications = await Application.find({ jobId: req.params.jobId })
      .populate('applicantId', 'firstName lastName email phone')
      .populate('submissionId')
      .sort('-appliedAt');

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
