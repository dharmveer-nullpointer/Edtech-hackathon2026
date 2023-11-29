const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');
const Job = require('../models/Job');
const Course = require('../models/Course');

const SECTOR_DEFAULTS = {
  'AI/ML':         ['Python','Machine Learning','TensorFlow','Deep Learning','MLOps','NLP','Computer Vision','PyTorch','Statistics','Large Language Models','Prompt Engineering','LangChain'],
  'Cybersecurity': ['Network Security','Penetration Testing','Cloud Security','Zero Trust Security','SIEM & SOC','Linux','Python','Threat Intelligence','Incident Response','Cryptography'],
  'Data Science':  ['Python','SQL','Machine Learning','Data Engineering','Apache Spark','Statistics','Tableau','Pandas','Real-time Analytics','Feature Engineering','Snowflake','dbt'],
  'Green Energy':  ['Solar PV Design','Energy Storage Systems','Smart Grid Technology','Carbon Footprint Analysis','AutoCAD','MATLAB','Wind Energy Engineering','Energy Modeling','Sustainability'],
  'Cloud':         ['AWS','Kubernetes','Docker','Terraform','CI/CD','Infrastructure as Code','Azure','Linux','Serverless Computing','Cloud Security','Helm','Ansible'],
  'Web Dev':       ['JavaScript','React','Node.js','HTML/CSS','SQL','Git','REST APIs','TypeScript','MongoDB','Docker','Next.js','GraphQL'],
  'Blockchain':    ['Solidity','Ethereum','Web3.js','Smart Contracts','DeFi','JavaScript','Cryptography'],
};

router.post('/gap', async (req, res) => {
  try {
    const { currentSkills, targetSector, targetRole } = req.body;
    if (!targetSector) return res.status(400).json({ success: false, error: 'Target sector is required' });

    // 1. Try live job postings first
    const jobSkillDemand = await Job.aggregate([
      { $match: { sector: targetSector, isActive: true } },
      { $unwind: '$requiredSkills' },
      { $group: { _id: '$requiredSkills', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 15 }
    ]);
    let industrySkills = jobSkillDemand.map(s => s._id);

    // 2. Fallback to Skills collection
    if (industrySkills.length < 5) {
      const sectorSkills = await Skill.find({ category: targetSector }).sort('-demandScore').limit(15);
      if (sectorSkills.length > 0) industrySkills = sectorSkills.map(s => s.name);
    }

    // 3. Final fallback to hardcoded defaults
    if (industrySkills.length < 5) {
      industrySkills = SECTOR_DEFAULTS[targetSector] || SECTOR_DEFAULTS['Web Dev'];
    }

    const userSkillsLower = (currentSkills || []).map(s => s.toLowerCase().trim());
    const missingSkills = industrySkills.filter(s => !userSkillsLower.includes(s.toLowerCase().trim()));
    const strongSkills  = industrySkills.filter(s =>  userSkillsLower.includes(s.toLowerCase().trim()));

    const totalRequired  = industrySkills.length;
    const readinessScore = totalRequired > 0 ? Math.round((strongSkills.length / totalRequired) * 100) : 0;
    const gapScore       = 100 - readinessScore;
    const verdict        = readinessScore >= 70 ? 'Job Ready' : readinessScore >= 40 ? 'Partially Ready' : 'Significant Gap';

    const topGapSkills = await Skill.find({ category: targetSector }).sort('-gapScore').limit(10);
    const recommendedCourses = await Course.find({
      $or: [{ skills: { $in: missingSkills } }, { sector: targetSector }]
    }).sort('-relevanceScore -rating').limit(8);

    res.json({
      success: true,
      data: { targetSector, targetRole, analysis: { totalRequiredSkills: totalRequired, strongSkills, missingSkills, gapScore, readinessScore, verdict }, topGapSkills, recommendedCourses, industryDemand: jobSkillDemand }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/summary', async (req, res) => {
  try {
    const [totalSkills, totalJobs, totalCourses, categoryGaps, trendingSkills] = await Promise.all([
      Skill.countDocuments(),
      Job.countDocuments({ isActive: true }),
      Course.countDocuments(),
      Skill.aggregate([{ $group: { _id: '$category', avgGap: { $avg: '$gapScore' }, count: { $sum: 1 } } }, { $sort: { avgGap: -1 } }]),
      Skill.find({ trending: true }).sort('-gapScore').limit(6)
    ]);
    res.json({ success: true, data: { stats: { totalSkills, totalJobs, totalCourses }, categoryGaps, trendingSkills } });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/trends/:sector', async (req, res) => {
  try {
    const { sector } = req.params;
    const skills = await Skill.find({ category: sector }).sort('-demandScore');
    const jobs   = await Job.find({ sector }).sort('-postedDate').limit(10);
    res.json({ success: true, data: { skills, jobs } });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;