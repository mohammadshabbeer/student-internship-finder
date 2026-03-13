const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password, skills } = req.body;

    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Note: In a real app we MUST hash the password with bcrypt before saving! 
    // Keeping it raw here for simplicity in the school project.
    
    // Convert comma-separated string to array
    let skillsArray = [];
    if (skills) {
      skillsArray = skills.split(',').map(skill => skill.trim());
    }

    user = new User({
      firstName,
      lastName,
      email,
      password, // Raw password
      skills: skillsArray
    });

    await user.save();
    
    res.status(201).json({ message: 'User created successfully', user: { id: user._id, firstName, email, skills: user.skills } });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Compare raw password
    if (password !== user.password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // In a real app, generate a JWT token here
    res.json({ message: 'Logged in successfully', user: { id: user._id, firstName: user.firstName, email: user.email, skills: user.skills } });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
