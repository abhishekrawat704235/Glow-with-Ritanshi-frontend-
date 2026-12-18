import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, AlertCircle, Sparkles } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';

export default function AdminLogin() {
  const { login, isAuthed } = useAdminAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthed) {
    navigate('/admin', { replace: true });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = login(username.trim(), password);
    if (ok) {
      navigate('/admin');
    } else {
      setError('Invalid username or password. Please try again.');
    }
  }

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center container-px py-16">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-8">
          <Sparkles size={26} className="text-gold-300 mb-3" />
          <h1 className="font-display text-2xl text-ivory">Ritanshi Makeovers</h1>
          <p className="text-ivory/50 text-xs tracking-wide mt-1">ADMIN DASHBOARD</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-ivory rounded-sm p-8 shadow-soft flex flex-col gap-5">
          <div>
            <label className="label-field">Username</label>
            <input
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="admin"
            />
          </div>
          <div>
            <label className="label-field">Password</label>
            <input
              className="input-field"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="flex items-center gap-1.5 text-xs text-wine-500">
              <AlertCircle size={13} /> {error}
            </p>
          )}

          <button type="submit" className="btn-primary mt-2">
            <Lock size={15} /> Log In
          </button>

          <p className="text-[11px] text-ink/40 leading-relaxed text-center mt-2">
            Demo credentials — username <code className="text-ink/60">admin</code>, password{' '}
            <code className="text-ink/60">ritanshi2026</code>. Replace with real authentication before production
            use.
          </p>
        </form>
      </div>
    </div>
  );
}
