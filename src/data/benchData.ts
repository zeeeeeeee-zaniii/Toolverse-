export type Lang = 'en' | 'ur' | 'hi' | 'ar';
export type LocalizedText = Record<'en' | 'ur', string> & Partial<Record<Lang, string>>;

export function isRtlLang(lang: Lang): boolean {
  return lang === 'ur' || lang === 'ar';
}

export function loc(text: LocalizedText | undefined, lang: Lang): string {
  if (!text) return '';
  return text[lang] ?? text.en;
}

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
  | 'area'
  | 'torque'
  | 'unit-conversion-torque'
  | 'luminance'
  | 'time-zone'
  | 'currency'
  | 'unit-conversion-paper-size'
  | 'electric-current'
  | 'data-format'
  | 'unit-conversion-frequency'
  | 'unit-conversion-temperature'
  | 'unit-conversion-force'
  | 'unit-conversion-density'
  | 'unit-conversion-flow-rate';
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
  name: LocalizedText;
  description: LocalizedText;
  swatches: string[];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'slate-blue',
    name: { en: 'Slate Blue', ur: 'سلیٹ بلیو', hi: 'स्लेट ब्लू', ar: 'أزرق أردوازي' },
    description: {
      en: 'Cool mist, steel blue & midnight navy',
      ur: 'ہلکی برفانی سطح، اسٹیل بلیو اور گہرا نیوی',
      hi: 'हल्का कोहरा, स्टील ब्लू और गहरा नेवी',
      ar: 'ضباب بارد وأزرق فولاذي وكحلي داكن',
    },
    swatches: ['#101722', '#26364C', '#4D6680', '#829AB0', '#B8C6D2', '#F0F2F3'],
  },
  {
    id: 'forest-emerald',
    name: { en: 'Forest Emerald', ur: 'فاریسٹ ایمرلڈ', hi: 'फ़ॉरेस्ट एमराल्ड', ar: 'زمرد الغابة' },
    description: {
      en: 'Warm cream, botanical sage & deep pine',
      ur: 'نرم کریم، قدرتی سبز اور گہرا زمرد',
      hi: 'गर्म क्रीम, वनस्पति सेज और गहरा पाइन',
      ar: 'كريم دافئ وأخضر نباتي وصنوبر عميق',
    },
    swatches: ['#071B18', '#123C35', '#286451', '#638B72', '#B8C8A7', '#F4EAD8'],
  },
];

export interface CategoryFilterMeta {
  id: ToolFilterGroup;
  label: LocalizedText;
  shortDesc: LocalizedText;
}

