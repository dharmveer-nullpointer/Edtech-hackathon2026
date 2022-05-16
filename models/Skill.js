const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: {
    type: String,
    enum: ['AI/ML', 'Cybersecurity', 'Data Science', 'Green Energy', 'Cloud', 'Web Dev', 'Blockchain', 'Other'],
    required: true
  },
  demandScore: { type: Number, min: 0, max: 100, default: 50 },
  supplyScore: { type: Number, min: 0, max: 100, default: 50 },
  gapScore: { type: Number },
  trending: { type: Boolean, default: false },
  growthRate: { type: Number, default: 0 },
  avgSalaryBoost: { type: Number, default: 0 },
  tags: [String],
  relatedJobs: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Auto-calculate gap score before save
skillSchema.pre('save', function(next) {
  this.gapScore = this.demandScore - this.supplyScore;
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Skill', skillSchema);