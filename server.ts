import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer, type ViteDevServer } from 'vite';
import {
  bootstrapFirstRunPasscode,
  checkAuthRateLimit,
  clearAuthFailures,
  getAuthMode,
  getClientIp,
  issueAdminSession,
  MINIMUM_SETUP_PASSCODE_LENGTH,
  recordAuthFailure,
  requireSuperAdmin,
  resolveSessionFromRequest,
  revokeSessionFromRequest,
  signPreviewToken,
  verifyAdminPasscode,
  verifyPreviewToken,
} from './src/server/adminAuth.ts';
import {
  appendAudit,
  bulkImportTools,
  checkSlugAvailability,
  createToolRecord,
  getAdminProgressSummary,
  getAuditLog,
  getCategories,
  getDeployHistory,
  getLocaleProgress,
  getPublishedPublicManifest,
  getRolesSummary,
  getSettings,
  getToolById,
  listTools,
  registerEngineToolsIntoStore,
  rollbackToolVersion,
  syncStaticPublicManifest,
  transitionWorkflow,
  updateSettings,
  updateToolRecord,
  upsertCategory,
  upsertToolTranslation,
} from './src/server/adminStore.ts';
import { fetchLiveCurrencyRates } from './src/server/currencyRates.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function setAdminNoCacheNoIndex(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
}

function renderPreviewPageHtml(params: {
  ok: boolean;
  title: string;
  subtitle: string;
  summary: string;
  seoTitle?: string;
  seoDescription?: string;
  canonicalTarget?: string;
  locale: string;
  dir: 'ltr' | 'rtl';
  statusLabel: string;
  categoryLabel: string;
  processingLabel: string;
  accepts: string;
  produces: string;
  expiresAt?: string;
}): string {
  const safeTitle = escapeHtml(params.title);
  const safeSubtitle = escapeHtml(params.subtitle);
  const safeSummary = escapeHtml(params.summary);
  const safeSeoTitle = escapeHtml(params.seoTitle || params.title);
  const safeSeoDescription = escapeHtml(params.seoDescription || params.summary);
  const safeCanonical = escapeHtml(params.canonicalTarget || '');
  const safeStatus = escapeHtml(params.statusLabel);
  const safeCategory = escapeHtml(params.categoryLabel);
  const safeProcessing = escapeHtml(params.processingLabel);
  const safeAccepts = escapeHtml(params.accepts);
  const safeProduces = escapeHtml(params.produces);
  const safeExpiry = params.expiresAt ? escapeHtml(new Date(params.expiresAt).toUTCString()) : '';

  return `<!doctype html>
<html lang="${escapeHtml(params.locale)}" dir="${params.dir}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>${safeTitle} — ToolVerse Draft Preview</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Marcellus&family=Noto+Naskh+Arabic:wght@400;600&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap" rel="stylesheet" />
    <style>
      :root {
        --bg: #faf6ee;
        --surface: #ffffff;
        --lift: #f1ead9;
        --ink: #14181d;
        --muted: #464c53;
        --gold: #b08d4f;
        --gold-ink: #7c5e26;
        --sage: #354842;
      }
      @media (prefers-color-scheme: dark) {
        :root {
          --bg: #07090c;
          --surface: #1c2126;
          --lift: #262d34;
          --ink: #f2ead8;
          --muted: #cfc5ac;
          --gold: #b08d4f;
          --gold-ink: #d9bc7e;
          --sage: #7e978e;
        }
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: var(--bg);
        color: var(--ink);
        font-family: ${params.locale === 'ur' ? "'Noto Nastaliq Urdu', serif" : "'IBM Plex Sans', system-ui, sans-serif"};
        line-height: ${params.locale === 'ur' ? '2.0' : '1.6'};
        padding: 32px 16px;
      }
      .wrap {
        max-width: 760px;
        margin: 0 auto;
        background: var(--surface);
        border: 1px solid rgba(176, 141, 79, 0.35);
        border-radius: 20px;
        padding: 32px;
      }
      .kicker {
        font-family: 'Marcellus', Georgia, serif;
        font-variant-caps: all-small-caps;
        letter-spacing: 0.09em;
        color: var(--gold-ink);
        font-size: 13px;
        margin: 0 0 12px;
      }
      h1 {
        font-family: ${params.locale === 'ur' ? "'Noto Nastaliq Urdu', serif" : "'Marcellus', Georgia, serif"};
        font-weight: 400;
        font-size: 32px;
        margin: 0 0 10px;
      }
      .summary { color: var(--muted); margin: 0 0 24px; }
      .subtitle { font-size: 14px; color: var(--sage); margin: 0 0 12px; }
      .meta {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 12px;
        margin-top: 20px;
      }
      .box {
        background: var(--lift);
        border: 1px solid rgba(176, 141, 79, 0.25);
        border-radius: 12px;
        padding: 14px;
      }
      .label {
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--gold-ink);
        margin-bottom: 4px;
      }
      .val { font-size: 14px; }
      .foot {
        margin-top: 24px;
        padding-top: 16px;
        border-top: 1px solid rgba(176, 141, 79, 0.24);
        font-family: 'IBM Plex Mono', monospace;
        font-size: 12px;
        color: var(--muted);
      }
    </style>
  </head>
  <body>
    <main class="wrap">
      <p class="kicker" dir="ltr">TOOLVERSE · SIGNED DRAFT PREVIEW · PRIVATE · 0 BYTES UPLOADED</p>
      <h1>${safeTitle}</h1>
      <p class="subtitle" dir="ltr">${safeSubtitle}</p>
      <p class="summary">${safeSummary}</p>
      ${
        params.ok
          ? `<div class="meta">
              <div class="box"><div class="label">Editorial Status</div><div class="val">${safeStatus}</div></div>
              <div class="box"><div class="label">Category</div><div class="val">${safeCategory}</div></div>
              <div class="box"><div class="label">Privacy Mode</div><div class="val">${safeProcessing}</div></div>
            </div>
            <div class="meta">
              <div class="box"><div class="label">Accepts</div><div class="val">${safeAccepts}</div></div>
              <div class="box"><div class="label">Produces</div><div class="val">${safeProduces}</div></div>
              ${safeCanonical ? `<div class="box"><div class="label">Target Locale Route</div><div class="val" dir="ltr">${safeCanonical}</div></div>` : ''}
            </div>
            <div class="meta">
              <div class="box"><div class="label">Search Title</div><div class="val">${safeSeoTitle}</div></div>
              <div class="box"><div class="label">Search Description</div><div class="val">${safeSeoDescription}</div></div>
            </div>`
          : ''
      }
      <div class="foot" dir="ltr">
        ${safeExpiry ? `Link expires: ${safeExpiry}` : 'Generate a fresh signed preview link from the editorial workbench.'}
      </div>
    </main>
  </body>
</html>`;
}

