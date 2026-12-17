// DEC-130: build-time prerender for priority tool pages (+ locale homes).
//
// Problem: every tool URL served the same generic homepage shell; the
// tool's own title/description/canonical were only set by JavaScript
// after load (src/App.tsx). Google can render JS, but for 11k+ pages
// that is slow and weak — every page first looks identical.
//
// Fix: after `vite build`, write a static HTML file per priority tool
// per live locale (dist/<lang>/<path>/index.html) based on the built
// dist/index.html template, with that tool's own title, description,
// canonical, reciprocal hreflang (all 30 locales + x-default), OG/
// Twitter tags, JSON-LD, correct <html lang/dir>, and a small visible
// text block (what the tool does + how to use it) inside #root that
// React replaces on load. UI, tool logic, routes and data are
// untouched; the GA4 tag and Search Console verification meta in the
// template are preserved verbatim in every prerendered page.
//
// Scope: priority tools only (high search demand, low competition,
// Pakistan/Urdu gap first). Prerendering the full catalog x 30 locales
// would bloat the deploy; batches can grow from this list.
import fs from 'node:fs';
import path from 'node:path';
import type { EngineToolDefinition } from '../src/engine/types.ts';
import {
  BENCH_TOOLS,
  SUPPORTED_LANGS,
  UI_COPY,
  isRtlLang,
  loc,
  tr,
  type Lang,
  type LocalizedText,
} from '../src/data/benchData.ts';

// Priority core workspaces (route = /<lang>/<slug>/).
const PRIORITY_CORE_SLUGS = [
  'word-counter',
  'image-compressor',
  'pdf-merger',
  'pdf-splitter',
  'pdf-to-image',
  'image-to-pdf',
  'json-formatter',
];

