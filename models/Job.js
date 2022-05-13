const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: String,
  sector: {
    type: String,
    enum: ['AI/ML', 'Cybersecurity', 'Data Science', 'Green Energy', 'Cloud', 'Web Dev', 'Blockchain', 'Other']
  },
  requiredSkills: [{ type: String }],
  preferredSkills: [{ type: String }],
  avgSalary: { type: Number },
  openings: { type: Number, default: 1 },
  location: { type: String, default: 'Remote' },
  experience: { type: String, enum: ['Entry', 'Mid', 'Senior', 'Lead'] },
  postedDate: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Job', jobSchema);