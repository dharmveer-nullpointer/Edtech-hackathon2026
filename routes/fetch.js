const express = require('express');
const router = express.Router();
const { runSkillFetch } = require('../services/skillFetcher.js');

let isFetching = false;
let lastFetchResult = null;

router.get('/status', (req, res) => {
  res.json({ success: true, isFetching, lastFetch: lastFetchResult });
});