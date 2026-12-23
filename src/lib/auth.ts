/**
 * Admin authentication through the PHP API session.
 * The browser stores only a UI marker; authorization is enforced by PHP.
 */
const STORAGE_KEY = 'giig_admin_session';
const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export interface AdminSession { user: string; token: string; loggedInAt: number }

export async function loginAdmin(username: string, password: string): Promise<AdminSession | null> {
  if (!API_BASE) throw new Error('API_BASE_NOT_CONFIGURED');

  const response = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ username: username.trim(), password }),
  });

  let payload: any = null;
  try { payload = await response.json(); } catch { /* handled below */ }
  if (!response.ok || payload?.ok !== true) {
    if (response.status === 401) return null;
    throw new Error(payload?.message || payload?.error || 'LOGIN_REQUEST_FAILED');
  }

  const session: AdminSession = {
    user: username.trim(),
    token: 'php-session',
    loggedInAt: Date.now(),
  };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  return session;
}

export async function logoutAdmin(): Promise<void> {
  try {
    if (API_BASE) {
      await fetch(`${API_BASE}/admin/logout`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        credentials: 'include',
      });
    }
  } finally {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}

export function getAdminSession(): AdminSession | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminSession;
  } catch {
    return null;
  }
}

export function isAdminAuthenticated(): boolean {
  return getAdminSession() !== null;
}

export function getAdminUser(): string | null {
  return getAdminSession()?.user ?? null;
}
