const express = require('express');
const router = express.Router();
const applicantController = require('../controllers/applicantController');
const { authMiddleware, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes require applicant role
router.use(authMiddleware, authorize('applicant'));

router.post('/jobs/:jobId/apply', applicantController.applyForJob);
router.get('/applications', applicantController.getMyApplications);
router.get('/applications/:applicationId', applicantController.getApplicationDetails);
router.post('/resume', upload.single('resume'), applicantController.uploadResume);
router.get('/dashboard', applicantController.getDashboard);

module.exports = router;
