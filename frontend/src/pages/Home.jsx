import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-[80vh] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6 sm:space-y-8"
      >
        <h1 className="font-orbitron font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-balance">
          <span className="text-slate-100">Cosmic Watch</span>
          <br />
          <span className="bg-gradient-to-r from-neon-cyan to-neon-amber bg-clip-text text-transparent">Near-Earth Object Monitoring</span>
        </h1>
        <p className="text-slate-400 text-lg sm:text-xl max-w-xl font-exo font-light leading-relaxed">
          Live data from NASA NeoWs. Risk scores, close approaches, watchlist, and alerts — all in one dashboard.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/asteroids"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan font-medium hover:bg-neon-cyan/30 transition"
          >
            View Asteroids
          </Link>
          <Link
            to="/orbit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neon-amber/10 border border-neon-amber/40 text-neon-amber font-medium hover:bg-neon-amber/20 transition"
          >
            3D Orbit View
          </Link>
          {!user && (
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-slate-300 hover:bg-white/5 transition"
            >
              Register to save & alert
            </Link>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6"
      >
        {[
          { title: 'Real-time feed', desc: 'NASA NeoWs API, last 7 days', icon: '🛸' },
          { title: 'Risk engine', desc: 'Hazardous, diameter, miss distance → score', icon: '⚠️' },
          { title: 'Watchlist & alerts', desc: 'Save asteroids, set alert thresholds', icon: '📌' },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.1 }}
            className="p-4 sm:p-5 rounded-xl border border-white/10 bg-void-800/50 hover:border-neon-cyan/30 transition"
          >
            <span className="text-2xl">{item.icon}</span>
            <h3 className="font-orbitron font-semibold text-slate-100 mt-2">{item.title}</h3>
            <p className="text-slate-500 text-sm mt-1">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
