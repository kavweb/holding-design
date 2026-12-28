import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Factory, Plus, Save, Trash2, Loader2 } from 'lucide-react';
import type { SteelPriceRow } from '../../types/steel';
import {
  adminCreateSteelProduct,
  adminDeactivateSteelProduct,
  adminFetchSteelProducts,
  adminSaveSteelProducts,
} from '../../lib/steelApi';
import { isAdminAuthenticated } from '../../lib/auth';

type Cat = { id: number; name: string; slug: string };
type Mill = { id: number; name: string; slug: string };

function emptyRow(): SteelPriceRow {
  return {
    id: `new-${Date.now()}`,
    productName: '',
    grade: '',
    size: '',
    unit: 'kg',
    price: 0,
    pricePerKg: 0,
    pricePerBranch: undefined,
    weightKg: undefined,
    changePercent: 0,
    updatedAt: new Date().toISOString(),
    isActive: true,
  };
}

export default function AdminSteelPrices() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<SteelPriceRow[]>([]);
  const [categories, setCategories] = useState<Cat[]>([]);
  const [mills, setMills] = useState<Mill[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [newCategoryId, setNewCategoryId] = useState<number | ''>('');

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin/login', { replace: true });
      return;
    }
    let cancelled = false;
    (async () => {
      const data = await adminFetchSteelProducts();
      if (cancelled) return;
      if (data.error === 'unauthorized') {
        navigate('/admin/login', { replace: true });
        return;
      }
      if (data.ok) {
        setRows(data.items);
        setCategories(data.categories ?? []);
        setMills(data.mills ?? []);
        if ((data.categories?.length ?? 0) > 0) setNewCategoryId(data.categories![0].id);
      } else {
        setMessage('بارگذاری از سرور ناموفق بود.');
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const update = (id: string, patch: Partial<SteelPriceRow>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const remove = async (id: string) => {
    if (id.startsWith('new-')) {
      setRows((prev) => prev.filter((r) => r.id !== id));
      return;
    }
    if (!confirm('این محصول غیرفعال شود؟')) return;
    const ok = await adminDeactivateSteelProduct(id);
    if (ok) {
      setRows((prev) => prev.filter((r) => r.id !== id));
      setMessage('محصول غیرفعال شد.');
    } else setMessage('خطا در حذف/غیرفعال‌سازی.');
  };

  const onSave = async () => {
    setSaving(true);
    setMessage('');
    const existing = rows.filter((r) => !String(r.id).startsWith('new-'));
    const drafts = rows.filter((r) => String(r.id).startsWith('new-') && r.productName.trim());

    for (const d of drafts) {
      const unit = d.unit === 'شاخه' || d.unit === 'branch' ? 'branch' : d.unit === 'تن' || d.unit === 'ton' ? 'ton' : 'kg';
      const created = await adminCreateSteelProduct({
        productName: d.productName,
        grade: d.grade,
        size: d.size,
        unit,
        weightKg: d.weightKg,
        pricePerKg: unit === 'kg' ? d.pricePerKg ?? d.price : d.pricePerKg,
        pricePerBranch: unit === 'branch' ? d.pricePerBranch ?? d.price : d.pricePerBranch,
        changePercent: d.changePercent,
        notes: d.notes,
        categoryId: typeof newCategoryId === 'number' ? newCategoryId : undefined,
        categorySlug:
          typeof newCategoryId === 'number'
            ? categories.find((c) => c.id === newCategoryId)?.slug
            : 'rebar',
        millName: d.millName,
      });
      if (!created) {
        setSaving(false);
        setMessage(`خطا در ایجاد محصول «${d.productName}».`);
        return;
      }
    }

    const payload = existing.map((r) => {
      const unit =
        r.unit === 'شاخه' || r.unit === 'branch'
          ? 'branch'
          : r.unit === 'تن' || r.unit === 'ton'
            ? 'ton'
            : r.unit === 'کیلوگرم'
              ? 'kg'
              : r.unit;
      return {
        ...r,
        unit,
        pricePerKg: r.pricePerKg ?? (unit === 'kg' ? r.price : undefined),
        pricePerBranch: r.pricePerBranch ?? (unit === 'branch' ? r.price : undefined),
        weightKg: r.weightKg,
      };
    });

    const ok = payload.length === 0 ? true : await adminSaveSteelProducts(payload);
    if (ok) {
      const refreshed = await adminFetchSteelProducts();
      if (refreshed.ok) setRows(refreshed.items);
      setMessage('ذخیره شد.');
    } else setMessage('خطا در ذخیره قیمت‌ها.');
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin" />
        بارگذاری...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <Link
        to="/admin"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 transition mb-6"
      >
        <ArrowRight className="w-4 h-4" />
        داشبورد ادمین
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Factory className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-primary">قیمت‌گذاری آهن‌آلات</h1>
            <p className="text-sm text-muted">ویرایش محصولات و قیمت روز (MySQL)</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          {categories.length > 0 && (
            <select
              value={newCategoryId}
              onChange={(e) => setNewCategoryId(Number(e.target.value))}
              className="text-sm rounded-lg border border-theme bg-card px-2 py-2 text-primary"
              title="دسته برای محصول جدید"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={() => setRows((p) => [...p, emptyRow()])}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-theme text-sm text-secondary hover:border-amber-500/40 transition"
          >
            <Plus className="w-4 h-4" />
            ردیف جدید
          </button>
          <button
            type="button"
            onClick={() => void onSave()}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-sm font-medium hover:bg-amber-400 transition disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? 'در حال ذخیره...' : 'ذخیره'}
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-4 text-sm px-3 py-2 rounded-lg bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/20">
          {message}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-theme bg-card">
        <table className="w-full text-sm text-right min-w-[900px]">
          <thead>
            <tr className="bg-muted/40 text-secondary text-xs">
              <th className="p-2 font-medium">محصول</th>
              <th className="p-2 font-medium">گرید</th>
              <th className="p-2 font-medium">سایز</th>
              <th className="p-2 font-medium">واحد</th>
              <th className="p-2 font-medium">وزن شاخه</th>
              <th className="p-2 font-medium">کارخانه</th>
              <th className="p-2 font-medium">قیمت کیلو</th>
              <th className="p-2 font-medium">قیمت شاخه</th>
              <th className="p-2 font-medium">٪ تغییر</th>
              <th className="p-2 font-medium">فعال</th>
              <th className="p-2 font-medium" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-theme">
                <td className="p-1.5">
                  <input
                    value={r.productName}
                    onChange={(e) => update(r.id, { productName: e.target.value })}
                    className="w-full min-w-[110px] px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm"
                  />
                </td>
                <td className="p-1.5">
                  <input
                    value={r.grade ?? ''}
                    onChange={(e) => update(r.id, { grade: e.target.value })}
                    className="w-16 px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm"
                  />
                </td>
                <td className="p-1.5">
                  <input
                    value={r.size ?? ''}
                    onChange={(e) => update(r.id, { size: e.target.value })}
                    className="w-16 px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm"
                  />
                </td>
                <td className="p-1.5">
                  <select
                    value={r.unit === 'کیلوگرم' ? 'kg' : r.unit === 'شاخه' ? 'branch' : r.unit}
                    onChange={(e) => update(r.id, { unit: e.target.value })}
                    className="px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm"
                  >
                    <option value="kg">کیلو</option>
                    <option value="branch">شاخه</option>
                    <option value="ton">تن</option>
                  </select>
                </td>
                <td className="p-1.5">
                  <input
                    type="number"
                    value={r.weightKg ?? ''}
                    onChange={(e) =>
                      update(r.id, { weightKg: e.target.value === '' ? undefined : Number(e.target.value) })
                    }
                    className="w-20 px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm tabular-nums"
                  />
                </td>
                <td className="p-1.5">
                  <input
                    value={r.millName ?? ''}
                    onChange={(e) => update(r.id, { millName: e.target.value })}
                    className="w-28 px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm"
                    list="mill-list"
                  />
                </td>
                <td className="p-1.5">
                  <input
                    type="number"
                    value={r.pricePerKg ?? ''}
                    onChange={(e) =>
                      update(r.id, {
                        pricePerKg: e.target.value === '' ? undefined : Number(e.target.value),
                        price: e.target.value === '' ? 0 : Number(e.target.value),
                      })
                    }
                    className="w-28 px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm tabular-nums"
                  />
                </td>
                <td className="p-1.5">
                  <input
                    type="number"
                    value={r.pricePerBranch ?? ''}
                    onChange={(e) =>
                      update(r.id, {
                        pricePerBranch: e.target.value === '' ? undefined : Number(e.target.value),
                      })
                    }
                    className="w-28 px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm tabular-nums"
                  />
                </td>
                <td className="p-1.5">
                  <input
                    type="number"
                    step="0.1"
                    value={r.changePercent ?? 0}
                    onChange={(e) => update(r.id, { changePercent: Number(e.target.value) })}
                    className="w-16 px-2 py-1.5 rounded-lg border border-theme bg-transparent text-primary text-sm tabular-nums"
                  />
                </td>
                <td className="p-2 text-center">
                  <input
                    type="checkbox"
                    checked={r.isActive}
                    onChange={(e) => update(r.id, { isActive: e.target.checked })}
                    className="w-4 h-4 accent-amber-500"
                  />
                </td>
                <td className="p-2">
                  <button
                    type="button"
                    onClick={() => void remove(r.id)}
                    className="p-1.5 rounded-lg text-muted hover:text-red-500 hover:bg-red-500/10 transition"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <datalist id="mill-list">
          {mills.map((m) => (
            <option key={m.id} value={m.name} />
          ))}
        </datalist>
      </div>
      <p className="mt-3 text-xs text-muted">
        برای تیرآهن «قیمت شاخه» و «وزن» را پر کنید؛ قیمت کیلو در صورت خالی بودن محاسبه می‌شود. محصول جدید با دسته
        انتخاب‌شده در بالای صفحه ساخته می‌شود.
      </p>
    </div>
  );
}
