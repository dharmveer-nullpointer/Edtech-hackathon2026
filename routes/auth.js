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