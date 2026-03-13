const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  location: String,
  type: {
    type: String,
    enum: ['Internship', 'Job'],
    required: true,
  },
  workModality: {
    type: String,
    enum: ['Remote', 'Local', 'Hybrid'],
    default: 'Remote',
  },
  compensation: String,
  duration: String,
  skills: {
    type: [String],
    default: [],
  },
  description: String,
  logo: String,
  postedAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Job', JobSchema);
