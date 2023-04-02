const express = require('express');
const router = express.Router();
const { runSkillFetch } = require('../services/skillFetcher.js');

let isFetching = false;
let lastFetchResult = null;

router.get('/status', (req, res) => {
  res.json({ success: true, isFetching, lastFetch: lastFetchResult });
});

// Trigger via GET (easy browser/demo testing)
router.get('/run', async (req, res) => {
  if (isFetching) return res.json({ success: false, error: 'Already fetching...' });
  isFetching = true;
  try {
    const result = await runSkillFetch();
    lastFetchResult = result;
    res.json(result);
  } catch(e) {
    res.json({ success: false, error: e.message });
  } finally {
    isFetching = false;
  }
});