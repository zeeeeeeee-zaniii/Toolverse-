// Per-language home/hub/category/trust meta copy registry (DEC-165).
//
// The hand-translated copy for the twenty-eight index-open i18n
// languages (es/hi/bn/ar/fr/pt/id/ru/de/ja/vi/tr/ko/zh/th/fa/tl/sw/
// pa/ps/sd/ms/it/nl/pl/uk/ta/te) lives in
// src/data/metaCopy/<lang>.ts, one file per language. The runtime
// dynamic-imports only the active language's file, so none of this
// copy ships in the entry bundle (it had grown to the 900,000 B cap);
// scripts/prerender.ts statically imports the aggregates
// (trustI18n.ts, homeCategoryI18n.ts, formPhotoHub.ts,
// invoiceHub.ts), which assemble the same per-language files at
// build time. One source of truth, two loading paths.
//
// Runtime contract: getMetaCopy(lang) returns the copy only after
// loadMetaCopy(lang) resolved. Callers that would otherwise fall
// back to English (App head, category view, TrustPage title) must
// keep the prerendered copy / English fallback until then and
// re-render on load — never overwrite a translated head with
// English while the chunk is in flight.
import type { Lang } from './benchData';
import type { TrustPageSlug } from './trustPages';

export type TrustI18nLang =
  | 'es' | 'hi' | 'bn' | 'ar' | 'fr' | 'pt' | 'id' | 'ru'
  | 'de' | 'ja' | 'vi' | 'tr' | 'ko' | 'zh' | 'th' | 'fa'
  | 'tl' | 'sw' | 'pa' | 'ps' | 'sd' | 'ms' | 'it' | 'nl'
  | 'pl' | 'uk' | 'ta' | 'te';

export const TRUST_I18N_LANGS: TrustI18nLang[] = [
  'es', 'hi', 'bn', 'ar', 'fr', 'pt', 'id', 'ru',
  'de', 'ja', 'vi', 'tr', 'ko', 'zh', 'th', 'fa',
  'tl', 'sw', 'pa', 'ps', 'sd', 'ms', 'it', 'nl',
  'pl', 'uk', 'ta', 'te',
];

export function isTrustI18nLang(lang: Lang): lang is TrustI18nLang {
  return (TRUST_I18N_LANGS as Lang[]).includes(lang);
}

export interface HubMetaCopy {
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  /** Breadcrumb category label, e.g. 'Photo tools'. */
  category: string;
  sections: Array<{ heading: string; description: string }>;
}

export interface MetaCopy {
  home: { title: string; description: string; heading: string };
  /** Category slug -> clean category name. */
  categories: Record<string, string>;
  /** Templates: {name} = category name, {total} = tool count. */
  categorySummary: string;
  categorySeoTitle: string;
  categoryPopularHeading: string;
  categoryPopularDescription: string;
  trust: Record<TrustPageSlug, { title: string; description: string }>;
  formPhoto: HubMetaCopy;
  invoice: HubMetaCopy;
}

export function fillMetaTemplate(
  template: string,
  name: string,
  total?: number,
): string {
  return template
    .replaceAll('{name}', name)
    .replaceAll('{total}', total === undefined ? '' : String(total));
}

const LOADERS: Record<TrustI18nLang, () => Promise<{ META_COPY: MetaCopy }>> = {
  es: () => import('./metaCopy/es'),
  hi: () => import('./metaCopy/hi'),
  bn: () => import('./metaCopy/bn'),
  ar: () => import('./metaCopy/ar'),
  fr: () => import('./metaCopy/fr'),
  pt: () => import('./metaCopy/pt'),
  id: () => import('./metaCopy/id'),
  ru: () => import('./metaCopy/ru'),
  de: () => import('./metaCopy/de'),
  ja: () => import('./metaCopy/ja'),
  vi: () => import('./metaCopy/vi'),
  tr: () => import('./metaCopy/tr'),
  ko: () => import('./metaCopy/ko'),
  zh: () => import('./metaCopy/zh'),
  th: () => import('./metaCopy/th'),
  fa: () => import('./metaCopy/fa'),
  tl: () => import('./metaCopy/tl'),
  sw: () => import('./metaCopy/sw'),
  pa: () => import('./metaCopy/pa'),
  ps: () => import('./metaCopy/ps'),
  sd: () => import('./metaCopy/sd'),
  ms: () => import('./metaCopy/ms'),
  it: () => import('./metaCopy/it'),
  nl: () => import('./metaCopy/nl'),
  pl: () => import('./metaCopy/pl'),
  uk: () => import('./metaCopy/uk'),
  ta: () => import('./metaCopy/ta'),
  te: () => import('./metaCopy/te'),
};

const cache = new Map<TrustI18nLang, MetaCopy>();
const pending = new Map<TrustI18nLang, Promise<MetaCopy | null>>();

export function getMetaCopy(lang: Lang): MetaCopy | null {
  return isTrustI18nLang(lang) ? (cache.get(lang) ?? null) : null;
}

export function loadMetaCopy(lang: Lang): Promise<MetaCopy | null> {
  if (!isTrustI18nLang(lang)) return Promise.resolve(null);
  const hit = cache.get(lang);
  if (hit) return Promise.resolve(hit);
  const inFlight = pending.get(lang);
  if (inFlight) return inFlight;
  const promise = LOADERS[lang]()
    .then((mod) => {
      cache.set(lang, mod.META_COPY);
      pending.delete(lang);
      return mod.META_COPY;
    })
    .catch(() => {
      // Chunk failed (stale deploy / network): callers keep the
      // prerendered head and English fallbacks; a later navigation
      // retries because the pending entry is cleared.
      pending.delete(lang);
      return null;
    });
  pending.set(lang, promise);
  return promise;
}
