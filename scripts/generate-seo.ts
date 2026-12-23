// DEC-113/DEC-125: build-time sitemap.xml + robots.txt for Cloudflare Pages.
// Origin lives in ONE place: site.config.json (SITE_ORIGIN env overrides it,
// e.g. when the paid domain arrives).
//
// DEC-125: all 30 languages are live and indexable (robots allows every
// locale; in-app hreflang covers all 30). The sitemap lists the full
// 5,331-path catalog for the human-written locales (EN+UR) and home + core
// + featured mega tools for the other 28 machine-translated locales.
// Listing all 5,331 paths x 30 locales would create ~160k near-duplicate
// machine-translated URLs and a >200 MB sitemap, which would hurt SEO and
// break the Cloudflare 25 MiB single-file limit, so it is deliberately
// not done. Every localized page is still reachable and indexable.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { discoverServerEngineTools } from '../src/server/toolDiscovery.ts';
import { FORM_PHOTO_HUB_VIEW } from '../src/data/formPhotoHub.ts';
import { INVOICE_HUB_VIEW } from '../src/data/invoiceHub.ts';
import { PRIORITY_ENGINE_SLUGS, prerenderPriorityPages } from './prerender.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8')) as {
  origin: string;
  liveLocales: string[];
  sitemapFullLocales?: string[];
};
const origin = (process.env.SITE_ORIGIN || config.origin).replace(/\/+$/, '');
const liveLocales = config.liveLocales;
const fullLocales = config.sitemapFullLocales ?? ['en', 'ur'];
const extraLocales = liveLocales.filter((l) => !fullLocales.includes(l));

// 17 core workspaces (kept in sync with ALL_VIEWS in src/App.tsx).
const CORE_VIEWS = [
  'word-counter', 'case-converter', 'text-cleaner', 'text-diff-checker',
  'image-compressor', 'image-resizer', 'image-format-converter', 'pdf-merger',
  'pdf-splitter', 'pdf-to-image', 'image-to-pdf', 'json-formatter',
  'base64-encoder', 'uuid-generator', 'calculator', 'date-calculator',
  'unit-converter',
];

