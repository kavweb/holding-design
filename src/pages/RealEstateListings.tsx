import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ArrowRight, Loader2 } from 'lucide-react';
import type { ListingFiltersState, PropertyListing } from '../types/listings';
import { defaultListingFilters } from '../types/listings';
import { fetchListings } from '../lib/api';
import ListingCard from '../components/listings/ListingCard';
import ListingFilters from '../components/listings/ListingFilters';

export default function RealEstateListings() {
  const [filters, setFilters] = useState<ListingFiltersState>({ ...defaultListingFilters });
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      const data = await fetchListings(filters);
      if (!cancelled) {
        setItems(data);
        setLoading(false);
      }
    }, 180);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [filters]);

  const districts = useMemo(() => {
    const set = new Set(
      items.map((i) => i.district).filter((d): d is string => Boolean(d))
    );
    ['الهیه', 'سجاد', 'احمدآباد', 'قاسم‌آباد', 'معلم', 'پیروزی', 'طرقبه'].forEach((d) => set.add(d));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'fa'));
  }, [items]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <div className="mb-8">
        <Link
          to="/realestate"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 transition mb-4"
        >
          <ArrowRight className="w-4 h-4" />
          بازگشت به دپارتمان املاک
        </Link>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">آگهی‌های املاک</h1>
            <p className="text-sm text-muted">جستجو، فیلتر و مشاهده جزئیات ملک‌های فعال در مشهد و حومه</p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <ListingFilters value={filters} onChange={setFilters} districts={districts} />
      </div>

      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-muted">
          {loading ? '...' : `${new Intl.NumberFormat('fa-IR').format(items.length)} آگهی`}
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-muted gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          در حال بارگذاری...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-theme bg-card p-10 text-center">
          <p className="text-primary font-medium mb-1">آگهی‌ای با این فیلترها پیدا نشد</p>
          <p className="text-sm text-muted">فیلترها را تغییر دهید یا پاک کنید.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 min-w-0 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {items.map((item) => (
            <ListingCard key={item.id} listing={item} />
          ))}
        </div>
      )}
    </div>
  );
}
