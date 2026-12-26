/** آگهی املاک — هم‌تراز با دیتابیس cPanel (قابل تطبیق با نام ستون‌ها) */
export type ListingDealType = 'sale' | 'rent' | 'partnership' | 'investment';
export type ListingPropertyType =
  | 'apartment'
  | 'villa'
  | 'land'
  | 'commercial'
  | 'office'
  | 'industrial'
  | 'warehouse'
  | 'factory'
  | 'other';

export type ListingStatus = 'draft' | 'review' | 'active' | 'inactive' | 'sold' | 'published';

export interface PropertyListing {
  id: number | string;
  code: string;
  title: string;
  dealType: ListingDealType;
  propertyType: ListingPropertyType;
  city: string;
  region?: string;
  areaLand?: number;
  areaBuilt?: number;
  rooms?: number;
  price?: number;
  priceLabel?: string;
  currency?: string;
  description?: string;
  features?: string[];
  image?: string;
  images?: string[];
  status: ListingStatus;
  isFeatured?: boolean;
  documentStatus?: string;
  updatedAt?: string;
  contactName?: string;
  contactPhone?: string;
}

export interface ListingFiltersState {
  q: string;
  dealType: string;
  propertyType: string;
  city: string;
  minPrice: string;
  maxPrice: string;
}
