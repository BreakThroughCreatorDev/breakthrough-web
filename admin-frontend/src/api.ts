import type { Work, WorkInput, WorksMeta } from './types';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');
const TOKEN_KEY = 'bt_admin_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t: string) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

// Called when the server says the session is no longer valid (set by AuthProvider).
let onUnauthorized: () => void = () => {};
export const setUnauthorizedHandler = (fn: () => void) => {
  onUnauthorized = fn;
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const token = tokenStore.get();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (init.body && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json');

  let res: Response;
  try {
    res = await fetch(`${API}${path}`, { ...init, headers });
  } catch {
    throw new ApiError('Cannot reach the server. Is the admin API running?', 0);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && path !== '/auth/login') onUnauthorized();
    const msg = data?.message;
    throw new ApiError(Array.isArray(msg) ? msg.join('. ') : msg || `Request failed (${res.status})`, res.status);
  }
  return data as T;
}

export const api = {
  login: (email: string, password: string) =>
    request<{ token: string; email: string }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  me: () => request<{ email: string }>('/auth/me'),

  meta: () => request<WorksMeta>('/works/meta'),
  listWorks: () => request<Work[]>('/admin/works'),
  getWork: (id: string) => request<Work>(`/admin/works/${id}`),
  createWork: (input: WorkInput) => request<Work>('/admin/works', { method: 'POST', body: JSON.stringify(input) }),
  updateWork: (id: string, input: Partial<WorkInput>) =>
    request<Work>(`/admin/works/${id}`, { method: 'PATCH', body: JSON.stringify(input) }),
  deleteWork: (id: string) => request<{ ok: true }>(`/admin/works/${id}`, { method: 'DELETE' }),

  uploadImage: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return request<{ fileId: string; url: string }>('/admin/uploads', { method: 'POST', body: form });
  },
};
