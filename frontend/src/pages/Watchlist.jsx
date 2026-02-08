import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getWatchlist, removeFromWatchlist } from '../lib/api';

export default function Watchlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getWatchlist().then((d) => setItems(d.watchlist || [])).catch(() => setItems([])).finally(() => setLoading(false));
  }, []);

  const remove = async (asteroidId) => {
    try {
      await removeFromWatchlist(asteroidId);
      setItems((prev) => prev.filter((w) => w.asteroidId !== asteroidId));
    } catch (err) { console.error(err); }
  };

  if (loading) return <p className="text-neon-cyan font-orbitron">Loading…</p>;

  return (
    <div className="space-y-4">
      <h2 className="font-orbitron font-bold text-2xl text-slate-100">My Watchlist</h2>
      {items.length === 0 ? (
        <p className="text-slate-500">No asteroids saved. <Link to="/asteroids" className="text-neon-cyan hover:underline">Browse Asteroids</Link></p>
      ) : (
        <ul className="space-y-2">
          {items.map((w) => (
            <li key={w.asteroidId} className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-void-800/50">
              <span className="font-medium text-slate-200">{w.name || `Asteroid ${w.asteroidId}`}</span>
              <button onClick={() => remove(w.asteroidId)} className="text-sm text-neon-rose hover:underline">Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
