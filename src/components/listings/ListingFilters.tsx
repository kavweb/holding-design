import { Search } from 'lucide-react';
import type { ListingFiltersState } from '../../types/listings';
import { dealTypeLabels, propertyTypeLabels } from '../../data/mockListings';

interface Props {
  value: ListingFiltersState;
  onChange: (next: ListingFiltersState) => void;
  cities?: string[];
}

const empty: ListingFiltersState = {
  q: '',
  dealType: '',
  propertyType: '',
  city: '',
  minPrice: '',
  maxPrice: '',
};

export default function ListingFilters({ value, onChange, cities = ['مشهد', 'تهران'] }: Props) {
  const set = (key: keyof ListingFiltersState, v: string) => onChange({ ...value, [key]: v });

  return (
    <div className="rounded-2xl bg-card border border-theme p-4 md:p-6 shadow-card space-y-4">
      <div className="relative">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="search"
          value={value.q}
          onChange={(e) => set('q', e.target.value)}
          placeholder="جست‌وجو در عنوان، کد یا محله..."
          className="w-full pr-10 pl-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary placeholder:text-muted focus:outline-none focus:border-amber-500/50"
        />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <select
          value={value.dealType}
          onChange={(e) => set('dealType', e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50"
        >
          <option value="">نوع درخواست</option>
          {Object.entries(dealTypeLabels).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
        <select
          value={value.propertyType}
          onChange={(e) => set('propertyType', e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50"
        >
          <option value="">نوع ملک</option>
          {Object.entries(propertyTypeLabels).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
        <select
          value={value.city}
          onChange={(e) => set('city', e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50"
        >
          <option value="">شهر</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="number"
          inputMode="numeric"
          value={value.minPrice}
          onChange={(e) => set('minPrice', e.target.value)}
          placeholder="حداقل قیمت"
          className="px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary placeholder:text-muted focus:outline-none focus:border-amber-500/50"
        />
        <input
          type="number"
          inputMode="numeric"
          value={value.maxPrice}
          onChange={(e) => set('maxPrice', e.target.value)}
          placeholder="حداکثر قیمت"
          className="px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary placeholder:text-muted focus:outline-none focus:border-amber-500/50"
        />
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onChange({ ...empty })}
          className="text-xs text-muted hover:text-amber-600 dark:hover:text-amber-400 transition"
        >
          پاک کردن فیلترها
        </button>
      </div>
    </div>
  );
}
