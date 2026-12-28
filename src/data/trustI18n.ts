// Twenty-eight-language trust + guide meta, assembled at build time from
// the per-language files in src/data/metaCopy/ (DEC-165 split).
// Hand-translated titles/descriptions for every slug in
// trustPages.ts; long body sections live in trustSections*.ts
// (lazy-loaded by TrustPage, statically imported by the prerender).
// scripts/prerender.ts asserts every slug has meta + sections in
// all twenty-eight languages before opening them to indexing.
//
// Runtime code must NOT import this aggregate (it would pull all
// twenty-eight languages into the entry bundle); use
// src/data/metaI18n.ts loadMetaCopy()/getMetaCopy() instead.
import type { Lang } from './benchData';
import {
  TRUST_I18N_LANGS,
  isTrustI18nLang,
  type MetaCopy,
  type TrustI18nLang,
} from './metaI18n';
import type { TrustPage, TrustPageSlug } from './trustPages';
import { META_COPY as META_ES } from './metaCopy/es';
import { META_COPY as META_HI } from './metaCopy/hi';
import { META_COPY as META_BN } from './metaCopy/bn';
import { META_COPY as META_AR } from './metaCopy/ar';
import { META_COPY as META_FR } from './metaCopy/fr';
import { META_COPY as META_PT } from './metaCopy/pt';
import { META_COPY as META_ID } from './metaCopy/id';
import { META_COPY as META_RU } from './metaCopy/ru';
import { META_COPY as META_DE } from './metaCopy/de';
import { META_COPY as META_JA } from './metaCopy/ja';
import { META_COPY as META_VI } from './metaCopy/vi';
import { META_COPY as META_TR } from './metaCopy/tr';
import { META_COPY as META_KO } from './metaCopy/ko';
import { META_COPY as META_ZH } from './metaCopy/zh';
import { META_COPY as META_TH } from './metaCopy/th';
import { META_COPY as META_FA } from './metaCopy/fa';
import { META_COPY as META_TL } from './metaCopy/tl';
import { META_COPY as META_SW } from './metaCopy/sw';
import { META_COPY as META_PA } from './metaCopy/pa';
import { META_COPY as META_PS } from './metaCopy/ps';
import { META_COPY as META_SD } from './metaCopy/sd';
import { META_COPY as META_MS } from './metaCopy/ms';
import { META_COPY as META_IT } from './metaCopy/it';
import { META_COPY as META_NL } from './metaCopy/nl';
import { META_COPY as META_PL } from './metaCopy/pl';
import { META_COPY as META_UK } from './metaCopy/uk';
import { META_COPY as META_TA } from './metaCopy/ta';
import { META_COPY as META_TE } from './metaCopy/te';

export const META_COPY_BY_LANG: Record<TrustI18nLang, MetaCopy> = {
  es: META_ES,
  hi: META_HI,
  bn: META_BN,
  ar: META_AR,
  fr: META_FR,
  pt: META_PT,
  id: META_ID,
  ru: META_RU,
  de: META_DE,
  ja: META_JA,
  vi: META_VI,
  tr: META_TR,
  ko: META_KO,
  zh: META_ZH,
  th: META_TH,
  fa: META_FA,
  tl: META_TL,
  sw: META_SW,
  pa: META_PA,
  ps: META_PS,
  sd: META_SD,
  ms: META_MS,
  it: META_IT,
  nl: META_NL,
  pl: META_PL,
  uk: META_UK,
  ta: META_TA,
  te: META_TE,
};

export { TRUST_I18N_LANGS, isTrustI18nLang };
export type { TrustI18nLang };

export interface TrustMetaI18n {
  title: string;
  description: string;
}

export const TRUST_META_I18N: Record<
  TrustPageSlug,
  Record<TrustI18nLang, TrustMetaI18n>
> = Object.fromEntries(
  (Object.keys(META_ES.trust) as TrustPageSlug[]).map((slug) => [
    slug,
    Object.fromEntries(
      TRUST_I18N_LANGS.map((lang) => [lang, META_COPY_BY_LANG[lang].trust[slug]]),
    ),
  ]),
) as Record<TrustPageSlug, Record<TrustI18nLang, TrustMetaI18n>>;

export function trustTitle(page: TrustPage, lang: Lang): string {
  if (lang === 'ur') return page.titleUr;
  if (isTrustI18nLang(lang)) return TRUST_META_I18N[page.slug][lang].title;
  return page.titleEn;
}

export function trustDescription(page: TrustPage, lang: Lang): string {
  if (lang === 'ur') return page.descriptionUr;
  if (isTrustI18nLang(lang)) return TRUST_META_I18N[page.slug][lang].description;
  return page.descriptionEn;
}
