import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { isAdminAuthenticated, loginAdmin } from '../../lib/auth';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAdminAuthenticated()) return <Navigate to="/admin" replace />;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const session = await loginAdmin(username, password);
      if (!session) {
        setError('نام کاربری یا رمز عبور نادرست است.');
        return;
      }
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err instanceof Error && err.message === 'API_BASE_NOT_CONFIGURED'
        ? 'آدرس API تنظیم نشده است. تنظیمات انتشار را بررسی کنید.'
        : 'ارتباط با سرور برقرار نشد. آدرس API و وضعیت سرویس را بررسی کنید.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md p-6 md:p-8 rounded-2xl bg-card border border-theme shadow-card">
        <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-primary mb-1">ورود پنل مدیریت</h1>
        <p className="text-sm text-muted mb-6">قیمت‌گذاری آهن و املاک · گروه حسن قاسمی</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-muted mb-1.5">نام کاربری</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)}
              autoComplete="username" required
              className="w-full px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50" />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">رمز عبور</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password" required
              className="w-full px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50" />
          </div>
          {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
          <button type="submit" disabled={submitting}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold text-sm transition">
            {submitting ? 'در حال ورود…' : 'ورود'}
          </button>
        </form>
      </div>
    </div>
  );
}
