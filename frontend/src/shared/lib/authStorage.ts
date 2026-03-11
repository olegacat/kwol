export type AuthUser = { id: string; email: string; name: string };
export type AuthState = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
};

const KEY = 'kwol.auth';

export function getAuth(): AuthState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthState;
  } catch {
    return null;
  }
}

export function setAuth(state: AuthState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function clearAuth() {
  localStorage.removeItem(KEY);
}
