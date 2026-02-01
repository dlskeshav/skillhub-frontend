const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');

// Public routes - No authentication required
router.get('/', companyController.getAllJobs);
router.get('/:jobId', companyController.getJobDetails);

module.exports = router;
