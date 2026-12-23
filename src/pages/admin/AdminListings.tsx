import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Loader2,
  Plus,
  Pencil,
  Trash2,
  Star,
} from 'lucide-react';
import type { PropertyListing } from '../../types/listings';
import {
  PROPERTY_TYPE_LABELS,
  LISTING_TYPE_LABELS,
  LISTING_STATUS_LABELS,
} from '../../types/listings';
import {
  adminFetchListings,
  adminDeleteListing,
  adminPatchListing,
} from '../../lib/api';
import { isAdminAuthenticated } from '../../lib/auth';

function formatPrice(n?: number | null): string {
  if (n == null) return '—';
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default function AdminListings() {
  const navigate = useNavigate();
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<string>('all');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin/login', { replace: true });
    }
  }, [navigate]);

  const load = async () => {
    setLoading(true);
    setMessage('');
    const res = await adminFetchListings({
      q,
      status: status as any,
      page,
      perPage: 20,
      sort: 'newest',
    });
    setItems(res.data);
    setTotal(res.meta.total);
    setLoading(false);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, status]);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    void load();
  };

  const onDelete = async (id: string) => {
    if (!window.confirm('آیا از حذف این آگهی مطمئن هستید؟')) return;
    setBusyId(id);
    const res = await adminDeleteListing(id);
    setBusyId(null);
    if (!res.ok) {
      setMessage(res.message || 'حذف ناموفق');
      return;
    }
    setMessage('آگهی حذف شد.');
    void load();
  };

  const toggleFeatured = async (item: PropertyListing) => {
    setBusyId(item.id);
    const ok = await adminPatchListing(item.id, { isFeatured: !item.isFeatured });
    setBusyId(null);
    if (!ok) {
      setMessage('تغییر وضعیت ویژه ناموفق بود.');
      return;
    }
    void load();
  };

  const setListingStatus = async (id: string, next: string) => {
    setBusyId(id);
    const ok = await adminPatchListing(id, { status: next });
    setBusyId(null);
    if (!ok) {
      setMessage('تغییر وضعیت ناموفق بود.');
      return;
    }
    void load();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <Link to="/admin" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 mb-3">
            <ArrowRight className="w-4 h-4" />
            بازگشت به داشبورد
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary">مدیریت آگهی‌های املاک</h1>
              <p className="text-sm text-muted">{new Intl.NumberFormat('fa-IR').format(total)} آگهی</p>
            </div>
          </div>
        </div>
        <Link to="/admin/listings/new" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-medium text-sm hover:bg-amber-400 transition">
          <Plus className="w-4 h-4" />
          آگهی جدید
        </Link>
      </div>

      <form onSubmit={onSearch} className="flex flex-wrap gap-3 mb-6">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو عنوان / آدرس / محله..."
          className="flex-1 min-w-[200px] px-3 py-2 rounded-xl bg-card border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50" />
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded-xl bg-card border border-theme text-sm text-primary">
          <option value="all">همه وضعیت‌ها</option>
          {Object.entries(LISTING_STATUS_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <button type="submit" className="px-4 py-2 rounded-xl border border-theme text-sm text-secondary hover:border-amber-500/40 transition">جستجو</button>
      </form>

      {message && (
        <div className="mb-4 text-sm px-3 py-2 rounded-lg bg-amber-500/10 text-amber-800 dark:text-amber-300">{message}</div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20 text-muted gap-2">
          <Loader2 className="w-5 h-5 animate-spin" /> در حال بارگذاری...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-theme bg-card p-10 text-center text-muted">آگهی‌ای یافت نشد. اولین آگهی را ایجاد کنید.</div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-theme bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-theme text-muted text-right">
                <th className="p-3 font-medium">عنوان</th>
                <th className="p-3 font-medium">نوع</th>
                <th className="p-3 font-medium">واگذاری</th>
                <th className="p-3 font-medium">قیمت</th>
                <th className="p-3 font-medium">وضعیت</th>
                <th className="p-3 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-theme/60 hover:bg-muted/40">
                  <td className="p-3">
                    <div className="font-medium text-primary line-clamp-1 max-w-[220px]">
                      {item.isFeatured && <Star className="inline w-3.5 h-3.5 text-amber-500 ml-1" />}
                      {item.title}
                    </div>
                    <div className="text-xs text-muted mt-0.5">{[item.neighborhood, item.district, item.city].filter(Boolean).join(' · ')}</div>
                  </td>
                  <td className="p-3 text-secondary">{PROPERTY_TYPE_LABELS[item.type] ?? item.typeName ?? item.type}</td>
                  <td className="p-3 text-secondary">{LISTING_TYPE_LABELS[item.listingType]}</td>
                  <td className="p-3 text-secondary whitespace-nowrap">
                    {item.listingType === 'sale' && formatPrice(item.price)}
                    {item.listingType === 'rent' && formatPrice(item.rentAmount)}
                    {(item.listingType === 'mortgage' || item.listingType === 'mortgage_rent') && formatPrice(item.mortgageAmount)}
                  </td>
                  <td className="p-3">
                    <select value={item.status} disabled={busyId === item.id}
                      onChange={(e) => void setListingStatus(item.id, e.target.value)}
                      className="px-2 py-1 rounded-lg bg-body border border-theme text-xs">
                      {Object.entries(LISTING_STATUS_LABELS).map(([k, v]) => (
                        <option key={k} value={k}>{v}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-1.5">
                      <button type="button" title="ویژه" disabled={busyId === item.id} onClick={() => void toggleFeatured(item)}
                        className="p-1.5 rounded-lg hover:bg-muted text-muted hover:text-amber-500">
                        <Star className={`w-4 h-4 ${item.isFeatured ? 'fill-amber-500 text-amber-500' : ''}`} />
                      </button>
                      <Link to={`/admin/listings/${item.id}`} className="p-1.5 rounded-lg hover:bg-muted text-muted hover:text-amber-600" title="ویرایش">
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button type="button" title="حذف" disabled={busyId === item.id} onClick={() => void onDelete(item.id)}
                        className="p-1.5 rounded-lg hover:bg-muted text-muted hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {total > 20 && (
        <div className="flex justify-center gap-2 mt-6">
          <button type="button" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded-lg border border-theme text-sm disabled:opacity-40">قبلی</button>
          <span className="text-sm text-muted self-center">صفحه {page}</span>
          <button type="button" disabled={page * 20 >= total} onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1.5 rounded-lg border border-theme text-sm disabled:opacity-40">بعدی</button>
        </div>
      )}
    </div>
  );
}
