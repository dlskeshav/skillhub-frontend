const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Application = require('../models/Application');
const { evaluateMCQAnswer } = require('../utils/helpers');

// Create Assignment
exports.createAssignment = async (req, res) => {
  try {
    const { jobId, title, description, questions, duration } = req.body;

    if (!jobId || !title || !questions || !duration) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const newAssignment = new Assignment({
      jobId,
      companyId: req.user.id,
      title,
      description,
      questions,
      duration,
    });

    await newAssignment.save();

    res.status(201).json({
      success: true,
      message: 'Assignment created successfully',
      assignment: newAssignment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Assignment
exports.getAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.assignmentId);

    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }

    res.status(200).json({
      success: true,
      assignment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Submit Assignment
exports.submitAssignment = async (req, res) => {
  try {
    const { applicationId, assignmentId, answers } = req.body;

    if (!applicationId || !assignmentId || !answers) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    // Verify application belongs to user
    const application = await Application.findById(applicationId);
    if (!application || application.applicantId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }

    const newSubmission = new Submission({
      applicationId,
      jobId: application.jobId,
      assignmentId,
      applicantId: req.user.id,
      answers: answers.map(ans => ({
        questionId: ans.questionId,
        answer: ans.answer,
        submittedAt: new Date(),
      })),
      status: 'submitted',
    });

    await newSubmission.save();

    // Update application status
    application.status = 'submitted';
    application.submissionId = newSubmission._id;
    application.submittedAt = new Date();
    await application.save();

    // Auto-evaluate MCQ answers
    const evaluation = evaluateSubmission(newSubmission, assignment);

    newSubmission.status = 'evaluated';
    newSubmission.score = evaluation.score;
    newSubmission.evaluation = evaluation;
    newSubmission.evaluatedAt = new Date();
    await newSubmission.save();

    // Update application with score
    application.status = 'evaluated';
    application.score = evaluation.score;
    await application.save();

    // Broadcast submission update
    req.io.to(`job-${application.jobId}`).emit('submissionUpdate', {
      applicationId,
      status: 'submitted',
      score: evaluation.score,
    });

    res.status(201).json({
      success: true,
      message: 'Assignment submitted successfully',
      submission: newSubmission,
      evaluation,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Evaluate Submission
const evaluateSubmission = (submission, assignment) => {
  let marksObtained = 0;
  const questionEvaluations = [];

  submission.answers.forEach(answer => {
    const question = assignment.questions.find(q => q.questionId === answer.questionId);

    if (question) {
      let marks = 0;

      if (question.type === 'MCQ') {
        marks = evaluateMCQAnswer(answer.answer, question.correctAnswer) * question.marks;
      } else if (question.type === 'Coding') {
        // Simplified coding evaluation - would need proper code execution
        marks = question.marks / 2; // Placeholder
      } else if (question.type === 'Essay') {
        // Essay questions need manual review
        marks = 0;
      }

      marksObtained += marks;

      questionEvaluations.push({
        questionId: answer.questionId,
        marksObtained: marks,
        feedback: marks > 0 ? 'Correct' : 'Incorrect',
      });
    }
  });

  const percentage = (marksObtained / assignment.totalMarks) * 100;

  return {
    totalMarks: assignment.totalMarks,
    marksObtained,
    percentage: parseFloat(percentage.toFixed(2)),
    score: parseFloat(percentage.toFixed(2)), // Score as percentage
    questionEvaluations,
  };
};

// Get Submission
exports.getSubmission = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.submissionId)
      .populate('assignmentId')
      .populate('applicationId');

    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }

    // Verify ownership
    if (submission.applicantId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    res.status(200).json({
      success: true,
      submission,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
