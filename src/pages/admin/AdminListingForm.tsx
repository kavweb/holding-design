import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Loader2, Save } from 'lucide-react';
import type { PropertyListing, PropertyTypeSlug, ListingType, ListingStatus } from '../../types/listings';
import {
  PROPERTY_TYPE_LABELS,
  LISTING_TYPE_LABELS,
  LISTING_STATUS_LABELS,
  BUILDING_CONDITION_LABELS,
} from '../../types/listings';
import {
  adminCreateListing,
  adminFetchListingById,
  adminUpdateListing,
} from '../../lib/api';
import { isAdminAuthenticated } from '../../lib/auth';

type FormState = {
  title: string;
  mobile: string;
  description: string;
  type: PropertyTypeSlug;
  listingType: ListingType;
  status: ListingStatus;
  province: string;
  city: string;
  district: string;
  neighborhood: string;
  address: string;
  price: string;
  pricePerMeter: string;
  mortgageAmount: string;
  rentAmount: string;
  area: string;
  buildingArea: string;
  bedrooms: string;
  floorNumber: string;
  totalFloors: string;
  buildingAge: string;
  buildingCondition: string;
  documentType: string;
  isFeatured: boolean;
  water: boolean;
  electricity: boolean;
  gas: boolean;
  featureSlugs: string[];
};

const FEATURE_OPTIONS = [
  { slug: 'parking', name: 'پارکینگ' },
  { slug: 'elevator', name: 'آسانسور' },
  { slug: 'storage', name: 'انباری' },
  { slug: 'lobby', name: 'لابی' },
  { slug: 'terrace', name: 'تراس' },
  { slug: 'security_guard', name: 'نگهبان' },
  { slug: 'video_intercom', name: 'آیفون تصویری' },
  { slug: 'cctv', name: 'دوربین مداربسته' },
  { slug: 'duplex', name: 'دوبلکس' },
  { slug: 'open_kitchen', name: 'آشپزخانه اپن' },
];

const emptyForm = (): FormState => ({
  title: '',
  mobile: '',
  description: '',
  type: 'apartment',
  listingType: 'sale',
  status: 'draft',
  province: 'خراسان رضوی',
  city: 'مشهد',
  district: '',
  neighborhood: '',
  address: '',
  price: '',
  pricePerMeter: '',
  mortgageAmount: '',
  rentAmount: '',
  area: '',
  buildingArea: '',
  bedrooms: '',
  floorNumber: '',
  totalFloors: '',
  buildingAge: '',
  buildingCondition: '',
  documentType: '',
  isFeatured: false,
  water: true,
  electricity: true,
  gas: true,
  featureSlugs: [],
});

function listingToForm(l: PropertyListing): FormState {
  return {
    title: l.title ?? '',
    mobile: l.mobile ?? '',
    description: l.description ?? '',
    type: l.type,
    listingType: l.listingType,
    status: l.status,
    province: l.province ?? 'خراسان رضوی',
    city: l.city ?? 'مشهد',
    district: l.district ?? '',
    neighborhood: l.neighborhood ?? '',
    address: l.address ?? '',
    price: l.price != null ? String(l.price) : '',
    pricePerMeter: l.pricePerMeter != null ? String(l.pricePerMeter) : '',
    mortgageAmount: l.mortgageAmount != null ? String(l.mortgageAmount) : '',
    rentAmount: l.rentAmount != null ? String(l.rentAmount) : '',
    area: l.area != null ? String(l.area) : '',
    buildingArea: l.buildingArea != null ? String(l.buildingArea) : '',
    bedrooms: l.bedrooms != null ? String(l.bedrooms) : '',
    floorNumber: l.floorNumber != null ? String(l.floorNumber) : '',
    totalFloors: l.totalFloors != null ? String(l.totalFloors) : '',
    buildingAge: l.buildingAge != null ? String(l.buildingAge) : '',
    buildingCondition: l.buildingCondition ?? '',
    documentType: l.documentType ?? '',
    isFeatured: Boolean(l.isFeatured),
    water: l.water ?? true,
    electricity: l.electricity ?? true,
    gas: l.gas ?? true,
    featureSlugs: (l.features ?? []).filter((f) => f.isAvailable !== false).map((f) => f.slug),
  };
}

