const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const JobSchema = new mongoose.Schema(
  {
    roleId: {
      type: String,
      required: true,
      unique: true,
      default: () => uuidv4(),
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    jobTitle: {
      type: String,
      required: true,
    },
    jobDescription: {
      type: String,
      required: true,
    },
    requiredSkills: [String],
    assignmentType: {
      type: String,
      enum: ['MCQ', 'Coding', 'CaseStudy', 'Mixed'],
      required: true,
    },
    maxSubmissions: {
      type: Number,
      required: true,
      default: 100,
    },
    currentSubmissions: {
      type: Number,
      default: 0,
    },
    applicationDeadline: {
      type: Date,
    },
    salaryRange: {
      min: Number,
      max: Number,
    },
    location: String,
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
      required: true,
    },
    experience: String,
    assignmentTemplate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assignment',
    },
    isActive: {
      type: Boolean,
      default: true,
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

module.exports = mongoose.model('Job', JobSchema);