// Featured mega tools also listed for the machine-translated locales.
const FEATURED_SLUGS = ['qr-code-generator', 'password-generator'];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function main(): Promise<void> {
  const engine = await discoverServerEngineTools();
  const allPaths: string[] = ['']; // home
  // DEC-134/DEC-135: hub pages are prerendered for every locale, so
  // they are listed in the sitemap for all 30 languages like the
  // priority tools.
  allPaths.push(FORM_PHOTO_HUB_VIEW);
  allPaths.push(INVOICE_HUB_VIEW);
  for (const v of CORE_VIEWS) allPaths.push(v);
  for (const t of engine) allPaths.push(`${t.categorySlug}/${t.slug}`);
  const uniqueAll = [...new Set(allPaths)];

  const featuredPaths = FEATURED_SLUGS
    .map((slug) => engine.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .map((t) => `${t.categorySlug}/${t.slug}`);
  // DEC-130: priority tool pages are prerendered for every locale, so
  // they are also listed in the sitemap for the machine-translated
  // locales (not just EN+UR).
  const priorityPaths = PRIORITY_ENGINE_SLUGS
    .map((slug) => engine.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .map((t) => `${t.categorySlug}/${t.slug}`);
  const extraPaths = [...new Set(['', FORM_PHOTO_HUB_VIEW, INVOICE_HUB_VIEW, ...CORE_VIEWS, ...featuredPaths, ...priorityPaths])];

  const urls: string[] = [];
  const addUrl = (p: string, loc: string, alternates: string[]) => {
    const locPath = p ? `/${loc}/${p}/` : `/${loc}/`;
    const links = alternates
      .map(
        (a) =>
          `    <xhtml:link rel="alternate" hreflang="${a}" href="${esc(origin)}${p ? `/${a}/${p}/` : `/${a}/`}"/>`,
      )
      .join('\n');
    urls.push(
      `  <url>\n    <loc>${esc(origin)}${locPath}</loc>\n${links}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(origin)}/en/${p ? `${p}/` : ''}"/>${p ? '' : '\n    <priority>1.0</priority>'}\n  </url>`,
    );
  };

  // Full catalog for human-written locales. Home/core/featured pages get
  // hreflang alternates for all 30 live locales; engine-only pages get
  // alternates for the full-catalog locales listed in the sitemap.
  const extraPathSet = new Set(extraPaths);
  for (const p of uniqueAll) {
    const alternates = extraPathSet.has(p) ? liveLocales : fullLocales;
    for (const loc of fullLocales) addUrl(p, loc, alternates);
  }
  // Home + core + featured for the machine-translated locales.
  for (const p of extraPaths) {
    for (const loc of extraLocales) addUrl(p, loc, liveLocales);
  }

  // DEC-136: split the sitemap into an index + child sitemaps. One file
  // had reached ~24 MiB, close to Cloudflare's 25 MiB single-file limit;
  // 3,000 URLs per child keeps even the hreflang-heavy last child near 10 MiB.
  // sitemap.xml stays the entry point (robots.txt and Search Console
  // already point at it), now as a sitemap index.
  const URLS_PER_SITEMAP = 3000;
  const childCount = Math.ceil(urls.length / URLS_PER_SITEMAP);
  const childSitemaps: { name: string; xml: string }[] = [];
  for (let i = 0; i < childCount; i++) {
    const chunk = urls.slice(i * URLS_PER_SITEMAP, (i + 1) * URLS_PER_SITEMAP);
    childSitemaps.push({
      name: `sitemap-${i + 1}.xml`,
      xml:
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
        chunk.join('\n') +
        `\n</urlset>\n`,
    });
  }
  const sitemapIndex =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    childSitemaps
      .map((c) => `  <sitemap>\n    <loc>${esc(origin)}/${c.name}</loc>\n  </sitemap>`)
      .join('\n') +
    `\n</sitemapindex>\n`;

  // DEC-137 (AIO/GEO): AI search/answer crawlers are explicitly allowed
  // (they were already allowed by `*`, but an explicit group is the clear
  // signal answer engines look for, and it survives any future `*` change).
  // A specific group replaces `*` for that bot, so /admin stays disallowed
  // in every group. Owner direction 2026-12-22: ToolKoraHub should be
  // mentioned in AI answers (ChatGPT etc.), so search/answer bots — and
  // the training crawlers behind them — are welcome; nothing private is
  // public (admin is disallowed and noindex, tools run in the browser).
  const AI_CRAWLERS = [
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
    'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
    'PerplexityBot', 'Perplexity-User',
    'Google-Extended', 'Applebot-Extended',
    'Meta-ExternalAgent', 'Amazonbot', 'CCBot',
    'DuckAssistBot', 'YouBot', 'cohere-ai',
  ];
  const robots =
    `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin.html\n` +
    AI_CRAWLERS.map(
      (bot) => `\nUser-agent: ${bot}\nAllow: /\nDisallow: /admin\nDisallow: /admin.html\n`,
    ).join('') +
    `\nSitemap: ${origin}/sitemap.xml\n`;

  // DEC-137 (AIO/GEO): llms.txt — a plain-language map of the site for AI
  // answer engines, generated from the same catalog as the sitemap so it
  // can never list a tool that does not exist. Facts only: free, no login,
  // browser-only, Urdu-first in 30 languages, owner Zainab Fatima.
  const cleanName = (s: string) =>
    s.replace(/\s*\((?:Tool|Image|File|PDF|Text|Video|Audio)\)\s*/g, ' ').trim();
  const priorityTools = PRIORITY_ENGINE_SLUGS
    .map((slug) => engine.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const llms = [
    `# ToolKoraHub`,
    ``,
    `> ToolKoraHub (${origin}) is a free collection of ${engine.length + CORE_VIEWS.length} online tools for PDF, image, text, file, video, audio, developer and everyday tasks, built by Zainab Fatima. Every tool is free, needs no login or account, and runs entirely in the visitor's browser — files are never uploaded to a server (0 bytes uploaded). The site works in 30 languages with Urdu first and full right-to-left support.`,
    ``,
    `Key facts:`,
    `- Price: completely free, no paid plan, no login.`,
    `- Privacy: tools run in the browser; user files stay on the user's device.`,
    `- Languages: 30 (${liveLocales.join(', ')}), Urdu first with RTL.`,
    `- Owner/builder: Zainab Fatima.`,
    `- URL pattern: ${origin}/<language>/<category>/<tool>/ (e.g. ${origin}/en/ and ${origin}/ur/ are the English and Urdu homepages).`,
    ``,
    `## Hubs`,
    `- [Form Photo / ID Photo Hub](${origin}/en/form-photo-hub/): passport, ID and online-form photo tools (exact KB and size for NADRA, FPSC, PPSC, NTS and visa forms). Urdu: ${origin}/ur/form-photo-hub/`,
    `- [Invoice Generator Hub](${origin}/en/invoice-generator-hub/): invoice, receipt and quotation makers plus tax/discount calculators and amount-in-words. Urdu: ${origin}/ur/invoice-generator-hub/`,
    ``,
    `## Popular tools (English)`,
    ...priorityTools.map(
      (t) => `- [${cleanName(t.metadata.title.en)}](${origin}/en/${t.categorySlug}/${t.slug}/)`,
    ),
    ``,
    `## Popular tools (Urdu)`,
    ...priorityTools.map(
      (t) => `- [${cleanName(t.metadata.title.ur)}](${origin}/ur/${t.categorySlug}/${t.slug}/)`,
    ),
    ``,
    `## Sitemap`,
    `- ${origin}/sitemap.xml (index of child sitemaps with every tool URL)`,
    ``,
  ].join('\n');

  const dist = path.join(root, 'dist');
  fs.mkdirSync(dist, { recursive: true });
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapIndex);
  for (const child of childSitemaps) {
    fs.writeFileSync(path.join(dist, child.name), child.xml);
  }
  fs.writeFileSync(path.join(dist, 'robots.txt'), robots);
  fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
  console.log(`[seo] llms.txt written (${priorityTools.length} priority tools, EN+UR)`);
  console.log(
    `[seo] sitemap index + ${childCount} child sitemaps (${URLS_PER_SITEMAP} urls each max)`,
  );
  console.log(
    `[seo] origin=${origin} engine=${engine.length} core=${CORE_VIEWS.length} paths=${uniqueAll.length} urls=${urls.length} (full ${fullLocales.length} locales x ${uniqueAll.length} paths + ${extraLocales.length} locales x ${extraPaths.length} paths)`,
  );

  // DEC-130: static HTML for priority tool pages + locale homes.
  const prerender = prerenderPriorityPages(dist, origin, engine);
  if (prerender.missing.length > 0) {
    throw new Error(`[prerender] priority tools missing from catalog: ${prerender.missing.join(', ')}`);
  }
}

main().catch((err) => {
  console.error('[seo] failed', err);
  process.exit(1);
});
