const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  provider: { type: String, required: true },
  type: { type: String, enum: ['Course', 'Certification', 'Micro-credential', 'Bootcamp', 'Workshop'] },
  skills: [String],
  sector: String,
  duration: String,
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  rating: { type: Number, min: 0, max: 5, default: 4 },
  price: { type: Number, default: 0 },
  url: String,
  relevanceScore: { type: Number, default: 0 },
  enrollments: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', courseSchema);