function formToPayload(f: FormState): Partial<PropertyListing> {
  const num = (s: string) => (s.trim() === '' ? null : Number(s));
  return {
    title: f.title.trim(),
    mobile: f.mobile.trim(),
    description: f.description.trim() || null,
    type: f.type,
    listingType: f.listingType,
    status: f.status,
    province: f.province || null,
    city: f.city || null,
    district: f.district || null,
    neighborhood: f.neighborhood || null,
    address: f.address || null,
    price: num(f.price),
    pricePerMeter: num(f.pricePerMeter),
    mortgageAmount: num(f.mortgageAmount),
    rentAmount: num(f.rentAmount),
    area: num(f.area),
    buildingArea: num(f.buildingArea),
    bedrooms: num(f.bedrooms) as number | null,
    floorNumber: num(f.floorNumber) as number | null,
    totalFloors: num(f.totalFloors) as number | null,
    buildingAge: num(f.buildingAge) as number | null,
    buildingCondition: (f.buildingCondition || null) as any,
    documentType: f.documentType || null,
    isFeatured: f.isFeatured,
    water: f.water,
    electricity: f.electricity,
    gas: f.gas,
    features: f.featureSlugs.map((slug) => ({
      slug,
      name: FEATURE_OPTIONS.find((x) => x.slug === slug)?.name ?? slug,
      isAvailable: true,
    })),
  };
}

