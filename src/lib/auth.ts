/**
 * احراز هویت ادمین با اطلاعات استاتیک (نسخه میانی).
 * در production حتماً از طریق API و رمز قوی انجام شود.
 */
const STORAGE_KEY = 'giig_admin_session';

const ADMIN_USER = (import.meta.env.VITE_ADMIN_USER as string | undefined) || 'admin';
const ADMIN_PASS = (import.meta.env.VITE_ADMIN_PASS as string | undefined) || 'Giig@Admin2026';

export interface AdminSession {
  user: string;
  token: string;
  loggedInAt: number;
}

export function loginAdmin(username: string, password: string): AdminSession | null {
  if (username.trim() === ADMIN_USER && password === ADMIN_PASS) {
    const session: AdminSession = {
      user: username.trim(),
      token: `static-${btoa(`${username}:${Date.now()}`)}`,
      loggedInAt: Date.now(),
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    return session;
  }
  return null;
}

export function logoutAdmin(): void {
  sessionStorage.removeItem(STORAGE_KEY);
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
