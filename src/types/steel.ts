/** قرارداد خروجی API فولاد — هم‌راستا با schema MySQL */

export type SteelPriceType = 'market' | 'exchange' | 'giig';
export type SteelUnit = 'kg' | 'branch' | 'ton' | 'meter' | 'sheet';

export interface SteelCategory {
  id: number;
  name: string;
  nameEn?: string;
  slug: string;
  description?: string;
  imageUrl?: string | null;
  sortOrder: number;
}

export interface SteelMill {
  id: number;
  name: string;
  slug: string;
  city?: string | null;
  province?: string | null;
  logoUrl?: string | null;
}

export interface SteelPriceBoardRow {
  productId: number;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  categoryImage?: string | null;
  productName: string;
  grade?: string | null;
  sizeLabel: string;
  sizeValue?: number | null;
  lengthM?: number | null;
  unit: SteelUnit;
  weightPerBranchKg?: number | null;
  standardCode?: string | null;
  productImage?: string | null;
  millId?: number | null;
  millName?: string | null;
  priceType: SteelPriceType;
  pricePerKg?: number | null;
  pricePerBranch?: number | null;
  pricePerTon?: number | null;
  changePercent?: number | null;
  sourceLabel?: string | null;
  isStale: boolean;
  effectiveAt: string;
  updatedAt: string;
}

export interface SteelPriceBoardResponse {
  ok: boolean;
  updatedAt: string | null;
  categories: SteelCategory[];
  items: SteelPriceBoardRow[];
}

/** سازگاری موقت با AdminSteelPrices قدیمی */
export interface SteelPriceRow {
  id: string;
  productName: string;
  grade?: string;
  size?: string;
  unit: string;
  price: number;
  changePercent?: number;
  updatedAt: string;
  isActive: boolean;
  notes?: string;
  millName?: string;
  weightKg?: number;
  pricePerBranch?: number;
  pricePerKg?: number;
  sku?: string;
}
