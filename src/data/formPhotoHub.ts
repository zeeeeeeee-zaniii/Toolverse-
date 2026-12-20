// DEC-134: Form Photo / ID Photo Hub — one clear counter inside
// ToolKoraHub for the photo tools people search for every day
// ("passport photo maker", "photo resize to 50kb", "form photo size
// Pakistan"). Every tool below already exists and works in the browser;
// the hub only gathers them on one page. No new tool is added here, so
// the tracker total does not change.
import type { LocalizedText } from './benchData';

export const FORM_PHOTO_HUB_VIEW = 'form-photo-hub' as const;

export interface FormPhotoHubSection {
  id: string;
  heading: LocalizedText;
  description: LocalizedText;
  /** Engine tool slugs (all in image-utilities). */
  slugs: string[];
}

export const FORM_PHOTO_HUB_SECTIONS: FormPhotoHubSection[] = [
  {
    id: 'form-photo',
    heading: { en: 'Photo for online forms', ur: 'آن لائن فارم کے لیے تصویر' },
    description: {
      en: 'Exact size and KB for NADRA, FPSC, PPSC, NTS and job application forms — the photo and signature sizes forms accept first time.',
      ur: 'NADRA، FPSC، PPSC، NTS اور نوکری کے فارم کے لیے درست سائز اور KB — تصویر اور دستخط کا وہ سائز جو فارم پہلی بار میں قبول کرے۔',
    },
    slugs: [
      'photo-resizer-for-online-forms',
      'pakistan-passport-photo-maker',
      'signature-resizer-for-online-forms',
      'id-photo-maker',
    ],
  },
  {
    id: 'exact-kb',
    heading: { en: 'Photo to exact KB size', ur: 'تصویر کو درست KB سائز میں کریں' },
    description: {
      en: 'Form says photo must be under 20KB, 50KB, 100KB or 200KB? Pick the size and download a photo that fits.',
      ur: 'فارم کہتا ہے تصویر 20KB، 50KB، 100KB یا 200KB سے کم ہو؟ سائز چنیں اور درست تصویر ڈاؤن لوڈ کریں۔',
    },
    slugs: [
      'compress-image-to-20kb',
      'compress-image-to-50kb',
      'compress-image-to-100kb',
      'compress-image-to-200kb',
      'image-resize-to-kb',
    ],
  },
  {
    id: 'passport-visa',
    heading: { en: 'Passport and visa photos', ur: 'پاسپورٹ اور ویزا کی تصاویر' },
    description: {
      en: 'Passport and visa photo sizes for Pakistan, US, UK, EU, Schengen, India, UAE, China, Canada and Australia.',
      ur: 'پاکستان، امریکا، برطانیہ، یورپ، شینگن، بھارت، متحدہ عرب امارات، چین، کینیڈا اور آسٹریلیا کے پاسپورٹ اور ویزا سائز۔',
    },
    slugs: [
      'passport-photo-maker',
      'us-passport-photo-maker',
      'uk-passport-photo-maker',
      'eu-passport-photo-maker',
      'schengen-visa-photo-maker',
      'india-passport-photo-maker',
      'uae-visa-photo-maker',
      'china-visa-photo-maker',
      'canada-passport-photo-maker',
      'australia-passport-photo-maker',
    ],
  },
];

export const FORM_PHOTO_HUB_SLUGS: string[] = FORM_PHOTO_HUB_SECTIONS.flatMap(
  (section) => section.slugs,
);

export const FORM_PHOTO_HUB_TITLE: LocalizedText = {
  en: 'Form Photo Hub',
  ur: 'فارم فوٹو ہب',
};

export const FORM_PHOTO_HUB_SUMMARY: LocalizedText = {
  en: 'Make a passport photo, resize a photo for online forms, and compress a photo to exact KB size — free, in your browser, no upload and no login.',
  ur: 'پاسپورٹ سائز تصویر بنائیں، آن لائن فارم کے لیے تصویر کا سائز درست کریں اور تصویر کو درست KB میں کریں — مفت، براؤزر میں، بغیر اپلوڈ اور بغیر لاگ ان کے۔',
};

export const FORM_PHOTO_HUB_SEO_TITLE: LocalizedText = {
  en: 'Passport Photo Maker & Form Photo Resizer — Free Online — ToolKoraHub',
  ur: 'پاسپورٹ فوٹو میکر اور فارم تصویر ریسائزر — مفت آن لائن — ToolKoraHub',
};

export const FORM_PHOTO_HUB_SEO_DESCRIPTION: LocalizedText = {
  en: 'Passport photo maker online free: make passport and visa photos, resize a photo for NADRA, FPSC, PPSC and NTS forms, and compress a photo to 20KB, 50KB, 100KB or 200KB. Free online, no login, runs in your browser — 0 bytes uploaded.',
  ur: 'پاسپورٹ سائز تصویر بنائیں، NADRA، FPSC، PPSC اور NTS فارم کے لیے تصویر اور دستخط کا سائز درست کریں، اور تصویر کو 20KB، 50KB، 100KB یا 200KB میں کریں — مفت، براؤزر میں، بغیر اپلوڈ کے۔',
};

/** Natural search phrases people type; used in meta/JSON-LD and one visible line. */
export const FORM_PHOTO_HUB_KEYWORDS =
  'passport photo maker online free, form photo resize, photo resize to 50kb, passport photo size pakistan, nadra photo size, fpsc photo size, signature resize for online form, visa photo maker, online muft tool';
