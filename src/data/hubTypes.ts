// Shared shape for ToolKoraHub hub pages (DEC-134 Form Photo Hub,
// DEC-135 Invoice Generator Hub): a hub only gathers existing working
// tools into sections; it never adds a tool of its own.
import type { LocalizedText } from './benchData';

export interface HubSection {
  id: string;
  heading: LocalizedText;
  description: LocalizedText;
  /** Engine tool slugs; each must exist in the catalog. */
  slugs: string[];
}

/** Hub view slugs, kept in this tiny module so entry code (App,
 * Footer, indexing rules) never pulls the all-language hub copy
 * aggregates (formPhotoHub.ts / invoiceHub.ts) into the entry
 * bundle (DEC-165). */
export const FORM_PHOTO_HUB_VIEW = 'form-photo-hub' as const;
export const INVOICE_HUB_VIEW = 'invoice-generator-hub' as const;

/** EN/UR hub SEO copy for the runtime head; the twenty-eight i18n
 * languages load per-language from src/data/metaCopy/. Keep in sync
 * with the en/ur strings assembled in formPhotoHub.ts /
 * invoiceHub.ts (prerender asserts equality at build time). */
export const FORM_PHOTO_HUB_SEO_EN_UR = {
  title: {
    en: 'Passport Photo Maker & Form Photo Resizer — Free Online — ToolKoraHub',
    ur: 'پاسپورٹ فوٹو میکر اور فارم تصویر ریسائزر — مفت آن لائن — ToolKoraHub',
  },
  description: {
    en: 'Passport photo maker online free: make passport and visa photos, resize a photo for NADRA, FPSC, PPSC and NTS forms, and compress a photo to 20KB, 50KB, 100KB or 200KB. Free online, no login, runs in your browser — 0 bytes uploaded.',
    ur: 'پاسپورٹ سائز تصویر بنائیں، NADRA، FPSC، PPSC اور NTS فارم کے لیے تصویر اور دستخط کا سائز درست کریں، اور تصویر کو 20KB، 50KB، 100KB یا 200KB میں کریں — مفت، براؤزر میں، بغیر اپلوڈ کے۔',
  },
} as const;
export const INVOICE_HUB_SEO_EN_UR = {
  title: {
    en: 'Invoice Generator, Receipt Maker & Quotation Generator — Free Online — ToolKoraHub',
    ur: 'انوائس جنریٹر، رسید میکر اور کوٹیشن جنریٹر — مفت آن لائن — ToolKoraHub',
  },
  description: {
    en: 'Invoice generator online free: make an invoice, payment receipt or quotation for freelancers and small shops, calculate invoice totals with tax and discount, and write rupees in words. Free online, no login, runs in your browser — 0 bytes uploaded.',
    ur: 'آن لائن مفت بل بنائیں: فری لانسر اور چھوٹی دکان کے لیے انوائس، رسید یا کوٹیشن بنائیں، ٹیکس اور رعایت کے ساتھ کل رقم معلوم کریں اور روپے الفاظ میں لکھیں — مفت، براؤزر میں، بغیر اپلوڈ کے۔',
  },
} as const;