export const TOOL_FILTER_CATEGORIES: CategoryFilterMeta[] = [
  {
    id: 'text',
    label: { en: 'Text & Writing', ur: 'تحریر اور متن', hi: 'टेक्स्ट और लेखन', ar: 'النصوص والكتابة' },
    shortDesc: {
      en: 'Count words, switch letter case, clean whitespace, and compare drafts',
      ur: 'الفاظ گنیں، حروف بدلیں، اضافی فاصلے صاف کریں اور موازنہ کریں',
      hi: 'शब्द गिनें, अक्षर केस बदलें, अतिरिक्त स्पेस हटाएँ और तुलना करें',
      ar: 'احسب الكلمات، بدّل حالة الأحرف، نظّف المسافات وقارن المسودات',
    },
  },
  {
    id: 'image',
    label: { en: 'Image', ur: 'تصاویر', hi: 'इमेज', ar: 'الصور' },
    shortDesc: {
      en: 'Compress, resize, and convert photos directly inside your browser',
      ur: 'تصاویر کا حجم کم کریں، سائز بدلیں اور فارمیٹ تبدیل کریں',
      hi: 'सीधे अपने ब्राउज़र में फ़ोटो कंप्रेस, रीसाइज़ और कन्वर्ट करें',
      ar: 'اضغط الصور وغيّر أبعادها وصيغها مباشرة داخل متصفحك',
    },
  },
  {
    id: 'pdf',
    label: { en: 'PDF', ur: 'پی ڈی ایف', hi: 'PDF', ar: 'PDF' },
    shortDesc: {
      en: 'Merge, split, extract pages, and build PDFs locally without uploads',
      ur: 'پی ڈی ایف جوڑیں، صفحات الگ کریں اور تصاویر سے دستاویز بنائیں',
      hi: 'बिना अपलोड किए स्थानीय रूप से PDF मर्ज, स्प्लिट और तैयार करें',
      ar: 'ادمج ملفات PDF وقسّمها واستخرج الصفحات محلياً بدون رفع',
    },
  },
  {
    id: 'developer',
    label: { en: 'Developer', ur: 'ڈویلپر', hi: 'डेवलपर', ar: 'المطورون' },
    shortDesc: {
      en: 'Format JSON, encode Base64, and generate UUID v4 keys offline',
      ur: 'جے سون درست کریں، بیس 64 انکوڈ کریں اور UUID بنائیں',
      hi: 'JSON फ़ॉर्मेट करें, Base64 एन्कोड करें और ऑफ़लाइन UUID v4 बनाएँ',
      ar: 'نسّق JSON ورمّز Base64 وأنشئ معرفات UUID v4 بدون إنترنت',
    },
  },
  {
    id: 'everyday',
    label: { en: 'Everyday', ur: 'روزمرہ', hi: 'रोज़मर्रा', ar: 'يومية' },
    shortDesc: {
      en: 'Standard & percentage calculator, date math, and unit conversions',
      ur: 'کیلکولیٹر، تاریخوں کا فرق اور پیمائش کی اکائیاں تبدیل کریں',
      hi: 'सामान्य व प्रतिशत कैलकुलेटर, तारीख़ गणना और यूनिट कन्वर्टर',
      ar: 'آلة حاسبة ونسبة مئوية وحساب التواريخ وتحويل الوحدات',
    },
  },
  {
    id: 'length',
    label: { en: 'Length', ur: 'لمبائی', hi: 'लंबाई', ar: 'الطول' },
    shortDesc: {
      en: 'All 132 exact metric, imperial, nautical, and astronomical length converters',
      ur: 'لمبائی کی تمام 132 میٹرک، امپیریل اور سائنسی اکائیوں کی تبدیلیاں',
      hi: 'सभी 132 सटीक मीट्रिक, इम्पीरियल, समुद्री और खगोलीय लंबाई कन्वर्टर',
      ar: 'جميع محولات الطول الـ 132 المترية والإمبراطورية والبحرية والفلكية',
    },
  },
  {
    id: 'volume',
    label: { en: 'Volume', ur: 'حجم', hi: 'आयतन', ar: 'الحجم' },
    shortDesc: {
      en: 'All 182 exact metric, US customary, and UK imperial volume converters',
      ur: 'حجم کی تمام 182 میٹرک، امریکی اور برطانوی اکائیوں کی تبدیلیاں',
      hi: 'सभी 182 सटीक मीट्रिक, यूएस और यूके आयतन कन्वर्टर',
      ar: 'جميع محولات الحجم الـ 182 المترية والأمريكية والبريطانية',
    },
  },
  {
    id: 'data-transfer',
    label: { en: 'Data Transfer Rate', ur: 'ڈیٹا ٹرانسفر ریٹ', hi: 'डेटा ट्रांसफ़र दर', ar: 'معدل نقل البيانات' },
    shortDesc: {
      en: 'All 182 exact bit, byte, SI decimal, and IEC binary transfer rate converters',
      ur: 'ڈیٹا رفتار کی تمام 182 بٹ، بائٹ، ایس آئی اور بائنری تبدیلیاں',
      hi: 'सभी 182 सटीक बिट, बाइट, SI दशमलव और IEC बाइनरी ट्रांसफ़र दर कन्वर्टर',
      ar: 'جميع محولات سرعة نقل البيانات الـ 182 بالبت والبايت والوحدات الثنائية',
    },
  },
  {
    id: 'colour',
    label: { en: 'Colour', ur: 'رنگ', hi: 'रंग', ar: 'الألوان' },
    shortDesc: {
      en: 'All 182 colour converters across HEX, RGB, RGBA, HSL, HSV, HSB, CMYK, XYZ, YUV, LAB, LCH & swatches',
      ur: 'رنگوں کے تمام 182 کنورٹرز بشمول HEX، RGB، HSL، CMYK، LAB اور سواچ میچز',
      hi: 'HEX, RGB, RGBA, HSL, CMYK, LAB व स्वैच सहित सभी 182 रंग कन्वर्टर',
      ar: 'جميع محولات الألوان الـ 182 عبر HEX و RGB و HSL و CMYK و LAB والعينات',
    },
  },
  {
    id: 'angle',
    label: { en: 'Angle', ur: 'زاویہ', hi: 'कोण', ar: 'الزاوية' },
    shortDesc: {
      en: 'All 154 exact radian, degree, gradian, arcminute, arcsecond, and mil angle converters',
      ur: 'زاویے کی تمام 154 درست ریڈین، ڈگری، منٹ اور سیکنڈ تبدیلیاں',
      hi: 'सभी 154 सटीक रेडियन, डिग्री, ग्रेडियन व आर्कमिनट कोण कन्वर्टर',
      ar: 'جميع محولات الزوايا الـ 154 للراديان والدرجة والغراديان والدقيقة القوسية',
    },
  },
  {
    id: 'time',
    label: { en: 'Time', ur: 'وقت', hi: 'समय', ar: 'الوقت' },
    shortDesc: {
      en: 'All 132 exact nanosecond, microsecond, second, minute, hour, day, week, month, year, decade, and century converters',
      ur: 'وقت کی تمام 132 نینو سیکنڈ، سیکنڈ، منٹ، گھنٹے، دن، مہینے اور سال تبدیلیاں',
      hi: 'नैनोसेकंड से शताब्दी तक सभी 132 सटीक समय कन्वर्टर',
      ar: 'جميع محولات الوقت الـ 132 من النانو ثانية إلى القرن بدقة',
    },
  },
  {
    id: 'pressure',
    label: { en: 'Pressure', ur: 'دباؤ', hi: 'दबाव', ar: 'الضغط' },
    shortDesc: {
      en: 'All 132 exact Pascal, Kilopascal, Megapascal, Bar, Millibar, hPa, Atmosphere, PSI, Torr, mmHg, inHg, and kg/cm² converters',
      ur: 'دباؤ کی تمام 132 پاسکل، بار، ایٹموسفیئر، PSI، Torr، mmHg اور inHg تبدیلیاں',
      hi: 'पास्कल, बार, PSI, Torr, mmHg और atm के सभी 132 सटीक दबाव कन्वर्टर',
      ar: 'جميع محولات الضغط الـ 132 بالباسكال والبار و PSI والضغط الجوي',
    },
  },
  {
    id: 'mass-weight',
    label: { en: 'Mass & Weight', ur: 'کمیت اور وزن', hi: 'द्रव्यमान और भार', ar: 'الكتلة والوزن' },
    shortDesc: {
      en: 'All 132 exact kilogram, gram, milligram, tonne, UK ton, US ton, pound, ounce, troy ounce, stone, carat, and AMU converters',
      ur: 'وزن اور کمیت کی تمام 132 کلوگرام، گرام، ٹن، پاؤنڈ، اونس، اسٹون اور قیراط تبدیلیاں',
      hi: 'किलोग्राम, ग्राम, पाउंड, औंस, टन और कैरेट के सभी 132 भार कन्वर्टर',
      ar: 'جميع محولات الكتلة والوزن الـ 132 بالكيلوغرام والغرام والرطل والأونصة',
    },
  },
  {
    id: 'energy',
    label: { en: 'Energy', ur: 'توانائی', hi: 'ऊर्जा', ar: 'الطاقة' },
    shortDesc: {
      en: 'All 132 exact Joule, Kilojoule, Calorie, Kilocalorie, BTU, Foot Pound, Erg, eV, Watt Hour, kWh, Therm, and Ton TNT converters',
      ur: 'توانائی کی تمام 132 جول، کیلوری، BTU، واٹ گھنٹہ، kWh، تھرم اور الیکٹران وولٹ تبدیلیاں',
      hi: 'जूल, कैलोरी, BTU, kWh और इलेक्ट्रॉन-वोल्ट के सभी 132 ऊर्जा कन्वर्टर',
      ar: 'جميع محولات الطاقة الـ 132 بالجول والسعرة و BTU والكيلوواط ساعة',
    },
  },
  {
    id: 'data-storage',
    label: { en: 'Data Storage', ur: 'ڈیٹا اسٹوریج', hi: 'डेटा संग्रहण', ar: 'تخزين البيانات' },
    shortDesc: {
      en: 'All 132 exact Decimal SI (KB–EB, powers of 1000) and Binary IEC (KiB–TiB, powers of 1024) data storage converters',
      ur: 'ڈیٹا اسٹوریج کی تمام 132 اعشاری (KB–EB) اور بائنری (KiB–TiB) تبدیلیاں',
      hi: 'दशमलव SI (KB–EB) और बाइनरी IEC (KiB–TiB) के सभी 132 स्टोरेज कन्वर्टर',
      ar: 'جميع محولات سعة التخزين الـ 132 العشرية (KB–EB) والثنائية (KiB–TiB)',
    },
  },
  {
    id: 'speed',
    label: { en: 'Speed', ur: 'رفتار اور پیس', hi: 'गति और रफ़्तार', ar: 'السرعة والوتيرة' },
    shortDesc: {
      en: 'All 90 exact speed & reciprocal running pace converters across m/s, km/h, mph, ft/s, knots, Mach, speed of light, min/km, min/mile & cm/s',
      ur: 'رفتار اور پیس کی تمام 90 درست تبدیلیاں بشمول km/h، mph، m/s، ناٹس، ماک، روشنی کی رفتار اور منٹ فی کلومیٹر',
      hi: 'm/s, km/h, mph, नॉट्स, मैक व रनिंग पेस के सभी 90 गति कन्वर्टर',
      ar: 'جميع محولات السرعة والوتيرة الـ 90 عبر م/ث وكم/س وميل/س والعقدة والماخ',
    },
  },
  {
    id: 'power',
    label: { en: 'Power', ur: 'پاور (طاقت)', hi: 'शक्ति (Power)', ar: 'القدرة' },
    shortDesc: {
      en: 'All 90 exact Watt, Kilowatt, Megawatt, Horsepower, Metric Horsepower (PS), BTU/h, cal/s, erg/s, ft·lb/s, and Ton of Refrigeration converters',
      ur: 'پاور کی تمام 90 واٹ، کلو واٹ، میگا واٹ، ہارس پاور، میٹرک ہارس پاور، BTU/h اور ٹن آف ریفریجریشن تبدیلیاں',
      hi: 'वाट, किलोवाट, हॉर्सपावर, PS और BTU/h के सभी 90 सटीक शक्ति कन्वर्टर',
      ar: 'جميع محولات القدرة الـ 90 بالواط والكيلوواط والحصان و BTU/ساعة',
    },
  },
  {
    id: 'area',
    label: { en: 'Area', ur: 'رقبہ', hi: 'क्षेत्रफल', ar: 'المساحة' },
    shortDesc: {
      en: 'All 90 exact Square Meter, Square Kilometer, Square Centimeter, Square Millimeter, Square Mile, Square Yard, Square Foot, Square Inch, Acre, and Hectare converters',
      ur: 'رقبے کی تمام 90 مربع میٹر، مربع کلومیٹر، مربع فٹ، مربع گز، مربع میل، ایکڑ اور ہیکٹر تبدیلیاں',
      hi: 'वर्ग मीटर, वर्ग फुट, एकड़ और हेक्टेयर के सभी 90 सटीक क्षेत्रफल कन्वर्टर',
      ar: 'جميع محولات المساحة الـ 90 بالمتر المربع والقدم المربع والفدان والهكتار',
    },
  },
  {
    id: 'torque',
    label: { en: 'Torque', ur: 'ٹর্ক (گھماؤ)', hi: 'टॉर्क', ar: 'عزم الدوران' },
    shortDesc: {
      en: 'All 90 exact Newton Meter, Kilonewton Meter, Millinewton Meter, Dyne Centimeter, Kilogram Meter, Gram Centimeter, Kilogram Centimeter, Foot Pound, Inch Pound, and Ounce Inch asymmetric converters',
      ur: 'ٹর্ক کی تمام 90 درست نیوٹن میٹر، کلو نیوٹن میٹر، کلوگرام میٹر، فٹ پاؤنڈ اور انچ پاؤنڈ تبدیلیاں',
      hi: 'न्यूटन मीटर, किलोग्राम मीटर व फुट पाउंड के सभी 90 सटीक टॉर्क कन्वर्टर',
      ar: 'جميع محولات عزم الدوران الـ 90 بنيوتن متر ورطل قدم وبوصة أونصة',
    },
  },
  {
    id: 'unit-conversion-torque',
    label: { en: 'Unit Conversion — Torque', ur: 'یونٹ تبدیلی — ٹرک', hi: 'यूनिट रूपांतरण — टॉर्क', ar: 'تحويل الوحدات — عزم الدوران' },
    shortDesc: {
      en: 'All 56 exact full-matrix torque converters across Newton Meter, Kilonewton Meter, Kilogram Force Meter, Foot Pound, Pound Foot, Pound Inch, Ounce Inch & Dyne Centimeter',
      ur: 'نیوٹن میٹر، کلو نیوٹن میٹر، کلوگرام فورس میٹر، فٹ پاؤنڈ، پاؤنڈ انچ، اونس انچ اور ڈائن سینٹی میٹر کی تمام 56 مکمل تبدیلیاں',
      hi: 'न्यूटन मीटर, फुट पाउंड व पाउंड इंच के सभी 56 पूर्ण-मैट्रिक्स टॉर्क कन्वर्टर',
      ar: 'جميع محولات عزم الدوران الكاملة الـ 56 من نيوتن متر إلى رطل بوصة',
    },
  },
  {
    id: 'luminance',
    label: { en: 'Luminance Conversion', ur: 'چمک (Luminance)', hi: 'प्रदीप्ति रूपांतरण', ar: 'تحويل النصوع (السطوع)' },
    shortDesc: {
      en: 'All 78 exact luminance converters across Candela/m², Nit, Candela/cm², Candela/ft², Stilb, Lambert, Foot-lambert, Apostilb, Millilambert & Microlambert',
      ur: 'کینڈیلا فی مربع میٹر، نٹ، اسٹلب، لیمبرٹ، فٹ لیمبرٹ، اپوسٹلب، ملی لیمبرٹ اور مائیکرو لیمبرٹ کی 78 درست تبدیلیاں',
      hi: 'कैंडेला/वर्ग मीटर, निट, स्टिल्ब और लैम्बर्ट के सभी 78 प्रदीप्ति कन्वर्टर',
      ar: 'جميع محولات السطوع الـ 78 عبر كانديلا/م² ونت ولامبرت وستيلب',
    },
  },
  {
    id: 'time-zone',
    label: { en: 'Time Zone Conversion', ur: 'ٹائم زون (وقت) کنورٹرز', hi: 'समय क्षेत्र रूपांतरण', ar: 'تحويل المناطق الزمنية' },
    shortDesc: {
      en: 'All 76 DST-aware city time converters connecting 16 global cities with New York, London, Dubai, and Karachi hubs',
      ur: 'نیو یارک، لندن، دبئی اور کراچی ہبز کے ساتھ 16 عالمی شہروں کے 76 درست DST ٹائم زون کنورٹرز',
      hi: 'न्यूयॉर्क, लंदन, दुबई व कराची सहित 16 शहरों के सभी 76 समय क्षेत्र कन्वर्टर',
      ar: 'جميع محولات الوقت بين المدن الـ 76 مراعية للتوقيت الصيفي لـ 16 مدينة',
    },
  },
  {
    id: 'currency',
    label: { en: 'Currency Conversion', ur: 'کرنسی (زرمبادلہ) کنورٹرز', hi: 'मुद्रा रूपांतरण', ar: 'تحويل العملات' },
    shortDesc: {
      en: 'All 74 live-rate USD & PKR hub currency converters across 20 global currencies with daily browser caching and manual override',
      ur: '20 عالمی کرنسیوں کے لیے روزانہ اپڈیٹ ہونے والے لائیو ریٹ اور دستی ریٹ کے ساتھ 74 USD اور PKR کرنسی کنورٹرز',
      hi: '20 वैश्विक मुद्राओं के लिए दैनिक कैश और मैनुअल दर सहित 74 मुद्रा कन्वर्टर',
      ar: 'جميع محولات العملات الـ 74 لـ 20 عملة عالمية مع أسعار يومية وإدخال يدوي',
    },
  },
  {
    id: 'unit-conversion-paper-size',
    label: { en: 'Unit Conversion — Paper Size', ur: 'یونٹ تبدیلی — کاغذ کا سائز', hi: 'यूनिट रूपांतरण — कागज़ का आकार', ar: 'تحويل الوحدات — مقاسات الورق' },
    shortDesc: {
      en: 'All 72 full-matrix paper size area converters across A0, A1, A2, A3, A4, A5, Letter, Legal & Tabloid with mm and inch dimensions',
      ur: 'A0 سے A5، لیٹر، لیگل اور ٹیبلائڈ کاغذی سائز کے رقبے اور پیمائش کی تمام 72 مکمل تبدیلیاں',
      hi: 'A0–A5, Letter, Legal व Tabloid के मिमी/इंच आयामों सहित सभी 72 पेपर साइज कन्वर्टर',
      ar: 'جميع محولات مقاسات الورق الـ 72 عبر A0–A5 و Letter و Legal و Tabloid',
    },
  },
  {
    id: 'electric-current',
    label: { en: 'Electric Current Conversion', ur: 'برقی رو (Electric Current)', hi: 'विद्युत धारा रूपांतरण', ar: 'تحويل التيار الكهربائي' },
    shortDesc: {
      en: 'All 70 asymmetric electric current converters across Ampere, Milliampere, Microampere, Nanoampere, Kiloampere, Abampere, Biot, Statampere, Franklin/s & Gilbert',
      ur: 'ایمپیئر، ملی ایمپیئر، مائیکرو ایمپیئر، نینو ایمپیئر، کلو ایمپیئر، بایوٹ، اسٹیٹ ایمپیئر اور گلبرٹ کی 70 تبدیلیاں',
      hi: 'एम्पीयर, मिलीएम्पीयर, माइक्रोएम्पीयर व बायोट के सभी 70 विद्युत धारा कन्वर्टर',
      ar: 'جميع محولات التيار الكهربائي الـ 70 بالأمبير والملي أمبير والميكرو أمبير',
    },
  },
  {
    id: 'data-format',
    label: { en: 'Data Format Conversion', ur: 'ڈیٹا فارمیٹ تبدیلی', hi: 'डेटा फ़ॉर्मेट रूपांतरण', ar: 'تحويل صيغ البيانات' },
    shortDesc: {
      en: 'All 90 full-matrix data format converters across JSON, CSV, TSV, XML, YAML, TOML, SQL, HTML, Markdown & TXT with local file upload and download',
      ur: 'JSON، CSV، TSV، XML، YAML، TOML، SQL، HTML، Markdown اور TXT کے درمیان تمام 90 مکمل کنورٹرز مقامی فائل اپلوڈ اور ڈاؤن لوڈ کے ساتھ',
      hi: 'JSON, CSV, TSV, XML, YAML, TOML, SQL, HTML व Markdown के सभी 90 फ़ॉर्मेट कन्वर्टर',
      ar: 'جميع محولات صيغ البيانات الـ 90 عبر JSON و CSV و XML و YAML و SQL و Markdown',
    },
  },
  {
    id: 'unit-conversion-frequency',
    label: { en: 'Unit Conversion — Frequency', ur: 'یونٹ تبدیلی — تعدد (Frequency)', hi: 'यूनिट रूपांतरण — आवृत्ति', ar: 'تحويل الوحدات — التردد' },
    shortDesc: {
      en: 'All 56 exact frequency & angular-frequency converters across Hertz, Kilohertz, Megahertz, Gigahertz, Terahertz, RPM, Radians per Second & Degrees per Second',
      ur: 'ہرٹز، کلو ہرٹز، میگا ہرٹز، گیگا ہرٹز، ٹیرا ہرٹز، RPM، ریڈین فی سیکنڈ اور ڈگری فی سیکنڈ کی تمام 56 مکمل تبدیلیاں',
      hi: 'हर्ट्ज़, किलोहर्ट्ज़, मेगाहर्ट्ज़, गीगाहर्ट्ज़ और RPM के सभी 56 आवृत्ति कन्वर्टर',
      ar: 'جميع محولات التردد الـ 56 بالهرتز والكيلوهرتز والميغاهرتز و RPM',
    },
  },
  {
    id: 'unit-conversion-temperature',
    label: { en: 'Unit Conversion — Temperature', ur: 'یونٹ تبدیلی — درجہ حرارت (Temperature)', hi: 'यूनिट रूपांतरण — तापमान', ar: 'تحويل الوحدات — درجة الحرارة' },
    shortDesc: {
      en: 'All 56 formula-mode temperature converters across Celsius, Fahrenheit, Kelvin, Rankine, Reaumur, Delisle, Newton & Romer',
      ur: 'سیلسیئس، فارن ہائیٹ، کیلون، رینکائن، ریومور، ڈیلائل، نیوٹن اور رومر کے تمام 56 فارمولا کنورٹرز',
      hi: 'सेल्सियस, फ़ारेनहाइट, केल्विन और रैंकिन के सभी 56 तापमान कन्वर्टर',
      ar: 'جميع محولات درجة الحرارة الـ 56 بين المئوية والفهرنهايت والكلفن ورانكين',
    },
  },
  {
    id: 'unit-conversion-force',
    label: { en: 'Unit Conversion — Force', ur: 'یونٹ تبدیلی — قوت (Force)', hi: 'यूनिट रूपांतरण — बल (Force)', ar: 'تحويل الوحدات — القوة' },
    shortDesc: {
      en: 'All 56 exact force converters across Newton, Kilonewton, Dyne, Pound Force, Ounce Force, Poundal, Kilogram Force & Ton Force (metric tonne-force)',
      ur: 'نیوٹن، کلو نیوٹن، ڈائن، پاؤنڈ فورس، اونس فورس، پاؤنڈل، کلوگرام فورس اور ٹن فورس کی تمام 56 مکمل تبدیلیاں',
      hi: 'न्यूटन, किलोन्यूटन, डाइन और पाउंड फ़ोर्स के सभी 56 बल कन्वर्टर',
      ar: 'جميع محولات القوة الـ 56 بالنيوتن والكيلونيوتن والداين وقوة الرطل',
    },
  },
  {
    id: 'unit-conversion-density',
    label: { en: 'Unit Conversion — Density', ur: 'یونٹ تبدیلی — کثافت (Density)', hi: 'यूनिट रूपांतरण — घनत्व (Density)', ar: 'تحويل الوحدات — الكثافة' },
    shortDesc: {
      en: 'All 56 exact density converters across kg/m³, g/cm³, g/L, kg/L, lb/ft³, lb/gal (US gallon), oz/in³ & imperial slug/ft³',
      ur: 'کلوگرام/مکعب میٹر، گرام/مکعب سینٹی میٹر، گرام/لیٹر، کلوگرام/لیٹر، پاؤنڈ/مکعب فٹ، پاؤنڈ/امریکی گیلن، اونس/مکعب انچ اور سلگ/مکعب فٹ کی تمام 56 تبدیلیاں',
      hi: 'kg/m³, g/cm³, g/L, kg/L व lb/ft³ के सभी 56 सटीक घनत्व कन्वर्टर',
      ar: 'جميع محولات الكثافة الـ 56 عبر كغ/م³ وغ/سم³ وغ/لتر ورطل/قدم³',
    },
  },
  {
    id: 'unit-conversion-flow-rate',
    label: { en: 'Unit Conversion — Flow Rate', ur: 'یونٹ تبدیلی — فلو ریٹ (Flow Rate)', hi: 'यूनिट रूपांतरण — प्रवाह दर (Flow Rate)', ar: 'تحويل الوحدات — معدل التدفق' },
    shortDesc: {
      en: 'All 56 exact flow rate converters across Cubic Meters per Second, Liters per Second, Liters per Minute, Milliliters per Second, Cubic Feet per Second, Cubic Feet per Minute, Gallons per Minute & Barrels per Day',
      ur: 'مکعب میٹر فی سیکنڈ، لیٹر فی سیکنڈ، لیٹر فی منٹ، ملی لیٹر فی سیکنڈ، مکعب فٹ فی سیکنڈ، مکعب فٹ فی منٹ، گیلن فی منٹ اور بیرل فی دن کی تمام 56 مکمل تبدیلیاں',
      hi: 'घन मीटर/सेकंड, लीटर/सेकंड, GPM और बैरल/दिन के सभी 56 प्रवाह दर कन्वर्टर',
      ar: 'جميع محولات معدل التدفق الـ 56 بالمتر المكعب/ث واللتر/ث والغالون/دقيقة والبرميل/يوم',
    },
  },
];

