import { useState } from 'react';
import { Search, Filter, X, ChevronDown } from 'lucide-react';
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

const fieldClass =
  'w-full min-w-0 min-h-11 px-3 py-2.5 rounded-xl bg-body border border-theme text-sm text-primary focus:outline-none focus:border-amber-500/50';

export default function ListingFilters({ value, onChange, districts = [] }: Props) {
  const [open, setOpen] = useState(false);

  const set = <K extends keyof ListingFiltersState>(key: K, v: ListingFiltersState[K]) => {
    onChange({ ...value, [key]: v });
  };

  const activeCount = [
    value.type !== 'all',
    value.listingType !== 'all',
    Boolean(value.district),
    Boolean(value.neighborhood),
    Boolean(value.minPrice),
    Boolean(value.maxPrice),
    Boolean(value.minArea),
    Boolean(value.maxArea),
    Boolean(value.bedrooms),
  ].filter(Boolean).length;

  const hasActive = Boolean(value.q) || activeCount > 0;

  return (
    <div className="w-full min-w-0 rounded-2xl bg-card border border-theme p-3 sm:p-4 md:p-5 space-y-3 sm:space-y-4">
      <div className="relative">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
        <input
          type="search"
          placeholder="جستجو عنوان، محله، توضیحات..."
          value={value.q}
          onChange={(e) => set('q', e.target.value)}
          className={`${fieldClass} pr-10 pl-3`}
        />
      </div>

      <div className="flex items-center justify-between gap-2 md:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-theme text-sm text-secondary hover:border-amber-500/40 transition"
          aria-expanded={open}
        >
          <Filter className="w-4 h-4 text-amber-500" />
          فیلترها
          {activeCount > 0 && (
            <span className="min-w-[1.25rem] h-5 px-1.5 rounded-full bg-amber-500 text-slate-950 text-[11px] font-bold flex items-center justify-center">
              {activeCount}
            </span>
          )}
          <ChevronDown className={`w-4 h-4 transition ${open ? 'rotate-180' : ''}`} />
        </button>
        {hasActive && (
          <button
            type="button"
            onClick={() => onChange({ ...defaultListingFilters })}
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-amber-600 dark:hover:text-amber-400"
          >
            <X className="w-3.5 h-3.5" />
            پاک کردن
          </button>
        )}
      </div>

      <div className="hidden md:flex items-center gap-2 text-primary font-semibold text-sm">
        <Filter className="w-4 h-4 text-amber-500" />
        فیلترهای پیشرفته
      </div>

      <div className={`${open ? 'block' : 'hidden'} md:block`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="block text-xs text-muted space-y-1.5">
            <span>نوع ملک</span>
            <select
              value={value.type}
              onChange={(e) => set('type', e.target.value as ListingFiltersState['type'])}
              className={fieldClass}
            >
              <option value="all">همه</option>
              {Object.entries(PROPERTY_TYPE_LABELS).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </label>

          <label className="block text-xs text-muted space-y-1.5">
            <span>نوع واگذاری</span>
            <select
              value={value.listingType}
              onChange={(e) => set('listingType', e.target.value as ListingFiltersState['listingType'])}
              className={fieldClass}
            >
              <option value="all">همه</option>
              {Object.entries(LISTING_TYPE_LABELS).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </label>

          <label className="block text-xs text-muted space-y-1.5">
            <span>منطقه</span>
            <select
              value={value.district}
              onChange={(e) => set('district', e.target.value)}
              className={fieldClass}
            >
              <option value="">همه</option>
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>

          <label className="block text-xs text-muted space-y-1.5">
            <span>محله</span>
            <input
              value={value.neighborhood}
              onChange={(e) => set('neighborhood', e.target.value)}
              placeholder="مثلاً الهیه"
              className={fieldClass}
            />
          </label>

          <label className="block text-xs text-muted space-y-1.5">
            <span>حداقل قیمت (تومان)</span>
            <input
              type="number"
              inputMode="numeric"
              value={value.minPrice}
              onChange={(e) => set('minPrice', e.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="block text-xs text-muted space-y-1.5">
            <span>حداکثر قیمت (تومان)</span>
            <input
              type="number"
              inputMode="numeric"
              value={value.maxPrice}
              onChange={(e) => set('maxPrice', e.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="block text-xs text-muted space-y-1.5">
            <span>حداقل متراژ (م²)</span>
            <input
              type="number"
              inputMode="numeric"
              value={value.minArea}
              onChange={(e) => set('minArea', e.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="block text-xs text-muted space-y-1.5">
            <span>حداکثر متراژ (م²)</span>
            <input
              type="number"
              inputMode="numeric"
              value={value.maxArea}
              onChange={(e) => set('maxArea', e.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="block text-xs text-muted space-y-1.5 sm:col-span-2 lg:col-span-1">
            <span>حداقل خواب</span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={value.bedrooms}
              onChange={(e) => set('bedrooms', e.target.value)}
              placeholder="مثلاً ۲"
              className={fieldClass}
            />
          </label>
        </div>

        {hasActive && (
          <div className="hidden md:flex justify-end mt-3">
            <button
              type="button"
              onClick={() => onChange({ ...defaultListingFilters })}
              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-amber-600 dark:hover:text-amber-400 transition"
            >
              <X className="w-3.5 h-3.5" />
              پاک کردن فیلترها
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
