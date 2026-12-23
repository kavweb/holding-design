import { Link } from 'react-router-dom';
import { Building2, MapPin, Maximize2, BedDouble, ArrowLeft } from 'lucide-react';
import type { PropertyListing } from '../../types/listings';
import {
  PROPERTY_TYPE_LABELS,
  LISTING_TYPE_LABELS,
  LISTING_STATUS_LABELS,
} from '../../types/listings';

function formatPrice(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

function displayPrice(listing: PropertyListing): { amount: number; label: string } {
  if (listing.listingType === 'sale' && listing.price != null) {
    return { amount: listing.price, label: 'تومان' };
  }
  if (listing.listingType === 'rent' && listing.rentAmount != null) {
    return { amount: listing.rentAmount, label: 'تومان / ماه' };
  }
  if (listing.listingType === 'mortgage' && listing.mortgageAmount != null) {
    return { amount: listing.mortgageAmount, label: 'رهن (تومان)' };
  }
  if (listing.listingType === 'mortgage_rent') {
    if (listing.mortgageAmount != null) {
      return { amount: listing.mortgageAmount, label: 'رهن (تومان)' };
    }
    if (listing.rentAmount != null) {
      return { amount: listing.rentAmount, label: 'اجاره ماهانه' };
    }
  }
  if (listing.price != null) return { amount: listing.price, label: 'تومان' };
  return { amount: 0, label: '—' };
}

interface Props {
  listing: PropertyListing;
  compact?: boolean;
}

export default function ListingCard({ listing, compact }: Props) {
  const price = displayPrice(listing);
  const location = [listing.neighborhood, listing.district, listing.city]
    .filter(Boolean)
    .join(' · ');
  const cover =
    listing.coverImage ||
    listing.images?.find((img) => img.isCover)?.url ||
    listing.images?.[0]?.url ||
    null;

  return (
    <article className="group flex flex-col rounded-2xl bg-card border border-theme overflow-hidden hover:border-amber-500/40 hover:shadow-card transition">
      <div className="relative aspect-[16/10] bg-muted flex items-center justify-center overflow-hidden">
        {cover ? (
          <img
            src={cover}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted">
            <Building2 className="w-10 h-10 opacity-40" />
            <span className="text-xs">بدون تصویر</span>
          </div>
        )}
        <div className="absolute top-3 right-3 flex flex-wrap gap-1.5 max-w-[70%]">
          <span className="px-2 py-0.5 rounded-md bg-slate-900/75 text-white text-[11px] font-medium">
            {LISTING_TYPE_LABELS[listing.listingType]}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/90 text-slate-800 text-[11px] font-medium dark:bg-slate-900/90 dark:text-slate-100">
            {PROPERTY_TYPE_LABELS[listing.type] ?? listing.typeName ?? listing.type}
          </span>
        </div>
        {listing.status !== 'published' && (
          <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-amber-500/90 text-slate-950 text-[10px] font-medium">
            {LISTING_STATUS_LABELS[listing.status] ?? listing.status}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 md:p-5">
        <h3 className="font-semibold text-primary text-base md:text-lg leading-snug mb-2 line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
          {listing.title}
        </h3>

        {location && (
          <div className="flex items-center gap-1.5 text-sm text-muted mb-3">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{location}</span>
          </div>
        )}

        {!compact && listing.description && (
          <p className="text-sm text-secondary line-clamp-2 mb-4 leading-relaxed">{listing.description}</p>
        )}

        <div className="flex flex-wrap gap-3 text-xs text-muted mb-4">
          {listing.area != null && (
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5" />
              {formatPrice(listing.area)} م²
            </span>
          )}
          {listing.bedrooms != null && (
            <span className="inline-flex items-center gap-1">
              <BedDouble className="w-3.5 h-3.5" />
              {listing.bedrooms} خواب
            </span>
          )}
          {listing.pricePerMeter != null && listing.listingType === 'sale' && (
            <span>{formatPrice(listing.pricePerMeter)} تومان/م²</span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3 border-t border-theme">
          <div>
            <div className="text-lg font-bold text-amber-600 dark:text-amber-400">
              {price.amount > 0 ? formatPrice(price.amount) : 'توافقی'}
            </div>
            <div className="text-[11px] text-muted">{price.label}</div>
          </div>
          <Link
            to={`/realestate/listings/${listing.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400 text-sm font-medium hover:bg-amber-500 hover:text-slate-950 transition"
          >
            جزئیات
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
