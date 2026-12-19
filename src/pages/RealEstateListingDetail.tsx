import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { fetchListingById } from '../lib/api';
import type { PropertyListing } from '../types/listings';
import { dealTypeLabels, propertyTypeLabels, statusLabels } from '../data/mockListings';

export default function RealEstateListingDetail() {
  const { id } = useParams();
  const [item, setItem] = useState<PropertyListing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchListingById(id).then((res) => {
      setItem(res.item);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="h-80 rounded-2xl bg-card border border-theme animate-pulse" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-primary mb-2">آگهی یافت نشد</h1>
        <Link to="/realestate/listings" className="text-amber-600 dark:text-amber-400 text-sm">
          بازگشت به فهرست آگهی‌ها
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <Link
        to="/realestate/listings"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 transition mb-6"
      >
        <ArrowRight className="w-4 h-4" />
        همه آگهی‌ها
      </Link>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-muted border border-theme mb-6">
            {item.image ? (
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted text-sm">
                تصویر به‌زودی
              </div>
            )}
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-primary mb-3 leading-snug">
            {item.title}
          </h1>
          <p className="flex items-center gap-1.5 text-sm text-muted mb-4">
            <MapPin className="w-4 h-4" />
            {item.city}
            {item.region ? ` · ${item.region}` : ''}
          </p>
          {item.description && (
            <p className="text-secondary leading-relaxed text-sm md:text-base mb-6">{item.description}</p>
          )}
          {item.features && item.features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.features.map((f) => (
                <span key={f} className="px-3 py-1 rounded-full text-xs bg-card border border-theme text-secondary">
                  {f}
                </span>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-card border border-theme shadow-card">
            <p className="text-[11px] font-mono text-muted mb-2">{item.code}</p>
            <p className="text-xl font-bold text-amber-700 dark:text-amber-400 mb-4">
              {item.priceLabel ??
                (item.price != null ? item.price.toLocaleString('fa-IR') : 'قیمت توافقی')}
            </p>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">نوع معامله</dt>
                <dd className="text-primary font-medium">{dealTypeLabels[item.dealType]}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">نوع ملک</dt>
                <dd className="text-primary font-medium">{propertyTypeLabels[item.propertyType]}</dd>
              </div>
              {item.areaBuilt != null && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">زیربنا</dt>
                  <dd className="text-primary font-medium">{item.areaBuilt} م²</dd>
                </div>
              )}
              {item.areaLand != null && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">مساحت زمین</dt>
                  <dd className="text-primary font-medium">{item.areaLand} م²</dd>
                </div>
              )}
              {item.rooms != null && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">اتاق</dt>
                  <dd className="text-primary font-medium">{item.rooms}</dd>
                </div>
              )}
              {item.documentStatus && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">وضعیت سند</dt>
                  <dd className="text-primary font-medium">{item.documentStatus}</dd>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <dt className="text-muted">وضعیت آگهی</dt>
                <dd className="text-primary font-medium">{statusLabels[item.status]}</dd>
              </div>
            </dl>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-theme">
            <div className="flex items-start gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5" />
              <p className="text-xs text-muted leading-relaxed">
                اطلاعات آگهی پس از بررسی اولیه نمایش داده می‌شود و به‌معنای تضمین معامله نیست.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
            >
              <Phone className="w-4 h-4" />
              درخواست بازدید / تماس
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
