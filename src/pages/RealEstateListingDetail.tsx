import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Maximize2, BedDouble, Loader2, Check } from 'lucide-react';
import { fetchListingById } from '../lib/api';
import type { PropertyListing } from '../types/listings';
import {
  PROPERTY_TYPE_LABELS,
  LISTING_TYPE_LABELS,
  LISTING_STATUS_LABELS,
  BUILDING_CONDITION_LABELS,
} from '../types/listings';

function formatPrice(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default function RealEstateListingDetail() {
  const { id } = useParams();
  const [item, setItem] = useState<PropertyListing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    fetchListingById(id).then((res) => {
      if (!cancelled) {
        setItem(res);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted gap-2">
        <Loader2 className="w-5 h-5 animate-spin" /> بارگذاری...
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

  const cover =
    item.coverImage ||
    item.images?.find((img) => img.isCover)?.url ||
    item.images?.[0]?.url ||
    null;
  const location = [item.neighborhood, item.district, item.city].filter(Boolean).join(' · ');

  let priceText = 'توافقی';
  if (item.listingType === 'sale' && item.price != null) priceText = `${formatPrice(item.price)} تومان`;
  else if (item.listingType === 'rent' && item.rentAmount != null)
    priceText = `${formatPrice(item.rentAmount)} تومان / ماه`;
  else if (item.listingType === 'mortgage' && item.mortgageAmount != null)
    priceText = `رهن ${formatPrice(item.mortgageAmount)} تومان`;
  else if (item.listingType === 'mortgage_rent') {
    const parts: string[] = [];
    if (item.mortgageAmount != null) parts.push(`رهن ${formatPrice(item.mortgageAmount)}`);
    if (item.rentAmount != null) parts.push(`اجاره ${formatPrice(item.rentAmount)}/ماه`);
    if (parts.length) priceText = parts.join(' + ');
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
            {cover ? (
              <img src={cover} alt={item.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted text-sm">تصویر به‌زودی</div>
            )}
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-primary mb-3 leading-snug">{item.title}</h1>
          {location && (
            <p className="flex items-center gap-1.5 text-sm text-muted mb-4">
              <MapPin className="w-4 h-4" />
              {location}
            </p>
          )}
          {item.description && (
            <p className="text-secondary leading-relaxed text-sm md:text-base mb-6">{item.description}</p>
          )}
          {item.features && item.features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.features
                .filter((f) => f.isAvailable !== false)
                .map((f) => (
                  <span
                    key={f.slug}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-card border border-theme text-secondary"
                  >
                    <Check className="w-3 h-3 text-amber-500" />
                    {f.name}
                  </span>
                ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-card border border-theme shadow-card">
            <p className="text-xl font-bold text-amber-700 dark:text-amber-400 mb-4">{priceText}</p>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">نوع واگذاری</dt>
                <dd className="text-primary font-medium">{LISTING_TYPE_LABELS[item.listingType]}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">نوع ملک</dt>
                <dd className="text-primary font-medium">
                  {PROPERTY_TYPE_LABELS[item.type] ?? item.typeName ?? item.type}
                </dd>
              </div>
              {item.area != null && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">مساحت</dt>
                  <dd className="text-primary font-medium inline-flex items-center gap-1">
                    <Maximize2 className="w-3.5 h-3.5" /> {formatPrice(item.area)} م²
                  </dd>
                </div>
              )}
              {item.buildingArea != null && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">زیربنا</dt>
                  <dd className="text-primary font-medium">{formatPrice(item.buildingArea)} م²</dd>
                </div>
              )}
              {item.bedrooms != null && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">خواب</dt>
                  <dd className="text-primary font-medium inline-flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5" /> {item.bedrooms}
                  </dd>
                </div>
              )}
              {item.buildingCondition && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">وضعیت بنا</dt>
                  <dd className="text-primary font-medium">
                    {BUILDING_CONDITION_LABELS[item.buildingCondition] ?? item.buildingCondition}
                  </dd>
                </div>
              )}
              {item.documentType && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">نوع سند</dt>
                  <dd className="text-primary font-medium">{item.documentType}</dd>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <dt className="text-muted">وضعیت آگهی</dt>
                <dd className="text-primary font-medium">
                  {LISTING_STATUS_LABELS[item.status] ?? item.status}
                </dd>
              </div>
            </dl>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-theme">
            <a
              href={`tel:${item.mobile}`}
              className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
            >
              <Phone className="w-4 h-4" />
              تماس: {item.mobile}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
