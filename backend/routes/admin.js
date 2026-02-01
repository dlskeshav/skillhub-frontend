const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authMiddleware, authorize } = require('../middleware/auth');

// All routes require admin role
router.use(authMiddleware, authorize('admin'));

router.get('/companies', adminController.getAllCompanies);
router.get('/companies/pending', adminController.getPendingVerifications);
router.put('/companies/:userId/verify', adminController.verifyCompany);
router.get('/analytics', adminController.getPlatformAnalytics);
router.put('/jobs/:jobId/deactivate', adminController.deactivateJob);

module.exports = router;
