// ToolKoraHub admin backend — Cloudflare Pages Functions + D1 (DEC-185).
// Single-admin only (Zainab Fatima). Passcode is set by Zara herself on
// first run, gated by the ADMIN_BOOTSTRAP_TOKEN secret she sets in the
// Cloudflare dashboard, and stored only as a PBKDF2-SHA256 hash in D1.
// Sessions are random tokens; only their SHA-256 hash is stored.
// Public tools do not use this API and are unaffected.
import { SEED_CATEGORIES, SEED_LOCALES } from '../../_lib/seedData.ts';
import { CATALOG_SEED } from '../../_lib/catalogSeed.ts';

interface D1Result<T = Record<string, unknown>> {
  results: T[];
  success: boolean;
}
interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}
interface D1Database {
  prepare(query: string): D1Statement;
  batch(statements: D1Statement[]): Promise<D1Result[]>;
}
interface Env {
  DB?: D1Database;
  ADMIN_BOOTSTRAP_TOKEN?: string;
}
interface Ctx {
  request: Request;
  env: Env;
  params: { path?: string[] };
}

const ACTOR = 'Zainab Fatima';
const MIN_PASSCODE = 12;
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILURES = 6;
const LOCKOUT_MS = 10 * 60 * 1000;
const PBKDF2_ITERATIONS = 100_000;
const COOKIE_NAME = 'tkh_admin_session';

const json = (body: unknown, status = 200, extraHeaders: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      ...extraHeaders,
    },
  });
const err = (message: string, status = 400, errors?: Record<string, string>) =>
  json(errors ? { error: message, errors } : { error: message }, status);

const enc = new TextEncoder();
const toHex = (buf: ArrayBuffer | Uint8Array) =>
  [...new Uint8Array(buf as ArrayBuffer)].map((b) => b.toString(16).padStart(2, '0')).join('');
const fromHex = (hex: string) =>
  new Uint8Array(hex.match(/.{2}/g)?.map((h) => parseInt(h, 16)) ?? []);
const randomHex = (bytes: number) => toHex(crypto.getRandomValues(new Uint8Array(bytes)));
async function sha256Hex(text: string): Promise<string> {
  return toHex(await crypto.subtle.digest('SHA-256', enc.encode(text)));
}
function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function hashPasscode(passcode: string, saltHex: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(passcode), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: fromHex(saltHex), iterations: PBKDF2_ITERATIONS },
    key,
    256,
  );
  return toHex(bits);
}

