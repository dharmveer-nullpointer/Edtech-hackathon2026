const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
  week: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String },
  resources: [{
    name: String,
    url: String,
    type: { type: String, enum: ['Video', 'Article', 'Course', 'Practice', 'Project'] }
  }],
  skills: [String]
});

const roadmapSchema = new mongoose.Schema({
  skillName: { type: String, required: true },
  sector: { type: String, required: true },
  totalWeeks: { type: Number, default: 12 },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  steps: [stepSchema],
  prerequisites: [String],
  outcomeJobs: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Roadmap', roadmapSchema);