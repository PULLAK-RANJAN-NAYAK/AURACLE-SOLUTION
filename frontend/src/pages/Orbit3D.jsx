import { useState, useEffect } from 'react';
import { getAsteroidFeed } from '../lib/api';

export default function Orbit3D() {
  const [asteroids, setAsteroids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAsteroidFeed().then((d) => setAsteroids(d.asteroids || [])).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-neon-cyan font-orbitron">Loading orbit data…</p>;
  if (error) return <p className="text-neon-rose">{error}</p>;

  return (
    <div className="space-y-4">
      <h2 className="font-orbitron font-bold text-2xl text-slate-100">3D Orbit View</h2>
      <p className="text-slate-400 text-sm">Earth at center · {asteroids.length} objects from NASA NeoWs. (3D canvas can be added with Three.js.)</p>
      <div className="p-8 rounded-xl border border-white/10 bg-void-800/50 text-center text-slate-500">
        Placeholder for Three.js 3D scene. Data loaded: {asteroids.length} asteroids.
      </div>
    </div>
  );
}
