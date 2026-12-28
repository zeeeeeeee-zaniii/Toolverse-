// Twenty-eight-language homepage meta + category-hub names/templates,
// assembled at build time from src/data/metaCopy/ (DEC-165 split).
// Homepage runtime UI copy already lives in UI_COPY (benchData);
// this is the keyword title/description/heading the prerender emits
// (EN/UR equivalents are inline in scripts/prerender.ts). Category
// names are the clean (no EN parenthetical) names for the 12
// category hubs that contain priority tools.
//
// Runtime code must NOT import this aggregate (all twenty-eight
// languages would enter the entry bundle); App.tsx loads the active
// language via src/data/metaI18n.ts instead.
import {
  TRUST_I18N_LANGS,
  fillMetaTemplate,
  type MetaCopy,
  type TrustI18nLang,
} from './metaI18n';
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

export const HOME_META_I18N: Record<
  TrustI18nLang,
  { title: string; description: string; heading: string }
> = Object.fromEntries(
  TRUST_I18N_LANGS.map((lang) => [lang, META_COPY_BY_LANG[lang].home]),
) as Record<TrustI18nLang, { title: string; description: string; heading: string }>;

/** Category slug -> clean category name in each opened language. */
export const CATEGORY_NAMES_I18N: Record<string, Record<TrustI18nLang, string>> =
  Object.fromEntries(
    Object.keys(META_ES.categories).map((slug) => [
      slug,
      Object.fromEntries(
        TRUST_I18N_LANGS.map((lang) => [lang, META_COPY_BY_LANG[lang].categories[slug]]),
      ),
    ]),
  ) as Record<string, Record<TrustI18nLang, string>>;

/** Category-hub summary template (prerender; runtime fills the same template). */
export function categorySummaryI18n(
  lang: TrustI18nLang,
  name: string,
  total: number,
): string {
  return fillMetaTemplate(META_COPY_BY_LANG[lang].categorySummary, name, total);
}

/** Category-hub SEO title template (prerender; runtime fills the same template). */
export function categorySeoTitleI18n(lang: TrustI18nLang, name: string): string {
  return fillMetaTemplate(META_COPY_BY_LANG[lang].categorySeoTitle, name);
}

/** "Popular <category>" heading for the category hub tool list. */
export function categoryPopularHeadingI18n(
  lang: TrustI18nLang,
  name: string,
): string {
  return fillMetaTemplate(META_COPY_BY_LANG[lang].categoryPopularHeading, name);
}

export const CATEGORY_POPULAR_DESCRIPTION_I18N: Record<TrustI18nLang, string> =
  Object.fromEntries(
    TRUST_I18N_LANGS.map((lang) => [
      lang,
      META_COPY_BY_LANG[lang].categoryPopularDescription,
    ]),
  ) as Record<TrustI18nLang, string>;
