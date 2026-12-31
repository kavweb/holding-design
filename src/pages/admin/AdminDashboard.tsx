import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, LogOut, ArrowLeft, Factory } from 'lucide-react';
import { getAdminUser, isAdminAuthenticated, logoutAdmin } from '../../lib/auth';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const user = getAdminUser();

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin/login', { replace: true });
    }
  }, [navigate]);

  const handleLogout = async () => {
    await logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-primary">پنل ادمین</h1>
            <p className="text-sm text-muted">خوش آمدید{user ? `، ${user}` : ''}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-theme text-sm text-secondary hover:text-red-500 hover:border-red-500/40 transition"
        >
          <LogOut className="w-4 h-4" />
          خروج
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Link
          to="/admin/listings"
          className="group p-6 rounded-2xl bg-card border border-theme hover:border-amber-500/40 transition"
        >
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4 group-hover:scale-105 transition">
            <Building2 className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-semibold text-primary mb-1">مدیریت آگهی‌های املاک</h2>
          <p className="text-sm text-muted mb-4 leading-relaxed">
            افزودن، ویرایش، انتشار و حذف آگهی‌های فروش / رهن / اجاره
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 dark:text-amber-400">
            ورود به بخش
            <ArrowLeft className="w-4 h-4" />
          </span>
        </Link>

        <Link
          to="/admin/prices/steel"
          className="group p-6 rounded-2xl bg-card border border-theme hover:border-amber-500/40 transition"
        >
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4 group-hover:scale-105 transition">
            <Factory className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-semibold text-primary mb-1">قیمت‌گذاری آهن‌آلات</h2>
          <p className="text-sm text-muted mb-4 leading-relaxed">
            ویرایش قیمت روز میلگرد، تیرآهن و افزودن محصول جدید
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 dark:text-amber-400">
            ورود به بخش
            <ArrowLeft className="w-4 h-4" />
          </span>
        </Link>
      </div>
    </div>
  );
}
