const express = require("express");
const router = express.Router();
const Resume = require('../models/resumeModel');
const calculateATSScore = require('../utils/atsCalculator');
const authMiddleware = require('../middleware/authMiddleware');

// Protect all routes
router.use(authMiddleware);

// TEST route
router.get("/", async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resumes', error: error.message });
  }
});

// Get single resume
router.get("/:id", async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.userId });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resume', error: error.message });
  }
});

// CREATE resume
router.post("/create", async (req, res) => {
  try {
    console.log("Received data:", req.body);
    
    // Calculate ATS score
    const atsScore = calculateATSScore(req.body);
    
    // Create resume with userId
    const resumeData = {
      ...req.body,
      userId: req.userId,
      atsScore: atsScore
    };
    
    const resume = new Resume(resumeData);
    await resume.save();
    
    res.json({
      message: "Resume saved successfully",
      resume: resume,
      atsScore: atsScore
    });
  } catch (error) {
    console.error('Error creating resume:', error);
    res.status(500).json({ message: 'Error creating resume', error: error.message });
  }
});

// UPDATE resume
router.put("/:id", async (req, res) => {
  try {
    const atsScore = calculateATSScore(req.body);
    
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { ...req.body, atsScore: atsScore, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    
    res.json({
      message: "Resume updated successfully",
      resume: resume,
      atsScore: atsScore
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating resume', error: error.message });
  }
});

// DELETE resume
router.delete("/:id", async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json({ message: 'Resume deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting resume', error: error.message });
  }
});

module.exports = router;