import { defineTool } from '../../engine/defineTool.ts';
import { tv, type EngineToolDefinition, type SchemaType } from '../../engine/types.ts';

export interface TextToolField {
  name: string;
  labelEn: string;
  labelUr: string;
  kind: 'textarea' | 'text' | 'number';
  defaultValue: string | number;
}

export interface TextToolResult {
  formattedResult: string;
  detailText: string;
}

export interface TextToolSpec {
  slug: string;
  titleEn: string;
  titleUr: string;
  summaryEn: string;
  summaryUr: string;
  methodText: string;
  keywords: string[];
  fields: TextToolField[];
  compute: (values: Record<string, string | number>) => TextToolResult | Promise<TextToolResult>;
}

export const TEXT_UTILITIES_CATEGORY = {
  en: 'Text Utilities',
  ur: 'متن کے اوزار (Text Utilities)',
  hi: 'पाठ उपकरण (Text Utilities)',
  ar: 'أدوات النصوص',
  bn: 'পাঠ্য সরঞ্জাম (Text Utilities)',
};

/**
 * Mega text tools on the existing standard-io shell/styles — same layout,
 * classes and copy-result flow as the calculator family. Text runs entirely
 * in the browser; nothing is uploaded (0 bytes).
 */
export interface MegaCategory {
  slug: string;
  categoryId: string;
  filterGroup: EngineToolDefinition['filterGroup'];
  categoryName: typeof TEXT_UTILITIES_CATEGORY;
}

export const DEVELOPER_UTILITIES_CATEGORY = {
  en: 'Developer Utilities',
  ur: 'ڈویلپر اوزار (Developer Utilities)',
  hi: 'डेवलपर उपकरण (Developer Utilities)',
  ar: 'أدوات المطورين',
  bn: 'ডেভেলপার সরঞ্জাম (Developer Utilities)',
};

export const GENERATORS_CATEGORY = {
  en: 'Generators',
  ur: 'جنریٹرز (Generators)',
  hi: 'जनरेटर (Generators)',
  ar: 'المولدات',
  bn: 'জেনারেটর (Generators)',
};

export const DESIGN_UTILITIES_CATEGORY = {
  en: 'Design & Colour Tools',
  ur: 'ڈیزائن اور رنگ اوزار (Design & Colour Tools)',
  hi: 'डिज़ाइन और रंग उपकरण (Design & Colour Tools)',
  ar: 'أدوات التصميم والألوان',
  bn: 'ডিজাইন ও রঙের সরঞ্জাম (Design & Colour Tools)',
};

export const FINANCE_CALCULATORS_CATEGORY = {
  en: 'Finance Calculators',
  ur: 'مالی کیلکولیٹر (Finance Calculators)',
  hi: 'वित्त कैलकुलेटर (Finance Calculators)',
  ar: 'حاسبات المالية',
  bn: 'অর্থ ক্যালকুলেটর (Finance Calculators)',
};

export const EVERYDAY_CALCULATORS_CATEGORY = {
  en: 'Everyday & Health Calculators',
  ur: 'روزمرہ اور صحت کیلکولیٹر (Everyday & Health Calculators)',
  hi: 'रोज़मर्रा और स्वास्थ्य कैलकुलेटर (Everyday & Health Calculators)',
  ar: 'حاسبات يومية وصحية',
  bn: 'প্রতিদিনের ও স্বাস্থ্য ক্যালকুলেটর (Everyday & Health Calculators)',
};

export const GEOMETRY_CALCULATORS_CATEGORY = {
  en: 'Geometry Calculators',
  ur: 'جیومیٹری کیلکولیٹر (Geometry Calculators)',
  hi: 'ज्यामिति कैलकुलेटर (Geometry Calculators)',
  ar: 'حاسبات الهندسة',
  bn: 'জ্যামিতি ক্যালকুলেটর (Geometry Calculators)',
};

export const STATISTICS_CALCULATORS_CATEGORY = {
  en: 'Statistics Calculators',
  ur: 'شماریات کیلکولیٹر (Statistics Calculators)',
  hi: 'सांख्यिकी कैलकुलेटर (Statistics Calculators)',
  ar: 'حاسبات الإحصاء',
  bn: 'পরিসংখ্যান ক্যালকুলেটর (Statistics Calculators)',
};

export const PHYSICS_CALCULATORS_CATEGORY = {
  en: 'Physics Calculators',
  ur: 'طبیعیات کیلکولیٹر (Physics Calculators)',
  hi: 'भौतिकी कैलकुलेटर (Physics Calculators)',
  ar: 'حاسبات الفيزياء',
  bn: 'পদার্থবিজ্ঞান ক্যালকুলেটর (Physics Calculators)',
};

