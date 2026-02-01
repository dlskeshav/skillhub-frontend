const Application = require('../models/Application');
const Job = require('../models/Job');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const User = require('../models/User');
const { calculateRank, evaluateMCQAnswer } = require('../utils/helpers');

// Apply for a Job
exports.applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    // Check if max submissions reached
    if (job.currentSubmissions >= job.maxSubmissions) {
      return res.status(400).json({ success: false, message: 'Job applications are full' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      jobId,
      applicantId: req.user.id,
    });

    if (existingApplication) {
      return res.status(400).json({ success: false, message: 'Already applied to this job' });
    }

    // Get user's resume
    const user = await User.findById(req.user.id);
    if (!user.resume || !user.resume.path) {
      return res.status(400).json({ success: false, message: 'Resume not uploaded. Please upload resume first.' });
    }

    const newApplication = new Application({
      jobId,
      applicantId: req.user.id,
      resume: {
        filename: user.resume.filename,
        path: user.resume.path,
      },
      status: 'applied',
    });

    await newApplication.save();

    // Increment job submission count
    job.currentSubmissions += 1;
    await job.save();

    // Broadcast update via Socket.IO
    req.io.to(`job-${jobId}`).emit('applicationCountUpdate', {
      jobId,
      currentSubmissions: job.currentSubmissions,
      maxSubmissions: job.maxSubmissions,
    });

    res.status(201).json({
      success: true,
      message: 'Applied successfully',
      application: newApplication,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Applicant Applications
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicantId: req.user.id })
      .populate('jobId')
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

// Get Application Details
exports.getApplicationDetails = async (req, res) => {
  try {
    const application = await Application.findById(req.params.applicationId)
      .populate('jobId')
      .populate('applicantId')
      .populate('submissionId');

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    // Verify ownership
    if (application.applicantId._id.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Upload Resume
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        resume: {
          filename: req.file.filename,
          path: req.file.path,
          uploadedAt: new Date(),
        },
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Resume uploaded successfully',
      resume: user.resume,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Applicant Dashboard
exports.getDashboard = async (req, res) => {
  try {
    const applications = await Application.find({ applicantId: req.user.id });
    const totalApplications = applications.length;
    const evaluatedApplications = applications.filter(app => app.status === 'evaluated').length;
    const shortlistedApplications = applications.filter(app => app.isShortlisted).length;

    const avgScore = applications.length > 0
      ? applications.reduce((sum, app) => sum + (app.score || 0), 0) / applications.length
      : 0;

    res.status(200).json({
      success: true,
      dashboard: {
        totalApplications,
        evaluatedApplications,
        shortlistedApplications,
        averageScore: avgScore.toFixed(2),
        recentApplications: applications.slice(-5),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
