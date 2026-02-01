const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  questionId: String,
  question: String,
  type: {
    type: String,
    enum: ['MCQ', 'Coding', 'Essay'],
  },
  options: [String], // For MCQ
  correctAnswer: String, // For MCQ
  marks: {
    type: Number,
    default: 1,
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium',
  },
  codeTemplate: String, // For Coding questions
  testCases: [
    {
      input: String,
      expectedOutput: String,
    },
  ],
});

const AssignmentSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    questions: [QuestionSchema],
    totalMarks: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number, // in minutes
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Calculate total marks
AssignmentSchema.pre('save', function (next) {
  this.totalMarks = this.questions.reduce((sum, q) => sum + q.marks, 0);
  next();
});

module.exports = mongoose.model('Assignment', AssignmentSchema);
