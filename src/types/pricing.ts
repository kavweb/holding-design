/** قیمت‌گذاری آهن و املاک — برای پنل ادمین */
export interface SteelPriceRow {
  id: number | string;
  productName: string;
  grade?: string;
  size?: string;
  unit: string;
  price: number;
  currency?: string;
  changePercent?: number;
  updatedAt?: string;
  isActive?: boolean;
}

export interface PropertyPriceIndexRow {
  id: number | string;
  city: string;
  region?: string;
  propertyType: string;
  unit: string;
  minPrice?: number;
  maxPrice?: number;
  avgPrice?: number;
  currency?: string;
  note?: string;
  updatedAt?: string;
  isActive?: boolean;
}
