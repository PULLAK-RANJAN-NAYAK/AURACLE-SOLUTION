import { Router } from 'express';
import { getDb, saveDb } from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

router.get('/', (req, res) => {
  try {
    const db = getDb();
    const rows = db.all(
      'SELECT asteroid_id AS asteroidId, name, added_at AS addedAt FROM watchlist WHERE user_id = ? ORDER BY added_at DESC',
      [req.userId]
    );
    res.json({ watchlist: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  const { asteroidId, name } = req.body;
  if (!asteroidId) return res.status(400).json({ error: 'asteroidId required' });
  try {
    const db = getDb();
    const nameVal = name || `Asteroid ${asteroidId}`;
    db.run(
      'INSERT OR REPLACE INTO watchlist (user_id, asteroid_id, name, added_at) VALUES (?, ?, ?, datetime(\'now\'))',
      [req.userId, asteroidId, nameVal]
    );
    saveDb();
    const row = db.get(
      'SELECT asteroid_id AS asteroidId, name, added_at AS addedAt FROM watchlist WHERE user_id = ? AND asteroid_id = ?',
      [req.userId, asteroidId]
    );
    res.status(201).json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:asteroidId', (req, res) => {
  try {
    const db = getDb();
    db.run('DELETE FROM watchlist WHERE user_id = ? AND asteroid_id = ?', [req.userId, req.params.asteroidId]);
    saveDb();
    res.json({ removed: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
