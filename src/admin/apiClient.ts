import type {
  AdminCategory,
  AdminProgressSummary,
  AdminSettings,
  AdminTool,
  AuditEntry,
  AuthStatusResponse,
  BulkImportReport,
  DeployEvent,
  LocaleProgressItem,
  PaginatedToolsResponse,
  RoleKey,
  RoleSummary,
  ToolStatus,
  TranslationStatus,
} from './types';

// Session token is held strictly in JS memory (never localStorage or sessionStorage).
let inMemoryToken: string | null = null;

export function setAdminSessionToken(token: string | null): void {
  inMemoryToken = token;
}

export function hasAdminSessionToken(): boolean {
  return Boolean(inMemoryToken);
}

export class AdminRequestError extends Error {
  fieldErrors?: Record<string, string>;
  unauthorized?: boolean;

  constructor(message: string, fieldErrors?: Record<string, string>, unauthorized?: boolean) {
    super(message);
    this.fieldErrors = fieldErrors;
    this.unauthorized = unauthorized;
  }
}

async function requestJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (inMemoryToken) {
    headers.set('Authorization', `Bearer ${inMemoryToken}`);
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers,
      cache: 'no-store',
    });
  } catch {
    throw new AdminRequestError('Could not reach the workspace service. Check your connection and try again.');
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await response.json()) as Record<string, unknown>;
  } catch {
    body = {};
  }

  if (!response.ok) {
    const message =
      typeof body.error === 'string' && body.error.trim()
        ? body.error
        : 'Unable to complete that action. Please try again.';
    const fieldErrors =
      body.errors && typeof body.errors === 'object'
        ? (body.errors as Record<string, string>)
        : undefined;
    if (response.status === 401) {
      inMemoryToken = null;
    }
    throw new AdminRequestError(message, fieldErrors, response.status === 401);
  }

  return body as T;
}

export async function fetchAuthStatus(): Promise<AuthStatusResponse> {
  return requestJson<AuthStatusResponse>('/api/admin/auth/status');
}

export async function bootstrapPasscode(passcode: string, bootstrapToken = ''): Promise<{
  token: string;
  actor: string;
  role: RoleKey;
  expiresAt: string;
}> {
  const res = await requestJson<{
    token: string;
    actor: string;
    role: RoleKey;
    expiresAt: string;
  }>('/api/admin/auth/bootstrap', {
    method: 'POST',
    body: JSON.stringify({ passcode, bootstrapToken }),
  });
  setAdminSessionToken(res.token);
  return res;
}

export async function loginWithPasscode(passcode: string): Promise<{
  token: string;
  actor: string;
  role: RoleKey;
  expiresAt: string;
}> {
  const res = await requestJson<{
    token: string;
    actor: string;
    role: RoleKey;
    expiresAt: string;
  }>('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({ passcode }),
  });
  setAdminSessionToken(res.token);
  return res;
}

export async function logoutAdmin(): Promise<void> {
  try {
    await requestJson('/api/admin/auth/logout', { method: 'POST' });
  } finally {
    setAdminSessionToken(null);
  }
}

export async function fetchTools(params: {
  page: number;
  pageSize: number;
  search: string;
  status: string;
  categoryId: string;
  missingLocale?: string;
}): Promise<PaginatedToolsResponse> {
  const qs = new URLSearchParams({
    page: String(params.page),
    pageSize: String(params.pageSize),
    search: params.search,
    status: params.status,
    categoryId: params.categoryId,
    missingLocale: params.missingLocale ?? 'all',
  });
  return requestJson<PaginatedToolsResponse>(`/api/admin/tools?${qs.toString()}`);
}

export async function checkSlugRemote(
  slug: string,
  excludeId?: string,
): Promise<{ normalized: string; available: boolean; reason?: string }> {
  const qs = new URLSearchParams({ slug });
  if (excludeId) qs.set('excludeId', excludeId);
  return requestJson(`/api/admin/tools/check-slug?${qs.toString()}`);
}

export async function createTool(payload: unknown): Promise<{ tool: AdminTool }> {
  return requestJson<{ tool: AdminTool }>('/api/admin/tools', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateTool(id: string, payload: unknown): Promise<{ tool: AdminTool }> {
  return requestJson<{ tool: AdminTool }>(`/api/admin/tools/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function transitionToolWorkflow(
  id: string,
  status: ToolStatus,
  scheduledAt?: string | null,
): Promise<{ tool: AdminTool; deployEvent: DeployEvent | null }> {
  return requestJson(`/api/admin/tools/${encodeURIComponent(id)}/workflow`, {
    method: 'POST',
    body: JSON.stringify({ status, scheduledAt }),
  });
}

export async function rollbackTool(id: string, version: number): Promise<{ tool: AdminTool }> {
  return requestJson(`/api/admin/tools/${encodeURIComponent(id)}/rollback`, {
    method: 'POST',
    body: JSON.stringify({ version }),
  });
}

export async function saveToolTranslation(
  id: string,
  payload: {
    locale: string;
    title: string;
    summary: string;
    seoTitle: string;
    seoDescription: string;
    translationStatus: TranslationStatus;
  },
): Promise<{ tool: AdminTool }> {
  return requestJson(`/api/admin/tools/${encodeURIComponent(id)}/translations`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function runBulkImport(
  format: 'csv' | 'json',
  content: string,
): Promise<BulkImportReport> {
  return requestJson<BulkImportReport>('/api/admin/tools/import', {
    method: 'POST',
    body: JSON.stringify({ format, content }),
  });
}

export async function createSignedPreviewLink(
  id: string,
  locale: string,
): Promise<{ previewUrl: string; expiresAt: string }> {
  return requestJson(`/api/admin/tools/${encodeURIComponent(id)}/preview-token`, {
    method: 'POST',
    body: JSON.stringify({ locale }),
  });
}

export async function fetchLocalesProgress(): Promise<{ locales: LocaleProgressItem[] }> {
  return requestJson('/api/admin/locales');
}

export async function fetchCategories(): Promise<{ categories: AdminCategory[] }> {
  return requestJson('/api/admin/categories');
}

export async function saveCategory(payload: {
  id?: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  isActive: boolean;
}): Promise<{ category: AdminCategory }> {
  return requestJson('/api/admin/categories', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchSettings(): Promise<{ settings: AdminSettings }> {
  return requestJson('/api/admin/settings');
}

export async function saveSettings(
  payload: Partial<AdminSettings>,
): Promise<{ settings: AdminSettings }> {
  return requestJson('/api/admin/settings', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function fetchRoles(): Promise<{ roles: RoleSummary[] }> {
  return requestJson('/api/admin/roles');
}

export async function fetchAuditEntries(limit = 60): Promise<{ entries: AuditEntry[] }> {
  return requestJson(`/api/admin/audit?limit=${limit}`);
}

export async function fetchDeployEvents(): Promise<{ events: DeployEvent[] }> {
  return requestJson('/api/admin/deploy-history');
}

export async function fetchAdminProgress(): Promise<{ progress: AdminProgressSummary }> {
  return requestJson('/api/admin/progress');
}
