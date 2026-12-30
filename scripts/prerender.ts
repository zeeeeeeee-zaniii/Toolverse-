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
  FORM_PHOTO_HUB_CATEGORY,
  FORM_PHOTO_HUB_KEYWORDS,
  FORM_PHOTO_HUB_SECTIONS,
  FORM_PHOTO_HUB_SEO_DESCRIPTION,
  FORM_PHOTO_HUB_SEO_TITLE,
  FORM_PHOTO_HUB_SUMMARY,
  FORM_PHOTO_HUB_TITLE,
  FORM_PHOTO_HUB_VIEW,
} from '../src/data/formPhotoHub.ts';
import {
  INVOICE_HUB_CATEGORY,
  INVOICE_HUB_KEYWORDS,
  INVOICE_HUB_SECTIONS,
  INVOICE_HUB_SEO_DESCRIPTION,
  INVOICE_HUB_SEO_TITLE,
  INVOICE_HUB_SUMMARY,
  INVOICE_HUB_TITLE,
  INVOICE_HUB_VIEW,
} from '../src/data/invoiceHub.ts';
import { TRUST_PAGES, TRUST_PAGES_UPDATED } from '../src/data/trustPages.ts';
import {
  TRUST_I18N_LANGS,
  TRUST_META_I18N,
  isTrustI18nLang,
} from '../src/data/trustI18n.ts';
import { TRUST_SECTIONS_ES } from '../src/data/trustSectionsEs.ts';
import { TRUST_SECTIONS_HI } from '../src/data/trustSectionsHi.ts';
import { TRUST_SECTIONS_BN } from '../src/data/trustSectionsBn.ts';
import { TRUST_SECTIONS_AR } from '../src/data/trustSectionsAr.ts';
import { TRUST_SECTIONS_FR } from '../src/data/trustSectionsFr.ts';
import { TRUST_SECTIONS_PT } from '../src/data/trustSectionsPt.ts';
import { TRUST_SECTIONS_ID } from '../src/data/trustSectionsId.ts';
import { TRUST_SECTIONS_RU } from '../src/data/trustSectionsRu.ts';
import { TRUST_SECTIONS_DE } from '../src/data/trustSectionsDe.ts';
import { TRUST_SECTIONS_JA } from '../src/data/trustSectionsJa.ts';
import { TRUST_SECTIONS_VI } from '../src/data/trustSectionsVi.ts';
import { TRUST_SECTIONS_TR } from '../src/data/trustSectionsTr.ts';
import { TRUST_SECTIONS_KO } from '../src/data/trustSectionsKo.ts';
import { TRUST_SECTIONS_ZH } from '../src/data/trustSectionsZh.ts';
import { TRUST_SECTIONS_TH } from '../src/data/trustSectionsTh.ts';
import { TRUST_SECTIONS_FA } from '../src/data/trustSectionsFa.ts';
import { TRUST_SECTIONS_TL } from '../src/data/trustSectionsTl.ts';
import { TRUST_SECTIONS_SW } from '../src/data/trustSectionsSw.ts';
import { TRUST_SECTIONS_PA } from '../src/data/trustSectionsPa.ts';
import { TRUST_SECTIONS_PS } from '../src/data/trustSectionsPs.ts';
import { TRUST_SECTIONS_SD } from '../src/data/trustSectionsSd.ts';
import { TRUST_SECTIONS_MS } from '../src/data/trustSectionsMs.ts';
import { TRUST_SECTIONS_IT } from '../src/data/trustSectionsIt.ts';
import { TRUST_SECTIONS_NL } from '../src/data/trustSectionsNl.ts';
import { TRUST_SECTIONS_PL } from '../src/data/trustSectionsPl.ts';
import { TRUST_SECTIONS_UK } from '../src/data/trustSectionsUk.ts';
import { TRUST_SECTIONS_TA } from '../src/data/trustSectionsTa.ts';
import { TRUST_SECTIONS_TE } from '../src/data/trustSectionsTe.ts';
import { INDEXED_CATEGORY_SLUGS } from '../src/data/indexedNonToolViews.ts';
import { UR_TOOL_TITLES } from '../src/data/urToolTitles.ts';
import {
  FORM_PHOTO_HUB_SEO_EN_UR,
  INVOICE_HUB_SEO_EN_UR,
} from '../src/data/hubTypes.ts';
import {
  CATEGORY_NAMES_I18N,
  CATEGORY_POPULAR_DESCRIPTION_I18N,
  HOME_META_I18N,
  categoryPopularHeadingI18n,
  categorySeoTitleI18n,
  categorySummaryI18n,
} from '../src/data/homeCategoryI18n.ts';

// Twenty-eight-language home/hub/trust batches (es/hi/bn/ar/fr/pt/
// id/ru/de/ja/vi/tr/ko/zh/th/fa/tl/sw/pa/ps/sd/ms/it/nl/pl/uk/ta/te):
// home,
// hubs, category hubs and trust/guide
// pages are index-open in these languages only because their copy is
// hand-translated. Guard the completeness the indexing promise rests
// on: every trust/guide slug needs meta + sections in all twenty-eight
// languages, with the same section count as the
// English source, or the build fails instead of opening a page with
// English body copy under a translated title.
const TRUST_SECTIONS_I18N = {
  es: TRUST_SECTIONS_ES,
  hi: TRUST_SECTIONS_HI,
  bn: TRUST_SECTIONS_BN,
  ar: TRUST_SECTIONS_AR,
  fr: TRUST_SECTIONS_FR,
  pt: TRUST_SECTIONS_PT,
  id: TRUST_SECTIONS_ID,
  ru: TRUST_SECTIONS_RU,
  de: TRUST_SECTIONS_DE,
  ja: TRUST_SECTIONS_JA,
  vi: TRUST_SECTIONS_VI,
  tr: TRUST_SECTIONS_TR,
  ko: TRUST_SECTIONS_KO,
  zh: TRUST_SECTIONS_ZH,
  th: TRUST_SECTIONS_TH,
  fa: TRUST_SECTIONS_FA,
  tl: TRUST_SECTIONS_TL,
  sw: TRUST_SECTIONS_SW,
  pa: TRUST_SECTIONS_PA,
  ps: TRUST_SECTIONS_PS,
  sd: TRUST_SECTIONS_SD,
  ms: TRUST_SECTIONS_MS,
  it: TRUST_SECTIONS_IT,
  nl: TRUST_SECTIONS_NL,
  pl: TRUST_SECTIONS_PL,
  uk: TRUST_SECTIONS_UK,
  ta: TRUST_SECTIONS_TA,
  te: TRUST_SECTIONS_TE,
} as const;
for (const page of TRUST_PAGES) {
  for (const lang of TRUST_I18N_LANGS) {
    const meta = TRUST_META_I18N[page.slug]?.[lang];
    const sections = TRUST_SECTIONS_I18N[lang][page.slug];
    if (!meta?.title || !meta?.description || !sections?.length) {
      throw new Error(`[prerender] trust i18n missing: ${lang}/${page.slug}`);
    }
    if (sections.length !== page.sectionsEn.length) {
      throw new Error(
        `[prerender] trust i18n section count drift: ${lang}/${page.slug} ` +
          `${sections.length} != en ${page.sectionsEn.length}`,
      );
    }
    for (const sec of sections) {
      if (!sec.heading || !sec.body.length || sec.body.some((b) => !b.trim())) {
        throw new Error(`[prerender] trust i18n empty section: ${lang}/${page.slug}`);
      }
    }
  }
}
// DEC-165: home/category/hub meta completeness for the same twenty-eight
// languages, the runtime category-slug list matching the assembled
// category names, and the entry bundle's EN/UR hub SEO strings
// matching the prerender aggregates — drift fails the build instead
// of opening a page with English copy or a stale runtime head.
for (const lang of TRUST_I18N_LANGS) {
  const home = HOME_META_I18N[lang];
  if (!home?.title || !home?.description || !home?.heading) {
    throw new Error(`[prerender] home meta missing: ${lang}`);
  }
  for (const slug of INDEXED_CATEGORY_SLUGS) {
    if (!CATEGORY_NAMES_I18N[slug]?.[lang]) {
      throw new Error(`[prerender] category name missing: ${lang}/${slug}`);
    }
  }
  for (const [label, text] of [
    ['form-photo title', FORM_PHOTO_HUB_TITLE[lang]],
    ['form-photo summary', FORM_PHOTO_HUB_SUMMARY[lang]],
    ['form-photo seo title', FORM_PHOTO_HUB_SEO_TITLE[lang]],
    ['form-photo seo description', FORM_PHOTO_HUB_SEO_DESCRIPTION[lang]],
    ['form-photo keywords', FORM_PHOTO_HUB_KEYWORDS[lang]],
    ['form-photo category', FORM_PHOTO_HUB_CATEGORY[lang]],
    ['invoice title', INVOICE_HUB_TITLE[lang]],
    ['invoice summary', INVOICE_HUB_SUMMARY[lang]],
    ['invoice seo title', INVOICE_HUB_SEO_TITLE[lang]],
    ['invoice seo description', INVOICE_HUB_SEO_DESCRIPTION[lang]],
    ['invoice keywords', INVOICE_HUB_KEYWORDS[lang]],
    ['invoice category', INVOICE_HUB_CATEGORY[lang]],
  ] as const) {
    if (!text?.trim()) throw new Error(`[prerender] hub meta missing: ${lang}/${label}`);
  }
  for (const section of [...FORM_PHOTO_HUB_SECTIONS, ...INVOICE_HUB_SECTIONS]) {
    if (!section.heading[lang]?.trim() || !section.description[lang]?.trim()) {
      throw new Error(`[prerender] hub section missing: ${lang}/${section.id}`);
    }
  }
}
if (
  JSON.stringify([...INDEXED_CATEGORY_SLUGS].sort())
  !== JSON.stringify(Object.keys(CATEGORY_NAMES_I18N).sort())
) {
  throw new Error('[prerender] indexed category slug list drift vs CATEGORY_NAMES_I18N');
}
if (
  FORM_PHOTO_HUB_SEO_TITLE.en !== FORM_PHOTO_HUB_SEO_EN_UR.title.en
  || FORM_PHOTO_HUB_SEO_TITLE.ur !== FORM_PHOTO_HUB_SEO_EN_UR.title.ur
  || FORM_PHOTO_HUB_SEO_DESCRIPTION.en !== FORM_PHOTO_HUB_SEO_EN_UR.description.en
  || FORM_PHOTO_HUB_SEO_DESCRIPTION.ur !== FORM_PHOTO_HUB_SEO_EN_UR.description.ur
  || INVOICE_HUB_SEO_TITLE.en !== INVOICE_HUB_SEO_EN_UR.title.en
  || INVOICE_HUB_SEO_TITLE.ur !== INVOICE_HUB_SEO_EN_UR.title.ur
  || INVOICE_HUB_SEO_DESCRIPTION.en !== INVOICE_HUB_SEO_EN_UR.description.en
  || INVOICE_HUB_SEO_DESCRIPTION.ur !== INVOICE_HUB_SEO_EN_UR.description.ur
) {
  throw new Error('[prerender] hub EN/UR SEO drift vs hubTypes runtime copy');
}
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
import {
  CALCULATOR_METHOD_FR,
  CATEGORY_GUIDANCE_FR,
  TOOL_CONTENT_FR,
} from '../src/data/toolContentFr.ts';
import { FR_INDEXED_TOOL_SLUGS } from '../src/data/frIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_PT,
  CATEGORY_GUIDANCE_PT,
  TOOL_CONTENT_PT,
} from '../src/data/toolContentPt.ts';
import { PT_INDEXED_TOOL_SLUGS } from '../src/data/ptIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_ID,
  CATEGORY_GUIDANCE_ID,
  TOOL_CONTENT_ID,
} from '../src/data/toolContentId.ts';
import { ID_INDEXED_TOOL_SLUGS } from '../src/data/idIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_RU,
  CATEGORY_GUIDANCE_RU,
  TOOL_CONTENT_RU,
} from '../src/data/toolContentRu.ts';
import { RU_INDEXED_TOOL_SLUGS } from '../src/data/ruIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_DE,
  CATEGORY_GUIDANCE_DE,
  TOOL_CONTENT_DE,
} from '../src/data/toolContentDe.ts';
import { DE_INDEXED_TOOL_SLUGS } from '../src/data/deIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_JA,
  CATEGORY_GUIDANCE_JA,
  TOOL_CONTENT_JA,
} from '../src/data/toolContentJa.ts';
import { JA_INDEXED_TOOL_SLUGS } from '../src/data/jaIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_VI,
  CATEGORY_GUIDANCE_VI,
  TOOL_CONTENT_VI,
} from '../src/data/toolContentVi.ts';
import { VI_INDEXED_TOOL_SLUGS } from '../src/data/viIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_TR,
  CATEGORY_GUIDANCE_TR,
  TOOL_CONTENT_TR,
} from '../src/data/toolContentTr.ts';
import { TR_INDEXED_TOOL_SLUGS } from '../src/data/trIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_KO,
  CATEGORY_GUIDANCE_KO,
  TOOL_CONTENT_KO,
} from '../src/data/toolContentKo.ts';
import { KO_INDEXED_TOOL_SLUGS } from '../src/data/koIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_ZH,
  CATEGORY_GUIDANCE_ZH,
  TOOL_CONTENT_ZH,
} from '../src/data/toolContentZh.ts';
import { ZH_INDEXED_TOOL_SLUGS } from '../src/data/zhIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_TH,
  CATEGORY_GUIDANCE_TH,
  TOOL_CONTENT_TH,
} from '../src/data/toolContentTh.ts';
import { TH_INDEXED_TOOL_SLUGS } from '../src/data/thIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_FA,
  CATEGORY_GUIDANCE_FA,
  TOOL_CONTENT_FA,
} from '../src/data/toolContentFa.ts';
import { FA_INDEXED_TOOL_SLUGS } from '../src/data/faIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_TL,
  CATEGORY_GUIDANCE_TL,
  TOOL_CONTENT_TL,
} from '../src/data/toolContentTl.ts';
import { TL_INDEXED_TOOL_SLUGS } from '../src/data/tlIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_SW,
  CATEGORY_GUIDANCE_SW,
  TOOL_CONTENT_SW,
} from '../src/data/toolContentSw.ts';
import { SW_INDEXED_TOOL_SLUGS } from '../src/data/swIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_PA,
  CATEGORY_GUIDANCE_PA,
  TOOL_CONTENT_PA,
} from '../src/data/toolContentPa.ts';
import { PA_INDEXED_TOOL_SLUGS } from '../src/data/paIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_PS,
  CATEGORY_GUIDANCE_PS,
  TOOL_CONTENT_PS,
} from '../src/data/toolContentPs.ts';
import { PS_INDEXED_TOOL_SLUGS } from '../src/data/psIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_SD,
  CATEGORY_GUIDANCE_SD,
  TOOL_CONTENT_SD,
} from '../src/data/toolContentSd.ts';
import { SD_INDEXED_TOOL_SLUGS } from '../src/data/sdIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_MS,
  CATEGORY_GUIDANCE_MS,
  TOOL_CONTENT_MS,
} from '../src/data/toolContentMs.ts';
import { MS_INDEXED_TOOL_SLUGS } from '../src/data/msIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_IT,
  CATEGORY_GUIDANCE_IT,
  TOOL_CONTENT_IT,
} from '../src/data/toolContentIt.ts';
import { IT_INDEXED_TOOL_SLUGS } from '../src/data/itIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_NL,
  CATEGORY_GUIDANCE_NL,
  TOOL_CONTENT_NL,
} from '../src/data/toolContentNl.ts';
import { NL_INDEXED_TOOL_SLUGS } from '../src/data/nlIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_PL,
  CATEGORY_GUIDANCE_PL,
  TOOL_CONTENT_PL,
} from '../src/data/toolContentPl.ts';
import { PL_INDEXED_TOOL_SLUGS } from '../src/data/plIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_UK,
  CATEGORY_GUIDANCE_UK,
  TOOL_CONTENT_UK,
} from '../src/data/toolContentUk.ts';
import { UK_INDEXED_TOOL_SLUGS } from '../src/data/ukIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_TA,
  CATEGORY_GUIDANCE_TA,
  TOOL_CONTENT_TA,
} from '../src/data/toolContentTa.ts';
import { TA_INDEXED_TOOL_SLUGS } from '../src/data/taIndexedSlugs.ts';
import {
  CALCULATOR_METHOD_TE,
  CATEGORY_GUIDANCE_TE,
  TOOL_CONTENT_TE,
} from '../src/data/toolContentTe.ts';
import { TE_INDEXED_TOOL_SLUGS } from '../src/data/teIndexedSlugs.ts';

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
// French indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_FR),
    ...Object.keys(CALCULATOR_METHOD_FR),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !FR_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...FR_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] FR indexed slug drift: ${drift.join(', ')}`);
  }
}
// Portuguese indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_PT),
    ...Object.keys(CALCULATOR_METHOD_PT),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !PT_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...PT_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] PT indexed slug drift: ${drift.join(', ')}`);
  }
}
// Indonesian indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_ID),
    ...Object.keys(CALCULATOR_METHOD_ID),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !ID_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...ID_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] ID indexed slug drift: ${drift.join(', ')}`);
  }
}
// Russian indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_RU),
    ...Object.keys(CALCULATOR_METHOD_RU),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !RU_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...RU_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] RU indexed slug drift: ${drift.join(', ')}`);
  }
}
// German indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_DE),
    ...Object.keys(CALCULATOR_METHOD_DE),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !DE_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...DE_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] DE indexed slug drift: ${drift.join(', ')}`);
  }
}
// Japanese indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_JA),
    ...Object.keys(CALCULATOR_METHOD_JA),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !JA_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...JA_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] JA indexed slug drift: ${drift.join(', ')}`);
  }
}
// Vietnamese indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_VI),
    ...Object.keys(CALCULATOR_METHOD_VI),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !VI_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...VI_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] VI indexed slug drift: ${drift.join(', ')}`);
  }
}
// Turkish indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_TR),
    ...Object.keys(CALCULATOR_METHOD_TR),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !TR_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...TR_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] TR indexed slug drift: ${drift.join(', ')}`);
  }
}
// Korean indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_KO),
    ...Object.keys(CALCULATOR_METHOD_KO),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !KO_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...KO_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] KO indexed slug drift: ${drift.join(', ')}`);
  }
}
// Chinese indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_ZH),
    ...Object.keys(CALCULATOR_METHOD_ZH),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !ZH_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...ZH_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] ZH indexed slug drift: ${drift.join(', ')}`);
  }
}
// Thai indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_TH),
    ...Object.keys(CALCULATOR_METHOD_TH),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !TH_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...TH_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] TH indexed slug drift: ${drift.join(', ')}`);
  }
}
// Persian indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_FA),
    ...Object.keys(CALCULATOR_METHOD_FA),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !FA_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...FA_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] FA indexed slug drift: ${drift.join(', ')}`);
  }
}
// Tagalog indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_TL),
    ...Object.keys(CALCULATOR_METHOD_TL),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !TL_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...TL_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] TL indexed slug drift: ${drift.join(', ')}`);
  }
}
// Swahili indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_SW),
    ...Object.keys(CALCULATOR_METHOD_SW),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !SW_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...SW_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] SW indexed slug drift: ${drift.join(', ')}`);
  }
}
// Punjabi indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_PA),
    ...Object.keys(CALCULATOR_METHOD_PA),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !PA_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...PA_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] PA indexed slug drift: ${drift.join(', ')}`);
  }
}
// Pashto indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_PS),
    ...Object.keys(CALCULATOR_METHOD_PS),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !PS_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...PS_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] PS indexed slug drift: ${drift.join(', ')}`);
  }
}
// Sindhi indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_SD),
    ...Object.keys(CALCULATOR_METHOD_SD),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !SD_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...SD_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] SD indexed slug drift: ${drift.join(', ')}`);
  }
}
// Malay indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_MS),
    ...Object.keys(CALCULATOR_METHOD_MS),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !MS_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...MS_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] MS indexed slug drift: ${drift.join(', ')}`);
  }
}
// Italian indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_IT),
    ...Object.keys(CALCULATOR_METHOD_IT),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !IT_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...IT_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] IT indexed slug drift: ${drift.join(', ')}`);
  }
}
// Dutch indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_NL),
    ...Object.keys(CALCULATOR_METHOD_NL),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !NL_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...NL_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] NL indexed slug drift: ${drift.join(', ')}`);
  }
}
// Polish indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_PL),
    ...Object.keys(CALCULATOR_METHOD_PL),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !PL_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...PL_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] PL indexed slug drift: ${drift.join(', ')}`);
  }
}
// Ukrainian indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_UK),
    ...Object.keys(CALCULATOR_METHOD_UK),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !UK_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...UK_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] UK indexed slug drift: ${drift.join(', ')}`);
  }
}
// Tamil indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_TA),
    ...Object.keys(CALCULATOR_METHOD_TA),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !TA_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...TA_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] TA indexed slug drift: ${drift.join(', ')}`);
  }
}
// Telugu indexing tier guard: same exact-match assert as Spanish above.
{
  const translated = new Set([
    ...Object.keys(TOOL_CONTENT_TE),
    ...Object.keys(CALCULATOR_METHOD_TE),
  ]);
  const drift = [
    ...[...translated].filter((slug) => !TE_INDEXED_TOOL_SLUGS.has(slug)),
    ...[...TE_INDEXED_TOOL_SLUGS].filter((slug) => !translated.has(slug)),
  ];
  if (drift.length) {
    throw new Error(`[prerender] TE indexed slug drift: ${drift.join(', ')}`);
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
  keywordsOverride?: LocalizedText;
  isHub?: boolean;
  /** DEC-140 trust page body (Privacy/About/Terms/Contact/DMCA). */
  bodySections?: Array<{ heading: string; body: string[] }>;
  bodySectionsUr?: Array<{ heading: string; body: string[] }>;
  categorySlug?: string;
  hubSections?: Array<{
    heading: LocalizedText;
    description: LocalizedText;
    tools: PrerenderPage[];
    /** DEC-194: complete A-Z list stays visible; schema keeps Popular only. */
    excludeFromSchema?: boolean;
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
function toolKeywords(page: PrerenderPage, lang: Lang): string {
  if (page.keywordsOverride) return loc(page.keywordsOverride, lang);
  if (page.isHome || !page.slug) return '';
  // Trust/guide and category-hub pages opened in the twenty-eight i18n langs get
  // keywords from their translated title, not the English slug set.
  if (isTrustI18nLang(lang) && (page.bodySections || page.isHub)) {
    return `${cleanTitle(loc(page.title, lang))}, ToolKoraHub`;
  }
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
    // All twenty-eight i18n languages are trust-i18n languages now,
    // so HOME_META_I18N covers every remaining locale.
    return HOME_META_I18N[lang].title;
  }
  // Spanish/Hindi/Bengali/Arabic/French/Portuguese/Indonesian/Russian/
  // German/Japanese/Vietnamese/Turkish/Korean/Chinese/Thai/Persian/
  // Tagalog/Swahili/Punjabi/Pashto/Sindhi/Malay/Italian/Dutch/Polish/Ukrainian/Tamil/Telugu indexed tools:
  // seoTitle/seoDescription strings are not in the reviewed layer
  // (core ones machine-translate into word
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
  // French indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'fr' && page.slug && FR_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Gratuit en ligne — ToolKoraHub`;
  }
  // Portuguese indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'pt' && page.slug && PT_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Grátis on-line — ToolKoraHub`;
  }
  // Indonesian indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'id' && page.slug && ID_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Gratis online — ToolKoraHub`;
  }
  // Russian indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'ru' && page.slug && RU_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Бесплатно онлайн — ToolKoraHub`;
  }
  // German indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'de' && page.slug && DE_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Kostenlos online — ToolKoraHub`;
  }
  // Japanese indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'ja' && page.slug && JA_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — 無料オンライン — ToolKoraHub`;
  }
  // Vietnamese indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'vi' && page.slug && VI_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Miễn phí trực tuyến — ToolKoraHub`;
  }
  // Turkish indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'tr' && page.slug && TR_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Ücretsiz çevrimiçi — ToolKoraHub`;
  }
  // Korean indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'ko' && page.slug && KO_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — 무료 온라인 — ToolKoraHub`;
  }
  // Chinese indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'zh' && page.slug && ZH_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — 免费在线 — ToolKoraHub`;
  }
  // Thai indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'th' && page.slug && TH_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — ฟรีออนไลน์ — ToolKoraHub`;
  }
  // Persian indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'fa' && page.slug && FA_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — رایگان و آنلاین — ToolKoraHub`;
  }
  // Tagalog indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'tl' && page.slug && TL_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Libreng online — ToolKoraHub`;
  }
  // Swahili indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'sw' && page.slug && SW_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Bure mtandaoni — ToolKoraHub`;
  }
  // Punjabi indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'pa' && page.slug && PA_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — مفت آن لائن — ToolKoraHub`;
  }
  // Pashto indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'ps' && page.slug && PS_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — وړیا آنلاین — ToolKoraHub`;
  }
  // Sindhi indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'sd' && page.slug && SD_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — مفت آن لائن — ToolKoraHub`;
  }
  // Malay indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'ms' && page.slug && MS_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Percuma dalam talian — ToolKoraHub`;
  }
  // Italian indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'it' && page.slug && IT_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Gratis online — ToolKoraHub`;
  }
  // Dutch indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'nl' && page.slug && NL_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Gratis online — ToolKoraHub`;
  }
  // Polish indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'pl' && page.slug && PL_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Bezpłatnie online — ToolKoraHub`;
  }
  // Ukrainian indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'uk' && page.slug && UK_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — Безкоштовно онлайн — ToolKoraHub`;
  }
  // Tamil indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'ta' && page.slug && TA_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — இலவச ஆன்லைன் — ToolKoraHub`;
  }
  // Telugu indexed tools: same reviewed title/summary rule as Spanish.
  if (lang === 'te' && page.slug && TE_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return `${cleanTitle(loc(page.title, lang))} — ఉచితంగా ఆన్‌లైన్ — ToolKoraHub`;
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
    // Trust pages are not tools: "Privacy Policy Online Free — No Login"
    // reads templated. Clean brand title instead.
    if (
      page.bodySections ||
      (page.slug && ['privacy', 'about', 'terms', 'contact', 'dmca'].includes(page.slug))
    ) {
      // DEC-191: guides/trust are articles, not tools — the tool suffix
      // pushed guide titles past 100 chars and read templated.
      return name.includes('ToolKoraHub') ? name : `${name} | ToolKoraHub`;
    }
    return `${name} Online Free — No Login | ToolKoraHub`;
  }
  return `${raw} — ${UI_COPY[lang].brand}`;
}