let schemaReady = false;
async function ensureSchema(db: D1Database): Promise<void> {
  if (schemaReady) return;
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS admin_credential (id INTEGER PRIMARY KEY CHECK (id = 1), salt TEXT NOT NULL, hash TEXT NOT NULL, iterations INTEGER NOT NULL, created_at TEXT NOT NULL)`,
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS admin_sessions (token_hash TEXT PRIMARY KEY, actor TEXT NOT NULL, role TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at TEXT NOT NULL)`,
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS admin_auth_attempts (ip_hash TEXT PRIMARY KEY, failures INTEGER NOT NULL, window_start INTEGER NOT NULL, blocked_until INTEGER NOT NULL)`,
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS admin_kv (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS admin_tools (id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, status TEXT NOT NULL, category_id TEXT NOT NULL, data TEXT NOT NULL, updated_at TEXT NOT NULL)`,
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS admin_categories (id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, sort_order INTEGER NOT NULL, data TEXT NOT NULL)`,
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS admin_audit (id TEXT PRIMARY KEY, tool_id TEXT, actor TEXT NOT NULL, action TEXT NOT NULL, before TEXT, after TEXT, at TEXT NOT NULL)`,
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS admin_deploy_events (id TEXT PRIMARY KEY, tool_id TEXT NOT NULL, data TEXT NOT NULL, at TEXT NOT NULL)`,
    ),
  ]);
  const catCount = await db
    .prepare('SELECT COUNT(*) AS n FROM admin_categories')
    .first<{ n: number }>();
  if (!catCount || catCount.n === 0) {
    await db.batch(
      SEED_CATEGORIES.map((c) =>
        db
          .prepare('INSERT OR IGNORE INTO admin_categories (id, slug, sort_order, data) VALUES (?, ?, ?, ?)')
          .bind(c.id, c.slug, c.sortOrder, JSON.stringify(c)),
      ),
    );
  }
  schemaReady = true;
}

// One-time import of the real public catalogue (5,349 tools, DEC-186) into
// admin_tools as published, in chunks across requests so no single request
// does all 5,349 inserts. Idempotent: INSERT OR IGNORE on unique slug, and
// the offset in admin_kv only moves forward, so re-runs never duplicate and
// tools Zara edits in admin are never overwritten.
const SEED_CHUNK = 1000;
async function seedCatalogChunk(db: D1Database): Promise<void> {
  const row = await db
    .prepare("SELECT value FROM admin_kv WHERE key = 'catalog_seed_offset'")
    .first<{ value: string }>();
  const offset = row ? Number(row.value) || 0 : 0;
  if (offset >= CATALOG_SEED.length) return;
  const slice = CATALOG_SEED.slice(offset, offset + SEED_CHUNK);
  const now = new Date().toISOString();
  const translation = (locale: string, title: string, summary: string) => ({
    locale,
    title,
    summary,
    seoTitle: '',
    seoDescription: '',
    h1: title,
    translationStatus: title ? 'draft' : 'missing',
    reviewedBy: null,
    reviewedAt: null,
    updatedAt: now,
  });
  for (let i = 0; i < slice.length; i += 250) {
    await db.batch(
      slice.slice(i, i + 250).map(([slug, categoryId, canonicalPath, titleEn, titleUr, summaryEn, summaryUr]) => {
        const tool = {
          id: `tool-${slug}`,
          slug,
          categoryId,
          primarySubcategory: '',
          canonicalPath,
          status: 'published',
          processingMode: 'browser',
          scheduledAt: null,
          publishedAt: now,
          currentVersion: 1,
          tags: [],
          supportedLanguages: ['en', 'ur'],
          ioSchema: { accepts: '', produces: '', fields: [] },
          translations: {
            en: translation('en', titleEn, summaryEn),
            ur: translation('ur', titleUr, summaryUr),
          },
          versions: [],
          updatedAt: now,
          updatedBy: ACTOR,
        };
        return db
          .prepare(
            'INSERT OR IGNORE INTO admin_tools (id, slug, status, category_id, data, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
          )
          .bind(tool.id, slug, 'published', categoryId, JSON.stringify(tool), now);
      }),
    );
  }
  const next = offset + slice.length;
  await db
    .prepare(
      "INSERT INTO admin_kv (key, value) VALUES ('catalog_seed_offset', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value WHERE CAST(admin_kv.value AS INTEGER) < CAST(excluded.value AS INTEGER)",
    )
    .bind(String(next))
    .run();
  if (next >= CATALOG_SEED.length) {
    await audit(db, 'tools.catalog_imported', null, null, {
      total: CATALOG_SEED.length,
      source: 'public catalogue snapshot (18 core + 5,331 engine)',
    });
  }
}

async function audit(
  db: D1Database,
  action: string,
  toolId: string | null,
  before: unknown,
  after: unknown,
): Promise<void> {
  await db
    .prepare('INSERT INTO admin_audit (id, tool_id, actor, action, before, after, at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(
      randomHex(16),
      toolId,
      ACTOR,
      action,
      before === null || before === undefined ? null : JSON.stringify(before),
      after === null || after === undefined ? null : JSON.stringify(after),
      new Date().toISOString(),
    )
    .run();
}

async function clientIpHash(request: Request): Promise<string> {
  const ip =
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
  return sha256Hex(ip);
}

async function rateLimit(db: D1Database, ipHash: string): Promise<number> {
  // Returns retry-after seconds, or 0 when allowed.
  const row = await db
    .prepare('SELECT failures, window_start, blocked_until FROM admin_auth_attempts WHERE ip_hash = ?')
    .bind(ipHash)
    .first<{ failures: number; window_start: number; blocked_until: number }>();
  if (!row) return 0;
  const now = Date.now();
  if (row.blocked_until > now) return Math.ceil((row.blocked_until - now) / 1000);
  if (now - row.window_start > RATE_WINDOW_MS) {
    await db.prepare('DELETE FROM admin_auth_attempts WHERE ip_hash = ?').bind(ipHash).run();
  }
  return 0;
}

async function recordFailure(db: D1Database, ipHash: string): Promise<void> {
  const now = Date.now();
  const row = await db
    .prepare('SELECT failures, window_start FROM admin_auth_attempts WHERE ip_hash = ?')
    .bind(ipHash)
    .first<{ failures: number; window_start: number }>();
  if (!row || now - row.window_start > RATE_WINDOW_MS) {
    await db
      .prepare('INSERT OR REPLACE INTO admin_auth_attempts (ip_hash, failures, window_start, blocked_until) VALUES (?, 1, ?, 0)')
      .bind(ipHash, now)
      .run();
    return;
  }
  const failures = row.failures + 1;
  await db
    .prepare('UPDATE admin_auth_attempts SET failures = ?, blocked_until = ? WHERE ip_hash = ?')
    .bind(failures, failures >= MAX_FAILURES ? now + LOCKOUT_MS : 0, ipHash)
    .run();
}

async function issueSession(db: D1Database): Promise<{ token: string; expiresAt: string }> {
  const token = randomHex(32);
  const expiresAtMs = Date.now() + SESSION_TTL_MS;
  await db
    .prepare('INSERT INTO admin_sessions (token_hash, actor, role, expires_at, created_at) VALUES (?, ?, ?, ?, ?)')
    .bind(await sha256Hex(token), ACTOR, 'super-admin', expiresAtMs, new Date().toISOString())
    .run();
  await db.prepare('DELETE FROM admin_sessions WHERE expires_at < ?').bind(Date.now()).run();
  return { token, expiresAt: new Date(expiresAtMs).toISOString() };
}

function sessionCookie(token: string): string {
  return `${COOKIE_NAME}=${token}; Path=/api/admin; Max-Age=${SESSION_TTL_MS / 1000}; HttpOnly; Secure; SameSite=Strict`;
}

function requestToken(request: Request): string | null {
  const auth = request.headers.get('authorization') || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim() || null;
  const cookie = request.headers.get('cookie') || '';
  for (const part of cookie.split(';')) {
    const [name, ...rest] = part.trim().split('=');
    if (name === COOKIE_NAME) return rest.join('=') || null;
  }
  return null;
}

async function requireSession(db: D1Database, request: Request): Promise<boolean> {
  const token = requestToken(request);
  if (!token) return false;
  const row = await db
    .prepare('SELECT expires_at FROM admin_sessions WHERE token_hash = ?')
    .bind(await sha256Hex(token))
    .first<{ expires_at: number }>();
  return Boolean(row && row.expires_at > Date.now());
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const body = (await request.json()) as unknown;
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

// ---------------------------------------------------------------------------
// Auth handlers
// ---------------------------------------------------------------------------
async function credential(db: D1Database) {
  return db
    .prepare('SELECT salt, hash, iterations FROM admin_credential WHERE id = 1')
    .first<{ salt: string; hash: string; iterations: number }>();
}

async function handleAuth(ctx: Ctx, db: D1Database, action: string): Promise<Response> {
  const { request, env } = ctx;
  if (action === 'status' && request.method === 'GET') {
    const [cred, authed] = await Promise.all([credential(db), requireSession(db, request)]);
    // Public catalogue counts only (already public on the site); lets the
    // one-time import progress be verified without Zara's passcode.
    const counts = await db
      .prepare(
        "SELECT COUNT(*) AS total, SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END) AS published FROM admin_tools",
      )
      .first<{ total: number; published: number }>();
    return json({
      mode: cred ? 'first-run-claimed' : 'first-run-open',
      authenticated: authed,
      actor: authed ? ACTOR : null,
      role: authed ? 'super-admin' : null,
      minimumSetupLength: MIN_PASSCODE,
      catalog: {
        total: counts?.total ?? 0,
        published: counts?.published ?? 0,
        expected: CATALOG_SEED.length,
      },
    });
  }

  if (action === 'logout' && request.method === 'POST') {
    const token = requestToken(request);
    if (token) {
      await db
        .prepare('DELETE FROM admin_sessions WHERE token_hash = ?')
        .bind(await sha256Hex(token))
        .run();
      await audit(db, 'auth.logout', null, null, null);
    }
    return json({ ok: true }, 200, {
      'Set-Cookie': `${COOKIE_NAME}=; Path=/api/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict`,
    });
  }

  if ((action === 'bootstrap' || action === 'login') && request.method === 'POST') {
    const ipHash = await clientIpHash(request);
    const retry = await rateLimit(db, ipHash);
    if (retry > 0) {
      return err(`Too many attempts. Please wait ${retry} seconds before trying again.`, 429);
    }
    const body = await readBody(request);
    const passcode = typeof body.passcode === 'string' ? body.passcode : '';
    const cred = await credential(db);

    if (action === 'bootstrap') {
      if (cred) return err('Sign-in code is already set. Sign in instead.', 409);
      // Fail closed: first-run claim needs the bootstrap token secret that
      // Zara sets herself in the Cloudflare dashboard, so the first visitor
      // can never claim admin.
      const expected = (env.ADMIN_BOOTSTRAP_TOKEN || '').trim();
      const provided =
        request.headers.get('x-admin-bootstrap-token')?.trim() ||
        (typeof body.bootstrapToken === 'string' ? body.bootstrapToken.trim() : '');
      if (!expected) {
        return err(
          'First-run setup is not enabled yet. Set the ADMIN_BOOTSTRAP_TOKEN secret in Cloudflare first.',
          403,
        );
      }
      const [expectedHash, providedHash] = await Promise.all([
        sha256Hex(expected),
        sha256Hex(provided),
      ]);
      if (!provided || !timingSafeEqualHex(expectedHash, providedHash)) {
        await recordFailure(db, ipHash);
        return err('Bootstrap token is missing or incorrect.', 403);
      }
      if (passcode.length < MIN_PASSCODE) {
        return err(`Use at least ${MIN_PASSCODE} characters for your personal sign-in code.`);
      }
      const salt = randomHex(16);
      const hash = await hashPasscode(passcode, salt);
      await db
        .prepare('INSERT INTO admin_credential (id, salt, hash, iterations, created_at) VALUES (1, ?, ?, ?, ?)')
        .bind(salt, hash, PBKDF2_ITERATIONS, new Date().toISOString())
        .run();
      await db.prepare('DELETE FROM admin_auth_attempts WHERE ip_hash = ?').bind(ipHash).run();
      await audit(db, 'auth.first_run_setup', null, null, { mode: 'first-run-claimed' });
      const session = await issueSession(db);
      return json(
        { token: session.token, actor: ACTOR, role: 'super-admin', expiresAt: session.expiresAt },
        201,
        { 'Set-Cookie': sessionCookie(session.token) },
      );
    }

    // login
    if (!cred) return err('Set your personal sign-in code first before signing in.');
    const candidate = await hashPasscode(passcode, cred.salt);
    if (!passcode || !timingSafeEqualHex(candidate, cred.hash)) {
      await recordFailure(db, ipHash);
      await audit(db, 'auth.login_failed', null, null, null);
      return err('Invalid sign-in code. Please check your entry and try again.', 401);
    }
    await db.prepare('DELETE FROM admin_auth_attempts WHERE ip_hash = ?').bind(ipHash).run();
    await audit(db, 'auth.login_success', null, null, null);
    const session = await issueSession(db);
    return json(
      { token: session.token, actor: ACTOR, role: 'super-admin', expiresAt: session.expiresAt },
      200,
      { 'Set-Cookie': sessionCookie(session.token) },
    );
  }

  return err('Not found.', 404);
}

// ---------------------------------------------------------------------------
// Data helpers
// ---------------------------------------------------------------------------
type ToolData = Record<string, unknown> & {
  id: string;
  slug: string;
  status: string;
  categoryId: string;
  translations?: Record<string, Record<string, unknown>>;
  versions?: unknown[];
  currentVersion?: number;
};

async function allTools(db: D1Database): Promise<ToolData[]> {
  const { results } = await db
    .prepare('SELECT data FROM admin_tools ORDER BY slug')
    .all<{ data: string }>();
  return results.map((r) => JSON.parse(r.data) as ToolData);
}

async function saveTool(db: D1Database, tool: ToolData): Promise<void> {
  tool.updatedAt = new Date().toISOString();
  tool.updatedBy = ACTOR;
  await db
    .prepare(
      'INSERT OR REPLACE INTO admin_tools (id, slug, status, category_id, data, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
    )
    .bind(tool.id, tool.slug, tool.status, tool.categoryId, JSON.stringify(tool), tool.updatedAt as string)
    .run();
}

const normalizeSlug = (raw: string) =>
  raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

function emptyTranslation(locale: string) {
  return {
    locale,
    title: '',
    summary: '',
    seoTitle: '',
    seoDescription: '',
    h1: '',
    translationStatus: 'missing',
    reviewedBy: null,
    reviewedAt: null,
    updatedAt: new Date().toISOString(),
  };
}

function validateTool(body: Record<string, unknown>, categoryIds: Set<string>) {
  const errors: Record<string, string> = {};
  const slug = normalizeSlug(typeof body.slug === 'string' ? body.slug : '');
  if (!slug) errors.slug = 'Slug is required.';
  const categoryId = typeof body.categoryId === 'string' ? body.categoryId : '';
  if (!categoryIds.has(categoryId)) errors.categoryId = 'Choose a valid category.';
  const translations =
    body.translations && typeof body.translations === 'object'
      ? (body.translations as Record<string, Record<string, unknown>>)
      : {};
  const enTitle = typeof translations.en?.title === 'string' ? translations.en.title.trim() : '';
  if (!enTitle) errors['translations.en.title'] = 'English title is required.';
  const status = ['draft', 'review', 'published', 'disabled'].includes(String(body.status))
    ? String(body.status)
    : 'draft';
  return { errors, slug, categoryId, translations, status };
}

function buildTool(
  body: Record<string, unknown>,
  slug: string,
  categoryId: string,
  status: string,
  translations: Record<string, Record<string, unknown>>,
  existing?: ToolData,
): ToolData {
  const now = new Date().toISOString();
  const mergedTranslations: Record<string, Record<string, unknown>> = {};
  for (const loc of SEED_LOCALES) {
    const incoming = translations[loc.code];
    const prior = existing?.translations?.[loc.code];
    mergedTranslations[loc.code] = {
      ...emptyTranslation(loc.code),
      ...(prior ?? {}),
      ...(incoming ?? {}),
      locale: loc.code,
      updatedAt: incoming ? now : (prior?.updatedAt as string) || now,
    };
  }
  return {
    id: existing?.id ?? `tool-${randomHex(8)}`,
    slug,
    categoryId,
    primarySubcategory:
      typeof body.primarySubcategory === 'string' ? body.primarySubcategory.slice(0, 80) : '',
    canonicalPath: `/en/${slug}/`,
    status,
    processingMode: body.processingMode === 'server' ? 'server' : 'browser',
    scheduledAt: typeof body.scheduledAt === 'string' ? body.scheduledAt : null,
    publishedAt:
      status === 'published'
        ? ((existing?.publishedAt as string) ?? now)
        : ((existing?.publishedAt as string) ?? null),
    currentVersion: (existing?.currentVersion ?? 0) + 1,
    tags: Array.isArray(body.tags) ? body.tags.filter((t) => typeof t === 'string').slice(0, 20) : [],
    supportedLanguages: Array.isArray(body.supportedLanguages)
      ? body.supportedLanguages.filter((t) => typeof t === 'string').slice(0, 30)
      : ['en', 'ur'],
    ioSchema:
      body.ioSchema && typeof body.ioSchema === 'object'
        ? (body.ioSchema as Record<string, unknown>)
        : { accepts: '', produces: '', fields: [] },
    translations: mergedTranslations,
    versions: existing?.versions ?? [],
    updatedAt: now,
    updatedBy: ACTOR,
  };
}

function snapshot(tool: ToolData) {
  return {
    version: tool.currentVersion ?? 1,
    createdAt: new Date().toISOString(),
    createdBy: ACTOR,
    changeNote: '',
    state: {
      slug: tool.slug,
      categoryId: tool.categoryId,
      primarySubcategory: tool.primarySubcategory ?? '',
      canonicalPath: tool.canonicalPath ?? '',
      status: tool.status,
      processingMode: tool.processingMode ?? 'browser',
      scheduledAt: tool.scheduledAt ?? null,
      tags: tool.tags ?? [],
      supportedLanguages: tool.supportedLanguages ?? [],
      ioSchema: tool.ioSchema ?? { accepts: '', produces: '', fields: [] },
      translations: tool.translations ?? {},
    },
  };
}

// ---------------------------------------------------------------------------
// Protected data handlers (session required)
// ---------------------------------------------------------------------------
async function handleData(ctx: Ctx, db: D1Database, parts: string[]): Promise<Response> {
  const { request } = ctx;
  const url = new URL(request.url);
  const method = request.method;
  const [head, arg, sub] = parts;

  if (head === 'tools' && parts.length === 1 && method === 'GET') {
    const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
    const pageSize = Math.max(1, Math.min(1500, Number(url.searchParams.get('pageSize')) || 5));
    const search = (url.searchParams.get('search') || '').toLowerCase();
    const status = url.searchParams.get('status') || 'all';
    const categoryId = url.searchParams.get('categoryId') || 'all';
    const missingLocale = url.searchParams.get('missingLocale') || 'all';
    // SQL-side filter/count/page so the full 5,349-tool catalogue stays fast.
    const where: string[] = [];
    const binds: unknown[] = [];
    if (status !== 'all') { where.push('status = ?'); binds.push(status); }
    if (categoryId !== 'all') { where.push('category_id = ?'); binds.push(categoryId); }
    if (missingLocale !== 'all' && /^[a-z]{2}$/.test(missingLocale)) {
      where.push(
        `COALESCE(json_extract(data, '$.translations.${missingLocale}.translationStatus'), 'missing') = 'missing'`,
      );
    }
    if (search) {
      where.push("(slug LIKE ? OR lower(json_extract(data, '$.translations.en.title')) LIKE ?)");
      binds.push(`%${search}%`, `%${search}%`);
    }
    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const totalRow = await db
      .prepare(`SELECT COUNT(*) AS n FROM admin_tools ${whereSql}`)
      .bind(...binds)
      .first<{ n: number }>();
    const total = totalRow?.n ?? 0;
    const { results: pageRows } = await db
      .prepare(`SELECT data FROM admin_tools ${whereSql} ORDER BY slug LIMIT ? OFFSET ?`)
      .bind(...binds, pageSize, (page - 1) * pageSize)
      .all<{ data: string }>();
    const { results: statusRows } = await db
      .prepare('SELECT status, COUNT(*) AS n FROM admin_tools GROUP BY status')
      .all<{ status: string; n: number }>();
    const countsByStatus = { draft: 0, review: 0, published: 0, disabled: 0 } as Record<string, number>;
    for (const r of statusRows) countsByStatus[r.status] = r.n;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    return json({
      items: pageRows.map((r) => JSON.parse(r.data)),
      page,
      pageSize,
      total,
      totalPages,
      countsByStatus,
    });
  }

  if (head === 'tools' && arg === 'check-slug' && method === 'GET') {
    const normalized = normalizeSlug(url.searchParams.get('slug') || '');
    const excludeId = url.searchParams.get('excludeId') || '';
    if (!normalized) return json({ normalized, available: false, reason: 'Slug is required.' });
    const row = await db
      .prepare('SELECT id FROM admin_tools WHERE slug = ?')
      .bind(normalized)
      .first<{ id: string }>();
    const available = !row || row.id === excludeId;
    return json({
      normalized,
      available,
      ...(available ? {} : { reason: 'This slug is already used by another tool.' }),
    });
  }

  if (head === 'tools' && arg === 'import' && method === 'POST') {
    const body = await readBody(request);
    const format = body.format === 'csv' ? 'csv' : 'json';
    const content = typeof body.content === 'string' ? body.content : '';
    let rows: Record<string, unknown>[] = [];
    try {
      if (format === 'json') {
        const parsed = JSON.parse(content) as unknown;
        rows = Array.isArray(parsed) ? (parsed as Record<string, unknown>[]) : [];
      } else {
        const lines = content.split(/\r?\n/).filter((l) => l.trim());
        const headers = (lines[0] || '').split(',').map((h) => h.trim());
        rows = lines.slice(1).map((line) => {
          const cells = line.split(',');
          const row: Record<string, unknown> = {};
          headers.forEach((h, i) => (row[h] = (cells[i] || '').trim()));
          return row;
        });
      }
    } catch {
      return err('Import content could not be parsed.');
    }
    const cats = await categoryIds(db);
    const existing = await allTools(db);
    const usedSlugs = new Set(existing.map((t) => t.slug));
    const reportRows = [];
    let accepted = 0;
    for (let i = 0; i < rows.length; i++) {
      const raw = rows[i];
      const payload: Record<string, unknown> = {
        ...raw,
        translations:
          raw.translations && typeof raw.translations === 'object'
            ? raw.translations
            : { en: { title: String(raw.titleEn ?? raw.title ?? '') } },
      };
      const v = validateTool(payload, cats);
      if (Object.keys(v.errors).length || usedSlugs.has(v.slug)) {
        reportRows.push({
          rowNumber: i + 1,
          slug: v.slug,
          outcome: 'error',
          errors: usedSlugs.has(v.slug)
            ? ['Slug already exists.']
            : Object.values(v.errors),
        });
        continue;
      }
      const tool = buildTool(payload, v.slug, v.categoryId, 'draft', v.translations);
      await saveTool(db, tool);
      usedSlugs.add(v.slug);
      accepted++;
      reportRows.push({ rowNumber: i + 1, slug: v.slug, outcome: 'accepted', errors: [] });
    }
    await audit(db, 'tools.imported', null, null, { accepted, total: rows.length });
    return json({
      totalRows: rows.length,
      acceptedCount: accepted,
      skippedCount: 0,
      errorCount: rows.length - accepted,
      rows: reportRows,
    });
  }

  if (head === 'tools' && parts.length === 1 && method === 'POST') {
    const body = await readBody(request);
    const v = validateTool(body, await categoryIds(db));
    if (Object.keys(v.errors).length) return err('Please fix the highlighted fields.', 400, v.errors);
    const clash = await db.prepare('SELECT id FROM admin_tools WHERE slug = ?').bind(v.slug).first();
    if (clash) return err('This slug is already used by another tool.', 409, { slug: 'Slug already exists.' });
    const tool = buildTool(body, v.slug, v.categoryId, v.status, v.translations);
    await saveTool(db, tool);
    await audit(db, 'tool.created', tool.id, null, { slug: tool.slug, status: tool.status });
    return json({ tool }, 201);
  }

  if (head === 'tools' && arg && parts.length >= 2) {
    const row = await db
      .prepare('SELECT data FROM admin_tools WHERE id = ?')
      .bind(decodeURIComponent(arg))
      .first<{ data: string }>();
    if (!row) return err('Tool not found.', 404);
    const tool = JSON.parse(row.data) as ToolData;

    if (parts.length === 2 && method === 'PATCH') {
      const body = await readBody(request);
      const v = validateTool(body, await categoryIds(db));
      if (Object.keys(v.errors).length) return err('Please fix the highlighted fields.', 400, v.errors);
      if (v.slug !== tool.slug) {
        const clash = await db.prepare('SELECT id FROM admin_tools WHERE slug = ?').bind(v.slug).first();
        if (clash) return err('This slug is already used by another tool.', 409, { slug: 'Slug already exists.' });
      }
      const updated = buildTool(body, v.slug, v.categoryId, v.status, v.translations, tool);
      updated.versions = [...(tool.versions ?? []), snapshot(tool)].slice(-20);
      await saveTool(db, updated);
      await audit(db, 'tool.updated', tool.id, { slug: tool.slug }, { slug: updated.slug, status: updated.status });
      return json({ tool: updated });
    }

    if (sub === 'workflow' && method === 'POST') {
      const body = await readBody(request);
      const status = String(body.status || '');
      if (!['draft', 'review', 'published', 'disabled'].includes(status)) {
        return err('Invalid workflow status.');
      }
      const before = tool.status;
      tool.status = status;
      tool.scheduledAt = typeof body.scheduledAt === 'string' ? body.scheduledAt : null;
      if (status === 'published') tool.publishedAt = new Date().toISOString();
      tool.currentVersion = (tool.currentVersion ?? 1) + 1;
      await saveTool(db, tool);
      // Honest deploy record: publishing in admin does not change the public
      // static site yet (no deploy hook configured), so this is a dry-run.
      const deployEvent = {
        id: randomHex(16),
        toolId: tool.id,
        toolSlug: tool.slug,
        action: status === 'published' ? 'publish' : 'unpublish',
        affectedPaths: [`/en/${tool.slug}/`],
        sitemapUpdated: false,
        searchIndexLocales: [],
        webhookStatus: 'dry-run',
        webhookDetail: 'No deploy hook configured; public site unchanged.',
        at: new Date().toISOString(),
      };
      await db
        .prepare('INSERT INTO admin_deploy_events (id, tool_id, data, at) VALUES (?, ?, ?, ?)')
        .bind(deployEvent.id, tool.id, JSON.stringify(deployEvent), deployEvent.at)
        .run();
      await audit(db, 'tool.workflow', tool.id, { status: before }, { status });
      return json({ tool, deployEvent });
    }

    if (sub === 'rollback' && method === 'POST') {
      const body = await readBody(request);
      const version = Number(body.version);
      const snap = (tool.versions ?? []).find(
        (s) => (s as { version?: number }).version === version,
      ) as { state?: Record<string, unknown> } | undefined;
      if (!snap?.state) return err('Version not found.', 404);
      const restored: ToolData = {
        ...tool,
        ...(snap.state as Partial<ToolData>),
        id: tool.id,
        versions: tool.versions,
        currentVersion: (tool.currentVersion ?? 1) + 1,
      };
      await saveTool(db, restored);
      await audit(db, 'tool.rollback', tool.id, null, { version });
      return json({ tool: restored });
    }

    if (sub === 'translations' && method === 'POST') {
      const body = await readBody(request);
      const locale = typeof body.locale === 'string' ? body.locale : '';
      if (!SEED_LOCALES.some((l) => l.code === locale)) return err('Unknown locale.');
      tool.translations = tool.translations ?? {};
      tool.translations[locale] = {
        ...emptyTranslation(locale),
        ...(tool.translations[locale] ?? {}),
        title: String(body.title ?? ''),
        summary: String(body.summary ?? ''),
        seoTitle: String(body.seoTitle ?? ''),
        seoDescription: String(body.seoDescription ?? ''),
        translationStatus: ['missing', 'draft', 'translated', 'reviewed'].includes(
          String(body.translationStatus),
        )
          ? String(body.translationStatus)
          : 'draft',
        reviewedBy: body.translationStatus === 'reviewed' ? ACTOR : null,
        reviewedAt: body.translationStatus === 'reviewed' ? new Date().toISOString() : null,
        updatedAt: new Date().toISOString(),
      };
      await saveTool(db, tool);
      await audit(db, 'tool.translation_saved', tool.id, null, { locale });
      return json({ tool });
    }

    if (sub === 'preview-token' && method === 'POST') {
      // No public preview surface exists on the static site yet; say so
      // honestly instead of issuing a link that would not work.
      return err('Signed preview links are not available on the static site yet.', 501);
    }
  }

  if (head === 'locales' && method === 'GET') {
    const totalRow = await db
      .prepare('SELECT COUNT(*) AS n FROM admin_tools')
      .first<{ n: number }>();
    const totalTools = totalRow?.n ?? 0;
    const localeRows = await Promise.all(
      SEED_LOCALES.map(async (loc) => {
        const row = await db
          .prepare(
            `SELECT SUM(CASE WHEN COALESCE(json_extract(data, '$.translations.${loc.code}.translationStatus'), 'missing') != 'missing' THEN 1 ELSE 0 END) AS translated,
                    SUM(CASE WHEN json_extract(data, '$.translations.${loc.code}.translationStatus') = 'reviewed' THEN 1 ELSE 0 END) AS reviewed
             FROM admin_tools`,
          )
          .first<{ translated: number; reviewed: number }>();
        return { loc, translated: row?.translated ?? 0, reviewed: row?.reviewed ?? 0 };
      }),
    );
    return json({
      locales: localeRows.map(({ loc, translated, reviewed }) => ({
        ...loc,
        totalTools,
        translatedCount: translated,
        reviewedCount: reviewed,
        translatedPct: totalTools ? Math.round((translated / totalTools) * 100) : 0,
        reviewedPct: totalTools ? Math.round((reviewed / totalTools) * 100) : 0,
      })),
    });
  }

  if (head === 'categories' && method === 'GET') {
    const { results } = await db
      .prepare('SELECT data FROM admin_categories ORDER BY sort_order, slug')
      .all<{ data: string }>();
    return json({ categories: results.map((r) => JSON.parse(r.data)) });
  }

  if (head === 'categories' && method === 'POST') {
    const body = await readBody(request);
    const slug = normalizeSlug(String(body.slug ?? ''));
    const nameEn = String(body.nameEn ?? '').trim();
    if (!slug || !nameEn) return err('Category slug and English name are required.');
    const id = typeof body.id === 'string' && body.id ? body.id : `cat-${slug}`;
    const existing = await db
      .prepare('SELECT data FROM admin_categories WHERE id = ?')
      .bind(id)
      .first<{ data: string }>();
    const prior = existing ? JSON.parse(existing.data) : null;
    const category = {
      id,
      slug,
      nameEn,
      nameUr: String(body.nameUr ?? prior?.nameUr ?? ''),
      descriptionEn: String(body.descriptionEn ?? prior?.descriptionEn ?? ''),
      sortOrder: prior?.sortOrder ?? 999,
      isActive: body.isActive !== false,
    };
    await db
      .prepare('INSERT OR REPLACE INTO admin_categories (id, slug, sort_order, data) VALUES (?, ?, ?, ?)')
      .bind(id, slug, category.sortOrder, JSON.stringify(category))
      .run();
    await audit(db, prior ? 'category.updated' : 'category.created', null, prior, category);
    return json({ category });
  }

  if (head === 'settings' && (method === 'GET' || method === 'PATCH')) {
    const defaults = {
      siteName: 'ToolKoraHub',
      defaultLocale: 'en',
      requireReviewBeforePublish: true,
      previewTokenTtlMinutes: 30,
      deployHookConfigured: false,
      remoteStoreConfigured: true,
    };
    const row = await db
      .prepare("SELECT value FROM admin_kv WHERE key = 'settings'")
      .first<{ value: string }>();
    let settings = { ...defaults, ...(row ? JSON.parse(row.value) : {}) };
    if (method === 'PATCH') {
      const body = await readBody(request);
      const before = { ...settings };
      if (typeof body.siteName === 'string' && body.siteName.trim().length >= 2) {
        settings.siteName = body.siteName.trim().slice(0, 48);
      }
      if (
        typeof body.defaultLocale === 'string' &&
        SEED_LOCALES.some((l) => l.code === body.defaultLocale)
      ) {
        settings.defaultLocale = body.defaultLocale;
      }
      if (typeof body.requireReviewBeforePublish === 'boolean') {
        settings.requireReviewBeforePublish = body.requireReviewBeforePublish;
      }
      if (typeof body.previewTokenTtlMinutes === 'number') {
        settings.previewTokenTtlMinutes = Math.max(
          5,
          Math.min(240, Math.round(body.previewTokenTtlMinutes)),
        );
      }
      settings.deployHookConfigured = false;
      settings.remoteStoreConfigured = true;
      await db
        .prepare("INSERT OR REPLACE INTO admin_kv (key, value) VALUES ('settings', ?)")
        .bind(JSON.stringify(settings))
        .run();
      await audit(db, 'settings.updated', null, before, settings);
    }
    return json({ settings });
  }

  if (head === 'roles' && method === 'GET') {
    return json({
      roles: [
        {
          key: 'super-admin',
          label: 'Owner (Super Admin)',
          description:
            'Full editorial control, publishing approval, category taxonomy, settings, and member permissions.',
          permissions: [
            'Create & edit tools',
            'Approve & publish',
            'Schedule & rollback',
            'Manage categories & settings',
            'Inspect audit history',
          ],
          isDormant: false,
          accountCount: 1,
          activeAccounts: [ACTOR],
        },
        {
          key: 'editor',
          label: 'Editor',
          description: 'Create and edit tool drafts and submit them into the review queue. Cannot publish directly.',
          permissions: ['Create & edit drafts', 'Submit for review', 'Edit English copy'],
          isDormant: true,
          accountCount: 0,
          activeAccounts: [],
        },
        {
          key: 'reviewer',
          label: 'Reviewer / Translator',
          description: 'Translate and mark locale copy as reviewed without modifying tool schemas or publishing.',
          permissions: ['Edit locale copy', 'Mark translations reviewed', 'Inspect draft previews'],
          isDormant: true,
          accountCount: 0,
          activeAccounts: [],
        },
        {
          key: 'viewer',
          label: 'Viewer',
          description: 'Read-only access to tool definitions, locale progress, and draft previews.',
          permissions: ['Read catalog drafts', 'View locale progress'],
          isDormant: true,
          accountCount: 0,
          activeAccounts: [],
        },
      ],
    });
  }

  if (head === 'audit' && method === 'GET') {
    const limit = Math.max(1, Math.min(200, Number(url.searchParams.get('limit')) || 60));
    const { results } = await db
      .prepare('SELECT id, tool_id, actor, action, before, after, at FROM admin_audit ORDER BY at DESC LIMIT ?')
      .bind(limit)
      .all<Record<string, unknown>>();
    return json({
      entries: results.map((r) => ({
        id: r.id,
        toolId: r.tool_id,
        actor: r.actor,
        action: r.action,
        before: r.before ? JSON.parse(r.before as string) : null,
        after: r.after ? JSON.parse(r.after as string) : null,
        at: r.at,
      })),
    });
  }

  if (head === 'deploy-history' && method === 'GET') {
    const { results } = await db
      .prepare('SELECT data FROM admin_deploy_events ORDER BY at DESC LIMIT 25')
      .all<{ data: string }>();
    return json({ events: results.map((r) => JSON.parse(r.data)) });
  }

  if (head === 'progress' && method === 'GET') {
    const { results: statusRows } = await db
      .prepare('SELECT status, COUNT(*) AS n FROM admin_tools GROUP BY status')
      .all<{ status: string; n: number }>();
    const countsByStatus = { draft: 0, review: 0, published: 0, disabled: 0 } as Record<string, number>;
    let totalDefinitions = 0;
    for (const r of statusRows) { countsByStatus[r.status] = r.n; totalDefinitions += r.n; }
    // Core tools live at /en/<slug>/, engine tools at /en/<category>/<slug>/.
    const split = await db
      .prepare(
        `SELECT SUM(CASE WHEN json_extract(data, '$.canonicalPath') LIKE '/en/%/%/' THEN 1 ELSE 0 END) AS engine,
                SUM(CASE WHEN json_extract(data, '$.canonicalPath') LIKE '/en/%/%/' THEN 0 ELSE 1 END) AS core
         FROM admin_tools`,
      )
      .first<{ engine: number; core: number }>();
    const { results } = await db
      .prepare('SELECT data FROM admin_categories ORDER BY sort_order, slug')
      .all<{ data: string }>();
    const { results: catRows } = await db
      .prepare('SELECT category_id, status, COUNT(*) AS n FROM admin_tools GROUP BY category_id, status')
      .all<{ category_id: string; status: string; n: number }>();
    const byCat = new Map<string, Record<string, number>>();
    for (const r of catRows) {
      const entry = byCat.get(r.category_id) ?? {};
      entry[r.status] = r.n;
      entry.total = (entry.total ?? 0) + r.n;
      byCat.set(r.category_id, entry);
    }
    const categoriesProgress = results.map((r) => {
      const cat = JSON.parse(r.data);
      const c = byCat.get(cat.id) ?? {};
      return {
        id: cat.id,
        slug: cat.slug,
        nameEn: cat.nameEn,
        nameUr: cat.nameUr,
        total: c.total ?? 0,
        published: c.published ?? 0,
        review: c.review ?? 0,
        draft: c.draft ?? 0,
        disabled: c.disabled ?? 0,
        target: 0,
      };
    });
    return json({
      progress: {
        coreToolsCount: split?.core ?? 0,
        engineToolsCount: split?.engine ?? 0,
        combinedActiveCount: countsByStatus.published ?? 0,
        totalDefinitionsCount: totalDefinitions,
        countsByStatus,
        categoriesProgress,
      },
    });
  }

  return err('Not found.', 404);
}

async function categoryIds(db: D1Database): Promise<Set<string>> {
  const { results } = await db.prepare('SELECT id FROM admin_categories').all<{ id: string }>();
  return new Set(results.map((r) => r.id));
}

export async function onRequest(ctx: Ctx): Promise<Response> {
  const db = ctx.env.DB;
  if (!db) {
    return err(
      'Admin backend is not connected yet. Add the D1 database binding named DB in Cloudflare Pages settings.',
      503,
    );
  }
  try {
    await ensureSchema(db);
    await seedCatalogChunk(db);
    const parts = (ctx.params.path ?? []).filter(Boolean);
    if (parts[0] === 'auth' && parts[1]) {
      return await handleAuth(ctx, db, parts[1]);
    }
    if (!(await requireSession(db, ctx.request))) {
      return err('Sign in to continue.', 401);
    }
    return await handleData(ctx, db, parts);
  } catch (e) {
    console.error('admin api error', e);
    return err('Admin service error. Please try again.', 500);
  }
}
