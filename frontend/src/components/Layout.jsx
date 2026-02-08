import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const navLinks = [
    { to: '/asteroids', label: 'Asteroids' },
    { to: '/orbit', label: '3D Orbit' },
    ...(user ? [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/watchlist', label: 'Watchlist' },
      { to: '/alerts', label: 'Alerts' },
    ] : []),
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-void-900/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="font-orbitron font-bold text-lg sm:text-xl tracking-wider text-neon-cyan">
            COSMIC WATCH
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(({ to, label }) => (
              <Link key={to} to={to} className="text-slate-300 hover:text-neon-cyan transition text-sm font-medium">
                {label}
              </Link>
            ))}
            {user ? (
              <>
                <span className="text-slate-500 text-xs max-w-[140px] truncate" title={user.email}>{user.email}</span>
                <button onClick={handleLogout} className="text-slate-400 hover:text-neon-rose text-sm">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-neon-cyan text-sm">Sign in</Link>
                <Link to="/register" className="px-3 py-1.5 rounded border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10 text-sm">
                  Register
                </Link>
              </>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-white/5"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/10 bg-void-900/95 overflow-hidden"
            >
              <nav className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map(({ to, label }) => (
                  <Link key={to} to={to} onClick={() => setMenuOpen(false)} className="py-2 text-slate-300 hover:text-neon-cyan">
                    {label}
                  </Link>
                ))}
                {user ? (
                  <>
                    <p className="py-2 text-slate-500 text-sm truncate">{user.email}</p>
                    <button onClick={handleLogout} className="py-2 text-left text-neon-rose">Sign out</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMenuOpen(false)} className="py-2 text-neon-cyan">Sign in</Link>
                    <Link to="/register" onClick={() => setMenuOpen(false)} className="py-2 text-neon-cyan">Register</Link>
                  </>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
