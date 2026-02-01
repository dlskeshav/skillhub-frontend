const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema(
  {
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assignment',
      required: true,
    },
    applicantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    answers: [
      {
        questionId: String,
        answer: String, // MCQ selection or code
        submittedAt: Date,
      },
    ],
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['draft', 'submitted', 'evaluated'],
      default: 'submitted',
    },
    score: {
      type: Number,
      default: 0,
    },
    evaluation: {
      totalMarks: Number,
      marksObtained: Number,
      percentage: Number,
      questionEvaluations: [
        {
          questionId: String,
          marksObtained: Number,
          feedback: String,
        },
      ],
    },
    evaluatedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Submission', SubmissionSchema);