// Priority engine tools (route = /<lang>/<categorySlug>/<slug>/).
// Urdu descriptions are hand-written here because engine metadata only
// carries a generic Urdu privacy line; English/other locales come from
// the tool metadata (machine translation for the other 28, as in-app).
const PRIORITY_ENGINE_TOOLS: Array<{ slug: string; urDescription: string }> = [
  { slug: 'compress-image-to-50kb', urDescription: 'کسی بھی تصویر کو 50KB سے کم سائز میں کریں — آن لائن فارم اور درخواستوں کے لیے، مفت اور بغیر اپلوڈ کے۔' },
  { slug: 'compress-image-to-100kb', urDescription: 'کسی بھی تصویر کو 100KB سے کم سائز میں کریں — آن لائن فارم اور درخواستوں کے لیے، مفت اور بغیر اپلوڈ کے۔' },
  { slug: 'compress-image-to-20kb', urDescription: 'کسی بھی تصویر کو 20KB سے کم سائز میں کریں — آن لائن فارم اور درخواستوں کے لیے، مفت اور بغیر اپلوڈ کے۔' },
  { slug: 'compress-image-to-200kb', urDescription: 'کسی بھی تصویر کو 200KB سے کم سائز میں کریں — آن لائن فارم اور درخواستوں کے لیے، مفت اور بغیر اپلوڈ کے۔' },
  { slug: 'image-resize-to-kb', urDescription: 'تصویر کا سائز اپنی مرضی کے KB تک کم کریں — فارم، درخواست اور ویب سائٹ کے لیے، مفت اور بغیر اپلوڈ کے۔' },
  { slug: 'photo-resizer-for-online-forms', urDescription: 'NADRA، FPSC، PPSC اور NTS فارم کے لیے پاسپورٹ سائز تصویر کا سائز اور KB درست کریں — مفت، بغیر اپلوڈ کے۔' },
  { slug: 'signature-resizer-for-online-forms', urDescription: 'آن لائن فارم کے لیے دستخط کی تصویر کا سائز اور KB درست کریں — مفت، بغیر اپلوڈ کے۔' },
  { slug: 'passport-photo-maker', urDescription: 'کسی بھی تصویر سے پاسپورٹ سائز فوٹو بنائیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'pakistan-passport-photo-maker', urDescription: 'پاکستانی پاسپورٹ اور شناختی کارڈ کے سائز کی تصویر بنائیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'background-remover', urDescription: 'تصویر کا سادہ پس منظر ختم کر کے شفاف PNG ڈاؤن لوڈ کریں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'heic-to-jpg-converter', urDescription: 'آئی فون کی HEIC تصویر کو JPG میں بدلیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'ocr-image-to-text', urDescription: 'تصویر یا اسکرین شاٹ سے متن نکالیں (OCR) — اردو اور انگریزی، مفت، بغیر اپلوڈ کے۔' },
  { slug: 'roman-urdu-to-urdu-converter', urDescription: 'رومن اردو متن کو اردو رسم الخط میں بدلیں — مفت، براؤزر میں، بغیر لاگ ان کے۔' },
  { slug: 'whatsapp-link-generator', urDescription: 'اپنے نمبر کا واٹس ایپ چیٹ لنک بنائیں — گاہک ایک کلک میں پیغام بھیج سکیں، مفت۔' },
  { slug: 'font-generator', urDescription: 'اپنے نام اور متن کے لیے خوبصورت اسٹائلش فونٹ بنائیں اور کاپی کریں — مفت۔' },
  { slug: 'grammar-checker', urDescription: 'انگریزی گرامر کی غلطیاں چیک کریں اور درست جملہ حاصل کریں — مفت، براؤزر میں۔' },
  { slug: 'paraphrasing-tool', urDescription: 'جملے کو دوسرے الفاظ میں لکھیں (پیرافریز) — مفت، براؤزر میں، بغیر لاگ ان کے۔' },
  { slug: 'pdf-compressor', urDescription: 'PDF فائل کا سائز کم کریں تاکہ آسانی سے بھیجی جا سکے — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'compress-pdf-to-exact-size', urDescription: 'PDF کو بالکل مطلوبہ سائز (KB/MB) تک کمپریس کریں — فارم اور درخواستوں کے لیے، مفت۔' },
  { slug: 'pdf-to-word-converter', urDescription: 'PDF کا متن Word (.docx) فائل میں بدلیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'qr-code-generator', urDescription: 'لنک، متن، واٹس ایپ یا وائی فائی کے لیے QR کوڈ بنائیں اور ڈاؤن لوڈ کریں — مفت۔' },
  { slug: 'password-generator', urDescription: 'مضبوط اور محفوظ پاس ورڈ بنائیں — مفت، براؤزر میں، کچھ بھی محفوظ نہیں ہوتا۔' },
  { slug: 'mp4-to-mp3-converter', urDescription: 'MP4 ویڈیو سے MP3 آڈیو نکالیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'video-compressor', urDescription: 'ویڈیو کا سائز کم کریں تاکہ واٹس ایپ پر آسانی سے بھیجی جا سکے — مفت، براؤزر میں۔' },
  { slug: 'speech-to-text', urDescription: 'بولیں اور آواز کو متن میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'screen-recorder', urDescription: 'اپنی اسکرین ریکارڈ کریں اور ویڈیو ڈاؤن لوڈ کریں — مفت، براؤزر میں، بغیر انسٹال کے۔' },
  { slug: 'youtube-thumbnail-downloader', urDescription: 'کسی بھی یوٹیوب ویڈیو کا تھمب نیل بڑے سائز میں ڈاؤن لوڈ کریں — مفت۔' },
  { slug: 'zakat-calculator-pakistan', urDescription: 'نقدی، سونے اور چاندی پر نصاب کے مطابق 2.5 فیصد زکوٰۃ کا حساب لگائیں — مفت۔' },
  { slug: 'pakistan-salary-tax-calculator', urDescription: 'پاکستان میں تنخواہ پر انکم ٹیکس کا حساب لگائیں — مفت، آسان اور فوری۔' },
  { slug: 'bijli-bill-calculator-pakistan', urDescription: 'پاکستان میں بجلی کے یونٹس کے حساب سے بل کا اندازہ لگائیں — مفت۔' },
  { slug: 'marla-kanal-acre-converter', urDescription: 'مرلہ، کنال اور ایکڑ کو ایک دوسرے میں بدلیں — زمین کی پیمائش کے لیے مفت ٹول۔' },
  { slug: 'mdcat-aggregate-calculator', urDescription: 'MDCAT کا ایگریگیٹ فیصد حساب لگائیں — میٹرک، انٹر اور ٹیسٹ کے نمبروں سے، مفت۔' },
  { slug: 'cnic-formatter', urDescription: 'CNIC نمبر کو درست فارمیٹ (XXXXX-XXXXXXX-X) میں لکھیں — مفت۔' },
  { slug: 'hijri-calendar-converter', urDescription: 'ہجری اور عیسوی تاریخ کو ایک دوسرے میں بدلیں — مفت اسلامی کیلنڈر ٹول۔' },
  { slug: 'prayer-times-any-city', urDescription: 'کسی بھی شہر کے نماز کے اوقات دیکھیں — مفت، براؤزر میں۔' },
];

export const PRIORITY_ENGINE_SLUGS = PRIORITY_ENGINE_TOOLS.map((t) => t.slug);

interface PrerenderPage {
  /** Route path without locale, e.g. 'word-counter' or 'image-utilities/background-remover'; '' = home. */
  routePath: string;
  title: LocalizedText;
  summary: LocalizedText;
  seoTitle?: LocalizedText;
  seoDescription?: LocalizedText;
  category?: LocalizedText;
  urDescriptionOverride?: string;
  isHome?: boolean;
}

const escAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escText = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Engine Urdu titles carry a category suffix like "(Image)"; drop it in SEO copy. */
const cleanTitle = (s: string) => s.replace(/\s*\((?:Tool|Image|File|PDF|Text|Video|Audio)\)\s*/g, ' ').trim();

function pageTitle(page: PrerenderPage, lang: Lang): string {
  if (page.isHome) return `${UI_COPY[lang].brand} — ${UI_COPY[lang].heroHeadline}`;
  const seo = page.seoTitle ? loc(page.seoTitle, lang) : '';
  return cleanTitle(seo || `${loc(page.title, lang)} — ${UI_COPY[lang].brand}`);
}

function pageDescription(page: PrerenderPage, lang: Lang): string {
  if (page.isHome) return UI_COPY[lang].heroSubhead;
  if (lang === 'ur' && page.urDescriptionOverride) return page.urDescriptionOverride;
  const seo = page.seoDescription ? loc(page.seoDescription, lang) : '';
  return seo || loc(page.summary, lang);
}

function howToLine(lang: Lang): string {
  return tr(
    lang,
    'How to use: open the tool, add your file or text, and download the result. Everything runs in your browser — free, no login, 0 bytes uploaded.',
    'طریقہ: ٹول کھولیں، اپنی فائل یا متن شامل کریں اور نتیجہ ڈاؤن لوڈ کریں۔ سب کچھ آپ کے براؤزر میں چلتا ہے — مفت، بغیر لاگ ان، 0 بائٹس اپلوڈ۔',
  );
}

function ownerLine(lang: Lang): string {
  return tr(
    lang,
    'Browser utilities built by Zainab Fatima.',
    'یہ براؤزر ٹولز Zainab Fatima نے بنائے ہیں۔',
  );
}

function renderPage(
  template: string,
  origin: string,
  page: PrerenderPage,
  lang: Lang,
  related: PrerenderPage[],
): string {
  const title = pageTitle(page, lang);
  const description = pageDescription(page, lang);
  const heading = page.isHome
    ? UI_COPY[lang].heroHeadline
    : cleanTitle(loc(page.title, lang));
  const urlFor = (l: Lang) =>
    page.routePath ? `${origin}/${l}/${page.routePath}/` : `${origin}/${l}/`;
  const canonical = urlFor(lang);

  const hreflang = SUPPORTED_LANGS.map(
    (l) => `    <link rel="alternate" hreflang="${l}" href="${escAttr(urlFor(l))}" />`,
  ).join('\n');

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': page.isHome ? 'WebSite' : 'WebApplication',
    name: heading,
    url: canonical,
    description,
    inLanguage: lang,
    ...(page.isHome
      ? {}
      : {
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }),
    author: { '@type': 'Person', name: 'Zainab Fatima' },
  });

  const relatedLinks = related
    .filter((r) => r.routePath !== page.routePath)
    .slice(0, 6)
    .map(
      (r) =>
        `<li><a href="/${lang}/${r.routePath}/">${escText(cleanTitle(loc(r.title, lang)))}</a></li>`,
    )
    .join('');

  const staticBody =
    `<main style="max-width:820px;margin:48px auto;padding:32px;font-family:system-ui,sans-serif;color:#14301f;background:#f7f3e8;border:1px solid #cfe0d2;border-radius:16px">` +
    `<p style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;margin:0 0 8px">` +
    `<a href="/${lang}/" style="color:#1f5138;text-decoration:none">ToolKoraHub</a>` +
    (page.category ? ` · ${escText(loc(page.category, lang))}` : '') +
    `</p>` +
    `<h1 style="font-size:32px;margin:0 0 12px">${escText(heading)}</h1>` +
    `<p style="line-height:1.65;margin:0 0 12px">${escText(description)}</p>` +
    (page.isHome ? '' : `<p style="line-height:1.65;margin:0 0 12px">${escText(howToLine(lang))}</p>`) +
    `<p style="font-size:14px;margin:0 0 12px">${escText(ownerLine(lang))}</p>` +
    (relatedLinks ? `<ul style="line-height:1.9;margin:0;padding-inline-start:20px">${relatedLinks}</ul>` : '') +
    `</main>`;

  let html = template;
  html = html.replace(
    /<html lang="[^"]*" dir="[^"]*"/,
    `<html lang="${lang}" dir="${isRtlLang(lang) ? 'rtl' : 'ltr'}"`,
  );
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escText(title)}</title>`);
  html = html.replace(
    /(<meta\s+name="description"\s+content=")[^"]*(")/,
    `$1${escAttr(description)}$2`,
  );
  html = html.replace(
    /(<meta property="og:title" content=")[^"]*(")/,
    `$1${escAttr(title)}$2`,
  );
  html = html.replace(
    /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
    `$1${escAttr(description)}$2`,
  );
  html = html.replace(
    /(<meta property="og:url" content=")[^"]*(")/,
    `$1${escAttr(canonical)}$2`,
  );
  html = html.replace(
    '</head>',
    `    <meta name="robots" content="index, follow" />\n` +
      `    <link rel="canonical" href="${escAttr(canonical)}" />\n` +
      `${hreflang}\n` +
      `    <link rel="alternate" hreflang="x-default" href="${escAttr(urlFor('en'))}" />\n` +
      `    <meta name="twitter:title" content="${escAttr(title)}" />\n` +
      `    <meta name="twitter:description" content="${escAttr(description)}" />\n` +
      `    <script type="application/ld+json">${jsonLd}</script>\n` +
      `  </head>`,
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${staticBody}</div>`);
  return html;
}

