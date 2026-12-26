/**
 * لایه اتصال به API (cPanel / PHP).
 * اگر VITE_API_BASE_URL ست نباشد، از دادهٔ نمونه استفاده می‌شود.
 */
import { mockListings } from '../data/mockListings';
import { mockPropertyPriceIndex, mockSteelPrices } from '../data/mockPricing';
import type { ListingFiltersState, PropertyListing } from '../types/listings';
import type { PropertyPriceIndexRow, SteelPriceRow } from '../types/pricing';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

async function apiGet<T>(path: string): Promise<T | null> {
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: 'application/json' },
      credentials: 'include',
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function apiSend<T>(
  path: string,
  method: string,
  body?: unknown,
  token?: string | null,
): Promise<T | null> {
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function filterLocal(list: PropertyListing[], f: Partial<ListingFiltersState>): PropertyListing[] {
  return list.filter((item) => {
    if (item.status !== 'active' && item.status !== 'review') return false;
    if (f.q) {
      const q = f.q.trim();
      const blob = `${item.title} ${item.code} ${item.city} ${item.region ?? ''} ${item.description ?? ''}`;
      if (!blob.includes(q)) return false;
    }
    if (f.dealType && item.dealType !== f.dealType) return false;
    if (f.propertyType && item.propertyType !== f.propertyType) return false;
    if (f.city && item.city !== f.city) return false;
    if (f.minPrice && item.price != null && item.price < Number(f.minPrice)) return false;
    if (f.maxPrice && item.price != null && item.price > Number(f.maxPrice)) return false;
    return true;
  });
}

export async function fetchListings(
  filters: Partial<ListingFiltersState> = {},
): Promise<{ items: PropertyListing[]; source: 'api' | 'mock' }> {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([k, v]) => {
    if (v) params.set(k, String(v));
  });
  const qs = params.toString();
  const data = await apiGet<{ items?: PropertyListing[]; data?: PropertyListing[] }>(
    `/listings${qs ? `?${qs}` : ''}`,
  );
  if (data) {
    const items = data.items ?? data.data ?? (Array.isArray(data) ? (data as PropertyListing[]) : []);
    return { items, source: 'api' };
  }
  return { items: filterLocal(mockListings, filters), source: 'mock' };
}

/** دریافت فقط آگهی‌های منتشرشده‌ای که ادمین ستاره‌دار کرده است. */
export async function fetchFeaturedListings(
  limit = 4,
): Promise<{ items: PropertyListing[]; source: 'api' | 'mock' }> {
  const data = await apiGet<{ items?: PropertyListing[]; data?: PropertyListing[] }>(
    `/listings?featured=1&sort=featured&limit=${encodeURIComponent(String(limit))}`,
  );

  if (data) {
    const items = data.items ?? data.data ?? (Array.isArray(data) ? (data as PropertyListing[]) : []);
    return { items: items.filter((item) => item.isFeatured && item.status === 'published').slice(0, limit), source: 'api' };
  }

  return {
    items: mockListings.filter((item) => item.isFeatured && item.status === 'active').slice(0, limit),
    source: 'mock',
  };
}

export async function fetchListingById(
  id: string,
): Promise<{ item: PropertyListing | null; source: 'api' | 'mock' }> {
  const data = await apiGet<PropertyListing | { item: PropertyListing }>(`/listings/${id}`);
  if (data) {
    const item = 'item' in data ? data.item : data;
    return { item, source: 'api' };
  }
  const item = mockListings.find((x) => String(x.id) === String(id)) ?? null;
  return { item, source: 'mock' };
}

export async function fetchSteelPrices(): Promise<{ items: SteelPriceRow[]; source: 'api' | 'mock' }> {
  const data = await apiGet<{ items?: SteelPriceRow[]; data?: SteelPriceRow[] }>('/prices/steel');
  if (data) {
    return { items: data.items ?? data.data ?? [], source: 'api' };
  }
  return { items: mockSteelPrices, source: 'mock' };
}

export async function fetchPropertyPriceIndex(): Promise<{
  items: PropertyPriceIndexRow[];
  source: 'api' | 'mock';
}> {
  const data = await apiGet<{ items?: PropertyPriceIndexRow[]; data?: PropertyPriceIndexRow[] }>(
    '/prices/realestate',
  );
  if (data) {
    return { items: data.items ?? data.data ?? [], source: 'api' };
  }
  return { items: mockPropertyPriceIndex, source: 'mock' };
}

export async function saveSteelPrices(
  items: SteelPriceRow[],
  token: string,
): Promise<boolean> {
  const res = await apiSend('/prices/steel', 'PUT', { items }, token);
  return res !== null;
}

export async function savePropertyPriceIndex(
  items: PropertyPriceIndexRow[],
  token: string,
): Promise<boolean> {
  const res = await apiSend('/prices/realestate', 'PUT', { items }, token);
  return res !== null;
}

export function isApiConfigured(): boolean {
  return Boolean(API_BASE);
}