function pageDescription(page: PrerenderPage, lang: Lang): string {
  if (page.isHome) {
    if (lang === 'en') return 'Free online PDF merger, image compressor, passport photo maker, invoice generator and word counter. No login; tools run in your browser and your files are not uploaded. Urdu-first, 30 languages.';
    if (lang === 'ur') return 'مفت آن لائن PDF مرجر، تصویر کمپریسر، پاسپورٹ فوٹو میکر، انوائس جنریٹر اور ورڈ کاؤنٹر۔ بغیر لاگ ان؛ ٹولز براؤزر میں چلتے ہیں اور فائلیں اپلوڈ نہیں ہوتیں۔ اردو سب سے پہلے، 30 زبانیں۔';
    return HOME_META_I18N[lang].description;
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
  if (lang === 'fr' && page.slug && FR_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'pt' && page.slug && PT_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'id' && page.slug && ID_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'ru' && page.slug && RU_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'de' && page.slug && DE_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'ja' && page.slug && JA_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'vi' && page.slug && VI_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'tr' && page.slug && TR_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'ko' && page.slug && KO_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'zh' && page.slug && ZH_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'th' && page.slug && TH_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'fa' && page.slug && FA_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'tl' && page.slug && TL_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'sw' && page.slug && SW_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'pa' && page.slug && PA_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'ps' && page.slug && PS_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'sd' && page.slug && SD_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'ms' && page.slug && MS_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'it' && page.slug && IT_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'nl' && page.slug && NL_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'pl' && page.slug && PL_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'uk' && page.slug && UK_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'ta' && page.slug && TA_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  if (lang === 'te' && page.slug && TE_INDEXED_TOOL_SLUGS.has(page.slug)) {
    return loc(page.summary, lang);
  }
  const seo = page.seoDescription ? loc(page.seoDescription, lang) : '';
  const base = seo || loc(page.summary, lang);
  if (lang === 'en' && !/no login/i.test(base)) {
    return `${base.replace(/\.?\s*$/, '.')} Free online, no login, in your browser.`;
  }
  return base;
}

function howToLine(page: PrerenderPage, lang: Lang): string {
  // DEC-140 (F-41): the old generic "add your file or text" line was
  // wrong for calculators/counters. Wording now follows the category.
  // Twenty-eight i18n languages are hand-translated (home/hub/trust
  // batches) so hub pages opened to indexing carry no English copy.
  const cat = (page.category?.en ?? '').toLowerCase();
  const fileTool = /pdf|image|photo|file|video|audio/.test(cat);
  const calculatorTool = /calculator/.test(cat) || /calculator|unit-converter/.test(page.slug ?? '');
  const text = fileTool
    ? tr(
      lang,
      'How to use: choose your file, pick the options, and download the result. The file is processed in your browser and is not uploaded. Free, no login. Keep your original file; editing can change signatures, bookmarks or metadata.',
      {
        ur: 'طریقہ: فائل منتخب کریں، اختیارات چنیں اور نتیجہ ڈاؤن لوڈ کریں۔ فائل آپ کے براؤزر میں پراسیس ہوتی ہے اور اپلوڈ نہیں ہوتی۔ مفت، بغیر لاگ ان۔ اصل فائل اپنے پاس رکھیں؛ تبدیلی سے دستخط، بک مارک یا میٹا ڈیٹا بدل سکتا ہے۔',
        es: 'Cómo usarlo: elige tu archivo, selecciona las opciones y descarga el resultado. El archivo se procesa en tu navegador y no se sube. Gratis, sin registro. Guarda tu archivo original; la edición puede cambiar firmas, marcadores o metadatos.',
        hi: 'तरीका: अपनी फ़ाइल चुनें, विकल्प चुनें और परिणाम डाउनलोड करें। फ़ाइल आपके ब्राउज़र में प्रोसेस होती है और अपलोड नहीं होती। मुफ़्त, बिना लॉगिन। मूल फ़ाइल अपने पास रखें; बदलाव से हस्ताक्षर, बुकमार्क या मेटाडेटा बदल सकता है।',
        bn: 'উপায়: আপনার ফাইল বেছে নিন, বিকল্প বেছে ফলাফল ডাউনলোড করুন। ফাইল আপনার ব্রাউজারে প্রসেস হয় এবং আপলোড হয় না। ফ্রি, লগইন ছাড়াই। মূল ফাইল নিজের কাছে রাখুন; পরিবর্তনে স্বাক্ষর, বুকমার্ক বা মেটাডেটা বদলাতে পারে।',
        ar: 'طريقة الاستخدام: اختر ملفك، وحدّد الخيارات، وحمّل النتيجة. يُعالج الملف في متصفحك ولا يُرفع. مجانًا، دون تسجيل دخول. احتفظ بملفك الأصلي؛ قد يغيّر التحرير التواقيع أو الإشارات المرجعية أو البيانات الوصفية.',
        fr: 'Comment l’utiliser : choisissez votre fichier, sélectionnez les options et téléchargez le résultat. Le fichier est traité dans votre navigateur et n’est pas envoyé. Gratuit, sans inscription. Gardez votre fichier original ; la modification peut changer les signatures, les signets ou les métadonnées.',
        pt: 'Como usar: escolha o seu ficheiro, selecione as opções e descarregue o resultado. O ficheiro é processado no seu navegador e não é enviado. Grátis, sem registo. Guarde o ficheiro original; a edição pode alterar assinaturas, marcadores ou metadados.',
        id: 'Cara menggunakan: pilih berkas Anda, pilih opsi, dan unduh hasilnya. Berkas diproses di browser Anda dan tidak diunggah. Gratis, tanpa login. Simpan berkas asli Anda; pengeditan dapat mengubah tanda tangan, bookmark, atau metadata.',
        ru: 'Как пользоваться: выберите файл, укажите параметры и скачайте результат. Файл обрабатывается в вашем браузере и не загружается. Бесплатно, без регистрации. Сохраните исходный файл; редактирование может изменить подписи, закладки или метаданные.',
        de: 'So nutzt du es: Wähle deine Datei, wähle die Optionen und lade das Ergebnis herunter. Die Datei wird in deinem Browser verarbeitet und nicht hochgeladen. Kostenlos, ohne Anmeldung. Behalte deine Originaldatei; Bearbeiten kann Signaturen, Lesezeichen oder Metadaten ändern.',
        ja: '使い方：ファイルを選んでオプションを選択し、結果をダウンロードしてください。ファイルはブラウザで処理され、アップロードされません。無料、ログイン不要。元のファイルを保持してください。編集で署名、しおり、メタデータが変わる場合があります。',
        vi: 'Cách dùng: chọn tệp của bạn, chọn tùy chọn và tải kết quả xuống. Tệp được xử lý trong trình duyệt và không được tải lên. Miễn phí, không đăng nhập. Giữ tệp gốc; chỉnh sửa có thể thay đổi chữ ký, dấu trang hoặc siêu dữ liệu.',
        tr: 'Nasıl kullanılır: dosyanı seç, seçenekleri belirle ve sonucu indir. Dosya tarayıcında işlenir ve yüklenmez. Ücretsiz, giriş yok. Özgün dosyanı sakla; düzenleme imzaları, yer imlerini ya da meta verileri değiştirebilir.',
        ko: '사용법: 파일을 고르고 옵션을 선택한 뒤 결과를 다운로드하세요. 파일은 브라우저에서 처리되고 업로드되지 않습니다. 무료, 로그인 없이. 원본 파일을 보관하세요. 편집하면 서명, 책갈피, 메타데이터가 바뀔 수 있습니다.',
        zh: '使用方法：选择文件，选择选项，然后下载结果。文件在浏览器中处理，不会上传。免费，无需登录。保留原始文件；编辑可能改变签名、书签或元数据。',
        th: 'วิธีใช้: เลือกไฟล์ของคุณ เลือกตัวเลือก และดาวน์โหลดผลลัพธ์ ไฟล์ประมวลผลในเบราว์เซอร์และไม่ถูกอัปโหลด ฟรี ไม่ต้องเข้าสู่ระบบ เก็บไฟล์ต้นฉบับของคุณ การแก้ไขอาจเปลี่ยนลายเซ็น บุ๊กมาร์ก หรือเมทาดาทา',
        fa: 'روش استفاده: فایلتان را انتخاب کنید، گزینه‌ها را برگزینید و نتیجه را دانلود کنید. فایل در مرورگرتان پردازش می‌شود و بارگذاری نمی‌شود. رایگان، بدون ورود. فایل اصلی‌تان را نگه دارید؛ ویرایش می‌تواند امضاها، بوکمارک‌ها یا فراداده را تغییر دهد.',
        tl: 'Paano gamitin: piliin ang file mo, piliin ang options, at i-download ang result. Pinoproseso ang file sa browser mo at hindi ina-upload. Libre, walang login. Itago ang orihinal mong file; maaaring baguhin ng pag-edit ang pirma, bookmarks o metadata.',
        sw: 'Jinsi ya kutumia: chagua faili yako, chagua chaguo, na upakue tokeo. Faili huchakatwa kwenye kivinjari chako na haipakiwi. Bure, bila kuingia. Weka faili yako ya asili; uhariri unaweza kubadilisha saini, alamisho au metadata.',
        pa: 'طریقہ: فائل چنو، اختیار چنو تے نتیجہ ڈاؤن لوڈ کرو۔ فائل تہاڈے براؤزر وچ پراسیس ہوندی اے تے اپلوڈ نہیں ہوندی۔ مفت، لاگ ان بغیر۔ اصل فائل اپنے کول رکھو؛ تبدیلی نال دستخط، بک مارک یا میٹا ڈیٹا بدل سکدا اے۔',
        ps: 'طریقه: فایل وټاکئ، انتخابونه وټاکئ او پایله ډاونلوډ کړئ. فایل ستاسو په براوزر کې پروسس کېږي او نه پورته کېږي. وړیا، بې له ننوتلو. اصلي فایل وساتئ؛ بدلول لاسلیکونه، بک مارکونه یا میټا ډیټا بدلولی شي.',
        sd: 'طريقو: فائيل چونڊيو، اختيار چونڊيو ۽ نتيجو ڊائون لوڊ ڪريو. فائيل توهان جي برائوزر ۾ پروسيس ٿئي ٿي ۽ اپلوڊ نٿي ٿئي. مفت، لاگ ان کان سواءِ. اصل فائيل پاڻ وٽ رکو؛ تبديلي صحيحون، بڪ مارڪ يا ميٽا ڊيٽا بدلائي سگهي ٿي.',
        ms: 'Cara menggunakan: pilih fail anda, pilih pilihan, dan muat turun hasilnya. Fail diproses dalam pelayar anda dan tidak dimuat naik. Percuma, tanpa log masuk. Simpan fail asal anda; penyuntingan boleh mengubah tandatangan, penanda buku atau metadata.',
        it: 'Come usarlo: scegli il file, seleziona le opzioni e scarica il risultato. Il file è elaborato nel browser e non viene caricato. Gratis, senza accesso. Conserva il file originale; la modifica può cambiare firme, segnalibri o metadati.',
        nl: 'Zo gebruik je het: kies je bestand, kies de opties en download het resultaat. Het bestand wordt in je browser verwerkt en niet geüpload. Gratis, zonder inloggen. Bewaar je originele bestand; bewerken kan handtekeningen, bladwijzers of metadata veranderen.',
        pl: 'Jak używać: wybierz plik, wybierz opcje i pobierz wynik. Plik jest przetwarzany w Twojej przeglądarce i nie jest wysyłany. Za darmo, bez logowania. Zachowaj oryginalny plik; edycja może zmienić podpisy, zakładki lub metadane.',
        uk: 'Як користуватися: виберіть файл, виберіть параметри та завантажте результат. Файл обробляється у вашому браузері й не завантажується. Безкоштовно, без входу. Зберігайте оригінальний файл; редагування може змінити підписи, закладки або метадані.',
        ta: 'பயன்படுத்தும் முறை: உங்கள் கோப்பைத் தேர்ந்தெடுத்து, விருப்பங்களைத் தேர்ந்தெடுத்து, முடிவைப் பதிவிறக்கவும். கோப்பு உங்கள் உலாவியில் செயலாக்கப்பட்டு பதிவேற்றப்படாது. இலவசம், உள்நுழைவு இல்லை. உங்கள் அசல் கோப்பை வைத்திருங்கள்; திருத்துவது கையொப்பங்கள், புத்தகக்குறிகள் அல்லது மெட்டாடேட்டாவை மாற்றலாம்.',
        te: 'ఉపయోగించే విధానం: మీ ఫైల్‌ను ఎంచుకుని, ఎంపికలను ఎంచుకుని, ఫలితాన్ని డౌన్‌లోడ్ చేయండి. ఫైల్ మీ బ్రౌజర్‌లో ప్రాసెస్ చేయబడి అప్‌లోడ్ కాదు. ఉచితం, లాగిన్ లేదు. మీ అసలు ఫైల్‌ను ఉంచుకోండి; సవరణ సంతకాలు, బుక్‌మార్క్‌లు లేదా మెటాడేటాను మార్చవచ్చు.',
      },
      )
    : tr(
    lang,
    'How to use: enter your text or values, check the result, then copy or download it. Everything runs in your browser and your input is not uploaded. Free, no login. Calculator results are estimates — confirm important figures with the official source.',
    {
      ur: 'طریقہ: اپنا متن یا اقدار درج کریں، نتیجہ دیکھیں، پھر کاپی یا ڈاؤن لوڈ کریں۔ سب کچھ آپ کے براؤزر میں چلتا ہے اور آپ کا متن اپلوڈ نہیں ہوتا۔ مفت، بغیر لاگ ان۔ کیلکولیٹر نتائج اندازے ہیں — اہم اعداد سرکاری ذریعے سے تصدیق کریں۔',
      es: 'Cómo usarlo: introduce tu texto o valores, comprueba el resultado y cópialo o descárgalo. Todo funciona en tu navegador y tu entrada no se sube. Gratis, sin registro. Los resultados de las calculadoras son estimaciones: confirma las cifras importantes con la fuente oficial.',
      hi: 'तरीका: अपना टेक्स्ट या मान डालें, परिणाम देखें, फिर कॉपी या डाउनलोड करें। सब कुछ आपके ब्राउज़र में चलता है और आपका इनपुट अपलोड नहीं होता। मुफ़्त, बिना लॉगिन। कैलकुलेटर परिणाम अनुमान हैं — महत्वपूर्ण आंकड़े आधिकारिक स्रोत से पुष्टि करें।',
      bn: 'উপায়: আপনার টেক্সট বা মান দিন, ফলাফল দেখুন, তারপর কপি বা ডাউনলোড করুন। সবকিছু আপনার ব্রাউজারে চলে এবং আপনার ইনপুট আপলোড হয় না। ফ্রি, লগইন ছাড়াই। ক্যালকুলেটরের ফলাফল অনুমান — গুরুত্বপূর্ণ সংখ্যা সরকারি উৎস থেকে যাচাই করুন।',
      ar: 'طريقة الاستخدام: أدخل نصك أو قيمك، وتحقق من النتيجة، ثم انسخها أو حمّلها. كل شيء يعمل في متصفحك ولا يُرفع إدخالك. مجانًا، دون تسجيل دخول. نتائج الحاسبات تقديرات — تأكد من الأرقام المهمة من المصدر الرسمي.',
      fr: 'Comment l’utiliser : saisissez votre texte ou vos valeurs, vérifiez le résultat, puis copiez-le ou téléchargez-le. Tout fonctionne dans votre navigateur et votre saisie n’est pas envoyée. Gratuit, sans inscription. Les résultats des calculateurs sont des estimations : confirmez les chiffres importants auprès de la source officielle.',
      pt: 'Como usar: insira o seu texto ou valores, verifique o resultado e copie-o ou descarregue-o. Tudo funciona no seu navegador e a sua entrada não é enviada. Grátis, sem registo. Os resultados das calculadoras são estimativas: confirme os valores importantes na fonte oficial.',
      id: 'Cara menggunakan: masukkan teks atau nilai Anda, periksa hasilnya, lalu salin atau unduh. Semuanya berjalan di browser Anda dan masukan Anda tidak diunggah. Gratis, tanpa login. Hasil kalkulator adalah perkiraan — konfirmasikan angka penting ke sumber resmi.',
      ru: 'Как пользоваться: введите текст или значения, проверьте результат, затем скопируйте или скачайте его. Всё работает в вашем браузере, и ваш ввод не загружается. Бесплатно, без регистрации. Результаты калькуляторов — оценки: подтверждайте важные цифры по официальному источнику.',
      de: 'So nutzt du es: Gib deinen Text oder deine Werte ein, prüfe das Ergebnis und kopiere oder lade es dann herunter. Alles läuft in deinem Browser und deine Eingabe wird nicht hochgeladen. Kostenlos, ohne Anmeldung. Rechnerergebnisse sind Schätzungen — bestätige wichtige Zahlen bei der offiziellen Quelle.',
      ja: '使い方：テキストや値を入力し、結果を確認してからコピーまたはダウンロードしてください。すべてブラウザで動作し、入力はアップロードされません。無料、ログイン不要。計算機の結果は推定値です — 重要な数値は公式情報源で確認してください。',
      vi: 'Cách dùng: nhập văn bản hoặc giá trị của bạn, kiểm tra kết quả, rồi sao chép hoặc tải xuống. Mọi thứ chạy trong trình duyệt và dữ liệu nhập không được tải lên. Miễn phí, không đăng nhập. Kết quả máy tính là ước tính — xác nhận con số quan trọng với nguồn chính thức.',
      tr: 'Nasıl kullanılır: metnini ya da değerlerini gir, sonucu kontrol et, sonra kopyala ya da indir. Her şey tarayıcında çalışır ve girdin yüklenmez. Ücretsiz, giriş yok. Hesaplayıcı sonuçları tahmindir — önemli rakamları resmî kaynaktan doğrula.',
      ko: '사용법: 텍스트나 값을 입력하고 결과를 확인한 뒤 복사하거나 다운로드하세요. 모든 것이 브라우저에서 실행되고 입력은 업로드되지 않습니다. 무료, 로그인 없이. 계산기 결과는 추정치입니다 — 중요한 수치는 공식 출처로 확인하세요.',
      zh: '使用方法：输入文本或数值，检查结果，然后复制或下载。一切都在浏览器中运行，输入不会上传。免费，无需登录。计算器结果是估计值 — 重要数字请向官方来源确认。',
      th: 'วิธีใช้: ใส่ข้อความหรือค่าของคุณ ตรวจผลลัพธ์ แล้วคัดลอกหรือดาวน์โหลด ทุกอย่างทำงานในเบราว์เซอร์และข้อมูลที่คุณใส่ไม่ถูกอัปโหลด ฟรี ไม่ต้องเข้าสู่ระบบ ผลเครื่องคำนวณเป็นค่าประมาณ — ยืนยันตัวเลขสำคัญกับแหล่งทางการ',
      fa: 'روش استفاده: متن یا مقادیرتان را وارد کنید، نتیجه را بررسی کنید، سپس کپی یا دانلودش کنید. همه چیز در مرورگرتان کار می‌کند و ورودی‌تان بارگذاری نمی‌شود. رایگان، بدون ورود. نتایج ماشین‌حساب برآورد است — ارقام مهم را با منبع رسمی تأیید کنید.',
      tl: 'Paano gamitin: ilagay ang teksto o values mo, suriin ang result, pagkatapos kopyahin o i-download ito. Tumatakbo ang lahat sa browser mo at hindi ina-upload ang input mo. Libre, walang login. Tantiya ang calculator results — kumpirmahin ang mahahalagang numero sa opisyal na source.',
      sw: 'Jinsi ya kutumia: weka maandishi au thamani zako, angalia tokeo, kisha nakili au pakua. Kila kitu hufanya kazi kwenye kivinjari chako na ingizo lako halipakiwi. Bure, bila kuingia. Matokeo ya vikokotoo ni makadirio — hakiki nambari muhimu na chanzo rasmi.',
      pa: 'طریقہ: اپنی لکھت یا قدراں پاؤ، نتیجہ ویکھو، فیر کاپی یا ڈاؤن لوڈ کرو۔ سب کجھ تہاڈے براؤزر وچ چلدا اے تے تہاڈی لکھت اپلوڈ نہیں ہوندی۔ مفت، لاگ ان بغیر۔ کیلکولیٹر دے نتیجے اندازے نیں — اہم عدد سرکاری ذریعے توں تصدیق کرو۔',
      ps: 'طریقه: متن یا ارزښتونه واچوئ، پایله وګورئ، بیا یې کاپي یا ډاونلوډ کړئ. هر څه ستاسو په براوزر کې کار کوي او ننوت مو نه پورته کېږي. وړیا، بې له ننوتلو. د شمېرونکو پایلې اټکلونه دي — مهمې شمېرې له رسمي سرچینې وګورئ.',
      sd: 'طريقو: پنهنجو متن يا قدرون وجهو، نتيجو ڏسو، پوءِ ان کي ڪاپي يا ڊائون لوڊ ڪريو. سڀ ڪجهه توهان جي برائوزر ۾ هلي ٿو ۽ توهان جو متن اپلوڊ نٿو ٿئي. مفت، لاگ ان کان سواءِ. ڳڻپيندڙ نتيجا اندازا آهن — اهم انگ سرڪاري ذريعي سان تصديق ڪريو.',
      ms: 'Cara menggunakan: masukkan teks atau nilai anda, semak hasilnya, kemudian salin atau muat turunnya. Semuanya berjalan dalam pelayar anda dan input anda tidak dimuat naik. Percuma, tanpa log masuk. Hasil kalkulator ialah anggaran — sahkan angka penting dengan sumber rasmi.',
      it: 'Come usarlo: inserisci il testo o i valori, controlla il risultato, poi copialo o scaricalo. Tutto funziona nel browser e il tuo input non viene caricato. Gratis, senza accesso. I risultati dei calcolatori sono stime — conferma le cifre importanti con la fonte ufficiale.',
      nl: 'Zo gebruik je het: voer je tekst of waarden in, controleer het resultaat en kopieer of download het. Alles werkt in je browser en je invoer wordt niet geüpload. Gratis, zonder inloggen. Rekenmachine-resultaten zijn schattingen — bevestig belangrijke cijfers met de officiële bron.',
      pl: 'Jak używać: wprowadź tekst lub wartości, sprawdź wynik, potem skopiuj go lub pobierz. Wszystko działa w Twojej przeglądarce, a Twoje dane nie są wysyłane. Za darmo, bez logowania. Wyniki kalkulatorów są szacunkowe — potwierdź ważne liczby w oficjalnym źródle.',
      uk: 'Як користуватися: введіть текст або значення, перевірте результат, потім скопіюйте або завантажте його. Усе працює у вашому браузері, а ваш ввід не завантажується. Безкоштовно, без входу. Результати калькуляторів — оцінки: підтверджуйте важливі цифри за офіційним джерелом.',
      ta: 'பயன்படுத்தும் முறை: உங்கள் உரை அல்லது மதிப்புகளை உள்ளிட்டு, முடிவைச் சரிபார்த்து, பின்னர் நகலெடுக்கவும் அல்லது பதிவிறக்கவும். எல்லாம் உங்கள் உலாவியில் இயங்கும், உங்கள் உள்ளீடு பதிவேற்றப்படாது. இலவசம், உள்நுழைவு இல்லை. கால்குலேட்டர் முடிவுகள் மதிப்பீடுகள் — முக்கிய எண்களை அதிகாரப்பூர்வ மூலத்தில் உறுதிப்படுத்தவும்.',
      te: 'ఉపయోగించే విధానం: మీ వచనం లేదా విలువలను నమోదు చేసి, ఫలితాన్ని తనిఖీ చేసి, తర్వాత కాపీ చేయండి లేదా డౌన్‌లోడ్ చేయండి. అంతా మీ బ్రౌజర్‌లో నడుస్తుంది, మీ ఇన్‌పుట్ అప్‌లోడ్ కాదు. ఉచితం, లాగిన్ లేదు. కాలిక్యులేటర్ ఫలితాలు అంచనాలు — ముఖ్యమైన సంఖ్యలను అధికారిక మూలంతో ధృవీకరించండి.',
      },
      );
  // DEC-190: the last sentence of each branch is category-specific
  // (PDF signatures/bookmarks, calculator estimates). Drop it where it
  // does not apply, in every locale, instead of showing wrong copy.
  const keepTail = fileTool ? /pdf/.test(cat) : calculatorTool;
  if (keepTail) return text;
  const cut = Math.max(
    text.lastIndexOf('. '),
    text.lastIndexOf('۔ '),
    text.lastIndexOf('。'),
  );
  return cut > 0 ? text.slice(0, cut + 1) : text;
}

function ownerLine(lang: Lang): string {
  return tr(
    lang,
    'Browser utilities built by Zainab Fatima.',
    {
      ur: 'یہ براؤزر ٹولز Zainab Fatima نے بنائے ہیں۔',
      es: 'Herramientas de navegador creadas por Zainab Fatima.',
      hi: 'ये ब्राउज़र टूल Zainab Fatima ने बनाए हैं।',
      bn: 'এই ব্রাউজার টুল Zainab Fatima তৈরি করেছেন।',
      ar: 'أدوات متصفح أنشأتها Zainab Fatima.',
      fr: 'Outils de navigateur créés par Zainab Fatima.',
      pt: 'Ferramentas de navegador criadas por Zainab Fatima.',
      id: 'Alat browser yang dibuat oleh Zainab Fatima.',
      ru: 'Браузерные инструменты, созданные Zainab Fatima.',
      de: 'Browser-Tools, gebaut von Zainab Fatima.',
      ja: 'Zainab Fatimaが構築したブラウザツール。',
      vi: 'Công cụ trình duyệt do Zainab Fatima xây dựng.',
      tr: 'Zainab Fatima tarafından yapılan tarayıcı araçları.',
      ko: 'Zainab Fatima가 만든 브라우저 도구.',
      zh: '由 Zainab Fatima 制作的浏览器工具。',
      th: 'เครื่องมือเบราว์เซอร์สร้างโดย Zainab Fatima',
      fa: 'ابزارهای مرورگر ساخته Zainab Fatima.',
      tl: 'Browser tools na ginawa ni Zainab Fatima.',
      sw: 'Zana za kivinjari zilizojengwa na Zainab Fatima.',
      pa: 'ایہہ براؤزر اوزار Zainab Fatima نے بنائے نیں۔',
      ps: 'د براوزر وسایل Zainab Fatima جوړ کړي دي.',
      sd: 'هي برائوزر اوزار Zainab Fatima ٺاهيا آهن.',
      ms: 'Alat pelayar yang dibina oleh Zainab Fatima.',
      it: 'Strumenti nel browser creati da Zainab Fatima.',
      nl: 'Browsertools gebouwd door Zainab Fatima.',
      pl: 'Narzędzia przeglądarkowe stworzone przez Zainab Fatima.',
      uk: 'Браузерні інструменти, створені Zainab Fatima.',
      ta: 'Zainab Fatima உருவாக்கிய உலாவி கருவிகள்.',
      te: 'Zainab Fatima నిర్మించిన బ్రౌజర్ సాధనాలు.',
    },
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
  // DEC-194 (FAQ noun): "Are my files uploaded when I use {0}?" is the
  // wrong noun for text/developer/calculator tools and for category
  // hubs. Those pages use the home upload Q/A, already hand-translated
  // in all twenty-eight i18n languages, instead of inventing new copy.
  const FILE_CATEGORIES = new Set(['pdf-utilities', 'image-utilities', 'audio-video-utilities', 'file-utilities']);
  const fileNoun = !page.isHub && page.categorySlug ? FILE_CATEGORIES.has(page.categorySlug) : false;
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
        fileNoun
          ? [
              'Are my files uploaded when I use {0}?',
              'No. {0} runs in your browser, so your files stay on your device and are not uploaded.',
              'کیا {0} استعمال کرتے وقت میری فائلیں اپلوڈ ہوتی ہیں؟',
              'نہیں۔ {0} آپ کے براؤزر میں چلتا ہے، اس لیے آپ کی فائلیں آپ کے آلے پر ہی رہتی ہیں اور اپلوڈ نہیں ہوتیں۔',
            ]
          : [
              'Are my files uploaded to a server?',
              'No. Tools run in your browser, so your files stay on your device and are not uploaded.',
              'کیا میری فائلیں سرور پر اپلوڈ ہوتی ہیں؟',
              'نہیں۔ ٹولز آپ کے براؤزر میں چلتے ہیں، اس لیے آپ کی فائلیں آپ کے آلے پر ہی رہتی ہیں اور اپلوڈ نہیں ہوتیں۔',
            ],
        [
          'Do I need to install anything or create an account for {0}?',
          'No. Open {0} in your browser and use it straight away — no installation, no login. It works in 30 languages, including Urdu.',
          'کیا {0} کے لیے کچھ انسٹال کرنا یا اکاؤنٹ بنانا پڑتا ہے؟',
          'نہیں۔ {0} براؤزر میں کھولیں اور فوراً استعمال کریں — نہ انسٹال، نہ لاگ ان۔ یہ اردو سمیت 30 زبانوں میں کام کرتا ہے۔',
        ],
      ];
  // Twenty-eight-language hand translations (home/hub/trust batches),
  // keyed by the English string; EN/UR stay byte-identical.
  const faqI18n: Record<string, Partial<Record<Lang, string>>> = {
    'What is ToolKoraHub?': {
      es: '¿Qué es ToolKoraHub?',
      hi: 'ToolKoraHub क्या है?',
      bn: 'ToolKoraHub কী?',
      ar: 'ما هو ToolKoraHub؟',
      fr: 'Qu’est-ce que ToolKoraHub ?',
      pt: 'O que é o ToolKoraHub?',
      id: 'Apa itu ToolKoraHub?',
      ru: 'Что такое ToolKoraHub?',
      de: 'Was ist ToolKoraHub?',
      ja: 'ToolKoraHubとは何ですか？',
      vi: 'ToolKoraHub là gì?',
      tr: 'ToolKoraHub nedir?',
      ko: 'ToolKoraHub란 무엇인가요?',
      zh: 'ToolKoraHub 是什么？',
      th: 'ToolKoraHub คืออะไร?',
      fa: 'ToolKoraHub چیست؟',
      tl: 'Ano ang ToolKoraHub?',
      sw: 'ToolKoraHub ni nini?',
      pa: 'ToolKoraHub کی اے؟',
      ps: 'ToolKoraHub څه دی؟',
      sd: 'ToolKoraHub ڇا آهي؟',
      ms: 'Apakah ToolKoraHub?',
      it: 'Che cos’è ToolKoraHub?',
      nl: 'Wat is ToolKoraHub?',
      pl: 'Czym jest ToolKoraHub?',
      uk: 'Що таке ToolKoraHub?',
      ta: 'ToolKoraHub என்றால் என்ன?',
      te: 'ToolKoraHub అంటే ఏమిటి?',
    },
    'ToolKoraHub is a free collection of online tools for PDF, image, text, file, video and everyday tasks, built by Zainab Fatima. Every tool runs in your browser.': {
      es: 'ToolKoraHub es una colección gratuita de herramientas en línea para PDF, imagen, texto, archivos, video y tareas cotidianas, creada por Zainab Fatima. Cada herramienta funciona en tu navegador.',
      hi: 'ToolKoraHub PDF, इमेज, टेक्स्ट, फ़ाइल, वीडियो और रोज़मर्रा के कामों के लिए मुफ़्त ऑनलाइन टूलों का संग्रह है, जिसे Zainab Fatima ने बनाया है। हर टूल आपके ब्राउज़र में चलता है।',
      bn: 'ToolKoraHub PDF, ছবি, টেক্সট, ফাইল, ভিডিও ও প্রতিদিনের কাজের জন্য ফ্রি অনলাইন টুলের সংগ্রহ, যা Zainab Fatima তৈরি করেছেন। প্রতিটি টুল আপনার ব্রাউজারে চলে।',
      ar: 'ToolKoraHub مجموعة مجانية من الأدوات عبر الإنترنت لملفات PDF والصور والنصوص والملفات والفيديو والمهام اليومية، أنشأتها Zainab Fatima. تعمل كل أداة في متصفحك.',
      fr: 'ToolKoraHub est une collection gratuite d’outils en ligne pour PDF, image, texte, fichiers, vidéo et tâches quotidiennes, créée par Zainab Fatima. Chaque outil fonctionne dans votre navigateur.',
      pt: 'O ToolKoraHub é uma coleção gratuita de ferramentas online para PDF, imagem, texto, ficheiros, vídeo e tarefas do dia a dia, criada por Zainab Fatima. Cada ferramenta funciona no seu navegador.',
      id: 'ToolKoraHub adalah kumpulan alat online gratis untuk PDF, gambar, teks, berkas, video, dan tugas sehari-hari, dibuat oleh Zainab Fatima. Setiap alat berjalan di browser Anda.',
      ru: 'ToolKoraHub — бесплатная коллекция онлайн-инструментов для PDF, изображений, текста, файлов, видео и повседневных задач, созданная Zainab Fatima. Каждый инструмент работает в вашем браузере.',
      de: 'ToolKoraHub ist eine kostenlose Sammlung von Online-Tools für PDF, Bild, Text, Dateien, Video und Alltagsaufgaben, gebaut von Zainab Fatima. Jedes Tool läuft in deinem Browser.',
      ja: 'ToolKoraHubはZainab Fatimaが構築した、PDF、画像、テキスト、ファイル、動画、日常の作業のための無料オンラインツール集です。どのツールもブラウザで動作します。',
      vi: 'ToolKoraHub là bộ sưu tập công cụ trực tuyến miễn phí cho PDF, hình ảnh, văn bản, tệp, video và công việc hằng ngày, do Zainab Fatima xây dựng. Mọi công cụ đều chạy trong trình duyệt của bạn.',
      tr: 'ToolKoraHub, Zainab Fatima tarafından yapılan, PDF, görsel, metin, dosya, video ve günlük işler için ücretsiz bir çevrimiçi araçlar koleksiyonudur. Her araç tarayıcında çalışır.',
      ko: 'ToolKoraHub는 Zainab Fatima가 만든 PDF, 이미지, 텍스트, 파일, 비디오, 일상 작업을 위한 무료 온라인 도구 모음입니다. 모든 도구는 브라우저에서 실행됩니다.',
      zh: 'ToolKoraHub 是 Zainab Fatima 制作的免费在线工具集合，用于 PDF、图片、文本、文件、视频和日常任务。每个工具都在浏览器中运行。',
      th: 'ToolKoraHub คือชุดเครื่องมือออนไลน์ฟรีสำหรับ PDF รูปภาพ ข้อความ ไฟล์ วิดีโอ และงานประจำวัน สร้างโดย Zainab Fatima ทุกเครื่องมือทำงานในเบราว์เซอร์ของคุณ',
      fa: 'ToolKoraHub مجموعه‌ای رایگان از ابزارهای آنلاین برای PDF، تصویر، متن، فایل، ویدیو و کارهای روزمره است که Zainab Fatima ساخته است. هر ابزار در مرورگرتان کار می‌کند.',
      tl: 'Ang ToolKoraHub ay libreng koleksyon ng online tools para sa PDF, larawan, teksto, file, video at pang-araw-araw na gawain, ginawa ni Zainab Fatima. Tumatakbo ang bawat tool sa browser mo.',
      sw: 'ToolKoraHub ni mkusanyiko bure wa zana mtandaoni za PDF, picha, maandishi, faili, video na kazi za kila siku, uliojengwa na Zainab Fatima. Kila zana hufanya kazi kwenye kivinjari chako.',
      pa: 'ToolKoraHub PDF، تصویر، لکھت، فائل، ویڈیو تے روزانہ کماں لئی مفت آن لائن اوزاراں دا مجموعہ اے، جیہڑا Zainab Fatima نے بنایا اے۔ ہر اوزار تہاڈے براؤزر وچ چلدا اے۔',
      ps: 'ToolKoraHub د PDF، انځور، متن، فایل، ویډیو او ورځنیو کارونو لپاره وړیا آنلاین وسایلو ټولګه ده چې Zainab Fatima جوړه کړې. هره وسیله ستاسو په براوزر کې کار کوي.',
      sd: 'ToolKoraHub PDF، تصوير، متن، فائيل، وڊيو ۽ روزانو ڪمن لاءِ مفت آن لائن اوزارن جو مجموعو آهي، جيڪو Zainab Fatima ٺاهيو آهي. هر اوزار توهان جي برائوزر ۾ هلي ٿو.',
      ms: 'ToolKoraHub ialah koleksi alat dalam talian percuma untuk PDF, imej, teks, fail, video dan tugas harian, dibina oleh Zainab Fatima. Setiap alat berjalan dalam pelayar anda.',
      it: 'ToolKoraHub è una raccolta gratuita di strumenti online per PDF, immagini, testo, file, video e attività quotidiane, creata da Zainab Fatima. Ogni strumento funziona nel browser.',
      nl: 'ToolKoraHub is een gratis verzameling online tools voor PDF, afbeeldingen, tekst, bestanden, video en dagelijkse taken, gebouwd door Zainab Fatima. Elke tool werkt in je browser.',
      pl: 'ToolKoraHub to darmowy zbiór narzędzi online do PDF, obrazów, tekstu, plików, wideo i codziennych zadań, stworzony przez Zainab Fatima. Każde narzędzie działa w Twojej przeglądarce.',
      uk: 'ToolKoraHub — безкоштовна колекція онлайн-інструментів для PDF, зображень, тексту, файлів, відео та повсякденних завдань, створена Zainab Fatima. Кожен інструмент працює у вашому браузері.',
      ta: 'ToolKoraHub என்பது PDF, படம், உரை, கோப்பு, வீடியோ மற்றும் அன்றாட வேலைகளுக்கான இலவச ஆன்லைன் கருவிகளின் தொகுப்பு, Zainab Fatima உருவாக்கியது. ஒவ்வொரு கருவியும் உங்கள் உலாவியில் இயங்கும்.',
      te: 'ToolKoraHub అనేది PDF, చిత్రం, వచనం, ఫైల్, వీడియో మరియు రోజువారీ పనుల కోసం ఉచిత ఆన్‌లైన్ సాధనాల సేకరణ, Zainab Fatima నిర్మించినది. ప్రతి సాధనం మీ బ్రౌజర్‌లో నడుస్తుంది.',
    },
    'Is ToolKoraHub free? Do I need an account?': {
      es: '¿ToolKoraHub es gratis? ¿Necesito una cuenta?',
      hi: 'क्या ToolKoraHub मुफ़्त है? क्या खाता चाहिए?',
      bn: 'ToolKoraHub কি ফ্রি? অ্যাকাউন্ট লাগবে কি?',
      ar: 'هل ToolKoraHub مجاني؟ هل أحتاج إلى حساب؟',
      fr: 'ToolKoraHub est-il gratuit ? Ai-je besoin d’un compte ?',
      pt: 'O ToolKoraHub é grátis? Preciso de uma conta?',
      id: 'Apakah ToolKoraHub gratis? Apakah saya perlu akun?',
      ru: 'ToolKoraHub бесплатен? Нужна ли учётная запись?',
      de: 'Ist ToolKoraHub kostenlos? Brauche ich ein Konto?',
      ja: 'ToolKoraHubは無料ですか？アカウントは必要ですか？',
      vi: 'ToolKoraHub có miễn phí không? Tôi có cần tài khoản không?',
      tr: 'ToolKoraHub ücretsiz mi? Hesaba ihtiyacım var mı?',
      ko: 'ToolKoraHub는 무료인가요? 계정이 필요한가요?',
      zh: 'ToolKoraHub 免费吗？我需要账户吗？',
      th: 'ToolKoraHub ฟรีหรือไม่? ฉันต้องการบัญชีหรือไม่?',
      fa: 'آیا ToolKoraHub رایگان است؟ به حساب نیاز دارم؟',
      tl: 'Libre ba ang ToolKoraHub? Kailangan ko ba ng account?',
      sw: 'Je, ToolKoraHub ni bure? Ninahitaji akaunti?',
      pa: 'کی ToolKoraHub مفت اے؟ کی اکاؤنٹ چاہیدا اے؟',
      ps: 'ایا ToolKoraHub وړیا دی؟ حساب ته اړتیا لرم؟',
      sd: 'ڇا ToolKoraHub مفت آهي؟ ڇا اڪائونٽ گهرجي؟',
      ms: 'Adakah ToolKoraHub percuma? Adakah saya perlukan akaun?',
      it: 'ToolKoraHub è gratis? Mi serve un account?',
      nl: 'Is ToolKoraHub gratis? Heb ik een account nodig?',
      pl: 'Czy ToolKoraHub jest darmowy? Czy potrzebuję konta?',
      uk: 'Чи безкоштовний ToolKoraHub? Чи потрібен мені обліковий запис?',
      ta: 'ToolKoraHub இலவசமா? எனக்கு கணக்கு தேவையா?',
      te: 'ToolKoraHub ఉచితమా? నాకు ఖాతా అవసరమా?',
    },
    'Yes, ToolKoraHub is completely free and no login or account is needed to use any tool.': {
      es: 'Sí, ToolKoraHub es completamente gratis y no se necesita registro ni cuenta para usar ninguna herramienta.',
      hi: 'जी हाँ, ToolKoraHub बिल्कुल मुफ़्त है और किसी टूल के लिए लॉगिन या खाते की ज़रूरत नहीं है।',
      bn: 'হ্যাঁ, ToolKoraHub সম্পূর্ণ ফ্রি এবং কোনো টুল ব্যবহারে লগইন বা অ্যাকাউন্ট লাগে না।',
      ar: 'نعم، ToolKoraHub مجاني تمامًا ولا يلزم تسجيل دخول أو حساب لاستخدام أي أداة.',
      fr: 'Oui, ToolKoraHub est entièrement gratuit et aucune inscription ni compte n’est nécessaire pour utiliser un outil.',
      pt: 'Sim, o ToolKoraHub é totalmente grátis e não é preciso registo nem conta para usar qualquer ferramenta.',
      id: 'Ya, ToolKoraHub sepenuhnya gratis dan tidak perlu login atau akun untuk menggunakan alat apa pun.',
      ru: 'Да, ToolKoraHub полностью бесплатен, и для использования любого инструмента не нужны регистрация или учётная запись.',
      de: 'Ja, ToolKoraHub ist vollständig kostenlos und für kein Tool ist Anmeldung oder Konto nötig.',
      ja: 'はい、ToolKoraHubは完全に無料で、どのツールにもログインやアカウントは不要です。',
      vi: 'Có, ToolKoraHub hoàn toàn miễn phí và không cần đăng nhập hay tài khoản để dùng bất kỳ công cụ nào.',
      tr: 'Evet, ToolKoraHub tamamen ücretsizdir ve herhangi bir aracı kullanmak için giriş ya da hesap gerekmez.',
      ko: '네, ToolKoraHub는 완전히 무료이며 어떤 도구를 쓰든 로그인이나 계정이 필요 없습니다.',
      zh: '是的，ToolKoraHub 完全免费，使用任何工具都不需要登录或账户。',
      th: 'ใช่ ToolKoraHub ฟรีทั้งหมดและไม่ต้องเข้าสู่ระบบหรือมีบัญชีเพื่อใช้เครื่องมือใด ๆ',
      fa: 'بله، ToolKoraHub کاملاً رایگان است و برای استفاده از هر ابزار به ورود یا حساب نیاز نیست.',
      tl: 'Oo, ganap na libre ang ToolKoraHub at walang login o account na kailangan para gumamit ng anumang tool.',
      sw: 'Ndiyo, ToolKoraHub ni bure kabisa na hakuna kuingia au akaunti inayohitajika kutumia zana yoyote.',
      pa: 'جی ہاں، ToolKoraHub بلکل مفت اے تے کسے اوزار لئی لاگ ان یا اکاؤنٹ دی لوڑ نہیں۔',
      ps: 'هو، ToolKoraHub په بشپړ ډول وړیا دی او کومې وسیلې کارولو لپاره ننوتلو یا حساب ته اړتیا نشته.',
      sd: 'ها، ToolKoraHub بلڪل مفت آهي ۽ ڪنهن به اوزار لاءِ لاگ ان يا اڪائونٽ جي گهر ناهي.',
      ms: 'Ya, ToolKoraHub percuma sepenuhnya dan tiada log masuk atau akaun diperlukan untuk menggunakan mana-mana alat.',
      it: 'Sì, ToolKoraHub è completamente gratuito e non serve accesso né account per usare qualsiasi strumento.',
      nl: 'Ja, ToolKoraHub is helemaal gratis en er is geen inlog of account nodig om een tool te gebruiken.',
      pl: 'Tak, ToolKoraHub jest całkowicie darmowy i do korzystania z żadnego narzędzia nie jest potrzebne logowanie ani konto.',
      uk: 'Так, ToolKoraHub повністю безкоштовний, і для використання будь-якого інструмента не потрібні вхід чи обліковий запис.',
      ta: 'ஆம், ToolKoraHub முற்றிலும் இலவசம், எந்த கருவியையும் பயன்படுத்த உள்நுழைவோ கணக்கோ தேவையில்லை.',
      te: 'అవును, ToolKoraHub పూర్తిగా ఉచితం, ఏ సాధనాన్ని ఉపయోగించడానికీ లాగిన్ లేదా ఖాతా అవసరం లేదు.',
    },
    'Are my files uploaded to a server?': {
      es: '¿Mis archivos se suben a un servidor?',
      hi: 'क्या मेरी फ़ाइलें सर्वर पर अपलोड होती हैं?',
      bn: 'আমার ফাইল কি সার্ভারে আপলোড হয়?',
      ar: 'هل تُرفع ملفاتي إلى خادم؟',
      fr: 'Mes fichiers sont-ils envoyés sur un serveur ?',
      pt: 'Os meus ficheiros são enviados para um servidor?',
      id: 'Apakah berkas saya diunggah ke server?',
      ru: 'Мои файлы загружаются на сервер?',
      de: 'Werden meine Dateien auf einen Server hochgeladen?',
      ja: '私のファイルはサーバーにアップロードされますか？',
      vi: 'Tệp của tôi có được tải lên máy chủ không?',
      tr: 'Dosyalarım bir sunucuya yükleniyor mu?',
      ko: '파일이 서버에 업로드되나요?',
      zh: '我的文件会上传到服务器吗？',
      th: 'ไฟล์ของฉันถูกอัปโหลดไปยังเซิร์ฟเวอร์หรือไม่?',
      fa: 'آیا فایل‌هایم روی سرور بارگذاری می‌شوند؟',
      tl: 'Ina-upload ba ang files ko sa server?',
      sw: 'Je, faili zangu hupakiwa kwenye seva?',
      pa: 'کی میریاں فائلاں سرور اتے اپلوڈ ہوندیاں نیں؟',
      ps: 'ایا فایلونه مې سرور ته پورته کېږي؟',
      sd: 'ڇا منهنجون فائيلون سرور تي اپلوڊ ٿين ٿيون؟',
      ms: 'Adakah fail saya dimuat naik ke pelayan?',
      it: 'I miei file vengono caricati su un server?',
      nl: 'Worden mijn bestanden naar een server geüpload?',
      pl: 'Czy moje pliki są wysyłane na serwer?',
      uk: 'Чи завантажуються мої файли на сервер?',
      ta: 'என் கோப்புகள் சர்வருக்கு பதிவேற்றப்படுமா?',
      te: 'నా ఫైళ్లు సర్వర్‌కు అప్‌లోడ్ అవుతాయా?',
    },
    'No. Tools run in your browser, so your files stay on your device and are not uploaded.': {
      es: 'No. Las herramientas funcionan en tu navegador, así que tus archivos se quedan en tu dispositivo y no se suben.',
      hi: 'नहीं। टूल आपके ब्राउज़र में चलते हैं, इसलिए आपकी फ़ाइलें आपके डिवाइस पर ही रहती हैं और अपलोड नहीं होतीं।',
      bn: 'না। টুল আপনার ব্রাউজারে চলে, তাই আপনার ফাইল আপনার ডিভাইসেই থাকে এবং আপলোড হয় না।',
      ar: 'لا. تعمل الأدوات في متصفحك، فتبقى ملفاتك على جهازك ولا تُرفع.',
      fr: 'Non. Les outils fonctionnent dans votre navigateur, vos fichiers restent donc sur votre appareil et ne sont pas envoyés.',
      pt: 'Não. As ferramentas funcionam no seu navegador, por isso os seus ficheiros ficam no seu dispositivo e não são enviados.',
      id: 'Tidak. Alat berjalan di browser Anda, jadi berkas Anda tetap di perangkat Anda dan tidak diunggah.',
      ru: 'Нет. Инструменты работают в вашем браузере, поэтому ваши файлы остаются на вашем устройстве и не загружаются.',
      de: 'Nein. Tools laufen in deinem Browser, deine Dateien bleiben also auf deinem Gerät und werden nicht hochgeladen.',
      ja: 'いいえ。ツールはブラウザで動作するため、ファイルは端末にとどまり、アップロードされません。',
      vi: 'Không. Công cụ chạy trong trình duyệt của bạn, nên tệp ở lại trên thiết bị và không được tải lên.',
      tr: 'Hayır. Araçlar tarayıcında çalışır; bu yüzden dosyaların cihazında kalır ve yüklenmez.',
      ko: '아니요. 도구는 브라우저에서 실행되므로 파일은 기기에 남고 업로드되지 않습니다.',
      zh: '不会。工具在浏览器中运行，所以文件留在你的设备上，不会上传。',
      th: 'ไม่ เครื่องมือทำงานในเบราว์เซอร์ของคุณ ไฟล์จึงอยู่บนอุปกรณ์และไม่ถูกอัปโหลด',
      fa: 'نه. ابزارها در مرورگرتان کار می‌کنند، پس فایل‌هایتان روی دستگاهتان می‌مانند و بارگذاری نمی‌شوند.',
      tl: 'Hindi. Tumatakbo ang tools sa browser mo, kaya nananatili ang files mo sa device mo at hindi ina-upload.',
      sw: 'Hapana. Zana hufanya kazi kwenye kivinjari chako, kwa hivyo faili zako hubaki kwenye kifaa chako na hazipakiwi.',
      pa: 'نہیں۔ اوزار تہاڈے براؤزر وچ چلدے نیں، ایس لئی فائلاں تہاڈے آلے اتے رہندیاں نیں تے اپلوڈ نہیں ہوندیاں۔',
      ps: 'نه. وسایل ستاسو په براوزر کې کار کوي، نو فایلونه مو په وسیله کې پاتې کېږي او نه پورته کېږي.',
      sd: 'نه. اوزار توهان جي برائوزر ۾ هلن ٿا، تنهن ڪري توهان جون فائيلون توهان جي ڊوائيس تي رهن ٿيون ۽ اپلوڊ نٿيون ٿين.',
      ms: 'Tidak. Alat berjalan dalam pelayar anda, jadi fail anda kekal pada peranti anda dan tidak dimuat naik.',
      it: 'No. Gli strumenti funzionano nel browser, quindi i file restano sul tuo dispositivo e non vengono caricati.',
      nl: 'Nee. Tools werken in je browser, dus je bestanden blijven op je apparaat en worden niet geüpload.',
      pl: 'Nie. Narzędzia działają w Twojej przeglądarce, więc Twoje pliki zostają na Twoim urządzeniu i nie są wysyłane.',
      uk: 'Ні. Інструменти працюють у вашому браузері, тож ваші файли залишаються на вашому пристрої та не завантажуються.',
      ta: 'இல்லை. கருவிகள் உங்கள் உலாவியில் இயங்கும், எனவே உங்கள் கோப்புகள் உங்கள் சாதனத்திலேயே இருக்கும், பதிவேற்றப்படாது.',
      te: 'కాదు. సాధనాలు మీ బ్రౌజర్‌లో నడుస్తాయి, కాబట్టి మీ ఫైళ్లు మీ పరికరంలోనే ఉంటాయి, అప్‌లోడ్ కావు.',
    },
    'Which languages does ToolKoraHub support?': {
      es: '¿Qué idiomas admite ToolKoraHub?',
      hi: 'ToolKoraHub किन भाषाओं में है?',
      bn: 'ToolKoraHub কোন ভাষায় আছে?',
      ar: 'ما اللغات التي يدعمها ToolKoraHub؟',
      fr: 'Quelles langues ToolKoraHub prend-il en charge ?',
      pt: 'Que idiomas o ToolKoraHub suporta?',
      id: 'Bahasa apa saja yang didukung ToolKoraHub?',
      ru: 'Какие языки поддерживает ToolKoraHub?',
      de: 'Welche Sprachen unterstützt ToolKoraHub?',
      ja: 'ToolKoraHubはどの言語に対応していますか？',
      vi: 'ToolKoraHub hỗ trợ những ngôn ngữ nào?',
      tr: 'ToolKoraHub hangi dilleri destekler?',
      ko: 'ToolKoraHub는 어떤 언어를 지원하나요?',
      zh: 'ToolKoraHub 支持哪些语言？',
      th: 'ToolKoraHub รองรับภาษาใดบ้าง?',
      fa: 'ToolKoraHub از چه زبان‌هایی پشتیبانی می‌کند؟',
      tl: 'Aling wika ang sinusuportahan ng ToolKoraHub?',
      sw: 'ToolKoraHub inasaidia lugha zipi?',
      pa: 'ToolKoraHub کیہڑیاں زباناں وچ اے؟',
      ps: 'ToolKoraHub کومې ژبې ملاتړ کوي؟',
      sd: 'ToolKoraHub ڪهڙين ٻولين ۾ آهي؟',
      ms: 'Bahasa apa yang disokong ToolKoraHub?',
      it: 'Quali lingue supporta ToolKoraHub?',
      nl: 'Welke talen ondersteunt ToolKoraHub?',
      pl: 'Jakie języki obsługuje ToolKoraHub?',
      uk: 'Які мови підтримує ToolKoraHub?',
      ta: 'ToolKoraHub எந்த மொழிகளை ஆதரிக்கிறது?',
      te: 'ToolKoraHub ఏ భాషలను మద్దతు ఇస్తుంది?',
    },
    'ToolKoraHub works in 30 languages, with Urdu first and full right-to-left support, alongside English and 28 other languages.': {
      es: 'ToolKoraHub funciona en 30 idiomas, con el urdu primero y compatibilidad completa de derecha a izquierda, junto al inglés y otros 28 idiomas.',
      hi: 'ToolKoraHub 30 भाषाओं में काम करता है, उर्दू सबसे पहले और पूरी दाएँ-से-बाएँ सहायता के साथ, अंग्रेज़ी और 28 अन्य भाषाओं समेत।',
      bn: 'ToolKoraHub 30টি ভাষায় কাজ করে, উর্দু সবার আগে ও সম্পূর্ণ ডান-থেকে-বাম সমর্থনসহ, ইংরেজি ও আরও 28টি ভাষাসহ।',
      ar: 'يعمل ToolKoraHub بـ30 لغة، مع الأردية أولًا ودعم كامل للكتابة من اليمين إلى اليسار، إلى جانب الإنجليزية و28 لغة أخرى.',
      fr: 'ToolKoraHub fonctionne en 30 langues, avec l’ourdou d’abord et une prise en charge complète de droite à gauche, aux côtés de l’anglais et de 28 autres langues.',
      pt: 'O ToolKoraHub funciona em 30 idiomas, com o urdu primeiro e suporte completo da direita para a esquerda, ao lado do inglês e de outros 28 idiomas.',
      id: 'ToolKoraHub bekerja dalam 30 bahasa, dengan Urdu diutamakan dan dukungan penuh kanan-ke-kiri, di samping Inggris dan 28 bahasa lain.',
      ru: 'ToolKoraHub работает на 30 языках: урду в первую очередь и полная поддержка письма справа налево, рядом с английским и 28 другими языками.',
      de: 'ToolKoraHub funktioniert in 30 Sprachen, mit Urdu zuerst und vollständiger Rechts-nach-links-Unterstützung, neben Englisch und 28 anderen Sprachen.',
      ja: 'ToolKoraHubは30言語で動作し、ウルドゥー語を最優先に右から左への表記を完全にサポートし、英語と他の28言語も併せ持ちます。',
      vi: 'ToolKoraHub hoạt động bằng 30 ngôn ngữ, ưu tiên tiếng Urdu với hỗ trợ đầy đủ phải-sang-trái, bên cạnh tiếng Anh và 28 ngôn ngữ khác.',
      tr: 'ToolKoraHub 30 dilde çalışır; Urduca öncelikli ve sağdan sola tam destekli, İngilizce ve 28 diğer dilin yanında.',
      ko: 'ToolKoraHub는 30개 언어로 작동하며, 우르두어를 우선하고 오른쪽에서 왼쪽으로 쓰는 방식을 완전히 지원하고, 영어와 다른 28개 언어도 함께 제공합니다.',
      zh: 'ToolKoraHub 以 30 种语言运行，乌尔都语优先并完全支持从右到左书写，同时提供英语和其他 28 种语言。',
      th: 'ToolKoraHub ทำงานใน 30 ภาษา ให้ภาษาอูรดูมาก่อนและรองรับขวาไปซ้ายเต็มรูปแบบ พร้อมภาษาอังกฤษและอีก 28 ภาษา',
      fa: 'ToolKoraHub به 30 زبان کار می‌کند، با اولویت اردو و پشتیبانی کامل راست‌به‌چپ، در کنار انگلیسی و 28 زبان دیگر.',
      tl: 'Gumagana ang ToolKoraHub sa 30 wika, Urdu ang una at may buong right-to-left support, kasama ang English at 28 iba pang wika.',
      sw: 'ToolKoraHub hufanya kazi kwa lugha 30, Kiurdu kwanza na usaidizi kamili wa kulia-kwenda-kushoto, pamoja na Kiingereza na lugha nyingine 28.',
      pa: 'ToolKoraHub 30 زباناں وچ کم کردا اے، اردو سب توں پہلاں تے پوری سجے توں کھبے سپورٹ نال، انگریزی تے 28 ہور زباناں سمیت۔',
      ps: 'ToolKoraHub په 30 ژبو کار کوي، اردو لومړی او بشپړ ښي-څخه-کیڼ ملاتړ سره، له انګلیسي او 28 نورو ژبو سره.',
      sd: 'ToolKoraHub 30 ٻولين ۾ ڪم ڪري ٿو، اردو پهريان ۽ ساڄي کان کاٻي مڪمل سهڪار سان، انگريزي ۽ 28 ٻين ٻولين سميت.',
      ms: 'ToolKoraHub berfungsi dalam 30 bahasa, dengan Urdu diutamakan dan sokongan penuh kanan-ke-kiri, bersama Inggeris dan 28 bahasa lain.',
      it: 'ToolKoraHub funziona in 30 lingue, con l’urdu prima e pieno supporto da destra a sinistra, insieme a inglese e altre 28 lingue.',
      nl: 'ToolKoraHub werkt in 30 talen, met Urdu eerst en volledige ondersteuning van rechts naar links, naast Engels en 28 andere talen.',
      pl: 'ToolKoraHub działa w 30 językach, z urdu na pierwszym miejscu i pełną obsługą od prawej do lewej, obok angielskiego i 28 innych języków.',
      uk: 'ToolKoraHub працює 30 мовами, з урду насамперед і повною підтримкою справа наліво, поряд з англійською та 28 іншими мовами.',
      ta: 'ToolKoraHub 30 மொழிகளில் இயங்கும், உருது முதலில், வலதுஇருந்து இடது முழு ஆதரவுடன், ஆங்கிலம் மற்றும் 28 பிற மொழிகளுடன்.',
      te: 'ToolKoraHub 30 భాషల్లో పనిచేస్తుంది, ఉర్దూ ముందు, కుడి నుండి ఎడమకు పూర్తి మద్దతుతో, ఇంగ్లీష్ మరియు 28 ఇతర భాషలతో పాటు.',
    },
    'Is {0} free to use?': {
      es: '¿{0} es gratis?',
      hi: 'क्या {0} मुफ़्त है?',
      bn: '{0} কি ফ্রি?',
      ar: 'هل {0} مجاني؟',
      fr: '{0} est-il gratuit ?',
      pt: '{0} é grátis?',
      id: 'Apakah {0} gratis?',
      ru: '{0} бесплатен?',
      de: 'Ist {0} kostenlos?',
      ja: '{0}は無料ですか？',
      vi: '{0} có miễn phí không?',
      tr: '{0} ücretsiz mi?',
      ko: '{0}은(는) 무료인가요?',
      zh: '{0} 免费吗？',
      th: '{0} ฟรีหรือไม่?',
      fa: 'آیا {0} رایگان است؟',
      tl: 'Libre bang gamitin ang {0}?',
      sw: 'Je, {0} ni bure kutumia?',
      pa: 'کی {0} مفت اے؟',
      ps: 'ایا {0} وړیا دی؟',
      sd: 'ڇا {0} مفت آهي؟',
      ms: 'Adakah {0} percuma digunakan?',
      it: '{0} è gratis da usare?',
      nl: 'Is {0} gratis te gebruiken?',
      pl: 'Czy {0} jest darmowe w użyciu?',
      uk: 'Чи безкоштовний {0} у використанні?',
      ta: '{0} பயன்படுத்த இலவசமா?',
      te: '{0} ఉపయోగించడం ఉచితమా?',
    },
    'Yes. {0} on ToolKoraHub is completely free, with no login and no paid plan.': {
      es: 'Sí. {0} en ToolKoraHub es completamente gratis, sin registro y sin plan de pago.',
      hi: 'जी हाँ। ToolKoraHub पर {0} बिल्कुल मुफ़्त है, बिना लॉगिन और बिना किसी पेड प्लान के।',
      bn: 'হ্যাঁ। ToolKoraHub-এ {0} সম্পূর্ণ ফ্রি, লগইন ছাড়া ও কোনো পেইড প্ল্যান ছাড়া।',
      ar: 'نعم. {0} على ToolKoraHub مجاني تمامًا، دون تسجيل دخول ودون أي خطة مدفوعة.',
      fr: 'Oui. {0} sur ToolKoraHub est entièrement gratuit, sans inscription et sans offre payante.',
      pt: 'Sim. {0} no ToolKoraHub é totalmente grátis, sem registo e sem plano pago.',
      id: 'Ya. {0} di ToolKoraHub sepenuhnya gratis, tanpa login dan tanpa paket berbayar.',
      ru: 'Да. {0} на ToolKoraHub полностью бесплатен, без регистрации и без платного тарифа.',
      de: 'Ja. {0} auf ToolKoraHub ist vollständig kostenlos, ohne Anmeldung und ohne Bezahlplan.',
      ja: 'はい。ToolKoraHubの{0}は完全に無料で、ログインも有料プランもありません。',
      vi: 'Có. {0} trên ToolKoraHub hoàn toàn miễn phí, không đăng nhập và không gói trả phí.',
      tr: 'Evet. ToolKoraHub’daki {0} tamamen ücretsizdir; giriş ve ücretli plan yoktur.',
      ko: '네. ToolKoraHub의 {0}은(는) 완전히 무료이며 로그인과 유료 플랜이 없습니다.',
      zh: '是的。ToolKoraHub 上的 {0} 完全免费，无需登录，也没有付费计划。',
      th: 'ใช่ {0} บน ToolKoraHub ฟรีทั้งหมด ไม่ต้องเข้าสู่ระบบและไม่มีแผนจ่ายเงิน',
      fa: 'بله. {0} در ToolKoraHub کاملاً رایگان است، بدون ورود و بدون طرح پولی.',
      tl: 'Oo. Ganap na libre ang {0} sa ToolKoraHub, walang login at walang paid plan.',
      sw: 'Ndiyo. {0} kwenye ToolKoraHub ni bure kabisa, bila kuingia na bila mpango wa kulipia.',
      pa: 'جی ہاں۔ ToolKoraHub اتے {0} بلکل مفت اے، لاگ ان بغیر تے کسے پیڈ پلان بغیر۔',
      ps: 'هو. په ToolKoraHub کې {0} په بشپړ ډول وړیا دی، بې له ننوتلو او بې له پیسو پلانه.',
      sd: 'ها. ToolKoraHub تي {0} بلڪل مفت آهي، لاگ ان ۽ ادا ڪيل پلان کان سواءِ.',
      ms: 'Ya. {0} di ToolKoraHub percuma sepenuhnya, tanpa log masuk dan tanpa pelan berbayar.',
      it: 'Sì. {0} su ToolKoraHub è completamente gratuito, senza accesso e senza piano a pagamento.',
      nl: 'Ja. {0} op ToolKoraHub is helemaal gratis, zonder inloggen en zonder betaald plan.',
      pl: 'Tak. {0} w ToolKoraHub jest całkowicie darmowe, bez logowania i bez płatnego planu.',
      uk: 'Так. {0} на ToolKoraHub повністю безкоштовний, без входу та без платного плану.',
      ta: 'ஆம். ToolKoraHub-இல் {0} முற்றிலும் இலவசம், உள்நுழைவு இல்லை, கட்டண திட்டம் இல்லை.',
      te: 'అవును. ToolKoraHubలో {0} పూర్తిగా ఉచితం, లాగిన్ లేదు, చెల్లింపు ప్లాన్ లేదు.',
    },
    'Are my files uploaded when I use {0}?': {
      es: '¿Mis archivos se suben cuando uso {0}?',
      hi: 'क्या {0} उपयोग करते समय मेरी फ़ाइलें अपलोड होती हैं?',
      bn: '{0} ব্যবহারের সময় আমার ফাইল কি আপলোড হয়?',
      ar: 'هل تُرفع ملفاتي عند استخدام {0}؟',
      fr: 'Mes fichiers sont-ils envoyés quand j’utilise {0} ?',
      pt: 'Os meus ficheiros são enviados quando uso {0}?',
      id: 'Apakah berkas saya diunggah saat menggunakan {0}?',
      ru: 'Мои файлы загружаются при использовании {0}?',
      de: 'Werden meine Dateien hochgeladen, wenn ich {0} nutze?',
      ja: '{0}を使うとき、私のファイルはアップロードされますか？',
      vi: 'Tệp của tôi có được tải lên khi dùng {0} không?',
      tr: '{0} kullandığımda dosyalarım yükleniyor mu?',
      ko: '{0}을(를) 쓸 때 파일이 업로드되나요?',
      zh: '使用 {0} 时我的文件会上传吗？',
      th: 'ไฟล์ของฉันถูกอัปโหลดเมื่อใช้ {0} หรือไม่?',
      fa: 'وقتی از {0} استفاده می‌کنم فایل‌هایم بارگذاری می‌شوند؟',
      tl: 'Ina-upload ba ang files ko kapag ginagamit ko ang {0}?',
      sw: 'Je, faili zangu hupakiwa ninapotumia {0}?',
      pa: 'کی {0} ورتدے ویلے میریاں فائلاں اپلوڈ ہوندیاں نیں؟',
      ps: 'ایا {0} کارولو پر مهال فایلونه مې پورته کېږي؟',
      sd: 'ڇا {0} استعمال ڪرڻ وقت منهنجون فائيلون اپلوڊ ٿين ٿيون؟',
      ms: 'Adakah fail saya dimuat naik apabila saya menggunakan {0}?',
      it: 'I miei file vengono caricati quando uso {0}?',
      nl: 'Worden mijn bestanden geüpload wanneer ik {0} gebruik?',
      pl: 'Czy moje pliki są wysyłane, gdy używam {0}?',
      uk: 'Чи завантажуються мої файли, коли я використовую {0}?',
      ta: '{0} பயன்படுத்தும்போது என் கோப்புகள் பதிவேற்றப்படுமா?',
      te: '{0} ఉపయోగించినప్పుడు నా ఫైళ్లు అప్‌లోడ్ అవుతాయా?',
    },
    'No. {0} runs in your browser, so your files stay on your device and are not uploaded.': {
      es: 'No. {0} funciona en tu navegador, así que tus archivos se quedan en tu dispositivo y no se suben.',
      hi: 'नहीं। {0} आपके ब्राउज़र में चलता है, इसलिए आपकी फ़ाइलें आपके डिवाइस पर ही रहती हैं और अपलोड नहीं होतीं।',
      bn: 'না। {0} আপনার ব্রাউজারে চলে, তাই আপনার ফাইল আপনার ডিভাইসেই থাকে এবং আপলোড হয় না।',
      ar: 'لا. يعمل {0} في متصفحك، فتبقى ملفاتك على جهازك ولا تُرفع.',
      fr: 'Non. {0} fonctionne dans votre navigateur, vos fichiers restent donc sur votre appareil et ne sont pas envoyés.',
      pt: 'Não. {0} funciona no seu navegador, por isso os seus ficheiros ficam no seu dispositivo e não são enviados.',
      id: 'Tidak. {0} berjalan di browser Anda, jadi berkas Anda tetap di perangkat Anda dan tidak diunggah.',
      ru: 'Нет. {0} работает в вашем браузере, поэтому ваши файлы остаются на вашем устройстве и не загружаются.',
      de: 'Nein. {0} läuft in deinem Browser, deine Dateien bleiben also auf deinem Gerät und werden nicht hochgeladen.',
      ja: 'いいえ。{0}はブラウザで動作するため、ファイルは端末にとどまり、アップロードされません。',
      vi: 'Không. {0} chạy trong trình duyệt của bạn, nên tệp ở lại trên thiết bị và không được tải lên.',
      tr: 'Hayır. {0} tarayıcında çalışır; bu yüzden dosyaların cihazında kalır ve yüklenmez.',
      ko: '아니요. {0}은(는) 브라우저에서 실행되므로 파일은 기기에 남고 업로드되지 않습니다.',
      zh: '不会。{0} 在浏览器中运行，所以文件留在你的设备上，不会上传。',
      th: 'ไม่ {0} ทำงานในเบราว์เซอร์ของคุณ ไฟล์จึงอยู่บนอุปกรณ์และไม่ถูกอัปโหลด',
      fa: 'نه. {0} در مرورگرتان کار می‌کند، پس فایل‌هایتان روی دستگاهتان می‌مانند و بارگذاری نمی‌شوند.',
      tl: 'Hindi. Tumatakbo ang {0} sa browser mo, kaya nananatili ang files mo sa device mo at hindi ina-upload.',
      sw: 'Hapana. {0} hufanya kazi kwenye kivinjari chako, kwa hivyo faili zako hubaki kwenye kifaa chako na hazipakiwi.',
      pa: 'نہیں۔ {0} تہاڈے براؤزر وچ چلدا اے، ایس لئی فائلاں تہاڈے آلے اتے رہندیاں نیں تے اپلوڈ نہیں ہوندیاں۔',
      ps: 'نه. {0} ستاسو په براوزر کې کار کوي، نو فایلونه مو په وسیله کې پاتې کېږي او نه پورته کېږي.',
      sd: 'نه. {0} توهان جي برائوزر ۾ هلي ٿو، تنهن ڪري توهان جون فائيلون توهان جي ڊوائيس تي رهن ٿيون ۽ اپلوڊ نٿيون ٿين.',
      ms: 'Tidak. {0} berjalan dalam pelayar anda, jadi fail anda kekal pada peranti anda dan tidak dimuat naik.',
      it: 'No. {0} funziona nel browser, quindi i file restano sul tuo dispositivo e non vengono caricati.',
      nl: 'Nee. {0} werkt in je browser, dus je bestanden blijven op je apparaat en worden niet geüpload.',
      pl: 'Nie. {0} działa w Twojej przeglądarce, więc Twoje pliki zostają na Twoim urządzeniu i nie są wysyłane.',
      uk: 'Ні. {0} працює у вашому браузері, тож ваші файли залишаються на вашому пристрої та не завантажуються.',
      ta: 'இல்லை. {0} உங்கள் உலாவியில் இயங்கும், எனவே உங்கள் கோப்புகள் உங்கள் சாதனத்திலேயே இருக்கும், பதிவேற்றப்படாது.',
      te: 'కాదు. {0} మీ బ్రౌజర్‌లో నడుస్తుంది, కాబట్టి మీ ఫైళ్లు మీ పరికరంలోనే ఉంటాయి, అప్‌లోడ్ కావు.',
    },
    'Do I need to install anything or create an account for {0}?': {
      es: '¿Necesito instalar algo o crear una cuenta para {0}?',
      hi: 'क्या {0} के लिए कुछ इंस्टॉल करना या खाता बनाना पड़ता है?',
      bn: '{0}-এর জন্য কিছু ইনস্টল বা অ্যাকাউন্ট বানাতে হবে কি?',
      ar: 'هل أحتاج إلى تثبيت شيء أو إنشاء حساب لـ{0}؟',
      fr: 'Dois-je installer quelque chose ou créer un compte pour {0} ?',
      pt: 'Preciso de instalar algo ou criar uma conta para {0}?',
      id: 'Apakah saya perlu menginstal sesuatu atau membuat akun untuk {0}?',
      ru: 'Нужно ли что-то устанавливать или создавать учётную запись для {0}?',
      de: 'Muss ich etwas installieren oder ein Konto für {0} erstellen?',
      ja: '{0}のために何かインストールしたりアカウントを作ったりする必要がありますか？',
      vi: 'Tôi có cần cài đặt gì hoặc tạo tài khoản cho {0} không?',
      tr: '{0} için bir şey kurmam ya da hesap oluşturmam gerekir mi?',
      ko: '{0}을(를) 위해 무언가를 설치하거나 계정을 만들어야 하나요?',
      zh: '我需要为 {0} 安装什么或创建账户吗？',
      th: 'ฉันต้องติดตั้งอะไรหรือสร้างบัญชีสำหรับ {0} หรือไม่?',
      fa: 'آیا برای {0} باید چیزی نصب کنم یا حساب بسازم؟',
      tl: 'Kailangan ko bang mag-install ng anuman o gumawa ng account para sa {0}?',
      sw: 'Je, ninahitaji kusakinisha chochote au kuunda akaunti kwa {0}?',
      pa: 'کی {0} لئی کجھ انسٹال کرنا یا اکاؤنٹ بنانا پیندا اے؟',
      ps: 'ایا {0} لپاره څه نصبولو یا حساب جوړولو ته اړتیا لرم؟',
      sd: 'ڇا {0} لاءِ ڪجهه انسٽال ڪرڻ يا اڪائونٽ ٺاهڻو پوي ٿو؟',
      ms: 'Adakah saya perlu memasang apa-apa atau membuat akaun untuk {0}?',
      it: 'Devo installare qualcosa o creare un account per {0}?',
      nl: 'Moet ik iets installeren of een account maken voor {0}?',
      pl: 'Czy muszę coś instalować lub zakładać konto dla {0}?',
      uk: 'Чи потрібно мені щось встановлювати або створювати обліковий запис для {0}?',
      ta: '{0}-க்கு ஏதாவது நிறுவவோ கணக்கு உருவாக்கவோ வேண்டுமா?',
      te: '{0} కోసం ఏదైనా ఇన్‌స్టాల్ చేయాలా లేదా ఖాతా సృష్టించాలా?',
    },
    'No. Open {0} in your browser and use it straight away — no installation, no login. It works in 30 languages, including Urdu.': {
      es: 'No. Abre {0} en tu navegador y úsalo enseguida: sin instalación, sin registro. Funciona en 30 idiomas, incluido el urdu.',
      hi: 'नहीं। {0} ब्राउज़र में खोलें और तुरंत उपयोग करें — न इंस्टॉल, न लॉगिन। यह उर्दू समेत 30 भाषाओं में काम करता है।',
      bn: 'না। {0} ব্রাউজারে খুলুন ও সঙ্গে সঙ্গে ব্যবহার করুন — ইনস্টল নয়, লগইন নয়। এটি উর্দুসহ 30টি ভাষায় কাজ করে।',
      ar: 'لا. افتح {0} في متصفحك واستخدمه فورًا — دون تثبيت، دون تسجيل دخول. يعمل بـ30 لغة، منها الأردية.',
      fr: 'Non. Ouvrez {0} dans votre navigateur et utilisez-le tout de suite : sans installation, sans inscription. Il fonctionne en 30 langues, dont l’ourdou.',
      pt: 'Não. Abra {0} no seu navegador e use-o de imediato: sem instalação, sem registo. Funciona em 30 idiomas, incluindo urdu.',
      id: 'Tidak. Buka {0} di browser Anda dan gunakan langsung — tanpa instalasi, tanpa login. Alat ini bekerja dalam 30 bahasa, termasuk Urdu.',
      ru: 'Нет. Откройте {0} в браузере и используйте сразу — без установки, без регистрации. Работает на 30 языках, включая урду.',
      de: 'Nein. Öffne {0} in deinem Browser und nutze es sofort — keine Installation, keine Anmeldung. Es funktioniert in 30 Sprachen, einschließlich Urdu.',
      ja: 'いいえ。{0}をブラウザで開いてすぐ使ってください — インストールもログインも不要です。ウルドゥー語を含む30言語で動作します。',
      vi: 'Không. Mở {0} trong trình duyệt và dùng ngay — không cài đặt, không đăng nhập. Nó hoạt động bằng 30 ngôn ngữ, gồm tiếng Urdu.',
      tr: 'Hayır. {0} aracını tarayıcında aç ve hemen kullan — kurulum yok, giriş yok. Urduca dahil 30 dilde çalışır.',
      ko: '아니요. 브라우저에서 {0}을(를) 열고 바로 쓰세요 — 설치도 로그인도 없습니다. 우르두어를 포함해 30개 언어로 작동합니다.',
      zh: '不需要。在浏览器中打开 {0} 并立即使用 — 无需安装、无需登录。它以包括乌尔都语在内的 30 种语言运行。',
      th: 'ไม่ เปิด {0} ในเบราว์เซอร์และใช้ทันที — ไม่ต้องติดตั้ง ไม่ต้องเข้าสู่ระบบ ทำงานใน 30 ภาษารวมภาษาอูรดู',
      fa: 'نه. {0} را در مرورگرتان باز کنید و فوراً استفاده کنید — بدون نصب، بدون ورود. به 30 زبان از جمله اردو کار می‌کند.',
      tl: 'Hindi. Buksan ang {0} sa browser mo at gamitin agad — walang installation, walang login. Gumagana ito sa 30 wika, kasama ang Urdu.',
      sw: 'Hapana. Fungua {0} kwenye kivinjari chako na uitumie mara moja — bila kusakinisha, bila kuingia. Hufanya kazi kwa lugha 30, ikiwa ni pamoja na Kiurdu.',
      pa: 'نہیں۔ {0} براؤزر وچ کھولو تے فوراً ورتو — نہ انسٹال، نہ لاگ ان۔ ایہہ اردو سمیت 30 زباناں وچ کم کردا اے۔',
      ps: 'نه. {0} په براوزر کې پرانیزئ او سمدستي یې وکاروئ — بې له نصبولو، بې له ننوتلو. په 30 ژبو کار کوي، اردو په شمول.',
      sd: 'نه. {0} برائوزر ۾ کوليو ۽ هڪدم استعمال ڪريو — نه انسٽال، نه لاگ ان. هي اردو سميت 30 ٻولين ۾ ڪم ڪري ٿو.',
      ms: 'Tidak. Buka {0} dalam pelayar anda dan gunakannya terus — tiada pemasangan, tiada log masuk. Ia berfungsi dalam 30 bahasa, termasuk Urdu.',
      it: 'No. Apri {0} nel browser e usalo subito — nessuna installazione, nessun accesso. Funziona in 30 lingue, incluso l’urdu.',
      nl: 'Nee. Open {0} in je browser en gebruik het meteen — geen installatie, geen inloggen. Het werkt in 30 talen, waaronder Urdu.',
      pl: 'Nie. Otwórz {0} w przeglądarce i używaj od razu — bez instalacji, bez logowania. Działa w 30 językach, w tym urdu.',
      uk: 'Ні. Відкрийте {0} у браузері та користуйтеся одразу — без встановлення, без входу. Працює 30 мовами, включно з урду.',
      ta: 'இல்லை. {0}-ஐ உலாவியில் திறந்து உடனே பயன்படுத்தவும் — நிறுவல் இல்லை, உள்நுழைவு இல்லை. உருது உட்பட 30 மொழிகளில் இயங்கும்.',
      te: 'కాదు. {0}ను బ్రౌజర్‌లో తెరిచి వెంటనే ఉపయోగించండి — ఇన్‌స్టాల్ లేదు, లాగిన్ లేదు. ఉర్దూతో సహా 30 భాషల్లో పనిచేస్తుంది.',
    },
  };
  const pick = (en: string, ur: string) =>
    faqI18n[en]?.[lang] ?? tr(lang, en, ur);
  return pairs.map(([qEn, aEn, qUr, aUr]) => ({
    q: fill(pick(qEn, qUr)),
    a: fill(pick(aEn, aUr)),
  }));
}

// DEC-192: guides mentioned tools as plain text with no way to reach
// them. Link each guide to the real tools it discusses (only routes
// that exist in the prerendered set are emitted).
const GUIDE_TOOLS: Record<string, string[]> = {
  'guide-form-photo-sizes': ['passport-photo-maker', 'compress-image-to-50kb', 'image-compressor', 'image-resizer'],
  'guide-pdf-for-online-forms': ['pdf-merger', 'pdf-compressor', 'pdf-splitter', 'image-to-pdf'],
  'guide-bijli-bill-slab': ['bijli-bill-calculator-pakistan'],
  'guide-zakat-calculation': ['zakat-calculator-pakistan'],
  'guide-salary-tax-pakistan': ['pakistan-salary-tax-calculator'],
  'guide-marla-kanal-acre': ['marla-kanal-acre-converter'],
  'guide-invoice-for-freelancers': ['invoice-generator-hub'],
  'guide-urdu-tools': ['word-counter', 'roman-urdu-to-urdu-converter'],
};
function guideToolLinks(page: PrerenderPage, lang: Lang, related: PrerenderPage[]): string {
  const slugs = page.slug ? GUIDE_TOOLS[page.slug] : undefined;
  if (!slugs) return '';
  const items = slugs
    .map((slug) => related.find((r) => r.slug === slug))
    .filter((r): r is PrerenderPage => Boolean(r))
    .map((r) => `<li><a href="/${lang}/${r.routePath}/">${escText(cleanTitle(loc(r.title, lang)))}</a></li>`)
    .join('');
  if (!items) return '';
  const heading = tr(lang, 'Tools in this guide', {
    ur: 'اس گائیڈ کے ٹولز',
    es: 'Herramientas de esta guía', hi: 'इस गाइड के टूल', bn: 'এই গাইডের টুল',
    ar: 'أدوات هذا الدليل', fr: 'Outils de ce guide', pt: 'Ferramentas deste guia',
    id: 'Alat dalam panduan ini', ru: 'Инструменты из этого руководства',
    de: 'Tools in dieser Anleitung', ja: 'このガイドのツール', vi: 'Công cụ trong hướng dẫn này',
    tr: 'Bu rehberdeki araçlar', ko: '이 가이드의 도구', zh: '本指南中的工具',
    th: 'เครื่องมือในคู่มือนี้', fa: 'ابزارهای این راهنما',
  });
  return `<h2 class="tv-static-h2">${escText(heading)}</h2><ul class="tv-static-ul">${items}</ul>`;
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
        : HOME_META_I18N[lang].heading
    : cleanTitle(loc(page.title, lang));
  const urlFor = (l: Lang) =>
    page.routePath ? `${origin}/${l}/${page.routePath}/` : `${origin}/${l}/`;
  const canonical = urlFor(lang);

  // DEC-140 tier: hreflang only for indexed locales (+x-default
  // below). EN+UR index every prerendered page; the twenty-eight i18n
  // languages (es/hi/bn/ar/fr/pt/id/ru/de/ja/vi/tr/ko/zh/th/fa/tl/
  // sw/pa/ps/sd/ms/it/nl/pl/uk/ta/te) index the priority tools with
  // fully translated inner content (*_INDEXED_TOOL_SLUGS) plus home,
  // hubs, category hubs and trust/guide pages, whose copy is
  // hand-translated in all twenty-eight languages (completeness
  // asserted at the top of this file; pa Shahmukhi RTL, ps RTL, sd
  // Arabic-script RTL). Every locale now indexes home/hubs/
  // categories/trust + the 194 priority tools (EN/UR also index
  // batch-image-processor).
  const nonToolIndexable = Boolean(page.isHome || page.isHub || page.bodySections);
  const esIndexable = Boolean(
    nonToolIndexable
    || (page.slug && ES_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const hiIndexable = Boolean(
    nonToolIndexable
    || (page.slug && HI_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const bnIndexable = Boolean(
    nonToolIndexable
    || (page.slug && BN_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const arIndexable = Boolean(
    nonToolIndexable
    || (page.slug && AR_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const frIndexable = Boolean(
    nonToolIndexable
    || (page.slug && FR_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const ptIndexable = Boolean(
    nonToolIndexable
    || (page.slug && PT_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const idIndexable = Boolean(
    nonToolIndexable
    || (page.slug && ID_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const ruIndexable = Boolean(
    nonToolIndexable
    || (page.slug && RU_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const deIndexable = Boolean(
    nonToolIndexable
    || (page.slug && DE_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const jaIndexable = Boolean(
    nonToolIndexable
    || (page.slug && JA_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const viIndexable = Boolean(
    nonToolIndexable
    || (page.slug && VI_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const trIndexable = Boolean(
    nonToolIndexable
    || (page.slug && TR_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const koIndexable = Boolean(
    nonToolIndexable
    || (page.slug && KO_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const zhIndexable = Boolean(
    nonToolIndexable
    || (page.slug && ZH_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const thIndexable = Boolean(
    nonToolIndexable
    || (page.slug && TH_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const faIndexable = Boolean(
    nonToolIndexable
    || (page.slug && FA_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const tlIndexable = Boolean(
    nonToolIndexable
    || (page.slug && TL_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const swIndexable = Boolean(
    nonToolIndexable
    || (page.slug && SW_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const paIndexable = Boolean(
    nonToolIndexable
    || (page.slug && PA_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const psIndexable = Boolean(
    nonToolIndexable
    || (page.slug && PS_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const sdIndexable = Boolean(
    nonToolIndexable
    || (page.slug && SD_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const msIndexable = Boolean(
    nonToolIndexable
    || (page.slug && MS_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const itIndexable = Boolean(
    nonToolIndexable
    || (page.slug && IT_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const nlIndexable = Boolean(
    nonToolIndexable
    || (page.slug && NL_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const plIndexable = Boolean(
    nonToolIndexable
    || (page.slug && PL_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const ukIndexable = Boolean(
    nonToolIndexable
    || (page.slug && UK_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const taIndexable = Boolean(
    nonToolIndexable
    || (page.slug && TA_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const teIndexable = Boolean(
    nonToolIndexable
    || (page.slug && TE_INDEXED_TOOL_SLUGS.has(page.slug)),
  );
  const indexedLangs = [
    'en',
    'ur',
    ...(esIndexable ? ['es'] : []),
    ...(hiIndexable ? ['hi'] : []),
    ...(bnIndexable ? ['bn'] : []),
    ...(arIndexable ? ['ar'] : []),
    ...(frIndexable ? ['fr'] : []),
    ...(ptIndexable ? ['pt'] : []),
    ...(idIndexable ? ['id'] : []),
    ...(ruIndexable ? ['ru'] : []),
    ...(deIndexable ? ['de'] : []),
    ...(jaIndexable ? ['ja'] : []),
    ...(viIndexable ? ['vi'] : []),
    ...(trIndexable ? ['tr'] : []),
    ...(koIndexable ? ['ko'] : []),
    ...(zhIndexable ? ['zh'] : []),
    ...(thIndexable ? ['th'] : []),
    ...(faIndexable ? ['fa'] : []),
    ...(tlIndexable ? ['tl'] : []),
    ...(swIndexable ? ['sw'] : []),
    ...(paIndexable ? ['pa'] : []),
    ...(psIndexable ? ['ps'] : []),
    ...(sdIndexable ? ['sd'] : []),
    ...(msIndexable ? ['ms'] : []),
    ...(itIndexable ? ['it'] : []),
    ...(nlIndexable ? ['nl'] : []),
    ...(plIndexable ? ['pl'] : []),
    ...(ukIndexable ? ['uk'] : []),
    ...(taIndexable ? ['ta'] : []),
    ...(teIndexable ? ['te'] : []),
  ] as Lang[];
  const hreflangTag = (l: Lang) => (l === 'ur' ? 'ur-PK' : l);
  // DEC-195 (hreflang full verify, all 6,720 pages): the 28 noindex
  // batch-image-processor pages emitted alternates to en/ur, but en/ur
  // never linked back — 84 non-reciprocal links. A noindex page now
  // emits no hreflang cluster at all; indexed pages are unchanged.
  const selfIndexed = indexedLangs.includes(lang);
  const hreflang = (selfIndexed ? indexedLangs : []).map(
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
                  .filter((sec) => !sec.excludeFromSchema).flatMap((sec) => sec.tools)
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
              offers: { '@type': 'Offer', price: '0' },
              browserRequirements: 'Requires JavaScript. Requires HTML5.',
            }),
        ...(toolKeywords(page, lang) ? { keywords: toolKeywords(page, lang) } : {}),
        author: { '@id': `${origin}/#zainab-fatima` },
        ...(page.bodySections
          ? { dateModified: TRUST_PAGES_UPDATED, inLanguage: lang }
          : {}),
      },
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: 'ToolKoraHub',
        url: `${origin}/`,
        logo: `${origin}/logo.webp`,
        founder: { '@id': `${origin}/#zainab-fatima` },
        sameAs: ['https://www.instagram.com/buildwithzainab_/'],
      },
      {
        '@type': 'Person',
        '@id': `${origin}/#zainab-fatima`,
        name: 'Zainab Fatima',
        url: `${origin}/${lang}/about/`,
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
                ...(page.categorySlug && page.category && !page.isHub
                  ? [
                      {
                        '@type': 'ListItem',
                        position: 2,
                        name: cleanTitle(loc(page.category, lang)),
                        item: `${origin}/${lang}/${page.categorySlug}/`,
                      },
                    ]
                  : []),
                {
                  '@type': 'ListItem',
                  position: page.categorySlug && page.category && !page.isHub ? 3 : 2,
                  name: heading,
                  item: canonical,
                },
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
      : [...(ownHub ? [ownHub] : []), ...sameCategory, ...(sameCategory.length >= 3 ? [] : popular)];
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
          ? tr(lang, 'Popular free tools', {
              ur: 'مقبول مفت ٹولز',
              es: 'Herramientas gratuitas populares',
              hi: 'लोकप्रिय मुफ़्त टूल',
              bn: 'জনপ্রিয় ফ্রি টুল',
              ar: 'أدوات مجانية شائعة',
              fr: 'Outils gratuits populaires',
              pt: 'Ferramentas gratuitas populares',
              id: 'Alat gratis populer',
              ru: 'Популярные бесплатные инструменты',
              de: 'Beliebte kostenlose Tools',
              ja: '人気の無料ツール',
              vi: 'Công cụ miễn phí phổ biến',
              tr: 'Popüler ücretsiz araçlar',
              ko: '인기 무료 도구',
              zh: '热门免费工具',
              th: 'เครื่องมือฟรียอดนิยม',
              fa: 'ابزارهای رایگان محبوب',
            })
          : tr(lang, 'More free tools', {
              ur: 'مزید مفت ٹولز',
              es: 'Más herramientas gratuitas',
              hi: 'और मुफ़्त टूल',
              bn: 'আরও ফ্রি টুল',
              ar: 'المزيد من الأدوات المجانية',
              fr: 'Plus d’outils gratuits',
              pt: 'Mais ferramentas gratuitas',
              id: 'Alat gratis lainnya',
              ru: 'Ещё бесплатные инструменты',
              de: 'Mehr kostenlose Tools',
              ja: 'その他の無料ツール',
              vi: 'Thêm công cụ miễn phí',
              tr: 'Daha fazla ücretsiz araç',
              ko: '무료 도구 더 보기',
              zh: '更多免费工具',
              th: 'เครื่องมือฟรีเพิ่มเติม',
              fa: 'ابزارهای رایگان بیشتر',
            }),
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
  // the rest. Spanish/Hindi/Bengali/Arabic/French/Portuguese/
  // Indonesian/Russian/German/Japanese/Vietnamese/Turkish/Korean/Chinese/Thai/Persian/
  // Tagalog/Swahili/Punjabi/Pashto/Sindhi/Malay/Italian/Dutch/Polish/Ukrainian/Tamil/Telugu inner
  // content (toolContentEs/Hi/Bn/Ar/Fr/Pt/Id/Ru/De/Ja/Vi/Tr/Ko/Zh/Th/Fa/Tl/Sw/Pa/Ps/Sd/Ms/It/Nl/Pl/Uk/Ta/Te.ts) is
  // merged here for /es/, /hi/, /bn/, /ar/, /fr/, /pt/, /id/, /ru/,
  // /de/, /ja/, /vi/, /tr/, /ko/, /zh/, /th/, /fa/, /tl/, /sw/, /pa/, /ps/ /sd/ /ms/ /it/ /nl/ /pl/ /uk/ /ta/ and /te/ pages, falling back to the EN sections
  // where a tool is not translated yet. Other locales are noindex
  // tier; they keep the short how-to rather than English body text
  // under a translated heading.
  // Priority tools in twenty-eight i18n languages are indexed
  // (robots meta below, sitemap/hreflang in generate-seo.ts) now
  // that inner content is complete for all 194 in each; home, hub,
  // category and trust/guide pages are indexed in the same
  // twenty-eight home/trust languages (hand-translated copy).
  // Other pages in all twenty-eight languages stay noindex.
  const sectionHtml = (sec: ToolContentSection) =>
    `<h2 class="tv-static-h2">${escText(sec.heading)}</h2>` +
    sec.body.map((para) => `<p class="tv-static-body-p">${escText(para)}</p>`).join('');
  let contentBlock = '';
  if ((lang === 'en' || lang === 'ur' || lang === 'es' || lang === 'hi' || lang === 'bn' || lang === 'ar' || lang === 'fr' || lang === 'pt' || lang === 'id' || lang === 'ru' || lang === 'de' || lang === 'ja' || lang === 'vi' || lang === 'tr' || lang === 'ko' || lang === 'zh' || lang === 'th' || lang === 'fa' || lang === 'tl' || lang === 'sw' || lang === 'pa' || lang === 'ps' || lang === 'sd' || lang === 'ms' || lang === 'it' || lang === 'nl' || lang === 'pl' || lang === 'uk' || lang === 'ta' || lang === 'te') && page.slug && !page.isHome && !page.bodySections) {
    const toolContent = TOOL_CONTENT[page.slug];
    const sections = lang === 'es'
      ? (TOOL_CONTENT_ES[page.slug] ?? toolContent?.en)
      : lang === 'hi'
        ? (TOOL_CONTENT_HI[page.slug] ?? toolContent?.en)
        : lang === 'bn'
          ? (TOOL_CONTENT_BN[page.slug] ?? toolContent?.en)
          : lang === 'ar'
            ? (TOOL_CONTENT_AR[page.slug] ?? toolContent?.en)
            : lang === 'fr'
              ? (TOOL_CONTENT_FR[page.slug] ?? toolContent?.en)
              : lang === 'pt'
                ? (TOOL_CONTENT_PT[page.slug] ?? toolContent?.en)
                : lang === 'id'
                  ? (TOOL_CONTENT_ID[page.slug] ?? toolContent?.en)
                  : lang === 'ru'
                    ? (TOOL_CONTENT_RU[page.slug] ?? toolContent?.en)
                    : lang === 'de'
                      ? (TOOL_CONTENT_DE[page.slug] ?? toolContent?.en)
                      : lang === 'ja'
                        ? (TOOL_CONTENT_JA[page.slug] ?? toolContent?.en)
                        : lang === 'vi'
                          ? (TOOL_CONTENT_VI[page.slug] ?? toolContent?.en)
                          : lang === 'tr'
                            ? (TOOL_CONTENT_TR[page.slug] ?? toolContent?.en)
                            : lang === 'ko'
                              ? (TOOL_CONTENT_KO[page.slug] ?? toolContent?.en)
                            : lang === 'zh'
                              ? (TOOL_CONTENT_ZH[page.slug] ?? toolContent?.en)
                            : lang === 'th'
                              ? (TOOL_CONTENT_TH[page.slug] ?? toolContent?.en)
                            : lang === 'fa'
                              ? (TOOL_CONTENT_FA[page.slug] ?? toolContent?.en)
                            : lang === 'tl'
                              ? (TOOL_CONTENT_TL[page.slug] ?? toolContent?.en)
                            : lang === 'sw'
                              ? (TOOL_CONTENT_SW[page.slug] ?? toolContent?.en)
                            : lang === 'pa'
                              ? (TOOL_CONTENT_PA[page.slug] ?? toolContent?.en)
                            : lang === 'ps'
                              ? (TOOL_CONTENT_PS[page.slug] ?? toolContent?.en)
                            : lang === 'sd'
                              ? (TOOL_CONTENT_SD[page.slug] ?? toolContent?.en)
                            : lang === 'ms'
                              ? (TOOL_CONTENT_MS[page.slug] ?? toolContent?.en)
                            : lang === 'it'
                              ? (TOOL_CONTENT_IT[page.slug] ?? toolContent?.en)
                            : lang === 'nl'
                              ? (TOOL_CONTENT_NL[page.slug] ?? toolContent?.en)
                            : lang === 'pl'
                              ? (TOOL_CONTENT_PL[page.slug] ?? toolContent?.en)
                            : lang === 'uk'
                              ? (TOOL_CONTENT_UK[page.slug] ?? toolContent?.en)
                            : lang === 'ta'
                              ? (TOOL_CONTENT_TA[page.slug] ?? toolContent?.en)
                            : lang === 'te'
                              ? (TOOL_CONTENT_TE[page.slug] ?? toolContent?.en)
        : toolContent?.[lang];
    if (sections) contentBlock += sections.map(sectionHtml).join('');
    const method = CALCULATOR_METHOD[page.slug];
    if (method && !toolContent) {
      contentBlock += sectionHtml({
        heading: lang === 'ur' ? 'حساب کا طریقہ' : lang === 'es' ? 'Cómo se calcula' : lang === 'hi' ? 'इसकी गणना कैसे होती है' : lang === 'bn' ? 'কীভাবে হিসাব করা হয়' : lang === 'ar' ? 'طريقة الحساب' : lang === 'fr' ? 'Comment c’est calculé' : lang === 'pt' ? 'Como isto é calculado' : lang === 'id' ? 'Cara menghitungnya' : lang === 'ru' ? 'Как это рассчитывается' : lang === 'de' ? 'So wird es berechnet' : lang === 'ja' ? '計算方法' : lang === 'vi' ? 'Cách tính' : lang === 'tr' ? 'Bu nasıl hesaplanır' : lang === 'ko' ? '계산 방법' : lang === 'zh' ? '计算方法' : lang === 'th' ? 'วิธีคำนวณ' : lang === 'fa' ? 'روش محاسبه' : lang === 'tl' ? 'Paano ito kinakalkula' : lang === 'sw' ? 'Jinsi inavyohesabiwa' : lang === 'pa' ? 'حساب دا طریقہ' : lang === 'ps' ? 'د محاسبې طریقه' : lang === 'sd' ? 'حساب جو طريقو' : lang === 'ms' ? 'Cara ia dikira' : lang === 'it' ? 'Come viene calcolato' : lang === 'nl' ? 'Hoe dit wordt berekend' : lang === 'pl' ? 'Jak to jest obliczane' : lang === 'uk' ? 'Як це обчислюється' : lang === 'ta' ? 'இது எப்படி கணக்கிடப்படுகிறது': lang === 'te' ? 'ఇది ఎలా లెక్కించబడుతుంది' : 'How this is calculated',
        body: [lang === 'es'
          ? (CALCULATOR_METHOD_ES[page.slug] ?? method.en)
          : lang === 'hi'
            ? (CALCULATOR_METHOD_HI[page.slug] ?? method.en)
            : lang === 'bn'
              ? (CALCULATOR_METHOD_BN[page.slug] ?? method.en)
              : lang === 'ar'
                ? (CALCULATOR_METHOD_AR[page.slug] ?? method.en)
                : lang === 'fr'
                  ? (CALCULATOR_METHOD_FR[page.slug] ?? method.en)
                  : lang === 'pt'
                    ? (CALCULATOR_METHOD_PT[page.slug] ?? method.en)
                    : lang === 'id'
                      ? (CALCULATOR_METHOD_ID[page.slug] ?? method.en)
                      : lang === 'ru'
                        ? (CALCULATOR_METHOD_RU[page.slug] ?? method.en)
                        : lang === 'de'
                          ? (CALCULATOR_METHOD_DE[page.slug] ?? method.en)
                          : lang === 'ja'
                            ? (CALCULATOR_METHOD_JA[page.slug] ?? method.en)
                            : lang === 'vi'
                              ? (CALCULATOR_METHOD_VI[page.slug] ?? method.en)
                              : lang === 'tr'
                                ? (CALCULATOR_METHOD_TR[page.slug] ?? method.en)
                                : lang === 'ko'
                                  ? (CALCULATOR_METHOD_KO[page.slug] ?? method.en)
                                : lang === 'zh'
                                  ? (CALCULATOR_METHOD_ZH[page.slug] ?? method.en)
                                : lang === 'th'
                                  ? (CALCULATOR_METHOD_TH[page.slug] ?? method.en)
                                : lang === 'fa'
                                  ? (CALCULATOR_METHOD_FA[page.slug] ?? method.en)
                                : lang === 'tl'
                                  ? (CALCULATOR_METHOD_TL[page.slug] ?? method.en)
                                : lang === 'sw'
                                  ? (CALCULATOR_METHOD_SW[page.slug] ?? method.en)
                                : lang === 'pa'
                                  ? (CALCULATOR_METHOD_PA[page.slug] ?? method.en)
                                : lang === 'ps'
                                  ? (CALCULATOR_METHOD_PS[page.slug] ?? method.en)
                                : lang === 'sd'
                                  ? (CALCULATOR_METHOD_SD[page.slug] ?? method.en)
                                : lang === 'ms'
                                  ? (CALCULATOR_METHOD_MS[page.slug] ?? method.en)
                                : lang === 'it'
                                  ? (CALCULATOR_METHOD_IT[page.slug] ?? method.en)
                                : lang === 'nl'
                                  ? (CALCULATOR_METHOD_NL[page.slug] ?? method.en)
                                : lang === 'pl'
                                  ? (CALCULATOR_METHOD_PL[page.slug] ?? method.en)
                                : lang === 'uk'
                                  ? (CALCULATOR_METHOD_UK[page.slug] ?? method.en)
                                : lang === 'ta'
                                  ? (CALCULATOR_METHOD_TA[page.slug] ?? method.en)
                                : lang === 'te'
                                  ? (CALCULATOR_METHOD_TE[page.slug] ?? method.en)
                : method[lang]],
      });
    }
    const guidance = page.categorySlug && !page.isHub ? CATEGORY_GUIDANCE[page.categorySlug] : undefined;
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
              : lang === 'fr'
                ? (CATEGORY_GUIDANCE_FR[page.categorySlug as string] ?? guidance.en)
                : lang === 'pt'
                  ? (CATEGORY_GUIDANCE_PT[page.categorySlug as string] ?? guidance.en)
                  : lang === 'id'
                    ? (CATEGORY_GUIDANCE_ID[page.categorySlug as string] ?? guidance.en)
                    : lang === 'ru'
                      ? (CATEGORY_GUIDANCE_RU[page.categorySlug as string] ?? guidance.en)
                      : lang === 'de'
                        ? (CATEGORY_GUIDANCE_DE[page.categorySlug as string] ?? guidance.en)
                        : lang === 'ja'
                          ? (CATEGORY_GUIDANCE_JA[page.categorySlug as string] ?? guidance.en)
                          : lang === 'vi'
                            ? (CATEGORY_GUIDANCE_VI[page.categorySlug as string] ?? guidance.en)
                            : lang === 'tr'
                              ? (CATEGORY_GUIDANCE_TR[page.categorySlug as string] ?? guidance.en)
                              : lang === 'ko'
                                ? (CATEGORY_GUIDANCE_KO[page.categorySlug as string] ?? guidance.en)
                              : lang === 'zh'
                                ? (CATEGORY_GUIDANCE_ZH[page.categorySlug as string] ?? guidance.en)
                              : lang === 'th'
                                ? (CATEGORY_GUIDANCE_TH[page.categorySlug as string] ?? guidance.en)
                              : lang === 'fa'
                                ? (CATEGORY_GUIDANCE_FA[page.categorySlug as string] ?? guidance.en)
                              : lang === 'tl'
                                ? (CATEGORY_GUIDANCE_TL[page.categorySlug as string] ?? guidance.en)
                              : lang === 'sw'
                                ? (CATEGORY_GUIDANCE_SW[page.categorySlug as string] ?? guidance.en)
                              : lang === 'pa'
                                ? (CATEGORY_GUIDANCE_PA[page.categorySlug as string] ?? guidance.en)
                              : lang === 'ps'
                                ? (CATEGORY_GUIDANCE_PS[page.categorySlug as string] ?? guidance.en)
                              : lang === 'sd'
                                ? (CATEGORY_GUIDANCE_SD[page.categorySlug as string] ?? guidance.en)
                              : lang === 'ms'
                                ? (CATEGORY_GUIDANCE_MS[page.categorySlug as string] ?? guidance.en)
                              : lang === 'it'
                                ? (CATEGORY_GUIDANCE_IT[page.categorySlug as string] ?? guidance.en)
                              : lang === 'nl'
                                ? (CATEGORY_GUIDANCE_NL[page.categorySlug as string] ?? guidance.en)
                              : lang === 'pl'
                                ? (CATEGORY_GUIDANCE_PL[page.categorySlug as string] ?? guidance.en)
                              : lang === 'uk'
                                ? (CATEGORY_GUIDANCE_UK[page.categorySlug as string] ?? guidance.en)
                              : lang === 'ta'
                                ? (CATEGORY_GUIDANCE_TA[page.categorySlug as string] ?? guidance.en)
                              : lang === 'te'
                                ? (CATEGORY_GUIDANCE_TE[page.categorySlug as string] ?? guidance.en)
          : guidance[lang];
      contentBlock += sectionHtml(guidanceSection);
    }
  }

  // DEC-158: first-paint shell matching the app (header + dark forest
  // hero) so JS visitors never see the static SEO card flash before
  // React mounts. boot.js adds .tv-js before first paint; CSS shows
  // the shell and hides .tv-static-main only then. No-JS visitors and
  // crawlers keep the static body below, unchanged. Shell copy is the
  // app's own hero copy (home) or the page's own heading (elsewhere),
  // so nothing is shown to users that the app does not show.
  const copy = UI_COPY[lang];
  const shellHeader =
    `<div class="tv-shell-header"><div class="tv-shell-header-inner">` +
    `<img src="/logo.webp?v=125" alt="" width="40" height="40" class="tv-shell-logo" dir="ltr" />` +
    `<span class="tv-shell-brand" dir="ltr">${escText(copy.brand)}</span>` +
    `</div></div>`;
  const shellBody = page.isHome
    ? `<section class="tv-proto-hero tv-shell-hero"><div class="tv-shell-hero-inner">` +
      `<p class="tv-proto-eyebrow tv-shell-eyebrow"><span></span>${escText(copy.heroEyebrow)}</p>` +
      `<p class="tv-display tv-proto-hero-title tv-shell-title">` +
      `<span class="tv-proto-title-cream">${escText(copy.heroHeadlineStart)}</span>` +
      `<span class="tv-proto-title-sage">${escText(copy.heroHeadlineItalic)}</span>` +
      `<span class="tv-proto-title-copper">${escText(copy.heroHeadlineEnd)}</span></p>` +
      `<p class="tv-proto-hero-sub tv-shell-sub">${escText(copy.heroSubhead)}</p>` +
      `<div class="tv-proto-search tv-shell-search"><span class="tv-shell-search-text">${escText(copy.searchPlaceholder)}</span>` +
      `<span class="tv-proto-search-button tv-shell-search-button">${escText(copy.searchButton)}</span></div>` +
      `</div></section>`
    : `<section class="tv-proto-hero tv-shell-hero"><div class="tv-shell-hero-inner">` +
      `<p class="tv-shell-page-title">${escText(heading)}</p>` +
      `<p class="tv-proto-hero-sub tv-shell-sub">${escText(description)}</p>` +
      `</div></section>`;
  const shellHtml = `<div class="tv-shell" aria-hidden="true">${shellHeader}${shellBody}</div>`;

  const staticBody =
    `<main class="tv-static-main">` +
    `<p class="tv-static-kicker">` +
    `<a href="/${lang}/" class="tv-static-brand">ToolKoraHub</a>` +
    (page.category ? ` · <a href="/${lang}/${page.categorySlug ? `${page.categorySlug}/` : '#all-tools-grid'}" class="tv-static-cat">${escText(loc(page.category, lang))}</a>` : '') +
    `</p>` +
    `<h1 class="tv-static-h1">${escText(heading)}</h1>` +
    `<p class="tv-static-p">${escText(description)}</p>` +
    (page.bodySections
      ? `<p class="tv-static-small">${escText(lang === 'ur' ? 'آخری تازہ کاری' : 'Last updated')}: <time datetime="${TRUST_PAGES_UPDATED}">${TRUST_PAGES_UPDATED}</time> · Zainab Fatima</p>`
      : '') +
    (page.isHome
      ? `<form action="/${lang}/" method="get" role="search" class="tv-static-form"><label for="tkh-search" class="tv-static-label">${escText(tr(lang, 'Search tools', {
          ur: 'ٹول تلاش کریں',
          es: 'Buscar herramientas',
          hi: 'टूल खोजें',
          bn: 'টুল খুঁজুন',
          ar: 'ابحث عن الأدوات',
          fr: 'Rechercher des outils',
          pt: 'Pesquisar ferramentas',
          id: 'Cari alat',
          ru: 'Поиск инструментов',
          de: 'Tools suchen',
          ja: 'ツールを検索',
          vi: 'Tìm công cụ',
          tr: 'Araç ara',
          ko: '도구 검색',
          zh: '搜索工具',
          th: 'ค้นหาเครื่องมือ',
          fa: 'جستجوی ابزارها',
        }))}</label><input id="tkh-search" name="q" type="search" placeholder="${escAttr(tr(lang, 'Try pdf merge, photo 50kb, zakat', {
          ur: 'مثلاً pdf merge، photo 50kb، zakat',
          es: 'Prueba unir pdf, foto 50kb, zakat',
          hi: 'जैसे pdf merge, photo 50kb, zakat',
          bn: 'যেমন pdf merge, photo 50kb, zakat',
          ar: 'جرّب دمج pdf، صورة 50kb، زكاة',
          fr: 'Essayez fusionner pdf, photo 50kb, zakat',
          pt: 'Experimente juntar pdf, foto 50kb, zakat',
          id: 'Coba gabung pdf, foto 50kb, zakat',
          ru: 'Попробуйте объединить pdf, фото 50kb, закят',
          de: 'Versuche pdf zusammenführen, Foto 50kb, Zakat',
          ja: 'pdf結合、写真50kb、ザカートを試してください',
          vi: 'Thử ghép pdf, ảnh 50kb, zakat',
          tr: 'pdf birleştir, fotoğraf 50kb, zekât dene',
          ko: 'pdf 병합, 사진 50kb, 자카트 시도',
          zh: '试试合并 pdf、照片 50kb、天课',
          th: 'ลองรวม pdf รูป 50kb ซะกาต',
          fa: 'ادغام pdf، عکس 50kb، زکات را امتحان کنید',
        }))}" class="tv-static-input" /> <button type="submit" class="tv-static-button">${escText(tr(lang, 'Search', {
          ur: 'تلاش',
          es: 'Buscar',
          hi: 'खोजें',
          bn: 'খুঁজুন',
          ar: 'بحث',
          fr: 'Rechercher',
          pt: 'Pesquisar',
          id: 'Cari',
          ru: 'Найти',
          de: 'Suchen',
          ja: '検索',
          vi: 'Tìm',
          tr: 'Ara',
          ko: '검색',
          zh: '搜索',
          th: 'ค้นหา',
          fa: 'جستجو',
        }))}</button></form>`
      : page.bodySections ? '' : `<p class="tv-static-p">${escText(howToLine(page, lang))}</p>`) +
    (page.bodySections
      ? page.bodySections.map((sec) => `<h2 class="tv-static-h2">${escText(sec.heading)}</h2>` + sec.body.map((para) => `<p class="tv-static-body-p">${escText(para)}</p>`).join('')).join('')
      : '') +
    guideToolLinks(page, lang, related) +
    contentBlock +
    `<p class="tv-static-small">${escText(ownerLine(lang))}</p>` +
    // Visible Q&A (DEC-140: no templated FAQPage schema, report F-11).
    (page.bodySections
      ? ''
      : `<h2 class="tv-static-h2">${escText(
          tr(lang, 'Frequently asked questions', {
            ur: 'اکثر پوچھے جانے والے سوالات',
            es: 'Preguntas frecuentes',
            hi: 'अक्सर पूछे जाने वाले सवाल',
            bn: 'সাধারণ জিজ্ঞাসা',
            ar: 'الأسئلة الشائعة',
            fr: 'Questions fréquentes',
            pt: 'Perguntas frequentes',
            id: 'Pertanyaan umum',
            ru: 'Частые вопросы',
            de: 'Häufig gestellte Fragen',
            ja: 'よくある質問',
            vi: 'Câu hỏi thường gặp',
            tr: 'Sık sorulan sorular',
            ko: '자주 묻는 질문',
            zh: '常见问题',
            th: 'คำถามที่พบบ่อย',
            fa: 'پرسش‌های پرتکرار',
          }),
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
    `    <meta name="robots" content="${lang === 'en' || lang === 'ur' || (lang === 'es' && esIndexable) || (lang === 'hi' && hiIndexable) || (lang === 'bn' && bnIndexable) || (lang === 'ar' && arIndexable) || (lang === 'fr' && frIndexable) || (lang === 'pt' && ptIndexable) || (lang === 'id' && idIndexable) || (lang === 'ru' && ruIndexable) || (lang === 'de' && deIndexable) || (lang === 'ja' && jaIndexable) || (lang === 'vi' && viIndexable) || (lang === 'tr' && trIndexable) || (lang === 'ko' && koIndexable) || (lang === 'zh' && zhIndexable) || (lang === 'th' && thIndexable) || (lang === 'fa' && faIndexable) || (lang === 'tl' && tlIndexable) || (lang === 'sw' && swIndexable) || (lang === 'pa' && paIndexable) || (lang === 'ps' && psIndexable) || (lang === 'sd' && sdIndexable) || (lang === 'ms' && msIndexable) || (lang === 'it' && itIndexable) || (lang === 'nl' && nlIndexable) || (lang === 'pl' && plIndexable) || (lang === 'uk' && ukIndexable) || (lang === 'ta' && taIndexable) || (lang === 'te' && teIndexable) ? 'index, follow' : 'noindex, follow'}" />\n` +
      `    <meta property="og:locale" content="${lang === 'ur' ? 'ur_PK' : lang === 'en' ? 'en_US' : lang}" />\n` +
      (lang === 'en'
        ? `    <meta property="og:locale:alternate" content="ur_PK" />\n`
        : lang === 'ur'
          ? `    <meta property="og:locale:alternate" content="en_US" />\n`
          : '') +
      `    <link rel="canonical" href="${escAttr(canonical)}" />\n` +
      (selfIndexed
        ? `${hreflang}\n    <link rel="alternate" hreflang="x-default" href="${escAttr(urlFor('en'))}" />\n`
        : '') +
      `    <meta name="twitter:title" content="${escAttr(title)}" />\n` +
      `    <meta name="twitter:description" content="${escAttr(description)}" />\n` +
      `    <script type="application/ld+json">${jsonLd}</script>\n` +
      `  </head>`,
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${shellHtml}${staticBody}</div>`);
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
    const urTitle = UR_TOOL_TITLES[tool.slug];
    pages.push({
      routePath: `${tool.categorySlug}/${tool.slug}`,
      slug: tool.slug,
      title: urTitle ? { ...tool.metadata.title, ur: urTitle } : tool.metadata.title,
      summary: tool.metadata.summary,
      seoTitle: urTitle
        ? { ...tool.metadata.seoTitle, ur: `${urTitle} — مفت آن لائن — ToolKoraHub` }
        : tool.metadata.seoTitle,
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
      category: FORM_PHOTO_HUB_CATEGORY,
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
      category: INVOICE_HUB_CATEGORY,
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
  const categories = new Map<string, { name: LocalizedText; tools: PrerenderPage[]; allTools: PrerenderPage[]; total: number }>();
  for (const tool of engine) {
    const entry = categories.get(tool.categorySlug) ?? { name: tool.metadata.categoryName, tools: [], allTools: [], total: 0 };
    entry.total += 1;
    entry.allTools.push({
      routePath: `${tool.categorySlug}/${tool.slug}`,
      slug: tool.slug,
      title: tool.metadata.title,
      summary: tool.metadata.summary,
      category: tool.metadata.categoryName,
      categorySlug: tool.categorySlug,
    });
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
  // DEC-190: core flagship workspaces (PDF merger, image compressor,
  // JSON formatter...) live outside the engine registry, so category
  // pages neither listed nor counted them. Pin them first, count them.
  const CORE_CATEGORY: Record<string, string> = {
    'pdf-merger': 'pdf-utilities', 'pdf-splitter': 'pdf-utilities',
    'pdf-to-image': 'pdf-utilities', 'image-to-pdf': 'pdf-utilities',
    'image-compressor': 'image-utilities', 'image-resizer': 'image-utilities',
    'image-format-converter': 'image-utilities', 'batch-image-processor': 'image-utilities',
    'json-formatter': 'developer-utilities', 'base64-encoder': 'developer-utilities',
    'uuid-generator': 'developer-utilities',
  };
  for (const [slug, categorySlug] of Object.entries(CORE_CATEGORY)) {
    const core = BENCH_TOOLS.find((t) => t.slug === slug && t.status === 'live');
    const entry = categories.get(categorySlug);
    if (!core || !entry) continue;
    entry.total += 1;
    entry.tools.unshift({
      routePath: slug, slug, title: core.title, summary: core.summary,
      category: core.category, categorySlug,
    });
    entry.allTools.unshift({
      routePath: slug, slug, title: core.title, summary: core.summary,
      category: core.category, categorySlug,
    });
  }
  for (const [categorySlug, entry] of categories) {
    if (entry.tools.length === 0) continue;
    const cleanName = cleanTitle(entry.name.en);
    // Twenty-eight-language category hubs are index-open with
    // hand-translated names + templates (homeCategoryI18n.ts); a
    // priority category missing from CATEGORY_NAMES_I18N fails the
    // build instead of opening with English copy (and
    // INDEXED_NON_TOOL_VIEWS would drift).
    const namesI18n = CATEGORY_NAMES_I18N[categorySlug];
    if (!namesI18n) {
      throw new Error(`[prerender] category i18n missing: ${categorySlug}`);
    }
    const summaryI18n = Object.fromEntries(
      TRUST_I18N_LANGS.map((l) => [
        l,
        categorySummaryI18n(l, namesI18n[l], entry.total),
      ]),
    );
    // DEC-194: claimed count must equal listed count. Popular stays
    // first; a complete A-Z section lists every real tool in the
    // category (core flagships included), server-rendered as plain
    // links. Measured: largest category (developer, 187) grows the
    // static HTML by roughly one short link per tool; schema ItemList
    // keeps Popular only so JSON-LD does not double the page.
    const allSorted = [...entry.allTools].sort((a, b) =>
      cleanTitle(a.title.en).localeCompare(cleanTitle(b.title.en)),
    );
    if (allSorted.length !== entry.total) {
      throw new Error(`[prerender] category count drift: ${categorySlug} listed=${allSorted.length} total=${entry.total}`);
    }
    pages.push({
      routePath: categorySlug,
      slug: categorySlug,
      isHub: true,
      categorySlug,
      title: { en: cleanName, ur: cleanTitle(entry.name.ur), ...namesI18n },
      summary: {
        en: `${cleanName} on ToolKoraHub: free online tools that run in your browser, no login and your files are not uploaded. ${entry.total} tools in this category.`,
        ur: `ToolKoraHub پر ${cleanTitle(entry.name.ur)}: مفت آن لائن ٹولز جو براؤزر میں چلتے ہیں، بغیر لاگ ان اور فائلیں اپلوڈ نہیں ہوتیں۔ اس زمرے میں ${entry.total} ٹولز ہیں۔`,
        ...summaryI18n,
      },
      seoTitle: {
        en: `${cleanName} Online Free — No Login | ToolKoraHub`,
        ur: `${cleanTitle(entry.name.ur)} آن لائن مفت — بغیر لاگ ان | ToolKoraHub`,
        ...Object.fromEntries(
          TRUST_I18N_LANGS.map((l) => [
            l,
            categorySeoTitleI18n(l, namesI18n[l]),
          ]),
        ),
      },
      category: { ...entry.name, ...namesI18n },
      hubSections: [{
        heading: {
          en: `Popular ${cleanName}`,
          ur: `مقبول ${cleanTitle(entry.name.ur)}`,
          ...Object.fromEntries(
            TRUST_I18N_LANGS.map((l) => [
              l,
              categoryPopularHeadingI18n(l, namesI18n[l]),
            ]),
          ),
        },
        description: {
          en: 'Start with these popular tools. Every tool is free, needs no login, and runs in your browser.',
          ur: 'ان مقبول ٹولز سے شروع کریں۔ ہر ٹول مفت ہے، لاگ ان نہیں چاہیے، اور براؤزر میں چلتا ہے۔',
          ...CATEGORY_POPULAR_DESCRIPTION_I18N,
        },
        tools: entry.tools.slice(0, 40),
      }, {
        heading: {
          en: `All ${cleanName} (${entry.total})`,
          ur: `تمام ${cleanTitle(entry.name.ur)} (${entry.total})`,
          ...Object.fromEntries(
            TRUST_I18N_LANGS.map((l) => [l, `${namesI18n[l]} (${entry.total})`]),
          ),
        },
        description: {
          en: `Complete A-Z list of all ${entry.total} tools in this category. Every tool is free, needs no login, and runs in your browser.`,
          ur: `اس زمرے کے تمام ${entry.total} ٹولز کی مکمل فہرست۔ ہر ٹول مفت ہے، لاگ ان نہیں چاہیے، اور براؤزر میں چلتا ہے۔`,
          ...summaryI18n,
        },
        tools: allSorted,
        excludeFromSchema: true,
      }],
    });
  }

  // DEC-140: trust pages prerendered for every locale. EN/UR plus
  // the twenty-eight hand-translated i18n languages are index-open; other
  // locales get the English body + noindex tier. Sections are
  // resolved per language at render time below.
  for (const trust of TRUST_PAGES) {
    const meta = TRUST_META_I18N[trust.slug];
    pages.push({
      routePath: trust.slug,
      slug: trust.slug,
      title: {
        en: trust.titleEn,
        ur: trust.titleUr,
        ...Object.fromEntries(TRUST_I18N_LANGS.map((l) => [l, meta[l].title])),
      },
      summary: {
        en: trust.descriptionEn,
        ur: trust.descriptionUr,
        ...Object.fromEntries(
          TRUST_I18N_LANGS.map((l) => [l, meta[l].description]),
        ),
      },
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
        ? {
            ...page,
            bodySections:
              lang === 'ur'
                ? page.bodySectionsUr
                : isTrustI18nLang(lang) && page.slug
                  ? TRUST_SECTIONS_I18N[lang][
                      page.slug as keyof (typeof TRUST_SECTIONS_I18N)[typeof lang]
                    ]
                  : page.bodySections,
          }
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
