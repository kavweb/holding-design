import { Link } from 'react-router-dom';
import { MapPin, ArrowLeft } from 'lucide-react';
import type { PropertyListing } from '../../types/listings';
import { dealTypeLabels, propertyTypeLabels, statusLabels } from '../../data/mockListings';

interface Props {
  listing: PropertyListing;
  compact?: boolean;
}

export default function ListingCard({ listing, compact = false }: Props) {
  return (
    <article className="group flex flex-col rounded-2xl bg-card border border-theme shadow-card overflow-hidden hover:border-amber-500/40 transition">
      <div
        className={`relative bg-muted ${compact ? 'aspect-[16/10]' : 'aspect-[16/11]'} overflow-hidden`}
      >
        {listing.image ? (
          <img
            src={listing.image}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted text-xs">
            بدون تصویر
          </div>
        )}
        <div className="absolute top-3 right-3 flex flex-wrap gap-1.5">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-950/75 text-amber-300">
            {dealTypeLabels[listing.dealType] ?? listing.dealType}
          </span>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/90 text-slate-800 dark:bg-slate-900/90 dark:text-slate-100">
            {propertyTypeLabels[listing.propertyType] ?? listing.propertyType}
          </span>
        </div>
      </div>

      <div className="p-4 md:p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="text-[11px] font-mono text-muted">{listing.code}</span>
          {listing.status !== 'active' && (
            <span className="text-[10px] px-2 py-0.5 rounded-full border border-theme text-muted">
              {statusLabels[listing.status] ?? listing.status}
            </span>
          )}
        </div>
        <h3 className="font-semibold text-primary text-sm md:text-base leading-snug mb-2 line-clamp-2 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition">
          {listing.title}
        </h3>
        <p className="flex items-center gap-1 text-xs text-muted mb-3">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          {listing.city}
          {listing.region ? ` · ${listing.region}` : ''}
        </p>
        <div className="flex flex-wrap gap-2 text-[11px] text-secondary mb-4">
          {listing.areaBuilt != null && (
            <span className="px-2 py-1 rounded-md bg-body border border-theme">
              زیربنا {listing.areaBuilt} م²
            </span>
          )}
          {listing.areaLand != null && (
            <span className="px-2 py-1 rounded-md bg-body border border-theme">
              زمین {listing.areaLand} م²
            </span>
          )}
          {listing.rooms != null && (
            <span className="px-2 py-1 rounded-md bg-body border border-theme">{listing.rooms} خواب</span>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
            {listing.priceLabel ??
              (listing.price != null ? listing.price.toLocaleString('fa-IR') : 'قیمت توافقی')}
          </p>
          <Link
            to={`/realestate/listings/${listing.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:text-amber-600 dark:hover:text-amber-400 transition"
          >
            جزئیات
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