export const ENGINEERING_CALCULATORS_CATEGORY = {
  en: 'Engineering Calculators',
  ur: 'انجینئرنگ کیلکولیٹر (Engineering Calculators)',
  hi: 'इंजीनियरिंग कैलकुलेटर (Engineering Calculators)',
  ar: 'حاسبات الهندسة التطبيقية',
  bn: 'ইঞ্জিনিয়ারিং ক্যালকুলেটর (Engineering Calculators)',
};

export const CHEMISTRY_CALCULATORS_CATEGORY = {
  en: 'Chemistry Calculators',
  ur: 'کیمسٹری کیلکولیٹر (Chemistry Calculators)',
  hi: 'रसायन कैलकुलेटर (Chemistry Calculators)',
  ar: 'حاسبات الكيمياء',
  bn: 'রসায়ন ক্যালকুলেটর (Chemistry Calculators)',
};

export const BUSINESS_CALCULATORS_CATEGORY = {
  en: 'Business Calculators',
  ur: 'کاروباری کیلکولیٹر (Business Calculators)',
  hi: 'व्यवसाय कैलकुलेटर (Business Calculators)',
  ar: 'حاسبات الأعمال',
  bn: 'ব্যবসা ক্যালকুলেটর (Business Calculators)',
};

export const ELECTRICAL_CALCULATORS_CATEGORY = {
  en: 'Electrical Calculators',
  ur: 'بجلی کیلکولیٹر (Electrical Calculators)',
  hi: 'विद्युत कैलकुलेटर (Electrical Calculators)',
  ar: 'حاسبات الكهرباء',
  bn: 'বৈদ্যুতিক ক্যালকুলেটর (Electrical Calculators)',
};

export const COOKING_CALCULATORS_CATEGORY = {
  en: 'Cooking Calculators',
  ur: 'کھانا پکانے کیلکولیٹر (Cooking Calculators)',
  hi: 'खाना पकाने कैलकुलेटर (Cooking Calculators)',
  ar: 'حاسبات الطبخ',
  bn: 'রান্নার ক্যালকুলেটর (Cooking Calculators)',
};

export const SPORTS_CALCULATORS_CATEGORY = {
  en: 'Sports Calculators',
  ur: 'کھیل کیلکولیٹر (Sports Calculators)',
  hi: 'खेल कैलकुलेटर (Sports Calculators)',
  ar: 'حاسبات الرياضة',
  bn: 'খেলাধুলার ক্যালকুলেটর (Sports Calculators)',
};

export const CREATOR_UTILITIES_CATEGORY = {
  en: 'Creator & Social Tools',
  ur: 'کریئیٹر اور سوشل ٹولز (Creator & Social Tools)',
  hi: 'क्रिएटर और सोशल उपकरण (Creator & Social Tools)',
  ar: 'أدوات صانعي المحتوى والتواصل الاجتماعي',
  bn: 'ক্রিয়েটর ও সোশ্যাল সরঞ্জাম (Creator & Social Tools)',
};

export const SEO_MARKETING_UTILITIES_CATEGORY = {
  en: 'SEO & Marketing Tools',
  ur: 'ایس ای او اور مارکیٹنگ ٹولز (SEO & Marketing Tools)',
  hi: 'SEO और मार्केटिंग उपकरण (SEO & Marketing Tools)',
  ar: 'أدوات تحسين البحث والتسويق',
  bn: 'SEO ও মার্কেটিং সরঞ্জাম (SEO & Marketing Tools)',
};

export const EVERYDAY_EDUCATION_UTILITIES_CATEGORY = {
  en: 'Everyday & Education Tools',
  ur: 'روزمرہ اور تعلیمی ٹولز (Everyday & Education Tools)',
  hi: 'रोज़मर्रा और शिक्षा उपकरण (Everyday & Education Tools)',
  ar: 'أدوات يومية وتعليمية',
  bn: 'প্রতিদিনের ও শিক্ষা সরঞ্জাম (Everyday & Education Tools)',
};

export const CONSTRUCTION_CALCULATORS_CATEGORY = {
  en: 'Construction Calculators',
  ur: 'تعمیراتی کیلکولیٹر (Construction Calculators)',
  hi: 'निर्माण कैलकुलेटर (Construction Calculators)',
  ar: 'حاسبات البناء',
  bn: 'নির্মাণ ক্যালকুলেটর (Construction Calculators)',
};

export const AUTOMOTIVE_CALCULATORS_CATEGORY = {
  en: 'Automotive Calculators',
  ur: 'گاڑی کیلکولیٹر (Automotive Calculators)',
  hi: 'ऑटोमोटिव कैलकुलेटर (Automotive Calculators)',
  ar: 'حاسبات السيارات',
  bn: 'অটোমোটিভ ক্যালকুলেটর (Automotive Calculators)',
};

