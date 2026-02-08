import { Router } from 'express';
import { getDb, saveDb } from '../db.js';
import { authMiddleware } from '../middleware/auth.js';
import { fetchNeoFeed, normalizeNeoFeed } from '../services/nasa.js';
import { computeRiskScore, meetsMinRiskLevel } from '../services/risk.js';

const router = Router();

router.get('/upcoming', authMiddleware, async (req, res) => {
  try {
    const db = getDb();
    let prefs = db.get(
      'SELECT risk_level AS riskLevel, min_diameter_m AS minDiameterM, max_miss_distance_km AS maxMissDistanceKm FROM alert_prefs WHERE user_id = ?',
      [req.userId]
    );
    if (!prefs) prefs = { riskLevel: 'MEDIUM', minDiameterM: 0, maxMissDistanceKm: null };
    const feed = await fetchNeoFeed();
    const normalized = normalizeNeoFeed(feed);
    const withRisk = normalized.map((a) => {
      const { riskScore, riskLevel } = computeRiskScore(a);
      return { ...a, riskScore, riskLevel };
    });
    const minD = Number(prefs.minDiameterM) || 0;
    const maxMiss = prefs.maxMissDistanceKm != null ? Number(prefs.maxMissDistanceKm) : null;
    const upcoming = withRisk.filter((a) => {
      if (!meetsMinRiskLevel(a.riskLevel, prefs.riskLevel)) return false;
      if (a.estimatedDiameterM < minD) return false;
      if (maxMiss != null && a.missDistanceKm != null && a.missDistanceKm > maxMiss) return false;
      return true;
    });
    res.json({ upcoming, count: upcoming.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Failed to fetch upcoming alerts' });
  }
});

router.get('/prefs', authMiddleware, (req, res) => {
  try {
    const db = getDb();
    let prefs = db.get(
      'SELECT risk_level AS riskLevel, min_diameter_m AS minDiameterM, max_miss_distance_km AS maxMissDistanceKm FROM alert_prefs WHERE user_id = ?',
      [req.userId]
    );
    if (!prefs) prefs = { riskLevel: 'MEDIUM', minDiameterM: 0, maxMissDistanceKm: null };
    res.json(prefs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/prefs', authMiddleware, (req, res) => {
  const { riskLevel, minDiameterM, maxMissDistanceKm } = req.body;
  try {
    const db = getDb();
    db.run(
      `INSERT INTO alert_prefs (user_id, risk_level, min_diameter_m, max_miss_distance_km, updated_at)
       VALUES (?, ?, ?, ?, datetime('now'))
       ON CONFLICT (user_id) DO UPDATE SET
         risk_level = excluded.risk_level,
         min_diameter_m = excluded.min_diameter_m,
         max_miss_distance_km = excluded.max_miss_distance_km,
         updated_at = datetime('now')`,
      [req.userId, riskLevel || 'MEDIUM', minDiameterM != null ? Number(minDiameterM) : 0, maxMissDistanceKm != null ? Number(maxMissDistanceKm) : null]
    );
    saveDb();
    const row = db.get(
      'SELECT risk_level AS riskLevel, min_diameter_m AS minDiameterM, max_miss_distance_km AS maxMissDistanceKm FROM alert_prefs WHERE user_id = ?',
      [req.userId]
    );
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
