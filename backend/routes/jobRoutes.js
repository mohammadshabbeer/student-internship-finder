const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// GET /api/jobs (Fetch all jobs)
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ postedAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error retrieving jobs' });
  }
});

// GET /api/jobs/match (Fetch jobs matching skills)
router.get('/match', async (req, res) => {
  try {
    const skillsQuery = req.query.skills;
    
    if (!skillsQuery) {
      const allJobs = await Job.find().sort({ postedAt: -1 });
      return res.json(allJobs);
    }

    // Create an array of regex patterns for case-insensitive partial substring matching
    const userSkills = skillsQuery.split(',').map(s => s.trim()).filter(s => s.length > 0);
    const regexSkills = userSkills.map(skill => new RegExp(skill, 'i'));

    // Find jobs where the "skills" array contains ANY of the regex patterns
    // We use the $in operator. Mongoose implicitly applies regex to array elements.
    const matchedJobs = await Job.find({ skills: { $in: regexSkills } }).sort({ postedAt: -1 });
    
    res.json(matchedJobs);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error filtering jobs' });
  }
});

module.exports = router;
