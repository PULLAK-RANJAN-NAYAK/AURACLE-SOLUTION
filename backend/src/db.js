import initSqlJs from 'sql.js';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '..', 'data', 'cosmicwatch.db');

const dir = path.dirname(dbPath);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

let db = null;

function save() {
  if (db && dbPath) {
    const data = db.export();
    fs.writeFileSync(dbPath, Buffer.from(data));
  }
}

export async function initDb() {
  const SQL = await initSqlJs();
  let buffer;
  if (fs.existsSync(dbPath)) {
    buffer = fs.readFileSync(dbPath);
  }
  db = new SQL.Database(buffer);
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS watchlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      asteroid_id TEXT NOT NULL,
      name TEXT,
      added_at TEXT DEFAULT (datetime('now')),
      UNIQUE(user_id, asteroid_id)
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS alert_prefs (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      risk_level TEXT DEFAULT 'MEDIUM',
      min_diameter_m REAL DEFAULT 0,
      max_miss_distance_km REAL,
      updated_at TEXT DEFAULT (datetime('now'))
    )
  `);
  save();
  console.log('Database ready (SQLite via sql.js)');
}

export function getDb() {
  if (!db) throw new Error('Database not initialized');
  return db;
}

export function saveDb() {
  save();
}

export default { getDb, saveDb };
