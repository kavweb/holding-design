import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2 } from 'lucide-react';
import { fetchListings } from '../../lib/api';
import type { PropertyListing } from '../../types/listings';
import ListingCard from './ListingCard';

/** نمایش کوتاه آگهی‌ها در صفحه دپارتمان املاک */
export default function ListingsPreview({ limit = 3 }: { limit?: number }) {
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchListings({}).then((res) => {
      setItems(res.items.slice(0, limit));
      setLoading(false);
    });
  }, [limit]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16" aria-labelledby="listings-preview-title">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-medium mb-2">
            <Building2 className="w-4 h-4" />
            آگهی‌های منتخب
          </div>
          <h2 id="listings-preview-title" className="text-2xl md:text-3xl font-bold text-primary mb-2">
            آخرین فرصت‌های ملکی
          </h2>
          <p className="text-sm text-muted max-w-xl">
            نمونه‌ای از آگهی‌های فعال املاک مشهد و سایر مناطق؛ برای جست‌وجو و فیلتر کامل وارد فهرست شوید.
          </p>
        </div>
        <Link
          to="/realestate/listings"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition shrink-0"
        >
          مشاهده همه آگهی‌ها
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: limit }).map((_, i) => (
            <div key={i} className="h-72 rounded-2xl bg-card border border-theme animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-theme bg-card p-8 text-center text-sm text-muted">
          هنوز آگهی فعالی برای نمایش وجود ندارد.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((listing) => (
            <ListingCard key={listing.id} listing={listing} compact />
          ))}
        </div>
      )}
    </section>
  );
}
