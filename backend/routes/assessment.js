const express = require('express');
const router = express.Router();
const assessmentController = require('../controllers/assessmentController');
const { authMiddleware } = require('../middleware/auth');

// Public route to get assignment
router.get('/:assignmentId', assessmentController.getAssignment);

// Protected routes
router.post('/create', authMiddleware, assessmentController.createAssignment);
router.post('/submit', authMiddleware, assessmentController.submitAssignment);
router.get('/submission/:submissionId', authMiddleware, assessmentController.getSubmission);

module.exports = router;
