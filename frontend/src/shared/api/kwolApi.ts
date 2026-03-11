import { clearAuth, getAuth, setAuth, type AuthState } from '@/shared/lib/authStorage';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:5000/api';

type ApiOk<T> = { ok: true } & T;
type ApiErr = { ok: false; errors: string[] };

function isApiOk<T>(data: ApiOk<T> | ApiErr | null): data is ApiOk<T> {
  return !!data && (data as ApiOk<T>).ok === true;
}

async function parseJsonSafe(res: Response) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

async function refreshTokens(auth: AuthState): Promise<AuthState | null> {
  const res = await fetch(`${API_BASE}/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken: auth.refreshToken }),
  });

  const data = (await parseJsonSafe(res)) as (ApiOk<{ user: AuthState['user']; accessToken: string; refreshToken: string }> | ApiErr | null);
  if (!res.ok || !isApiOk(data)) return null;

  const next: AuthState = {
    user: data.user,
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
  setAuth(next);
  return next;
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { auth?: boolean } = {},
): Promise<T> {
  const { auth: needsAuth = true, ...init } = options;
  const current = getAuth();

  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  if (needsAuth && current?.accessToken) headers.set('Authorization', `Bearer ${current.accessToken}`);

  const doFetch = (h: Headers) =>
    fetch(`${API_BASE}${path}`, { ...init, headers: h });

  let res = await doFetch(headers);
  if (res.status === 401 && needsAuth && current?.refreshToken) {
    const refreshed = await refreshTokens(current);
    if (!refreshed) {
      clearAuth();
    } else {
      headers.set('Authorization', `Bearer ${refreshed.accessToken}`);
      res = await doFetch(headers);
    }
  }

  const data = await parseJsonSafe(res);
  if (!res.ok) {
    const err = data as ApiErr | null;
    throw new Error(err?.errors?.[0] ?? `HTTP ${res.status}`);
  }
  return data as T;
}

export type TokensResponse = ApiOk<{
  user: AuthState['user'];
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}>;

export async function registerApi(body: { email: string; name: string; password: string }) {
  return apiFetch<TokensResponse>('/register', { method: 'POST', auth: false, body: JSON.stringify(body) });
}

export async function loginApi(body: { email: string; password: string }) {
  return apiFetch<TokensResponse>('/login', { method: 'POST', auth: false, body: JSON.stringify(body) });
}

export type UserListItem = { id: string; email: string; name: string };

export async function listUsersApi() {
  const res = await apiFetch<ApiOk<{ users: UserListItem[] }>>('/users', { method: 'GET' });
  return res.users;
}

export async function deleteUserApi(id: string) {
  return apiFetch<void>(`/users/${id}`, { method: 'DELETE' });
}

