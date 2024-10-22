require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');

const app = express();

if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ MongoDB Connected');
    if (process.env.AUTO_FETCH_ON_START === 'true') {
      const { runSkillFetch } = require('./services/skillFetcher');
      runSkillFetch().catch(console.error);
    }
    if (process.env.AUTO_FETCH_SCHEDULED === 'true') {
      const INTERVAL = parseInt(process.env.FETCH_INTERVAL_HOURS || '24') * 60 * 60 * 1000;
      setInterval(() => { const { runSkillFetch } = require('./services/skillFetcher'); runSkillFetch().catch(console.error); }, INTERVAL);
    }
  })
  .catch(err => console.error('❌ MongoDB Error:', err));

// Existing routes
app.use('/api/skills',   require('./routes/skills'));
app.use('/api/jobs',     require('./routes/jobs'));
app.use('/api/courses',  require('./routes/courses'));
app.use('/api/users',    require('./routes/users'));
app.use('/api/analysis', require('./routes/analysis'));
app.use('/api/resume',   require('./routes/resume'));
app.use('/api/roadmap',  require('./routes/roadmap'));
app.use('/api/progress', require('./routes/progress'));
app.use('/api/fetch',    require('./routes/fetch'));

// ✅ NEW — Auth route
const { router: authRouter } = require('./routes/auth');
app.use('/api/auth', authRouter);

// Pages
app.get('/',          (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'dashboard.html')));
app.get('/analyze',   (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'analyze.html')));
app.get('/courses',   (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'courses.html')));
app.get('/trends',    (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'trends.html')));
app.get('/resume',    (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'resume.html')));
app.get('/roadmap',   (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'roadmap.html')));
app.get('/progress',  (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'progress.html')));
app.get('/live',      (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'live.html')));

// ✅ NEW — Auth pages
app.get('/login',    (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'login.html')));
app.get('/signup',   (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'signup.html')));
app.get('/profile',  (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'profile.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 SkillBridge → http://localhost:${PORT}`);
  console.log(`🔐 Signup → http://localhost:${PORT}/signup`);
  console.log(`🔑 Login  → http://localhost:${PORT}/login\n`);
});
