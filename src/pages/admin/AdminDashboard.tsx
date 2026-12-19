import { Link, Navigate } from 'react-router-dom';
import { Factory, Building2, LogOut } from 'lucide-react';
import { getAdminSession, isAdminAuthenticated, logoutAdmin } from '../../lib/auth';

export default function AdminDashboard() {
  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  const session = getAdminSession();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <div className="flex items-start justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl font-extrabold text-primary mb-1">پنل مدیریت GIIG</h1>
          <p className="text-sm text-muted">
            کاربر: {session?.user} · قیمت‌گذاری آهن و املاک
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            logoutAdmin();
            window.location.href = '/admin/login';
          }}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-red-600 transition"
        >
          <LogOut className="w-4 h-4" />
          خروج
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Link
          to="/admin/prices/steel"
          className="p-6 rounded-2xl bg-card border border-theme shadow-card hover:border-amber-500/40 transition"
        >
          <Factory className="w-8 h-8 text-amber-600 dark:text-amber-400 mb-3" />
          <h2 className="text-lg font-bold text-primary mb-1">قیمت‌گذاری آهن</h2>
          <p className="text-sm text-muted">ویرایش قیمت میلگرد، تیرآهن، ورق و سایر مقاطع</p>
        </Link>
        <Link
          to="/admin/prices/realestate"
          className="p-6 rounded-2xl bg-card border border-theme shadow-card hover:border-amber-500/40 transition"
        >
          <Building2 className="w-8 h-8 text-amber-600 dark:text-amber-400 mb-3" />
          <h2 className="text-lg font-bold text-primary mb-1">قیمت‌گذاری املاک</h2>
          <p className="text-sm text-muted">شاخص قیمت مناطق و انواع ملک (مثلاً مشهد)</p>
        </Link>
      </div>
    </div>
  );
}
