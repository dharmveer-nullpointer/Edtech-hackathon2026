const express  = require('express');
const router   = express.Router();
const jwt      = require('jsonwebtoken');
const User     = require('../models/User');

const SECRET = process.env.JWT_SECRET || 'skillbridge_secret_2025';

// ── Middleware: verify JWT ────────────────────────────────────────────────
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1] || req.cookies?.token;
  if (!token) return res.status(401).json({ success: false, error: 'Not logged in' });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch(e) {
    res.status(401).json({ success: false, error: 'Session expired. Please login again.' });
  }
}

// ── POST /api/auth/register ───────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, currentRole, targetSector } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ success: false, error: 'Name, email and password are required.' });

    if (password.length < 6)
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters.' });

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists)
      return res.status(400).json({ success: false, error: 'Email already registered. Please login.' });

    const user = await User.create({ name, email, password, currentRole: currentRole || '', targetSector: targetSector || '' });

    const token = jwt.sign({ id: user._id, email: user.email, name: user.name }, SECRET, { expiresIn: '7d' });

    res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      token,
      user: user.toJSON()
    });
  } catch(err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── POST /api/auth/login ──────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, error: 'Email and password are required.' });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user)
      return res.status(400).json({ success: false, error: 'No account found with this email.' });

    const match = await user.comparePassword(password);
    if (!match)
      return res.status(400).json({ success: false, error: 'Incorrect password.' });

    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign({ id: user._id, email: user.email, name: user.name }, SECRET, { expiresIn: '7d' });

    res.json({
      success: true,
      message: 'Login successful!',
      token,
      user: user.toJSON()
    });
  } catch(err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── GET /api/auth/me — get logged in user profile ─────────────────────────
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, user: user.toJSON() });
  } catch(err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── PUT /api/auth/profile — update profile ────────────────────────────────
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { name, currentRole, targetRole, targetSector, currentSkills, education } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, currentRole, targetRole, targetSector, currentSkills, education },
      { new: true }
    );
    res.json({ success: true, user: user.toJSON() });
  } catch(err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── POST /api/auth/logout ─────────────────────────────────────────────────
router.post('/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out.' });
});

module.exports = { router, authMiddleware };
