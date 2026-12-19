import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { isAdminAuthenticated, loginAdmin } from '../../lib/auth';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />;
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const session = loginAdmin(username, password);
    if (!session) {
      setError('نام کاربری یا رمز عبور نادرست است.');
      return;
    }
    navigate('/admin', { replace: true });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md p-6 md:p-8 rounded-2xl bg-card border border-theme shadow-card">
        <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-primary mb-1">ورود پنل مدیریت</h1>
        <p className="text-sm text-muted mb-6">قیمت‌گذاری آهن و املاک · GIIG</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-muted mb-1.5">نام کاربری</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              className="w-full px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">رمز عبور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="w-full px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50"
            />
          </div>
          {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition"
          >
            ورود
          </button>
        </form>
      </div>
    </div>
  );
}
