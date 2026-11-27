export type Lang = 'en' | 'ur';
export type ThemeMode = 'light' | 'dark';
export type ThemePalette = 'slate-blue' | 'forest-emerald';
export type ToolFilterGroup =
  | 'text'
  | 'image'
  | 'pdf'
  | 'developer'
  | 'everyday'
  | 'length'
  | 'volume'
  | 'data-transfer'
  | 'colour'
  | 'angle'
  | 'time'
  | 'pressure'
  | 'mass-weight'
  | 'energy'
  | 'data-storage'
  | 'speed'
  | 'power'
  | 'area';
export type CorePageView =
  | 'home'
  | 'word-counter'
  | 'case-converter'
  | 'text-cleaner'
  | 'text-diff-checker'
  | 'image-compressor'
  | 'image-resizer'
  | 'image-format-converter'
  | 'pdf-merger'
  | 'pdf-splitter'
  | 'pdf-to-image'
  | 'image-to-pdf'
  | 'json-formatter'
  | 'base64-encoder'
  | 'uuid-generator'
  | 'calculator'
  | 'date-calculator'
  | 'unit-converter';
export type PageView = CorePageView | `${string}/${string}`;

export interface ThemeOption {
  id: ThemePalette;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  swatches: string[];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'slate-blue',
    name: { en: 'Slate Blue', ur: 'سلیٹ بلیو' },
    description: {
      en: 'Cool mist, steel blue & midnight navy',
      ur: 'ہلکی برفانی سطح، اسٹیل بلیو اور گہرا نیوی',
    },
    swatches: ['#101722', '#26364C', '#4D6680', '#829AB0', '#B8C6D2', '#F0F2F3'],
  },
  {
    id: 'forest-emerald',
    name: { en: 'Forest Emerald', ur: 'فاریسٹ ایمرلڈ' },
    description: {
      en: 'Warm cream, botanical sage & deep pine',
      ur: 'نرم کریم، قدرتی سبز اور گہرا زمرد',
    },
    swatches: ['#071B18', '#123C35', '#286451', '#638B72', '#B8C8A7', '#F4EAD8'],
  },
];

export interface CategoryFilterMeta {
  id: ToolFilterGroup;
  label: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
}

export const TOOL_FILTER_CATEGORIES: CategoryFilterMeta[] = [
  {
    id: 'text',
    label: { en: 'Text & Writing', ur: 'تحریر اور متن' },
    shortDesc: {
      en: 'Count words, switch letter case, clean whitespace, and compare drafts',
      ur: 'الفاظ گنیں، حروف بدلیں، اضافی فاصلے صاف کریں اور موازنہ کریں',
    },
  },
  {
    id: 'image',
    label: { en: 'Image', ur: 'تصاویر' },
    shortDesc: {
      en: 'Compress, resize, and convert photos directly inside your browser',
      ur: 'تصاویر کا حجم کم کریں، سائز بدلیں اور فارمیٹ تبدیل کریں',
    },
  },
  {
    id: 'pdf',
    label: { en: 'PDF', ur: 'پی ڈی ایف' },
    shortDesc: {
      en: 'Merge, split, extract pages, and build PDFs locally without uploads',
      ur: 'پی ڈی ایف جوڑیں، صفحات الگ کریں اور تصاویر سے دستاویز بنائیں',
    },
  },
  {
    id: 'developer',
    label: { en: 'Developer', ur: 'ڈویلپر' },
    shortDesc: {
      en: 'Format JSON, encode Base64, and generate UUID v4 keys offline',
      ur: 'جے سون درست کریں، بیس 64 انکوڈ کریں اور UUID بنائیں',
    },
  },
  {
    id: 'everyday',
    label: { en: 'Everyday', ur: 'روزمرہ' },
    shortDesc: {
      en: 'Standard & percentage calculator, date math, and unit conversions',
      ur: 'کیلکولیٹر، تاریخوں کا فرق اور پیمائش کی اکائیاں تبدیل کریں',
    },
  },
  {
    id: 'length',
    label: { en: 'Length', ur: 'لمبائی' },
    shortDesc: {
      en: 'All 132 exact metric, imperial, nautical, and astronomical length converters',
      ur: 'لمبائی کی تمام 132 میٹرک، امپیریل اور سائنسی اکائیوں کی تبدیلیاں',
    },
  },
  {
    id: 'volume',
    label: { en: 'Volume', ur: 'حجم' },
    shortDesc: {
      en: 'All 182 exact metric, US customary, and UK imperial volume converters',
      ur: 'حجم کی تمام 182 میٹرک، امریکی اور برطانوی اکائیوں کی تبدیلیاں',
    },
  },
  {
    id: 'data-transfer',
    label: { en: 'Data Transfer Rate', ur: 'ڈیٹا ٹرانسفر ریٹ' },
    shortDesc: {
      en: 'All 182 exact bit, byte, SI decimal, and IEC binary transfer rate converters',
      ur: 'ڈیٹا رفتار کی تمام 182 بٹ، بائٹ، ایس آئی اور بائنری تبدیلیاں',
    },
  },
  {
    id: 'colour',
    label: { en: 'Colour', ur: 'رنگ' },
    shortDesc: {
      en: 'All 182 colour converters across HEX, RGB, RGBA, HSL, HSV, HSB, CMYK, XYZ, YUV, LAB, LCH & swatches',
      ur: 'رنگوں کے تمام 182 کنورٹرز بشمول HEX، RGB، HSL، CMYK، LAB اور سواچ میچز',
    },
  },
  {
    id: 'angle',
    label: { en: 'Angle', ur: 'زاویہ' },
    shortDesc: {
      en: 'All 154 exact radian, degree, gradian, arcminute, arcsecond, and mil angle converters',
      ur: 'زاویے کی تمام 154 درست ریڈین، ڈگری، منٹ اور سیکنڈ تبدیلیاں',
    },
  },
  {
    id: 'time',
    label: { en: 'Time', ur: 'وقت' },
    shortDesc: {
      en: 'All 132 exact nanosecond, microsecond, second, minute, hour, day, week, month, year, decade, and century converters',
      ur: 'وقت کی تمام 132 نینو سیکنڈ، سیکنڈ، منٹ، گھنٹے، دن، مہینے اور سال تبدیلیاں',
    },
  },
  {
    id: 'pressure',
    label: { en: 'Pressure', ur: 'دباؤ' },
    shortDesc: {
      en: 'All 132 exact Pascal, Kilopascal, Megapascal, Bar, Millibar, hPa, Atmosphere, PSI, Torr, mmHg, inHg, and kg/cm² converters',
      ur: 'دباؤ کی تمام 132 پاسکل، بار، ایٹموسفیئر، PSI، Torr، mmHg اور inHg تبدیلیاں',
    },
  },
  {
    id: 'mass-weight',
    label: { en: 'Mass & Weight', ur: 'کمیت اور وزن' },
    shortDesc: {
      en: 'All 132 exact kilogram, gram, milligram, tonne, UK ton, US ton, pound, ounce, troy ounce, stone, carat, and AMU converters',
      ur: 'وزن اور کمیت کی تمام 132 کلوگرام، گرام، ٹن، پاؤنڈ، اونس، اسٹون اور قیراط تبدیلیاں',
    },
  },
  {
    id: 'energy',
    label: { en: 'Energy', ur: 'توانائی' },
    shortDesc: {
      en: 'All 132 exact Joule, Kilojoule, Calorie, Kilocalorie, BTU, Foot Pound, Erg, eV, Watt Hour, kWh, Therm, and Ton TNT converters',
      ur: 'توانائی کی تمام 132 جول، کیلوری، BTU، واٹ گھنٹہ، kWh، تھرم اور الیکٹران وولٹ تبدیلیاں',
    },
  },
  {
    id: 'data-storage',
    label: { en: 'Data Storage', ur: 'ڈیٹا اسٹوریج' },
    shortDesc: {
      en: 'All 132 exact Decimal SI (KB–EB, powers of 1000) and Binary IEC (KiB–TiB, powers of 1024) data storage converters',
      ur: 'ڈیٹا اسٹوریج کی تمام 132 اعشاری (KB–EB) اور بائنری (KiB–TiB) تبدیلیاں',
    },
  },
  {
    id: 'speed',
    label: { en: 'Speed', ur: 'رفتار اور پیس' },
    shortDesc: {
      en: 'All 90 exact speed & reciprocal running pace converters across m/s, km/h, mph, ft/s, knots, Mach, speed of light, min/km, min/mile & cm/s',
      ur: 'رفتار اور پیس کی تمام 90 درست تبدیلیاں بشمول km/h، mph، m/s، ناٹس، ماک، روشنی کی رفتار اور منٹ فی کلومیٹر',
    },
  },
  {
    id: 'power',
    label: { en: 'Power', ur: 'پاور (طاقت)' },
    shortDesc: {
      en: 'All 90 exact Watt, Kilowatt, Megawatt, Horsepower, Metric Horsepower (PS), BTU/h, cal/s, erg/s, ft·lb/s, and Ton of Refrigeration converters',
      ur: 'پاور کی تمام 90 واٹ، کلو واٹ، میگا واٹ، ہارس پاور، میٹرک ہارس پاور، BTU/h اور ٹن آف ریفریجریشن تبدیلیاں',
    },
  },
  {
    id: 'area',
    label: { en: 'Area', ur: 'رقبہ' },
    shortDesc: {
      en: 'All 90 exact Square Meter, Square Kilometer, Square Centimeter, Square Millimeter, Square Mile, Square Yard, Square Foot, Square Inch, Acre, and Hectare converters',
      ur: 'رقبے کی تمام 90 مربع میٹر، مربع کلومیٹر، مربع فٹ، مربع گز، مربع میل، ایکڑ اور ہیکٹر تبدیلیاں',
    },
  },
];

export interface PlannedLanguageItem {
  code: string;
  endonym: string;
  englishName: string;
  status: 'live' | 'soon';
  dir?: 'rtl' | 'ltr';
}

