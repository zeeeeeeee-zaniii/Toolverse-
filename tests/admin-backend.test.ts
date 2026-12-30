// Admin backend (Pages Functions + D1) functional test with a local
// SQLite-backed fake D1. Run: bunx tsx --test tests/admin-backend.test.ts
import { DatabaseSync } from 'node:sqlite';
import { onRequest } from '../functions/api/admin/[[path]].ts';

const sqlite = new DatabaseSync(':memory:');
function stmt(sql: string, params: any[] = []): any {
  return {
    bind: (...v: any[]) => stmt(sql, v),
    first: async () => sqlite.prepare(sql).get(...params) ?? null,
    all: async () => ({ results: sqlite.prepare(sql).all(...params), success: true }),
    run: async () => { sqlite.prepare(sql).run(...params); return { results: [], success: true }; },
    _sql: sql, _params: params,
  };
}
const DB = {
  prepare: (sql: string) => stmt(sql),
  batch: async (stmts: any[]) => { for (const s of stmts) sqlite.prepare(s._sql).run(...s._params); return []; },
};
const env = { DB: DB as any, ADMIN_BOOTSTRAP_TOKEN: 'test-bootstrap-token-123' };
let cookie = '';
async function call(method: string, path: string, body?: unknown, headers: Record<string,string> = {}): Promise<any> {
  const req = new Request('https://toolkorahub.app/api/admin/' + path, {
    method,
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '1.2.3.4', ...(cookie ? { cookie } : {}), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  const res = await onRequest({ request: req, env, params: { path: path.split('?')[0].split('/') } });
  const setCookie = res.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  return { status: res.status, body: await res.json().catch(() => ({})) };
}
const assert = (name: string, cond: unknown, extra='') => { console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + ' ' + extra); if (!cond) process.exitCode = 1; };

let r = await call('GET', 'auth/status');
assert('status first-run-open', r.body.mode === 'first-run-open', JSON.stringify(r.body));
r = await call('GET', 'tools?page=1&pageSize=5');
assert('unauth tools 401', r.status === 401);
r = await call('POST', 'auth/bootstrap', { passcode: 'my-long-passphrase-1' });
assert('bootstrap without token 403', r.status === 403, JSON.stringify(r.body));
r = await call('POST', 'auth/bootstrap', { passcode: 'short', bootstrapToken: 'test-bootstrap-token-123' });
assert('bootstrap short passcode 400', r.status === 400);
r = await call('POST', 'auth/bootstrap', { passcode: 'my-long-passphrase-1', bootstrapToken: 'test-bootstrap-token-123' });
assert('bootstrap ok 201 + token', r.status === 201 && !!r.body.token, JSON.stringify(r.body));
const token = r.body.token;
r = await call('POST', 'auth/bootstrap', { passcode: 'another-passphrase-2', bootstrapToken: 'test-bootstrap-token-123' });
assert('second bootstrap 409', r.status === 409);
r = await call('GET', 'auth/status');
assert('status claimed + cookie auth', r.body.mode === 'first-run-claimed' && r.body.authenticated === true);
r = await call('GET', 'categories');
assert('categories seeded', r.body.categories.length === 94, String(r.body.categories.length));
r = await call('GET', 'locales');
assert('locales 30', r.body.locales.length === 30);
r = await call('GET', 'tools?page=1&pageSize=5&search=&status=all&categoryId=all');
assert('catalog imported 5349 published', r.body.total === 5349 && r.body.countsByStatus.published === 5349, JSON.stringify(r.body.countsByStatus));
r = await call('GET', 'tools?page=1&pageSize=5&search=word-counter&status=all&categoryId=all');
assert('search finds core tool', r.body.total === 1 && r.body.items[0].slug === 'word-counter');
r = await call('GET', 'auth/status');
assert('status catalog counts no passcode needed', r.body.catalog.total === 5349 && r.body.catalog.published === 5349 && r.body.catalog.expected === 5349, JSON.stringify(r.body.catalog));
r = await call('POST', 'tools', { slug: 'Test Tool!', categoryId: 'cat-01', status: 'draft', translations: { en: { title: 'Test Tool' } } });
assert('create tool', r.status === 201 && r.body.tool.slug === 'test-tool', JSON.stringify(r.body).slice(0,200));
const toolId = r.body.tool.id;
r = await call('POST', `tools/${toolId}/workflow`, { status: 'published' });
assert('workflow publish dry-run honest', r.body.tool.status === 'published' && r.body.deployEvent.webhookStatus === 'dry-run' && r.body.deployEvent.sitemapUpdated === false);
r = await call('GET', 'progress');
assert('progress counts', r.body.progress.totalDefinitionsCount === 5350 && r.body.progress.coreToolsCount === 19 && r.body.progress.engineToolsCount === 5331, JSON.stringify(r.body.progress).slice(0,200));
r = await call('PATCH', 'settings', { siteName: 'ToolKoraHub', previewTokenTtlMinutes: 9999 });
assert('settings clamp', r.body.settings.previewTokenTtlMinutes === 240);
r = await call('GET', 'audit?limit=10');
assert('audit entries', r.body.entries.length >= 4, String(r.body.entries.length));
r = await call('POST', 'auth/logout');
assert('logout ok', r.status === 200);
cookie = '';
r = await call('GET', 'tools?page=1');
assert('after logout 401', r.status === 401);
for (let i = 0; i < 6; i++) r = await call('POST', 'auth/login', { passcode: 'wrong-passcode-x' });
assert('rate limit after failures', r.status === 429 || r.status === 401, String(r.status));
r = await call('POST', 'auth/login', { passcode: 'my-long-passphrase-1' });
assert('login blocked during lockout 429', r.status === 429, String(r.status));
// hash stored, not plaintext
const cred = sqlite.prepare('SELECT salt, hash FROM admin_credential').get() as { hash: string };
assert('passcode hashed only', cred.hash.length === 64 && !cred.hash.includes('my-long'));
console.log('DONE');
