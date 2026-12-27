// DEC-130/DEC-131: build-time prerender for priority tool pages (+ locale homes).
//
// Problem: every tool URL served the same generic homepage shell; the
// tool's own title/description/canonical were only set by JavaScript
// after load (src/App.tsx). Google can render JS, but for 11k+ pages
// that is slow and weak — every page first looks identical.
//
// Fix: after `vite build`, write a static HTML file per priority tool
// per live locale (dist/<lang>/<path>/index.html) based on the built
// dist/index.html template, with that tool's own title, description,
// canonical, reciprocal hreflang (indexed EN + ur-PK + x-default), OG/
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
import {
  FORM_PHOTO_HUB_KEYWORDS,
  FORM_PHOTO_HUB_SECTIONS,
  FORM_PHOTO_HUB_SEO_DESCRIPTION,
  FORM_PHOTO_HUB_SEO_TITLE,
  FORM_PHOTO_HUB_SUMMARY,
  FORM_PHOTO_HUB_TITLE,
  FORM_PHOTO_HUB_VIEW,
} from '../src/data/formPhotoHub.ts';
import {
  INVOICE_HUB_KEYWORDS,
  INVOICE_HUB_SECTIONS,
  INVOICE_HUB_SEO_DESCRIPTION,
  INVOICE_HUB_SEO_TITLE,
  INVOICE_HUB_SUMMARY,
  INVOICE_HUB_TITLE,
  INVOICE_HUB_VIEW,
} from '../src/data/invoiceHub.ts';
import { TRUST_PAGES } from '../src/data/trustPages.ts';
import { toolOgPng } from './ogImage.ts';
import {
  CALCULATOR_METHOD,
  CATEGORY_GUIDANCE,
  TOOL_CONTENT,
  type ToolContentSection,
} from '../src/data/toolContent.ts';
import {
  CALCULATOR_METHOD_ES,
  CATEGORY_GUIDANCE_ES,
  TOOL_CONTENT_ES,
} from '../src/data/toolContentEs.ts';
import { ES_INDEXED_TOOL_SLUGS } from '../src/data/esIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_HI,
  CATEGORY_GUIDANCE_HI,
  TOOL_CONTENT_HI,
} from '../src/data/toolContentHi.ts';
import { HI_INDEXED_TOOL_SLUGS } from '../src/data/hiIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_BN,
  CATEGORY_GUIDANCE_BN,
  TOOL_CONTENT_BN,
} from '../src/data/toolContentBn.ts';
import { BN_INDEXED_TOOL_SLUGS } from '../src/data/bnIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_AR,
  CATEGORY_GUIDANCE_AR,
  TOOL_CONTENT_AR,
} from '../src/data/toolContentAr.ts';
import { AR_INDEXED_TOOL_SLUGS } from '../src/data/arIndexedSlugs.ts';

// Spanish indexing tier guard: the runtime slug list must exactly
// match the translated inner-content keys, or /es/ robots/hreflang
// would promise pages whose content is not translated (or hide ones
// that are). Fail the build instead of drifting.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_ES),
    ...Object.keys(CALCULATOR_METHOD_ES),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !ES_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...ES_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] ES indexed slug drift: ${drift.join(', ')}`);
  }
}
// Hindi indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_HI),
    ...Object.keys(CALCULATOR_METHOD_HI),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !HI_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...HI_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] HI indexed slug drift: ${drift.join(', ')}`);
  }
}

// Bengali indexing tier guard: same drift check as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_BN),
    ...Object.keys(CALCULATOR_METHOD_BN),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !BN_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...BN_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] BN indexed slug drift: ${drift.join(', ')}`);
  }
}


// Arabic indexing tier guard: same drift check as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_AR),
    ...Object.keys(CALCULATOR_METHOD_AR),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !AR_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...AR_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] AR indexed slug drift: ${drift.join(', ')}`);
  }
}
import { registerReviewed } from '../src/i18n/machineTranslate.ts';
import REVIEWED_HI from '../src/i18n/reviewed/hi.ts';
import REVIEWED_AR from '../src/i18n/reviewed/ar.ts';
import REVIEWED_BN from '../src/i18n/reviewed/bn.ts';
import REVIEWED_ES from '../src/i18n/reviewed/es.ts';
import REVIEWED_FR from '../src/i18n/reviewed/fr.ts';
import REVIEWED_PT from '../src/i18n/reviewed/pt.ts';
import REVIEWED_ID from '../src/i18n/reviewed/id.ts';
import REVIEWED_RU from '../src/i18n/reviewed/ru.ts';
import REVIEWED_DE from '../src/i18n/reviewed/de.ts';
import REVIEWED_JA from '../src/i18n/reviewed/ja.ts';
import REVIEWED_VI from '../src/i18n/reviewed/vi.ts';
import REVIEWED_TR from '../src/i18n/reviewed/tr.ts';
import REVIEWED_KO from '../src/i18n/reviewed/ko.ts';
import REVIEWED_ZH from '../src/i18n/reviewed/zh.ts';
import REVIEWED_TH from '../src/i18n/reviewed/th.ts';
import REVIEWED_FA from '../src/i18n/reviewed/fa.ts';
import REVIEWED_TL from '../src/i18n/reviewed/tl.ts';
import REVIEWED_SW from '../src/i18n/reviewed/sw.ts';
import REVIEWED_PA from '../src/i18n/reviewed/pa.ts';
import REVIEWED_PS from '../src/i18n/reviewed/ps.ts';
import REVIEWED_SD from '../src/i18n/reviewed/sd.ts';
import REVIEWED_MS from '../src/i18n/reviewed/ms.ts';
import REVIEWED_IT from '../src/i18n/reviewed/it.ts';
import REVIEWED_NL from '../src/i18n/reviewed/nl.ts';
import REVIEWED_PL from '../src/i18n/reviewed/pl.ts';
import REVIEWED_UK from '../src/i18n/reviewed/uk.ts';
import REVIEWED_TA from '../src/i18n/reviewed/ta.ts';
import REVIEWED_TE from '../src/i18n/reviewed/te.ts';

// DEC-148: reviewed priority titles+summaries+core, all 28 languages.
registerReviewed('hi', REVIEWED_HI);
registerReviewed('ar', REVIEWED_AR);
registerReviewed('bn', REVIEWED_BN);
registerReviewed('es', REVIEWED_ES);
registerReviewed('fr', REVIEWED_FR);
registerReviewed('pt', REVIEWED_PT);
registerReviewed('id', REVIEWED_ID);
registerReviewed('ru', REVIEWED_RU);
registerReviewed('de', REVIEWED_DE);
registerReviewed('ja', REVIEWED_JA);
registerReviewed('vi', REVIEWED_VI);
registerReviewed('tr', REVIEWED_TR);
registerReviewed('ko', REVIEWED_KO);
registerReviewed('zh', REVIEWED_ZH);
registerReviewed('th', REVIEWED_TH);
registerReviewed('fa', REVIEWED_FA);
registerReviewed('tl', REVIEWED_TL);
registerReviewed('sw', REVIEWED_SW);
registerReviewed('pa', REVIEWED_PA);
registerReviewed('ps', REVIEWED_PS);
registerReviewed('sd', REVIEWED_SD);
registerReviewed('ms', REVIEWED_MS);
registerReviewed('it', REVIEWED_IT);
registerReviewed('nl', REVIEWED_NL);
registerReviewed('pl', REVIEWED_PL);
registerReviewed('uk', REVIEWED_UK);
registerReviewed('ta', REVIEWED_TA);
registerReviewed('te', REVIEWED_TE);

