const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  jobTitle: String,
  company: String,
  location: String,
  startDate: String,
  endDate: String,
  current: Boolean,
  responsibilities: [String]
});

const educationSchema = new mongoose.Schema({
  degree: String,
  major: String,
  university: String,
  location: String,
  graduationDate: String,
  gpa: String
});

const resumeSchema = new mongoose.Schema({
  // ADD THIS - User Reference
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Header
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  linkedin: String,
  location: String,
  portfolio: String,
  
  // Professional Summary
  summary: String,
  
  // Work Experience
  experience: [experienceSchema],
  
  // Education
  education: [educationSchema],
  
  // Skills
  skills: [String],
  
  // Certifications
  certifications: [{
    name: String,
    issuer: String,
    date: String
  }],
  
  // Projects
  projects: [{
    name: String,
    description: String,
    technologies: [String],
    link: String
  }],
  
  // ATS Score
  atsScore: { type: Number, default: 0 },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resume', resumeSchema);