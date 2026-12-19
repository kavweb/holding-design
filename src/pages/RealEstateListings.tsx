import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import ListingCard from '../components/listings/ListingCard';
import ListingFilters from '../components/listings/ListingFilters';
import { fetchListings, isApiConfigured } from '../lib/api';
import type { ListingFiltersState, PropertyListing } from '../types/listings';

const initialFilters: ListingFiltersState = {
  q: '',
  dealType: '',
  propertyType: '',
  city: '',
  minPrice: '',
  maxPrice: '',
};

export default function RealEstateListings() {
  const [filters, setFilters] = useState<ListingFiltersState>(initialFilters);
  const [items, setItems] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<'api' | 'mock'>('mock');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const t = window.setTimeout(() => {
      fetchListings(filters).then((res) => {
        if (cancelled) return;
        setItems(res.items);
        setSource(res.source);
        setLoading(false);
      });
    }, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [filters]);

  const cities = useMemo(() => {
    const set = new Set(items.map((i) => i.city));
    return Array.from(set);
  }, [items]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <div className="mb-6">
        <Link
          to="/realestate"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 transition mb-4"
        >
          <ArrowRight className="w-4 h-4" />
          بازگشت به دپارتمان املاک
        </Link>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-medium mb-2">
              <Building2 className="w-4 h-4" />
              آگهی‌های املاک GIIG
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-primary mb-2">
              جست‌وجو و مشاهده آگهی‌های ملکی
            </h1>
            <p className="text-sm text-muted max-w-2xl">
              املاک مشهد و سایر مناطق؛ فیلتر بر اساس نوع معامله، نوع ملک، شهر و بازه قیمت.
            </p>
          </div>
          {!isApiConfigured() && (
            <span className="text-[11px] px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-400">
              نمایش با داده نمونه (API متصل نیست)
            </span>
          )}
          {isApiConfigured() && source === 'api' && (
            <span className="text-[11px] px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400">
              متصل به سرور
            </span>
          )}
        </div>
      </div>

      <div className="mb-8">
        <ListingFilters value={filters} onChange={setFilters} cities={cities.length ? cities : ['مشهد']} />
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-72 rounded-2xl bg-card border border-theme animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 rounded-2xl bg-card border border-theme">
          <p className="text-primary font-medium mb-1">آگهی‌ای با این فیلتر پیدا نشد</p>
          <p className="text-sm text-muted">فیلترها را تغییر دهید یا بعداً دوباره سر بزنید.</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted mb-4">{items.length} آگهی</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