// Priority core workspaces (route = /<lang>/<slug>/).
const PRIORITY_CORE_SLUGS = [
  'word-counter',
  'image-compressor',
  'pdf-merger',
  'pdf-splitter',
  'pdf-to-image',
  'image-to-pdf',
  'json-formatter',
  // DEC-131 batch 2: remaining core workspaces (all 17 core now prerendered).
  'case-converter',
  'text-cleaner',
  'text-diff-checker',
  'image-resizer',
  'image-format-converter',
  // DEC-149 (F-96): batch image processor core workspace.
  'batch-image-processor',
  'base64-encoder',
  'uuid-generator',
  'calculator',
  'date-calculator',
  'unit-converter',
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
  // DEC-131 batch 2: next high-demand tools (PDF/image/file/video/text/Pakistan).
  { slug: 'pdf-rotator', urDescription: 'PDF صفحات کو 90، 180 یا 270 ڈگری گھمائیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'pdf-watermark-adder', urDescription: 'PDF پر واٹر مارک متن شامل کریں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'pdf-unlocker', urDescription: 'اپنی PDF کی پابندیاں ختم کریں تاکہ پرنٹ اور کاپی ہو سکے — مفت، براؤزر میں۔' },
  { slug: 'pdf-page-deleter', urDescription: 'PDF سے غیر ضروری صفحات حذف کریں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'pdf-page-extractor', urDescription: 'PDF سے منتخب صفحات الگ فائل میں نکالیں — مفت، براؤزر میں۔' },
  { slug: 'pdf-page-reorderer', urDescription: 'PDF صفحات کی ترتیب بدلیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'pdf-signature-adder', urDescription: 'PDF دستاویز پر دستخط شامل کریں — مفت، براؤزر میں۔' },
  { slug: 'pdf-password-protect', urDescription: 'PDF پر اصل AES-256 پاس ورڈ لگائیں — فائل بغیر پاس ورڈ نہیں کھلے گی، مفت اور بغیر اپلوڈ کے۔' },
  { slug: 'pdf-digital-signature', urDescription: 'PDF پر اصل کرپٹوگرافک ڈیجیٹل دستخط لگائیں — تبدیلی پر دستخط ٹوٹ جاتا ہے، مفت اور براؤزر میں۔' },
  { slug: 'pdf-form-filler', urDescription: 'PDF فارم کے خانے بھریں اور ڈاؤن لوڈ کریں — مفت، براؤزر میں۔' },
  { slug: 'pdf-editor', urDescription: 'PDF پر متن اور نوٹ شامل کر کے ایڈٹ کریں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'pdf-to-excel-converter', urDescription: 'PDF کا متن Excel فائل میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'pdf-to-powerpoint-converter', urDescription: 'PDF کو PowerPoint سلائیڈز میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'compress-pdf-to-100kb', urDescription: 'PDF کو 100KB سے کم سائز میں کمپریس کریں — آن لائن فارم کے لیے مفت۔' },
  { slug: 'compress-pdf-to-200kb', urDescription: 'PDF کو 200KB سے کم سائز میں کمپریس کریں — آن لائن فارم کے لیے مفت۔' },
  { slug: 'compress-pdf-to-500kb', urDescription: 'PDF کو 500KB سے کم سائز میں کمپریس کریں — مفت، براؤزر میں۔' },
  { slug: 'compress-pdf-to-1mb', urDescription: 'PDF کو 1MB سے کم سائز میں کمپریس کریں — مفت، براؤزر میں۔' },
  { slug: 'pdf-cropper', urDescription: 'PDF صفحات کے کنارے کاٹ کر سائز درست کریں — مفت، براؤزر میں۔' },
  { slug: 'pdf-grayscale-converter', urDescription: 'PDF کو سیاہ و سفید (گرے اسکیل) میں بدلیں — سستے پرنٹ کے لیے مفت۔' },
  { slug: 'pdf-ocr-converter', urDescription: 'اسکین شدہ PDF سے متن نکالیں (OCR) — مفت، براؤزر میں۔' },
  { slug: 'pdf-compare-tool', urDescription: 'دو PDF فائلوں کا موازنہ کریں اور بدلے ہوئے صفحات دیکھیں — مفت۔' },
  { slug: 'pdf-page-number-adder', urDescription: 'PDF کے ہر صفحے پر صفحہ نمبر شامل کریں — مفت، براؤزر میں۔' },
  { slug: 'image-cropper', urDescription: 'تصویر کو مطلوبہ سائز میں کاٹیں (کراپ) — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'image-rotator', urDescription: 'تصویر کو گھمائیں اور سیدھا کریں — مفت، براؤزر میں۔' },
  { slug: 'image-flipper', urDescription: 'تصویر کو افقی یا عمودی الٹائیں (فلپ) — مفت، براؤزر میں۔' },
  { slug: 'watermark-adder', urDescription: 'تصویر پر واٹر مارک متن شامل کریں — مفت، براؤزر میں۔' },
  { slug: 'meme-maker', urDescription: 'تصویر پر متن لکھ کر میم بنائیں — مفت، براؤزر میں۔' },
  { slug: 'image-blur-tool', urDescription: 'تصویر یا اس کے حصے کو دھندلا (بلر) کریں — مفت، براؤزر میں۔' },
  { slug: 'image-grayscale-converter', urDescription: 'رنگین تصویر کو سیاہ و سفید میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'image-collage-maker', urDescription: 'کئی تصویروں کو جوڑ کر کولاج بنائیں — مفت، براؤزر میں۔' },
  { slug: 'image-metadata-remover', urDescription: 'تصویر سے مقام اور کیمرہ معلومات (EXIF) ختم کریں — مفت، پرائیویسی کے لیے۔' },
  { slug: 'image-colour-picker', urDescription: 'تصویر کے کسی بھی رنگ کا کوڈ معلوم کریں — مفت، براؤزر میں۔' },
  { slug: 'jpg-to-png-converter', urDescription: 'JPG تصویر کو PNG میں بدلیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'png-to-jpg-converter', urDescription: 'PNG تصویر کو JPG میں بدلیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'webp-to-jpg-converter', urDescription: 'WebP تصویر کو JPG میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'webp-converter', urDescription: 'تصویر کو WebP فارمیٹ میں بدلیں تاکہ سائز کم ہو — مفت، براؤزر میں۔' },
  { slug: 'svg-converter', urDescription: 'SVG کو PNG یا PNG کو SVG میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'image-upscaler', urDescription: 'چھوٹی تصویر کو 2x یا 4x بڑا کریں — مفت، براؤزر میں۔' },
  { slug: 'image-enhancer', urDescription: 'دھندلی تصویر کی روشنی، رنگ اور وضاحت بہتر کریں — مفت، ایک کلک میں۔' },
  { slug: 'qr-code-scanner', urDescription: 'تصویر سے QR کوڈ اسکین کر کے لنک یا متن پڑھیں — مفت، براؤزر میں۔' },
  { slug: 'id-photo-maker', urDescription: 'شناختی کارڈ اور فارم کے لیے ID سائز تصویر بنائیں — مفت، براؤزر میں۔' },
  { slug: 'image-background-changer', urDescription: 'تصویر کا پس منظر بدل کر نیا رنگ لگائیں — مفت، براؤزر میں۔' },
  { slug: 'word-to-pdf-converter', urDescription: 'Word (.docx) فائل کو PDF میں بدلیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'excel-to-pdf-converter', urDescription: 'Excel فائل کو PDF میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'powerpoint-to-pdf-converter', urDescription: 'PowerPoint سلائیڈز کو PDF میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'pdf-to-text-converter', urDescription: 'PDF سے سادہ متن نکالیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'text-to-pdf-converter', urDescription: 'متن کو PDF فائل میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'zip-creator', urDescription: 'کئی فائلوں کو ایک ZIP فائل میں بند کریں — مفت، براؤزر میں۔' },
  { slug: 'zip-extractor', urDescription: 'ZIP فائل کھول کر اندر کی فائلیں نکالیں — مفت، براؤزر میں۔' },
  { slug: 'resume-builder', urDescription: 'اپنی معلومات سے صاف ستھرا ریزیومے (CV) بنائیں — مفت، براؤزر میں۔' },
  { slug: 'cv-maker', urDescription: 'نوکری کے لیے CV بنائیں اور ڈاؤن لوڈ کریں — مفت، براؤزر میں۔' },
  { slug: 'barcode-generator', urDescription: 'کسی بھی نمبر یا متن کا بارکوڈ بنائیں — مفت، براؤزر میں۔' },
  { slug: 'certificate-generator', urDescription: 'نام اور کورس کے ساتھ سرٹیفکیٹ بنائیں — مفت، براؤزر میں۔' },
  { slug: 'wifi-qr-code-generator', urDescription: 'وائی فائی پاس ورڈ کا QR کوڈ بنائیں، مہمان اسکین کر کے جڑ جائیں — مفت۔' },
  { slug: 'vcard-qr-code-generator', urDescription: 'اپنے رابطے کا vCard QR کوڈ بنائیں — مفت، براؤزر میں۔' },
  { slug: 'whatsapp-qr-code-generator', urDescription: 'واٹس ایپ چیٹ کا QR کوڈ بنائیں — مفت، براؤزر میں۔' },
  { slug: 'mp3-cutter', urDescription: 'MP3 گانے کا مطلوبہ حصہ کاٹیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'ringtone-maker', urDescription: 'گانے سے موبائل رنگ ٹون بنائیں — مفت، براؤزر میں۔' },
  { slug: 'wav-to-mp3-converter', urDescription: 'WAV آڈیو کو MP3 میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'mp3-to-wav-converter', urDescription: 'MP3 آڈیو کو WAV میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'voice-changer', urDescription: 'اپنی آواز کا انداز بدلیں — مفت، براؤزر میں۔' },
  { slug: 'video-to-gif-converter', urDescription: 'چھوٹی ویڈیو کو متحرک GIF میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'video-trimmer', urDescription: 'ویڈیو کا مطلوبہ حصہ کاٹیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔' },
  { slug: 'video-frame-extractor', urDescription: 'ویڈیو سے تصویری فریم نکالیں — مفت، براؤزر میں۔' },
  { slug: 'audio-cutter', urDescription: 'آڈیو فائل کا مطلوبہ حصہ کاٹیں — مفت، براؤزر میں۔' },
  { slug: 'audio-joiner', urDescription: 'کئی آڈیو فائلوں کو جوڑ کر ایک بنائیں — مفت، براؤزر میں۔' },
  { slug: 'text-to-speech', urDescription: 'متن لکھیں اور براؤزر کی آواز میں سنیں — مفت، براؤزر میں۔' },
  { slug: 'font-changer', urDescription: 'متن کا فونٹ انداز بدلیں اور کاپی کریں — مفت۔' },
  { slug: 'stylish-name-generator', urDescription: 'اپنے نام کو اسٹائلش انداز میں لکھیں — مفت، کاپی کر کے استعمال کریں۔' },
  { slug: 'urdu-typing-pad', urDescription: 'آن لائن اردو کی بورڈ سے اردو لکھیں اور کاپی کریں — مفت۔' },
  { slug: 'text-summariser', urDescription: 'لمبے متن کا خلاصہ نکالیں — مفت، براؤزر میں۔' },
  { slug: 'bold-text-generator', urDescription: 'متن کو بولڈ اسٹائل میں بدلیں اور کاپی کریں — مفت۔' },
  { slug: 'cursive-text-generator', urDescription: 'متن کو خوبصورت کرسیو انداز میں بدلیں — مفت۔' },
  { slug: 'remove-duplicate-lines', urDescription: 'متن سے دہرائی گئی سطریں ختم کریں — مفت، براؤزر میں۔' },
  { slug: 'slug-generator', urDescription: 'عنوان سے ویب سائٹ کے لیے صاف URL slug بنائیں — مفت۔' },
  { slug: 'word-frequency-counter', urDescription: 'متن میں ہر لفظ کتنی بار آیا، گنتی دیکھیں — مفت۔' },
  { slug: 'lorem-ipsum-generator', urDescription: 'ڈیزائن اور ٹیسٹ کے لیے نمونہ متن بنائیں — مفت۔' },
  { slug: 'rupees-in-words-urdu', urDescription: 'رقم کو اردو الفاظ میں لکھیں، چیک اور فارم کے لیے — مفت۔' },
  { slug: 'lakh-crore-formatter', urDescription: 'بڑی رقم کو لاکھ اور کروڑ کے انداز میں لکھیں — مفت۔' },
  { slug: 'qibla-direction-calculator', urDescription: 'اپنے مقام سے قبلے کی سمت معلوم کریں — مفت۔' },
  { slug: 'hijri-to-gregorian-converter', urDescription: 'ہجری تاریخ کو عیسوی تاریخ میں بدلیں — مفت اسلامی کیلنڈر ٹول۔' },
  { slug: 'gregorian-to-hijri-converter', urDescription: 'عیسوی تاریخ کو ہجری تاریخ میں بدلیں — مفت اسلامی کیلنڈر ٹول۔' },
  { slug: 'pta-mobile-tax-calculator', urDescription: 'پاکستان میں موبائل فون پر PTA ٹیکس کا حساب لگائیں — مفت۔' },
  { slug: 'tola-masha-ratti-converter', urDescription: 'تولہ، ماشہ اور رتی کو گرام میں بدلیں، سونے کے وزن کے لیے — مفت۔' },
  { slug: 'gold-price-calculator', urDescription: 'سونے کے وزن اور فی تولہ قیمت سے کل قیمت معلوم کریں — مفت۔' },
  { slug: 'nust-aggregate-calculator', urDescription: 'NUST داخلے کا ایگریگیٹ فیصد حساب لگائیں — مفت۔' },
  { slug: 'uet-aggregate-calculator', urDescription: 'UET داخلے کا ایگریگیٹ فیصد حساب لگائیں — مفت۔' },
  { slug: 'income-tax-calculator', urDescription: 'آمدنی پر انکم ٹیکس کا حساب لگائیں — مفت، آسان اور فوری۔' },
  { slug: 'emi-calculator', urDescription: 'قرض کی ماہانہ قسط (EMI) کا حساب لگائیں — مفت۔' },
  { slug: 'loan-calculator', urDescription: 'قرض، سود اور ماہانہ قسط کا حساب لگائیں — مفت۔' },
  { slug: 'compound-interest-calculator', urDescription: 'مرکب سود کے ساتھ بچت کی بڑھوتری معلوم کریں — مفت۔' },
  { slug: 'discount-calculator', urDescription: 'رعایت کے بعد اصل قیمت معلوم کریں — مفت، خریداری کے لیے۔' },
  { slug: 'age-calculator', urDescription: 'تاریخ پیدائش سے درست عمر سال، مہینے اور دن میں معلوم کریں — مفت۔' },
  { slug: 'bmi-calculator', urDescription: 'قد اور وزن سے BMI معلوم کریں — مفت صحت کیلکولیٹر۔' },
  { slug: 'grade-calculator', urDescription: 'نمبروں سے فیصد اور گریڈ معلوم کریں — مفت، طلبہ کے لیے۔' },
  { slug: 'gpa-calculator', urDescription: 'مضامین کے نمبروں سے GPA حساب لگائیں — مفت، طلبہ کے لیے۔' },
  { slug: 'date-difference-calculator', urDescription: 'دو تاریخوں کے درمیان دنوں کا فرق معلوم کریں — مفت۔' },
  { slug: 'attendance-calculator', urDescription: 'حاضری کا فیصد معلوم کریں اور کتنی کلاسیں چھوڑ سکتے ہیں — مفت۔' },
  { slug: 'typing-speed-calculator', urDescription: 'اپنی ٹائپنگ رفتار الفاظ فی منٹ میں جانچیں — مفت۔' },
  { slug: 'electricity-bill-calculator', urDescription: 'یونٹس کے حساب سے بجلی بل کا اندازہ لگائیں — مفت۔' },
  { slug: 'instagram-caption-generator', urDescription: 'انسٹاگرام پوسٹ کے لیے کیپشن بنائیں — مفت۔' },
  { slug: 'youtube-title-generator', urDescription: 'یوٹیوب ویڈیو کے لیے پرکشش عنوان بنائیں — مفت۔' },
  { slug: 'youtube-tag-generator', urDescription: 'یوٹیوب ویڈیو کے لیے ٹیگز بنائیں — مفت۔' },
  { slug: 'bio-generator', urDescription: 'انسٹاگرام اور سوشل میڈیا کے لیے بائیو لکھیں — مفت۔' },
  { slug: 'business-name-generator', urDescription: 'اپنے کاروبار کے لیے اچھے نام کے خیالات حاصل کریں — مفت۔' },
  { slug: 'instagram-username-generator', urDescription: 'انسٹاگرام کے لیے منفرد یوزر نام بنائیں — مفت۔' },
  { slug: 'spin-the-wheel', urDescription: 'نام لکھیں اور پہیہ گھما کر فاتح چنیں — مفت، قرعہ اندازی کے لیے۔' },
  { slug: 'random-picker', urDescription: 'فہرست میں سے بے ترتیب نام یا چیز چنیں — مفت۔' },
  { slug: 'team-name-generator', urDescription: 'اپنی ٹیم کے لیے دلچسپ نام بنائیں — مفت۔' },
  { slug: 'json-validator', urDescription: 'JSON کوڈ درست ہے یا نہیں، جانچیں اور غلطی دیکھیں — مفت۔' },
  { slug: 'yaml-formatter', urDescription: 'YAML کوڈ کو صاف اور درست انداز میں لکھیں — مفت، براؤزر میں۔' },
  { slug: 'jwt-decoder', urDescription: 'JWT ٹوکن کو کھول کر اندر کی معلومات دیکھیں — مفت، براؤزر میں۔' },
  { slug: 'regex-tester', urDescription: 'ریجیکس پیٹرن کو متن پر آزما کر نتیجہ دیکھیں — مفت۔' },
  { slug: 'csv-to-json-converter', urDescription: 'CSV فائل کو JSON میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'json-to-csv-converter', urDescription: 'JSON ڈیٹا کو CSV فائل میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'xml-to-json-converter', urDescription: 'XML کو JSON میں بدلیں — مفت، براؤزر میں۔' },
  { slug: 'timestamp-converter', urDescription: 'یونکس ٹائم اسٹیمپ کو تاریخ اور وقت میں بدلیں — مفت۔' },
  { slug: 'password-strength-checker', urDescription: 'اپنے پاس ورڈ کی مضبوطی جانچیں — مفت، براؤزر میں۔' },
  { slug: 'cps-test', urDescription: 'ایک سیکنڈ میں کتنے کلک کر سکتے ہیں، CPS جانچیں — مفت۔' },
  { slug: 'reaction-time-test', urDescription: 'اپنی ردعمل کی رفتار ملی سیکنڈ میں جانچیں — مفت۔' },
  { slug: 'keyboard-tester', urDescription: 'کی بورڈ کی ہر کلید چل رہی ہے یا نہیں، جانچیں — مفت۔' },
  { slug: 'mic-test', urDescription: 'اپنا مائیکروفون جانچیں کہ آواز آ رہی ہے یا نہیں — مفت۔' },
  { slug: 'webcam-test', urDescription: 'اپنا ویب کیم جانچیں کہ تصویر آ رہی ہے یا نہیں — مفت۔' },
  { slug: 'cgpa-calculator', urDescription: 'سمیسٹر کے GPA سے CGPA حساب لگائیں — مفت، طلبہ کے لیے۔' },
  { slug: 'typing-test', urDescription: 'ٹائپنگ کی رفتار اور درستگی جانچیں — مفت۔' },
  // DEC-142 (F-28): dev suite existed in the catalog but was not
  // prerendered, so its URLs served the shell and stayed out of search.
  { slug: 'hash-generator', urDescription: 'کسی بھی متن کا ہیش (MD5، SHA) بنائیں — مفت، براؤزر میں۔' },
  { slug: 'sha-256-generator', urDescription: 'متن کا SHA-256 ہیش بنائیں — مفت، براؤزر میں، کچھ اپلوڈ نہیں ہوتا۔' },
  { slug: 'md5-generator', urDescription: 'متن کا MD5 ہیش بنائیں — مفت، براؤزر میں۔' },
  { slug: 'hmac-generator', urDescription: 'خفیہ کلید کے ساتھ HMAC دستخط بنائیں — مفت، براؤزر میں۔' },
  { slug: 'url-encoder', urDescription: 'URL کو انکوڈ کریں تاکہ لنک میں محفوظ چلے — مفت۔' },
  { slug: 'url-decoder', urDescription: 'انکوڈ شدہ URL کو اصل شکل میں پڑھیں — مفت۔' },
  { slug: 'html-formatter', urDescription: 'HTML کوڈ کو صاف اور پڑھنے کے قابل انداز میں لکھیں — مفت۔' },
  { slug: 'css-formatter', urDescription: 'CSS کوڈ کو صاف انداز میں لکھیں — مفت، براؤزر میں۔' },
  { slug: 'sql-formatter', urDescription: 'SQL کوئری کو صاف اور پڑھنے کے قابل بنائیں — مفت۔' },
  { slug: 'xml-formatter', urDescription: 'XML کوڈ کو صاف انداز میں لکھیں — مفت، براؤزر میں۔' },
  { slug: 'cron-expression-generator', urDescription: 'شیڈول کے لیے کرون ایکسپریشن بنائیں — مفت۔' },
  { slug: 'cron-expression-explainer', urDescription: 'کرون ایکسپریشن کا مطلب آسان الفاظ میں سمجھیں — مفت۔' },
  { slug: 'ulid-generator', urDescription: 'ULID منفرد شناخت کنندہ بنائیں — مفت، براؤزر میں۔' },
  { slug: 'nanoid-generator', urDescription: 'NanoID منفرد شناخت کنندہ بنائیں — مفت، براؤزر میں۔' },
  { slug: 'json-minifier', urDescription: 'JSON کو چھوٹا کریں، خالی جگہ ختم کر کے — مفت۔' },
  { slug: 'meta-tag-generator', urDescription: 'ویب سائٹ کے لیے میٹا ٹیگز بنائیں — مفت۔' },
  { slug: 'robots-txt-generator', urDescription: 'ویب سائٹ کے لیے robots.txt فائل بنائیں — مفت۔' },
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
  slug?: string;
  /** DEC-134 hub page: hand-written keywords + full tool link list. */
  keywordsOverride?: string;
  isHub?: boolean;
  /** DEC-140 trust page body (Privacy/About/Terms/Contact/DMCA). */
  bodySections?: Array<{ heading: string; body: string[] }>;
  bodySectionsUr?: Array<{ heading: string; body: string[] }>;
  categorySlug?: string;
  hubSections?: Array<{
    heading: LocalizedText;
    description: LocalizedText;
    tools: PrerenderPage[];
  }>;
}

const escAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escText = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Engine Urdu titles carry a category suffix like "(Image)"; drop it in SEO copy. */
const cleanTitle = (s: string) => s.replace(/\s*\((?:Tool|Image|File|PDF|Text|Video|Audio)\)\s*/g, ' ').trim();

/**
 * DEC-131: strong, natural search keywords for every prerendered tool —
 * the phrases people actually type into Google ("compress image to 50kb
 * online free", "pdf to word converter online"), plus Roman Urdu intent
 * words. Used in the meta keywords tag, JSON-LD and one visible
 * "Popular searches" line. No stuffing: one short phrase set per tool.
 */
function toolKeywords(page: PrerenderPage): string {
  if (page.keywordsOverride) return page.keywordsOverride;
  if (page.isHome || !page.slug) return '';
  const title = cleanTitle(loc(page.title, 'en')).toLowerCase();
  const slugWords = page.slug.replace(/-/g, ' ');
  const parts = [
    `${title} online free`,
    slugWords,
    `${slugWords} online`,
  ];
  return [...new Set(parts)].join(', ');
}

function pageTitle(page: PrerenderPage, lang: Lang): string {
  if (page.isHome) {
    // DEC-140 (F-08): keyword title, brand last; slogan stays in the hero.
    if (lang === 'en') return 'Free PDF, Image & Text Tools Online — No Login | ToolKoraHub';
    if (lang === 'ur') return 'مفت PDF، تصویر اور متن ٹولز آن لائن — بغیر لاگ ان | ToolKoraHub';
    return `${UI_COPY[lang].brand} — ${UI_COPY[lang].heroHeadline}`;
  }
  // Spanish/Hindi/Bengali indexed tools: seoTitle/seoDescription strings are
  // not in the reviewed layer (core ones machine-translate into word
  // salad), while title/summary are hand-reviewed — use those.
  if (lang === 'es' && page.slug && ES_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Gratis en línea — ToolKoraHub`;
  }
  if (lang === 'hi' && page.slug && HI_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — मुफ़्त ऑनलाइन — ToolKoraHub`;
  }
  if (lang === 'bn' && page.slug && BN_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — অনলাইনে বিনামূল্যে — ToolKoraHub`;
  }
  // Arabic indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'ar' && page.slug && AR_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — مجانًا عبر الإنترنت — ToolKoraHub`;
  }
  const seo = page.seoTitle ? loc(page.seoTitle, lang) : '';
  if (seo) {
    const clean = cleanTitle(seo);
    if (lang === 'en' && /^(Browser|Combined)\s+/i.test(clean)) {
      const name = clean.replace(/^(Browser|Combined)\s+/i, '').replace(/\s*—\s*ToolKoraHub$/, '');
      return `${name} Online Free — No Login | ToolKoraHub`;
    }
    return clean;
  }
  // DEC-140 (F-09): search-language titles — drop "Browser/Combined"
  // prefixes nobody searches, add the intent words people do type.
  const raw = cleanTitle(loc(page.title, lang));
  if (lang === 'en') {
    const name = raw.replace(/^(Browser|Combined)\s+/i, '');
    return `${name} Online Free — No Login | ToolKoraHub`;
  }
  return `${raw} — ${UI_COPY[lang].brand}`;
}

function pageDescription(page: PrerenderPage, lang: Lang): string {
  if (page.isHome) {
    if (lang === 'en') return 'Free online PDF merger, image compressor, passport photo maker, invoice generator and word counter. No login; tools run in your browser and your files are not uploaded. Urdu-first, 30 languages.';
    if (lang === 'ur') return 'مفت آن لائن PDF مرجر، تصویر کمپریسر، پاسپورٹ فوٹو میکر، انوائس جنریٹر اور ورڈ کاؤنٹر۔ بغیر لاگ ان؛ ٹولز براؤزر میں چلتے ہیں اور فائلیں اپلوڈ نہیں ہوتیں۔ اردو سب سے پہلے، 30 زبانیں۔';
    return UI_COPY[lang].heroSubhead;
  }
  if (lang === 'ur' && page.urDescriptionOverride) return page.urDescriptionOverride;
  if (lang === 'es' && page.slug && ES_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'hi' && page.slug && HI_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'bn' && page.slug && BN_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'ar' && page.slug && AR_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  const seo = page.seoDescription ? loc(page.seoDescription, lang) : '';
  const base = seo || loc(page.summary, lang);
  if (lang === 'en' && !/no login/i.test(base)) {
    return `${base.replace(/\.?\s*$/, '.')} Free online, no login, runs in your browser — your files are not uploaded.`;
  }
  return base;
}

function howToLine(page: PrerenderPage, lang: Lang): string {
  // DEC-140 (F-41): the old generic "add your file or text" line was
  // wrong for calculators/counters. Wording now follows the category.
  const cat = (page.category?.en ?? '').toLowerCase();
  const fileTool = /pdf|image|photo|file|video|audio/.test(cat);
  if (fileTool) {
    return tr(
      lang,
      'How to use: choose your file, pick the options, and download the result. The file is processed in your browser and is not uploaded. Free, no login. Keep your original file; editing can change signatures, bookmarks or metadata.',
      'طریقہ: فائل منتخب کریں، اختیارات چنیں اور نتیجہ ڈاؤن لوڈ کریں۔ فائل آپ کے براؤزر میں پراسیس ہوتی ہے اور اپلوڈ نہیں ہوتی۔ مفت، بغیر لاگ ان۔ اصل فائل اپنے پاس رکھیں؛ تبدیلی سے دستخط، بک مارک یا میٹا ڈیٹا بدل سکتا ہے۔',
    );
  }
  return tr(
    lang,
    'How to use: enter your text or values, check the result, then copy or download it. Everything runs in your browser and your input is not uploaded. Free, no login. Calculator results are estimates — confirm important figures with the official source.',
    'طریقہ: اپنا متن یا اقدار درج کریں، نتیجہ دیکھیں، پھر کاپی یا ڈاؤن لوڈ کریں۔ سب کچھ آپ کے براؤزر میں چلتا ہے اور آپ کا متن اپلوڈ نہیں ہوتا۔ مفت، بغیر لاگ ان۔ کیلکولیٹر نتائج اندازے ہیں — اہم اعداد سرکاری ذریعے سے تصدیق کریں۔',
  );
}

function ownerLine(lang: Lang): string {
  return tr(
    lang,
    'Browser utilities built by Zainab Fatima.',
    'یہ براؤزر ٹولز Zainab Fatima نے بنائے ہیں۔',
  );
}

/**
 * DEC-137 (AEO/AIO): short, truthful question-and-answer pairs on every
 * prerendered page, visible in the static body and mirrored in FAQPage
 * JSON-LD (schema must match visible content). Answers only state facts
 * true for the whole site: free, no login, browser-only (files are not
 * uploaded), 30 languages with Urdu first. EN/UR are hand-written; the
 * other 28 locales go through the same machine translation as the rest
 * of the prerendered copy. `{0}` is replaced after translation so the
 * tool name is never mangled.
 */
function faqFor(page: PrerenderPage, lang: Lang): Array<{ q: string; a: string }> {
  const name = page.isHome ? 'ToolKoraHub' : cleanTitle(loc(page.title, lang));
  const fill = (s: string) => s.replaceAll('{0}', name);
  const pairs: Array<[string, string, string, string]> = page.isHome
    ? [
        [
          'What is ToolKoraHub?',
          'ToolKoraHub is a free collection of online tools for PDF, image, text, file, video and everyday tasks, built by Zainab Fatima. Every tool runs in your browser.',
          'ToolKoraHub کیا ہے؟',
          'ToolKoraHub مفت آن لائن ٹولز کا مجموعہ ہے — PDF، تصویر، متن، فائل، ویڈیو اور روزمرہ کاموں کے لیے، Zainab Fatima نے بنایا ہے۔ ہر ٹول آپ کے براؤزر میں چلتا ہے۔',
        ],
        [
          'Is ToolKoraHub free? Do I need an account?',
          'Yes, ToolKoraHub is completely free and no login or account is needed to use any tool.',
          'کیا ToolKoraHub مفت ہے؟ کیا اکاؤنٹ چاہیے؟',
          'جی ہاں، ToolKoraHub بالکل مفت ہے اور کسی ٹول کے لیے لاگ ان یا اکاؤنٹ کی ضرورت نہیں۔',
        ],
        [
          'Are my files uploaded to a server?',
          'No. Tools run in your browser, so your files stay on your device and are not uploaded.',
          'کیا میری فائلیں سرور پر اپلوڈ ہوتی ہیں؟',
          'نہیں۔ ٹولز آپ کے براؤزر میں چلتے ہیں، اس لیے آپ کی فائلیں آپ کے آلے پر ہی رہتی ہیں اور اپلوڈ نہیں ہوتیں۔',
        ],
        [
          'Which languages does ToolKoraHub support?',
          'ToolKoraHub works in 30 languages, with Urdu first and full right-to-left support, alongside English and 28 other languages.',
          'ToolKoraHub کن زبانوں میں ہے؟',
          'ToolKoraHub 30 زبانوں میں کام کرتا ہے، اردو سب سے پہلے اور مکمل دائیں سے بائیں سپورٹ کے ساتھ، انگریزی اور 28 دیگر زبانوں سمیت۔',
        ],
      ]
    : [
        [
          'Is {0} free to use?',
          'Yes. {0} on ToolKoraHub is completely free, with no login and no paid plan.',
          'کیا {0} مفت ہے؟',
          'جی ہاں۔ ToolKoraHub پر {0} بالکل مفت ہے، بغیر لاگ ان اور بغیر کسی پیڈ پلان کے۔',
        ],
        [
          'Are my files uploaded when I use {0}?',
          'No. {0} runs in your browser, so your files stay on your device and are not uploaded.',
          'کیا {0} استعمال کرتے وقت میری فائلیں اپلوڈ ہوتی ہیں؟',
          'نہیں۔ {0} آپ کے براؤزر میں چلتا ہے، اس لیے آپ کی فائلیں آپ کے آلے پر ہی رہتی ہیں اور اپلوڈ نہیں ہوتیں۔',
        ],
        [
          'Do I need to install anything or create an account for {0}?',
          'No. Open {0} in your browser and use it straight away — no installation, no login. It works in 30 languages, including Urdu.',
          'کیا {0} کے لیے کچھ انسٹال کرنا یا اکاؤنٹ بنانا پڑتا ہے؟',
          'نہیں۔ {0} براؤزر میں کھولیں اور فوراً استعمال کریں — نہ انسٹال، نہ لاگ ان۔ یہ اردو سمیت 30 زبانوں میں کام کرتا ہے۔',
        ],
      ];
  return pairs.map(([qEn, aEn, qUr, aUr]) => ({
    q: fill(tr(lang, qEn, qUr)),
    a: fill(tr(lang, aEn, aUr)),
  }));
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
    ? lang === 'en'
      ? 'Free PDF, Image & Text Tools Online'
      : lang === 'ur'
        ? 'مفت PDF، تصویر اور متن ٹولز آن لائن'
        : UI_COPY[lang].heroHeadline
    : cleanTitle(loc(page.title, lang));
  const urlFor = (l: Lang) =>
    page.routePath ? `${origin}/${l}/${page.routePath}/` : `${origin}/${l}/`;
  const canonical = urlFor(lang);

  // DEC-140 tier: hreflang only for indexed locales (+x-default
  // below). EN+UR index every prerendered page; ES/HI/BN/AR index only
  // the priority tools with fully translated inner content
  // (ES_/HI_/BN_/AR_INDEXED_TOOL_SLUGS) — es/hi/bn/ar home/hubs/categories/trust
  // stay noindex until their copy is translated.
  const esIndexable = Boolean(
    page.slug && !page.isHome && !page.isHub && !page.bodySections
    && ES_INDEXED_TOOL_SLUGS.has(page.slug),
  );
  const hiIndexable = Boolean(
    page.slug && !page.isHome && !page.isHub && !page.bodySections
    && HI_INDEXED_TOOL_SLUGS.has(page.slug),
  );
  const bnIndexable = Boolean(
    page.slug && !page.isHome && !page.isHub && !page.bodySections
    && BN_INDEXED_TOOL_SLUGS.has(page.slug),
  );
  const arIndexable = Boolean(
    page.slug && !page.isHome && !page.isHub && !page.bodySections
    && AR_INDEXED_TOOL_SLUGS.has(page.slug),
  );
  const indexedLangs = [
    'en',
    'ur',
    ...(esIndexable ? ['es'] : []),
    ...(hiIndexable ? ['hi'] : []),
    ...(bnIndexable ? ['bn'] : []),
    ...(arIndexable ? ['ar'] : []),
  ] as Lang[];
  const hreflangTag = (l: Lang) => (l === 'ur' ? 'ur-PK' : l);
  const hreflang = indexedLangs.map(
    (l) => `    <link rel="alternate" hreflang="${hreflangTag(l)}" href="${escAttr(urlFor(l))}" />`,
  ).join('\n');

  // DEC-137: one @graph — the page entity, FAQPage (mirrors the visible
  // Q&A below) and, for tool/hub pages, a BreadcrumbList (Home > page;
  // categories have no own URL, so no invented middle level).
  const faqs = faqFor(page, lang);
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': page.isHome
          ? 'WebSite'
          : page.isHub
            ? 'CollectionPage'
            : page.bodySections
              ? 'Article'
              : 'WebApplication',
        '@id': `${canonical}#webpage`,
        name: heading,
        isPartOf: { '@id': `${origin}/#website` },
        publisher: { '@id': `${origin}/#organization` },
        ...(page.isHome
          ? {
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: `${origin}/${lang}/?q={search_term_string}`,
                },
                'query-input': 'required name=search_term_string',
              },
            }
          : {}),
        ...(page.isHub && page.hubSections
          ? {
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: page.hubSections
                  .flatMap((sec) => sec.tools)
                  .map((t, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: cleanTitle(loc(t.title, lang)),
                    url: `${origin}/${lang}/${t.routePath}/`,
                  })),
              },
            }
          : {}),
        url: canonical,
        description,
        inLanguage: lang,
        ...(page.isHome || page.isHub || page.bodySections
          ? {}
          : {
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'Any',
              isAccessibleForFree: true,
              ...(page.slug ? { image: `${origin}/og/${page.slug}.png` } : {}),
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            }),
        ...(toolKeywords(page) ? { keywords: toolKeywords(page) } : {}),
        author: { '@type': 'Person', name: 'Zainab Fatima' },
      },
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: 'ToolKoraHub',
        url: `${origin}/`,
        logo: `${origin}/logo.webp`,
        founder: { '@type': 'Person', name: 'Zainab Fatima' },
        sameAs: ['https://www.instagram.com/buildwithzainab_/'],
      },
      ...(page.isHome
        ? []
        : [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'ToolKoraHub',
                  item: `${origin}/${lang}/`,
                },
                { '@type': 'ListItem', position: 2, name: heading, item: canonical },
              ],
            },
          ]),
    ],
  });

  // DEC-139: internal links that actually help crawlers and visitors.
  // Before this, every page linked the same first six core tools, so a
  // photo tool pointed at a word counter and hubs got no backlinks.
  // Now: the hub this tool belongs to first, then same-category tools,
  // then popular priority tools to fill. Home links both hubs plus the
  // popular set. Only prerendered (real, indexable) pages are linked.
  const POPULAR_SLUGS = [
    'compress-image-to-50kb',
    'passport-photo-maker',
    'image-compressor',
    'pdf-merger',
    'word-counter',
    'background-remover',
    'qr-code-generator',
    'bijli-bill-calculator-pakistan',
    'roman-urdu-to-urdu-converter',
    'whatsapp-link-generator',
  ];
  const hubs = related.filter((r) => r.isHub && r.routePath !== page.routePath);
  const ownHub = page.slug
    ? hubs.find((h) =>
        h.hubSections?.some((s) => s.tools.some((t) => t.slug === page.slug)),
      )
    : undefined;
  const sameCategory = page.category
    ? related.filter(
        (r) =>
          !r.isHub &&
          r.routePath !== page.routePath &&
          r.category?.en === page.category?.en,
      )
    : [];
  const popular = POPULAR_SLUGS.map((slug) => related.find((r) => r.slug === slug)).filter(
    (r): r is PrerenderPage => Boolean(r) && r!.routePath !== page.routePath,
  );
  const linkPool = page.isHome
    ? [...popular, ...hubs]
    : page.isHub
      ? hubs
      : [...(ownHub ? [ownHub] : []), ...sameCategory, ...popular];
  const seenRoutes = new Set<string>();
  const relatedPages = linkPool
    .filter((r) => {
      if (seenRoutes.has(r.routePath)) return false;
      seenRoutes.add(r.routePath);
      return true;
    })
    .slice(0, page.isHome ? 24 : 8);
  const relatedLinks = relatedPages
    .map(
      (r) =>
        `<li><a href="/${lang}/${r.routePath}/">${escText(cleanTitle(loc(r.title, lang)))}</a></li>`,
    )
    .join('');
  const relatedBlock = relatedLinks
    ? `<h2 class="tv-static-h2">${escText(
        page.isHome
          ? tr(lang, 'Popular free tools', 'مقبول مفت ٹولز')
          : tr(lang, 'More free tools', 'مزید مفت ٹولز'),
      )}</h2>` +
      `<ul class="tv-static-ul">${relatedLinks}</ul>`
    : '';

  // DEC-134: hub static body lists every gathered tool, grouped by
  // section, so crawlers and no-JS visitors reach each real tool page.
  const hubBody = page.hubSections
    ? page.hubSections
        .map(
          (section) =>
            `<h2 class="tv-static-h2">${escText(loc(section.heading, lang))}</h2>` +
            `<p class="tv-static-body-p">${escText(loc(section.description, lang))}</p>` +
            `<ul class="tv-static-ul">` +
            section.tools
              .map(
                (r) =>
                  `<li><a href="/${lang}/${r.routePath}/">${escText(cleanTitle(loc(r.title, lang)))}</a></li>`,
              )
              .join('') +
            `</ul>`,
        )
        .join('')
    : '';

  // DEC-142 (F-40/F-44/F-45/F-48): unique hand-written EN+UR content
  // for top tools, calculator methodology, and category guidance for
  // the rest. Spanish/Hindi/Bengali/Arabic inner content
  // (toolContentEs/Hi/Bn/Ar.ts) is merged here for /es/, /hi/, /bn/ and
  // /ar/ pages, falling back to the EN sections where a tool is not
  // translated yet. Other locales are noindex tier; they keep the short
  // how-to rather than English body text under a translated heading.
  // Spanish/Hindi/Bengali/Arabic priority tools are indexed (robots
  // meta below, sitemap/hreflang in generate-seo.ts) now that inner
  // content is complete for all 194 in each; other /es/, /hi/, /bn/ and
  // /ar/ pages stay noindex.
  const sectionHtml = (sec: ToolContentSection) =>
    `<h2 class="tv-static-h2">${escText(sec.heading)}</h2>` +
    sec.body.map((para) => `<p class="tv-static-body-p">${escText(para)}</p>`).join('');
  let contentBlock = '';
  if ((lang === 'en' || lang === 'ur' || lang === 'es' || lang === 'hi' || lang === 'bn' || lang === 'ar') && page.slug && !page.isHome && !page.bodySections) {
    const toolContent = TOOL_CONTENT[page.slug];
    const sections = lang === 'es'
      ? (TOOL_CONTENT_ES[page.slug] ?? toolContent?.en)
      : lang === 'hi'
        ? (TOOL_CONTENT_HI[page.slug] ?? toolContent?.en)
        : lang === 'bn'
          ? (TOOL_CONTENT_BN[page.slug] ?? toolContent?.en)
          : lang === 'ar'
            ? (TOOL_CONTENT_AR[page.slug] ?? toolContent?.en)
        : toolContent?.[lang];
    if (sections) contentBlock += sections.map(sectionHtml).join('');
    const method = CALCULATOR_METHOD[page.slug];
    if (method && !toolContent) {
      contentBlock += sectionHtml({
        heading: lang === 'ur' ? 'حساب کا طریقہ' : lang === 'es' ? 'Cómo se calcula' : lang === 'hi' ? 'इसकी गणना कैसे होती है' : lang === 'bn' ? 'কীভাবে হিসাব করা হয়' : lang === 'ar' ? 'طريقة الحساب' : 'How this is calculated',
        body: [lang === 'es'
          ? (CALCULATOR_METHOD_ES[page.slug] ?? method.en)
          : lang === 'hi'
            ? (CALCULATOR_METHOD_HI[page.slug] ?? method.en)
            : lang === 'bn'
              ? (CALCULATOR_METHOD_BN[page.slug] ?? method.en)
              : lang === 'ar'
                ? (CALCULATOR_METHOD_AR[page.slug] ?? method.en)
                : method[lang]],
      });
    }
    const guidance = page.categorySlug ? CATEGORY_GUIDANCE[page.categorySlug] : undefined;
    // DEC-148 (F-44/F-45): category guidance (PDF limits/signatures,
    // image EXIF/formats) appends on every such page, not only when
    // unique content is absent.
    if (guidance) {
      const guidanceSection = lang === 'es'
        ? (CATEGORY_GUIDANCE_ES[page.categorySlug as string] ?? guidance.en)
        : lang === 'hi'
          ? (CATEGORY_GUIDANCE_HI[page.categorySlug as string] ?? guidance.en)
          : lang === 'bn'
            ? (CATEGORY_GUIDANCE_BN[page.categorySlug as string] ?? guidance.en)
            : lang === 'ar'
              ? (CATEGORY_GUIDANCE_AR[page.categorySlug as string] ?? guidance.en)
          : guidance[lang];
      contentBlock += sectionHtml(guidanceSection);
    }
  }

  const staticBody =
    `<main class="tv-static-main">` +
    `<p class="tv-static-kicker">` +
    `<a href="/${lang}/" class="tv-static-brand">ToolKoraHub</a>` +
    (page.category ? ` · <a href="/${lang}/${page.categorySlug ? `${page.categorySlug}/` : '#all-tools-grid'}" class="tv-static-cat">${escText(loc(page.category, lang))}</a>` : '') +
    `</p>` +
    `<h1 class="tv-static-h1">${escText(heading)}</h1>` +
    `<p class="tv-static-p">${escText(description)}</p>` +
    (page.isHome
      ? `<form action="/${lang}/" method="get" role="search" class="tv-static-form"><label for="tkh-search" class="tv-static-label">${escText(tr(lang, 'Search tools', 'ٹول تلاش کریں'))}</label><input id="tkh-search" name="q" type="search" placeholder="${escAttr(tr(lang, 'Try pdf merge, photo 50kb, zakat', 'مثلاً pdf merge، photo 50kb، zakat'))}" class="tv-static-input" /> <button type="submit" class="tv-static-button">${escText(tr(lang, 'Search', 'تلاش'))}</button></form>`
      : page.bodySections ? '' : `<p class="tv-static-p">${escText(howToLine(page, lang))}</p>`) +
    (page.bodySections
      ? page.bodySections.map((sec) => `<h2 class="tv-static-h2">${escText(sec.heading)}</h2>` + sec.body.map((para) => `<p class="tv-static-body-p">${escText(para)}</p>`).join('')).join('')
      : '') +
    contentBlock +
    `<p class="tv-static-small">${escText(ownerLine(lang))}</p>` +
    // Visible Q&A (DEC-140: no templated FAQPage schema, report F-11).
    (page.bodySections
      ? ''
      : `<h2 class="tv-static-h2">${escText(
          tr(lang, 'Frequently asked questions', 'اکثر پوچھے جانے والے سوالات'),
        )}</h2>` +
        faqs
          .map(
            (f) =>
              `<h3 class="tv-static-h3">${escText(f.q)}</h3>` +
              `<p class="tv-static-body-p">${escText(f.a)}</p>`,
          )
          .join('')) +
    hubBody +
    relatedBlock +
    `</main>`;

  let html = template;
  // Root template carries homepage canonical/hreflang/schema; strip them so
  // prerendered pages keep exactly one of each (their own, inserted below).
  html = html.replace(/\s*<link rel="canonical"[^>]*\/>/, '');
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*"[^>]*\/>/g, '');
  html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  html = html.replace(
    /<html lang="[^"]*" dir="[^"]*"/,
    `<html lang="${({ ur: 'ur-PK', pa: 'pa-PK', sd: 'sd-PK', zh: 'zh-Hans' } as Record<string, string>)[lang] ?? lang}" dir="${isRtlLang(lang) ? 'rtl' : 'ltr'}"`,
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
  // DEC-142 (F-12): per-category OG image instead of one image for the
  // whole site, so WhatsApp/X shares show what the tool category is.
  const OG_BY_CATEGORY: Record<string, string> = {
    'image-utilities': 'og-image-tools.jpg',
    'pdf-utilities': 'og-pdf-tools.jpg',
    'text-utilities': 'og-text-tools.jpg',
    'file-utilities': 'og-file-tools.jpg',
    'developer-utilities': 'og-developer-tools.jpg',
    'data-format': 'og-developer-tools.jpg',
    'audio-video-utilities': 'og-audio-video-tools.jpg',
    'finance-calculators': 'og-calculators.jpg',
    'everyday-calculators': 'og-calculators.jpg',
    'everyday-education-utilities': 'og-everyday-tools.jpg',
    'creator-utilities': 'og-creator-tools.jpg',
    generators: 'og-generators.jpg',
  };
  const OG_BY_CORE_SLUG: Record<string, string> = {
    'word-counter': 'og-text-tools.jpg',
    'case-converter': 'og-text-tools.jpg',
    'text-cleaner': 'og-text-tools.jpg',
    'text-diff-checker': 'og-text-tools.jpg',
    'image-compressor': 'og-image-tools.jpg',
    'image-resizer': 'og-image-tools.jpg',
    'image-format-converter': 'og-image-tools.jpg',
    'pdf-merger': 'og-pdf-tools.jpg',
    'pdf-splitter': 'og-pdf-tools.jpg',
    'pdf-to-image': 'og-pdf-tools.jpg',
    'image-to-pdf': 'og-pdf-tools.jpg',
    'json-formatter': 'og-developer-tools.jpg',
    'base64-encoder': 'og-developer-tools.jpg',
    'uuid-generator': 'og-developer-tools.jpg',
    calculator: 'og-calculators.jpg',
    'date-calculator': 'og-calculators.jpg',
    'unit-converter': 'og-calculators.jpg',
    'form-photo-hub': 'og-image-tools.jpg',
    'invoice-generator-hub': 'og-calculators.jpg',
  };
  // DEC-146 (F-12): per-tool OG PNG generated at build time
  // (dist/og/<slug>.png); category image is only a fallback.
  const ogFile = page.slug
    ? `og/${page.slug}.png`
    : (page.categorySlug && OG_BY_CATEGORY[page.categorySlug]) || '';
  if (ogFile) {
    html = html.replace(
      /(<meta property="og:image" content=")[^"]*(")/,
      `$1${origin}/${ogFile}$2`,
    );
    html = html.replace(
      /(<meta property="og:image:alt" content=")[^"]*(")/,
      `$1${escAttr(title)}$2`,
    );
    html = html.replace(
      /(<meta name="twitter:image" content=")[^"]*(")/,
      `$1${origin}/${ogFile}$2`,
    );
  }
  // DEC-142 (F-29): Urdu pages install with the Urdu manifest
  // (start_url /ur/, lang ur, dir rtl) instead of the English one.
  if (lang === 'ur') {
    html = html.replace('/site.webmanifest?v=125', '/site-ur.webmanifest');
  }
  html = html.replace(
    '</head>',
    `    <meta name="robots" content="${lang === 'en' || lang === 'ur' || (lang === 'es' && esIndexable) || (lang === 'hi' && hiIndexable) || (lang === 'bn' && bnIndexable) || (lang === 'ar' && arIndexable) ? 'index, follow' : 'noindex, follow'}" />\n` +
      `    <meta property="og:locale" content="${lang === 'ur' ? 'ur_PK' : lang === 'en' ? 'en_US' : lang}" />\n` +
      (lang === 'en'
        ? `    <meta property="og:locale:alternate" content="ur_PK" />\n`
        : lang === 'ur'
          ? `    <meta property="og:locale:alternate" content="en_US" />\n`
          : '') +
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
      slug,
      title: core.title,
      summary: core.summary,
      seoTitle: core.seoTitle,
      seoDescription: core.seoDescription,
      category: core.category,
      // DEC-148: core PDF/image pages get the same category guidance.
      categorySlug: slug.startsWith('pdf-') || slug === 'image-to-pdf'
        ? 'pdf-utilities'
        : slug.startsWith('image-') || slug === 'batch-image-processor'
          ? 'image-utilities'
          : undefined,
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
      slug: tool.slug,
      title: tool.metadata.title,
      summary: tool.metadata.summary,
      seoTitle: tool.metadata.seoTitle,
      seoDescription: tool.metadata.seoDescription,
      category: tool.metadata.categoryName,
      categorySlug: tool.categorySlug,
      urDescriptionOverride: urDescription,
    });
  }

  // DEC-134/DEC-135: hub pages, prerendered for every locale like the
  // priority tools. Their gathered tools must all exist in the catalog;
  // a missing slug fails the build instead of shipping a dead link.
  const hubToolPage = (slug: string): PrerenderPage | undefined => {
    const tool = engine.find((t) => t.slug === slug);
    if (!tool) {
      missing.push(`hub:${slug}`);
      return undefined;
    }
    return {
      routePath: `${tool.categorySlug}/${tool.slug}`,
      slug: tool.slug,
      title: tool.metadata.title,
      summary: tool.metadata.summary,
      category: tool.metadata.categoryName,
    };
  };
  const hubPages = [
    {
      view: FORM_PHOTO_HUB_VIEW,
      title: FORM_PHOTO_HUB_TITLE,
      summary: FORM_PHOTO_HUB_SUMMARY,
      seoTitle: FORM_PHOTO_HUB_SEO_TITLE,
      seoDescription: FORM_PHOTO_HUB_SEO_DESCRIPTION,
      category: { en: 'Photo tools', ur: 'تصویری ٹولز' },
      keywords: FORM_PHOTO_HUB_KEYWORDS,
      sections: FORM_PHOTO_HUB_SECTIONS,
    },
    // DEC-135: Invoice Generator Hub, same pattern.
    {
      view: INVOICE_HUB_VIEW,
      title: INVOICE_HUB_TITLE,
      summary: INVOICE_HUB_SUMMARY,
      seoTitle: INVOICE_HUB_SEO_TITLE,
      seoDescription: INVOICE_HUB_SEO_DESCRIPTION,
      category: { en: 'Business tools', ur: 'کاروباری ٹولز' },
      keywords: INVOICE_HUB_KEYWORDS,
      sections: INVOICE_HUB_SECTIONS,
    },
  ];
  for (const hub of hubPages) {
    pages.push({
      routePath: hub.view,
      slug: hub.view,
      isHub: true,
      title: hub.title,
      summary: hub.summary,
      seoTitle: hub.seoTitle,
      seoDescription: hub.seoDescription,
      category: hub.category,
      keywordsOverride: hub.keywords,
      hubSections: hub.sections.map((section) => ({
        heading: section.heading,
        description: section.description,
        tools: section.slugs
          .map(hubToolPage)
          .filter((p): p is PrerenderPage => Boolean(p)),
      })),
    });
  }

  // DEC-140 (F-07): category hub pages for categories with priority
  // tools (gated converter categories stay noindex/out of sitemap).
  // Breadcrumb category text becomes a real link to these hubs.
  const prioritySlugSet = new Set(PRIORITY_ENGINE_SLUGS);
  const categories = new Map<string, { name: LocalizedText; tools: PrerenderPage[]; total: number }>();
  for (const tool of engine) {
    const entry = categories.get(tool.categorySlug) ?? { name: tool.metadata.categoryName, tools: [], total: 0 };
    entry.total += 1;
    if (prioritySlugSet.has(tool.slug)) {
      entry.tools.push({
        routePath: `${tool.categorySlug}/${tool.slug}`,
        slug: tool.slug,
        title: tool.metadata.title,
        summary: tool.metadata.summary,
        category: tool.metadata.categoryName,
        categorySlug: tool.categorySlug,
      });
    }
    categories.set(tool.categorySlug, entry);
  }
  for (const [categorySlug, entry] of categories) {
    if (entry.tools.length === 0) continue;
    const cleanName = cleanTitle(entry.name.en);
    pages.push({
      routePath: categorySlug,
      slug: categorySlug,
      isHub: true,
      categorySlug,
      title: { en: cleanName, ur: cleanTitle(entry.name.ur) },
      summary: {
        en: `${cleanName} on ToolKoraHub: free online tools that run in your browser, no login and your files are not uploaded. ${entry.total} tools in this category.`,
        ur: `ToolKoraHub پر ${cleanTitle(entry.name.ur)}: مفت آن لائن ٹولز جو براؤزر میں چلتے ہیں، بغیر لاگ ان اور فائلیں اپلوڈ نہیں ہوتیں۔ اس زمرے میں ${entry.total} ٹولز ہیں۔`,
      },
      seoTitle: {
        en: `${cleanName} Online Free — No Login | ToolKoraHub`,
        ur: `${cleanTitle(entry.name.ur)} آن لائن مفت — بغیر لاگ ان | ToolKoraHub`,
      },
      category: entry.name,
      hubSections: [{
        heading: { en: `Popular ${cleanName}`, ur: `مقبول ${cleanTitle(entry.name.ur)}` },
        description: {
          en: 'Start with these popular tools. Every tool is free, needs no login, and runs in your browser.',
          ur: 'ان مقبول ٹولز سے شروع کریں۔ ہر ٹول مفت ہے، لاگ ان نہیں چاہیے، اور براؤزر میں چلتا ہے۔',
        },
        tools: entry.tools.slice(0, 40),
      }],
    });
  }

  // DEC-140: trust pages prerendered for every locale (EN/UR content;
  // other locales get English body + noindex tier). Sections are
  // resolved per language at render time via bodySectionsEn/Ur below.
  for (const trust of TRUST_PAGES) {
    pages.push({
      routePath: trust.slug,
      slug: trust.slug,
      title: { en: trust.titleEn, ur: trust.titleUr },
      summary: { en: trust.descriptionEn, ur: trust.descriptionUr },
      category: { en: 'ToolKoraHub', ur: 'ToolKoraHub' },
      bodySections: trust.sectionsEn,
      bodySectionsUr: trust.sectionsUr,
    });
  }

  const toolPages = pages.filter((p) => !p.isHome);
  // DEC-146: one OG PNG per prerendered page slug (title in image).
  const ogDir = path.join(dist, 'og');
  fs.mkdirSync(ogDir, { recursive: true });
  const ogDone = new Set<string>();
  for (const page of toolPages) {
    if (!page.slug || ogDone.has(page.slug)) continue;
    ogDone.add(page.slug);
    fs.writeFileSync(path.join(ogDir, `${page.slug}.png`), toolOgPng(cleanTitle(page.title.en)));
  }
  console.log(`[prerender] per-tool OG images=${ogDone.size}`);
  let written = 0;
  for (const page of pages) {
    for (const lang of SUPPORTED_LANGS) {
      const pageForLang = page.bodySectionsUr
        ? { ...page, bodySections: lang === 'ur' ? page.bodySectionsUr : page.bodySections }
        : page;
      const html = renderPage(template, origin, pageForLang, lang, toolPages);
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
