import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ArrowLeft, Loader2 } from 'lucide-react';
import type { PropertyListing } from '../../types/listings';
import { fetchFeaturedListings } from '../../lib/api';
import ListingCard from './ListingCard';

export default function ListingsPreview() {
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await fetchFeaturedListings(4);
      if (!cancelled) {
        setItems(data);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mt-16 md:mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-sm font-medium mb-2">
            <Building2 className="w-4 h-4" />
            آگهی‌های منتخب
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">فرصت‌های ملکی پیشنهادی</h2>
          <p className="text-muted mt-2 max-w-xl text-sm md:text-base">
            گزیده‌ای از آگهی‌های فعال در مشهد و حومه — برای مشاهده همه آگهی‌ها و فیلتر پیشرفته به صفحه لیست مراجعه کنید.
          </p>
        </div>
        <Link
          to="/realestate/listings"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-medium text-sm hover:bg-amber-400 transition shrink-0"
        >
          مشاهده همه آگهی‌ها
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-muted gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          در حال بارگذاری آگهی‌ها...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-theme bg-card p-8 text-center text-muted">
          در حال حاضر آگهی فعالی برای نمایش وجود ندارد.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <ListingCard key={item.id} listing={item} compact />
          ))}
        </div>
      )}
    </section>
  );
}
