const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// GET all jobs
router.get('/', async (req, res) => {
  try {
    const { sector, experience, limit = 20 } = req.query;
    const filter = { isActive: true };
    if (sector) filter.sector = sector;
    if (experience) filter.experience = experience;

    const jobs = await Job.find(filter).sort('-postedDate').limit(parseInt(limit));
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET most demanded skills across all jobs
router.get('/skill-demand', async (req, res) => {
  try {
    const demand = await Job.aggregate([
      { $unwind: '$requiredSkills' },
      {
        $group: {
          _id: '$requiredSkills',
          count: { $sum: 1 },
          sectors: { $addToSet: '$sector' },
          avgSalary: { $avg: '$avgSalary' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);
    res.json({ success: true, data: demand });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});