export const PLANNED_LANGUAGES: PlannedLanguageItem[] = [
  { code: 'en', endonym: 'English', englishName: 'English', status: 'live', dir: 'ltr' },
  { code: 'ur', endonym: 'اردو', englishName: 'Urdu', status: 'live', dir: 'rtl' },
  { code: 'ar', endonym: 'العربية', englishName: 'Arabic', status: 'soon', dir: 'rtl' },
  { code: 'hi', endonym: 'हिन्दी', englishName: 'Hindi', status: 'soon' },
  { code: 'bn', endonym: 'বাংলা', englishName: 'Bengali', status: 'soon' },
  { code: 'pa', endonym: 'پنجابی / ਪੰਜਾਬੀ', englishName: 'Punjabi', status: 'soon' },
  { code: 'fa', endonym: 'فارسی', englishName: 'Persian', status: 'soon', dir: 'rtl' },
  { code: 'ps', endonym: 'پښتو', englishName: 'Pashto', status: 'soon', dir: 'rtl' },
  { code: 'sd', endonym: 'سنڌي', englishName: 'Sindhi', status: 'soon', dir: 'rtl' },
  { code: 'es', endonym: 'Español', englishName: 'Spanish', status: 'soon' },
  { code: 'fr', endonym: 'Français', englishName: 'French', status: 'soon' },
  { code: 'de', endonym: 'Deutsch', englishName: 'German', status: 'soon' },
  { code: 'pt', endonym: 'Português', englishName: 'Portuguese', status: 'soon' },
  { code: 'tr', endonym: 'Türkçe', englishName: 'Turkish', status: 'soon' },
  { code: 'id', endonym: 'Bahasa Indonesia', englishName: 'Indonesian', status: 'soon' },
  { code: 'ms', endonym: 'Bahasa Melayu', englishName: 'Malay', status: 'soon' },
  { code: 'ru', endonym: 'Русский', englishName: 'Russian', status: 'soon' },
  { code: 'ja', endonym: '日本語', englishName: 'Japanese', status: 'soon' },
  { code: 'ko', endonym: '한국어', englishName: 'Korean', status: 'soon' },
  { code: 'zh', endonym: '中文', englishName: 'Chinese', status: 'soon' },
  { code: 'it', endonym: 'Italiano', englishName: 'Italian', status: 'soon' },
  { code: 'nl', endonym: 'Nederlands', englishName: 'Dutch', status: 'soon' },
  { code: 'pl', endonym: 'Polski', englishName: 'Polish', status: 'soon' },
  { code: 'uk', endonym: 'Українська', englishName: 'Ukrainian', status: 'soon' },
  { code: 'vi', endonym: 'Tiếng Việt', englishName: 'Vietnamese', status: 'soon' },
  { code: 'th', endonym: 'ไทย', englishName: 'Thai', status: 'soon' },
  { code: 'sw', endonym: 'Kiswahili', englishName: 'Swahili', status: 'soon' },
  { code: 'ta', endonym: 'தமிழ்', englishName: 'Tamil', status: 'soon' },
  { code: 'te', endonym: 'తెలుగు', englishName: 'Telugu', status: 'soon' },
  { code: 'gu', endonym: 'ગુજરાતી', englishName: 'Gujarati', status: 'soon' },
];

export const ROTATING_SEARCH_PLACEHOLDERS: Record<Lang, string[]> = {
  en: [
    'Search tools — try "word counter" or "hex to rgb"...',
    'Try "compress image" or "resize photo"...',
    'Try "merge pdf" or "split pdf"...',
    'Try "calculator", "mbps to kbps", or "liter to gallon"...',
  ],
  ur: [
    'آلہ تلاش کریں — لکھیں "الفاظ گنتی" یا "حروف"...',
    'لکھیں "hex to rgb" یا "رنگ بدلیں"...',
    'لکھیں "تصویر کمپریس" یا "تصویر سائز"...',
    'لکھیں "پی ڈی ایف جوڑیں" یا "پی ڈی ایف"...',
    'لکھیں "mbps to kbps"، "لیٹر گیلن" یا "وزن"...',
  ],
};

const VOLUME_SLUG_PARTS = new Set([
  'milliliter',
  'liter',
  'cubic-centimeter',
  'cubic-meter',
  'cubic-inch',
  'cubic-foot',
  'us-gallon',
  'uk-gallon',
  'us-fluid-ounce',
  'cup',
  'pint',
  'quart',
  'tablespoon',
  'teaspoon',
]);

const COLOUR_SLUG_PARTS = new Set([
  'hex',
  'rgb',
  'rgba',
  'hsl',
  'hsv',
  'hsb',
  'cmyk',
  'xyz',
  'yuv',
  'lab',
  'lch',
  'ncs',
  'pantone',
  'ral',
]);

const ANGLE_SLUG_PARTS = new Set([
  'radian',
  'degree',
  'gradian',
  'turn',
  'revolution',
  'cycle',
  'milliradian',
  'microradian',
  'arcminute',
  'arcsecond',
  'quadrant',
  'sextant',
  'octant',
  'sign',
  'mil',
]);

const TIME_SLUG_PARTS = new Set([
  'nanosecond',
  'microsecond',
  'millisecond',
  'second',
  'minute',
  'hour',
  'day',
  'week',
  'month',
  'year',
  'decade',
  'century',
]);

const PRESSURE_SLUG_PARTS = new Set([
  'pascal',
  'kilopascal',
  'megapascal',
  'bar',
  'millibar',
  'hpa',
  'atmosphere',
  'psi',
  'torr',
  'mmhg',
  'inhg',
  'kg-per-sq-cm',
]);

const MASS_WEIGHT_SLUG_PARTS = new Set([
  'atomic-mass-unit',
  'carat',
  'gram',
  'kilogram',
  'milligram',
  'ounce',
  'pound',
  'stone',
  'tonne',
  'troy-ounce',
  'uk-ton',
  'us-ton',
]);

const ENERGY_SLUG_PARTS = new Set([
  'btu',
  'calorie',
  'electronvolt',
  'erg',
  'foot-pound',
  'joule',
  'kilocalorie',
  'kilojoule',
  'kilowatt-hour',
  'therm',
  'ton-tnt',
  'watt-hour',
]);

const DATA_STORAGE_SLUG_PARTS = new Set([
  'bit',
  'byte',
  'exabyte',
  'gibibyte',
  'gigabyte',
  'kibibyte',
  'kilobyte',
  'mebibyte',
  'megabyte',
  'petabyte',
  'tebibyte',
  'terabyte',
]);

const SPEED_SLUG_PARTS = new Set([
  'meters-per-second',
  'kilometers-per-hour',
  'miles-per-hour',
  'feet-per-second',
  'knots',
  'mach',
  'speed-of-light',
  'minutes-per-kilometer',
  'minutes-per-mile',
  'centimeters-per-second',
]);

const POWER_SLUG_PARTS = new Set([
  'watt',
  'kilowatt',
  'megawatt',
  'horsepower',
  'metric-horsepower',
  'btu-per-hour',
  'calorie-per-second',
  'erg-per-second',
  'foot-pound-per-second',
  'ton-of-refrigeration',
]);

const AREA_SLUG_PARTS = new Set([
  'square-meter',
  'square-kilometer',
  'square-centimeter',
  'square-millimeter',
  'square-mile',
  'square-yard',
  'square-foot',
  'square-inch',
  'acre',
  'hectare',
]);

export function getToolFilterGroup(
  toolOrId: string | { id: string; categorySlug?: string },
): ToolFilterGroup {
  const toolId = typeof toolOrId === 'string' ? toolOrId : toolOrId.id;
  const catSlug = typeof toolOrId === 'string' ? undefined : toolOrId.categorySlug;

  if (catSlug === 'length') return 'length';
  if (catSlug === 'volume') return 'volume';
  if (catSlug === 'data-transfer') return 'data-transfer';
  if (catSlug === 'colour') return 'colour';
  if (catSlug === 'angle') return 'angle';
  if (catSlug === 'time') return 'time';
  if (catSlug === 'pressure') return 'pressure';
  if (catSlug === 'mass-weight') return 'mass-weight';
  if (catSlug === 'energy') return 'energy';
  if (catSlug === 'data-storage') return 'data-storage';
  if (catSlug === 'speed') return 'speed';
  if (catSlug === 'power') return 'power';
  if (catSlug === 'area') return 'area';

  if (
    toolId === 'word-counter' ||
    toolId === 'case-converter' ||
    toolId === 'text-cleaner' ||
    toolId === 'text-diff-checker'
  ) {
    return 'text';
  }
  if (
    toolId === 'image-compressor' ||
    toolId === 'image-resizer' ||
    toolId === 'image-format-converter'
  ) {
    return 'image';
  }
  if (
    toolId === 'pdf-merger' ||
    toolId === 'pdf-splitter' ||
    toolId === 'pdf-to-image' ||
    toolId === 'image-to-pdf'
  ) {
    return 'pdf';
  }
  if (
    toolId === 'json-formatter' ||
    toolId === 'base64-encoder' ||
    toolId === 'uuid-generator'
  ) {
    return 'developer';
  }
  if (
    toolId === 'calculator' ||
    toolId === 'date-calculator' ||
    toolId === 'unit-converter'
  ) {
    return 'everyday';
  }
  if (toolId.endsWith('-converter') && toolId.includes('-to-')) {
    const [fromPart] = toolId.replace(/-converter$/, '').split('-to-');
    if (SPEED_SLUG_PARTS.has(fromPart)) {
      return 'speed';
    }
    if (POWER_SLUG_PARTS.has(fromPart)) {
      return 'power';
    }
    if (AREA_SLUG_PARTS.has(fromPart)) {
      return 'area';
    }
    if (toolId.includes('-per-second-')) {
      return 'data-transfer';
    }
    if (COLOUR_SLUG_PARTS.has(fromPart)) {
      return 'colour';
    }
    if (VOLUME_SLUG_PARTS.has(fromPart)) {
      return 'volume';
    }
    if (ANGLE_SLUG_PARTS.has(fromPart)) {
      return 'angle';
    }
    if (TIME_SLUG_PARTS.has(fromPart)) {
      return 'time';
    }
    if (PRESSURE_SLUG_PARTS.has(fromPart)) {
      return 'pressure';
    }
    if (MASS_WEIGHT_SLUG_PARTS.has(fromPart)) {
      return 'mass-weight';
    }
    if (ENERGY_SLUG_PARTS.has(fromPart)) {
      return 'energy';
    }
    if (DATA_STORAGE_SLUG_PARTS.has(fromPart)) {
      return 'data-storage';
    }
    return 'length';
  }
  return 'everyday';
}

export interface BenchToolItem {
  id: string;
  slug: string;
  categorySlug?: string;
  isEngineTool?: boolean;
  status: 'live' | 'planned';
  clusterId: 'create' | 'build' | 'work' | 'learn' | 'utilities';
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  seoTitle?: Record<Lang, string>;
  seoDescription?: Record<Lang, string>;
  category: Record<Lang, string>;
  processingLabel: Record<Lang, string>;
  languagesLabel: Record<Lang, string>;
  formats?: string[];
  keywords: string[];
  sampleActionLabel?: Record<Lang, string>;
}

export interface Slice1PublicManifest {
  generatedAt: string;
  verifiedLiveCount: number;
  publishedTools: Array<{
    id: string;
    slug: string;
    categorySlug?: string;
    status: 'live';
    paths: { en: string; ur: string };
    title: { en: string; ur: string };
    summary: { en: string; ur: string };
    seoTitle: { en: string; ur: string };
    seoDescription: { en: string; ur: string };
    category: { en: string; ur: string };
    formats: string[];
    keywords: string[];
    version: number;
    publishedAt: string | null;
  }>;
}

export interface GuidedTaskItem {
  id: string;
  clusterId: 'create' | 'build' | 'work' | 'learn' | 'utilities';
  clusterName: Record<Lang, string>;
  prompt: Record<Lang, string>;
  targetToolId: string;
}