export default function AdminListingForm() {
  const { id } = useParams<{ id: string }>();
  const isNew = !id || id === 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAdminAuthenticated()) navigate('/admin/login', { replace: true });
  }, [navigate]);

  useEffect(() => {
    if (isNew) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      const item = await adminFetchListingById(id!);
      if (!cancelled) {
        if (!item) setError('آگهی یافت نشد');
        else setForm(listingToForm(item));
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id, isNew]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleFeature = (slug: string) => {
    setForm((prev) => ({
      ...prev,
      featureSlugs: prev.featureSlugs.includes(slug)
        ? prev.featureSlugs.filter((s) => s !== slug)
        : [...prev.featureSlugs, slug],
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim() || !form.mobile.trim()) {
      setError('عنوان و موبایل الزامی است.');
      return;
    }
    setSaving(true);
    const payload = formToPayload(form);
    const res = isNew
      ? await adminCreateListing(payload)
      : await adminUpdateListing(id!, payload);
    setSaving(false);
    if (!res.ok) {
      setError(res.message || 'خطا در ذخیره');
      return;
    }
    navigate('/admin/listings', { replace: true });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin" /> بارگذاری...
      </div>
    );
  }

  const fieldClass =
    'w-full px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <Link to="/admin/listings" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 mb-6">
        <ArrowRight className="w-4 h-4" /> بازگشت به لیست آگهی‌ها
      </Link>
      <h1 className="text-2xl font-bold text-primary mb-6">{isNew ? 'آگهی جدید' : 'ویرایش آگهی'}</h1>

      <form onSubmit={onSubmit} className="space-y-6">
        <section className="rounded-2xl border border-theme bg-card p-5 space-y-4">
          <h2 className="font-semibold text-primary">اطلاعات پایه</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="block text-xs text-muted space-y-1 sm:col-span-2">
              <span>عنوان *</span>
              <input className={fieldClass} value={form.title} onChange={(e) => set('title', e.target.value)} required />
            </label>
            <label className="block text-xs text-muted space-y-1">
              <span>موبایل *</span>
              <input className={fieldClass} value={form.mobile} onChange={(e) => set('mobile', e.target.value)} required dir="ltr" />
            </label>
            <label className="block text-xs text-muted space-y-1">
              <span>نوع ملک</span>
              <select className={fieldClass} value={form.type} onChange={(e) => set('type', e.target.value as PropertyTypeSlug)}>
                {Object.entries(PROPERTY_TYPE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-muted space-y-1">
              <span>نوع واگذاری</span>
              <select className={fieldClass} value={form.listingType} onChange={(e) => set('listingType', e.target.value as ListingType)}>
                {Object.entries(LISTING_TYPE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-muted space-y-1">
              <span>وضعیت</span>
              <select className={fieldClass} value={form.status} onChange={(e) => set('status', e.target.value as ListingStatus)}>
                {Object.entries(LISTING_STATUS_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-muted space-y-1 sm:col-span-2">
              <span>توضیحات</span>
              <textarea className={fieldClass + ' min-h-[100px]'} value={form.description} onChange={(e) => set('description', e.target.value)} />
            </label>
            <label className="flex items-center gap-2 text-sm text-secondary sm:col-span-2">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => set('isFeatured', e.target.checked)} />
              آگهی ویژه
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-theme bg-card p-5 space-y-4">
          <h2 className="font-semibold text-primary">موقعیت</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="block text-xs text-muted space-y-1"><span>استان</span>
              <input className={fieldClass} value={form.province} onChange={(e) => set('province', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>شهر</span>
              <input className={fieldClass} value={form.city} onChange={(e) => set('city', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>منطقه</span>
              <input className={fieldClass} value={form.district} onChange={(e) => set('district', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>محله</span>
              <input className={fieldClass} value={form.neighborhood} onChange={(e) => set('neighborhood', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1 sm:col-span-2"><span>آدرس</span>
              <input className={fieldClass} value={form.address} onChange={(e) => set('address', e.target.value)} /></label>
          </div>
        </section>

        <section className="rounded-2xl border border-theme bg-card p-5 space-y-4">
          <h2 className="font-semibold text-primary">مالی و متراژ (تومان)</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="block text-xs text-muted space-y-1"><span>قیمت فروش</span>
              <input type="number" className={fieldClass} value={form.price} onChange={(e) => set('price', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>قیمت هر متر</span>
              <input type="number" className={fieldClass} value={form.pricePerMeter} onChange={(e) => set('pricePerMeter', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>مبلغ رهن</span>
              <input type="number" className={fieldClass} value={form.mortgageAmount} onChange={(e) => set('mortgageAmount', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>اجاره ماهانه</span>
              <input type="number" className={fieldClass} value={form.rentAmount} onChange={(e) => set('rentAmount', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>مساحت (م²)</span>
              <input type="number" className={fieldClass} value={form.area} onChange={(e) => set('area', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>زیربنا (م²)</span>
              <input type="number" className={fieldClass} value={form.buildingArea} onChange={(e) => set('buildingArea', e.target.value)} /></label>
          </div>
        </section>

        <section className="rounded-2xl border border-theme bg-card p-5 space-y-4">
          <h2 className="font-semibold text-primary">مشخصات ساختمان</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="block text-xs text-muted space-y-1"><span>خواب</span>
              <input type="number" className={fieldClass} value={form.bedrooms} onChange={(e) => set('bedrooms', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>طبقه</span>
              <input type="number" className={fieldClass} value={form.floorNumber} onChange={(e) => set('floorNumber', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>تعداد طبقات</span>
              <input type="number" className={fieldClass} value={form.totalFloors} onChange={(e) => set('totalFloors', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>عمر بنا</span>
              <input type="number" className={fieldClass} value={form.buildingAge} onChange={(e) => set('buildingAge', e.target.value)} /></label>
            <label className="block text-xs text-muted space-y-1"><span>وضعیت بنا</span>
              <select className={fieldClass} value={form.buildingCondition} onChange={(e) => set('buildingCondition', e.target.value)}>
                <option value="">—</option>
                {Object.entries(BUILDING_CONDITION_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-muted space-y-1"><span>نوع سند</span>
              <input className={fieldClass} value={form.documentType} onChange={(e) => set('documentType', e.target.value)} /></label>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-secondary">
            <label className="inline-flex items-center gap-2"><input type="checkbox" checked={form.water} onChange={(e) => set('water', e.target.checked)} /> آب</label>
            <label className="inline-flex items-center gap-2"><input type="checkbox" checked={form.electricity} onChange={(e) => set('electricity', e.target.checked)} /> برق</label>
            <label className="inline-flex items-center gap-2"><input type="checkbox" checked={form.gas} onChange={(e) => set('gas', e.target.checked)} /> گاز</label>
          </div>
        </section>

        <section className="rounded-2xl border border-theme bg-card p-5 space-y-3">
          <h2 className="font-semibold text-primary">امکانات</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {FEATURE_OPTIONS.map((f) => (
              <label key={f.slug} className="inline-flex items-center gap-2 text-sm text-secondary">
                <input type="checkbox" checked={form.featureSlugs.includes(f.slug)} onChange={() => toggleFeature(f.slug)} />
                {f.name}
              </label>
            ))}
          </div>
        </section>

        {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

        <button type="submit" disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-medium hover:bg-amber-400 disabled:opacity-60 transition">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? 'در حال ذخیره...' : 'ذخیره آگهی'}
        </button>
      </form>
    </div>
  );
}
