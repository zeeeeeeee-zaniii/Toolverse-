// Non-tool views index-open in the twenty-eight i18n languages
// (es/hi/bn/ar/fr/pt/id/ru/de/ja/vi/tr/ko/zh/th/fa/tl/sw/pa/ps/
// sd/ms/it/nl/pl/uk/ta/te — every locale except EN/UR)
// alongside EN/UR
// (home, the two hubs, the 12 category hubs with priority tools, and
// every trust/guide page) now that their copy is hand-translated in
// those languages (src/data/metaCopy/). Runtime copy of the rule
// scripts/prerender.ts and scripts/generate-seo.ts apply at build
// time; the prerender asserts this category list exactly matches
// the categories it actually prerenders. Kept copy-free (slugs
// only) so it stays in the entry bundle without the translations
// (DEC-165).
import { FORM_PHOTO_HUB_VIEW, INVOICE_HUB_VIEW } from './hubTypes';
import { TRUST_PAGE_SLUGS } from './trustPages';

export const INDEXED_CATEGORY_SLUGS: readonly string[] = [
  'audio-video-utilities',
  'pdf-utilities',
  'creator-utilities',
  'data-format',
  'developer-utilities',
  'everyday-calculators',
  'everyday-education-utilities',
  'file-utilities',
  'finance-calculators',
  'generators',
  'image-utilities',
  'text-utilities',
];

export const INDEXED_NON_TOOL_VIEWS: ReadonlySet<string> = new Set([
  'home',
  FORM_PHOTO_HUB_VIEW,
  INVOICE_HUB_VIEW,
  ...INDEXED_CATEGORY_SLUGS,
  ...TRUST_PAGE_SLUGS,
]);
