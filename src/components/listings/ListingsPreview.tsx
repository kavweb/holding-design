import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowLeft, Loader2 } from 'lucide-react';
import type { PropertyListing } from '../../types/listings';
import { fetchFeaturedListings } from '../../lib/api';
import ListingCard from './ListingCard';

/** فقط آگهی‌های ستاره‌دار (ویژه) در صفحه اصلی املاک */
export default function ListingsPreview({ limit = 4 }: { limit?: number }) {
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await fetchFeaturedListings(limit);
      const featured = data.filter((l) => l.isFeatured && l.status === 'published');
      if (!cancelled) {
        setItems(featured.slice(0, limit));
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return (
    <section className="mt-16 md:mt-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-sm font-medium mb-2">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            آگهی‌های ویژه
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">فرصت‌های ملکی منتخب</h2>
          <p className="text-muted mt-2 max-w-xl text-sm md:text-base">
            فقط آگهی‌های ستاره‌دار در این بخش نمایش داده می‌شوند. برای جستجو و مشاهده همه آگهی‌ها وارد فهرست کامل شوید.
          </p>
        </div>
        <Link
          to="/realestate/listings"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-medium text-sm hover:bg-amber-400 transition shrink-0 w-full sm:w-auto"
        >
          مشاهده همه آگهی‌ها
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-muted gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          در حال بارگذاری آگهی‌های ویژه...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-theme bg-card p-8 text-center text-muted text-sm">
          در حال حاضر آگهی ویژه‌ای برای نمایش وجود ندارد.
          <div className="mt-4">
            <Link
              to="/realestate/listings"
              className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-medium"
            >
              رفتن به فهرست آگهی‌ها
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map((item) => (
            <ListingCard key={item.id} listing={item} compact />
          ))}
        </div>
      )}
    </section>
  );
}
