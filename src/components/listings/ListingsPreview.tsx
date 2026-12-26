import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowLeft, Loader2 } from 'lucide-react';
import type { PropertyListing } from '../../types/listings';
import { fetchFeaturedListings } from '../../lib/api';
import ListingCard from './ListingCard';

/** فقط آگهی‌های ستاره‌دار (ویژه) در صفحه املاک */
export default function ListingsPreview({ limit = 4 }: { limit?: number }) {
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchFeaturedListings(limit).then((data) => {
      if (cancelled) return;
      setItems(data.filter((item) => item.isFeatured === true && item.status === 'published').slice(0, limit));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [limit]);

  if (loading) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16" aria-live="polite">
        <div className="flex items-center justify-center gap-2 py-8 text-muted text-sm">
          <Loader2 className="w-5 h-5 animate-spin" />
          در حال بارگذاری آگهی‌های ویژه...
        </div>
      </section>
    );
  }

  // آگهی ویژه‌ای نیست؛ کل بخش (عنوان، کارت و دکمه) نمایش داده نمی‌شود.
  if (items.length === 0) return null;

  return (
    <section
      className="mt-16 md:mt-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0"
      aria-labelledby="listings-preview-title"
    >
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-sm font-medium mb-2">
          <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
          آگهی‌های ویژه
        </div>
        <h2 id="listings-preview-title" className="text-2xl md:text-3xl font-bold text-primary">
          فرصت‌های ملکی منتخب
        </h2>
        <p className="text-muted mt-2 max-w-xl text-sm md:text-base">
          فقط آگهی‌های ستاره‌دار در این بخش نمایش داده می‌شوند.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 min-w-0">
        {items.map((item) => (
          <ListingCard key={item.id} listing={item} compact />
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <Link
          to="/realestate/listings"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition"
        >
          مشاهده همه آگهی‌ها
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
