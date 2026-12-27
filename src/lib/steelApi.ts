import type { SteelPriceBoardResponse, SteelPriceBoardRow } from '../types/steel';
import { seedSteelBoard } from '../data/steel';

const API_BASE = (import.meta.env.VITE_STEEL_API_BASE_URL as string | undefined)?.replace(/\/$/, '')
  || (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '')?.replace(/\/realestate\/?$/, '/steel')
  || '/api/steel';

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
    // fallback to seed
  }

  let items = seedSteelBoard.items as SteelPriceBoardRow[];
  if (params?.category) {
    items = items.filter((i) => i.categorySlug === params.category);
  }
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
  return {
    ok: true,
    updatedAt: seedSteelBoard.updatedAt,
    categories: [],
    items,
  };
}