export function prerenderPriorityPages(
  dist: string,
  origin: string,
  engine: EngineToolDefinition[],
): { pages: number; tools: number; missing: string[] } {
  const templatePath = path.join(dist, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  if (!template.includes('<div id="root"></div>') || !template.includes('</title>')) {
    throw new Error('[prerender] dist/index.html template shape unexpected; refusing to guess');
  }

  const missing: string[] = [];
  const pages: PrerenderPage[] = [
    {
      routePath: '',
      isHome: true,
      title: { en: 'ToolKoraHub', ur: 'ToolKoraHub' },
      summary: { en: '', ur: '' },
    },
  ];

  for (const slug of PRIORITY_CORE_SLUGS) {
    const core = BENCH_TOOLS.find((t) => t.slug === slug && t.status === 'live');
    if (!core) {
      missing.push(`core:${slug}`);
      continue;
    }
    pages.push({
      routePath: slug,
      title: core.title,
      summary: core.summary,
      seoTitle: core.seoTitle,
      seoDescription: core.seoDescription,
      category: core.category,
    });
  }

  for (const { slug, urDescription } of PRIORITY_ENGINE_TOOLS) {
    const tool = engine.find((t) => t.slug === slug);
    if (!tool) {
      missing.push(`engine:${slug}`);
      continue;
    }
    pages.push({
      routePath: `${tool.categorySlug}/${tool.slug}`,
      title: tool.metadata.title,
      summary: tool.metadata.summary,
      seoTitle: tool.metadata.seoTitle,
      seoDescription: tool.metadata.seoDescription,
      category: tool.metadata.categoryName,
      urDescriptionOverride: urDescription,
    });
  }

  const toolPages = pages.filter((p) => !p.isHome);
  let written = 0;
  for (const page of pages) {
    for (const lang of SUPPORTED_LANGS) {
      const html = renderPage(template, origin, page, lang, toolPages);
      const outDir = page.routePath
        ? path.join(dist, lang, ...page.routePath.split('/'))
        : path.join(dist, lang);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), html);
      written += 1;
    }
  }

  console.log(
    `[prerender] tools=${toolPages.length} locales=${SUPPORTED_LANGS.length} pages=${written} missing=${missing.length ? missing.join(',') : 'none'}`,
  );
  return { pages: written, tools: toolPages.length, missing };
}
