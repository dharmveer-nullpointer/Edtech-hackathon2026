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

// POST recommend courses for missing skills
router.post('/recommend', async (req, res) => {
  try {
    const { missingSkills, sector } = req.body;
    if (!missingSkills || missingSkills.length === 0) {
      return res.status(400).json({ success: false, error: 'Missing skills required' });
    }

    const courses = await Course.find({
      $or: [
        { skills: { $in: missingSkills } },
        { sector: sector }
      ]
    }).sort('-relevanceScore -rating').limit(10);

    res.json({ success: true, count: courses.length, data: courses });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST create course
router.post('/', async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json({ success: true, data: course });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

module.exports = router;