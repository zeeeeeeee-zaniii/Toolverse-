// DEC-113: build-time sitemap.xml + robots.txt for Cloudflare Pages launch.
// Origin lives in ONE place: site.config.json (SITE_ORIGIN env overrides it,
// e.g. when the paid domain arrives). Only live locales (EN+UR) are listed;
// 28 draft locales and /admin stay out (noindex in-app + robots disallow).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { discoverServerEngineTools } from '../src/server/toolDiscovery.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8')) as {
  origin: string;
  liveLocales: string[];
};
const origin = (process.env.SITE_ORIGIN || config.origin).replace(/\/+$/, '');
const locales = config.liveLocales;

// 17 core workspaces (kept in sync with ALL_VIEWS in src/App.tsx).
const CORE_VIEWS = [
  'word-counter', 'case-converter', 'text-cleaner', 'text-diff-checker',
  'image-compressor', 'image-resizer', 'image-format-converter', 'pdf-merger',
  'pdf-splitter', 'pdf-to-image', 'image-to-pdf', 'json-formatter',
  'base64-encoder', 'uuid-generator', 'calculator', 'date-calculator',
  'unit-converter',
];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function main(): Promise<void> {
  const engine = await discoverServerEngineTools();
  const paths: string[] = ['']; // home
  for (const v of CORE_VIEWS) paths.push(v);
  for (const t of engine) paths.push(`${t.categorySlug}/${t.slug}`);
  const unique = [...new Set(paths)];

  const urls: string[] = [];
  for (const p of unique) {
    for (const loc of locales) {
      const locPath = p ? `/${loc}/${p}/` : `/${loc}/`;
      const alternates = locales
        .map(
          (a) =>
            `    <xhtml:link rel="alternate" hreflang="${a}" href="${esc(origin)}${p ? `/${a}/${p}/` : `/${a}/`}"/>`,
        )
        .join('\n');
      urls.push(
        `  <url>\n    <loc>${esc(origin)}${locPath}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(origin)}/en/${p ? `${p}/` : ''}"/>${p ? '' : '\n    <priority>1.0</priority>'}\n  </url>`,
      );
    }
  }

  const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    urls.join('\n') +
    `\n</urlset>\n`;

  const robots =
    `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin.html\n` +
    ['hi', 'ar', 'bn', 'es', 'fr', 'pt', 'id', 'ru', 'de', 'ja', 'vi', 'tr', 'ko', 'zh', 'th', 'fa', 'tl', 'sw', 'pa', 'ps', 'sd', 'ms', 'it', 'nl', 'pl', 'uk', 'ta', 'te']
      .map((l) => `Disallow: /${l}/\n`)
      .join('') +
    `\nSitemap: ${origin}/sitemap.xml\n`;

  const dist = path.join(root, 'dist');
  fs.mkdirSync(dist, { recursive: true });
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(dist, 'robots.txt'), robots);
  console.log(
    `[seo] origin=${origin} engine=${engine.length} core=${CORE_VIEWS.length} paths=${unique.length} urls=${urls.length} (paths x ${locales.length} locales)`,
  );
}

main().catch((err) => {
  console.error('[seo] failed', err);
  process.exit(1);
});
