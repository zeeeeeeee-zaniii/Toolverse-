// DEC-134: Form Photo / ID Photo Hub — one clear counter inside
// ToolKoraHub for the photo tools people search for every day
// ("passport photo maker", "photo resize to 50kb", "form photo size
// Pakistan"). Every tool below already exists and works in the browser;
// the hub only gathers them on one page. No new tool is added here, so
// the tracker total does not change.
// Twenty-eight-language copy is hand-translated in src/data/metaCopy/
// and assembled here at build time (DEC-165 entry-bundle split);
// EN/UR stay inline below. This aggregate is imported only by the
// lazy hub component and the prerender — runtime head copy loads
// per language via src/data/metaI18n.ts, and the view slug lives in
// hubTypes.ts so entry code never pulls this module in.
import type { LocalizedText } from './benchData';
import { TRUST_I18N_LANGS, type MetaCopy } from './metaI18n';
import type { HubSection } from './hubTypes';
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

export { FORM_PHOTO_HUB_VIEW } from './hubTypes';

const META_COPY_BY_LANG: Record<string, MetaCopy> = {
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

function localized(
  pick: (copy: MetaCopy) => string,
  enUr: { en: string; ur: string },
): LocalizedText {
  return {
    ...enUr,
    ...Object.fromEntries(
      TRUST_I18N_LANGS.map((lang) => [lang, pick(META_COPY_BY_LANG[lang])]),
    ),
  } as LocalizedText;
}

export const FORM_PHOTO_HUB_SECTIONS: HubSection[] = [
  {
    id: "form-photo",
    heading: localized((copy) => copy.formPhoto.sections[0].heading, {
      en: "Photo for online forms",
      ur: "آن لائن فارم کے لیے تصویر",
    }),
    description: localized((copy) => copy.formPhoto.sections[0].description, {
      en: "Exact size and KB for NADRA, FPSC, PPSC, NTS and job application forms — the photo and signature sizes forms accept first time.",
      ur: "NADRA، FPSC، PPSC، NTS اور نوکری کے فارم کے لیے درست سائز اور KB — تصویر اور دستخط کا وہ سائز جو فارم پہلی بار میں قبول کرے۔",
    }),
    slugs: ["photo-resizer-for-online-forms","pakistan-passport-photo-maker","signature-resizer-for-online-forms","id-photo-maker"],
  },
  {
    id: "exact-kb",
    heading: localized((copy) => copy.formPhoto.sections[1].heading, {
      en: "Photo to exact KB size",
      ur: "تصویر کو درست KB سائز میں کریں",
    }),
    description: localized((copy) => copy.formPhoto.sections[1].description, {
      en: "Form says photo must be under 20KB, 50KB, 100KB or 200KB? Pick the size and download a photo that fits.",
      ur: "فارم کہتا ہے تصویر 20KB، 50KB، 100KB یا 200KB سے کم ہو؟ سائز چنیں اور درست تصویر ڈاؤن لوڈ کریں۔",
    }),
    slugs: ["compress-image-to-20kb","compress-image-to-50kb","compress-image-to-100kb","compress-image-to-200kb","image-resize-to-kb"],
  },
  {
    id: "passport-visa",
    heading: localized((copy) => copy.formPhoto.sections[2].heading, {
      en: "Passport and visa photos",
      ur: "پاسپورٹ اور ویزا کی تصاویر",
    }),
    description: localized((copy) => copy.formPhoto.sections[2].description, {
      en: "Passport and visa photo sizes for Pakistan, US, UK, EU, Schengen, India, UAE, China, Canada and Australia.",
      ur: "پاکستان، امریکا، برطانیہ، یورپ، شینگن، بھارت، متحدہ عرب امارات، چین، کینیڈا اور آسٹریلیا کے پاسپورٹ اور ویزا سائز۔",
    }),
    slugs: ["passport-photo-maker","us-passport-photo-maker","uk-passport-photo-maker","eu-passport-photo-maker","schengen-visa-photo-maker","india-passport-photo-maker","uae-visa-photo-maker","china-visa-photo-maker","canada-passport-photo-maker","australia-passport-photo-maker"],
  },
];

export const FORM_PHOTO_HUB_SLUGS: string[] = FORM_PHOTO_HUB_SECTIONS.flatMap(
  (section) => section.slugs,
);

export const FORM_PHOTO_HUB_TITLE: LocalizedText = localized(
  (copy) => copy.formPhoto.title,
  { en: "Form Photo Hub", ur: "فارم فوٹو ہب" },
);

export const FORM_PHOTO_HUB_SUMMARY: LocalizedText = localized(
  (copy) => copy.formPhoto.summary,
  { en: "Make a passport photo, resize a photo for online forms, and compress a photo to exact KB size — free, in your browser, no upload and no login.", ur: "پاسپورٹ سائز تصویر بنائیں، آن لائن فارم کے لیے تصویر کا سائز درست کریں اور تصویر کو درست KB میں کریں — مفت، براؤزر میں، بغیر اپلوڈ اور بغیر لاگ ان کے۔" },
);

export const FORM_PHOTO_HUB_SEO_TITLE: LocalizedText = localized(
  (copy) => copy.formPhoto.seoTitle,
  { en: "Passport Photo Maker & Form Photo Resizer — Free Online — ToolKoraHub", ur: "پاسپورٹ فوٹو میکر اور فارم تصویر ریسائزر — مفت آن لائن — ToolKoraHub" },
);

export const FORM_PHOTO_HUB_SEO_DESCRIPTION: LocalizedText = localized(
  (copy) => copy.formPhoto.seoDescription,
  { en: "Passport photo maker online free: make passport and visa photos, resize a photo for NADRA, FPSC, PPSC and NTS forms, and compress a photo to 20KB, 50KB, 100KB or 200KB. Free online, no login, runs in your browser — 0 bytes uploaded.", ur: "پاسپورٹ سائز تصویر بنائیں، NADRA، FPSC، PPSC اور NTS فارم کے لیے تصویر اور دستخط کا سائز درست کریں، اور تصویر کو 20KB، 50KB، 100KB یا 200KB میں کریں — مفت، براؤزر میں، بغیر اپلوڈ کے۔" },
);

/** Natural search phrases people type; used in meta/JSON-LD and one visible line. */
export const FORM_PHOTO_HUB_KEYWORDS: LocalizedText = localized(
  (copy) => copy.formPhoto.keywords,
  { en: "passport photo maker online free, form photo resize, photo resize to 50kb, passport photo size pakistan, nadra photo size, fpsc photo size, signature resize for online form, visa photo maker, online muft tool", ur: "passport photo maker online free, form photo resize, photo resize to 50kb, passport photo size pakistan, nadra photo size, fpsc photo size, signature resize for online form, visa photo maker, online muft tool" },
);

/** Breadcrumb category label for the hub page. */
export const FORM_PHOTO_HUB_CATEGORY: LocalizedText = localized(
  (copy) => copy.formPhoto.category,
  { en: "Photo tools", ur: "تصویری ٹولز" },
);
