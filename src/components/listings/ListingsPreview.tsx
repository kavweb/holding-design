import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ArrowLeft } from 'lucide-react';
import type { PropertyListing } from '../../types/listings';
import { fetchFeaturedListings } from '../../lib/api';
import ListingCard from './ListingCard';

export default function ListingsPreview() {
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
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

  // Keep the entire featured-listings section out of the page when there is nothing to show.
  if (loading || items.length === 0) return null;

  return (
    <section className="mt-16 md:mt-20 min-w-0">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-sm font-medium mb-2">
          <Building2 className="w-4 h-4" />
          آگهی‌های منتخب
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-primary">فرصت‌های ملکی پیشنهادی</h2>
        <p className="text-muted mt-2 max-w-xl text-sm md:text-base">
          گزیده‌ای از آگهی‌های فعال در مشهد و حومه.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 min-w-0">
        {items.map((item) => (
          <ListingCard key={item.id} listing={item} compact />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          to="/realestate/listings"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 text-slate-950 font-medium text-sm hover:bg-amber-400 transition w-full sm:w-auto"
        >
          مشاهده همه آگهی‌ها
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
