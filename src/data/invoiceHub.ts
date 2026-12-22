// DEC-135: Invoice Generator Hub — one clear counter inside
// ToolKoraHub for freelancers and small shops who search "invoice
// generator", "receipt maker" and "quotation generator". Every tool
// below already exists and works in the browser; the hub only gathers
// them on one page. No new tool is added here, so the tracker total
// does not change.
import type { LocalizedText } from './benchData';
import type { HubSection } from './hubTypes';

export const INVOICE_HUB_VIEW = 'invoice-generator-hub' as const;

export const INVOICE_HUB_SECTIONS: HubSection[] = [
  {
    id: 'make-documents',
    heading: { en: 'Make an invoice, receipt or quotation', ur: 'انوائس، رسید یا کوٹیشن بنائیں' },
    description: {
      en: 'Clean bill documents you can copy into WhatsApp or email, print, or download — no account, no watermark.',
      ur: 'صاف ستھرا بل جو WhatsApp یا ای میل میں بھیجا جا سکے، پرنٹ یا ڈاؤن لوڈ ہو — بغیر اکاؤنٹ، بغیر واٹر مارک۔',
    },
    slugs: ['invoice-generator', 'receipt-maker', 'quote-maker', 'contract-generator'],
  },
  {
    id: 'totals-tax',
    heading: { en: 'Totals, tax and discount', ur: 'کل رقم، ٹیکس اور رعایت' },
    description: {
      en: 'Work out the invoice total with discount and tax, a job estimate, or sales tax, VAT and GST at your own rate.',
      ur: 'رعایت اور ٹیکس کے ساتھ انوائس کی کل رقم، کام کا تخمینہ، یا اپنی شرح پر سیلز ٹیکس، VAT اور GST معلوم کریں۔',
    },
    slugs: [
      'invoice-calculator',
      'quote-calculator',
      'receipt-calculator',
      'estimate-calculator',
      'sales-tax-calculator',
      'vat-calculator',
      'gst-calculator',
      'discount-calculator',
    ],
  },
  {
    id: 'words-rates',
    heading: { en: 'Amount in words and your rate', ur: 'رقم الفاظ میں اور آپ کی فیس' },
    description: {
      en: 'Write rupees in words for a receipt or cheque, and set a freelance or shop price that actually covers your costs.',
      ur: 'رسید یا چیک کے لیے روپے الفاظ میں لکھیں، اور فری لانس یا دکان کی وہ قیمت رکھیں جو آپ کے خرچ پورے کرے۔',
    },
    slugs: [
      'rupees-in-words-english',
      'rupees-in-words-urdu',
      'freelance-rate-calculator',
      'pricing-calculator',
      'profit-calculator',
    ],
  },
];

export const INVOICE_HUB_SLUGS: string[] = INVOICE_HUB_SECTIONS.flatMap(
  (section) => section.slugs,
);

export const INVOICE_HUB_TITLE: LocalizedText = {
  en: 'Invoice Generator Hub',
  ur: 'انوائس جنریٹر ہب',
};

export const INVOICE_HUB_SUMMARY: LocalizedText = {
  en: 'Make an invoice, receipt or quotation for your client or shop, work out tax and totals, and write the amount in words — free, in your browser, no login.',
  ur: 'اپنے کلائنٹ یا دکان کے لیے انوائس، رسید یا کوٹیشن بنائیں، ٹیکس اور کل رقم معلوم کریں اور رقم الفاظ میں لکھیں — مفت، براؤزر میں، بغیر لاگ ان کے۔',
};

export const INVOICE_HUB_SEO_TITLE: LocalizedText = {
  en: 'Invoice Generator, Receipt Maker & Quotation Generator — Free Online — ToolKoraHub',
  ur: 'انوائس جنریٹر، رسید میکر اور کوٹیشن جنریٹر — مفت آن لائن — ToolKoraHub',
};

export const INVOICE_HUB_SEO_DESCRIPTION: LocalizedText = {
  en: 'Invoice generator online free: make an invoice, payment receipt or quotation for freelancers and small shops, calculate invoice totals with tax and discount, and write rupees in words. Free online, no login, runs in your browser — 0 bytes uploaded.',
  ur: 'آن لائن مفت بل بنائیں: فری لانسر اور چھوٹی دکان کے لیے انوائس، رسید یا کوٹیشن بنائیں، ٹیکس اور رعایت کے ساتھ کل رقم معلوم کریں اور روپے الفاظ میں لکھیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔',
};

/** Natural search phrases people type; used in meta/JSON-LD and one visible line. */
export const INVOICE_HUB_KEYWORDS =
  'invoice generator online free, receipt maker, quotation generator, bill banayen online, invoice calculator, sales tax calculator, rupees in words, freelance invoice pakistan, online muft tool';
