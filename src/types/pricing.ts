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
}

export interface PropertyPriceIndexRow {
  id: string;
  district: string;
  city: string;
  propertyType: string;
  avgPricePerMeter: number;
  minPricePerMeter?: number;
  maxPricePerMeter?: number;
  sampleCount?: number;
  updatedAt: string;
  isActive: boolean;
  notes?: string;
}
