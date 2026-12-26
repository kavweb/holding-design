import type { ListingFiltersState, PropertyListing } from '../types/listings';
import type { PropertyPriceIndexRow, SteelPriceRow } from '../types/pricing';
import { mockListings } from '../data/mockListings';
import { mockPropertyPriceIndex, mockSteelPrices } from '../data/mockPricing';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '');

export interface ListingsPage {
  data: PropertyListing[];
  meta: { page: number; perPage: number; total: number; totalPages: number };
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T | null> {
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      credentials: 'include',
      ...init,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function effectivePrice(item: PropertyListing): number {
  if (item.listingType === 'sale') return item.price ?? 0;
  if (item.listingType === 'rent') return item.rentAmount ?? 0;
  if (item.listingType === 'mortgage') return item.mortgageAmount ?? 0;
  return item.mortgageAmount ?? item.rentAmount ?? 0;
}

function filterListings(
  list: PropertyListing[],
  filters?: Partial<ListingFiltersState>
): PropertyListing[] {
  if (!filters) return list.filter((i) => i.status === 'published');
  return list.filter((item) => {
    if (filters.status && filters.status !== 'all' && item.status !== filters.status) return false;
    if (filters.type && filters.type !== 'all' && item.type !== filters.type) return false;
    if (filters.listingType && filters.listingType !== 'all' && item.listingType !== filters.listingType)
      return false;
    if (filters.district) {
      const hay = `${item.district ?? ''} ${item.neighborhood ?? ''} ${item.address ?? ''}`;
      if (!hay.includes(filters.district)) return false;
    }
    if (filters.neighborhood) {
      if (!(item.neighborhood ?? '').includes(filters.neighborhood) && !(item.address ?? '').includes(filters.neighborhood))
        return false;
    }
    if (filters.q) {
      const q = filters.q.trim().toLowerCase();
      const hay = `${item.title} ${item.description ?? ''} ${item.district ?? ''} ${item.neighborhood ?? ''} ${item.address ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    const price = effectivePrice(item);
    if (filters.minPrice && price < Number(filters.minPrice)) return false;
    if (filters.maxPrice && price > Number(filters.maxPrice)) return false;
    if (filters.minArea && (item.area ?? 0) < Number(filters.minArea)) return false;
    if (filters.maxArea && (item.area ?? 0) > Number(filters.maxArea)) return false;
    if (filters.bedrooms && (item.bedrooms ?? 0) < Number(filters.bedrooms)) return false;
    return true;
  });
}

function buildQuery(
  filters?: Partial<ListingFiltersState & { page?: number; perPage?: number; sort?: string; featured?: string }>,
  opts?: { allowStatus?: boolean }
): string {
  if (!filters) return '';
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '' && v !== 'all') params.set(k, String(v));
  });
  if (!opts?.allowStatus) params.delete('status');
  const q = params.toString();
  return q ? `?${q}` : '';
}

export async function fetchListingsPage(
  filters?: Partial<ListingFiltersState> & { page?: number; perPage?: number; sort?: string }
): Promise<ListingsPage> {
  const data = await apiFetch<ListingsPage>(`/listings${buildQuery(filters)}`);
  if (data?.data) return data;
  const filtered = filterListings(mockListings, { ...filters, status: 'published' });
  const page = filters?.page ?? 1;
  const perPage = filters?.perPage ?? 12;
  const start = (page - 1) * perPage;
  return {
    data: filtered.slice(start, start + perPage),
    meta: {
      page,
      perPage,
      total: filtered.length,
      totalPages: Math.max(1, Math.ceil(filtered.length / perPage)),
    },
  };
}

export async function fetchListings(filters?: Partial<ListingFiltersState>): Promise<PropertyListing[]> {
  return (await fetchListingsPage(filters)).data;
}

export async function fetchListingById(id: string): Promise<PropertyListing | null> {
  const data = await apiFetch<PropertyListing>(`/listings/${id}`);
  if (data?.id) return data;
  return mockListings.find((l) => l.id === id && l.status === 'published') ?? null;
}

export async function fetchFeaturedListings(limit = 4): Promise<PropertyListing[]> {
  const data = await apiFetch<ListingsPage>(
    `/listings${buildQuery({ featured: '1', perPage: limit, sort: 'featured' })}`
  );
  if (data?.data) {
    return data.data
      .filter((listing) => listing.isFeatured === true && listing.status === 'published')
      .slice(0, limit);
  }
  // Avoid exposing demo listings on a configured production API outage.
  if (API_BASE) return [];
  return mockListings.filter((listing) => listing.isFeatured === true && listing.status === 'published').slice(0, limit);
}

export async function fetchSteelPrices(): Promise<SteelPriceRow[]> {
  const data = await apiFetch<SteelPriceRow[] | { items?: SteelPriceRow[]; data?: SteelPriceRow[] }>('/prices/steel');
  if (!data) return mockSteelPrices.filter((r) => r.isActive);
  if (Array.isArray(data)) return data;
  return data.items ?? data.data ?? mockSteelPrices.filter((r) => r.isActive);
}

export async function fetchPropertyPriceIndex(): Promise<PropertyPriceIndexRow[]> {
  const data = await apiFetch<PropertyPriceIndexRow[] | { items?: PropertyPriceIndexRow[]; data?: PropertyPriceIndexRow[] }>(
    '/prices/property'
  );
  if (!data) return mockPropertyPriceIndex.filter((r) => r.isActive);
  if (Array.isArray(data)) return data;
  return data.items ?? data.data ?? mockPropertyPriceIndex.filter((r) => r.isActive);
}

export async function saveSteelPrices(rows: SteelPriceRow[]): Promise<boolean> {
  const res = await apiFetch<{ ok?: boolean }>('/prices/steel', { method: 'PUT', body: JSON.stringify(rows) });
  return res !== null;
}

export async function savePropertyPriceIndex(rows: PropertyPriceIndexRow[]): Promise<boolean> {
  const res = await apiFetch<{ ok?: boolean }>('/prices/property', { method: 'PUT', body: JSON.stringify(rows) });
  return res !== null;
}

export async function adminFetchListings(
  filters?: Partial<ListingFiltersState> & { page?: number; perPage?: number; sort?: string }
): Promise<ListingsPage> {
  const data = await apiFetch<ListingsPage>(`/admin/listings${buildQuery(filters, { allowStatus: true })}`);
  if (data?.data) return data;
  return { data: [], meta: { page: 1, perPage: 20, total: 0, totalPages: 0 } };
}

export async function adminFetchListingById(id: string): Promise<PropertyListing | null> {
  return apiFetch<PropertyListing>(`/admin/listings/${id}`);
}

export async function adminCreateListing(
  payload: Partial<PropertyListing>
): Promise<{ ok: boolean; data?: PropertyListing; message?: string }> {
  if (!API_BASE) return { ok: false, message: 'API تنظیم نشده' };
  try {
    const res = await fetch(`${API_BASE}/admin/listings`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, message: json.message || json.error || 'خطا در ایجاد' };
    return { ok: true, data: json.data ?? json };
  } catch {
    return { ok: false, message: 'ارتباط با سرور برقرار نشد' };
  }
}

export async function adminUpdateListing(
  id: string,
  payload: Partial<PropertyListing>
): Promise<{ ok: boolean; data?: PropertyListing; message?: string }> {
  if (!API_BASE) return { ok: false, message: 'API تنظیم نشده' };
  try {
    const res = await fetch(`${API_BASE}/admin/listings/${id}`, {
      method: 'PUT',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, message: json.message || json.error || 'خطا در ذخیره' };
    return { ok: true, data: json.data ?? json };
  } catch {
    return { ok: false, message: 'ارتباط با سرور برقرار نشد' };
  }
}

export async function adminPatchListing(
  id: string,
  payload: Partial<{ status: string; isFeatured: boolean; title: string; mobile: string }>
): Promise<boolean> {
  const res = await apiFetch<{ ok: boolean }>(`/admin/listings/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
  return Boolean(res?.ok);
}

export async function adminDeleteListing(id: string): Promise<{ ok: boolean; message?: string }> {
  if (!API_BASE) return { ok: false, message: 'API تنظیم نشده' };
  try {
    const res = await fetch(`${API_BASE}/admin/listings/${id}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
      credentials: 'include',
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, message: json.message || 'حذف ناموفق' };
    return { ok: true };
  } catch {
    return { ok: false, message: 'ارتباط با سرور برقرار نشد' };
  }
}

export type UploadedImage = {
  id?: number | null;
  path: string;
  url?: string | null;
  alt?: string | null;
  isCover?: boolean;
  sortOrder?: number | null;
};

/** آپلود تصویر آگهی (multipart) — نیاز به لاگین ادمین */
export async function adminUploadImage(
  file: File,
  opts?: { listingId?: string | number; alt?: string; isCover?: boolean }
): Promise<{ ok: boolean; data?: UploadedImage; message?: string }> {
  if (!API_BASE) return { ok: false, message: 'API تنظیم نشده' };
  try {
    const fd = new FormData();
    fd.append('file', file);
    if (opts?.listingId != null) fd.append('listingId', String(opts.listingId));
    if (opts?.alt) fd.append('alt', opts.alt);
    if (opts?.isCover) fd.append('isCover', '1');
    const res = await fetch(`${API_BASE}/admin/upload`, {
      method: 'POST',
      credentials: 'include',
      body: fd,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: json.message || json.error || 'آپلود ناموفق' };
    }
    const data = (json.data ?? json) as UploadedImage;
    return { ok: true, data };
  } catch {
    return { ok: false, message: 'ارتباط با سرور برقرار نشد' };
  }
}

export function isApiConfigured(): boolean {
  return Boolean(API_BASE);
}