async function startServer(): Promise<void> {
  await registerEngineToolsIntoStore();
  syncStaticPublicManifest();
  const app = express();
  app.disable('x-powered-by');
  // DEC-148: Express serving gets the same baseline security headers as
  // Cloudflare _headers (it previously had none).
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), display-capture=(self), geolocation=(), payment=(), usb=(), bluetooth=(), serial=()');
    if (isProduction) res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    next();
  });
  app.use(express.json({ limit: '1mb' }));

  // Live currency exchange rates endpoint (server-side Search grounding primary + open.er-api fallback)
  app.get('/api/currency/rates', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    try {
      // DEC-148: public force-refresh could trigger upstream/AI calls;
      // only a signed-in admin may bypass the cache.
      const forceRefresh = (req.query.refresh === '1' || req.query.refresh === 'true')
        && Boolean(resolveSessionFromRequest(req));
      const snapshot = await fetchLiveCurrencyRates({ forceRefresh });
      res.status(200).json(snapshot);
    } catch {
      res.status(503).json({
        error: 'Live exchange rates are temporarily unavailable.',
      });
    }
  });

  // Isolate cache & search indexing on all admin, preview, and API surfaces
  app.use(['/admin', '/admin/*', '/api/admin', '/api/admin/*', '/preview', '/preview/*'], setAdminNoCacheNoIndex);

  // ---------------------------------------------------------------------------
  // Admin Auth Endpoints
  // ---------------------------------------------------------------------------
  app.get('/api/admin/auth/status', (req: Request, res: Response) => {
    const session = resolveSessionFromRequest(req);
    res.json({
      mode: getAuthMode(),
      authenticated: Boolean(session),
      actor: session?.actor ?? null,
      role: session?.role ?? null,
      minimumSetupLength: MINIMUM_SETUP_PASSCODE_LENGTH,
    });
  });

  app.post('/api/admin/auth/bootstrap', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    const limit = checkAuthRateLimit(ip);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Too many attempts. Please wait ${limit.retryAfterSec} seconds before trying again.`,
      });
      return;
    }

    // DEC-148: in production, first-run claim requires a bootstrap token
    // from the environment, so the first visitor cannot claim admin on a
    // backend deployed without ADMIN_PASSCODE.
    if (isProduction) {
      const expected = process.env.ADMIN_BOOTSTRAP_TOKEN ?? '';
      const provided = String(req.headers['x-admin-bootstrap-token'] ?? '');
      if (!expected || provided !== expected) {
        res.status(403).json({ error: 'First-run setup is disabled in production. Set ADMIN_PASSCODE, or provide the bootstrap token.' });
        return;
      }
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    const result = bootstrapFirstRunPasscode(passcode);
    if (!result.ok) {
      recordAuthFailure(ip);
      res.status(400).json({ error: result.message });
      return;
    }

    clearAuthFailures(ip);
    const session = issueAdminSession();
    appendAudit({
      toolId: null,
      actor: 'Zainab Fatima',
      action: 'auth.first_run_setup',
      before: null,
      after: { mode: 'first-run-claimed' },
    });
    res.status(201).json(session);
  });

  app.post('/api/admin/auth/login', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    const limit = checkAuthRateLimit(ip);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Too many sign-in attempts. Wait ${limit.retryAfterSec} seconds and try again.`,
      });
      return;
    }

    if (getAuthMode() === 'first-run-open') {
      res.status(400).json({
        error: 'Set your personal sign-in code first before signing in.',
      });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (!verifyAdminPasscode(passcode)) {
      recordAuthFailure(ip);
      appendAudit({
        toolId: null,
        actor: 'Zainab Fatima',
        action: 'auth.login_failed',
        before: null,
        after: { ip },
      });
      res.status(401).json({
        error: 'Invalid sign-in code. Please check your entry and try again.',
      });
      return;
    }

    clearAuthFailures(ip);
    const session = issueAdminSession();
    appendAudit({
      toolId: null,
      actor: 'Zainab Fatima',
      action: 'auth.login_success',
      before: null,
      after: { ip },
    });
    res.json(session);
  });

  app.post('/api/admin/auth/logout', (req: Request, res: Response) => {
    const session = resolveSessionFromRequest(req);
    revokeSessionFromRequest(req);
    if (session) {
      appendAudit({
        toolId: null,
        actor: session.actor,
        action: 'auth.logout',
        before: null,
        after: null,
      });
    }
    res.json({ ok: true });
  });

  // ---------------------------------------------------------------------------
  // Protected Super-Admin Endpoints (Zainab Fatima only)
  // ---------------------------------------------------------------------------
  app.get('/api/admin/tools', requireSuperAdmin, (req: Request, res: Response) => {
    const result = listTools({
      page: Number(req.query.page) || 1,
      pageSize: Number(req.query.pageSize) || 5,
      search: typeof req.query.search === 'string' ? req.query.search : '',
      status: typeof req.query.status === 'string' ? req.query.status : 'all',
      categoryId: typeof req.query.categoryId === 'string' ? req.query.categoryId : 'all',
      missingLocale: typeof req.query.missingLocale === 'string' ? req.query.missingLocale : 'all',
    });
    res.json(result);
  });

  app.get('/api/admin/tools/check-slug', requireSuperAdmin, (req: Request, res: Response) => {
    const slug = typeof req.query.slug === 'string' ? req.query.slug : '';
    const excludeId = typeof req.query.excludeId === 'string' ? req.query.excludeId : undefined;
    res.json(checkSlugAvailability(slug, excludeId));
  });

  app.post('/api/admin/tools', requireSuperAdmin, (req: Request, res: Response) => {
    const created = createToolRecord(req.body);
    if (!created.ok) {
      res.status(400).json({ error: 'Please fix the highlighted validation fields.', errors: created.errors });
      return;
    }
    res.status(201).json({ tool: created.tool });
  });

  app.patch('/api/admin/tools/:id', requireSuperAdmin, (req: Request, res: Response) => {
    const updated = updateToolRecord(String(req.params.id), req.body);
    if (!updated.ok) {
      res
        .status(updated.notFound ? 404 : 400)
        .json({ error: 'Please fix the highlighted validation fields.', errors: updated.errors });
      return;
    }
    res.json({ tool: updated.tool });
  });

  app.post('/api/admin/tools/:id/workflow', requireSuperAdmin, async (req: Request, res: Response) => {
    const status = req.body?.status;
    const scheduledAt = req.body?.scheduledAt;
    const result = await transitionWorkflow(String(req.params.id), status, scheduledAt);
    if (!result.ok) {
      res.status(result.notFound ? 404 : 400).json({ error: result.error });
      return;
    }
    res.json({ tool: result.tool, deployEvent: result.deployEvent ?? null });
  });

  app.post('/api/admin/tools/:id/rollback', requireSuperAdmin, (req: Request, res: Response) => {
    const version = Number(req.body?.version);
    if (!Number.isInteger(version) || version < 1) {
      res.status(400).json({ error: 'Select a valid version snapshot to restore.' });
      return;
    }
    const result = rollbackToolVersion(String(req.params.id), version);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ tool: result.tool });
  });

  app.post('/api/admin/tools/:id/translations', requireSuperAdmin, (req: Request, res: Response) => {
    const locale = typeof req.body?.locale === 'string' ? req.body.locale : '';
    const result = upsertToolTranslation(String(req.params.id), locale, {
      title: String(req.body?.title ?? ''),
      summary: String(req.body?.summary ?? ''),
      seoTitle: String(req.body?.seoTitle ?? ''),
      seoDescription: String(req.body?.seoDescription ?? ''),
      h1: typeof req.body?.h1 === 'string' ? req.body.h1 : undefined,
      translationStatus: req.body?.translationStatus ?? 'draft',
    });
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ tool: result.tool });
  });

  app.post('/api/admin/tools/import', requireSuperAdmin, (req: Request, res: Response) => {
    const format = req.body?.format === 'json' ? 'json' : 'csv';
    const content = typeof req.body?.content === 'string' ? req.body.content : '';
    if (!content.trim()) {
      res.status(400).json({ error: 'Paste CSV or JSON rows before running import validation.' });
      return;
    }
    const report = bulkImportTools({ format, content });
    res.json(report);
  });

  app.post('/api/admin/tools/:id/preview-token', requireSuperAdmin, (req: Request, res: Response) => {
    const tool = getToolById(String(req.params.id));
    if (!tool) {
      res.status(404).json({ error: 'Tool definition not found.' });
      return;
    }
    const locale = typeof req.body?.locale === 'string' ? req.body.locale : 'en';
    const currentSettings = getSettings();
    const { token, expiresAt } = signPreviewToken(
      tool.id,
      locale,
      currentSettings.previewTokenTtlMinutes,
    );
    appendAudit({
      toolId: tool.id,
      actor: 'Zainab Fatima',
      action: 'preview.token_issued',
      before: null,
      after: { locale, expiresAt },
    });
    res.json({
      previewUrl: `/preview/${encodeURIComponent(token)}`,
      expiresAt,
    });
  });

  app.get('/api/admin/locales', requireSuperAdmin, (_req: Request, res: Response) => {
    res.json({ locales: getLocaleProgress() });
  });

  app.get('/api/admin/categories', requireSuperAdmin, (_req: Request, res: Response) => {
    res.json({ categories: getCategories() });
  });

  app.post('/api/admin/categories', requireSuperAdmin, (req: Request, res: Response) => {
    const result = upsertCategory({
      id: typeof req.body?.id === 'string' ? req.body.id : undefined,
      slug: String(req.body?.slug ?? ''),
      nameEn: String(req.body?.nameEn ?? ''),
      nameUr: String(req.body?.nameUr ?? ''),
      descriptionEn: String(req.body?.descriptionEn ?? ''),
      isActive: req.body?.isActive !== false,
    });
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ category: result.category });
  });

  app.get('/api/admin/settings', requireSuperAdmin, (_req: Request, res: Response) => {
    res.json({ settings: getSettings() });
  });

  app.patch('/api/admin/settings', requireSuperAdmin, (req: Request, res: Response) => {
    const updated = updateSettings(req.body ?? {});
    res.json({ settings: updated });
  });

  app.get('/api/admin/roles', requireSuperAdmin, (_req: Request, res: Response) => {
    res.json({ roles: getRolesSummary() });
  });

  app.get('/api/admin/audit', requireSuperAdmin, (req: Request, res: Response) => {
    const limit = Number(req.query.limit) || 60;
    res.json({ entries: getAuditLog(limit) });
  });

  app.get('/api/admin/deploy-history', requireSuperAdmin, (_req: Request, res: Response) => {
    res.json({ events: getDeployHistory() });
  });

  app.get('/api/admin/progress', requireSuperAdmin, (_req: Request, res: Response) => {
    res.json({ progress: getAdminProgressSummary() });
  });

  // ---------------------------------------------------------------------------
  // Signed-Token Draft Preview Route (noindex, no-store)
  // ---------------------------------------------------------------------------
  app.get('/preview/:token', (req: Request, res: Response) => {
    const token = String(req.params.token ?? '');
    const verification = verifyPreviewToken(token);
    if (!verification.valid) {
      res.status(403).type('html').send(
        renderPreviewPageHtml({
          ok: false,
          title: 'Draft preview unavailable',
          subtitle: 'Verification check',
          summary: verification.reason,
          locale: 'en',
          dir: 'ltr',
          statusLabel: 'Locked',
          categoryLabel: '-',
          processingLabel: '-',
          accepts: '-',
          produces: '-',
        }),
      );
      return;
    }

    const tool = getToolById(verification.toolId);
    if (!tool) {
      res.status(404).type('html').send(
        renderPreviewPageHtml({
          ok: false,
          title: 'Draft not found',
          subtitle: 'Preview check',
          summary: 'The requested tool definition is no longer available.',
          locale: 'en',
          dir: 'ltr',
          statusLabel: 'Missing',
          categoryLabel: '-',
          processingLabel: '-',
          accepts: '-',
          produces: '-',
        }),
      );
      return;
    }

    const locale = verification.locale;
    const translation = tool.translations[locale]?.title
      ? tool.translations[locale]
      : tool.translations.en;
    const category = getCategories().find((c) => c.id === tool.categoryId);
    const dir: 'ltr' | 'rtl' = locale === 'ur' || locale === 'ar' ? 'rtl' : 'ltr';
    const canonicalTarget =
      tool.categoryId === 'cat-length'
        ? `/${locale === 'ur' ? 'ur' : 'en'}/${tool.canonicalPath}/`
        : `/${locale === 'ur' ? 'ur' : 'en'}/${tool.slug}/`;

    res.status(200).type('html').send(
      renderPreviewPageHtml({
        ok: true,
        title: translation?.h1 || translation?.title || tool.slug,
        subtitle: `Locale: ${locale.toUpperCase()} · Version v${tool.currentVersion}`,
        summary: translation?.summary || 'No summary entered yet.',
        seoTitle: translation?.seoTitle || translation?.title || tool.slug,
        seoDescription: translation?.seoDescription || translation?.summary || '',
        canonicalTarget,
        locale,
        dir,
        statusLabel: tool.status,
        categoryLabel: (locale === 'ur' ? category?.nameUr : category?.nameEn) || tool.categoryId,
        processingLabel:
          tool.processingMode === 'browser'
            ? '0 bytes uploaded (Browser only)'
            : 'Server processed (with retention notice)',
        accepts: tool.ioSchema.accepts,
        produces: tool.ioSchema.produces,
        expiresAt: verification.expiresAt,
      }),
    );
  });

  // ---------------------------------------------------------------------------
  // Public Slice 1 Static Artifacts: Manifest, Sitemap (EN + UR hreflang), SW
  // ---------------------------------------------------------------------------
  app.get('/slice1-manifest.json', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.json(getPublishedPublicManifest());
  });

  app.get('/sw.js', (_req: Request, res: Response) => {
    const swPath =
      isProduction && fs.existsSync(path.resolve(__dirname, 'dist/sw.js'))
        ? path.resolve(__dirname, 'dist/sw.js')
        : path.resolve(__dirname, 'public/sw.js');
    if (!fs.existsSync(swPath)) {
      res.status(404).end();
      return;
    }
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(swPath);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const host = req.get('host') || 'localhost:3000';
    const proto = req.headers['x-forwarded-proto'] === 'https' ? 'https' : req.protocol || 'http';
    const origin = `${proto}://${host}`;
    const manifest = getPublishedPublicManifest();

    const urls: Array<{ en: string; ur: string; lastmod: string }> = [
      {
        en: `${origin}/en/`,
        ur: `${origin}/ur/`,
        lastmod: manifest.generatedAt.slice(0, 10),
      },
    ];

    for (const item of manifest.publishedTools) {
      urls.push({
        en: `${origin}${item.paths.en}`,
        ur: `${origin}${item.paths.ur}`,
        lastmod: (item.publishedAt || manifest.generatedAt).slice(0, 10),
      });
    }

    const xmlEntries = urls
      .flatMap((pair) => [
        `  <url>
    <loc>${escapeHtml(pair.en)}</loc>
    <lastmod>${escapeHtml(pair.lastmod)}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(pair.en)}" />
    <xhtml:link rel="alternate" hreflang="ur" href="${escapeHtml(pair.ur)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(pair.en)}" />
  </url>`,
        `  <url>
    <loc>${escapeHtml(pair.ur)}</loc>
    <lastmod>${escapeHtml(pair.lastmod)}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(pair.en)}" />
    <xhtml:link rel="alternate" hreflang="ur" href="${escapeHtml(pair.ur)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(pair.en)}" />
  </url>`,
      ])
      .join('\n');

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${xmlEntries}
</urlset>
`);
  });

  // ---------------------------------------------------------------------------
  // Frontend Entry Routing (Public index.html vs Isolated admin.html)
  // ---------------------------------------------------------------------------
  let vite: ViteDevServer | undefined;
  if (!isProduction) {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
  }

  app.get(['/admin', '/admin/*'], async (req: Request, res: Response, next: NextFunction) => {
    try {
      const adminHtmlPath = isProduction
        ? path.resolve(__dirname, 'dist/admin.html')
        : path.resolve(__dirname, 'admin.html');
      let html = fs.readFileSync(adminHtmlPath, 'utf-8');
      if (vite) {
        html = await vite.transformIndexHtml(req.originalUrl, html);
      }
      res.status(200).setHeader('Content-Type', 'text/html').send(html);
    } catch (err) {
      next(err);
    }
  });

  if (vite) {
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist'), { index: false }));
  }

  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/') || /^\/(\.env|\.git|\.well-known\/security\.txt$)/.test(req.path) && req.path !== '/.well-known/security.txt') {
      res.status(404).json({ error: 'Requested resource could not be found.' });
      return;
    }
    if (/\.(env|pem|key|sql|bak)$/i.test(req.path) || req.path.includes('/.')) {
      res.status(404).type('text/plain').send('Not found');
      return;
    }
    if (/^\/(?:ar|hi|bn)(?:\/|$)/.test(req.path)) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    }
    try {
      const publicHtmlPath = isProduction
        ? path.resolve(__dirname, 'dist/index.html')
        : path.resolve(__dirname, 'index.html');
      let html = fs.readFileSync(publicHtmlPath, 'utf-8');
      if (vite) {
        html = await vite.transformIndexHtml(req.originalUrl, html);
      }
      res.status(200).setHeader('Content-Type', 'text/html').send(html);
    } catch (err) {
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ToolVerse server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ToolVerse server:', err);
  process.exit(1);
});
