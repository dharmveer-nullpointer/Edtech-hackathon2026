const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');

// GET all skills
router.get('/', async (req, res) => {
  try {
    const { category, trending, sort = '-gapScore', limit = 50 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (trending) filter.trending = trending === 'true';

    const skills = await Skill.find(filter).sort(sort).limit(parseInt(limit));
    res.json({ success: true, count: skills.length, data: skills });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET top gap skills
router.get('/top-gaps', async (req, res) => {
  try {
    const skills = await Skill.find({ gapScore: { $gt: 0 } })
      .sort('-gapScore').limit(10);
    res.json({ success: true, data: skills });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});