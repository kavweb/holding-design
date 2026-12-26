import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { fetchFeaturedListings } from '../../lib/api';
import type { PropertyListing } from '../../types/listings';
import ListingCard from './ListingCard';

/** نمایش آگهی‌های ستاره‌دار در صفحه دپارتمان املاک */
export default function ListingsPreview({ limit = 4 }: { limit?: number }) {
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchFeaturedListings(limit).then((result) => {
      if (cancelled) return;
      setItems(result.items);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [limit]);

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16"
      aria-labelledby="listings-preview-title"
    >
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-sm font-medium mb-2">
          <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
          آگهی‌های ویژه
        </div>
        <h2 id="listings-preview-title" className="text-2xl md:text-3xl font-bold text-primary mb-2">
          فرصت‌های ملکی منتخب
        </h2>
        <p className="text-sm text-muted max-w-xl">
          آگهی‌هایی که توسط مدیریت هلدینگ به‌عنوان موارد ویژه انتخاب شده‌اند.
        </p>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: limit }).map((_, i) => (
            <div key={i} className="h-72 rounded-2xl bg-card border border-theme animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-theme bg-card p-8 text-center text-sm text-muted">
          در حال حاضر آگهی ویژه‌ای برای نمایش وجود ندارد.
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((listing) => (
              <ListingCard key={listing.id} listing={listing} compact />
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <Link
              to="/realestate/listings"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
            >
              نمایش بیشتر
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
