const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// GET all courses
router.get('/', async (req, res) => {
  try {
    const { sector, difficulty, type, skill, limit = 20 } = req.query;
    const filter = {};
    if (sector) filter.sector = sector;
    if (difficulty) filter.difficulty = difficulty;
    if (type) filter.type = type;
    if (skill) filter.skills = { $in: [skill] };

    const courses = await Course.find(filter)
      .sort('-relevanceScore -rating')
      .limit(parseInt(limit));
    res.json({ success: true, count: courses.length, data: courses });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});