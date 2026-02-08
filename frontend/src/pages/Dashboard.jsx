import { useState, useEffect } from 'react';
import { getUpcomingAlerts } from '../lib/api';

function RiskBadge({ level }) {
  const c = { LOW: 'bg-emerald-500/20 text-emerald-400', MEDIUM: 'bg-amber-500/20 text-amber-400', HIGH: 'bg-red-500/20 text-red-400' };
  return <span className={`px-2 py-0.5 rounded text-xs font-medium ${c[level] || ''}`}>{level}</span>;
}

export default function Dashboard() {
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getUpcomingAlerts().then((d) => setUpcoming(d.upcoming || [])).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-neon-cyan font-orbitron">Loading…</p>;
  if (error) return <p className="text-neon-rose">{error}</p>;

  return (
    <div className="space-y-4">
      <h2 className="font-orbitron font-bold text-2xl text-slate-100">Upcoming close approaches</h2>
      <p className="text-slate-400 text-sm">Asteroids matching your alert preferences.</p>
      {upcoming.length === 0 ? <p className="text-slate-500">None match your settings. Adjust under Alerts.</p> : (
        <ul className="space-y-2">
          {upcoming.map((a) => (
            <li key={a.id} className="p-4 rounded-xl border border-white/10 bg-void-800/50 flex flex-wrap items-center gap-3">
              <span className="font-medium text-slate-200">{a.name}</span>
              <RiskBadge level={a.riskLevel} />
              <span className="text-slate-500 text-sm">Score {a.riskScore} · {a.closeApproachDate}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
