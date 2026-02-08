import { Router } from 'express';
import { fetchNeoFeed, fetchNeoLookup, normalizeNeoFeed, normalizeNeoLookup } from '../services/nasa.js';
import { computeRiskScore } from '../services/risk.js';

const router = Router();

router.get('/feed', async (req, res) => {
  try {
    const feed = await fetchNeoFeed();
    const normalized = normalizeNeoFeed(feed);
    const withRisk = normalized.map((a) => {
      const { riskScore, riskLevel } = computeRiskScore(a);
      return { ...a, riskScore, riskLevel };
    });
    res.json({ asteroids: withRisk, count: withRisk.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Failed to fetch asteroids' });
  }
});

router.get('/lookup/:id', async (req, res) => {
  try {
    const raw = await fetchNeoLookup(req.params.id);
    const asteroid = normalizeNeoLookup(raw);
    const { riskScore, riskLevel } = computeRiskScore(asteroid);
    res.json({ ...asteroid, riskScore, riskLevel });
  } catch (err) {
    if (err.response?.status === 404) return res.status(404).json({ error: 'Asteroid not found' });
    console.error(err);
    res.status(500).json({ error: err.message || 'Failed to fetch asteroid' });
  }
});

export default router;
