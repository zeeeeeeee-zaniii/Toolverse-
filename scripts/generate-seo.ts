// DEC-113/DEC-125: build-time sitemap.xml + robots.txt for Cloudflare Pages.
// Origin lives in ONE place: site.config.json (SITE_ORIGIN env overrides it,
// e.g. when the paid domain arrives).
//
// DEC-125/DEC-140: all 30 languages are live for visitors, but only
// EN+UR are indexed; sitemap hreflang is en + ur-PK + x-default only.
//
// DEC-138 (quality gate, owner-approved 2026-12-24): the sitemap lists
// ONLY prerendered pages (home + 2 hubs + 17 core + priority engine
// tools, x 30 locales = 5,340 URLs). Before this, EN+UR listed the full
// catalog, so ~10,342 sitemap URLs were non-prerendered shell pages that
// all served the identical homepage title with no canonical — Google saw
// ten thousand near-duplicate pages and crawl effort never reached the
// real tools (zero pages indexed after 8 days). Gated tools (mostly the
// ~3,252 unit converters and other non-priority tools) still work on-site
// for visitors; they are simply out of the sitemap, and categories with
// no priority tool also get an X-Robots-Tag: noindex header (below).
// When a prerender batch grows the priority list, those pages enter the
// sitemap automatically — the gate is "prerendered = in search".
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { discoverServerEngineTools } from '../src/server/toolDiscovery.ts';
import { FORM_PHOTO_HUB_VIEW, INVOICE_HUB_VIEW } from '../src/data/hubTypes.ts';
import { PRIORITY_ENGINE_SLUGS, prerenderPriorityPages } from './prerender.ts';
import { TRUST_PAGES, TRUST_PAGES_UPDATED, TRUST_PAGE_SLUGS } from '../src/data/trustPages.ts';
import { BENCH_TOOLS } from '../src/data/benchData.ts';
import { ES_INDEXED_TOOL_SLUGS } from '../src/data/esIndexedSlugs.ts';
import { HI_INDEXED_TOOL_SLUGS } from '../src/data/hiIndexedSlugs.ts';
import { BN_INDEXED_TOOL_SLUGS } from '../src/data/bnIndexedSlugs.ts';
import { AR_INDEXED_TOOL_SLUGS } from '../src/data/arIndexedSlugs.ts';
import { FR_INDEXED_TOOL_SLUGS } from '../src/data/frIndexedSlugs.ts';
import { PT_INDEXED_TOOL_SLUGS } from '../src/data/ptIndexedSlugs.ts';
import { ID_INDEXED_TOOL_SLUGS } from '../src/data/idIndexedSlugs.ts';
import { RU_INDEXED_TOOL_SLUGS } from '../src/data/ruIndexedSlugs.ts';
import { DE_INDEXED_TOOL_SLUGS } from '../src/data/deIndexedSlugs.ts';
import { JA_INDEXED_TOOL_SLUGS } from '../src/data/jaIndexedSlugs.ts';
import { VI_INDEXED_TOOL_SLUGS } from '../src/data/viIndexedSlugs.ts';
import { TR_INDEXED_TOOL_SLUGS } from '../src/data/trIndexedSlugs.ts';
import { KO_INDEXED_TOOL_SLUGS } from '../src/data/koIndexedSlugs.ts';
import { ZH_INDEXED_TOOL_SLUGS } from '../src/data/zhIndexedSlugs.ts';
import { TH_INDEXED_TOOL_SLUGS } from '../src/data/thIndexedSlugs.ts';
import { FA_INDEXED_TOOL_SLUGS } from '../src/data/faIndexedSlugs.ts';
import { TL_INDEXED_TOOL_SLUGS } from '../src/data/tlIndexedSlugs.ts';
import { SW_INDEXED_TOOL_SLUGS } from '../src/data/swIndexedSlugs.ts';
import { PA_INDEXED_TOOL_SLUGS } from '../src/data/paIndexedSlugs.ts';
import { PS_INDEXED_TOOL_SLUGS } from '../src/data/psIndexedSlugs.ts';
import { SD_INDEXED_TOOL_SLUGS } from '../src/data/sdIndexedSlugs.ts';
import { MS_INDEXED_TOOL_SLUGS } from '../src/data/msIndexedSlugs.ts';
import { IT_INDEXED_TOOL_SLUGS } from '../src/data/itIndexedSlugs.ts';
import { NL_INDEXED_TOOL_SLUGS } from '../src/data/nlIndexedSlugs.ts';
import { PL_INDEXED_TOOL_SLUGS } from '../src/data/plIndexedSlugs.ts';
import { UK_INDEXED_TOOL_SLUGS } from '../src/data/ukIndexedSlugs.ts';
import { TA_INDEXED_TOOL_SLUGS } from '../src/data/taIndexedSlugs.ts';
import { TE_INDEXED_TOOL_SLUGS } from '../src/data/teIndexedSlugs.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8')) as {
  origin: string;
  liveLocales: string[];
  sitemapFullLocales?: string[];
};
const origin = (process.env.SITE_ORIGIN || config.origin).replace(/\/+$/, '');
const liveLocales = config.liveLocales;
// (DEC-138: sitemapFullLocales no longer used — every locale lists the
// same prerendered paths; config key kept for compatibility.)

