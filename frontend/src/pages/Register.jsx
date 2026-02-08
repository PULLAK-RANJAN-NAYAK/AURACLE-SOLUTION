import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { register as apiRegister } from '../lib/api';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiRegister(email, password);
      login(data.user, data.token);
      navigate('/asteroids');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-8">
      <h2 className="font-orbitron font-bold text-2xl text-slate-100 mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-white/20 bg-void-800/50 text-slate-100 placeholder-slate-500" required />
        <input type="password" placeholder="Password (min 6)" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-white/20 bg-void-800/50 text-slate-100 placeholder-slate-500" required minLength={6} />
        {error && <p className="text-neon-rose text-sm">{error}</p>}
        <button type="submit" disabled={loading} className="w-full py-3 rounded-lg bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan font-medium hover:bg-neon-cyan/30 disabled:opacity-50">Register</button>
      </form>
      <p className="mt-4 text-sm text-slate-500">Already have an account? <Link to="/login" className="text-neon-cyan hover:underline">Sign in</Link></p>
      <Link to="/" className="block mt-4 text-sm text-slate-500 hover:text-neon-cyan">← Back</Link>
    </div>
  );
}
