import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, Save } from 'lucide-react';
import { getAdminSession, isAdminAuthenticated } from '../../lib/auth';
import { fetchPropertyPriceIndex, isApiConfigured, savePropertyPriceIndex } from '../../lib/api';
import type { PropertyPriceIndexRow } from '../../types/pricing';

export default function AdminPropertyPrices() {
  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }

  const [rows, setRows] = useState<PropertyPriceIndexRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const session = getAdminSession();

  useEffect(() => {
    fetchPropertyPriceIndex().then((res) => {
      setRows(res.items);
      setLoading(false);
    });
  }, []);

  const updateRow = (id: number | string, field: keyof PropertyPriceIndexRow, value: string) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        if (field === 'minPrice' || field === 'maxPrice' || field === 'avgPrice') {
          return { ...r, [field]: value === '' ? undefined : Number(value) };
        }
        return { ...r, [field]: value };
      }),
    );
  };

  const onSave = async () => {
    setMessage('');
    if (!isApiConfigured()) {
      setMessage('API تنظیم نشده؛ تغییرات فقط محلی است. VITE_API_BASE_URL را ست کنید.');
      return;
    }
    const ok = await savePropertyPriceIndex(rows, session?.token ?? '');
    setMessage(ok ? 'ذخیره شد.' : 'خطا در ذخیره.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      <Link to="/admin" className="inline-flex items-center gap-1 text-sm text-muted hover:text-amber-600 mb-6">
        <ArrowRight className="w-4 h-4" />
        داشبورد
      </Link>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-extrabold text-primary">قیمت‌گذاری املاک (شاخص مناطق)</h1>
        <button
          type="button"
          onClick={onSave}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm"
        >
          <Save className="w-4 h-4" />
          ذخیره
        </button>
      </div>
      {message && <p className="text-sm text-muted mb-4">{message}</p>}
      {loading ? (
        <div className="h-40 rounded-2xl bg-card border border-theme animate-pulse" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-theme bg-card">
          <table className="w-full text-sm text-right min-w-[720px]">
            <thead className="bg-body text-muted">
              <tr>
                <th className="p-3 font-medium">شهر</th>
                <th className="p-3 font-medium">منطقه</th>
                <th className="p-3 font-medium">نوع</th>
                <th className="p-3 font-medium">حداقل</th>
                <th className="p-3 font-medium">میانگین</th>
                <th className="p-3 font-medium">حداکثر</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-theme">
                  <td className="p-2">
                    <input
                      value={r.city}
                      onChange={(e) => updateRow(r.id, 'city', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-body border border-theme text-primary"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      value={r.region ?? ''}
                      onChange={(e) => updateRow(r.id, 'region', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-body border border-theme text-primary"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      value={r.propertyType}
                      onChange={(e) => updateRow(r.id, 'propertyType', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-body border border-theme text-primary"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      value={r.minPrice ?? ''}
                      onChange={(e) => updateRow(r.id, 'minPrice', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-body border border-theme text-primary"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      value={r.avgPrice ?? ''}
                      onChange={(e) => updateRow(r.id, 'avgPrice', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-body border border-theme text-primary"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      value={r.maxPrice ?? ''}
                      onChange={(e) => updateRow(r.id, 'maxPrice', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-body border border-theme text-primary"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