// 18 core workspaces (kept in sync with ALL_VIEWS in src/App.tsx).
const CORE_VIEWS = [
  'word-counter', 'case-converter', 'text-cleaner', 'text-diff-checker',
  'image-compressor', 'image-resizer', 'image-format-converter', 'batch-image-processor', 'pdf-merger',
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
  // DEC-148: duplicate slugs silently dropped a tool (first-wins in the
  // registry). Fail the build loudly instead.
  const slugCounts = new Map<string, number>();
  for (const t of engine) slugCounts.set(t.slug, (slugCounts.get(t.slug) ?? 0) + 1);
  const dupSlugs = [...slugCounts.entries()].filter(([, n]) => n > 1).map(([slug]) => slug);
  if (dupSlugs.length) {
    console.error(`[seo] duplicate tool slugs (${dupSlugs.length}): ${dupSlugs.join(', ')}`);
    process.exit(1);
  }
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
  const priorityCategoryPaths = [...new Set(
    engine.filter((t) => PRIORITY_ENGINE_SLUGS.includes(t.slug)).map((t) => t.categorySlug),
  )];
  const extraPaths = [...new Set(['', FORM_PHOTO_HUB_VIEW, INVOICE_HUB_VIEW, ...CORE_VIEWS, ...featuredPaths, ...priorityPaths, ...priorityCategoryPaths, ...TRUST_PAGE_SLUGS])];

  const urls: string[] = [];
  const addUrl = (p: string, loc: string, alternates: string[]) => {
    const locPath = p ? `/${loc}/${p}/` : `/${loc}/`;
    const links = alternates
      .map(
        (a) =>
          `    <xhtml:link rel="alternate" hreflang="${a === 'ur' ? 'ur-PK' : a}" href="${esc(origin)}${p ? `/${a}/${p}/` : `/${a}/`}"/>`,
      )
      .join('\n');
    // DEC-197 (freshness honesty): lastmod was the build date on
    // every URL, claiming all 6,692 pages changed daily. Only
    // trust/guide pages carry a real reviewed date; the rest omit
    // lastmod rather than invent one.
    const lastmod = TRUST_PAGE_SLUGS.includes(p as never)
      ? `\n    <lastmod>${TRUST_PAGES_UPDATED}</lastmod>`
      : '';
    urls.push(
      `  <url>\n    <loc>${esc(origin)}${locPath}</loc>${lastmod}\n${links}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(origin)}/en/${p ? `${p}/` : ''}"/>${p ? '' : '\n    <priority>1.0</priority>'}\n  </url>`,
    );
  };

  // DEC-138 quality gate + DEC-140 language tier (report F-04/F-51/F-60):
  // sitemap lists only prerendered paths in the indexed tier EN+UR,
  // plus the twenty-eight i18n languages (es/hi/bn/ar/fr/pt/id/ru/de/
  // ja/vi/tr/ko/zh/th/fa/tl/sw/pa/ps/sd/ms/it/nl/pl/uk/ta/te) for the
  // priority tools whose inner content is fully translated
  // (*_INDEXED_TOOL_SLUGS) and for home, hubs, category hubs and
  // trust/guide pages, whose copy is hand-translated in all
  // twenty-eight languages (prerender asserts completeness; pa
  // Shahmukhi RTL, ps RTL, sd Arabic-script RTL). All 30 locales now
  // index home/hubs/categories/trust + the priority tools;
  // non-indexed pages are noindex
  // (prerender meta + in-app head), and return to the sitemap when
  // translation reaches human quality.
  const nonToolPaths = new Set([
    '',
    FORM_PHOTO_HUB_VIEW,
    INVOICE_HUB_VIEW,
    ...priorityCategoryPaths,
    ...TRUST_PAGE_SLUGS,
  ]);
  for (const p of extraPaths) {
    const slug = p.split('/').pop() ?? '';
    const nonTool = nonToolPaths.has(p);
    const indexedLocales = [
      'en',
      'ur',
      ...(nonTool || ES_INDEXED_TOOL_SLUGS.has(slug) ? ['es'] : []),
      ...(nonTool || HI_INDEXED_TOOL_SLUGS.has(slug) ? ['hi'] : []),
      ...(nonTool || BN_INDEXED_TOOL_SLUGS.has(slug) ? ['bn'] : []),
      ...(nonTool || AR_INDEXED_TOOL_SLUGS.has(slug) ? ['ar'] : []),
      ...(nonTool || FR_INDEXED_TOOL_SLUGS.has(slug) ? ['fr'] : []),
      ...(nonTool || PT_INDEXED_TOOL_SLUGS.has(slug) ? ['pt'] : []),
      ...(nonTool || ID_INDEXED_TOOL_SLUGS.has(slug) ? ['id'] : []),
      ...(nonTool || RU_INDEXED_TOOL_SLUGS.has(slug) ? ['ru'] : []),
      ...(nonTool || DE_INDEXED_TOOL_SLUGS.has(slug) ? ['de'] : []),
      ...(nonTool || JA_INDEXED_TOOL_SLUGS.has(slug) ? ['ja'] : []),
      ...(nonTool || VI_INDEXED_TOOL_SLUGS.has(slug) ? ['vi'] : []),
      ...(nonTool || TR_INDEXED_TOOL_SLUGS.has(slug) ? ['tr'] : []),
      ...(nonTool || KO_INDEXED_TOOL_SLUGS.has(slug) ? ['ko'] : []),
      ...(nonTool || ZH_INDEXED_TOOL_SLUGS.has(slug) ? ['zh'] : []),
      ...(nonTool || TH_INDEXED_TOOL_SLUGS.has(slug) ? ['th'] : []),
      ...(nonTool || FA_INDEXED_TOOL_SLUGS.has(slug) ? ['fa'] : []),
      ...(nonTool || TL_INDEXED_TOOL_SLUGS.has(slug) ? ['tl'] : []),
      ...(nonTool || SW_INDEXED_TOOL_SLUGS.has(slug) ? ['sw'] : []),
      ...(nonTool || PA_INDEXED_TOOL_SLUGS.has(slug) ? ['pa'] : []),
      ...(nonTool || PS_INDEXED_TOOL_SLUGS.has(slug) ? ['ps'] : []),
      ...(nonTool || SD_INDEXED_TOOL_SLUGS.has(slug) ? ['sd'] : []),
      ...(nonTool || MS_INDEXED_TOOL_SLUGS.has(slug) ? ['ms'] : []),
      ...(nonTool || IT_INDEXED_TOOL_SLUGS.has(slug) ? ['it'] : []),
      ...(nonTool || NL_INDEXED_TOOL_SLUGS.has(slug) ? ['nl'] : []),
      ...(nonTool || PL_INDEXED_TOOL_SLUGS.has(slug) ? ['pl'] : []),
      ...(nonTool || UK_INDEXED_TOOL_SLUGS.has(slug) ? ['uk'] : []),
      ...(nonTool || TA_INDEXED_TOOL_SLUGS.has(slug) ? ['ta'] : []),
      ...(nonTool || TE_INDEXED_TOOL_SLUGS.has(slug) ? ['te'] : []),
    ];
    for (const loc of indexedLocales) addUrl(p, loc, indexedLocales);
  }
  const gatedPaths = uniqueAll.filter((p) => !extraPaths.includes(p));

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
  // DEC-140 (F-27): /admin is protected by auth + X-Robots-Tag noindex
  // headers; naming it in robots.txt only advertises it.
  const robots =
    `User-agent: *\nAllow: /\n` +
    AI_CRAWLERS.map((bot) => `\nUser-agent: ${bot}\nAllow: /\n`).join('') +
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
  // DEC-187 (AIO/GEO): the 18 core workspaces (word counter, PDF merger,
  // image compressor, ...) were missing from llms.txt — only engine
  // priority tools were listed, so AI answer engines never saw some of
  // the most-searched pages on the site. Generated from BENCH_TOOLS (the
  // same source the prerender uses); a missing core slug fails the build
  // loudly instead of silently dropping the link (DEC-148 pattern).
  const coreTools = CORE_VIEWS.map((slug) =>
    BENCH_TOOLS.find((t) => t.slug === slug && t.status === 'live'),
  );
  if (coreTools.some((t) => !t)) {
    console.error('[seo] core tool missing from BENCH_TOOLS; llms.txt would be incomplete');
    process.exit(1);
  }
  const coreToolList = coreTools.filter(
    (t): t is NonNullable<typeof t> => Boolean(t),
  );
  const guidePages = TRUST_PAGES.filter((p) => p.slug.startsWith('guide-'));
  const llms = [
    `# ToolKoraHub`,
    ``,
    `> ToolKoraHub (${origin}) is a free collection of ${engine.length + CORE_VIEWS.length} online tools for PDF, image, text, file, video, audio, developer and everyday tasks, built by Zainab Fatima. Every tool is free, needs no login or account, and runs entirely in the visitor's browser — files are not uploaded to a server. Analytics (Google) and fonts (Google Fonts) are disclosed in the privacy policy. The site works in 30 languages with Urdu first and full right-to-left support.`,
    ``,
    `Key facts:`,
    `- Price: completely free, no paid plan, no login.`,
    `- Privacy: tools run in the browser; user files stay on the user's device.`,
    `- Languages: 30 (${liveLocales.join(', ')}), Urdu first with RTL.`,
    `- Owner/builder: Zainab Fatima.`,
    `- URL pattern: ${origin}/<language>/<category>/<tool>/ (e.g. ${origin}/en/ and ${origin}/ur/ are the English and Urdu homepages). Core tools live at ${origin}/<language>/<tool>/ (e.g. ${origin}/en/word-counter/).`,
    ``,
    `## Hubs`,
    `- [Form Photo / ID Photo Hub](${origin}/en/form-photo-hub/): passport, ID and online-form photo tools (exact KB and size for NADRA, FPSC, PPSC, NTS and visa forms). Urdu: ${origin}/ur/form-photo-hub/`,
    `- [Invoice Generator Hub](${origin}/en/invoice-generator-hub/): invoice, receipt and quotation makers plus tax/discount calculators and amount-in-words. Urdu: ${origin}/ur/invoice-generator-hub/`,
    ``,
    `## Core tools (English)`,
    ...coreToolList.map(
      (t) => `- [${cleanName(t.title.en)}](${origin}/en/${t.slug}/)`,
    ),
    ``,
    `## Popular tools (English)`,
    ...priorityTools.map(
      (t) => `- [${cleanName(t.metadata.title.en)}](${origin}/en/${t.categorySlug}/${t.slug}/)`,
    ),
    ``,
    `## Core tools (Urdu)`,
    ...coreToolList.map(
      (t) => `- [${cleanName(t.title.ur)}](${origin}/ur/${t.slug}/)`,
    ),
    ``,
    `## Popular tools (Urdu)`,
    ...priorityTools.map(
      (t) => `- [${cleanName(t.metadata.title.ur)}](${origin}/ur/${t.categorySlug}/${t.slug}/)`,
    ),
    ``,
    `## Guides`,
    ...guidePages.map(
      (p) =>
        `- [${p.titleEn}](${origin}/en/${p.slug}/) · Urdu: [${p.titleUr}](${origin}/ur/${p.slug}/)`,
    ),
    ``,
    `## Trust pages`,
    `- [Privacy Policy](${origin}/en/privacy/) · [About](${origin}/en/about/) · [Terms](${origin}/en/terms/) · [Contact](${origin}/en/contact/) · [Copyright/DMCA](${origin}/en/dmca/) · [Privacy Proof](${origin}/en/privacy-proof/)`,
    ``,
    `## Sitemap`,
    `- ${origin}/sitemap.xml (${urls.length} prerendered priority pages: home, hubs, categories, trust and guide pages plus the priority tools above, in each of the 30 languages; the batch image processor is English + Urdu only. The remaining catalogue tools work on-site and stay out of the sitemap until their content is deep enough for search.)`,
    ``,
  ].join('\n');

  // DEC-138: noindex header for gated categories. A category is gated
  // only when NONE of its tools is a priority (prerendered) tool, so a
  // header rule can never noindex a real search page; mixed categories
  // rely on the sitemap gate alone. Rules are generated from the catalog
  // so a future priority addition un-gates its category automatically.
  // Cloudflare Pages allows 100 header rules; public/_headers has 6.
  const prioritySlugSet = new Set(PRIORITY_ENGINE_SLUGS);
  const categoryHasPriority = new Map<string, boolean>();
  for (const t of engine) {
    categoryHasPriority.set(
      t.categorySlug,
      (categoryHasPriority.get(t.categorySlug) ?? false) || prioritySlugSet.has(t.slug),
    );
  }
  const gatedCategories = [...categoryHasPriority.entries()]
    .filter(([, hasPriority]) => !hasPriority)
    .map(([cat]) => cat)
    .sort();
  const gatedTools = engine.filter(
    (t) => gatedCategories.includes(t.categorySlug),
  ).length;

  const dist = path.join(root, 'dist');
  fs.mkdirSync(dist, { recursive: true });
  const headersPath = path.join(dist, '_headers');
  const baseHeaders = fs.existsSync(headersPath)
    ? fs.readFileSync(headersPath, 'utf8')
    : '';
  const gateHeaders =
    `\n# DEC-138 quality gate: thin converter/shell categories stay usable\n` +
    `# on-site but out of search (generated; do not edit by hand).\n` +
    gatedCategories
      .map((cat) => `/:lang/${cat}/*\n  X-Robots-Tag: noindex, follow\n`)
      .join('\n');
  fs.writeFileSync(headersPath, baseHeaders.replace(/\n*$/, '\n') + gateHeaders);
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapIndex);
  for (const child of childSitemaps) {
    fs.writeFileSync(path.join(dist, child.name), child.xml);
  }
  fs.writeFileSync(path.join(dist, 'robots.txt'), robots);
  fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
  // DEC-197 (retention): RSS changelog of real shipped improvements.
  // Entries are added by hand when a batch ships; no invented dates.
  const changelog: Array<[string, string, string]> = [
    ['2026-12-30', 'Category pages now list every tool', 'Each category page server-renders its complete A-Z tool list, so the claimed count equals the listed count. Urdu titles for top Pakistan tools (bijli, zakat, salary tax, marla) now use the words people search.'],
    ['2026-12-30', 'Calculator worked examples', 'Bijli, zakat and salary-tax calculators now show worked examples with real numbers, in English and Urdu.'],
    ['2026-12-28', 'All 30 languages complete', 'Home, categories, trust pages, guides and 194 priority tools are translated and index-open in all 30 languages, Urdu first with full RTL.'],
  ];
  const feedItems = changelog.map(([date, title, body]) =>
    `    <item>\n      <title>${esc(title)}</title>\n      <link>${esc(origin)}/en/</link>\n      <guid isPermaLink="false">toolkorahub-${date}-${esc(title.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}</guid>\n      <pubDate>${new Date(`${date}T12:00:00Z`).toUTCString()}</pubDate>\n      <description>${esc(body)}</description>\n    </item>`,
  ).join('\n');
  fs.writeFileSync(path.join(dist, 'feed.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n    <title>ToolKoraHub updates</title>\n    <link>${esc(origin)}/en/</link>\n    <description>New tools and improvements on ToolKoraHub, free browser tools by Zainab Fatima.</description>\n    <language>en</language>\n${feedItems}\n  </channel></rss>\n`);
  // DEC-140 (F-31): metadata-only catalog for homepage/search. The app
  // fetches this JSON instead of bundling every tool's compute code
  // into the initial JS; full definitions lazy-load on tool routes.
  const catalog = engine.map((t) => ({
    slug: t.slug,
    categorySlug: t.categorySlug,
    title: { en: t.metadata.title.en, ur: t.metadata.title.ur },
    summary: { en: t.metadata.summary.en, ur: t.metadata.summary.ur },
    category: { en: t.metadata.categoryName.en, ur: t.metadata.categoryName.ur },
    formats: t.metadata.formats,
    // Keywords only for priority tools; the rest search by title/summary.
    keywords: PRIORITY_ENGINE_SLUGS.includes(t.slug) ? t.metadata.keywords : [],
  }));
  fs.writeFileSync(path.join(dist, 'catalog.json'), JSON.stringify(catalog));
  console.log(`[seo] catalog.json written (${catalog.length} tools, metadata only)`);
  const categoryMap = new Map<string, { slug: string; nameEn: string; nameUr: string; count: number }>();
  for (const t of engine) {
    const entry = categoryMap.get(t.categorySlug) ?? {
      slug: t.categorySlug,
      nameEn: t.metadata.categoryName.en,
      nameUr: t.metadata.categoryName.ur,
      count: 0,
    };
    entry.count += 1;
    categoryMap.set(t.categorySlug, entry);
  }
  fs.writeFileSync(path.join(dist, 'categories.json'), JSON.stringify([...categoryMap.values()]));
  console.log(`[seo] llms.txt written (${coreToolList.length} core + ${priorityTools.length} priority tools + ${guidePages.length} guides, EN+UR)`);
  console.log(
    `[seo] sitemap index + ${childCount} child sitemaps (${URLS_PER_SITEMAP} urls each max)`,
  );
  console.log(
    `[seo] origin=${origin} engine=${engine.length} core=${CORE_VIEWS.length} catalogPaths=${uniqueAll.length} sitemapPaths=${extraPaths.length} urls=${urls.length} (EN+UR tier x ${extraPaths.length} prerendered paths + ES/HI/BN/AR/FR/PT/ID/RU/DE/JA/VI/TR/KO/ZH/TH/FA/TL/SW/PA/PS/SD/MS/IT/NL/PL/UK/TA/TE priority tools and home/hubs/categories/trust; DEC-138 gate: ${gatedPaths.length} shell paths out of sitemap, ${gatedCategories.length} categories / ${gatedTools} tools noindex-header)`,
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
