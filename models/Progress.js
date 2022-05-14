const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subtopics: [{
    name: String,
    completed: { type: Boolean, default: false },
    completedAt: Date
  }],
  completed: { type: Boolean, default: false },
  completedAt: Date
});

const progressSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // session-based or email
  skillName: { type: String, required: true },
  sector: { type: String, required: true },
  topics: [topicSchema],
  totalTopics: { type: Number, default: 0 },
  completedTopics: { type: Number, default: 0 },
  percentComplete: { type: Number, default: 0 },
  startedAt: { type: Date, default: Date.now },
  lastUpdated: { type: Date, default: Date.now }
});

// Auto-calculate progress
progressSchema.pre('save', function(next) {
  let total = 0;
  let completed = 0;
  this.topics.forEach(topic => {
    topic.subtopics.forEach(sub => {
      total++;
      if (sub.completed) completed++;
    });
  });
  this.totalTopics = total;
  this.completedTopics = completed;
  this.percentComplete = total > 0 ? Math.round((completed / total) * 100) : 0;
  this.lastUpdated = new Date();
  next();
});

module.exports = mongoose.model('Progress', progressSchema);