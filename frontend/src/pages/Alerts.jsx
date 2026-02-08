import { useState, useEffect } from 'react';
import { getAlertPrefs, updateAlertPrefs } from '../lib/api';

export default function Alerts() {
  const [riskLevel, setRiskLevel] = useState('MEDIUM');
  const [minDiameterM, setMinDiameterM] = useState(0);
  const [maxMissDistanceKm, setMaxMissDistanceKm] = useState('');
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getAlertPrefs().then((p) => {
      setRiskLevel(p.riskLevel || 'MEDIUM');
      setMinDiameterM(p.minDiameterM ?? 0);
      setMaxMissDistanceKm(p.maxMissDistanceKm != null ? String(p.maxMissDistanceKm) : '');
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaved(false);
    try {
      await updateAlertPrefs({ riskLevel, minDiameterM: Number(minDiameterM) || 0, maxMissDistanceKm: maxMissDistanceKm === '' ? null : Number(maxMissDistanceKm) });
      setSaved(true);
    } catch (err) { console.error(err); }
  };

  if (loading) return <p className="text-neon-cyan font-orbitron">Loading…</p>;

  return (
    <div className="space-y-4">
      <h2 className="font-orbitron font-bold text-2xl text-slate-100">Alert preferences</h2>
      <form onSubmit={handleSave} className="max-w-md space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Minimum risk level</label>
          <select value={riskLevel} onChange={(e) => setRiskLevel(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-white/20 bg-void-800/50 text-slate-100">
            <option value="LOW">LOW</option><option value="MEDIUM">MEDIUM</option><option value="HIGH">HIGH</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Min. diameter (m)</label>
          <input type="number" min="0" value={minDiameterM} onChange={(e) => setMinDiameterM(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-white/20 bg-void-800/50 text-slate-100" />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Max miss distance (km, optional)</label>
          <input type="number" min="0" value={maxMissDistanceKm} onChange={(e) => setMaxMissDistanceKm(e.target.value)} placeholder="e.g. 5000000" className="w-full px-4 py-3 rounded-lg border border-white/20 bg-void-800/50 text-slate-100 placeholder-slate-500" />
        </div>
        <button type="submit" className="px-6 py-3 rounded-lg bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan font-medium hover:bg-neon-cyan/30">Save</button>
        {saved && <p className="text-emerald-400 text-sm">Saved.</p>}
      </form>
    </div>
  );
}
