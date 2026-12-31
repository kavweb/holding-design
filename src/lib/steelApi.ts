import type { SteelPriceBoardResponse, SteelPriceBoardRow, SteelPriceRow } from '../types/steel';
import { seedSteelBoard } from '../data/steel';

const API_BASE =
  (import.meta.env.VITE_STEEL_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  (import.meta.env.VITE_API_BASE_URL as string | undefined)
    ?.replace(/\/$/, '')
    ?.replace(/\/realestate\/?$/, '/steel') ||
  '/api/steel';

export async function fetchSteelPriceBoard(params?: {
  category?: string;
  q?: string;
  type?: string;
}): Promise<SteelPriceBoardResponse> {
  const sp = new URLSearchParams();
  if (params?.category) sp.set('category', params.category);
  if (params?.q) sp.set('q', params.q);
  if (params?.type) sp.set('type', params.type);
  const qs = sp.toString();
  const url = `${API_BASE}/prices.php${qs ? `?${qs}` : ''}`;

  try {
    const res = await fetch(url, { credentials: 'omit' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as SteelPriceBoardResponse;
    if (data?.ok && Array.isArray(data.items) && data.items.length > 0) {
      return data;
    }
  } catch {
    // fallback
  }

  let items = seedSteelBoard.items as SteelPriceBoardRow[];
  if (params?.category) items = items.filter((i) => i.categorySlug === params.category);
  if (params?.q) {
    const s = params.q;
    items = items.filter(
      (r) =>
        r.productName.includes(s) ||
        r.sizeLabel.includes(s) ||
        (r.grade && r.grade.includes(s)) ||
        (r.millName && r.millName.includes(s))
    );
  }
  return { ok: true, updatedAt: seedSteelBoard.updatedAt, categories: [], items };
}

export type AdminSteelListResponse = {
  ok: boolean;
  items: SteelPriceRow[];
  categories?: { id: number; name: string; slug: string }[];
  mills?: { id: number; name: string; slug: string }[];
  error?: string;
};

export async function adminFetchSteelProducts(): Promise<AdminSteelListResponse> {
  try {
    const res = await fetch(`${API_BASE}/admin/products.php`, { credentials: 'include' });
    const data = (await res.json()) as AdminSteelListResponse;
    if (res.status === 401) return { ok: false, items: [], error: 'unauthorized' };
    if (!res.ok || !data.ok) return { ok: false, items: [], error: data.error || 'fetch failed' };
    return data;
  } catch {
    return { ok: false, items: [], error: 'network' };
  }
}

export async function adminSaveSteelProducts(items: SteelPriceRow[]): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/admin/products.php?bulk=1`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items }),
    });
    const data = await res.json();
    return res.ok && !!data?.ok;
  } catch {
    return false;
  }
}

export async function adminCreateSteelProduct(
  item: Partial<SteelPriceRow> & { categoryId?: number; categorySlug?: string }
): Promise<SteelPriceRow | null> {
  try {
    const res = await fetch(`${API_BASE}/admin/products.php`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) return null;
    return data.item as SteelPriceRow;
  } catch {
    return null;
  }
}

export async function adminDeactivateSteelProduct(id: string | number): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/admin/products.php?id=${encodeURIComponent(String(id))}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const data = await res.json();
    return res.ok && !!data?.ok;
  } catch {
    return false;
  }
}
