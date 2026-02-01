const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

// Verify Company
exports.verifyCompany = async (req, res) => {
  try {
    const { userId } = req.params;
    const { status } = req.body;

    if (!['verified', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { verificationStatus: status },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'Company not found' });
    }

    res.status(200).json({
      success: true,
      message: `Company ${status} successfully`,
      user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Companies (Admin)
exports.getAllCompanies = async (req, res) => {
  try {
    const companies = await User.find({ role: 'company' }).select('-password');

    const companiesWithJobCount = await Promise.all(
      companies.map(async (company) => {
        const jobCount = await Job.countDocuments({ companyId: company._id });
        return {
          ...company.toObject(),
          jobCount,
        };
      })
    );

    res.status(200).json({
      success: true,
      companies: companiesWithJobCount,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Platform Analytics
exports.getPlatformAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalApplicants = await User.countDocuments({ role: 'applicant' });
    const totalCompanies = await User.countDocuments({ role: 'company' });
    const verifiedCompanies = await User.countDocuments({
      role: 'company',
      verificationStatus: 'verified',
    });
    const totalJobs = await Job.countDocuments({ isActive: true });
    const totalApplications = await Application.countDocuments();
    const shortlistedApplications = await Application.countDocuments({ isShortlisted: true });

    // Jobs per company
    const jobsPerCompany = await Job.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$companyId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    // Applications per job
    const applicationsPerJob = await Application.aggregate([
      { $group: { _id: '$jobId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    const completionRate = totalApplications > 0
      ? ((shortlistedApplications / totalApplications) * 100).toFixed(2)
      : 0;

    res.status(200).json({
      success: true,
      analytics: {
        totalUsers,
        totalApplicants,
        totalCompanies,
        verifiedCompanies,
        totalJobs,
        totalApplications,
        shortlistedApplications,
        completionRate: `${completionRate}%`,
        jobsPerCompany,
        applicationsPerJob,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Pending Verifications
exports.getPendingVerifications = async (req, res) => {
  try {
    const pendingCompanies = await User.find({
      role: 'company',
      verificationStatus: 'pending',
    }).select('-password');

    res.status(200).json({
      success: true,
      pendingCompanies,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Deactivate Job
exports.deactivateJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findByIdAndUpdate(jobId, { isActive: false }, { new: true });

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Job deactivated successfully',
      job,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