export interface PlannedLanguageItem {
  code: string;
  endonym: string;
  englishName: string;
  status: 'live' | 'draft' | 'soon';
  dir?: 'rtl' | 'ltr';
}

export const PLANNED_LANGUAGES: PlannedLanguageItem[] = [
  { code: 'en', endonym: 'English', englishName: 'English', status: 'live', dir: 'ltr' },
  { code: 'ur', endonym: 'اردو', englishName: 'Urdu', status: 'live', dir: 'rtl' },
  { code: 'ar', endonym: 'العربية', englishName: 'Arabic', status: 'draft', dir: 'rtl' },
  { code: 'hi', endonym: 'हिन्दी', englishName: 'Hindi', status: 'draft', dir: 'ltr' },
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
  hi: [
    'टूल खोजें — लिखें "शब्द गिनें" या "hex to rgb"...',
    'लिखें "shabd ginna" या "word counter hindi me"...',
    'लिखें "compress image" या "merge pdf"...',
    'लिखें "calculator", "mbps to kbps", या "liter to gallon"...',
  ],
  ar: [
    'ابحث عن الأدوات — جرب "عد الكلمات" أو "عداد الكلمات"...',
    'جرب "adad al-kalimat" أو "word counter arabic"...',
    'جرب "compress image" أو "merge pdf"...',
    'جرب "calculator" أو "mbps to kbps" أو "hex to rgb"...',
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

const TORQUE_SLUG_PARTS = new Set([
  'newton-meter',
  'kilonewton-meter',
  'millinewton-meter',
  'dyne-centimeter',
  'kilogram-meter',
  'gram-centimeter',
  'kilogram-centimeter',
  'foot-pound',
  'pound-foot',
  'inch-pound',
  'pound-inch',
  'ounce-inch',
]);

const LUMINANCE_SLUG_PARTS = new Set([
  'candela-per-sq-m',
  'nit',
  'candela-per-sq-cm',
  'candela-per-sq-ft',
  'stilb',
  'lambert',
  'foot-lambert',
  'apostilb',
  'millilambert',
  'microlambert',
]);

const TIME_ZONE_SLUG_PARTS = new Set([
  'new-york',
  'london',
  'dubai',
  'karachi',
  'paris',
  'berlin',
  'lahore',
  'mumbai',
  'delhi',
  'dhaka',
  'tokyo',
  'sydney',
  'singapore',
  'toronto',
  'los-angeles',
  'chicago',
  'moscow',
  'istanbul',
  'cairo',
  'jakarta',
]);

const CURRENCY_SLUG_PARTS = new Set([
  'usd',
  'pkr',
  'eur',
  'gbp',
  'inr',
  'aed',
  'aud',
  'bdt',
  'brl',
  'cad',
  'chf',
  'cny',
  'idr',
  'jpy',
  'krw',
  'mxn',
  'rub',
  'sar',
  'try',
  'zar',
]);

const PAPER_SIZE_SLUG_PARTS = new Set([
  'a0-paper-size',
  'a1-paper-size',
  'a2-paper-size',
  'a3-paper-size',
  'a4-paper-size',
  'a5-paper-size',
  'letter-paper-size',
  'legal-paper-size',
  'tabloid-paper-size',
]);

const ELECTRIC_CURRENT_SLUG_PARTS = new Set([
  'ampere',
  'milliampere',
  'microampere',
  'nanoampere',
  'kiloampere',
  'abampere',
  'biot',
  'statampere',
  'franklin-per-second',
  'gilbert',
]);

const DATA_FORMAT_SLUG_PARTS = new Set([
  'json',
  'csv',
  'tsv',
  'xml',
  'yaml',
  'toml',
  'sql',
  'html',
  'md',
  'txt',
]);

const FREQUENCY_SLUG_PARTS = new Set([
  'hertz',
  'kilohertz',
  'megahertz',
  'gigahertz',
  'terahertz',
  'rpm',
  'radians-per-second',
  'degrees-per-second',
]);

const TEMPERATURE_SLUG_PARTS = new Set([
  'celsius',
  'fahrenheit',
  'kelvin',
  'rankine',
  'reaumur',
  'delisle',
  'newton',
  'romer',
]);

const FORCE_SLUG_PARTS = new Set([
  'newton',
  'kilonewton',
  'dyne',
  'pound-force',
  'ounce-force',
  'poundal',
  'kilogram-force',
  'ton-force',
]);

const DENSITY_SLUG_PARTS = new Set([
  'kg-per-cubic-meter',
  'g-per-cubic-centimeter',
  'g-per-liter',
  'kg-per-liter',
  'lb-per-cubic-foot',
  'lb-per-gallon',
  'oz-per-cubic-inch',
  'slug-per-cubic-foot',
]);

const FLOW_RATE_SLUG_PARTS = new Set([
  'cubic-meters-per-second',
  'liters-per-second',
  'liters-per-minute',
  'milliliters-per-second',
  'cubic-feet-per-second',
  'cubic-feet-per-minute',
  'gallons-per-minute',
  'barrels-per-day',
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
  if (catSlug === 'time-zone') return 'time-zone';
  if (catSlug === 'currency') return 'currency';
  if (catSlug === 'unit-conversion-paper-size') return 'unit-conversion-paper-size';
  if (catSlug === 'electric-current') return 'electric-current';
  if (catSlug === 'data-format') return 'data-format';
  if (catSlug === 'unit-conversion-frequency') return 'unit-conversion-frequency';
  if (catSlug === 'unit-conversion-temperature') return 'unit-conversion-temperature';
  if (catSlug === 'unit-conversion-force') return 'unit-conversion-force';
  if (catSlug === 'unit-conversion-density') return 'unit-conversion-density';
  if (catSlug === 'unit-conversion-flow-rate') return 'unit-conversion-flow-rate';
  if (catSlug === 'pressure') return 'pressure';
  if (catSlug === 'mass-weight') return 'mass-weight';
  if (catSlug === 'energy') return 'energy';
  if (catSlug === 'data-storage') return 'data-storage';
  if (catSlug === 'speed') return 'speed';
  if (catSlug === 'power') return 'power';
  if (catSlug === 'area') return 'area';
  if (catSlug === 'torque') return 'torque';
  if (catSlug === 'unit-conversion-torque') return 'unit-conversion-torque';
  if (catSlug === 'luminance') return 'luminance';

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
  if (toolId.endsWith('-time-converter') && toolId.includes('-to-')) {
    return 'time-zone';
  }
  if (toolId.endsWith('-converter') && toolId.includes('-to-')) {
    const [fromPart, toPart] = toolId.replace(/-converter$/, '').split('-to-');
    if (SPEED_SLUG_PARTS.has(fromPart)) {
      return 'speed';
    }
    if (POWER_SLUG_PARTS.has(fromPart)) {
      return 'power';
    }
    if (AREA_SLUG_PARTS.has(fromPart)) {
      return 'area';
    }
    if (fromPart === 'kilogram-force-meter') {
      return 'unit-conversion-torque';
    }
    if (TORQUE_SLUG_PARTS.has(fromPart)) {
      return 'torque';
    }
    if (LUMINANCE_SLUG_PARTS.has(fromPart)) {
      return 'luminance';
    }
    if (CURRENCY_SLUG_PARTS.has(fromPart)) {
      return 'currency';
    }
    if (PAPER_SIZE_SLUG_PARTS.has(fromPart)) {
      return 'unit-conversion-paper-size';
    }
    if (ELECTRIC_CURRENT_SLUG_PARTS.has(fromPart)) {
      return 'electric-current';
    }
    if (DATA_FORMAT_SLUG_PARTS.has(fromPart)) {
      return 'data-format';
    }
    if (FREQUENCY_SLUG_PARTS.has(fromPart)) {
      return 'unit-conversion-frequency';
    }
    if (TEMPERATURE_SLUG_PARTS.has(fromPart) && TEMPERATURE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-temperature';
    }
    if (FORCE_SLUG_PARTS.has(fromPart) && FORCE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-force';
    }
    if (DENSITY_SLUG_PARTS.has(fromPart) && DENSITY_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-density';
    }
    if (FLOW_RATE_SLUG_PARTS.has(fromPart) && FLOW_RATE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-flow-rate';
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
  title: LocalizedText;
  summary: LocalizedText;
  seoTitle?: LocalizedText;
  seoDescription?: LocalizedText;
  category: LocalizedText;
  processingLabel: LocalizedText;
  languagesLabel: LocalizedText;
  formats?: string[];
  keywords: string[];
  sampleActionLabel?: LocalizedText;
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
  clusterName: LocalizedText;
  prompt: LocalizedText;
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
      hi: 'शब्द और अक्षर काउंटर',
      ar: 'عداد الكلمات والحروف المشترك',
    },
    summary: {
      en: 'Count words, characters with or without spaces, sentences, paragraphs, reading time, and UTF-8 bytes in real time.',
      ur: 'الفاظ، حروف (فاصلے سمیت اور بغیر)، جملے، پیراگراف، مطالعہ کا وقت اور متن کا حجم فوری گنیں۔',
      hi: 'बिना अपलोड किए अपने ब्राउज़र में शब्द, अक्षर (स्पेस सहित या बिना), वाक्य, पैराग्राफ, पढ़ने का समय और UTF-8 बाइट्स तुरंत गिनें।',
      ar: 'احسب الكلمات والحروف (مع المسافات وبدونها) والجمل والفقرات ووقت القراءة وحجم UTF-8 فوراً داخل متصفحك.',
    },
    seoTitle: {
      en: 'Combined Word & Character Counter — ToolVerse',
      ur: 'لفظ اور حرف شمار کنندہ — ToolVerse',
      hi: 'शब्द और अक्षर काउंटर — ToolVerse',
      ar: 'عداد الكلمات والحروف المشترك — ToolVerse',
    },
    seoDescription: {
      en: 'Count words and characters across English and Urdu with zero uploads and instant browser-side metrics.',
      ur: 'انگریزی اور اردو متن کے الفاظ، حروف اور جملے بغیر کسی فائل اپ لوڈ کے گنیں۔',
      hi: 'अपने ब्राउज़र में शून्य अपलोड के साथ तुरंत शब्द, अक्षर और वाक्य गिनें।',
      ar: 'احسب الكلمات والحروف والجمل مباشرة في متصفحك بدون رفع أي ملفات.',
    },
    category: {
      en: 'Writing & Text',
      ur: 'تحریر اور متن',
      hi: 'टेक्स्ट और लेखन',
      ar: 'النصوص والكتابة',
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
      hi: 'आपके ब्राउज़र में चलता है',
      ar: 'يعمل في متصفحك',
    },
    languagesLabel: {
      en: 'English · اردو · हिन्दी (Draft) · العربية (Draft)',
      ur: 'اردو · English · हिन्दी (مسودہ) · العربية (مسودہ)',
      hi: 'हिन्दी (ड्राफ्ट) · English · اردو',
      ar: 'العربية (مسودة) · English · اردو',
    },
    formats: ['.txt', '.md', 'markdown', 'plain text', 'utf-8', 'csv', '.log'],
    keywords: [
      'word', 'words', 'wrod', 'count words', 'character', 'characters', 'charcter', 'count', 'counter',
      'combined word', 'character counter', 'reading time', 'sentence', 'paragraph', 'length', 'text',
      'bytes', 'utf-8', 'plain text', '.txt', 'txt', '.md', 'md', 'markdown', 'csv', '.log',
      'essay', 'post', 'lafz', 'alfaz', 'alfaz ginti', 'harf', 'huroof', 'ginti', 'shumar', 'waqt', 'mutala',
      'لفظ', 'الفاظ', 'حرف', 'حروف', 'گنتی', 'شمار', 'جملے', 'پیراگراف', 'مطالعہ', 'تحریر',
      'शब्द गिनें', 'शब्द गिनना', 'शब्द काउंटर', 'अक्षर', 'वाक्य', 'पैराग्राफ', 'पढ़ने का समय',
      'shabd ginna', 'shabd gino', 'shabd counter', 'word counter hindi', 'word counter hindi me', 'akshar ginna',
      'عد الكلمات', 'عداد الكلمات', 'عدد الكلمات', 'احسب الكلمات', 'عداد الحروف', 'كلمات', 'حروف', 'جمل', 'فقرات', 'وقت القراءة',
      'adad al-kalimat', 'adad alkalimat', 'add al-kalimat', 'add alkalimat', 'word counter arabic', 'arabic word counter',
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
  hi: [
    { label: 'शब्द गिनें', query: 'शब्द गिनें' },
    { label: 'shabd ginna', query: 'shabd ginna' },
    { label: 'Hex to RGB', query: 'hex to rgb' },
    { label: 'PDF मर्ज', query: 'pdf' },
  ],
  ar: [
    { label: 'عد الكلمات', query: 'عد الكلمات' },
    { label: 'عداد الكلمات', query: 'عداد الكلمات' },
    { label: 'adad al-kalimat', query: 'adad al-kalimat' },
    { label: 'Hex to RGB', query: 'hex to rgb' },
  ],
};

export const SAMPLE_TEXTS: Record<Lang, string> = {
  en: `Good tools stay out of your way. They open cleanly, accept what you bring them, and return an honest answer without asking you to create an account or upload private drafts to a distant server.

Whether you are trimming an application answer to two hundred words, checking reading time for a five-minute talk, or verifying character limits in two scripts at once, every calculation here stays inside your own browser memory.`,
  ur: `اچھے اوزار آپ کے کام میں رکاوٹ نہیں بنتے۔ وہ فوراً کھلتے ہیں، آپ کی تحریر قبول کرتے ہیں، اور بغیر کسی اکاؤنٹ یا فائل اپلوڈ کے درست نتیجہ دیتے ہیں۔

چاہے آپ کسی درخواست کے لیے دو سو الفاظ پورے کر رہے ہوں، اپنی تقریر کا وقت جانچ رہے ہوں، یا اردو اور انگریزی دونوں زبانوں میں حروف گن رہے ہوں، ہر حساب آپ کے اپنے براؤزر کے اندر رہتا ہے۔`,
  hi: `अच्छे उपकरण आपके रास्ते में नहीं आते। वे साफ़-सुथरे खुलते हैं, आपकी बात स्वीकार करते हैं, और बिना खाता बनाए या सर्वर पर अपलोड किए सीधा परिणाम देते हैं।`,
  ar: `أدوات يومية سريعة ومجانية دائمًا، تعمل على هذا الجهاز فقط.`,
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
    langMenuSummary: 'Languages (2 Live · 2 Draft · 26 Soon)',
    footerLangStatus: '2 Live · 2 Draft · 26 Soon',
    skipToContent: 'Skip to main content',
    themeLight: 'Light',
    themeDark: 'Dark',
    themesLabel: 'Themes',
    switchThemeAria: 'Switch colour theme',
    switchPolarityAria: 'Toggle light or dark mode',
    langSoonBadge: 'Soon',
    langDraftBadge: 'Draft',
    draftNotice: '',
    draftReportLinkLabel: 'Report an error',
    notYetTranslatedNotice: '',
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
        body: 'Live verified tools today and 30 planned language packs marked honestly as "Soon" or "Draft" until human-reviewed.',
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
    inputPlaceholder: 'Paste or type English, Urdu, Arabic, Hindi, or mixed text here...',
    loadEnSample: 'Load English sample',
    loadUrSample: 'Load Urdu sample',
    loadSampleNative: 'Load English sample',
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
        q: 'Does it count Urdu, Arabic, and Hindi words accurately?',
        a: 'Yes. Word boundaries recognize Unicode letters and punctuation across Urdu, Arabic, Hindi (। / ॥), and English scripts.',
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
    langMenuSummary: 'زبانیں (2 لائیو · 2 مسودہ · 26 جلد)',
    footerLangStatus: '2 لائیو · 2 مسودہ · 26 جلد',
    skipToContent: 'اصل مواد پر جائیں',
    themeLight: 'روشن',
    themeDark: 'تاریک',
    themesLabel: 'تھیمز',
    switchThemeAria: 'رنگوں کی تھیم تبدیل کریں',
    switchPolarityAria: 'روشن یا تاریک موڈ تبدیل کریں',
    langSoonBadge: 'جلد',
    langDraftBadge: 'مسودہ',
    draftNotice: '',
    draftReportLinkLabel: 'غلطی کی اطلاع دیں',
    notYetTranslatedNotice: '',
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
        body: 'آج تمام تصدیق شدہ اوزار لائیو ہیں اور باقی زبانوں پر ایمانداری سے "جلد" یا "مسودہ" لکھا گیا ہے۔',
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
    loadSampleNative: 'اردو نمونہ',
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
  hi: {
    brand: 'Toolverse',
    brandTagline: 'मुफ़्त ब्राउज़र टूल',
    navHome: 'उपकरण',
    navAllTools: 'सभी टूल',
    navCounter: 'शब्द काउंटर',
    navTasks: 'श्रेणियाँ',
    navPrivacy: 'गोपनीयता',
    searchShortcutHint: '⌘K',
    searchTriggerLabel: 'टूल खोजें',
    langName: 'हिन्दी',
    otherLangName: 'English',
    switchLangAria: 'भाषाएँ बदलें',
    langMenuSummary: 'भाषाएँ (2 लाइव · 2 ड्राफ्ट · 26 शीघ्र)',
    footerLangStatus: '2 लाइव · 2 ड्राफ्ट · 26 शीघ्र',
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    themeLight: 'लाइट',
    themeDark: 'डार्क',
    themesLabel: 'थीम',
    switchThemeAria: 'रंग थीम बदलें',
    switchPolarityAria: 'लाइट या डार्क मोड टॉगल करें',
    langSoonBadge: 'शीघ्र',
    langDraftBadge: 'ड्राफ्ट',
    draftNotice: 'मशीन से अनुवादित — त्रुटि की रिपोर्ट करें',
    draftReportLinkLabel: 'त्रुटि की रिपोर्ट करें',
    notYetTranslatedNotice: 'अभी तक अनुवादित नहीं — अंग्रेज़ी में दिखाया जा रहा है',
    heroEyebrow: 'हमेशा मुफ़्त · लॉगिन की आवश्यकता नहीं · 0 बाइट अपलोड',
    heroHeadline: 'रोज़मर्रा के टूल, स्पष्ट, तेज़ — और हमेशा मुफ़्त।',
    heroHeadlineStart: 'रोज़मर्रा के टूल, ',
    heroHeadlineItalic: 'स्पष्ट, तेज़',
    heroHeadlineEnd: ' — और हमेशा मुफ़्त।',
    heroSubhead: 'शब्द गिनें, फ़ोटो का साइज़ घटाएँ, PDF मर्ज करें, और कुछ ही सेकंड में यूनिट बदलें — बिना किसी अपलोड के सीधे आपके डिवाइस पर।',
    searchPlaceholder: 'टूल खोजें — जैसे "शब्द गिनें" या "shabd ginna"...',
    searchButton: 'टूल खोजें',
    statsToolsLabel: 'बने टूल',
    statsUploadedLabel: 'कभी अपलोड नहीं',
    statsLanguagesLabel: 'योजनाबद्ध भाषाएँ',
    trustCardBadge: 'केवल इस डिवाइस पर चल रहा है — 0 बाइट',
    trustCardSub: 'हर टूल सीधे आपके ब्राउज़र की मेमोरी में चलता है। इंटरनेट बंद होने पर भी।',
    marqueeAriaLabel: 'विशेष ब्राउज़र टूल टिकर',
    filterAllLabel: 'सभी',
    openToolCta: 'टूल खोलें',
    liveBenchBadge: 'त्वरित शब्द काउंटर',
    liveBenchHint: 'यहीं टाइप करके देखें या पूरा वर्कस्पेस खोलें:',
    openFullInstrument: 'शब्द काउंटर खोलें',
    urduBannerText: 'क्या आप अंग्रेज़ी देखना चाहते हैं?',
    urduBannerAction: 'अंग्रेज़ी में देखें',
    dismissLabel: 'खारिज करें',
    guidedEyebrow: 'श्रेणी के अनुसार',
    guidedHeading: 'सभी ब्राउज़र टूल',
    guidedLead: 'नीचे दी गई श्रेणी से फ़िल्टर करें या बिना लॉगिन के तुरंत टूल खोलें।',
    ledgerEyebrow: 'विशेष और सहेजे गए',
    ledgerHeading: 'त्वरित पहुँच',
    ledgerLead: 'सीधे शब्द काउंटर पर जाएँ या सहेजे गए टूल खोलें।',
    statusLive: 'लाइव और सत्यापित',
    statusPlanned: 'जल्द आ रहा है',
    freeForever: 'हमेशा मुफ़्त',
    saveLabel: 'सहेजें',
    savedLabel: 'सहेजा गया',
    savedHeading: 'आपके सहेजे गए और हालिया टूल',
    savedEmpty: 'त्वरित पहुँच के लिए किसी टूल को सहेजें या शब्द काउंटर खोलें।',
    clearHistory: 'स्थानीय सूची साफ़ करें',
    privacyEyebrow: 'ईमानदार वादे',
    privacyHeading: 'कोई अपलोड नहीं। कोई शुल्क नहीं।',
    privacyPoints: [
      { title: '0 बाइट अपलोड', body: 'टेक्स्ट जाँच, इमेज संपीड़न, PDF संपादन और रूपांतरण सीधे आपके ब्राउज़र में चलते हैं — ऑफ़लाइन भी।' },
      { title: 'हमेशा मुफ़्त, कोई लॉगिन नहीं', body: 'ज़ैनब फ़ातिमा द्वारा निर्मित सभी टूल बिना किसी खाते, सीमा या शुल्क के सबके लिए खुले हैं।' },
      { title: 'केवल ईमानदार संख्याएँ', body: 'सत्यापित टूल आज लाइव हैं और शेष भाषा पैक मानव समीक्षा तक ईमानदारी से "ड्राफ्ट" या "शीघ्र" चिह्नित हैं।' },
    ],
    zeroResultsTitle: 'बेंच पर कोई मिलान टूल नहीं मिला।',
    zeroResultsRelax: 'छोटा शब्द आज़माएँ जैसे "शब्द गिनें", "shabd ginna", या "count"।',
    zeroResultsNearest: 'निकटतम लाइव टूल: शब्द और अक्षर काउंटर',
    zeroResultsOffer: 'अभी शब्द, अक्षर या बाइट गिनना चाहते हैं? शब्द काउंटर खोलें।',
    zeroResultsRequestLabel: 'अगला टूल अनुरोध लिखें (आपके ब्राउज़र में स्थानीय रूप से सहेजा गया):',
    zeroResultsRequestPlaceholder: 'जैसे 200 KB से कम में PDF कंप्रेस करें',
    zeroResultsRequestSubmit: 'स्थानीय नोट सहेजें',
    zeroResultsSavedMsg: 'आपकी स्थानीय अनुरोध सूची में सहेजा गया।',
    footerTagline: 'शांत, शून्य-अपलोड ब्राउज़र यूटिलिटी — हमेशा मुफ़्त।',
    footerColophon: 'ज़ैनब फ़ातिमा द्वारा प्रशासित · हमेशा मुफ़्त, कोई लॉगिन नहीं',
    backToBench: 'बेंच पर लौटें',
    toolTitle: 'शब्द और अक्षर काउंटर',
    toolJob: 'बिना एक बाइट अपलोड किए स्थानीय रूप से शब्द, अक्षर, वाक्य, पढ़ने का समय और UTF-8 बाइट आकार मापें।',
    inputLabel: 'आपका पाठ',
    inputPlaceholder: 'यहाँ हिंदी, अंग्रेज़ी, उर्दू या अरबी पाठ टाइप या पेस्ट करें...',
    loadEnSample: 'अंग्रेज़ी नमूना लोड करें',
    loadUrSample: 'हिंदी नमूना लोड करें',
    loadSampleNative: 'हिंदी नमूना लोड करें',
    loadLocalFile: 'स्थानीय .txt / .md फ़ाइल खोलें',
    clearText: 'साफ़ करें',
    readingSpeedLabel: 'पठन गति',
    wpmSlow: '180 शब्द/मिनट (ध्यानपूर्वक)',
    wpmStandard: '220 शब्द/मिनट (मानक)',
    wpmFast: '260 शब्द/मिनट (तेज़)',
    hyphenLabel: 'हाइफ़न वाले शब्दों को एक शब्द गिनें',
    statWords: 'शब्द',
    statCharsWith: 'अक्षर (स्पेस सहित)',
    statCharsNo: 'अक्षर (बिना स्पेस)',
    statSentences: 'वाक्य',
    statParagraphs: 'पैराग्राफ़',
    statLines: 'पंक्तियाँ',
    statReadTime: 'पठन समय',
    statSpeakTime: 'भाषण समय',
    statBytes: 'UTF-8 आकार',
    topWordsTitle: 'सबसे अधिक प्रयुक्त शब्द',
    topWordsEmpty: 'आवृत्ति देखने के लिए कम से कम दो शब्द दर्ज करें।',
    copySummary: 'सारांश कॉपी करें',
    copiedSummary: 'कॉपी किया गया',
    downloadReport: '.txt रिपोर्ट डाउनलोड करें',
    limitsTitle: 'ईमानदार तकनीकी सीमाएँ',
    limitsBody: 'आधुनिक डेस्कटॉप और मोबाइल ब्राउज़र में 5,000,000 अक्षरों तक लाइव गणना के लिए परीक्षित। बड़ी फ़ाइलें आपके डिवाइस की मेमोरी पर निर्भर करती हैं।',
    privacyBoxTitle: 'गोपनीयता जाँच',
    privacyBoxBody: 'आपका पाठ कभी आपके डिवाइस से बाहर नहीं जाता। स्थानीय फ़ाइल केवल ब्राउज़र में पढ़ी जाती है; अपलोड 0 बाइट रहता है।',
    faqTitle: 'उपयोग कैसे करें और सामान्य प्रश्न',
    faqs: [
      {
        q: 'क्या Toolverse मेरा पाठ अपलोड या सहेजता है?',
        a: 'नहीं। हर गणना सीधे आपके ब्राउज़र में चलती है। नेटवर्क पर कुछ नहीं भेजा जाता और यह ऑफ़लाइन भी काम करता है।',
      },
      {
        q: 'क्या यह हिंदी, उर्दू और अरबी शब्दों को सटीक गिनता है?',
        a: 'हाँ। यह देवनागरी विराम (। और ॥), उर्दू/अरबी विराम और अंग्रेज़ी वाक्यों की सीमाओं को पहचानता है।',
      },
      {
        q: 'क्या इसमें कोई दैनिक सीमा या शुल्क है?',
        a: 'कभी नहीं। हर उपयोगिता बिना लॉगिन, वॉटरमार्क या अक्षर सीमा के हमेशा मुफ़्त है।',
      },
    ],
    reportErrorTitle: 'इस उपकरण में समस्या की रिपोर्ट करें',
    reportErrorPrompt: 'गिनती या अनुवाद में कोई त्रुटि दिखी? सरल शब्दों में लिखें:',
    reportErrorPlaceholder: 'बताएँ क्या हुआ...',
    reportErrorSubmit: 'स्थानीय रिपोर्ट दर्ज करें',
    reportErrorEmpty: 'भेजने से पहले कृपया समस्या का छोटा विवरण लिखें।',
    reportErrorThanks: 'धन्यवाद। आपकी रिपोर्ट स्थानीय रूप से संदर्भ संख्या के साथ दर्ज कर ली गई है:',
    postLaunchAdNote: 'लॉन्च के बाद प्रायोजक स्थान यहाँ आरक्षित है — कभी इनपुट और परिणाम के बीच नहीं।',
  },
  ar: {
    brand: 'Toolverse',
    brandTagline: 'أدوات متصفح مجانية',
    navHome: 'الأدوات',
    navAllTools: 'جميع الأدوات',
    navCounter: 'عداد الكلمات',
    navTasks: 'الأقسام',
    navPrivacy: 'الخصوصية',
    searchShortcutHint: '⌘K',
    searchTriggerLabel: 'ابحث عن الأداة',
    langName: 'العربية',
    otherLangName: 'English',
    switchLangAria: 'فتح قائمة اللغات',
    langMenuSummary: 'اللغات (2 متاحة · 2 مسودة · 26 قريباً)',
    footerLangStatus: '2 متاحة · 2 مسودة · 26 قريباً',
    skipToContent: 'تخطي إلى المحتوى الرئيسي',
    themeLight: 'فاتح',
    themeDark: 'داكن',
    themesLabel: 'السمات',
    switchThemeAria: 'تبديل سمة الألوان',
    switchPolarityAria: 'تبديل الوضع الفاتح أو الداكن',
    langSoonBadge: 'قريباً',
    langDraftBadge: 'مسودة',
    draftNotice: 'مترجم آلياً — الإبلاغ عن خطأ',
    draftReportLinkLabel: 'الإبلاغ عن خطأ',
    notYetTranslatedNotice: 'لم يُترجم بعد — يُعرض بالإنجليزية',
    heroEyebrow: 'مجاني للأبد · بدون تسجيل دخول · 0 بايت مرفوع',
    heroHeadline: 'أدوات يومية، واضحة، سريعة — ودائماً مجانية.',
    heroHeadlineStart: 'أدوات يومية، ',
    heroHeadlineItalic: 'واضحة، سريعة',
    heroHeadlineEnd: ' — ودائماً مجانية.',
    heroSubhead: 'احسب الكلمات، اضغط الصور، ادمج ملفات PDF، وتحقق من البيانات في ثوانٍ — تعمل حصرياً على هذا الجهاز بدون رفع أي بيانات.',
    searchPlaceholder: 'ابحث عن الأدوات — جرب "عد الكلمات" أو "adad al-kalimat"...',
    searchButton: 'ابحث عن الأداة',
    statsToolsLabel: 'أداة مبنية',
    statsUploadedLabel: 'تم رفعها عبر التاريخ',
    statsLanguagesLabel: 'لغة مخططة',
    trustCardBadge: 'يعمل على هذا الجهاز فقط — 0 بايت',
    trustCardSub: 'كل أداة تعمل داخل ذاكرة متصفحك مباشرة. حتى بدون إنترنت.',
    marqueeAriaLabel: 'شريط أدوات المتصفح المميزة',
    filterAllLabel: 'الكل',
    openToolCta: 'فتح الأداة',
    liveBenchBadge: 'عداد الكلمات السريع',
    liveBenchHint: 'جرب الكتابة هنا مباشرة أو افتح مساحة العمل الكاملة:',
    openFullInstrument: 'فتح عداد الكلمات',
    urduBannerText: 'هل تفضل واجهة اللغة الإنجليزية؟',
    urduBannerAction: 'عرض Toolverse بالإنجليزية',
    dismissLabel: 'إغلاق',
    guidedEyebrow: 'تصفح حسب الفئة',
    guidedHeading: 'جميع أدوات المتصفح',
    guidedLead: 'قم بالتصفية حسب فئة المهام أدناه أو افتح أي أداة فوراً — بدون تسجيل دخول.',
    ledgerEyebrow: 'مميزة والمحفوظة',
    ledgerHeading: 'الوصول السريع',
    ledgerLead: 'انتقل مباشرة إلى عداد الكلمات أو أعد فتح الأدوات التي حفظتها في هذا المتصفح.',
    statusLive: 'نشط وموثق',
    statusPlanned: 'قريباً',
    freeForever: 'مجاني للأبد',
    saveLabel: 'حفظ',
    savedLabel: 'محفوظ',
    savedHeading: 'الأدوات المحفوظة والحديثة',
    savedEmpty: 'احفظ أي أداة أو افتح عداد الكلمات للحفاظ على الوصول السريع هنا.',
    clearHistory: 'مسح القائمة المحلية',
    privacyEyebrow: 'ضمانات صادقة',
    privacyHeading: 'بدون رفع بيانات. بدون رسوم.',
    privacyPoints: [
      {
        title: '0 بايت مرفوع',
        body: 'التحقق من النصوص، ضغط الصور، تعديل PDF، والتحويلات تنفذ حصرياً داخل ذاكرة متصفحك — حتى مع فصل الإنترنت.',
      },
      {
        title: 'مجاني للأبد، بدون تسجيل دخول',
        body: 'لا حسابات، لا حدود للاستخدام، لا علامات مائية، ولا خطط مدفوعة. كل أداة تبنيها زينب فاطمة متاحة للجميع.',
      },
      {
        title: 'إحصائيات دقيقة وصادقة',
        body: 'الأدوات الموثقة متاحة اليوم وحزم اللغات الأخرى تحمل وسماً صادقاً بـ "مسودة" أو "قريباً" حتى المراجعة البشرية.',
      },
    ],
    zeroResultsTitle: 'لا توجد أداة مطابقة على المنضدة بعد.',
    zeroResultsRelax: 'جرب مصطلحاً أقصر مثل "عد الكلمات" أو "adad al-kalimat" أو "عداد".',
    zeroResultsNearest: 'أقرب أداة نشطة: عداد الكلمات والحروف المشترك',
    zeroResultsOffer: 'تحتاج إلى عد الكلمات أو الحروف الآن؟ افتح عداد الكلمات مباشرة.',
    zeroResultsRequestLabel: 'اكتب أداة تريد بناءها لاحقاً (تحفظ محلياً في متصفحك):',
    zeroResultsRequestPlaceholder: 'مثال: ضغط ملف PDF أقل من 200 كيلوبايت',
    zeroResultsRequestSubmit: 'حفظ الملاحظة المحلية',
    zeroResultsSavedMsg: 'تم الحفظ في قائمة طلبات متصفحك المحلية.',
    footerTagline: 'أدوات متصفح هادئة وبدون رفع بيانات — مجانية للأبد.',
    footerColophon: 'بإشراف زينب فاطمة · مجاني للأبد، بدون تسجيل دخول',
    backToBench: 'العودة للرئيسية',
    toolTitle: 'عداد الكلمات والحروف المشترك',
    toolJob: 'احسب الكلمات، الحروف، الجمل، وقت القراءة، وحجم بايتات UTF-8 محلياً دون رفع أي بايت.',
    inputLabel: 'نصك',
    inputPlaceholder: 'الصق أو اكتب النص العربي أو الإنجليزي أو الأردي هنا...',
    loadEnSample: 'تحميل نموذج إنجليزي',
    loadUrSample: 'تحميل نموذج عربي',
    loadSampleNative: 'تحميل نموذج عربي',
    loadLocalFile: 'فتح ملف نصي محلّي .txt / .md',
    clearText: 'مسح',
    readingSpeedLabel: 'سرعة القراءة',
    wpmSlow: '180 كلمة/دقيقة (بتأنٍ)',
    wpmStandard: '220 كلمة/دقيقة (قياسي)',
    wpmFast: '260 كلمة/دقيقة (سريع)',
    hyphenLabel: 'اعتبر الكلمات المرتبطة بشرطة كلمة واحدة',
    statWords: 'الكلمات',
    statCharsWith: 'الحروف (مع المسافات)',
    statCharsNo: 'الحروف (بدون مسافات)',
    statSentences: 'الجمل',
    statParagraphs: 'الفقرات',
    statLines: 'الأسطر',
    statReadTime: 'وقت القراءة',
    statSpeakTime: 'وقت التحدث',
    statBytes: 'حجم UTF-8',
    topWordsTitle: 'الكلمات الأكثر تكراراً',
    topWordsEmpty: 'أدخل كلمتين على الأقل لرؤية تكرار المصطلحات.',
    copySummary: 'نسخ الملخص',
    copiedSummary: 'تم النسخ',
    downloadReport: 'تنزيل تقرير .txt',
    limitsTitle: 'الحدود التقنية الصادقة',
    limitsBody: 'تم الاختبار للعد السلس حتى 5,000,000 حرف في متصفحات الحواسيب والهواتف الحديثة.',
    privacyBoxTitle: 'فحص الخصوصية',
    privacyBoxBody: 'نصك لا يغادر جهازك أبداً. قراءة الملفات المحلية تستخدم متصفحك فقط وحجم الرفع 0 بايت.',
    faqTitle: 'الأسئلة الشائعة وكيفية الاستخدام',
    faqs: [
      {
        q: 'هل يقوم Toolverse برفع أو تخزين نصي؟',
        a: 'لا. كل عملية حسابية تعمل مباشرة في متصفحك. لا يُرسل أي شيء عبر الشبكة، وتستمر في العمل إذا أغلقت الإنترنت.',
      },
      {
        q: 'هل يحسب الكلمات العربية بدقة؟',
        a: 'نعم. تتعرف حدود الكلمات على أحرف Unicode وعلامات الترقيم العربية بجانب الجمل الإنجليزية.',
      },
      {
        q: 'هل هناك أي حد يومي أو اشتراك مدفوع؟',
        a: 'أبداً. كل أداة في Toolverse مجانية للأبد بدون تسجيل دخول أو علامات مائية.',
      },
    ],
    reportErrorTitle: 'الإبلاغ عن مشكلة في هذه الأداة',
    reportErrorPrompt: 'هل لاحظت خطأً في العدد أو الترجمة؟ صفه بكلمات واضحة:',
    reportErrorPlaceholder: 'صف ما حدث...',
    reportErrorSubmit: 'تسجيل التقرير المحلي',
    reportErrorEmpty: 'يرجى كتابة ملاحظة قصيرة قبل الإرسال.',
    reportErrorThanks: 'شكراً لك. تم تسجيل تقريرك محلياً برقم المرجع',
    postLaunchAdNote: 'مساحة إعلانية محجوزة هنا — لا توضع أبداً بين المدخلات والنتائج.',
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
  'n·m': 'newton-meter',
  'newton-meters': 'newton-meter',
  'kn·m': 'kilonewton-meter',
  knm: 'kilonewton-meter',
  'mn·m': 'millinewton-meter',
  mnm: 'millinewton-meter',
  'dyn·cm': 'dyne-centimeter',
  'kgf·m': 'kilogram-meter',
  'kg-m': 'kilogram-meter',
  'kilogram-force-meter': 'kilogram-meter',
  'g·cm': 'gram-centimeter',
  'kg·cm': 'kilogram-centimeter',
  'ft·lbf': 'foot-pound',
  'ft-lbf': 'foot-pound',
  'pound-foot': 'pound-foot',
  'in·lbf': 'inch-pound',
  'in-lbf': 'inch-pound',
  'pound-inch': 'pound-inch',
  'oz·in': 'ounce-inch',
  'cd/m2': 'candela-per-sq-m',
  'cd/m²': 'candela-per-sq-m',
  'candela-per-square-meter': 'candela-per-sq-m',
  'candela-per-sq-m': 'candela-per-sq-m',
  nit: 'nit',
  nits: 'nit',
  nt: 'nit',
  'cd/cm2': 'candela-per-sq-cm',
  'cd/cm²': 'candela-per-sq-cm',
  'candela-per-square-centimeter': 'candela-per-sq-cm',
  'candela-per-sq-cm': 'candela-per-sq-cm',
  'cd/ft2': 'candela-per-sq-ft',
  'cd/ft²': 'candela-per-sq-ft',
  'candela-per-square-foot': 'candela-per-sq-ft',
  'candela-per-sq-ft': 'candela-per-sq-ft',
  stilb: 'stilb',
  stilbs: 'stilb',
  sb: 'stilb',
  lambert: 'lambert',
  lamberts: 'lambert',
  'foot-lambert': 'foot-lambert',
  'foot-lamberts': 'foot-lambert',
  footlambert: 'foot-lambert',
  fl: 'foot-lambert',
  apostilb: 'apostilb',
  apostilbs: 'apostilb',
  asb: 'apostilb',
  millilambert: 'millilambert',
  millilamberts: 'millilambert',
  microlambert: 'microlambert',
  microlamberts: 'microlambert',
  'new-york': 'new-york',
  nyc: 'new-york',
  london: 'london',
  lon: 'london',
  dubai: 'dubai',
  dxb: 'dubai',
  karachi: 'karachi',
  khi: 'karachi',
  paris: 'paris',
  par: 'paris',
  berlin: 'berlin',
  ber: 'berlin',
  lahore: 'lahore',
  lhe: 'lahore',
  mumbai: 'mumbai',
  bom: 'mumbai',
  bombay: 'mumbai',
  delhi: 'delhi',
  'new-delhi': 'delhi',
  del: 'delhi',
  dhaka: 'dhaka',
  dac: 'dhaka',
  tokyo: 'tokyo',
  tyo: 'tokyo',
  sydney: 'sydney',
  syd: 'sydney',
  singapore: 'singapore',
  sin: 'singapore',
  toronto: 'toronto',
  yyz: 'toronto',
  'los-angeles': 'los-angeles',
  lax: 'los-angeles',
  la: 'los-angeles',
  chicago: 'chicago',
  chi: 'chicago',
  moscow: 'moscow',
  mow: 'moscow',
  istanbul: 'istanbul',
  ist: 'istanbul',
  cairo: 'cairo',
  cai: 'cairo',
  jakarta: 'jakarta',
  jkt: 'jakarta',
  usd: 'usd',
  'us-dollar': 'usd',
  'us-dollars': 'usd',
  dollar: 'usd',
  dollars: 'usd',
  dolar: 'usd',
  pkr: 'pkr',
  'pakistani-rupee': 'pkr',
  'pakistani-rupees': 'pkr',
  rupee: 'pkr',
  rupees: 'pkr',
  rupay: 'pkr',
  rupaya: 'pkr',
  eur: 'eur',
  euro: 'eur',
  euros: 'eur',
  yuro: 'eur',
  gbp: 'gbp',
  'british-pound': 'gbp',
  'uk-pound': 'gbp',
  sterling: 'gbp',
  paond: 'gbp',
  inr: 'inr',
  'indian-rupee': 'inr',
  'indian-rupees': 'inr',
  aed: 'aed',
  'uae-dirham': 'aed',
  dirham: 'aed',
  dirhams: 'aed',
  aud: 'aud',
  'australian-dollar': 'aud',
  bdt: 'bdt',
  'bangladeshi-taka': 'bdt',
  taka: 'bdt',
  brl: 'brl',
  'brazilian-real': 'brl',
  real: 'brl',
  cad: 'cad',
  'canadian-dollar': 'cad',
  chf: 'chf',
  'swiss-franc': 'chf',
  franc: 'chf',
  cny: 'cny',
  'chinese-yuan': 'cny',
  yuan: 'cny',
  rmb: 'cny',
  idr: 'idr',
  'indonesian-rupiah': 'idr',
  rupiah: 'idr',
  jpy: 'jpy',
  'japanese-yen': 'jpy',
  yen: 'jpy',
  krw: 'krw',
  'south-korean-won': 'krw',
  won: 'krw',
  mxn: 'mxn',
  'mexican-peso': 'mxn',
  peso: 'mxn',
  rub: 'rub',
  'russian-ruble': 'rub',
  ruble: 'rub',
  sar: 'sar',
  'saudi-riyal': 'sar',
  riyal: 'sar',
  rial: 'sar',
  try: 'try',
  'turkish-lira': 'try',
  lira: 'try',
  zar: 'zar',
  'south-african-rand': 'zar',
  rand: 'zar',
  a0: 'a0-paper-size',
  'a0-paper': 'a0-paper-size',
  'a0-paper-size': 'a0-paper-size',
  a1: 'a1-paper-size',
  'a1-paper': 'a1-paper-size',
  'a1-paper-size': 'a1-paper-size',
  a2: 'a2-paper-size',
  'a2-paper': 'a2-paper-size',
  'a2-paper-size': 'a2-paper-size',
  a3: 'a3-paper-size',
  'a3-paper': 'a3-paper-size',
  'a3-paper-size': 'a3-paper-size',
  a4: 'a4-paper-size',
  'a4-paper': 'a4-paper-size',
  'a4-paper-size': 'a4-paper-size',
  a5: 'a5-paper-size',
  'a5-paper': 'a5-paper-size',
  'a5-paper-size': 'a5-paper-size',
  letter: 'letter-paper-size',
  'letter-paper': 'letter-paper-size',
  'letter-size': 'letter-paper-size',
  'letter-paper-size': 'letter-paper-size',
  'us-letter': 'letter-paper-size',
  legal: 'legal-paper-size',
  'legal-paper': 'legal-paper-size',
  'legal-size': 'legal-paper-size',
  'legal-paper-size': 'legal-paper-size',
  'us-legal': 'legal-paper-size',
  tabloid: 'tabloid-paper-size',
  'tabloid-paper': 'tabloid-paper-size',
  'tabloid-size': 'tabloid-paper-size',
  'tabloid-paper-size': 'tabloid-paper-size',
  ledger: 'tabloid-paper-size',
  amp: 'ampere',
  amps: 'ampere',
  ampere: 'ampere',
  amperes: 'ampere',
  ma: 'milliampere',
  milliamp: 'milliampere',
  milliampere: 'milliampere',
  milliamperes: 'milliampere',
  ua: 'microampere',
  microamp: 'microampere',
  microampere: 'microampere',
  microamperes: 'microampere',
  na: 'nanoampere',
  nanoamp: 'nanoampere',
  nanoampere: 'nanoampere',
  nanoamperes: 'nanoampere',
  ka: 'kiloampere',
  kiloamp: 'kiloampere',
  kiloampere: 'kiloampere',
  kiloamperes: 'kiloampere',
  aba: 'abampere',
  abamp: 'abampere',
  abampere: 'abampere',
  abamperes: 'abampere',
  bi: 'biot',
  biot: 'biot',
  biots: 'biot',
  stata: 'statampere',
  statamp: 'statampere',
  statampere: 'statampere',
  statamperes: 'statampere',
  'fr/s': 'franklin-per-second',
  'franklin-per-second': 'franklin-per-second',
  'franklins-per-second': 'franklin-per-second',
  gi: 'gilbert',
  gilbert: 'gilbert',
  gilberts: 'gilbert',
  json: 'json',
  csv: 'csv',
  tsv: 'tsv',
  xml: 'xml',
  yaml: 'yaml',
  yml: 'yaml',
  toml: 'toml',
  sql: 'sql',
  html: 'html',
  htm: 'html',
  md: 'md',
  markdown: 'md',
  txt: 'txt',
  hz: 'hertz',
  hertz: 'hertz',
  khz: 'kilohertz',
  kilohertz: 'kilohertz',
  mhz: 'megahertz',
  megahertz: 'megahertz',
  ghz: 'gigahertz',
  gigahertz: 'gigahertz',
  thz: 'terahertz',
  terahertz: 'terahertz',
  rpm: 'rpm',
  'rad/s': 'radians-per-second',
  'rad-s': 'radians-per-second',
  rads: 'radians-per-second',
  'radian-per-second': 'radians-per-second',
  'radians-per-second': 'radians-per-second',
  'deg/s': 'degrees-per-second',
  'deg-s': 'degrees-per-second',
  degs: 'degrees-per-second',
  'degree-per-second': 'degrees-per-second',
  'degrees-per-second': 'degrees-per-second',
  celsius: 'celsius',
  centigrade: 'celsius',
  'deg-c': 'celsius',
  '°c': 'celsius',
  f: 'fahrenheit',
  fahrenheit: 'fahrenheit',
  'deg-f': 'fahrenheit',
  '°f': 'fahrenheit',
  k: 'kelvin',
  kelvin: 'kelvin',
  r: 'rankine',
  rankine: 'rankine',
  'deg-r': 'rankine',
  '°r': 'rankine',
  re: 'reaumur',
  reaumur: 'reaumur',
  'réaumur': 'reaumur',
  '°ré': 'reaumur',
  de: 'delisle',
  delisle: 'delisle',
  '°de': 'delisle',
  newton: 'newton',
  '°n': 'newton',
  ro: 'romer',
  romer: 'romer',
  'rømer': 'romer',
  '°rø': 'romer',
  newtons: 'newton',
  kilonewton: 'kilonewton',
  kilonewtons: 'kilonewton',
  'kilo-newton': 'kilonewton',
  dyne: 'dyne',
  dynes: 'dyne',
  dyn: 'dyne',
  lbf: 'pound-force',
  'pound-force': 'pound-force',
  'pounds-force': 'pound-force',
  ozf: 'ounce-force',
  'ounce-force': 'ounce-force',
  'ounces-force': 'ounce-force',
  pdl: 'poundal',
  poundal: 'poundal',
  poundals: 'poundal',
  kgf: 'kilogram-force',
  'kilogram-force': 'kilogram-force',
  'kilograms-force': 'kilogram-force',
  tf: 'ton-force',
  'ton-force': 'ton-force',
  'tonne-force': 'ton-force',
  'metric-ton-force': 'ton-force',
  'metric-tonne-force': 'ton-force',
  'kg/m3': 'kg-per-cubic-meter',
  'kg-per-cubic-meter': 'kg-per-cubic-meter',
  'kg-per-cubic-metre': 'kg-per-cubic-meter',
  'g/cm3': 'g-per-cubic-centimeter',
  'g/cc': 'g-per-cubic-centimeter',
  'g-per-cubic-centimeter': 'g-per-cubic-centimeter',
  'g-per-cubic-centimetre': 'g-per-cubic-centimeter',
  'g/l': 'g-per-liter',
  'g-per-liter': 'g-per-liter',
  'g-per-litre': 'g-per-liter',
  'kg/l': 'kg-per-liter',
  'kg-per-liter': 'kg-per-liter',
  'kg-per-litre': 'kg-per-liter',
  'lb/ft3': 'lb-per-cubic-foot',
  'lb-per-cubic-foot': 'lb-per-cubic-foot',
  'lb/gal': 'lb-per-gallon',
  'lb-per-gallon': 'lb-per-gallon',
  'lb-per-us-gallon': 'lb-per-gallon',
  'oz/in3': 'oz-per-cubic-inch',
  'oz-per-cubic-inch': 'oz-per-cubic-inch',
  'slug/ft3': 'slug-per-cubic-foot',
  'slug-per-cubic-foot': 'slug-per-cubic-foot',
};

function canonicalizeUnitPhrase(phrase: string): string {
  const joined = phrase.trim().toLowerCase().replace(/\s+/g, '-');
  if (UNIT_QUERY_CANONICAL[joined]) return UNIT_QUERY_CANONICAL[joined];
  if (joined.endsWith('-time') || joined.endsWith('-waqt')) {
    const stripped = joined.replace(/(?:-time|-waqt)$/, '');
    if (UNIT_QUERY_CANONICAL[stripped]) return UNIT_QUERY_CANONICAL[stripped];
    if (TIME_ZONE_SLUG_PARTS.has(stripped)) return stripped;
  }
  return joined;
}

function unitSlugMatchesCanon(slugPart: string, canon: string): boolean {
  if (!canon) return false;
  if (slugPart === canon) return true;
  if (canon === 'gallon' && (slugPart === 'us-gallon' || slugPart === 'uk-gallon')) return true;
  if (canon === 'kilogram-meter' && slugPart === 'kilogram-force-meter') return true;
  if (canon === 'kilogram-force-meter' && slugPart === 'kilogram-meter') return true;
  return false;
}

function normalizeSearchText(str: string): string {
  return str
    .normalize('NFKC')
    .toLowerCase()
    // Strip Arabic tashkeel / diacritics / tatweel
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    // Normalize common Arabic orthographic variants
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    // Strip Devanagari nukta and zero-width joiners
    .replace(/[\u093C\u200C\u200D]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchTools(query: string, catalog: BenchToolItem[] = BENCH_TOOLS): BenchToolItem[] {
  const q = normalizeSearchText(query);
  if (!q) return catalog;
  const rawTokens = q.split(/\s+/).filter(Boolean);
  const meaningfulTokens = rawTokens.filter((tok) => !STOP_WORDS.has(tok));
  const tokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;
  const qHyphenFolded = q.replace(/[-'’]+/g, ' ').replace(/\s+/g, ' ').trim();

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
    const enTitle = normalizeSearchText(tool.title.en);
    const urTitle = normalizeSearchText(tool.title.ur);
    const hiTitle = normalizeSearchText(tool.title.hi ?? '');
    const arTitle = normalizeSearchText(tool.title.ar ?? '');
    const kwJoined = normalizeSearchText(tool.keywords.join(' '));
    const haystack = normalizeSearchText(
      [
        tool.slug,
        enTitle,
        urTitle,
        hiTitle,
        arTitle,
        tool.summary.en,
        tool.summary.ur,
        tool.summary.hi ?? '',
        tool.summary.ar ?? '',
        tool.category.en,
        tool.category.ur,
        tool.category.hi ?? '',
        tool.category.ar ?? '',
        ...(tool.formats ?? []),
        kwJoined,
      ].join(' '),
    );
    const haystackFolded = haystack.replace(/[-'’]+/g, ' ');

    if (
      !tokens.every((tok) => {
        const tokFolded = tok.replace(/[-'’]+/g, ' ');
        return haystack.includes(tok) || haystackFolded.includes(tokFolded);
      })
    ) {
      continue;
    }

    let score = 0;
    if (
      enTitle.includes(q) ||
      urTitle.includes(q) ||
      hiTitle.includes(q) ||
      arTitle.includes(q) ||
      tool.slug.includes(q.replace(/\s+/g, '-'))
    ) {
      score += 120;
    }
    if (kwJoined.includes(q) || kwJoined.replace(/[-'’]+/g, ' ').includes(qHyphenFolded)) {
      score += 80;
    }
    if (tool.slug.includes('-to-')) {
      const [fromPart, toPart] = tool.slug.replace(/(?:-time)?-converter$/, '').split('-to-');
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
    if (
      tokens.every(
        (tok) =>
          enTitle.includes(tok) ||
          urTitle.includes(tok) ||
          hiTitle.includes(tok) ||
          arTitle.includes(tok),
      )
    ) {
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