export const BENCH_TOOLS: BenchToolItem[] = [
  {
    id: 'word-counter',
    slug: 'word-counter',
    status: 'live',
    clusterId: 'work',
    title: {
      en: 'Combined Word & Character Counter',
      ur: 'لفظ اور حرف شمار کنندہ',
    },
    summary: {
      en: 'Count words, characters with or without spaces, sentences, paragraphs, reading time, and UTF-8 bytes in real time.',
      ur: 'الفاظ، حروف (فاصلے سمیت اور بغیر)، جملے، پیراگراف، مطالعہ کا وقت اور متن کا حجم فوری گنیں۔',
    },
    seoTitle: {
      en: 'Combined Word & Character Counter — ToolVerse',
      ur: 'لفظ اور حرف شمار کنندہ — ToolVerse',
    },
    seoDescription: {
      en: 'Count words and characters across English and Urdu with zero uploads and instant browser-side metrics.',
      ur: 'انگریزی اور اردو متن کے الفاظ، حروف اور جملے بغیر کسی فائل اپ لوڈ کے گنیں۔',
    },
    category: {
      en: 'Writing & Text',
      ur: 'تحریر اور متن',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt', '.md', 'markdown', 'plain text', 'utf-8', 'csv', '.log'],
    keywords: [
      'word', 'words', 'wrod', 'count words', 'character', 'characters', 'charcter', 'count', 'counter',
      'combined word', 'character counter', 'reading time', 'sentence', 'paragraph', 'length', 'text',
      'bytes', 'utf-8', 'plain text', '.txt', 'txt', '.md', 'md', 'markdown', 'csv', '.log',
      'essay', 'post', 'lafz', 'alfaz', 'alfaz ginti', 'harf', 'huroof', 'ginti', 'shumar', 'waqt', 'mutala',
      'لفظ', 'الفاظ', 'حرف', 'حروف', 'گنتی', 'شمار', 'جملے', 'پیراگراف', 'مطالعہ', 'تحریر',
    ],
  },
  {
    id: 'pdf-size-target',
    slug: 'pdf-size-target',
    status: 'planned',
    clusterId: 'utilities',
    title: {
      en: 'Fixed-Size PDF Compressor (100 KB / 200 KB)',
      ur: 'مقررہ حجم پی ڈی ایف کمپریسر',
    },
    summary: {
      en: 'Shrink a PDF to fit an exact portal upload limit without uploading documents to an external server.',
      ur: 'ملازمت یا داخلہ پورٹل کی مقررہ حد کے مطابق پی ڈی ایف فائل کا حجم براؤزر میں کم کریں۔',
    },
    category: {
      en: 'Documents & PDF',
      ur: 'دستاویزات اور پی ڈی ایف',
    },
    processingLabel: {
      en: 'Browser-only (Upcoming)',
      ur: 'صرف براؤزر میں (جلد آ رہا ہے)',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    keywords: [
      'pdf', 'compress', 'compression', '100kb', '200kb', '1mb', 'shrink', 'document', 'portal',
      'پی ڈی ایف', 'فائل', 'کمپریس', 'حجم',
    ],
  },
  {
    id: 'pdf-merger',
    slug: 'pdf-merger',
    status: 'live',
    clusterId: 'utilities',
    title: {
      en: 'Browser PDF Merger',
      ur: 'پی ڈی ایف مرجر (ضم کرنے والا)',
    },
    summary: {
      en: 'Combine multiple PDF or document files into a single merged PDF locally with zero uploads.',
      ur: 'متعدد پی ڈی ایف فائلوں کو ایک دستاویز میں براؤزر کے اندر ضم کریں۔',
    },
    seoTitle: {
      en: 'Browser PDF Merger — ToolVerse',
      ur: 'پی ڈی ایف مرجر — ToolVerse',
    },
    seoDescription: {
      en: 'Merge PDF documents securely inside your browser without uploading files.',
      ur: 'براؤزر میں محفوظ طریقے سے پی ڈی ایف فائلیں آپس میں جوڑیں۔',
    },
    category: {
      en: 'PDF & Documents',
      ur: 'پی ڈی ایف اور دستاویزات',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.pdf', '.txt', '.doc'],
    keywords: [
      'pdf merger', 'combine pdf', 'join pdf', 'pdf jorna', 'milana', 'پی ڈی ایف', 'مرج', 'جوڑیں',
    ],
  },
  {
    id: 'pdf-splitter',
    slug: 'pdf-splitter',
    status: 'live',
    clusterId: 'utilities',
    title: {
      en: 'Browser PDF Splitter',
      ur: 'براؤزر پی ڈی ایف اسپلٹر',
    },
    summary: {
      en: 'Split PDF pages or extract specific page ranges locally in your browser with zero uploads.',
      ur: 'پی ڈی ایف کے صفحات کو الگ کریں یا مخصوص صفحات نکالیں۔',
    },
    seoTitle: {
      en: 'Browser PDF Splitter — ToolVerse',
      ur: 'براؤزر پی ڈی ایف اسپلٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Extract and split PDF pages privately on your device.',
      ur: 'براؤزر میں پی ڈی ایف کے صفحات علیحدہ کریں۔',
    },
    category: {
      en: 'PDF & Documents',
      ur: 'پی ڈی ایف اور دستاویزات',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.pdf'],
    keywords: [
      'pdf splitter', 'split pdf', 'extract pages', 'pdf alag karna', 'اسپلٹ', 'صفحات الگ',
    ],
  },
  {
    id: 'pdf-to-image',
    slug: 'pdf-to-image',
    status: 'live',
    clusterId: 'utilities',
    title: {
      en: 'Browser PDF to Image Converter',
      ur: 'پی ڈی ایف سے تصویر کنورٹر',
    },
    summary: {
      en: 'Convert PDF pages into high-resolution PNG images locally in your browser.',
      ur: 'پی ڈی ایف کے صفحات کو پی این جی تصاویر میں تبدیل کریں۔',
    },
    seoTitle: {
      en: 'Browser PDF to Image Converter — ToolVerse',
      ur: 'پی ڈی ایف سے تصویر کنورٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Render PDF pages as crisp images directly inside your browser.',
      ur: 'براؤزر میں پی ڈی ایف صفحات کو تصاویر میں بدلیں۔',
    },
    category: {
      en: 'PDF & Documents',
      ur: 'پی ڈی ایف اور دستاویزات',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.pdf'],
    keywords: [
      'pdf to image', 'convert pdf to png', 'pdf tasveer', 'render pdf', 'پی ڈی ایف سے تصویر',
    ],
  },
  {
    id: 'image-to-pdf',
    slug: 'image-to-pdf',
    status: 'live',
    clusterId: 'utilities',
    title: {
      en: 'Browser Image to PDF Converter',
      ur: 'تصویر سے پی ڈی ایف کنورٹر',
    },
    summary: {
      en: 'Convert JPG, PNG, or WebP images into a structured PDF document locally with zero uploads.',
      ur: 'تصاویر کو ایک منظم پی ڈی ایف دستاویز میں تبدیل کریں۔',
    },
    seoTitle: {
      en: 'Browser Image to PDF Converter — ToolVerse',
      ur: 'تصویر سے پی ڈی ایف کنورٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Create professional PDF documents from photos and scans directly in your browser.',
      ur: 'براؤزر میں تصاویر سے پی ڈی ایف فائل بنائیں۔',
    },
    category: {
      en: 'PDF & Documents',
      ur: 'پی ڈی ایف اور دستاویزات',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.jpg', '.jpeg', '.png', '.webp'],
    keywords: [
      'image to pdf', 'convert photos to pdf', 'tasveer se pdf', 'تصویر سے پی ڈی ایف',
    ],
  },
  {
    id: 'json-formatter',
    slug: 'json-formatter',
    status: 'live',
    clusterId: 'build',
    title: {
      en: 'JSON Formatter & Validator',
      ur: 'جے سون فارمیٹر اور جانچ کار',
    },
    summary: {
      en: 'Inspect, format, and validate structured JSON text locally in your browser with zero server uploads.',
      ur: 'اپنے براؤزر میں ساختہ متن کو صاف کریں اور املائی غلطیاں فوراً شناخت کریں۔',
    },
    seoTitle: {
      en: 'JSON Formatter & Validator — ToolVerse',
      ur: 'جے سون فارمیٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Format and validate JSON cleanly in your browser with line diagnostics.',
      ur: 'براؤزر میں محفوظ طریقے سے ڈیٹا کو ترتیب دیں اور غلطیاں تلاش کریں۔',
    },
    category: {
      en: 'Code & Data',
      ur: 'کوڈ اور ڈیٹا',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.json', '.txt'],
    keywords: [
      'json', 'formatter', 'validator', 'pretty', 'minify', 'json check', 'جے سون', 'فارمیٹ', 'چیک',
    ],
  },
  {
    id: 'base64-encoder',
    slug: 'base64-encoder',
    status: 'live',
    clusterId: 'build',
    title: {
      en: 'Base64 Encoder & Decoder',
      ur: 'بیس 64 انکوڈر اور ڈیکوڈر',
    },
    summary: {
      en: 'Encode text to Base64 or decode Base64 strings locally in your browser with zero server uploads.',
      ur: 'متن کو بیس 64 میں انکوڈ کریں یا ڈیکوڈ کریں، بغیر کسی سرور اپ لوڈ کے۔',
    },
    seoTitle: {
      en: 'Base64 Encoder & Decoder — ToolVerse',
      ur: 'بیس 64 انکوڈر — ToolVerse',
    },
    seoDescription: {
      en: 'Encode and decode Base64 strings privately in your browser.',
      ur: 'براؤزر میں بیس 64 انکوڈنگ اور ڈیکوڈنگ کریں۔',
    },
    category: {
      en: 'Code & Data',
      ur: 'کوڈ اور ڈیٹا',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt'],
    keywords: [
      'base64', 'encode', 'decode', 'base64 code', 'base64 decode', 'بیس 64', 'انکوڈ', 'ڈیکوڈ',
    ],
  },
  {
    id: 'uuid-generator',
    slug: 'uuid-generator',
    status: 'live',
    clusterId: 'build',
    title: {
      en: 'UUID v4 Generator',
      ur: 'UUID v4 جنریٹر',
    },
    summary: {
      en: 'Generate random UUID v4 identifiers locally in your browser with zero server calls.',
      ur: 'براؤزر میں محفوظ اور بے ترتیب UUID v4 شناختی نمبر تیار کریں۔',
    },
    seoTitle: {
      en: 'UUID v4 Generator — ToolVerse',
      ur: 'UUID v4 جنریٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Generate secure random UUID v4 strings instantly.',
      ur: 'فوری طور پر رینڈم UUID v4 تیار کریں۔',
    },
    category: {
      en: 'Code & Data',
      ur: 'کوڈ اور ڈیٹا',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt'],
    keywords: [
      'uuid', 'uuidv4', 'guid', 'uuid generator', 'random id', 'شناختی نمبر', 'جنریٹر',
    ],
  },
  {
    id: 'calculator',
    slug: 'calculator',
    status: 'live',
    clusterId: 'work',
    title: {
      en: 'Calculator (Standard & Percentage)',
      ur: 'کیلکولیٹر اور فیصد حساب کار',
    },
    summary: {
      en: 'Perform standard arithmetic calculations and determine percentage values, proportions, and percentage changes locally.',
      ur: 'معیاری ریاضی کے حسابات اور فیصد کی تبدیلیاں براؤزر میں فوری حل کریں۔',
    },
    seoTitle: {
      en: 'Online Calculator & Percentage Tool — ToolVerse',
      ur: 'کیلکولیٹر اور فیصد ٹول — ToolVerse',
    },
    seoDescription: {
      en: 'Free browser-based standard calculator and percentage increase/decrease utility.',
      ur: 'براؤزر میں مفت معیاری کیلکولیٹر اور فیصد کا حساب۔',
    },
    category: {
      en: 'Everyday & Math',
      ur: 'روزمرہ اور ریاضی',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt'],
    keywords: [
      'calculator', 'calc', 'standard calculator', 'percentage calculator', 'percentage change', 'hisab kitab', 'kalkuleta', 'hisab', 'فیصد', 'حساب کتاب', 'کیلکولیٹر', 'ریاضی',
    ],
  },
  {
    id: 'date-calculator',
    slug: 'date-calculator',
    status: 'live',
    clusterId: 'utilities',
    title: {
      en: 'Date Calculator & Duration Counter',
      ur: 'تاریخ اور دنوں کا کیلکولیٹر',
    },
    summary: {
      en: 'Calculate exact days between two dates, business days vs weekend breakdown, or add and subtract days from any date.',
      ur: 'دو تاریخوں کے درمیان کل دن معلوم کریں یا کسی تاریخ میں دن جمع یا منہا کریں۔',
    },
    seoTitle: {
      en: 'Date Calculator — Days Between Dates & Date Math — ToolVerse',
      ur: 'تاریخ اور دنوں کا کیلکولیٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Calculate days between dates and add or subtract days locally in your browser.',
      ur: 'براؤزر میں تاریخوں کے درمیان دن اور مدت کا حساب لگائیں۔',
    },
    category: {
      en: 'Everyday & Math',
      ur: 'روزمرہ اور ریاضی',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt'],
    keywords: [
      'date calculator', 'days between dates', 'date diff', 'add days', 'subtract days', 'workdays', 'tarikh hisab', 'dino ka farq', 'tarikh', 'تاریخ کیلکولیٹر', 'دنوں کا فرق', 'تاریخ',
    ],
  },
  {
    id: 'unit-converter',
    slug: 'unit-converter',
    status: 'live',
    clusterId: 'utilities',
    title: {
      en: 'Unit Converter (Length, Weight, Temperature)',
      ur: 'یونٹ کنورٹر (پیمائشوں کی تبدیلی)',
    },
    summary: {
      en: 'Convert measurements across length, weight, and temperature instantly in your browser with zero server uploads.',
      ur: 'لمبائی، وزن اور درجہ حرارت کی پیمائشیں مقامی طور پر براؤزر میں تبدیل کریں۔',
    },
    seoTitle: {
      en: 'Unit Converter — Length, Weight & Temperature — ToolVerse',
      ur: 'یونٹ کنورٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Fast, private browser unit conversion for meters, feet, kilograms, pounds, Celsius, Fahrenheit and more.',
      ur: 'براؤزر میں لمبائی، وزن اور درجہ حرارت کے یونٹس تبدیل کریں۔',
    },
    category: {
      en: 'Everyday & Math',
      ur: 'روزمرہ اور ریاضی',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt'],
    keywords: [
      'unit converter', 'convert length', 'weight converter', 'temperature converter', 'celsius to fahrenheit', 'kg to lb', 'meters to feet', 'unit tabdili', 'wazan', 'lambai', 'darja hararat', 'درجہ حرارت', 'یونٹ کنورٹر', 'وزن', 'لمبائی',
    ],
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    status: 'live',
    clusterId: 'create',
    title: {
      en: 'Browser Image Compressor',
      ur: 'براؤزر امیج کمپریسر',
    },
    summary: {
      en: 'Compress JPEG, PNG, and WebP images locally in your browser with adjustable quality and zero uploads.',
      ur: 'براؤزر میں جے پی جی، پی این جی اور ویب پی تصویر کا حجم بغیر اپ لوڈ کے کم کریں۔',
    },
    seoTitle: {
      en: 'Browser Image Compressor — ToolVerse',
      ur: 'براؤزر امیج کمپریسر — ToolVerse',
    },
    seoDescription: {
      en: 'Shrink image file size directly in your browser without uploading private photos.',
      ur: 'تصویر کا حجم محفوظ طریقے سے براؤزر کے اندر کم کریں۔',
    },
    category: {
      en: 'Image & Visuals',
      ur: 'تصاویر اور بصریات',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.jpg', '.jpeg', '.png', '.webp'],
    keywords: [
      'image', 'compress', 'jpg', 'png', 'webp', 'tasveer compress', 'chota karna', 'کمپریس', 'تصویر', 'حجم کم',
    ],
  },
  {
    id: 'image-resizer',
    slug: 'image-resizer',
    status: 'live',
    clusterId: 'create',
    title: {
      en: 'Browser Image Resizer & Dimension Adjuster',
      ur: 'براؤزر امیج ری سائزر',
    },
    summary: {
      en: 'Resize photos and illustrations by exact pixel dimensions locally in your browser.',
      ur: 'تصویر کی چوڑائی اور اونچائی پکسلز میں تبدیل کریں، بغیر کسی سرور اپ لوڈ کے۔',
    },
    seoTitle: {
      en: 'Browser Image Resizer & Dimension Adjuster — ToolVerse',
      ur: 'براؤزر امیج ری سائزر — ToolVerse',
    },
    seoDescription: {
      en: 'Change image width and height privately in your browser with zero file uploads.',
      ur: 'براؤزر میں تصاویر کا سائز اور ابعاد درست کریں۔',
    },
    category: {
      en: 'Image & Visuals',
      ur: 'تصاویر اور بصریات',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.jpg', '.jpeg', '.png', '.webp'],
    keywords: [
      'image', 'resize', 'dimensions', 'width', 'height', 'tasveer resize', 'paimaish', 'ری سائز', 'تصویر', 'ابعاد',
    ],
  },
  {
    id: 'image-format-converter',
    slug: 'image-format-converter',
    status: 'live',
    clusterId: 'create',
    title: {
      en: 'Browser Image Format Converter',
      ur: 'براؤزر امیج فارمیٹ کنورٹر',
    },
    summary: {
      en: 'Convert image formats between PNG, JPEG, and WebP instantly inside your browser.',
      ur: 'تصاویر کے فارمیٹ کو پی این جی، جے پی جی اور ویب پی میں فوری تبدیل کریں۔',
    },
    seoTitle: {
      en: 'Browser Image Format Converter — ToolVerse',
      ur: 'براؤزر امیج فارمیٹ کنورٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Switch image formats between WebP, PNG, and JPEG locally with zero uploads.',
      ur: 'تصویر کا فارمیٹ براؤزر کے اندر تبدیل کریں۔',
    },
    category: {
      en: 'Image & Visuals',
      ur: 'تصاویر اور بصریات',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.jpg', '.jpeg', '.png', '.webp'],
    keywords: [
      'image converter', 'webp', 'png', 'jpeg', 'convert format', 'format badalna', 'فارمیٹ', 'تبدیل',
    ],
  },
  {
    id: 'case-converter',
    slug: 'case-converter',
    status: 'live',
    clusterId: 'learn',
    title: {
      en: 'Text Case Converter & Slug Formatter',
      ur: 'حروف کی ترتیب اور سلیگ کنورٹر',
    },
    summary: {
      en: 'Convert headings and text between UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case, and URL slugs.',
      ur: 'عنوانات اور تحریر کو بڑے، چھوٹے، ٹائٹل کیس یا سلیگ فارمیٹ میں تبدیل کریں۔',
    },
    seoTitle: {
      en: 'Text Case Converter & Slug Formatter — ToolVerse',
      ur: 'حروف کی ترتیب اور سلیگ کنورٹر — ToolVerse',
    },
    seoDescription: {
      en: 'Convert text casing and format clean URL slugs right inside your browser with zero uploads.',
      ur: 'براؤزر میں تحریر کے حروف کی ترتیب اور سلیگ فارمیٹ تبدیل کریں۔',
    },
    category: {
      en: 'Writing & Text',
      ur: 'تحریر اور متن',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt', '.md', 'plain text'],
    keywords: [
      'case', 'uppercase', 'lowercase', 'title case', 'sentence case', 'slug', 'camelCase', 'snake_case', 'kebab-case',
      'format', 'heading', 'text', 'chotay harf', 'baray harf', 'sleigh', 'حروف', 'کیس', 'فارمیٹ', 'سلیگ',
    ],
  },
  {
    id: 'text-cleaner',
    slug: 'text-cleaner',
    status: 'live',
    clusterId: 'work',
    title: {
      en: 'Text Cleaner & Whitespace Remover',
      ur: 'متن صاف کرنے والا اور اضافی فاصلے ہٹانے والا',
    },
    summary: {
      en: 'Remove extra spaces, duplicate line breaks, trailing whitespace, and unwanted punctuation in real time.',
      ur: 'اضافی فاصلے، خالی سطریں اور فالتو علامات فوری طور پر صاف کریں۔',
    },
    seoTitle: {
      en: 'Text Cleaner & Whitespace Remover — ToolVerse',
      ur: 'متن صاف کرنے والا — ToolVerse',
    },
    seoDescription: {
      en: 'Clean raw text, trim whitespace, and remove redundant line breaks instantly in your browser.',
      ur: 'اپنے براؤزر میں متن کے اضافی فاصلے اور بے قاعدگی صاف کریں۔',
    },
    category: {
      en: 'Writing & Text',
      ur: 'تحریر اور متن',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt', '.md', 'plain text'],
    keywords: [
      'clean text', 'remove spaces', 'whitespace', 'strip lines', 'duplicate lines', 'matn saaf', 'faslay khatam',
      'صاف', 'فاصلے', 'متن', 'لائن',
    ],
  },
  {
    id: 'text-diff-checker',
    slug: 'text-diff-checker',
    status: 'live',
    clusterId: 'build',
    title: {
      en: 'Side-by-Side Text Diff & Comparison',
      ur: 'متن کا موازنہ اور فرق جانچنے والا',
    },
    summary: {
      en: 'Compare two blocks of text side-by-side or line-by-line to instantly spot additions, deletions, and differences.',
      ur: 'دو مختلف متون کا آپس میں موازنہ کریں اور تبدیلیاں نمایاں دیکھیں۔',
    },
    seoTitle: {
      en: 'Side-by-Side Text Diff & Comparison — ToolVerse',
      ur: 'متن کا موازنہ اور فرق — ToolVerse',
    },
    seoDescription: {
      en: 'Compare text versions locally in your browser with clear diff highlighting and zero server uploads.',
      ur: 'براؤزر میں دو تحریروں کا فرق اور موازنہ فوری جانچیں۔',
    },
    category: {
      en: 'Writing & Text',
      ur: 'تحریر اور متن',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
    },
    languagesLabel: {
      en: 'English · اردو',
      ur: 'اردو · English',
    },
    formats: ['.txt', '.md', '.log', 'plain text'],
    keywords: [
      'diff', 'compare text', 'text diff', 'changes', 'text comparison', 'farq', 'mawazna', 'موازنہ', 'فرق', 'تبدیلی',
    ],
  },
];

export const GUIDED_TASKS: GuidedTaskItem[] = [
  {
    id: 'task-word-limit',
    clusterId: 'work',
    clusterName: { en: 'Work & Grow', ur: 'کام اور ترقی' },
    prompt: {
      en: 'I want to check if my essay or post fits a word or character limit',
      ur: 'میں دیکھنا چاہتا ہوں کہ میرا مضمون یا پوسٹ الفاظ کی حد میں ہے یا نہیں',
    },
    targetToolId: 'word-counter',
  },
  {
    id: 'task-reading-time',
    clusterId: 'learn',
    clusterName: { en: 'Learn & Live', ur: 'سیکھیں اور زندگی' },
    prompt: {
      en: 'I want to estimate how long my speech or article takes to read',
      ur: 'میں جاننا چاہتا ہوں کہ میری تقریر یا تحریر پڑھنے میں کتنا وقت لے گی',
    },
    targetToolId: 'word-counter',
  },
  {
    id: 'task-urdu-count',
    clusterId: 'create',
    clusterName: { en: 'Create', ur: 'تخلیق' },
    prompt: {
      en: 'I want to count Urdu or bilingual paragraphs and top repeated words',
      ur: 'میں اردو یا دو لسانی پیراگراف اور بار بار آنے والے الفاظ گننا چاہتا ہوں',
    },
    targetToolId: 'word-counter',
  },
  {
    id: 'task-clean-format',
    clusterId: 'build',
    clusterName: { en: 'Build', ur: 'تعمیر' },
    prompt: {
      en: 'I want to inspect UTF-8 byte size of local text or Markdown files',
      ur: 'میں مقامی ٹیکسٹ یا مارک ڈاؤن فائل کا حجم اور سطریں چیک کرنا چاہتا ہوں',
    },
    targetToolId: 'word-counter',
  },
  {
    id: 'task-pdf-shrink',
    clusterId: 'utilities',
    clusterName: { en: 'Utilities', ur: 'یوٹیلیٹیز' },
    prompt: {
      en: 'I want to resize a PDF or image for an application portal (Upcoming)',
      ur: 'میں پورٹل کے لیے پی ڈی ایف یا تصویر کا حجم کم کرنا چاہتا ہوں (جلد)',
    },
    targetToolId: 'pdf-size-target',
  },
];

export const POPULAR_SEARCH_CHIPS: Record<Lang, Array<{ label: string; query: string }>> = {
  en: [
    { label: 'Word counter', query: 'word' },
    { label: 'Reading time', query: 'reading time' },
    { label: 'Hex to RGB', query: 'hex to rgb' },
    { label: 'PDF merger', query: 'pdf' },
  ],
  ur: [
    { label: 'الفاظ گنتی', query: 'الفاظ' },
    { label: 'مطالعہ کا وقت', query: 'مطالعہ' },
    { label: 'حروف اور جملے', query: 'حروف' },
    { label: 'پی ڈی ایف', query: 'پی ڈی ایف' },
  ],
};

export const SAMPLE_TEXTS: Record<Lang, string> = {
  en: `Good tools stay out of your way. They open cleanly, accept what you bring them, and return an honest answer without asking you to create an account or upload private drafts to a distant server.

Whether you are trimming an application answer to two hundred words, checking reading time for a five-minute talk, or verifying character limits in two scripts at once, every calculation here stays inside your own browser memory.`,
  ur: `اچھے اوزار آپ کے کام میں رکاوٹ نہیں بنتے۔ وہ فوراً کھلتے ہیں، آپ کی تحریر قبول کرتے ہیں، اور بغیر کسی اکاؤنٹ یا فائل اپلوڈ کے درست نتیجہ دیتے ہیں۔

چاہے آپ کسی درخواست کے لیے دو سو الفاظ پورے کر رہے ہوں، اپنی تقریر کا وقت جانچ رہے ہوں، یا اردو اور انگریزی دونوں زبانوں میں حروف گن رہے ہوں، ہر حساب آپ کے اپنے براؤزر کے اندر رہتا ہے۔`,
};

export const UI_COPY = {
  en: {
    brand: 'Toolverse',
    brandTagline: 'FREE BROWSER TOOLS',
    navHome: 'Tools',
    navAllTools: 'ALL TOOLS',
    navCounter: 'Word Counter',
    navTasks: 'Categories',
    navPrivacy: 'Privacy',
    searchShortcutHint: '⌘K',
    searchTriggerLabel: 'Search tools',
    langName: 'English',
    otherLangName: 'اردو',
    switchLangAria: 'Open languages menu',
    themeLight: 'Light',
    themeDark: 'Dark',
    themesLabel: 'Themes',
    switchThemeAria: 'Switch colour theme',
    switchPolarityAria: 'Toggle light or dark mode',
    langSoonBadge: 'Soon',
    heroEyebrow: 'Free forever · No login · 0 B uploaded',
    heroHeadline: 'Everyday tools, clear, fast — and always free.',
    heroHeadlineStart: 'Everyday tools, ',
    heroHeadlineItalic: 'clear, fast',
    heroHeadlineEnd: ' — and always free.',
    heroSubhead:
      'Count words, shrink photos, merge PDFs, validate JSON, and convert units in seconds — running strictly on this device with zero uploads.',
    searchPlaceholder: 'Search tools — try "word counter" or "hex to rgb"...',
    searchButton: 'Find tool',
    statsToolsLabel: 'tools built',
    statsUploadedLabel: 'uploaded ever',
    statsLanguagesLabel: 'languages planned',
    trustCardBadge: 'Running on this device only — 0 B',
    trustCardSub: 'Every tool executes inside your own browser memory. Even offline.',
    marqueeAriaLabel: 'Featured browser tools ticker',
    filterAllLabel: 'All',
    openToolCta: 'Open tool',
    liveBenchBadge: 'Quick Word Counter',
    liveBenchHint: 'Try typing right here or open the full workspace:',
    openFullInstrument: 'Open Word Counter',
    urduBannerText: 'Prefer Urdu with full right-to-left Nastaliq script?',
    urduBannerAction: 'View Toolverse in اردو',
    dismissLabel: 'Dismiss',
    guidedEyebrow: 'Browse by category',
    guidedHeading: 'All browser tools',
    guidedLead: 'Filter by task category below or open any utility straight away — zero login required.',
    ledgerEyebrow: 'Featured & saved',
    ledgerHeading: 'Quick access',
    ledgerLead: 'Jump straight into Word Counter or reopen tools you saved in this browser.',
    statusLive: 'Live & Verified',
    statusPlanned: 'Coming soon',
    freeForever: 'Free forever',
    saveLabel: 'Save',
    savedLabel: 'Saved',
    savedHeading: 'Your saved & recent tools',
    savedEmpty: 'Save any tool or open Word Counter to keep quick access here on this device.',
    clearHistory: 'Clear local list',
    privacyEyebrow: 'Honest guarantees',
    privacyHeading: 'Zero uploads. Zero paywalls.',
    privacyPoints: [
      {
        title: '0 bytes uploaded',
        body: 'Text checks, image compression, PDF edits, and conversions execute strictly inside your browser memory — even with Wi-Fi switched off.',
      },
      {
        title: 'Free forever, no login',
        body: 'No accounts, no usage caps, no watermarks, and no paid tiers. Every utility built by Zainab Fatima stays open to everyone.',
      },
      {
        title: 'Honest counts only',
        body: 'Live verified tools today and 30 planned language packs marked honestly as "Soon" until human-reviewed.',
      },
    ],
    zeroResultsTitle: 'No matching instrument on the bench yet.',
    zeroResultsRelax: 'Try a shorter term like "word", "count", or "reading time".',
    zeroResultsNearest: 'Nearest live instrument: Combined Word & Character Counter',
    zeroResultsOffer: 'Need offline word, character, or byte checks right now? Open Word Counter directly.',
    zeroResultsRequestLabel: 'Note a tool you want built next (saved locally in your browser):',
    zeroResultsRequestPlaceholder: 'e.g. Compress PDF under 200 KB',
    zeroResultsRequestSubmit: 'Save local note',
    zeroResultsSavedMsg: 'Saved to your local browser request list.',
    footerTagline: 'Calm, zero-upload browser utilities — free forever in English and Urdu.',
    footerColophon: 'Administered by Zainab Fatima · Free forever, no login',
    // Word Counter Workspace
    backToBench: 'Back to Bench',
    toolTitle: 'Combined Word & Character Counter',
    toolJob: 'Measure words, characters, sentences, reading time, and UTF-8 byte size locally without uploading a byte.',
    inputLabel: 'Your text',
    inputPlaceholder: 'Paste or type English, Urdu, Arabic, or mixed text here...',
    loadEnSample: 'Load English sample',
    loadUrSample: 'Load Urdu sample',
    loadLocalFile: 'Open local .txt / .md',
    clearText: 'Clear',
    readingSpeedLabel: 'Reading pace',
    wpmSlow: '180 WPM (Careful)',
    wpmStandard: '220 WPM (Standard)',
    wpmFast: '260 WPM (Fast)',
    hyphenLabel: 'Count hyphenated words as one word',
    statWords: 'Words',
    statCharsWith: 'Characters (with spaces)',
    statCharsNo: 'Characters (no spaces)',
    statSentences: 'Sentences',
    statParagraphs: 'Paragraphs',
    statLines: 'Lines',
    statReadTime: 'Reading time',
    statSpeakTime: 'Speaking time',
    statBytes: 'UTF-8 size',
    topWordsTitle: 'Most frequent words',
    topWordsEmpty: 'Enter at least two words to see term frequency.',
    copySummary: 'Copy summary',
    copiedSummary: 'Copied',
    downloadReport: 'Download .txt report',
    limitsTitle: 'Honest technical limits',
    limitsBody: 'Tested for smooth live counting up to 5,000,000 characters in modern desktop and mobile browsers. Very large files depend on your device memory.',
    privacyBoxTitle: 'Privacy check',
    privacyBoxBody: 'Your text never leaves your device. Local file reading uses your browser only; network upload stays at 0 bytes.',
    faqTitle: 'How to use & common questions',
    faqs: [
      {
        q: 'Does ToolVerse upload or store my text?',
        a: 'No. Every calculation runs directly in your browser. Nothing is sent over the network, and it continues working if you turn Wi-Fi off after loading.',
      },
      {
        q: 'Does it count Urdu and Arabic words accurately?',
        a: 'Yes. Word boundaries recognize Unicode letters and Urdu punctuation (۔ and ؟) alongside English sentences, with Nastaliq typography for clean reading.',
      },
      {
        q: 'Is there any daily limit or paid tier?',
        a: 'Never. Every ToolVerse utility is free forever without login, watermarks, or character caps.',
      },
    ],
    reportErrorTitle: 'Report an issue with this instrument',
    reportErrorPrompt: 'Notice a wrong count or display bug? Describe it in plain words:',
    reportErrorPlaceholder: 'Describe what happened (e.g. Urdu sentence mark was missed)...',
    reportErrorSubmit: 'Log local report',
    reportErrorEmpty: 'Please write a short note describing the issue before sending.',
    reportErrorThanks: 'Thank you. Your report note was recorded locally with reference',
    postLaunchAdNote: 'Post-launch sponsor slot reserved here — never placed between input and result.',
  },
  ur: {
    brand: 'Toolverse',
    brandTagline: 'FREE BROWSER TOOLS',
    navHome: 'اوزار',
    navAllTools: 'تمام اوزار',
    navCounter: 'لفظ شمار',
    navTasks: 'اقسام',
    navPrivacy: 'رازداری',
    searchShortcutHint: '⌘K',
    searchTriggerLabel: 'آلہ تلاش کریں',
    langName: 'اردو',
    otherLangName: 'English',
    switchLangAria: 'زبانوں کا مینیو کھولیں',
    themeLight: 'روشن',
    themeDark: 'تاریک',
    themesLabel: 'تھیمز',
    switchThemeAria: 'رنگوں کی تھیم تبدیل کریں',
    switchPolarityAria: 'روشن یا تاریک موڈ تبدیل کریں',
    langSoonBadge: 'جلد',
    heroEyebrow: 'ہمیشہ مفت · بغیر لاگ ان · 0 B اپلوڈ',
    heroHeadline: 'روزمرہ کے اوزار، تیز، پُراعتماد — اور ہمیشہ مفت۔',
    heroHeadlineStart: 'روزمرہ کے اوزار، ',
    heroHeadlineItalic: 'تیز، پُراعتماد',
    heroHeadlineEnd: ' — اور ہمیشہ مفت۔',
    heroSubhead:
      'الفاظ گنیں، تصاویر کا حجم کم کریں، پی ڈی ایف جوڑیں، جے سون جانچیں اور تاریخوں کا حساب لگائیں — صفر اپلوڈ کے ساتھ صرف آپ کے آلے پر۔',
    searchPlaceholder: 'آلہ تلاش کریں — لکھیں "الفاظ گنتی" یا "hex to rgb"...',
    searchButton: 'تلاش کریں',
    statsToolsLabel: 'تیار اوزار',
    statsUploadedLabel: 'اپلوڈ کبھی نہیں',
    statsLanguagesLabel: 'زبانوں کا منصوبہ',
    trustCardBadge: 'صرف اس آلے پر چل رہا ہے — 0 B',
    trustCardSub: 'ہر آلہ براہِ راست آپ کے براؤزر میں کام کرتا ہے، حتیٰ کہ وائی فائی بند ہونے پر بھی۔',
    marqueeAriaLabel: 'نمایاں براؤزر اوزاروں کی پٹی',
    filterAllLabel: 'سب',
    openToolCta: 'آلہ کھولیں',
    liveBenchBadge: 'فوری لفظ شمار',
    liveBenchHint: 'یہیں لکھ کر آزمائیں یا مکمل آلہ کھولیں:',
    openFullInstrument: 'لفظ شمار کھولیں',
    urduBannerText: 'انگریزی انٹرفیس دیکھنا چاہتے ہیں؟',
    urduBannerAction: 'Toolverse انگریزی میں دیکھیں',
    dismissLabel: 'بند کریں',
    guidedEyebrow: 'زمرے کے لحاظ سے',
    guidedHeading: 'تمام براؤزر اوزار',
    guidedLead: 'نیچے دی گئی اقسام میں سے انتخاب کریں یا کوئی بھی آلہ فوراً کھولیں۔',
    ledgerEyebrow: 'نمایاں اور محفوظ',
    ledgerHeading: 'فوری رسائی',
    ledgerLead: 'لفظ شمار کھولیں یا اپنے محفوظ کردہ اوزاروں تک فوراً پہنچیں۔',
    statusLive: 'لائیو اور تصدیق شدہ',
    statusPlanned: 'جلد آ رہا ہے',
    freeForever: 'ہمیشہ مفت',
    saveLabel: 'محفوظ کریں',
    savedLabel: 'محفوظ شدہ',
    savedHeading: 'آپ کے محفوظ اور حالیہ اوزار',
    savedEmpty: 'فوری رسائی کے لیے کسی آلے کو محفوظ کریں یا لفظ شمار کھولیں۔',
    clearHistory: 'مقامی فہرست صاف کریں',
    privacyEyebrow: 'سچے وعدے',
    privacyHeading: 'کوئی اپلوڈ نہیں۔ کوئی فیس نہیں۔',
    privacyPoints: [
      {
        title: '0 بائٹس اپلوڈ',
        body: 'متن کا حساب، تصویر کی کمپریشن، پی ڈی ایف ترمیم اور تمام تبدیلیاں صرف آپ کے براؤزر میں ہوتی ہیں — وائی فائی بند ہونے پر بھی۔',
      },
      {
        title: 'ہمیشہ مفت، بغیر اکاؤنٹ',
        body: 'نہ لاگ ان، نہ روزانہ کی حد، نہ واٹر مارک، اور نہ کوئی فیس۔ زینب فاطمہ کے بنائے تمام اوزار ہمیشہ مفت رہیں گے۔',
      },
      {
        title: 'صرف سچے اعداد و شمار',
        body: 'آج تمام تصدیق شدہ اوزار لائیو ہیں اور باقی 28 زبانوں پر ایمانداری سے "جلد" لکھا گیا ہے۔',
      },
    ],
    zeroResultsTitle: 'ابھی اس تلاش کے مطابق کوئی آلہ بینچ پر موجود نہیں۔',
    zeroResultsRelax: 'مختصر لفظ آزمائیں جیسے "الفاظ"، "حروف"، یا "مطالعہ"۔',
    zeroResultsNearest: 'قریب ترین فعال آلہ: لفظ اور حرف شمار کنندہ',
    zeroResultsOffer: 'ابھی آف لائن الفاظ، حروف یا فائل کا حجم جانچنے کے لیے لفظ شمار کھولیں۔',
    zeroResultsRequestLabel: 'اگلا کون سا آلہ بنانا چاہیے؟ (آپ کے براؤزر میں محفوظ ہوگا):',
    zeroResultsRequestPlaceholder: 'مثلاً پی ڈی ایف کو 200 KB سے کم کرنا',
    zeroResultsRequestSubmit: 'نوٹ محفوظ کریں',
    zeroResultsSavedMsg: 'آپ کی مقامی درخواست فہرست میں محفوظ ہو گئی۔',
    footerTagline: 'براؤزر میں چلنے والے پُرسکون اوزار — ہمیشہ مفت، صفر اپلوڈ، اردو اور انگریزی میں۔',
    footerColophon: 'زینب فاطمہ کے زیرِ انتظام · ہمیشہ مفت، بغیر لاگ ان',
    // Word Counter Workspace
    backToBench: 'مرکزی بینچ پر واپس',
    toolTitle: 'لفظ اور حرف شمار کنندہ',
    toolJob: 'الفاظ، حروف، جملے، مطالعہ کا وقت اور UTF-8 حجم براؤزر میں گنیں، ایک بائٹ اپلوڈ کیے بغیر۔',
    inputLabel: 'آپ کا متن',
    inputPlaceholder: 'یہاں اردو، انگریزی، عربی یا ملا جلا متن لکھیں یا پیسٹ کریں...',
    loadEnSample: 'انگریزی نمونہ',
    loadUrSample: 'اردو نمونہ',
    loadLocalFile: 'مقامی .txt / .md فائل کھولیں',
    clearText: 'صاف کریں',
    readingSpeedLabel: 'مطالعہ کی رفتار',
    wpmSlow: '180 الفاظ/منٹ (آہستہ)',
    wpmStandard: '220 الفاظ/منٹ (معیاری)',
    wpmFast: '260 الفاظ/منٹ (تیز)',
    hyphenLabel: 'ہائفن والے الفاظ کو ایک لفظ گنیں',
    statWords: 'الفاظ',
    statCharsWith: 'حروف (فاصلے سمیت)',
    statCharsNo: 'حروف (بغیر فاصلہ)',
    statSentences: 'جملے',
    statParagraphs: 'پیراگراف',
    statLines: 'سطریں',
    statReadTime: 'مطالعہ کا وقت',
    statSpeakTime: 'تقریر کا وقت',
    statBytes: 'UTF-8 حجم',
    topWordsTitle: 'زیادہ استعمال ہونے والے الفاظ',
    topWordsEmpty: 'بار بار آنے والے الفاظ دیکھنے کے لیے کم از کم دو الفاظ لکھیں۔',
    copySummary: 'خلاصہ کاپی کریں',
    copiedSummary: 'کاپی ہو گیا',
    downloadReport: '.txt رپورٹ ڈاؤن لوڈ',
    limitsTitle: 'تکنیکی حدود',
    limitsBody: 'جدید موبائل اور ڈیسک ٹاپ براؤزرز میں 5,000,000 حروف تک فوری گنتی کے لیے موزوں۔ بہت بڑی فائلوں کا انحصار آپ کے آلے کی میموری پر ہے۔',
    privacyBoxTitle: 'رازداری کی تصدیق',
    privacyBoxBody: 'آپ کا متن کبھی آپ کے آلے سے باہر نہیں جاتا۔ فائل صرف براؤزر میں پڑھی جاتی ہے اور نیٹ ورک اپلوڈ 0 بائٹس رہتا ہے۔',
    faqTitle: 'استعمال کا طریقہ اور عام سوالات',
    faqs: [
      {
        q: 'کیا ٹول ورس میرا متن کہیں اپلوڈ یا محفوظ کرتا ہے؟',
        a: 'نہیں۔ تمام حساب کتاب براہِ راست آپ کے براؤزر میں ہوتا ہے۔ کچھ بھی انٹرنیٹ پر نہیں بھیجا جاتا اور یہ آف لائن بھی کام کرتا ہے۔',
      },
      {
        q: 'کیا یہ اردو اور عربی الفاظ درست گنتا ہے؟',
        a: 'جی ہاں۔ یہ یونیکوڈ حروف اور اردو اوقاف (۔ اور ؟) کو پہچانتا ہے اور نستعلیق رسم الخط میں صاف دکھائی دیتا ہے۔',
      },
      {
        q: 'کیا اس پر کوئی روزانہ کی حد یا فیس ہے؟',
        a: 'کبھی نہیں۔ ہر آلہ بغیر لاگ ان، واٹر مارک یا حد کے ہمیشہ مفت ہے۔',
      },
    ],
    reportErrorTitle: 'اس آلے میں کوئی مسئلہ رپورٹ کریں',
    reportErrorPrompt: 'گنتی یا ڈسپلے میں کوئی خامی نظر آئی؟ سادہ الفاظ میں بیان کریں:',
    reportErrorPlaceholder: 'مسئلہ لکھیں (مثلاً اردو جملے کا نشان شمار نہیں ہوا)...',
    reportErrorSubmit: 'مقامی رپورٹ درج کریں',
    reportErrorEmpty: 'براہِ کرم بھیجنے سے پہلے مسئلے کی مختصر تفصیل لکھیں۔',
    reportErrorThanks: 'شکریہ۔ آپ کی مقامی رپورٹ حوالہ نمبر کے ساتھ محفوظ ہو گئی:',
    postLaunchAdNote: 'لانچ کے بعد اسپانسر یا اشتہار کی جگہ صرف یہاں نتیجے کے نیچے مخصوص ہے۔',
  },
} as const;

export function buildBenchToolsFromManifest(
  manifest: Slice1PublicManifest | null,
  extraTools: BenchToolItem[] = [],
): BenchToolItem[] {
  const baseCatalog = [...BENCH_TOOLS, ...extraTools];
  if (!manifest) return baseCatalog;

  const publishedBySlug = new Map(
    manifest.publishedTools.map((item) => [item.slug, item] as const),
  );

  return baseCatalog.map((tool) => {
    const publishedMatch = publishedBySlug.get(tool.slug);
    if (!publishedMatch) {
      if (tool.status === 'live') {
        return {
          ...tool,
          status: 'planned',
          processingLabel: {
            en: 'Under editorial review',
            ur: 'ادارتی جائزے میں ہے',
          },
        };
      }
      return tool;
    }

    return {
      ...tool,
      status: 'live',
      categorySlug: publishedMatch.categorySlug ?? tool.categorySlug,
      title: publishedMatch.title,
      summary: publishedMatch.summary,
      seoTitle: publishedMatch.seoTitle,
      seoDescription: publishedMatch.seoDescription,
      category: publishedMatch.category,
      formats: publishedMatch.formats?.length ? publishedMatch.formats : tool.formats,
      keywords: Array.from(new Set([...tool.keywords, ...(publishedMatch.keywords || [])])),
    };
  });
}

const STOP_WORDS = new Set(['to', 'se', 'in', 'into', 'mein', 'ko', 'and', 'or']);

const UNIT_QUERY_CANONICAL: Record<string, string> = {
  mm: 'millimeter',
  millimeter: 'millimeter',
  millimeters: 'millimeter',
  millimetre: 'millimeter',
  cm: 'centimeter',
  centimeter: 'centimeter',
  centimeters: 'centimeter',
  centimetre: 'centimeter',
  m: 'meter',
  meter: 'meter',
  meters: 'meter',
  metre: 'meter',
  mitar: 'meter',
  km: 'kilometer',
  kilometer: 'kilometer',
  kilometers: 'kilometer',
  kilometre: 'kilometer',
  in: 'inch',
  inch: 'inch',
  inches: 'inch',
  ft: 'foot',
  foot: 'foot',
  feet: 'foot',
  fut: 'foot',
  yd: 'yard',
  yard: 'yard',
  yards: 'yard',
  gaz: 'yard',
  mi: 'mile',
  mile: 'mile',
  miles: 'mile',
  meel: 'mile',
  nmi: 'nautical-mile',
  um: 'micrometer',
  micrometer: 'micrometer',
  micrometre: 'micrometer',
  nm: 'nanometer',
  nanometer: 'nanometer',
  nanometre: 'nanometer',
  ly: 'light-year',
  ml: 'milliliter',
  milliliter: 'milliliter',
  milliliters: 'milliliter',
  millilitre: 'milliliter',
  millilitres: 'milliliter',
  l: 'liter',
  liter: 'liter',
  liters: 'liter',
  litre: 'liter',
  litres: 'liter',
  litr: 'liter',
  leeter: 'liter',
  cm3: 'cubic-centimeter',
  cc: 'cubic-centimeter',
  'cubic-centimeter': 'cubic-centimeter',
  'cubic-centimeters': 'cubic-centimeter',
  m3: 'cubic-meter',
  'cubic-meter': 'cubic-meter',
  'cubic-meters': 'cubic-meter',
  in3: 'cubic-inch',
  'cubic-inch': 'cubic-inch',
  'cubic-inches': 'cubic-inch',
  ft3: 'cubic-foot',
  cft: 'cubic-foot',
  'cubic-foot': 'cubic-foot',
  'cubic-feet': 'cubic-foot',
  gal: 'gallon',
  gallon: 'gallon',
  gallons: 'gallon',
  gailan: 'gallon',
  'us-gallon': 'us-gallon',
  'us-gallons': 'us-gallon',
  'uk-gallon': 'uk-gallon',
  'uk-gallons': 'uk-gallon',
  'fl-oz': 'us-fluid-ounce',
  floz: 'us-fluid-ounce',
  'fluid-ounce': 'us-fluid-ounce',
  'us-fluid-ounce': 'us-fluid-ounce',
  cup: 'cup',
  cups: 'cup',
  pyala: 'cup',
  piyala: 'cup',
  pt: 'pint',
  pint: 'pint',
  pints: 'pint',
  qt: 'quart',
  quart: 'quart',
  quarts: 'quart',
  tbsp: 'tablespoon',
  tablespoon: 'tablespoon',
  tablespoons: 'tablespoon',
  chammach: 'tablespoon',
  chamach: 'tablespoon',
  tsp: 'teaspoon',
  teaspoon: 'teaspoon',
  teaspoons: 'teaspoon',
  bps: 'bit-per-second',
  'bit/s': 'bit-per-second',
  'bit-per-second': 'bit-per-second',
  'bits-per-second': 'bit-per-second',
  kbps: 'kbit-per-second',
  'kbit/s': 'kbit-per-second',
  'kbit-per-second': 'kbit-per-second',
  'kilobit-per-second': 'kbit-per-second',
  mbps: 'mbit-per-second',
  'mbit/s': 'mbit-per-second',
  'mbit-per-second': 'mbit-per-second',
  'megabit-per-second': 'mbit-per-second',
  gbps: 'gbit-per-second',
  'gbit/s': 'gbit-per-second',
  'gbit-per-second': 'gbit-per-second',
  'gigabit-per-second': 'gbit-per-second',
  tbps: 'tbit-per-second',
  'tbit/s': 'tbit-per-second',
  'tbit-per-second': 'tbit-per-second',
  'terabit-per-second': 'tbit-per-second',
  pbps: 'pbit-per-second',
  'pbit/s': 'pbit-per-second',
  'pbit-per-second': 'pbit-per-second',
  'petabit-per-second': 'pbit-per-second',
  'b/s': 'byte-per-second',
  'byte-per-second': 'byte-per-second',
  'bytes-per-second': 'byte-per-second',
  'kb/s': 'kb-per-second',
  'kb-per-second': 'kb-per-second',
  'kilobyte-per-second': 'kb-per-second',
  'mb/s': 'mb-per-second',
  'mb-per-second': 'mb-per-second',
  'megabyte-per-second': 'mb-per-second',
  'gb/s': 'gb-per-second',
  'gb-per-second': 'gb-per-second',
  'gigabyte-per-second': 'gb-per-second',
  'tb/s': 'tb-per-second',
  'tb-per-second': 'tb-per-second',
  'terabyte-per-second': 'tb-per-second',
  'pb/s': 'pb-per-second',
  'pb-per-second': 'pb-per-second',
  'petabyte-per-second': 'pb-per-second',
  kibps: 'kibibit-per-second',
  'kibit/s': 'kibibit-per-second',
  'kibibit-per-second': 'kibibit-per-second',
  mibps: 'mebibit-per-second',
  'mibit/s': 'mebibit-per-second',
  'mebibit-per-second': 'mebibit-per-second',
  hex: 'hex',
  hexadecimal: 'hex',
  rgb: 'rgb',
  rgba: 'rgba',
  hsl: 'hsl',
  hsv: 'hsv',
  hsb: 'hsb',
  cmyk: 'cmyk',
  xyz: 'xyz',
  yuv: 'yuv',
  lab: 'lab',
  cielab: 'lab',
  lch: 'lch',
  cielch: 'lch',
  ncs: 'ncs',
  pantone: 'pantone',
  pms: 'pantone',
  ral: 'ral',
  rad: 'radian',
  radian: 'radian',
  radians: 'radian',
  deg: 'degree',
  degree: 'degree',
  degrees: 'degree',
  darja: 'degree',
  grad: 'gradian',
  gradian: 'gradian',
  turn: 'turn',
  turns: 'turn',
  rev: 'revolution',
  revolution: 'revolution',
  cycle: 'cycle',
  mrad: 'milliradian',
  milliradian: 'milliradian',
  urad: 'microradian',
  microradian: 'microradian',
  arcmin: 'arcminute',
  arcminute: 'arcminute',
  arcsec: 'arcsecond',
  arcsecond: 'arcsecond',
  quad: 'quadrant',
  quadrant: 'quadrant',
  sextant: 'sextant',
  octant: 'octant',
  sign: 'sign',
  mil: 'mil',
  pa: 'pascal',
  pascal: 'pascal',
  pascals: 'pascal',
  kpa: 'kilopascal',
  kilopascal: 'kilopascal',
  kilopascals: 'kilopascal',
  mpa: 'megapascal',
  megapascal: 'megapascal',
  megapascals: 'megapascal',
  bar: 'bar',
  bars: 'bar',
  baar: 'bar',
  mbar: 'millibar',
  millibar: 'millibar',
  millibars: 'millibar',
  hpa: 'hpa',
  hectopascal: 'hpa',
  hectopascals: 'hpa',
  atm: 'atmosphere',
  atmosphere: 'atmosphere',
  atmospheres: 'atmosphere',
  psi: 'psi',
  torr: 'torr',
  torrs: 'torr',
  mmhg: 'mmhg',
  inhg: 'inhg',
  'kg/cm2': 'kg-per-sq-cm',
  'kg/cm²': 'kg-per-sq-cm',
  'kgf/cm2': 'kg-per-sq-cm',
  kgcm2: 'kg-per-sq-cm',
  'kg-per-sq-cm': 'kg-per-sq-cm',
  kg: 'kilogram',
  kilo: 'kilogram',
  kilogram: 'kilogram',
  kilograms: 'kilogram',
  g: 'gram',
  gm: 'gram',
  gram: 'gram',
  grams: 'gram',
  garm: 'gram',
  mg: 'milligram',
  milligram: 'milligram',
  milligrams: 'milligram',
  t: 'tonne',
  tonne: 'tonne',
  tonnes: 'tonne',
  'metric-ton': 'tonne',
  'uk-ton': 'uk-ton',
  'uk-tons': 'uk-ton',
  'long-ton': 'uk-ton',
  'us-ton': 'us-ton',
  'us-tons': 'us-ton',
  'short-ton': 'us-ton',
  lb: 'pound',
  lbs: 'pound',
  pound: 'pound',
  pounds: 'pound',
  paund: 'pound',
  oz: 'ounce',
  ounce: 'ounce',
  ounces: 'ounce',
  ozt: 'troy-ounce',
  'oz-t': 'troy-ounce',
  'troy-ounce': 'troy-ounce',
  'troy-ounces': 'troy-ounce',
  st: 'stone',
  stone: 'stone',
  stones: 'stone',
  ct: 'carat',
  carat: 'carat',
  carats: 'carat',
  qirat: 'carat',
  amu: 'atomic-mass-unit',
  u: 'atomic-mass-unit',
  da: 'atomic-mass-unit',
  dalton: 'atomic-mass-unit',
  'atomic-mass-unit': 'atomic-mass-unit',
  j: 'joule',
  joule: 'joule',
  joules: 'joule',
  jool: 'joule',
  kj: 'kilojoule',
  kilojoule: 'kilojoule',
  kilojoules: 'kilojoule',
  cal: 'calorie',
  calorie: 'calorie',
  calories: 'calorie',
  kcal: 'kilocalorie',
  kilocalorie: 'kilocalorie',
  kilocalories: 'kilocalorie',
  btu: 'btu',
  'ft-lb': 'foot-pound',
  ftlb: 'foot-pound',
  'foot-pound': 'foot-pound',
  'foot-pounds': 'foot-pound',
  erg: 'erg',
  ergs: 'erg',
  ev: 'electronvolt',
  electronvolt: 'electronvolt',
  electronvolts: 'electronvolt',
  'electron-volt': 'electronvolt',
  wh: 'watt-hour',
  'watt-hour': 'watt-hour',
  'watt-hours': 'watt-hour',
  kwh: 'kilowatt-hour',
  'kilowatt-hour': 'kilowatt-hour',
  'kilowatt-hours': 'kilowatt-hour',
  thm: 'therm',
  therm: 'therm',
  therms: 'therm',
  tnt: 'ton-tnt',
  'ton-tnt': 'ton-tnt',
  'tons-of-tnt': 'ton-tnt',
  bit: 'bit',
  bits: 'bit',
  b: 'byte',
  byte: 'byte',
  bytes: 'byte',
  bait: 'byte',
  kb: 'kilobyte',
  kilobyte: 'kilobyte',
  kilobytes: 'kilobyte',
  mb: 'megabyte',
  megabyte: 'megabyte',
  megabytes: 'megabyte',
  gb: 'gigabyte',
  gigabyte: 'gigabyte',
  gigabytes: 'gigabyte',
  tb: 'terabyte',
  terabyte: 'terabyte',
  terabytes: 'terabyte',
  pb: 'petabyte',
  petabyte: 'petabyte',
  petabytes: 'petabyte',
  eb: 'exabyte',
  exabyte: 'exabyte',
  exabytes: 'exabyte',
  kib: 'kibibyte',
  kibibyte: 'kibibyte',
  kibibytes: 'kibibyte',
  mib: 'mebibyte',
  mebibyte: 'mebibyte',
  mebibytes: 'mebibyte',
  gib: 'gibibyte',
  gibibyte: 'gibibyte',
  gibibytes: 'gibibyte',
  tib: 'tebibyte',
  tebibyte: 'tebibyte',
  tebibytes: 'tebibyte',
  'm/s': 'meters-per-second',
  mps: 'meters-per-second',
  'meters-per-second': 'meters-per-second',
  'meter-per-second': 'meters-per-second',
  'km/h': 'kilometers-per-hour',
  kmh: 'kilometers-per-hour',
  kph: 'kilometers-per-hour',
  kmph: 'kilometers-per-hour',
  'kilometers-per-hour': 'kilometers-per-hour',
  'kilometer-per-hour': 'kilometers-per-hour',
  mph: 'miles-per-hour',
  'mi/h': 'miles-per-hour',
  'miles-per-hour': 'miles-per-hour',
  'mile-per-hour': 'miles-per-hour',
  'ft/s': 'feet-per-second',
  fps: 'feet-per-second',
  'feet-per-second': 'feet-per-second',
  'foot-per-second': 'feet-per-second',
  kt: 'knots',
  kn: 'knots',
  knot: 'knots',
  knots: 'knots',
  mach: 'mach',
  c: 'speed-of-light',
  'speed-of-light': 'speed-of-light',
  'light-speed': 'speed-of-light',
  'min/km': 'minutes-per-kilometer',
  'minutes-per-kilometer': 'minutes-per-kilometer',
  'minute-per-kilometer': 'minutes-per-kilometer',
  'min/mile': 'minutes-per-mile',
  'min/mi': 'minutes-per-mile',
  'minutes-per-mile': 'minutes-per-mile',
  'minute-per-mile': 'minutes-per-mile',
  'cm/s': 'centimeters-per-second',
  cps: 'centimeters-per-second',
  'centimeters-per-second': 'centimeters-per-second',
  'centimeter-per-second': 'centimeters-per-second',
  w: 'watt',
  watt: 'watt',
  watts: 'watt',
  kw: 'kilowatt',
  kilowatt: 'kilowatt',
  kilowatts: 'kilowatt',
  mw: 'megawatt',
  megawatt: 'megawatt',
  megawatts: 'megawatt',
  hp: 'horsepower',
  bhp: 'horsepower',
  horsepower: 'horsepower',
  ps: 'metric-horsepower',
  'metric-hp': 'metric-horsepower',
  'metric-horsepower': 'metric-horsepower',
  'btu/h': 'btu-per-hour',
  'btu/hr': 'btu-per-hour',
  btuh: 'btu-per-hour',
  'btu-per-hour': 'btu-per-hour',
  'cal/s': 'calorie-per-second',
  'calorie-per-second': 'calorie-per-second',
  'calories-per-second': 'calorie-per-second',
  'erg/s': 'erg-per-second',
  'erg-per-second': 'erg-per-second',
  'ergs-per-second': 'erg-per-second',
  'ft-lb/s': 'foot-pound-per-second',
  'ft·lb/s': 'foot-pound-per-second',
  'foot-pound-per-second': 'foot-pound-per-second',
  'foot-pounds-per-second': 'foot-pound-per-second',
  tr: 'ton-of-refrigeration',
  'ton-of-refrigeration': 'ton-of-refrigeration',
  'tons-of-refrigeration': 'ton-of-refrigeration',
  sqm: 'square-meter',
  m2: 'square-meter',
  'm²': 'square-meter',
  'sq-m': 'square-meter',
  'square-meter': 'square-meter',
  'square-meters': 'square-meter',
  'square-metre': 'square-meter',
  'square-metres': 'square-meter',
  sqkm: 'square-kilometer',
  km2: 'square-kilometer',
  'km²': 'square-kilometer',
  'sq-km': 'square-kilometer',
  'square-kilometer': 'square-kilometer',
  'square-kilometers': 'square-kilometer',
  'square-kilometre': 'square-kilometer',
  sqcm: 'square-centimeter',
  cm2: 'square-centimeter',
  'cm²': 'square-centimeter',
  'sq-cm': 'square-centimeter',
  'square-centimeter': 'square-centimeter',
  'square-centimeters': 'square-centimeter',
  sqmm: 'square-millimeter',
  mm2: 'square-millimeter',
  'mm²': 'square-millimeter',
  'sq-mm': 'square-millimeter',
  'square-millimeter': 'square-millimeter',
  'square-millimeters': 'square-millimeter',
  sqmi: 'square-mile',
  mi2: 'square-mile',
  'mi²': 'square-mile',
  'sq-mi': 'square-mile',
  'sq-mile': 'square-mile',
  'square-mile': 'square-mile',
  'square-miles': 'square-mile',
  sqyd: 'square-yard',
  yd2: 'square-yard',
  'yd²': 'square-yard',
  'sq-yd': 'square-yard',
  'sq-yard': 'square-yard',
  'square-yard': 'square-yard',
  'square-yards': 'square-yard',
  sqft: 'square-foot',
  ft2: 'square-foot',
  'ft²': 'square-foot',
  'sq-ft': 'square-foot',
  'sq-foot': 'square-foot',
  'sq-feet': 'square-foot',
  'square-foot': 'square-foot',
  'square-feet': 'square-foot',
  sqin: 'square-inch',
  in2: 'square-inch',
  'in²': 'square-inch',
  'sq-in': 'square-inch',
  'sq-inch': 'square-inch',
  'square-inch': 'square-inch',
  'square-inches': 'square-inch',
  ac: 'acre',
  acre: 'acre',
  acres: 'acre',
  ekar: 'acre',
  ha: 'hectare',
  hectare: 'hectare',
  hectares: 'hectare',
  hektar: 'hectare',
};

function canonicalizeUnitPhrase(phrase: string): string {
  const joined = phrase.trim().toLowerCase().replace(/\s+/g, '-');
  return UNIT_QUERY_CANONICAL[joined] ?? joined;
}

function unitSlugMatchesCanon(slugPart: string, canon: string): boolean {
  if (!canon) return false;
  if (slugPart === canon) return true;
  if (canon === 'gallon' && (slugPart === 'us-gallon' || slugPart === 'uk-gallon')) return true;
  return false;
}

export function searchTools(query: string, catalog: BenchToolItem[] = BENCH_TOOLS): BenchToolItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return catalog;
  const rawTokens = q.split(/\s+/).filter(Boolean);
  const meaningfulTokens = rawTokens.filter((tok) => !STOP_WORDS.has(tok));
  const tokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;

  // Detect explicit conversion separator ("meter to feet", "us gallon to liter", "mbps to kbps")
  const sepIdx = rawTokens.findIndex((tok) => STOP_WORDS.has(tok));
  const queryWholeCanon = canonicalizeUnitPhrase(q);
  const queryFromCanon =
    sepIdx > 0 && sepIdx < rawTokens.length - 1
      ? canonicalizeUnitPhrase(rawTokens.slice(0, sepIdx).join(' '))
      : tokens.length >= 2
        ? canonicalizeUnitPhrase(tokens[0])
        : '';
  const queryToCanon =
    sepIdx > 0 && sepIdx < rawTokens.length - 1
      ? canonicalizeUnitPhrase(rawTokens.slice(sepIdx + 1).join(' '))
      : tokens.length >= 2
        ? canonicalizeUnitPhrase(tokens[tokens.length - 1])
        : '';

  const scored: Array<{ tool: BenchToolItem; score: number }> = [];

  for (const tool of catalog) {
    const enTitle = tool.title.en.toLowerCase();
    const urTitle = tool.title.ur.toLowerCase();
    const kwJoined = tool.keywords.join(' ').toLowerCase();
    const haystack = [
      tool.slug,
      enTitle,
      urTitle,
      tool.summary.en,
      tool.summary.ur,
      tool.category.en,
      tool.category.ur,
      ...(tool.formats ?? []),
      kwJoined,
    ]
      .join(' ')
      .toLowerCase();

    if (!tokens.every((tok) => haystack.includes(tok))) {
      continue;
    }

    let score = 0;
    if (enTitle.includes(q) || tool.slug.includes(q.replace(/\s+/g, '-'))) {
      score += 120;
    }
    if (kwJoined.includes(q)) {
      score += 80;
    }
    if (tool.slug.includes('-to-')) {
      const [fromPart, toPart] = tool.slug.replace(/-converter$/, '').split('-to-');
      if (sepIdx === -1 && unitSlugMatchesCanon(fromPart, queryWholeCanon)) {
        score += 90;
      }
      if (tokens.length >= 2) {
        const fromExact = unitSlugMatchesCanon(fromPart, queryFromCanon);
        const toExact = unitSlugMatchesCanon(toPart, queryToCanon);
        const fromPartial = Boolean(queryFromCanon) && fromPart.includes(queryFromCanon);
        const toPartial = Boolean(queryToCanon) && toPart.includes(queryToCanon);

        if (fromExact && toExact) {
          score += 350;
          if (fromPart === 'us-gallon' || toPart === 'us-gallon') {
            score += 10;
          }
        } else if (fromExact || toExact) {
          score += 110;
        } else if (fromPartial && toPartial) {
          score += 50;
        }
      }
    }
    if (tokens.every((tok) => enTitle.includes(tok) || urTitle.includes(tok))) {
      score += 40;
    }
    if (!tool.isEngineTool) {
      score += 5;
    }
    scored.push({ tool, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.tool);
}
