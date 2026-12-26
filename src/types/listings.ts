/** هم‌تراز با جداول properties / property_types / property_details / commercial_details */

export type PropertyTypeSlug =
  | 'apartment'
  | 'house'
  | 'villa'
  | 'land'
  | 'garden'
  | 'shop'
  | 'office'
  | 'commercial_unit'
  | 'administrative_unit'
  | 'warehouse'
  | 'industrial_shed'
  | 'other';

export type ListingType = 'sale' | 'rent' | 'mortgage' | 'mortgage_rent';

export type ListingStatus = 'draft' | 'review' | 'active' | 'published' | 'inactive' | 'sold' | 'rented';

export type BuildingCondition = 'new' | 'old' | 'renovated' | 'other';

export type BathroomType = 'iranian' | 'western' | 'both';

export interface PropertyFeature {
  slug: string;
  name: string;
  category?: string;
  isAvailable?: boolean;
  value?: string | null;
}

export interface PropertyImage {
  id?: number | string;
  /** Relative path as stored in DB */
  path: string;
  /** Absolute URL from API (preferred for <img src>) */
  url?: string | null;
  alt?: string;
  isCover?: boolean;
  sortOrder?: number;
}

/** مدل نمایشی یکپارچه برای کارت / لیست / جزئیات */
export interface PropertyListing {
  id: string;
  title: string;
  description?: string | null;
  mobile: string;

  /** slug از property_types */
  type: PropertyTypeSlug;
  typeName?: string;

  listingType: ListingType;
  status: ListingStatus;

  // موقعیت
  province?: string | null;
  city?: string | null;
  district?: string | null;
  neighborhood?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;

  // مالی (تومان)
  price?: number | null;
  pricePerMeter?: number | null;
  mortgageAmount?: number | null;
  rentAmount?: number | null;
  loanAvailable?: boolean | null;
  loanAmount?: number | null;

  // متراژ
  area?: number | null;
  buildingArea?: number | null;

  // مشخصات ساختمان (property_details)
  totalFloors?: number | null;
  floorNumber?: number | null;
  totalUnits?: number | null;
  bedrooms?: number | null;
  buildingAge?: number | null;
  buildingCondition?: BuildingCondition | null;
  facade?: string | null;
  documentType?: string | null;
  wallType?: string | null;
  density?: string | null;
  flooring?: string | null;
  cabinet?: string | null;
  curtain?: string | null;
  bathroomType?: BathroomType | null;

  // انشعابات
  water?: boolean | null;
  electricity?: boolean | null;
  gas?: boolean | null;
  telephone?: boolean | null;

  // تأسیسات
  coolerType?: string | null;
  radiator?: boolean | null;
  fireplace?: boolean | null;
  fanCoil?: boolean | null;
  chiller?: boolean | null;
  airConditioning?: boolean | null;
  underfloorHeating?: boolean | null;
  packageHeating?: boolean | null;
  centralHeating?: boolean | null;

  // تجاری (commercial_details)
  companyName?: string | null;
  businessUsage?: string | null;
  commercialLicense?: boolean | null;
  commercialFloor?: number | null;
  dimensions?: string | null;
  locationDescription?: string | null;
  shopFrontWidth?: number | null;
  warehouseArea?: number | null;
  balconyArea?: number | null;
  ceilingHeight?: number | null;

  features: PropertyFeature[];
  images: PropertyImage[];
  coverImage?: string | null;

  isFeatured?: boolean;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt?: string | null;
  documentStatus?: string;
  contactName?: string;
  contactPhone?: string;
}

export interface ListingFiltersState {
  q: string;
  type: PropertyTypeSlug | 'all';
  listingType: ListingType | 'all';
  district: string;
  neighborhood: string;
  minPrice: string;
  maxPrice: string;
  minArea: string;
  maxArea: string;
  bedrooms: string;
  status: ListingStatus | 'all';
}

export const PROPERTY_TYPE_LABELS: Record<PropertyTypeSlug, string> = {
  apartment: 'آپارتمان',
  house: 'خانه',
  villa: 'ویلا',
  land: 'زمین',
  garden: 'باغ',
  shop: 'مغازه',
  office: 'دفتر کار',
  commercial_unit: 'واحد تجاری',
  administrative_unit: 'واحد اداری',
  warehouse: 'انبار',
  industrial_shed: 'سوله',
  other: 'سایر',
};

export const LISTING_TYPE_LABELS: Record<ListingType, string> = {
  sale: 'فروش',
  rent: 'اجاره',
  mortgage: 'رهن',
  mortgage_rent: 'رهن و اجاره',
};

export const LISTING_STATUS_LABELS: Record<ListingStatus, string> = {
  draft: 'پیش‌نویس',
  review: 'در انتظار بررسی',
  active: 'فعال',
  published: 'منتشرشده',
  inactive: 'غیرفعال',
  sold: 'فروخته‌شده',
  rented: 'اجاره داده‌شده',
};

export const BUILDING_CONDITION_LABELS: Record<BuildingCondition, string> = {
  new: 'نوساز',
  old: 'قدیمی‌ساز',
  renovated: 'بازسازی‌شده',
  other: 'سایر',
};

export const BATHROOM_TYPE_LABELS: Record<BathroomType, string> = {
  iranian: 'ایرانی',
  western: 'فرنگی',
  both: 'هر دو',
};

export const defaultListingFilters: ListingFiltersState = {
  q: '',
  type: 'all',
  listingType: 'all',
  district: '',
  neighborhood: '',
  minPrice: '',
  maxPrice: '',
  minArea: '',
  maxArea: '',
  bedrooms: '',
  status: 'published',
};
