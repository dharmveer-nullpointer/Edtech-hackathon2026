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

// GET by category summary
router.get('/by-category', async (req, res) => {
  try {
    const summary = await Skill.aggregate([
      {
        $group: {
          _id: '$category',
          avgDemand: { $avg: '$demandScore' },
          avgSupply: { $avg: '$supplyScore' },
          avgGap: { $avg: '$gapScore' },
          count: { $sum: 1 },
          trendingCount: { $sum: { $cond: ['$trending', 1, 0] } }
        }
      },
      { $sort: { avgGap: -1 } }
    ]);
    res.json({ success: true, data: summary });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST create skill
router.post('/', async (req, res) => {
  try {
    const skill = new Skill(req.body);
    await skill.save();
    res.status(201).json({ success: true, data: skill });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// PUT update skill
router.put('/:id', async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!skill) return res.status(404).json({ success: false, error: 'Skill not found' });
    res.json({ success: true, data: skill });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

module.exports = router;