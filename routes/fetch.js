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

// Trigger via POST (used by Live Feed page button)
router.post('/run', async (req, res) => {
  if (isFetching) return res.json({ success: false, error: 'Fetch already in progress.' });
  isFetching = true;
  res.json({ success: true, message: 'Fetch started! Poll /api/fetch/status for updates.' });
  try {
    lastFetchResult = await runSkillFetch();
  } catch(e) {
    lastFetchResult = { success: false, error: e.message, timestamp: new Date().toISOString() };
  } finally {
    isFetching = false;
  }
});

module.exports = router;