export const MUSIC_CALCULATORS_CATEGORY = {
  en: 'Music Calculators',
  ur: 'موسیقی کیلکولیٹر (Music Calculators)',
  hi: 'संगीत कैलकुलेटर (Music Calculators)',
  ar: 'حاسبات الموسيقى',
  bn: 'সংগীত ক্যালকুলেটর (Music Calculators)',
};

export const PHOTOGRAPHY_CALCULATORS_CATEGORY = {
  en: 'Photography Calculators',
  ur: 'فوٹوگرافی کیلکولیٹر (Photography Calculators)',
  hi: 'फोटोग्राफी कैलकुलेटर (Photography Calculators)',
  ar: 'حاسبات التصوير',
  bn: 'ফটোগ্রাফি ক্যালকুলেটর (Photography Calculators)',
};

export const ECOMMERCE_CALCULATORS_CATEGORY = {
  en: 'E-commerce Calculators',
  ur: 'ای کامرس کیلکولیٹر (E-commerce Calculators)',
  hi: 'ई-कॉमर्स कैलकुलेटर (E-commerce Calculators)',
  ar: 'حاسبات التجارة الإلكترونية',
  bn: 'ই-কমার্স ক্যালকুলেটর (E-commerce Calculators)',
};

export const SCIENCE_CALCULATORS_CATEGORY = {
  en: 'Science Calculators',
  ur: 'سائنس کیلکولیٹر (Science Calculators)',
  hi: 'विज्ञान कैलकुलेटर (Science Calculators)',
  ar: 'حاسبات العلوم',
  bn: 'বিজ্ঞান ক্যালকুলেটর (Science Calculators)',
};

export function createTextTool(
  spec: TextToolSpec,
  category: MegaCategory = {
    slug: 'text-utilities',
    categoryId: 'cat-text-utilities',
    filterGroup: 'text-utilities',
    categoryName: TEXT_UTILITIES_CATEGORY,
  },
): EngineToolDefinition {
  const shape: Record<string, SchemaType<unknown>> = {};
  for (const field of spec.fields) {
    shape[field.name] =
      field.kind === 'number'
        ? (tv.number({ label: field.labelEn }) as SchemaType<unknown>)
        : (tv.string({ label: field.labelEn, maxLength: 50000 }) as SchemaType<unknown>);
  }
  return defineTool<Record<string, string | number>, {
    formattedResult: string;
    formulaText: string;
    detailText: string;
  }>({
    id: `${category.slug}-${spec.slug}`,
    slug: spec.slug,
    categorySlug: category.slug,
    categoryId: category.categoryId,
    filterGroup: category.filterGroup,
    layout: 'standard-io',
    maxInputBytes: 65536,
    timeoutMs: 5000,
    metadata: {
      title: { en: spec.titleEn, ur: spec.titleUr },
      summary: { en: spec.summaryEn, ur: spec.summaryUr },
      seoTitle: {
        en: `${spec.titleEn} — Free Online — ToolKoraHub`,
        ur: `${spec.titleUr} — مفت آن لائن — ToolKoraHub`,
      },
      seoDescription: { en: spec.summaryEn, ur: spec.summaryUr },
      categoryName: category.categoryName,
      keywords: Array.from(new Set([spec.slug, spec.titleEn.toLowerCase(), ...spec.keywords])),
      formats: ['text', 'browser', '0 bytes uploaded'],
    },
    fields: spec.fields.map((f) => ({
      name: f.name,
      kind: f.kind,
      label: { en: f.labelEn, ur: f.labelUr },
      defaultValue: f.defaultValue,
    })),
    inputSchema: tv.object(shape) as SchemaType<Record<string, string | number>>,
    outputSchema: tv.object({
      formattedResult: tv.string({ label: 'Result' }),
      formulaText: tv.string({ label: 'Method' }),
      detailText: tv.string({ label: 'Detail' }),
    }),
    async execute(input) {
      const result = await spec.compute(input);
      return {
        formattedResult: result.formattedResult,
        formulaText: spec.methodText,
        detailText: result.detailText,
      };
    },
  }) as unknown as EngineToolDefinition;
}

export function textField(defaultValue: string, labelEn = 'Your text', labelUr = 'آپ کا متن'): TextToolField {
  return { name: 'text', labelEn, labelUr, kind: 'textarea', defaultValue };
}

export function requireText(value: string | number, label = 'Text'): string {
  const text = String(value ?? '');
  if (text.trim() === '') throw new Error(`Enter some ${label.toLowerCase()} first.`);
  return text;
}
