import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { initDb } from './db.js';
import authRoutes from './routes/auth.js';
import asteroidRoutes from './routes/asteroids.js';
import watchlistRoutes from './routes/watchlist.js';
import alertRoutes from './routes/alerts.js';

const PORT = process.env.PORT || 4000;
const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/asteroids', asteroidRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/alerts', alertRoutes);

app.get('/api/health', (_, res) => res.json({ ok: true }));

async function start() {
  await initDb();
  app.listen(PORT, () => console.log(`Cosmic Watch API running on http://localhost:${PORT}`));
}

start().catch((err) => {
  console.error('Startup error:', err);
  process.exit(1);
});
