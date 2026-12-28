// DEC-135: Invoice Generator Hub — one clear counter inside
// ToolKoraHub for freelancers and small shops who search "invoice
// generator", "receipt maker" and "quotation generator". Every tool
// below already exists and works in the browser; the hub only gathers
// them on one page. No new tool is added here, so the tracker total
// does not change.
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

export { INVOICE_HUB_VIEW } from './hubTypes';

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

export const INVOICE_HUB_SECTIONS: HubSection[] = [
  {
    id: "make-documents",
    heading: localized((copy) => copy.invoice.sections[0].heading, {
      en: "Make an invoice, receipt or quotation",
      ur: "انوائس، رسید یا کوٹیشن بنائیں",
    }),
    description: localized((copy) => copy.invoice.sections[0].description, {
      en: "Clean bill documents you can copy into WhatsApp or email, print, or download — no account, no watermark.",
      ur: "صاف ستھرا بل جو WhatsApp یا ای میل میں بھیجا جا سکے، پرنٹ یا ڈاؤن لوڈ ہو — بغیر اکاؤنٹ، بغیر واٹر مارک۔",
    }),
    slugs: ["invoice-generator","receipt-maker","quote-maker","contract-generator"],
  },
  {
    id: "totals-tax",
    heading: localized((copy) => copy.invoice.sections[1].heading, {
      en: "Totals, tax and discount",
      ur: "کل رقم، ٹیکس اور رعایت",
    }),
    description: localized((copy) => copy.invoice.sections[1].description, {
      en: "Work out the invoice total with discount and tax, a job estimate, or sales tax, VAT and GST at your own rate.",
      ur: "رعایت اور ٹیکس کے ساتھ انوائس کی کل رقم، کام کا تخمینہ، یا اپنی شرح پر سیلز ٹیکس، VAT اور GST معلوم کریں۔",
    }),
    slugs: ["invoice-calculator","quote-calculator","receipt-calculator","estimate-calculator","sales-tax-calculator","vat-calculator","gst-calculator","discount-calculator"],
  },
  {
    id: "words-rates",
    heading: localized((copy) => copy.invoice.sections[2].heading, {
      en: "Amount in words and your rate",
      ur: "رقم الفاظ میں اور آپ کی فیس",
    }),
    description: localized((copy) => copy.invoice.sections[2].description, {
      en: "Write rupees in words for a receipt or cheque, and set a freelance or shop price that actually covers your costs.",
      ur: "رسید یا چیک کے لیے روپے الفاظ میں لکھیں، اور فری لانس یا دکان کی وہ قیمت رکھیں جو آپ کے خرچ پورے کرے۔",
    }),
    slugs: ["rupees-in-words-english","rupees-in-words-urdu","freelance-rate-calculator","pricing-calculator","profit-calculator"],
  },
];

export const INVOICE_HUB_SLUGS: string[] = INVOICE_HUB_SECTIONS.flatMap(
  (section) => section.slugs,
);

export const INVOICE_HUB_TITLE: LocalizedText = localized(
  (copy) => copy.invoice.title,
  { en: "Invoice Generator Hub", ur: "انوائس جنریٹر ہب" },
);

export const INVOICE_HUB_SUMMARY: LocalizedText = localized(
  (copy) => copy.invoice.summary,
  { en: "Make an invoice, receipt or quotation for your client or shop, work out tax and totals, and write the amount in words — free, in your browser, no login.", ur: "اپنے کلائنٹ یا دکان کے لیے انوائس، رسید یا کوٹیشن بنائیں، ٹیکس اور کل رقم معلوم کریں اور رقم الفاظ میں لکھیں — مفت، براؤزر میں، بغیر لاگ ان کے۔" },
);

export const INVOICE_HUB_SEO_TITLE: LocalizedText = localized(
  (copy) => copy.invoice.seoTitle,
  { en: "Invoice Generator, Receipt Maker & Quotation Generator — Free Online — ToolKoraHub", ur: "انوائس جنریٹر، رسید میکر اور کوٹیشن جنریٹر — مفت آن لائن — ToolKoraHub" },
);

export const INVOICE_HUB_SEO_DESCRIPTION: LocalizedText = localized(
  (copy) => copy.invoice.seoDescription,
  { en: "Invoice generator online free: make an invoice, payment receipt or quotation for freelancers and small shops, calculate invoice totals with tax and discount, and write rupees in words. Free online, no login, runs in your browser — 0 bytes uploaded.", ur: "آن لائن مفت بل بنائیں: فری لانسر اور چھوٹی دکان کے لیے انوائس، رسید یا کوٹیشن بنائیں، ٹیکس اور رعایت کے ساتھ کل رقم معلوم کریں اور روپے الفاظ میں لکھیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔" },
);

/** Natural search phrases people type; used in meta/JSON-LD and one visible line. */
export const INVOICE_HUB_KEYWORDS: LocalizedText = localized(
  (copy) => copy.invoice.keywords,
  { en: "invoice generator online free, receipt maker, quotation generator, bill banayen online, invoice calculator, sales tax calculator, rupees in words, freelance invoice pakistan, online muft tool", ur: "invoice generator online free, receipt maker, quotation generator, bill banayen online, invoice calculator, sales tax calculator, rupees in words, freelance invoice pakistan, online muft tool" },
);

/** Breadcrumb category label for the hub page. */
export const INVOICE_HUB_CATEGORY: LocalizedText = localized(
  (copy) => copy.invoice.category,
  { en: "Business tools", ur: "کاروباری ٹولز" },
);
