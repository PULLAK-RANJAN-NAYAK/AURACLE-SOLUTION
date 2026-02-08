import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getAsteroidFeed, getWatchlist, addToWatchlist, removeFromWatchlist } from '../lib/api';

function RiskBadge({ level }) {
  const c = { LOW: 'bg-emerald-500/20 text-emerald-400', MEDIUM: 'bg-amber-500/20 text-amber-400', HIGH: 'bg-red-500/20 text-red-400' };
  return <span className={`px-2 py-0.5 rounded text-xs font-medium ${c[level] || ''}`}>{level}</span>;
}

export default function Asteroids() {
  const { user } = useAuth();
  const [asteroids, setAsteroids] = useState([]);
  const [watchlistIds, setWatchlistIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAsteroidFeed().then((d) => { setAsteroids(d.asteroids || []); }).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    getWatchlist().then((d) => setWatchlistIds(new Set((d.watchlist || []).map((w) => w.asteroidId)))).catch(() => {});
  }, [user]);

  const toggleWatch = async (a) => {
    if (!user) return;
    const id = a.id;
    const inList = watchlistIds.has(id);
    try {
      if (inList) {
        await removeFromWatchlist(id);
        setWatchlistIds((prev) => { const n = new Set(prev); n.delete(id); return n; });
      } else {
        await addToWatchlist(id, a.name);
        setWatchlistIds((prev) => new Set([...prev, id]));
      }
    } catch (err) { console.error(err); }
  };

  if (loading) return <p className="text-neon-cyan font-orbitron">Loading…</p>;
  if (error) return <p className="text-neon-rose">{error}</p>;

  return (
    <div className="space-y-4">
      <h2 className="font-orbitron font-bold text-2xl text-slate-100">Near-Earth Asteroids</h2>
      <p className="text-slate-400 text-sm">NASA NeoWs · last 7 days</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-white/10 rounded-lg overflow-hidden">
          <thead><tr className="bg-void-800/80 border-b border-white/10">
            <th className="text-left p-3 text-slate-400">Name</th><th className="text-left p-3 text-slate-400">Risk</th>
            <th className="text-right p-3 text-slate-400">Score</th><th className="text-right p-3 text-slate-400">Diameter (m)</th>
            <th className="text-right p-3 text-slate-400">Velocity</th><th className="text-right p-3 text-slate-400">Miss (km)</th>
            <th className="text-left p-3 text-slate-400">Close approach</th>
            {user && <th className="p-3 text-slate-400">Watch</th>}
          </tr></thead>
          <tbody>
            {asteroids.map((a) => (
              <tr key={a.id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-3 font-medium text-slate-200">{a.name}</td>
                <td className="p-3"><RiskBadge level={a.riskLevel} /></td>
                <td className="p-3 text-right text-slate-300">{a.riskScore}</td>
                <td className="p-3 text-right text-slate-300">{a.estimatedDiameterM?.toFixed(1) ?? '–'}</td>
                <td className="p-3 text-right text-slate-300">{a.relativeVelocityKmPerSec?.toFixed(2) ?? '–'}</td>
                <td className="p-3 text-right text-slate-300">{a.missDistanceKm != null ? (a.missDistanceKm / 1e6).toFixed(2) + 'M' : '–'}</td>
                <td className="p-3 text-slate-400">{a.closeApproachDate ?? '–'}</td>
                {user && (
                  <td className="p-3">
                    <button onClick={() => toggleWatch(a)} className={`text-sm px-2 py-1 rounded border ${watchlistIds.has(a.id) ? 'border-neon-cyan/50 text-neon-cyan' : 'border-white/20 text-slate-400 hover:bg-white/5'}`}>
                      {watchlistIds.has(a.id) ? 'Saved' : 'Save'}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
