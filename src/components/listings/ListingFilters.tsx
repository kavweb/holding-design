import { Search, Filter, X } from 'lucide-react';
import type { ListingFiltersState } from '../../types/listings';
import {
  PROPERTY_TYPE_LABELS,
  LISTING_TYPE_LABELS,
  defaultListingFilters,
} from '../../types/listings';

interface Props {
  value: ListingFiltersState;
  onChange: (next: ListingFiltersState) => void;
  districts?: string[];
}

export default function ListingFilters({ value, onChange, districts = [] }: Props) {
  const set = <K extends keyof ListingFiltersState>(key: K, v: ListingFiltersState[K]) => {
    onChange({ ...value, [key]: v });
  };

  const hasActive =
    value.q ||
    value.type !== 'all' ||
    value.listingType !== 'all' ||
    value.district ||
    value.neighborhood ||
    value.minPrice ||
    value.maxPrice ||
    value.minArea ||
    value.maxArea ||
    value.bedrooms;

  return (
    <div className="w-full min-w-0 rounded-2xl bg-card border border-theme p-4 md:p-5 space-y-4">
      <div className="flex items-center gap-2 text-primary font-semibold">
        <Filter className="w-4 h-4 text-amber-500" />
        جستجو و فیلتر آگهی‌ها
      </div>

      <div className="relative min-w-0">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="search"
          placeholder="جستجو در عنوان، محله، توضیحات..."
          value={value.q}
          onChange={(e) => set('q', e.target.value)}
          className="block w-full min-w-0 min-h-11 pr-10 pl-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary placeholder:text-muted focus:outline-none focus:border-amber-500/50"
        />
      </div>

      <div className="grid grid-cols-1 min-w-0 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <label className="block min-w-0 text-xs text-muted space-y-1">
          <span>نوع ملک</span>
          <select
            value={value.type}
            onChange={(e) => set('type', e.target.value as ListingFiltersState['type'])}
            className="w-full min-w-0 min-h-11 px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50"
          >
            <option value="all">همه</option>
            {Object.entries(PROPERTY_TYPE_LABELS).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </label>

        <label className="block min-w-0 text-xs text-muted space-y-1">
          <span>نوع واگذاری</span>
          <select
            value={value.listingType}
            onChange={(e) => set('listingType', e.target.value as ListingFiltersState['listingType'])}
            className="w-full min-w-0 min-h-11 px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50"
          >
            <option value="all">همه</option>
            {Object.entries(LISTING_TYPE_LABELS).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </label>

        <label className="block min-w-0 text-xs text-muted space-y-1">
          <span>منطقه</span>
          <select
            value={value.district}
            onChange={(e) => set('district', e.target.value)}
            className="w-full min-w-0 min-h-11 px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50"
          >
            <option value="">همه</option>
            {districts.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>

        <label className="block min-w-0 text-xs text-muted space-y-1">
          <span>محله</span>
          <input
            value={value.neighborhood}
            onChange={(e) => set('neighborhood', e.target.value)}
            placeholder="مثلاً الهیه"
            className="w-full min-w-0 min-h-11 px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary placeholder:text-muted focus:outline-none focus:border-amber-500/50"
          />
        </label>

        <label className="block min-w-0 text-xs text-muted space-y-1">
          <span>حداقل قیمت</span>
          <input type="number" value={value.minPrice} onChange={(e) => set('minPrice', e.target.value)}
            className="w-full min-w-0 min-h-11 px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50" />
        </label>
        <label className="block min-w-0 text-xs text-muted space-y-1">
          <span>حداکثر قیمت</span>
          <input type="number" value={value.maxPrice} onChange={(e) => set('maxPrice', e.target.value)}
            className="w-full min-w-0 min-h-11 px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50" />
        </label>
        <label className="block min-w-0 text-xs text-muted space-y-1">
          <span>حداقل متراژ</span>
          <input type="number" value={value.minArea} onChange={(e) => set('minArea', e.target.value)}
            className="w-full min-w-0 min-h-11 px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50" />
        </label>
        <label className="block min-w-0 text-xs text-muted space-y-1">
          <span>حداقل خواب</span>
          <input type="number" value={value.bedrooms} onChange={(e) => set('bedrooms', e.target.value)}
            className="w-full min-w-0 min-h-11 px-3 py-2 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50" />
        </label>
      </div>

      {hasActive && (
        <button
          type="button"
          onClick={() => onChange({ ...defaultListingFilters })}
          className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-amber-600 dark:hover:text-amber-400 transition"
        >
          <X className="w-3.5 h-3.5" />
          پاک کردن فیلترها
        </button>
      )}
    </div>
  );
}
