const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');
const { authMiddleware, authorize } = require('../middleware/auth');

// All routes require company role
router.use(authMiddleware, authorize('company'));

router.post('/jobs', companyController.createJob);
router.get('/jobs', companyController.getCompanyJobs);
router.get('/jobs/:jobId', companyController.getJobDetails);
router.get('/jobs/:jobId/applications', companyController.getJobApplications);
router.get('/jobs/:jobId/application-count', companyController.getApplicationCount);
router.get('/jobs/:jobId/shortlisted', companyController.getShortlistedCandidates);

module.exports = router;
