export type Lang = 'en' | 'ur' | 'hi' | 'ar' | 'bn' | 'es' | 'fr' | 'pt' | 'id' | 'ru' | 'de' | 'ja' | 'vi' | 'tr' | 'ko';
export const DRAFT_LANGS: Lang[] = ['hi', 'ar', 'bn', 'es', 'fr', 'pt', 'id', 'ru', 'de', 'ja', 'vi', 'tr', 'ko'];
export const SUPPORTED_LANGS: Lang[] = ['en', 'ur', 'hi', 'ar', 'bn', 'es', 'fr', 'pt', 'id', 'ru', 'de', 'ja', 'vi', 'tr', 'ko'];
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
  | 'unit-conversion-flow-rate'
  | 'unit-conversion-screen-size'
  | 'unit-conversion-acceleration'
  | 'unit-conversion-capacitance'
  | 'unit-conversion-dynamic-viscosity'
  | 'unit-conversion-electric-charge'
  | 'unit-conversion-magnetic-flux'
  | 'unit-conversion-mass-flow-rate'
  | 'unit-conversion-electric-voltage'
  | 'unit-conversion-molar-amount'
  | 'unit-conversion-radiation-dose'
  | 'unit-conversion-typography'
  | 'unit-conversion-fuel-economy'
  | 'unit-conversion-conductance'
  | 'unit-conversion-electric-resistance'
  | 'unit-conversion-inductance'
  | 'unit-conversion-electric-field'
  | 'unit-conversion-wave-number'
  | 'unit-conversion-thermal-conductivity'
  | 'unit-conversion-surface-tension'
  | 'unit-conversion-specific-volume'
  | 'unit-conversion-moment-of-inertia'
  | 'unit-conversion-specific-heat'
  | 'unit-conversion-heat-transfer-coefficient'
  | 'unit-conversion-molar-volume'
  | 'unit-conversion-angular-momentum'
  | 'unit-conversion-impulse'
  | 'unit-conversion-magnetic-field-strength'
  | 'unit-conversion-energy-density'
  | 'unit-conversion-engine-displacement'
  | 'unit-conversion-blood-glucose'
  | 'unit-conversion-cholesterol'
  | 'unit-conversion-power-density'
  | 'unit-conversion-cooking-volume'
  | 'calculator-math'
  | 'text-utilities'
  | 'developer-utilities'
  | 'generators'
  | 'design-utilities'
  | 'finance-calculators'
  | 'everyday-calculators'
  | 'geometry-calculators'
  | 'statistics-calculators'
  | 'physics-calculators'
  | 'engineering-calculators'
  | 'chemistry-calculators'
  | 'business-calculators'
  | 'electrical-calculators'
  | 'cooking-calculators'
  | 'sports-calculators'
  | 'file-utilities'
  | 'creator-utilities'
  | 'seo-marketing-utilities'
  | 'everyday-education-utilities';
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
    name: { en: 'Slate Blue', ur: 'سلیٹ بلیو', hi: 'स्लेट ब्लू', ar: 'أزرق أردوازي', bn: 'স্লেট ব্লু' },
    description: {
      en: 'Cool mist, steel blue & midnight navy',
      ur: 'ہلکی برفانی سطح، اسٹیل بلیو اور گہرا نیوی',
      hi: 'हल्का कोहरा, स्टील ब्लू और गहरा नेवी',
      ar: 'ضباب بارد وأزرق فولاذي وكحلي داكن',
      bn: 'শীতল কুয়াশা, স্টিল ব্লু ও গভীর নেভি',
    },
    swatches: ['#101722', '#26364C', '#4D6680', '#829AB0', '#B8C6D2', '#F0F2F3'],
  },
  {
    id: 'forest-emerald',
    name: { en: 'Forest Emerald', ur: 'فاریسٹ ایمرلڈ', hi: 'फ़ॉरेस्ट एमराल्ड', ar: 'زمرد الغابة', bn: 'ফরেস্ট এমারেল্ড' },
    description: {
      en: 'Warm cream, botanical sage & deep pine',
      ur: 'نرم کریم، قدرتی سبز اور گہرا زمرد',
      hi: 'गर्म क्रीम, वनस्पति सेज और गहरा पाइन',
      ar: 'كريم دافئ وأخضر نباتي وصنوبر عميق',
      bn: 'উষ্ণ ক্রিম, বোটানিক্যাল সেজ ও গভীর পাইন',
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
    label: { en: 'Text & Writing', ur: 'تحریر اور متن', hi: 'टेक्स्ट और लेखन', ar: 'النصوص والكتابة', bn: 'লেখালেখি ও টেক্সট' },
    shortDesc: {
      en: 'Count words, switch letter case, clean whitespace, and compare drafts',
      ur: 'الفاظ گنیں، حروف بدلیں، اضافی فاصلے صاف کریں اور موازنہ کریں',
      hi: 'शब्द गिनें, अक्षर केस बदलें, अतिरिक्त स्पेस हटाएँ और तुलना करें',
      ar: 'احسب الكلمات، بدّل حالة الأحرف، نظّف المسافات وقارن المسودات',
      bn: 'শব্দ গুনুন, অক্ষরের কেস বদলান, বাড়তি ফাঁকা জায়গা সরান এবং খসড়া তুলনা করুন',
    },
  },
  {
    id: 'image',
    label: { en: 'Image', ur: 'تصاویر', hi: 'इमेज', ar: 'الصور', bn: 'ছবি' },
    shortDesc: {
      en: 'Compress, resize, and convert photos directly inside your browser',
      ur: 'تصاویر کا حجم کم کریں، سائز بدلیں اور فارمیٹ تبدیل کریں',
      hi: 'सीधे अपने ब्राउज़र में फ़ोटो कंप्रेस, रीसाइज़ और कन्वर्ट करें',
      ar: 'اضغط الصور وغيّر أبعادها وصيغها مباشرة داخل متصفحك',
      bn: 'সরাসরি আপনার ব্রাউজারেই ছবি কম্প্রেস, রিসাইজ এবং রূপান্তর করুন',
    },
  },
  {
    id: 'pdf',
    label: { en: 'PDF', ur: 'پی ڈی ایف', hi: 'PDF', ar: 'PDF', bn: 'PDF' },
    shortDesc: {
      en: 'Merge, split, extract pages, and build PDFs locally without uploads',
      ur: 'پی ڈی ایف جوڑیں، صفحات الگ کریں اور تصاویر سے دستاویز بنائیں',
      hi: 'बिना अपलोड किए स्थानीय रूप से PDF मर्ज, स्प्लिट और तैयार करें',
      ar: 'ادمج ملفات PDF وقسّمها واستخرج الصفحات محلياً بدون رفع',
      bn: 'আপলোড ছাড়াই স্থানীয়ভাবে PDF জোড়া লাগান, ভাগ করুন এবং তৈরি করুন',
    },
  },
  {
    id: 'developer',
    label: { en: 'Developer', ur: 'ڈویلپر', hi: 'डेवलपर', ar: 'المطورون', bn: 'ডেভেলপার' },
    shortDesc: {
      en: 'Format JSON, encode Base64, and generate UUID v4 keys offline',
      ur: 'جے سون درست کریں، بیس 64 انکوڈ کریں اور UUID بنائیں',
      hi: 'JSON फ़ॉर्मेट करें, Base64 एन्कोड करें और ऑफ़लाइन UUID v4 बनाएँ',
      ar: 'نسّق JSON ورمّز Base64 وأنشئ معرفات UUID v4 بدون إنترنت',
      bn: 'JSON ফরম্যাট করুন, Base64 এনকোড করুন এবং অফলাইনে UUID v4 তৈরি করুন',
    },
  },
  {
    id: 'everyday',
    label: { en: 'Everyday', ur: 'روزمرہ', hi: 'रोज़मर्रा', ar: 'يومية', bn: 'দৈনন্দিন' },
    shortDesc: {
      en: 'Standard & percentage calculator, date math, and unit conversions',
      ur: 'کیلکولیٹر، تاریخوں کا فرق اور پیمائش کی اکائیاں تبدیل کریں',
      hi: 'सामान्य व प्रतिशत कैलकुलेटर, तारीख़ गणना और यूनिट कन्वर्टर',
      ar: 'آلة حاسبة ونسبة مئوية وحساب التواريخ وتحويل الوحدات',
      bn: 'সাধারণ ও শতকরা ক্যালকুলেটর, তারিখের হিসাব এবং একক রূপান্তর',
    },
  },
  {
    id: 'length',
    label: { en: 'Length', ur: 'لمبائی', hi: 'लंबाई', ar: 'الطول', bn: 'দৈর্ঘ্য' },
    shortDesc: {
      en: 'All 132 exact metric, imperial, nautical, and astronomical length converters',
      ur: 'لمبائی کی تمام 132 میٹرک، امپیریل اور سائنسی اکائیوں کی تبدیلیاں',
      hi: 'सभी 132 सटीक मीट्रिक, इम्पीरियल, समुद्री और खगोलीय लंबाई कन्वर्टर',
      ar: 'جميع محولات الطول الـ 132 المترية والإمبراطورية والبحرية والفلكية',
      bn: 'সঠিক মেট্রিক, ইম্পেরিয়াল, নটিক্যাল ও জ্যোতির্বিজ্ঞানের সব ১৩২টি দৈর্ঘ্য রূপান্তরকারী',
    },
  },
  {
    id: 'volume',
    label: { en: 'Volume', ur: 'حجم', hi: 'आयतन', ar: 'الحجم', bn: 'আয়তন' },
    shortDesc: {
      en: 'All 182 exact metric, US customary, and UK imperial volume converters',
      ur: 'حجم کی تمام 182 میٹرک، امریکی اور برطانوی اکائیوں کی تبدیلیاں',
      hi: 'सभी 182 सटीक मीट्रिक, यूएस और यूके आयतन कन्वर्टर',
      ar: 'جميع محولات الحجم الـ 182 المترية والأمريكية والبريطانية',
      bn: 'মেট্রিক, মার্কিন ও ব্রিটিশ ইম্পেরিয়াল সব ১৮২টি আয়তন রূপান্তরকারী',
    },
  },
  {
    id: 'data-transfer',
    label: { en: 'Data Transfer Rate', ur: 'ڈیٹا ٹرانسفر ریٹ', hi: 'डेटा ट्रांसफ़र दर', ar: 'معدل نقل البيانات', bn: 'ডেটা ট্রান্সফার হার' },
    shortDesc: {
      en: 'All 182 exact bit, byte, SI decimal, and IEC binary transfer rate converters',
      ur: 'ڈیٹا رفتار کی تمام 182 بٹ، بائٹ، ایس آئی اور بائنری تبدیلیاں',
      hi: 'सभी 182 सटीक बिट, बाइट, SI दशमलव और IEC बाइनरी ट्रांसफ़र दर कन्वर्टर',
      ar: 'جميع محولات سرعة نقل البيانات الـ 182 بالبت والبايت والوحدات الثنائية',
      bn: 'বিট, বাইট, SI দশমিক এবং IEC বাইনারি ট্রান্সফার হারের সব ১৮২টি রূপান্তরকারী',
    },
  },
  {
    id: 'colour',
    label: { en: 'Colour', ur: 'رنگ', hi: 'रंग', ar: 'الألوان', bn: 'রঙ' },
    shortDesc: {
      en: 'All 182 colour converters across HEX, RGB, RGBA, HSL, HSV, HSB, CMYK, XYZ, YUV, LAB, LCH & swatches',
      ur: 'رنگوں کے تمام 182 کنورٹرز بشمول HEX، RGB، HSL، CMYK، LAB اور سواچ میچز',
      hi: 'HEX, RGB, RGBA, HSL, CMYK, LAB व स्वैच सहित सभी 182 रंग कन्वर्टर',
      ar: 'جميع محولات الألوان الـ 182 عبر HEX و RGB و HSL و CMYK و LAB والعينات',
      bn: 'HEX, RGB, RGBA, HSL, CMYK, LAB ও সোয়াচসহ সব ১৮২টি রঙ রূপান্তরকারী',
    },
  },
  {
    id: 'angle',
    label: { en: 'Angle', ur: 'زاویہ', hi: 'कोण', ar: 'الزاوية', bn: 'কোণ' },
    shortDesc: {
      en: 'All 154 exact radian, degree, gradian, arcminute, arcsecond, and mil angle converters',
      ur: 'زاویے کی تمام 154 درست ریڈین، ڈگری، منٹ اور سیکنڈ تبدیلیاں',
      hi: 'सभी 154 सटीक रेडियन, डिग्री, ग्रेडियन व आर्कमिनट कोण कन्वर्टर',
      ar: 'جميع محولات الزوايا الـ 154 للراديان والدرجة والغراديان والدقيقة القوسية',
      bn: 'রেডিয়ান, ডিগ্রি, গ্রেডিয়ান এবং আর্ক-মিনিটের সব ১৫৪টি কোণ রূপান্তরকারী',
    },
  },
  {
    id: 'time',
    label: { en: 'Time', ur: 'وقت', hi: 'समय', ar: 'الوقت', bn: 'সময়' },
    shortDesc: {
      en: 'All 132 exact nanosecond, microsecond, second, minute, hour, day, week, month, year, decade, and century converters',
      ur: 'وقت کی تمام 132 نینو سیکنڈ، سیکنڈ، منٹ، گھنٹے، دن، مہینے اور سال تبدیلیاں',
      hi: 'नैनोसेकंड से शताब्दी तक सभी 132 सटीक समय कन्वर्टर',
      ar: 'جميع محولات الوقت الـ 132 من النانو ثانية إلى القرن بدقة',
      bn: 'ন্যানোসেকেন্ড থেকে শতাব্দী পর্যন্ত সব ১৩২টি সঠিক সময় রূপান্তরকারী',
    },
  },
  {
    id: 'pressure',
    label: { en: 'Pressure', ur: 'دباؤ', hi: 'दबाव', ar: 'الضغط', bn: 'চাপ' },
    shortDesc: {
      en: 'All 132 exact Pascal, Kilopascal, Megapascal, Bar, Millibar, hPa, Atmosphere, PSI, Torr, mmHg, inHg, and kg/cm² converters',
      ur: 'دباؤ کی تمام 132 پاسکل، بار، ایٹموسفیئر، PSI، Torr، mmHg اور inHg تبدیلیاں',
      hi: 'पास्कल, बार, PSI, Torr, mmHg और atm के सभी 132 सटीक दबाव कन्वर्टर',
      ar: 'جميع محولات الضغط الـ 132 بالباسكال والبار و PSI والضغط الجوي',
      bn: 'প্যাসকেল, বার, PSI, Torr, mmHg এবং atm-এর সব ১৩২টি চাপ রূপান্তরকারী',
    },
  },
  {
    id: 'mass-weight',
    label: { en: 'Mass & Weight', ur: 'کمیت اور وزن', hi: 'द्रव्यमान और भार', ar: 'الكتلة والوزن', bn: 'ভর ও ওজন' },
    shortDesc: {
      en: 'All 132 exact kilogram, gram, milligram, tonne, UK ton, US ton, pound, ounce, troy ounce, stone, carat, and AMU converters',
      ur: 'وزن اور کمیت کی تمام 132 کلوگرام، گرام، ٹن، پاؤنڈ، اونس، اسٹون اور قیراط تبدیلیاں',
      hi: 'किलोग्राम, ग्राम, पाउंड, औंस, टन और कैरेट के सभी 132 भार कन्वर्टर',
      ar: 'جميع محولات الكتلة والوزن الـ 132 بالكيلوغرام والغرام والرطل والأونصة',
      bn: 'কিলোগ্রাম, গ্রাম, পাউন্ড, আউন্স, টন ও ক্যারেটের সব ১৩২টি ভর ও ওজন রূপান্তরকারী',
    },
  },
  {
    id: 'energy',
    label: { en: 'Energy', ur: 'توانائی', hi: 'ऊर्जा', ar: 'الطاقة', bn: 'শক্তি (এনার্জি)' },
    shortDesc: {
      en: 'All 132 exact Joule, Kilojoule, Calorie, Kilocalorie, BTU, Foot Pound, Erg, eV, Watt Hour, kWh, Therm, and Ton TNT converters',
      ur: 'توانائی کی تمام 132 جول، کیلوری، BTU، واٹ گھنٹہ، kWh، تھرم اور الیکٹران وولٹ تبدیلیاں',
      hi: 'जूल, कैलोरी, BTU, kWh और इलेक्ट्रॉन-वोल्ट के सभी 132 ऊर्जा कन्वर्टर',
      ar: 'جميع محولات الطاقة الـ 132 بالجول والسعرة و BTU والكيلوواط ساعة',
      bn: 'জুল, ক্যালোরি, BTU, kWh ও ইলেকট্রন-ভোল্টের সব ১৩২টি শক্তি রূপান্তরকারী',
    },
  },
  {
    id: 'data-storage',
    label: { en: 'Data Storage', ur: 'ڈیٹا اسٹوریج', hi: 'डेटा संग्रहण', ar: 'تخزين البيانات', bn: 'ডেটা স্টোরেজ' },
    shortDesc: {
      en: 'All 132 exact Decimal SI (KB–EB, powers of 1000) and Binary IEC (KiB–TiB, powers of 1024) data storage converters',
      ur: 'ڈیٹا اسٹوریج کی تمام 132 اعشاری (KB–EB) اور بائنری (KiB–TiB) تبدیلیاں',
      hi: 'दशमलव SI (KB–EB) और बाइनरी IEC (KiB–TiB) के सभी 132 स्टोरेज कन्वर्टर',
      ar: 'جميع محولات سعة التخزين الـ 132 العشرية (KB–EB) والثنائية (KiB–TiB)',
      bn: 'দশমিক SI (KB–EB) এবং বাইনারি IEC (KiB–TiB)-এর সব ১৩২টি স্টোরেজ রূপান্তরকারী',
    },
  },
  {
    id: 'speed',
    label: { en: 'Speed', ur: 'رفتار اور پیس', hi: 'गति और रफ़्तार', ar: 'السرعة والوتيرة', bn: 'গতি ও পেস' },
    shortDesc: {
      en: 'All 90 exact speed & reciprocal running pace converters across m/s, km/h, mph, ft/s, knots, Mach, speed of light, min/km, min/mile & cm/s',
      ur: 'رفتار اور پیس کی تمام 90 درست تبدیلیاں بشمول km/h، mph، m/s، ناٹس، ماک، روشنی کی رفتار اور منٹ فی کلومیٹر',
      hi: 'm/s, km/h, mph, नॉट्स, मैक व रनिंग पेस के सभी 90 गति कन्वर्टर',
      ar: 'جميع محولات السرعة والوتيرة الـ 90 عبر م/ث وكم/س وميل/س والعقدة والماخ',
      bn: 'm/s, km/h, mph, নট, ম্যাক এবং রানিং পেসসহ সব ৯০টি গতি রূপান্তরকারী',
    },
  },
  {
    id: 'power',
    label: { en: 'Power', ur: 'پاور (طاقت)', hi: 'शक्ति (Power)', ar: 'القدرة', bn: 'ক্ষমতা (পাওয়ার)' },
    shortDesc: {
      en: 'All 90 exact Watt, Kilowatt, Megawatt, Horsepower, Metric Horsepower (PS), BTU/h, cal/s, erg/s, ft·lb/s, and Ton of Refrigeration converters',
      ur: 'پاور کی تمام 90 واٹ، کلو واٹ، میگا واٹ، ہارس پاور، میٹرک ہارس پاور، BTU/h اور ٹن آف ریفریجریشن تبدیلیاں',
      hi: 'वाट, किलोवाट, हॉर्सपावर, PS और BTU/h के सभी 90 सटीक शक्ति कन्वर्टर',
      ar: 'جميع محولات القدرة الـ 90 بالواط والكيلوواط والحصان و BTU/ساعة',
      bn: 'ওয়াট, কিলোওয়াট, হর্সপাওয়ার, PS ও BTU/h-এর সব ৯০টি ক্ষমতা রূপান্তরকারী',
    },
  },
  {
    id: 'area',
    label: { en: 'Area', ur: 'رقبہ', hi: 'क्षेत्रफल', ar: 'المساحة', bn: 'ক্ষেত্রফল' },
    shortDesc: {
      en: 'All 90 exact Square Meter, Square Kilometer, Square Centimeter, Square Millimeter, Square Mile, Square Yard, Square Foot, Square Inch, Acre, and Hectare converters',
      ur: 'رقبے کی تمام 90 مربع میٹر، مربع کلومیٹر، مربع فٹ، مربع گز، مربع میل، ایکڑ اور ہیکٹر تبدیلیاں',
      hi: 'वर्ग मीटर, वर्ग फुट, एकड़ और हेक्टेयर के सभी 90 सटीक क्षेत्रफल कन्वर्टर',
      ar: 'جميع محولات المساحة الـ 90 بالمتر المربع والقدم المربع والفدان والهكتار',
      bn: 'বর্গমিটার, বর্গফুট, একর ও হেক্টরের সব ৯০টি সঠিক ক্ষেত্রফল রূপান্তরকারী',
    },
  },
  {
    id: 'torque',
    label: { en: 'Torque', ur: 'ٹর্ক (گھماؤ)', hi: 'टॉर्क', ar: 'عزم الدوران', bn: 'টর্ক' },
    shortDesc: {
      en: 'All 90 exact Newton Meter, Kilonewton Meter, Millinewton Meter, Dyne Centimeter, Kilogram Meter, Gram Centimeter, Kilogram Centimeter, Foot Pound, Inch Pound, and Ounce Inch asymmetric converters',
      ur: 'ٹর্ক کی تمام 90 درست نیوٹن میٹر، کلو نیوٹن میٹر، کلوگرام میٹر، فٹ پاؤنڈ اور انچ پاؤنڈ تبدیلیاں',
      hi: 'न्यूटन मीटर, किलोग्राम मीटर व फुट पाउंड के सभी 90 सटीक टॉर्क कन्वर्टर',
      ar: 'جميع محولات عزم الدوران الـ 90 بنيوتن متر ورطل قدم وبوصة أونصة',
      bn: 'নিউটন মিটার, কিলোগ্রাম মিটার ও ফুট পাউন্ডের সব ৯০টি টর্ক রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-torque',
    label: { en: 'Unit Conversion — Torque', ur: 'یونٹ تبدیلی — ٹرک', hi: 'यूनिट रूपांतरण — टॉर्क', ar: 'تحويل الوحدات — عزم الدوران', bn: 'একক রূপান্তর — টর্ক' },
    shortDesc: {
      en: 'All 56 exact full-matrix torque converters across Newton Meter, Kilonewton Meter, Kilogram Force Meter, Foot Pound, Pound Foot, Pound Inch, Ounce Inch & Dyne Centimeter',
      ur: 'نیوٹن میٹر، کلو نیوٹن میٹر، کلوگرام فورس میٹر، فٹ پاؤنڈ، پاؤنڈ انچ، اونس انچ اور ڈائن سینٹی میٹر کی تمام 56 مکمل تبدیلیاں',
      hi: 'न्यूटन मीटर, फुट पाउंड व पाउंड इंच के सभी 56 पूर्ण-मैट्रिक्स टॉर्क कन्वर्टर',
      ar: 'جميع محولات عزم الدوران الكاملة الـ 56 من نيوتن متر إلى رطل بوصة',
      bn: 'নিউটন মিটার, ফুট পাউন্ড ও পাউন্ড ইঞ্চির পূর্ণ-ম্যাট্রিক্স ৫৬টি টর্ক রূপান্তরকারী',
    },
  },
  {
    id: 'luminance',
    label: { en: 'Luminance Conversion', ur: 'چمک (Luminance)', hi: 'प्रदीप्ति रूपांतरण', ar: 'تحويل النصوع (السطوع)', bn: 'দীপ্তি রূপান্তর' },
    shortDesc: {
      en: 'All 78 exact luminance converters across Candela/m², Nit, Candela/cm², Candela/ft², Stilb, Lambert, Foot-lambert, Apostilb, Millilambert & Microlambert',
      ur: 'کینڈیلا فی مربع میٹر، نٹ، اسٹلب، لیمبرٹ، فٹ لیمبرٹ، اپوسٹلب، ملی لیمبرٹ اور مائیکرو لیمبرٹ کی 78 درست تبدیلیاں',
      hi: 'कैंडेला/वर्ग मीटर, निट, स्टिल्ब और लैम्बर्ट के सभी 78 प्रदीप्ति कन्वर्टर',
      ar: 'جميع محولات السطوع الـ 78 عبر كانديلا/م² ونت ولامبرت وستيلب',
      bn: 'ক্যান্ডেলা/মি², নিট, স্টিল্ব ও ল্যাম্বার্টের সব ৭৮টি দীপ্তি রূপান্তরকারী',
    },
  },
  {
    id: 'time-zone',
    label: { en: 'Time Zone Conversion', ur: 'ٹائم زون (وقت) کنورٹرز', hi: 'समय क्षेत्र रूपांतरण', ar: 'تحويل المناطق الزمنية', bn: 'সময় অঞ্চল রূপান্তর' },
    shortDesc: {
      en: 'All 76 DST-aware city time converters connecting 16 global cities with New York, London, Dubai, and Karachi hubs',
      ur: 'نیو یارک، لندن، دبئی اور کراچی ہبز کے ساتھ 16 عالمی شہروں کے 76 درست DST ٹائم زون کنورٹرز',
      hi: 'न्यूयॉर्क, लंदन, दुबई व कराची सहित 16 शहरों के सभी 76 समय क्षेत्र कन्वर्टर',
      ar: 'جميع محولات الوقت بين المدن الـ 76 مراعية للتوقيت الصيفي لـ 16 مدينة',
      bn: 'নিউ ইয়র্ক, লন্ডন, দুবাই ও করাচি হাবের সাথে ১৬টি শহরের DST-সচেতন ৭৬টি সময় অঞ্চল রূপান্তরকারী',
    },
  },
  {
    id: 'currency',
    label: { en: 'Currency Conversion', ur: 'کرنسی (زرمبادلہ) کنورٹرز', hi: 'मुद्रा रूपांतरण', ar: 'تحويل العملات', bn: 'মুদ্রা রূপান্তর' },
    shortDesc: {
      en: 'All 74 live-rate USD & PKR hub currency converters across 20 global currencies with daily browser caching and manual override',
      ur: '20 عالمی کرنسیوں کے لیے روزانہ اپڈیٹ ہونے والے لائیو ریٹ اور دستی ریٹ کے ساتھ 74 USD اور PKR کرنسی کنورٹرز',
      hi: '20 वैश्विक मुद्राओं के लिए दैनिक कैश और मैनुअल दर सहित 74 मुद्रा कन्वर्टर',
      ar: 'جميع محولات العملات الـ 74 لـ 20 عملة عالمية مع أسعار يومية وإدخال يدوي',
      bn: '২০টি বৈশ্বিক মুদ্রার জন্য দৈনিক ব্রাউজার ক্যাশ ও ম্যানুয়াল রেটসহ ৭৪টি মুদ্রা রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-paper-size',
    label: { en: 'Unit Conversion — Paper Size', ur: 'یونٹ تبدیلی — کاغذ کا سائز', hi: 'यूनिट रूपांतरण — कागज़ का आकार', ar: 'تحويل الوحدات — مقاسات الورق', bn: 'একক রূপান্তর — কাগজের মাপ' },
    shortDesc: {
      en: 'All 72 full-matrix paper size area converters across A0, A1, A2, A3, A4, A5, Letter, Legal & Tabloid with mm and inch dimensions',
      ur: 'A0 سے A5، لیٹر، لیگل اور ٹیبلائڈ کاغذی سائز کے رقبے اور پیمائش کی تمام 72 مکمل تبدیلیاں',
      hi: 'A0–A5, Letter, Legal व Tabloid के मिमी/इंच आयामों सहित सभी 72 पेपर साइज कन्वर्टर',
      ar: 'جميع محولات مقاسات الورق الـ 72 عبر A0–A5 و Letter و Legal و Tabloid',
      bn: 'মিমি ও ইঞ্চি মাপসহ A0–A5, Letter, Legal ও Tabloid-এর ৭২টি কাগজের মাপ রূপান্তরকারী',
    },
  },
  {
    id: 'electric-current',
    label: { en: 'Electric Current Conversion', ur: 'برقی رو (Electric Current)', hi: 'विद्युत धारा रूपांतरण', ar: 'تحويل التيار الكهربائي', bn: 'বৈদ্যুতিক প্রবাহ রূপান্তর' },
    shortDesc: {
      en: 'All 70 asymmetric electric current converters across Ampere, Milliampere, Microampere, Nanoampere, Kiloampere, Abampere, Biot, Statampere, Franklin/s & Gilbert',
      ur: 'ایمپیئر، ملی ایمپیئر، مائیکرو ایمپیئر، نینو ایمپیئر، کلو ایمپیئر، بایوٹ، اسٹیٹ ایمپیئر اور گلبرٹ کی 70 تبدیلیاں',
      hi: 'एम्पीयर, मिलीएम्पीयर, माइक्रोएम्पीयर व बायोट के सभी 70 विद्युत धारा कन्वर्टर',
      ar: 'جميع محولات التيار الكهربائي الـ 70 بالأمبير والملي أمبير والميكرو أمبير',
      bn: 'অ্যাম্পিয়ার, মিলিঅ্যাম্পিয়ার, মাইক্রোঅ্যাম্পিয়ার ও বায়টের সব ৭০টি বৈদ্যুতিক প্রবাহ রূপান্তরকারী',
    },
  },
  {
    id: 'data-format',
    label: { en: 'Data Format Conversion', ur: 'ڈیٹا فارمیٹ تبدیلی', hi: 'डेटा फ़ॉर्मेट रूपांतरण', ar: 'تحويل صيغ البيانات', bn: 'ডেটা ফরম্যাট রূপান্তর' },
    shortDesc: {
      en: 'All 90 full-matrix data format converters across JSON, CSV, TSV, XML, YAML, TOML, SQL, HTML, Markdown & TXT with local file upload and download',
      ur: 'JSON، CSV، TSV، XML، YAML، TOML، SQL، HTML، Markdown اور TXT کے درمیان تمام 90 مکمل کنورٹرز مقامی فائل اپلوڈ اور ڈاؤن لوڈ کے ساتھ',
      hi: 'JSON, CSV, TSV, XML, YAML, TOML, SQL, HTML व Markdown के सभी 90 फ़ॉर्मेट कन्वर्टर',
      ar: 'جميع محولات صيغ البيانات الـ 90 عبر JSON و CSV و XML و YAML و SQL و Markdown',
      bn: 'স্থানীয় ফাইল ইনপুট ও ডাউনলোডসহ JSON, CSV, XML, YAML, SQL ও Markdown-এর ৯০টি রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-frequency',
    label: { en: 'Unit Conversion — Frequency', ur: 'یونٹ تبدیلی — تعدد (Frequency)', hi: 'यूनिट रूपांतरण — आवृत्ति', ar: 'تحويل الوحدات — التردد', bn: 'একক রূপান্তর — কম্পাঙ্ক' },
    shortDesc: {
      en: 'All 56 exact frequency & angular-frequency converters across Hertz, Kilohertz, Megahertz, Gigahertz, Terahertz, RPM, Radians per Second & Degrees per Second',
      ur: 'ہرٹز، کلو ہرٹز، میگا ہرٹز، گیگا ہرٹز، ٹیرا ہرٹز، RPM، ریڈین فی سیکنڈ اور ڈگری فی سیکنڈ کی تمام 56 مکمل تبدیلیاں',
      hi: 'हर्ट्ज़, किलोहर्ट्ज़, मेगाहर्ट्ज़, गीगाहर्ट्ज़ और RPM के सभी 56 आवृत्ति कन्वर्टर',
      ar: 'جميع محولات التردد الـ 56 بالهرتز والكيلوهرتز والميغاهرتز و RPM',
      bn: 'হার্টজ, কিলোহার্টজ, মেগাহার্টজ, গিগাহার্টজ ও RPM-এর সব ৫৬টি কম্পাঙ্ক রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-temperature',
    label: { en: 'Unit Conversion — Temperature', ur: 'یونٹ تبدیلی — درجہ حرارت (Temperature)', hi: 'यूनिट रूपांतरण — तापमान', ar: 'تحويل الوحدات — درجة الحرارة', bn: 'একক রূপান্তর — তাপমাত্রা' },
    shortDesc: {
      en: 'All 56 formula-mode temperature converters across Celsius, Fahrenheit, Kelvin, Rankine, Reaumur, Delisle, Newton & Romer',
      ur: 'سیلسیئس، فارن ہائیٹ، کیلون، رینکائن، ریومور، ڈیلائل، نیوٹن اور رومر کے تمام 56 فارمولا کنورٹرز',
      hi: 'सेल्सियस, फ़ारेनहाइट, केल्विन और रैंकिन के सभी 56 तापमान कन्वर्टर',
      ar: 'جميع محولات درجة الحرارة الـ 56 بين المئوية والفهرنهايت والكلفن ورانكين',
      bn: 'সেলসিয়াস, ফারেনহাইট, কেলভিন ও র‍্যাংকিনের ফর্মুলা-ভিত্তিক ৫৬টি তাপমাত্রা রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-force',
    label: { en: 'Unit Conversion — Force', ur: 'یونٹ تبدیلی — قوت (Force)', hi: 'यूनिट रूपांतरण — बल (Force)', ar: 'تحويل الوحدات — القوة', bn: 'একক রূপান্তর — বল (ফোর্স)' },
    shortDesc: {
      en: 'All 56 exact force converters across Newton, Kilonewton, Dyne, Pound Force, Ounce Force, Poundal, Kilogram Force & Ton Force (metric tonne-force)',
      ur: 'نیوٹن، کلو نیوٹن، ڈائن، پاؤنڈ فورس، اونس فورس، پاؤنڈل، کلوگرام فورس اور ٹن فورس کی تمام 56 مکمل تبدیلیاں',
      hi: 'न्यूटन, किलोन्यूटन, डाइन और पाउंड फ़ोर्स के सभी 56 बल कन्वर्टर',
      ar: 'جميع محولات القوة الـ 56 بالنيوتن والكيلونيوتن والداين وقوة الرطل',
      bn: 'নিউটন, কিলোনিউটন, ডাইন ও পাউন্ড ফোর্সের সব ৫৬টি বল রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-density',
    label: { en: 'Unit Conversion — Density', ur: 'یونٹ تبدیلی — کثافت (Density)', hi: 'यूनिट रूपांतरण — घनत्व (Density)', ar: 'تحويل الوحدات — الكثافة', bn: 'একক রূপান্তর — ঘনত্ব' },
    shortDesc: {
      en: 'All 56 exact density converters across kg/m³, g/cm³, g/L, kg/L, lb/ft³, lb/gal (US gallon), oz/in³ & imperial slug/ft³',
      ur: 'کلوگرام/مکعب میٹر، گرام/مکعب سینٹی میٹر، گرام/لیٹر، کلوگرام/لیٹر، پاؤنڈ/مکعب فٹ، پاؤنڈ/امریکی گیلن، اونس/مکعب انچ اور سلگ/مکعب فٹ کی تمام 56 تبدیلیاں',
      hi: 'kg/m³, g/cm³, g/L, kg/L व lb/ft³ के सभी 56 सटीक घनत्व कन्वर्टर',
      ar: 'جميع محولات الكثافة الـ 56 عبر كغ/م³ وغ/سم³ وغ/لتر ورطل/قدم³',
      bn: 'kg/m³, g/cm³, g/L, kg/L ও lb/ft³-এর সব ৫৬টি ঘনত্ব রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-flow-rate',
    label: { en: 'Unit Conversion — Flow Rate', ur: 'یونٹ تبدیلی — فلو ریٹ (Flow Rate)', hi: 'यूनिट रूपांतरण — प्रवाह दर (Flow Rate)', ar: 'تحويل الوحدات — معدل التدفق', bn: 'একক রূপান্তর — প্রবাহ হার' },
    shortDesc: {
      en: 'All 56 exact flow rate converters across Cubic Meters per Second, Liters per Second, Liters per Minute, Milliliters per Second, Cubic Feet per Second, Cubic Feet per Minute, Gallons per Minute & Barrels per Day',
      ur: 'مکعب میٹر فی سیکنڈ، لیٹر فی سیکنڈ، لیٹر فی منٹ، ملی لیٹر فی سیکنڈ، مکعب فٹ فی سیکنڈ، مکعب فٹ فی منٹ، گیلن فی منٹ اور بیرل فی دن کی تمام 56 مکمل تبدیلیاں',
      hi: 'घन मीटर/सेकंड, लीटर/सेकंड, GPM और बैरल/दिन के सभी 56 प्रवाह दर कन्वर्टर',
      ar: 'جميع محولات معدل التدفق الـ 56 بالمتر المكعب/ث واللتر/ث والغالون/دقيقة والبرميل/يوم',
      bn: 'ঘনমিটার/সেকেন্ড, লিটার/সেকেন্ড, GPM ও ব্যারেল/দিনের সব ৫৬টি প্রবাহ হার রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-screen-size',
    label: { en: 'Unit Conversion — Screen Size', ur: 'یونٹ تبدیلی — اسکرین سائز (Screen Size)', hi: 'यूनिट रूपांतरण — स्क्रीन साइज (Screen Size)', ar: 'تحويل الوحدات — حجم الشاشة', bn: 'একক রূপান্তর — স্ক্রিন সাইজ' },
    shortDesc: {
      en: 'All 42 screen size & CSS/typographic unit converters across Inches, Centimeters, Pixels, Points, Picas, Em & Rem (stated 96 DPI & 16px root font size; relative units noted)',
      ur: 'انچ، سینٹی میٹر، پکسل، پوائنٹ، پائیکا، Em اور Rem کی تمام 42 اسکرین سائز و CSS تبدیلیاں (96 DPI اور 16px روٹ فونٹ سائز کے معیار کے مطابق)',
      hi: 'इंच, सेमी, पिक्सेल, पॉइंट, पाइका, Em और Rem के सभी 42 स्क्रीन साइज कन्वर्टर (96 DPI और 16px रूट फ़ॉन्ट साइज)',
      ar: 'جميع محولات حجم الشاشة الـ 42 عبر البوصة والسم والبكسل والنقطة والبايكا وEm وRem',
      bn: 'ইঞ্চি, সেমি, পিক্সেল, পয়েন্ট, পাইকা, Em ও Rem-এর সব ৪২টি স্ক্রিন সাইজ রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-acceleration',
    label: { en: 'Unit Conversion — Acceleration', ur: 'یونٹ تبدیلی — اسراع (Acceleration)', hi: 'यूनिट रूपांतरण — त्वरण (Acceleration)', ar: 'تحويل الوحدات — التسارع', bn: 'একক রূপান্তর — ত্বরণ' },
    shortDesc: {
      en: 'All 30 exact acceleration converters across Meters per Second Squared, Feet per Second Squared, g-force, Gal, Kilometers per Hour per Second & Miles per Hour per Second',
      ur: 'میٹر فی سیکنڈ مربع، فٹ فی سیکنڈ مربع، g-force، Gal، کلومیٹر/گھنٹہ/سیکنڈ اور میل/گھنٹہ/سیکنڈ کی تمام 30 درست تبدیلیاں',
      hi: 'm/s², ft/s², g-force, Gal, km/h/s और mph/s के सभी 30 सटीक त्वरण कन्वर्टर',
      ar: 'جميع محولات التسارع الـ 30 بالمتر/ث² والقدم/ث² وقوة الجاذبية g والغال',
      bn: 'm/s², ft/s², g-force, Gal, km/h/s ও mph/s-এর সব ৩০টি ত্বরণ রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-capacitance',
    label: { en: 'Unit Conversion — Capacitance', ur: 'یونٹ تبدیلی — گنجائشِ برقی (Capacitance)', hi: 'यूनिट रूपांतरण — धारिता (Capacitance)', ar: 'تحويل الوحدات — السعة الكهربائية', bn: 'একক রূপান্তর — ধারকত্ব (Capacitance)' },
    shortDesc: {
      en: 'All 30 exact capacitance converters across Farad, Millifarad, Microfarad, Nanofarad, Picofarad & Abfarad',
      ur: 'فیرڈ، ملی فیرڈ، مائیکرو فیرڈ، نینو فیرڈ، پیکو فیرڈ اور اب فیرڈ کی تمام 30 درست تبدیلیاں',
      hi: 'फ़ैरड, मिलीफ़ैरड, माइक्रोफ़ैरड, नैनोफ़ैरड, पिकोफ़ैरड और अबफ़ैरड के सभी 30 सटीक धारिता कन्वर्टर',
      ar: 'جميع محولات السعة الكهربائية الـ 30 عبر الفاراد والملي فاراد والميكرو فاراد والنانو فاراد والبيكو فاراد والأب فاراد',
      bn: 'ফ্যারাড, মিলিফ্যারাড, মাইক্রোফ্যারাড, ন্যানোফ্যারাড, পিকোফ্যারাড ও অ্যাবফ্যারাডের সব ৩০টি সঠিক ধারকত্ব রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-dynamic-viscosity',
    label: { en: 'Unit Conversion — Dynamic Viscosity', ur: 'یونٹ تبدیلی — حرکی لزوجت (Dynamic Viscosity)', hi: 'यूनिट रूपांतरण — गतिक श्यानता (Dynamic Viscosity)', ar: 'تحويل الوحدات — اللزوجة الديناميكية', bn: 'একক রূপান্তর — গতিশীল সান্দ্রতা (Dynamic Viscosity)' },
    shortDesc: {
      en: 'All 30 exact dynamic viscosity converters across Pascal Second, Millipascal Second, Centipoise, Poise, Pound per Foot Second & Poundal Second per sq ft',
      ur: 'پاسکل سیکنڈ، ملی پاسکل سیکنڈ، سینٹی پوائز، پوائز، پاؤنڈ فی فٹ سیکنڈ اور پاؤنڈل سیکنڈ فی مربع فٹ کی تمام 30 درست تبدیلیاں',
      hi: 'पास्कल सेकंड, मिलीपास्कल सेकंड, सेंटीपॉइज़, पॉइज़, पाउंड/फ़ुट·सेकंड और पाउंडैल·सेकंड/वर्ग फ़ुट के सभी 30 गतिक श्यानता कन्वर्टर',
      ar: 'جميع محولات اللزوجة الديناميكية الـ 30 عبر باسكال ثانية وملي باسكال ثانية وسنتي بواز وبواز ورطل/قدم·ثانية',
      bn: 'প্যাসকেল সেকেন্ড, মিলিপ্যাসকেল সেকেন্ড, সেন্টিপয়েজ, পয়েজ, পাউন্ড/ফুট·সেকেন্ড ও পাউন্ডাল·সেকেন্ড/বর্গফুটের সব ৩০টি সান্দ্রতা রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-electric-charge',
    label: { en: 'Unit Conversion — Electric Charge', ur: 'یونٹ تبدیلی — برقی چارج (Electric Charge)', hi: 'यूनिट रूपांतरण — विद्युत आवेश (Electric Charge)', ar: 'تحويل الوحدات — الشحنة الكهربائية', bn: 'একক রূপান্তর — বৈদ্যুতিক আধান (Electric Charge)' },
    shortDesc: {
      en: 'All 30 exact electric charge converters across Coulomb, Millicoulomb, Microcoulomb, Ampere Hour, Milliampere Hour & Franklin (statcoulomb)',
      ur: 'کولمب، ملی کولمب، مائیکرو کولمب، ایمپیئر آور، ملی ایمپیئر آور اور فرینکلن (statcoulomb) کی تمام 30 درست تبدیلیاں',
      hi: 'कूलॉम, मिलीकूलॉम, माइक्रोकूलॉम, एम्पीयर आवर, मिलीएम्पीयर आवर और फ्रैंकलिन के सभी 30 विद्युत आवेश कन्वर्टर',
      ar: 'جميع محولات الشحنة الكهربائية الـ 30 عبر الكولوم والملي كولوم والميكرو كولوم والأمبير ساعة والفرنكلين',
      bn: 'কুলম্ব, মিলিকুলম্ব, মাইক্রোকুলম্ব, অ্যাম্পিয়ার আওয়ার, মিলিঅ্যাম্পিয়ার আওয়ার ও ফ্রাঙ্কলিনের সব ৩০টি আধান রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-magnetic-flux',
    label: { en: 'Unit Conversion — Magnetic Flux', ur: 'یونٹ تبدیلی — مقناطیسی فلکس (Magnetic Flux)', hi: 'यूनिट रूपांतरण — चुंबकीय फ्लक्स (Magnetic Flux)', ar: 'تحويل الوحدات — التدفق المغناطيسي', bn: 'একক রূপান্তর — চৌম্বক ফ্লাক্স (Magnetic Flux)' },
    shortDesc: {
      en: 'All 30 exact magnetic flux converters across Weber, Milliweber, Maxwell, Volt Second, Tesla sq Meter & Gauss sq cm',
      ur: 'ویبر، ملی ویبر، میکسویل، وولٹ سیکنڈ، ٹیسلا مربع میٹر اور گاس مربع سینٹی میٹر کی تمام 30 درست تبدیلیاں',
      hi: 'वेबर, मिलीवेबर, मैक्सवेल, वोल्ट सेकंड, टेस्ला वर्ग मीटर और गॉस वर्ग सेमी के सभी 30 चुंबकीय फ्लक्स कन्वर्टर',
      ar: 'جميع محولات التدفق المغناطيسي الـ 30 عبر الويبر والملي ويبر والماكسويل والفولت ثانية والتسلا·م²',
      bn: 'ওয়েবার, মিলিওয়েবার, ম্যাক্সওয়েল, ভোল্ট সেকেন্ড, টেসলা বর্গমিটার ও গাউস বর্গসেমির সব ৩০টি ফ্লাক্স রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-mass-flow-rate',
    label: { en: 'Unit Conversion — Mass Flow Rate', ur: 'یونٹ تبدیلی — کمیت بہاؤ کی شرح (Mass Flow Rate)', hi: 'यूनिट रूपांतरण — द्रव्यमान प्रवाह दर (Mass Flow Rate)', ar: 'تحويل الوحدات — معدل التدفق الكتلي', bn: 'একক রূপান্তর — ভর প্রবাহের হার (Mass Flow Rate)' },
    shortDesc: {
      en: 'All 30 exact mass flow rate converters across kg per Second, g per Second, lb per Second, Tonnes per Hour, kg per Hour & lb per Hour',
      ur: 'کلوگرام فی سیکنڈ، گرام فی سیکنڈ، پاؤنڈ فی سیکنڈ، ٹن فی گھنٹہ، کلوگرام فی گھنٹہ اور پاؤنڈ فی گھنٹہ کی تمام 30 درست تبدیلیاں',
      hi: 'किग्रा/सेकंड, ग्राम/सेकंड, पाउंड/सेकंड, टन/घंटा, किग्रा/घंटा और पाउंड/घंटा के सभी 30 द्रव्यमान प्रवाह दर कन्वर्टर',
      ar: 'جميع محولات معدل التدفق الكتلي الـ 30 عبر كغم/ثانية وغم/ثانية ورطل/ثانية وطن/ساعة وكغم/ساعة ورطل/ساعة',
      bn: 'কেজি/সেকেন্ড, গ্রাম/সেকেন্ড, পাউন্ড/সেকেন্ড, টন/ঘণ্টা, কেজি/ঘণ্টা ও পাউন্ড/ঘণ্টার সব ৩০টি ভর প্রবাহ রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-electric-voltage',
    label: { en: 'Unit Conversion — Electric Voltage', ur: 'یونٹ تبدیلی — برقی وولٹیج (Electric Voltage)', hi: 'यूनिट रूपांतरण — विद्युत वोल्टेज (Electric Voltage)', ar: 'تحويل الوحدات — الجهد الكهربائي', bn: 'একক রূপান্তর — বৈদ্যুতিক ভোল্টেজ (Electric Voltage)' },
    shortDesc: {
      en: 'All 30 exact electric voltage converters across Volt, Millivolt, Microvolt, Kilovolt, Megavolt & Abvolt',
      ur: 'وولٹ، ملی وولٹ، مائیکرو وولٹ، کلو وولٹ، میگا وولٹ اور ایب وولٹ کی تمام 30 درست تبدیلیاں',
      hi: 'वोल्ट, मिलीवोल्ट, माइक्रोवोल्ट, किलोवोल्ट, मेगावोल्ट और एबवोल्ट के सभी 30 विद्युत वोल्टेज कन्वर्टर',
      ar: 'جميع محولات الجهد الكهربائي الـ 30 عبر الفولت والملي فولت والميكرو فولت والكيلو فولت والميغا فولت والأبفولت',
      bn: 'ভোল্ট, মিলিভোল্ট, মাইক্রোভোল্ট, কিলোভোল্ট, মেগাভোল্ট ও অ্যাবভোল্টের সব ৩০টি ভোল্টেজ রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-molar-amount',
    label: { en: 'Unit Conversion — Molar Amount', ur: 'یونٹ تبدیلی — مولر مقدار (Molar Amount)', hi: 'यूनिट रूपांतरण — मोलर मात्रा (Molar Amount)', ar: 'تحويل الوحدات — الكمية المولية', bn: 'একক রূপান্তর — মোলার পরিমাণ (Molar Amount)' },
    shortDesc: {
      en: 'All 30 exact molar amount converters across Mole, Millimole, Micromole, Kilomole, Pound Mole & Gram Mole',
      ur: 'مول، ملی مول، مائیکرو مول، کلو مول، پاؤنڈ مول اور گرام مول کی تمام 30 درست تبدیلیاں',
      hi: 'मोल, मिलीमोल, माइक्रोमोल, किलोमोल, पाउंड मोल और ग्राम मोल के सभी 30 मोलर मात्रा कन्वर्टर',
      ar: 'جميع محولات الكمية المولية الـ 30 عبر المول والملي مول والميكرو مول والكيلو مول وباوند مول وغرام مول',
      bn: 'মোল, মিলিমোল, মাইক্রোমোল, কিলোমোল, পাউন্ড মোল ও গ্রাম মোলের সব ৩০টি মোলার পরিমাণ রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-radiation-dose',
    label: { en: 'Unit Conversion — Radiation Dose', ur: 'یونٹ تبدیلی — تابکاری خوراک (Radiation Dose)', hi: 'यूनिट रूपांतरण — विकिरण खुराक (Radiation Dose)', ar: 'تحويل الوحدات — جرعة الإشعاع', bn: 'একক রূপান্তর — বিকিরণ মাত্রা (Radiation Dose)' },
    shortDesc: {
      en: 'All 30 exact radiation dose converters across Gray, Milligray, Sievert, Millisievert, Rad & Rem',
      ur: 'گرے، ملی گرے، سیورٹ، ملی سیورٹ، ریڈ اور ریم کی تمام 30 درست تبدیلیاں',
      hi: 'ग्रे, मिलीग्रे, सीवर्ट, मिलीसीवर्ट, रेड और रेम के सभी 30 विकिरण खुराक कन्वर्टर',
      ar: 'جميع محولات جرعة الإشعاع الـ 30 عبر الغراي والملي غراي والسيفرت والملي سيفرت والراد والريم',
      bn: 'গ্রে, মিলিগ্রে, সিভার্ট, মিলিসিভার্ট, র‍্যাড ও রেমের সব ৩০টি বিকিরণ মাত্রা রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-typography',
    label: { en: 'Unit Conversion — Typography', ur: 'یونٹ تبدیلی — ٹائپوگرافی (Typography)', hi: 'यूनिट रूपांतरण — टाइपोग्राफी (Typography)', ar: 'تحويل الوحدات — الطباعة', bn: 'একক রূপান্তর — টাইপোগ্রাফি (Typography)' },
    shortDesc: {
      en: 'All 30 exact typography converters across Point, Pixel, Pica, Em, Rem & Percent',
      ur: 'پوائنٹ، پکسل، پائیکا، ایم، ریم اور فیصد کی تمام 30 درست تبدیلیاں',
      hi: 'पॉइंट, पिक्सेल, पिका, एम, रेम और प्रतिशत के सभी 30 टाइपोग्राफी कन्वर्टर',
      ar: 'جميع محولات الطباعة الـ 30 عبر النقطة والبكسل والبايكا والإم والريم والنسبة المئوية',
      bn: 'পয়েন্ট, পিক্সেল, পাইকা, এম, রেম ও শতাংশের সব ৩০টি টাইপোগ্রাফি রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-fuel-economy',
    label: { en: 'Unit Conversion — Fuel Economy', ur: 'یونٹ تبدیلی — ایندھن اوسط (Fuel Economy)', hi: 'यूनिट रूपांतरण — ईंधन अर्थव्यवस्था (Fuel Economy)', ar: 'تحويل الوحدات — اقتصاد الوقود', bn: 'একক রূপান্তর — জ্বালানি সাশ্রয় (Fuel Economy)' },
    shortDesc: {
      en: 'All 30 exact fuel economy converters across mpg US, mpg UK, km/L, L/100km, mi/L & gal/100mi',
      ur: 'mpg امریکہ، mpg برطانیہ، km/L، L/100km، mi/L اور gal/100mi کی تمام 30 درست تبدیلیاں',
      hi: 'mpg US, mpg UK, km/L, L/100km, mi/L और gal/100mi के सभी 30 ईंधन अर्थव्यवस्था कन्वर्टर',
      ar: 'جميع محولات اقتصاد الوقود الـ 30 عبر mpg الأمريكي والبريطاني وkm/L وL/100km وmi/L وgal/100mi',
      bn: 'mpg US, mpg UK, km/L, L/100km, mi/L ও gal/100mi-এর সব ৩০টি জ্বালানি সাশ্রয় রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-conductance',
    label: { en: 'Unit Conversion — Conductance', ur: 'یونٹ تبدیلی — کنڈکٹنس (Conductance)', hi: 'यूनिट रूपांतरण — चालकता (Conductance)', ar: 'تحويل الوحدات — الموصلية', bn: 'একক রূপান্তর — পরিবাহিতা (Conductance)' },
    shortDesc: {
      en: 'All 20 exact conductance converters across Siemens, Millisiemens, Microsiemens, Mho & Kilomho',
      ur: 'سیمنز، ملی سیمنز، مائیکرو سیمنز، مو اور کلو مو کی تمام 20 درست تبدیلیاں',
      hi: 'सीमेंस, मिलीसीमेंस, माइक्रोसीमेंस, म्हो और किलोम्हो के सभी 20 चालकता कन्वर्टर',
      ar: 'جميع محولات الموصلية الـ 20 عبر سيمنز وميلي سيمنز وميكرو سيمنز ومهو وكيلومهو',
      bn: 'সিমেন্স, মিলিসিমেন্স, মাইক্রোসিমেন্স, মো ও কিলোমো-এর সব ২০টি পরিবাহিতা রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-electric-resistance',
    label: { en: 'Unit Conversion — Electric Resistance', ur: 'یونٹ تبدیلی — برقی مزاحمت (Electric Resistance)', hi: 'यूनिट रूपांतरण — विद्युत प्रतिरोध (Electric Resistance)', ar: 'تحويل الوحدات — المقاومة الكهربائية', bn: 'একক রূপান্তর — বৈদ্যুতিক রোধ (Electric Resistance)' },
    shortDesc: {
      en: 'All 20 exact electric resistance converters across Ohm, Kiloohm, Megaohm, Milliohm & Abohm',
      ur: 'اوہم، کلو اوہم، میگا اوہم، ملی اوہم اور ایب اوہم کی تمام 20 درست تبدیلیاں',
      hi: 'ओम, किलोओम, मेगाओम, मिलीओम और एबओम के सभी 20 विद्युत प्रतिरोध कन्वर्टर',
      ar: 'جميع محولات المقاومة الكهربائية الـ 20 عبر أوم وكيلو أوم وميغا أوم وميلي أوم وأب أوم',
      bn: 'ওহম, কিলোওহম, মেগাওহম, মিলিওহম ও অ্যাবওহম-এর সব ২০টি বৈদ্যুতিক রোধ রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-inductance',
    label: { en: 'Unit Conversion — Inductance', ur: 'یونٹ تبدیلی — انڈکٹنس (Inductance)', hi: 'यूनिट रूपांतरण — प्रेरकत्व (Inductance)', ar: 'تحويل الوحدات — المحاثة', bn: 'একক রূপান্তর — আবেশ (Inductance)' },
    shortDesc: {
      en: 'All 20 exact inductance converters across Henry, Millihenry, Microhenry, Nanohenry & Abhenry',
      ur: 'ہنری، ملی ہنری، مائیکرو ہنری، نینو ہنری اور ایب ہنری کی تمام 20 درست تبدیلیاں',
      hi: 'हेनरी, मिलीहेनरी, माइक्रोहेनरी, नैनोहेनरी और एबहनरी के सभी 20 प्रेरकत्व कन्वर्टर',
      ar: 'جميع محولات المحاثة الـ 20 عبر هنري وميلي هنري وميكرو هنري ونانو هنري وأب هنري',
      bn: 'হেনরি, মিলিহেনরি, মাইক্রোহেনরি, ন্যানোহেনরি ও অ্যাবহেনরি-এর সব ২০টি আবেশ রূপান্তরকারী',
    },
  },
  {
    id: 'unit-conversion-electric-field',
    label: { en: 'Unit Conversion — Electric Field', ur: 'یونٹ تبدیلی — برقی میدان (Electric Field)', hi: 'यूनिट रूपांतरण — विद्युत क्षेत्र (Electric Field)', ar: 'تحويل الوحدات — المجال الكهربائي', bn: 'একক রূপান্তর — বৈদ্যুতিক ক্ষেত্র (Electric Field)' },
    shortDesc: {
      en: 'All 20 exact electric field converters across V/m, kV/m, mV/m, N/C & statV/cm',
      ur: 'V/m، kV/m، mV/m، N/C اور statV/cm کی تمام 20 درست تبدیلیاں',
      hi: 'V/m, kV/m, mV/m, N/C और statV/cm के सभी 20 विद्युत क्षेत्र कन्वर्टर',
      ar: 'جميع محولات المجال الكهربائي الـ 20 عبر V/m وkV/m وmV/m وN/C وstatV/cm',
      bn: 'V/m, kV/m, mV/m, N/C ও statV/cm-এর সব ২০টি বৈদ্যুতিক ক্ষেত্র রূপান্তরকারী',
    },
  },  {
    id: 'unit-conversion-wave-number',
    label: { en: 'Unit Conversion — Wave Number', ur: 'یونٹ تبدیلی — ویو نمبر (Wave Number)', hi: 'यूनिट रूपांतरण — तरंग संख्या (Wave Number)', ar: 'تحويل الوحدات — العدد الموجي', bn: 'একক রূপান্তর — তরঙ্গ সংখ্যা (Wave Number)' },
    shortDesc: {
      en: 'All 20 exact wave number converters across per Meter, per Centimeter, per Millimeter, per Inch, Kayser',
      ur: 'per Meter, per Centimeter, per Millimeter, per Inch, Kayser کی تمام 20 درست تبدیلیاں',
      hi: 'per Meter, per Centimeter, per Millimeter, per Inch, Kayser के सभी 20 तरंग संख्या कन्वर्टर',
      ar: 'جميع محولات العدد الموجي الـ 20 عبر per Meter, per Centimeter, per Millimeter, per Inch, Kayser',
      bn: 'per Meter, per Centimeter, per Millimeter, per Inch, Kayser-এর সব 20টি তরঙ্গ সংখ্যা রূপান্তরকারী',
    },
  },  {
    id: 'unit-conversion-thermal-conductivity',
    label: { en: 'Unit Conversion — Thermal Conductivity', ur: 'یونٹ تبدیلی — حرارتی موصلیت (Thermal Conductivity)', hi: 'यूनिट रूपांतरण — ऊष्मीय चालकता (Thermal Conductivity)', ar: 'تحويل الوحدات — التوصيل الحراري', bn: 'একক রূপান্তর — তাপ পরিবাহিতা (Thermal Conductivity)' },
    shortDesc: {
      en: 'All 12 exact thermal conductivity converters across Watts per Meter Kelvin, BTU per Hour Foot Fahrenheit, cal per Second cm Celsius, kcal per Hour Meter Celsius',
      ur: 'Watts per Meter Kelvin, BTU per Hour Foot Fahrenheit, cal per Second cm Celsius, kcal per Hour Meter Celsius کی تمام 12 درست تبدیلیاں',
      hi: 'Watts per Meter Kelvin, BTU per Hour Foot Fahrenheit, cal per Second cm Celsius, kcal per Hour Meter Celsius के सभी 12 ऊष्मीय चालकता कन्वर्टर',
      ar: 'جميع محولات التوصيل الحراري الـ 12 عبر Watts per Meter Kelvin, BTU per Hour Foot Fahrenheit, cal per Second cm Celsius, kcal per Hour Meter Celsius',
      bn: 'Watts per Meter Kelvin, BTU per Hour Foot Fahrenheit, cal per Second cm Celsius, kcal per Hour Meter Celsius-এর সব 12টি তাপ পরিবাহিতা রূপান্তরকারী',
    },
  },  {
    id: 'unit-conversion-surface-tension',
    label: { en: 'Unit Conversion — Surface Tension', ur: 'یونٹ تبدیلی — سطحی تناؤ (Surface Tension)', hi: 'यूनिट रूपांतरण — पृष्ठ तनाव (Surface Tension)', ar: 'تحويل الوحدات — التوتر السطحي', bn: 'একক রূপান্তর — পৃষ্ঠ টান (Surface Tension)' },
    shortDesc: {
      en: 'All 12 exact surface tension converters across Newtons per Meter, Dynes per Centimeter, Pound per Foot, Erg per sq cm',
      ur: 'Newtons per Meter, Dynes per Centimeter, Pound per Foot, Erg per sq cm کی تمام 12 درست تبدیلیاں',
      hi: 'Newtons per Meter, Dynes per Centimeter, Pound per Foot, Erg per sq cm के सभी 12 पृष्ठ तनाव कन्वर्टर',
      ar: 'جميع محولات التوتر السطحي الـ 12 عبر Newtons per Meter, Dynes per Centimeter, Pound per Foot, Erg per sq cm',
      bn: 'Newtons per Meter, Dynes per Centimeter, Pound per Foot, Erg per sq cm-এর সব 12টি পৃষ্ঠ টান রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-specific-volume',
    label: { en: 'Unit Conversion — Specific Volume', ur: 'یونٹ تبدیلی — مخصوص حجم (Specific Volume)', hi: 'यूनिट रूपांतरण — विशिष्ट आयतन (Specific Volume)', ar: 'تحويل الوحدات — الحجم النوعي', bn: 'একক রূপান্তর — নির্দিষ্ট আয়তন (Specific Volume)' },
    shortDesc: {
      en: 'All 12 exact specific volume converters across Cubic Meters per kg, Cubic Feet per lb, Liters per kg, Gallons per lb',
      ur: 'Cubic Meters per kg, Cubic Feet per lb, Liters per kg, Gallons per lb کی تمام 12 درست تبدیلیاں',
      hi: 'Cubic Meters per kg, Cubic Feet per lb, Liters per kg, Gallons per lb के सभी 12 विशिष्ट आयतन कन्वर्टर',
      ar: 'جميع محولات الحجم النوعي الـ 12 عبر Cubic Meters per kg, Cubic Feet per lb, Liters per kg, Gallons per lb',
      bn: 'Cubic Meters per kg, Cubic Feet per lb, Liters per kg, Gallons per lb-এর সব 12টি নির্দিষ্ট আয়তন রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-moment-of-inertia',
    label: { en: 'Unit Conversion — Moment of Inertia', ur: 'یونٹ تبدیلی — مومنٹ آف انرشیا (Moment of Inertia)', hi: 'यूनिट रूपांतरण — जड़त्व आघूर्ण (Moment of Inertia)', ar: 'تحويل الوحدات — عزم القصور الذاتي', bn: 'একক রূপান্তর — জড়তার ভ্রামক (Moment of Inertia)' },
    shortDesc: {
      en: 'All 12 exact moment of inertia converters across kg sq Meter, g sq Centimeter, lb sq Foot, slug sq Foot',
      ur: 'kg sq Meter, g sq Centimeter, lb sq Foot, slug sq Foot کی تمام 12 درست تبدیلیاں',
      hi: 'kg sq Meter, g sq Centimeter, lb sq Foot, slug sq Foot के सभी 12 जड़त्व आघूर्ण कन्वर्टर',
      ar: 'جميع محولات عزم القصور الذاتي الـ 12 عبر kg sq Meter, g sq Centimeter, lb sq Foot, slug sq Foot',
      bn: 'kg sq Meter, g sq Centimeter, lb sq Foot, slug sq Foot-এর সব 12টি জড়তার ভ্রামক রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-specific-heat',
    label: { en: 'Unit Conversion — Specific Heat', ur: 'یونٹ تبدیلی — مخصوص حرارت (Specific Heat)', hi: 'यूनिट रूपांतरण — विशिष्ट ऊष्मा (Specific Heat)', ar: 'تحويل الوحدات — الحرارة النوعية', bn: 'একক রূপান্তর — আপেক্ষিক তাপ (Specific Heat)' },
    shortDesc: {
      en: 'All 12 exact specific heat converters across Joules per kg Kelvin, BTU per lb Fahrenheit, cal per g Celsius, kJ per kg Kelvin',
      ur: 'Joules per kg Kelvin, BTU per lb Fahrenheit, cal per g Celsius, kJ per kg Kelvin کی تمام 12 درست تبدیلیاں',
      hi: 'Joules per kg Kelvin, BTU per lb Fahrenheit, cal per g Celsius, kJ per kg Kelvin के सभी 12 विशिष्ट ऊष्मा कन्वर्टर',
      ar: 'جميع محولات الحرارة النوعية الـ 12 عبر Joules per kg Kelvin, BTU per lb Fahrenheit, cal per g Celsius, kJ per kg Kelvin',
      bn: 'Joules per kg Kelvin, BTU per lb Fahrenheit, cal per g Celsius, kJ per kg Kelvin-এর সব 12টি আপেক্ষিক তাপ রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-heat-transfer-coefficient',
    label: { en: 'Unit Conversion — Heat Transfer Coefficient', ur: 'یونٹ تبدیلی — حرارت منتقلی گتانک (Heat Transfer Coefficient)', hi: 'यूनिट रूपांतरण — ऊष्मा स्थानांतरण गुणांक (Heat Transfer Coefficient)', ar: 'تحويل الوحدات — معامل انتقال الحرارة', bn: 'একক রূপান্তর — তাপ স্থানান্তর সহগ (Heat Transfer Coefficient)' },
    shortDesc: {
      en: 'All 6 exact heat transfer coefficient converters across Watts per sq Meter Kelvin, BTU per Hour sq Foot Fahrenheit, cal per Second sq cm Celsius',
      ur: 'Watts per sq Meter Kelvin, BTU per Hour sq Foot Fahrenheit, cal per Second sq cm Celsius کی تمام 6 درست تبدیلیاں',
      hi: 'Watts per sq Meter Kelvin, BTU per Hour sq Foot Fahrenheit, cal per Second sq cm Celsius के सभी 6 ऊष्मा स्थानांतरण गुणांक कन्वर्टर',
      ar: 'جميع محولات معامل انتقال الحرارة الـ 6 عبر Watts per sq Meter Kelvin, BTU per Hour sq Foot Fahrenheit, cal per Second sq cm Celsius',
      bn: 'Watts per sq Meter Kelvin, BTU per Hour sq Foot Fahrenheit, cal per Second sq cm Celsius-এর সব 6টি তাপ স্থানান্তর সহগ রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-molar-volume',
    label: { en: 'Unit Conversion — Molar Volume', ur: 'یونٹ تبدیلی — مولر حجم (Molar Volume)', hi: 'यूनिट रूपांतरण — मोलर आयतन (Molar Volume)', ar: 'تحويل الوحدات — الحجم المولي', bn: 'একক রূপান্তর — মোলার আয়তন (Molar Volume)' },
    shortDesc: {
      en: 'All 6 exact molar volume converters across Cubic Meters per Mole, Liters per Mole, Cubic Feet per Mole',
      ur: 'Cubic Meters per Mole, Liters per Mole, Cubic Feet per Mole کی تمام 6 درست تبدیلیاں',
      hi: 'Cubic Meters per Mole, Liters per Mole, Cubic Feet per Mole के सभी 6 मोलर आयतन कन्वर्टर',
      ar: 'جميع محولات الحجم المولي الـ 6 عبر Cubic Meters per Mole, Liters per Mole, Cubic Feet per Mole',
      bn: 'Cubic Meters per Mole, Liters per Mole, Cubic Feet per Mole-এর সব 6টি মোলার আয়তন রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-angular-momentum',
    label: { en: 'Unit Conversion — Angular Momentum', ur: 'یونٹ تبدیلی — زاویائی مومینٹم (Angular Momentum)', hi: 'यूनिट रूपांतरण — कोणीय संवेग (Angular Momentum)', ar: 'تحويل الوحدات — الزخم الزاوي', bn: 'একক রূপান্তর — কৌণিক ভরবেগ (Angular Momentum)' },
    shortDesc: {
      en: 'All 6 exact angular momentum converters across kg sq Meter per Second, Joule Second, Erg Second',
      ur: 'kg sq Meter per Second, Joule Second, Erg Second کی تمام 6 درست تبدیلیاں',
      hi: 'kg sq Meter per Second, Joule Second, Erg Second के सभी 6 कोणीय संवेग कन्वर्टर',
      ar: 'جميع محولات الزخم الزاوي الـ 6 عبر kg sq Meter per Second, Joule Second, Erg Second',
      bn: 'kg sq Meter per Second, Joule Second, Erg Second-এর সব 6টি কৌণিক ভরবেগ রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-impulse',
    label: { en: 'Unit Conversion — Impulse', ur: 'یونٹ تبدیلی — امپلس (Impulse)', hi: 'यूनिट रूपांतरण — आवेग (Impulse)', ar: 'تحويل الوحدات — الدفع', bn: 'একক রূপান্তর — ঘাত (Impulse)' },
    shortDesc: {
      en: 'All 6 exact impulse converters across Newton Second, Pound Second, Dyne Second',
      ur: 'Newton Second, Pound Second, Dyne Second کی تمام 6 درست تبدیلیاں',
      hi: 'Newton Second, Pound Second, Dyne Second के सभी 6 आवेग कन्वर्टर',
      ar: 'جميع محولات الدفع الـ 6 عبر Newton Second, Pound Second, Dyne Second',
      bn: 'Newton Second, Pound Second, Dyne Second-এর সব 6টি ঘাত রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-magnetic-field-strength',
    label: { en: 'Unit Conversion — Magnetic Field Strength', ur: 'یونٹ تبدیلی — مقناطیسی میدان کی طاقت (Magnetic Field Strength)', hi: 'यूनिट रूपांतरण — चुंबकीय क्षेत्र सामर्थ्य (Magnetic Field Strength)', ar: 'تحويل الوحدات — شدة المجال المغناطيسي', bn: 'একক রূপান্তর — চৌম্বক ক্ষেত্রের শক্তি (Magnetic Field Strength)' },
    shortDesc: {
      en: 'All 6 exact magnetic field strength converters across Ampere per Meter, Oersted, Gilbert per cm',
      ur: 'Ampere per Meter, Oersted, Gilbert per cm کی تمام 6 درست تبدیلیاں',
      hi: 'Ampere per Meter, Oersted, Gilbert per cm के सभी 6 चुंबकीय क्षेत्र सामर्थ्य कन्वर्टर',
      ar: 'جميع محولات شدة المجال المغناطيسي الـ 6 عبر Ampere per Meter, Oersted, Gilbert per cm',
      bn: 'Ampere per Meter, Oersted, Gilbert per cm-এর সব 6টি চৌম্বক ক্ষেত্রের শক্তি রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-energy-density',
    label: { en: 'Unit Conversion — Energy Density', ur: 'یونٹ تبدیلی — توانائی کثافت (Energy Density)', hi: 'यूनिट रूपांतरण — ऊर्जा घनत्व (Energy Density)', ar: 'تحويل الوحدات — كثافة الطاقة', bn: 'একক রূপান্তর — শক্তির ঘনত্ব (Energy Density)' },
    shortDesc: {
      en: 'All 6 exact energy density converters across Joules per Liter, BTU per Gallon, kWh per Liter',
      ur: 'Joules per Liter, BTU per Gallon, kWh per Liter کی تمام 6 درست تبدیلیاں',
      hi: 'Joules per Liter, BTU per Gallon, kWh per Liter के सभी 6 ऊर्जा घनत्व कन्वर्टर',
      ar: 'جميع محولات كثافة الطاقة الـ 6 عبر Joules per Liter, BTU per Gallon, kWh per Liter',
      bn: 'Joules per Liter, BTU per Gallon, kWh per Liter-এর সব 6টি শক্তির ঘনত্ব রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-engine-displacement',
    label: { en: 'Unit Conversion — Engine Displacement', ur: 'یونٹ تبدیلی — انجن ڈسپلیسمنٹ (Engine Displacement)', hi: 'यूनिट रूपांतरण — इंजन विस्थापन (Engine Displacement)', ar: 'تحويل الوحدات — إزاحة المحرك', bn: 'একক রূপান্তর — ইঞ্জিন ডিসপ্লেসমেন্ট (Engine Displacement)' },
    shortDesc: {
      en: 'All 6 exact engine displacement converters across Cubic Centimeters Displacement, Cubic Inches Displacement, Liters Displacement',
      ur: 'Cubic Centimeters Displacement, Cubic Inches Displacement, Liters Displacement کی تمام 6 درست تبدیلیاں',
      hi: 'Cubic Centimeters Displacement, Cubic Inches Displacement, Liters Displacement के सभी 6 इंजन विस्थापन कन्वर्टर',
      ar: 'جميع محولات إزاحة المحرك الـ 6 عبر Cubic Centimeters Displacement, Cubic Inches Displacement, Liters Displacement',
      bn: 'Cubic Centimeters Displacement, Cubic Inches Displacement, Liters Displacement-এর সব 6টি ইঞ্জিন ডিসপ্লেসমেন্ট রূপান্তরকারী',
    },  }, {
    id: 'unit-conversion-blood-glucose',
    label: { en: 'Unit Conversion — Blood Glucose', ur: 'یونٹ تبدیلی — خون میں گلوکوز (Blood Glucose)', hi: 'यूनिट रूपांतरण — रक्त ग्लूकोज़ (Blood Glucose)', ar: 'تحويل الوحدات — جلوكوز الدم', bn: 'একক রূপান্তর — রক্তের গ্লুকোজ (Blood Glucose)' },
    shortDesc: {
      en: 'All 12 exact blood glucose converters across mg per dL Glucose, mmol per L Glucose, g per L Glucose, mg Percent Glucose',
      ur: 'mg per dL Glucose, mmol per L Glucose, g per L Glucose, mg Percent Glucose کی تمام 12 درست تبدیلیاں',
      hi: 'mg per dL Glucose, mmol per L Glucose, g per L Glucose, mg Percent Glucose के सभी 12 रक्त ग्लूकोज़ (Blood Glucose) कन्वर्टर',
      ar: 'جميع محولات جلوكوز الدم الـ 12 عبر mg per dL Glucose, mmol per L Glucose, g per L Glucose, mg Percent Glucose',
      bn: 'mg per dL Glucose, mmol per L Glucose, g per L Glucose, mg Percent Glucose-এর সব 12টি রক্তের গ্লুকোজ (Blood Glucose) রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-cholesterol',
    label: { en: 'Unit Conversion — Cholesterol', ur: 'یونٹ تبدیلی — کولیسٹرول (Cholesterol)', hi: 'यूनिट रूपांतरण — कोलेस्ट्रॉल (Cholesterol)', ar: 'تحويل الوحدات — الكوليسترول', bn: 'একক রূপান্তর — কোলেস্টেরল (Cholesterol)' },
    shortDesc: {
      en: 'All 2 exact cholesterol converters across mg per dL Cholesterol, mmol per L Cholesterol',
      ur: 'mg per dL Cholesterol, mmol per L Cholesterol کی تمام 2 درست تبدیلیاں',
      hi: 'mg per dL Cholesterol, mmol per L Cholesterol के सभी 2 कोलेस्ट्रॉल (Cholesterol) कन्वर्टर',
      ar: 'جميع محولات الكوليسترول الـ 2 عبر mg per dL Cholesterol, mmol per L Cholesterol',
      bn: 'mg per dL Cholesterol, mmol per L Cholesterol-এর সব 2টি কোলেস্টেরল (Cholesterol) রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-power-density',
    label: { en: 'Unit Conversion — Power Density', ur: 'یونٹ تبدیلی — طاقت کثافت (Power Density)', hi: 'यूनिट रूपांतरण — शक्ति घनत्व (Power Density)', ar: 'تحويل الوحدات — كثافة القدرة', bn: 'একক রূপান্তর — শক্তির ঘনত্ব (Power Density)' },
    shortDesc: {
      en: 'All 2 exact power density converters across Watts per sq Meter, BTU per Hour sq Foot',
      ur: 'Watts per sq Meter, BTU per Hour sq Foot کی تمام 2 درست تبدیلیاں',
      hi: 'Watts per sq Meter, BTU per Hour sq Foot के सभी 2 शक्ति घनत्व (Power Density) कन्वर्टर',
      ar: 'جميع محولات كثافة القدرة الـ 2 عبر Watts per sq Meter, BTU per Hour sq Foot',
      bn: 'Watts per sq Meter, BTU per Hour sq Foot-এর সব 2টি শক্তির ঘনত্ব (Power Density) রূপান্তরকারী',
    },
  }, {
    id: 'unit-conversion-cooking-volume',
    label: { en: 'Unit Conversion — Cooking Volume', ur: 'یونٹ تبدیلی — کھانا پکانے کا حجم (Cooking Volume)', hi: 'यूनिट रूपांतरण — खाना पकाने का आयतन (Cooking Volume)', ar: 'تحويل الوحدات — حجم الطهي', bn: 'একক রূপান্তর — রান্নার আয়তন (Cooking Volume)' },
    shortDesc: {
      en: 'All 14 exact cooking volume converters across Cup, Tablespoon, Teaspoon, Milliliter, Fluid Ounce, Liter, Pint, Quart',
      ur: 'Cup, Tablespoon, Teaspoon, Milliliter, Fluid Ounce, Liter, Pint, Quart کی تمام 14 درست تبدیلیاں',
      hi: 'Cup, Tablespoon, Teaspoon, Milliliter, Fluid Ounce, Liter, Pint, Quart के सभी 14 खाना पकाने का आयतन (Cooking Volume) कन्वर्टर',
      ar: 'جميع محولات حجم الطهي الـ 14 عبر Cup, Tablespoon, Teaspoon, Milliliter, Fluid Ounce, Liter, Pint, Quart',
      bn: 'Cup, Tablespoon, Teaspoon, Milliliter, Fluid Ounce, Liter, Pint, Quart-এর সব 14টি রান্নার আয়তন (Cooking Volume) রূপান্তরকারী',
    },
  }, {
    id: 'calculator-math',
    label: { en: 'Math Calculators', ur: 'ریاضی کیلکولیٹر (Math Calculators)', hi: 'गणित कैलकुलेटर (Math Calculators)', ar: 'حاسبات الرياضيات', bn: 'গণিত ক্যালকুলেটর (Math Calculators)' },
    shortDesc: {
      en: '74 exact-formula math calculators: percentage, roots, logarithms, factorial, GCD/LCM, primes, equations, sequences and more',
      ur: '74 درست فارمولے والے ریاضی کیلکولیٹر: فیصد، جذر، لوگارتم، فیکٹوریل، GCD/LCM، مفرد اعداد، مساوات اور سلسلے',
      hi: '74 सटीक-सूत्र गणित कैलकुलेटर: प्रतिशत, मूल, लघुगणक, भाज्य, GCD/LCM, अभाज्य, समीकरण और अनुक्रम',
      ar: '74 حاسبة رياضيات بصيغ دقيقة: النسبة المئوية والجذور واللوغاريتمات والمضروب والمعادلات والمتتاليات',
      bn: '74টি সঠিক-সূত্রের গণিত ক্যালকুলেটর: শতাংশ, মূল, লগারিদম, ফ্যাক্টোরিয়াল, GCD/LCM, মৌলিক সংখ্যা, সমীকরণ ও ধারা',
    },
  }, {
    id: 'text-utilities',
    label: { en: 'Text Utilities', ur: 'متن کے اوزار (Text Utilities)', hi: 'पाठ उपकरण (Text Utilities)', ar: 'أدوات النصوص', bn: 'পাঠ্য সরঞ্জাম (Text Utilities)' },
    shortDesc: {
      en: '73 mega text tools: remove duplicate lines, sort lines, find & replace, formatters, Morse, slug, bold/italic text and more — 0 bytes uploaded',
      ur: '73 بڑے متن اوزار: دہری لائنیں ختم، لائنیں ترتیب، تلاش و تبدیلی، فارمیٹر، مورس، سلگ، موٹا/ترچھا متن — صفر بائٹس اپلوڈ',
      hi: '73 बड़े पाठ उपकरण: डुप्लिकेट लाइन हटाएँ, लाइन क्रमबद्ध करें, खोजें-बदलें, फ़ॉर्मैटर, मोर्स, स्लग, बोल्ड/इटैलिक पाठ — 0 बाइट अपलोड',
      ar: '73 أداة نصوص كبرى: إزالة الأسطر المكررة، ترتيب الأسطر، البحث والاستبدال، المنسقات، مورس، النص العريض والمائل — صفر بايت مرفوع',
      bn: '73টি বড় পাঠ্য সরঞ্জাম: ডুপ্লিকেট লাইন সরান, লাইন সাজান, খুঁজুন-বদলান, ফরম্যাটার, মোর্স, স্লাগ, বোল্ড/ইটালিক পাঠ্য — 0 বাইট আপলোড',
    },
  }, {
    id: 'developer-utilities',
    label: { en: 'Developer Utilities', ur: 'ڈویلپر اوزار (Developer Utilities)', hi: 'डेवलपर उपकरण (Developer Utilities)', ar: 'أدوات المطورين', bn: 'ডেভেলপার সরঞ্জাম (Developer Utilities)' },
    shortDesc: {
      en: '91 mega developer tools: JSON/YAML/TOML/CSV/SQL tools, regex tester, SHA hashes, ULID/Nano ID, cron explainer, timestamps — 0 bytes uploaded',
      ur: '54 بڑے ڈویلپر اوزار: جے سن/یامل/ٹومل/سی ایس وی/ایس کیو ایل، ریجیکس، ہیش، کرون، ٹائم اسٹیمپ — صفر بائٹس اپلوڈ',
      hi: '54 बड़े डेवलपर उपकरण: JSON/YAML/TOML/CSV/SQL, regex, हैश, cron, टाइमस्टैम्प — 0 बाइट अपलोड',
      ar: '54 أداة مطورين كبرى: JSON/YAML/TOML/CSV/SQL وregex والتجزئة وcron والطوابع الزمنية — صفر بايت مرفوع',
      bn: '54টি বড় ডেভেলপার সরঞ্জাম: JSON/YAML/TOML/CSV/SQL, regex, হ্যাশ, cron, টাইমস্ট্যাম্প — 0 বাইট আপলোড',
    },
  }, {
    id: 'file-utilities',
    label: { en: 'File Tools', ur: 'فائل ٹولز (File Tools)', hi: 'फ़ाइल उपकरण (File Tools)', ar: 'أدوات الملفات', bn: 'ফাইল সরঞ্জাম (File Tools)' },
    shortDesc: {
      en: '38 mega file tools: ZIP creator/extractor, Excel to CSV, file renamer/splitter/joiner, Base64/hex/binary, viewers, resume builder — 0 bytes uploaded',
      ur: '38 بڑے فائل ٹولز: زپ بنانا/کھولنا، ایکسل سے سی ایس وی، نام بدلنا، فائل توڑنا/جوڑنا، ویور اور ریزیومے — صفر بائٹس اپلوڈ',
      hi: '38 बड़े फ़ाइल उपकरण: ZIP बनाना/खोलना, Excel से CSV, नाम बदलना, फ़ाइल तोड़ना/जोड़ना, व्यूअर और रिज़्यूमे — 0 बाइट अपलोड',
      ar: '38 أداة ملفات كبرى: إنشاء وفك ZIP، Excel إلى CSV، إعادة التسمية، التقسيم والدمج، العارضات والسيرة الذاتية — صفر بايت مرفوع',
      bn: '38টি বড় ফাইল সরঞ্জাম: ZIP তৈরি/খোলা, Excel থেকে CSV, নাম বদল, ফাইল ভাগ/যোগ, ভিউয়ার ও রিজিউমে — 0 বাইট আপলোড',
    },
  }, {
    id: 'creator-utilities',
    label: { en: 'Creator & Social Tools', ur: 'کریئیٹر اور سوشل ٹولز (Creator & Social Tools)', hi: 'Creator & Social Tools', ar: 'Creator & Social Tools', bn: 'Creator & Social Tools' },
    shortDesc: {
      en: '25 creator tools: bio, Instagram/TikTok captions, YouTube title/description/tags, engagement rate, comment/giveaway pickers, grid planner, LinkedIn/Facebook/X formatters, viral hooks, CTA, emoji keyboard. Browser-only, 0 bytes uploaded.',
      ur: '25 کریئیٹر ٹولز: بائیو، کیپشن، یوٹیوب ٹائٹل/ٹیگز، قرعہ، گرڈ پلانر، وائرل ہک — صفر بائٹس اپلوڈ',
      hi: '25 क्रिएटर उपकरण: बायो, कैप्शन, YouTube शीर्षक/टैग, विजेता चयन, ग्रिड प्लानर, वायरल हुक — 0 बाइट अपलोड',
      ar: '25 أداة صانعي محتوى: السيرة والتعليقات وعناوين يوتيوب واختيار الفائزين والخطافات — صفر بايت مرفوع',
      bn: '25টি ক্রিয়েটর সরঞ্জাম: বায়ো, ক্যাপশন, YouTube শিরোনাম/ট্যাগ, বিজয়ী বাছাই, গ্রিড প্ল্যানার, ভাইরাল হুক — 0 বাইট আপলোড',
    },
  }, {
    id: 'seo-marketing-utilities',
    label: { en: 'SEO & Marketing Tools', ur: 'ایس ای او اور مارکیٹنگ ٹولز (SEO & Marketing Tools)', hi: 'SEO & Marketing Tools', ar: 'SEO & Marketing Tools', bn: 'SEO & Marketing Tools' },
    shortDesc: {
      en: '25 SEO/marketing tools: sitemap/canonical/alt/internal-link/anchor/lazy-load checkers on pasted HTML, OG/Twitter previews, review/product/event schema, ad copy, Google/Facebook ads, subject lines, keyword and content ideas, SWOT, persona. Browser-only.',
      ur: '25 ایس ای او/مارکیٹنگ ٹولز: سائٹ میپ/کینونیکل/الٹ چیکر، اسکیما، اشتہار کاپی، کی ورڈ آئیڈیاز — صفر بائٹس اپلوڈ',
      hi: '25 SEO/मार्केटिंग उपकरण: साइटमैप/कैनोनिकल/ऑल्ट चेकर, स्कीमा, विज्ञापन कॉपी, कीवर्ड विचार — 0 बाइट अपलोड',
      ar: '25 أداة SEO وتسويق: فاحصات خريطة الموقع والروابط، المخططات، نصوص الإعلانات وأفكار الكلمات — صفر بايت مرفوع',
      bn: '25টি SEO/মার্কেটিং সরঞ্জাম: সাইটম্যাপ/ক্যানোনিকাল/অল্ট চেকার, স্কিমা, বিজ্ঞাপন কপি, কীওয়ার্ড ধারণা — 0 বাইট আপলোড',
    },
  }, {
    id: 'everyday-education-utilities',
    label: { en: 'Everyday & Education Tools', ur: 'روزمرہ اور تعلیمی ٹولز (Everyday & Education Tools)', hi: 'Everyday & Education Tools', ar: 'Everyday & Education Tools', bn: 'Everyday & Education Tools' },
    shortDesc: {
      en: '25 everyday/education tools: Pomodoro schedule, countdowns, world clock, work hours, bill/tip splitter, recipe scaler, meal/grocery/packing planners, invoice/receipt, Secret Santa, privacy/terms/cookie drafts, GDPR checklist, TOTP, JWT generator, quiz/flashcards, citations, study planner. Browser-only.',
      ur: '25 روزمرہ/تعلیمی ٹولز: پومودورو، کاؤنٹ ڈاؤن، بل تقسیم، رسید، پرائیویسی ڈرافٹ، کوئز، اسٹڈی پلانر — صفر بائٹس اپلوڈ',
      hi: '25 रोज़मर्रा/शिक्षा उपकरण: पोमोडोरो, काउंटडाउन, बिल विभाजन, रसीद, गोपनीयता ड्राफ़्ट, क्विज़, अध्ययन योजना — 0 बाइट अपलोड',
      ar: '25 أداة يومية وتعليمية: بومودورو والعد التنازلي وتقسيم الفواتير والإيصالات والاختبارات وخطة الدراسة — صفر بايت مرفوع',
      bn: '25টি প্রতিদিনের/শিক্ষা সরঞ্জাম: পোমোডোরো, কাউন্টডাউন, বিল ভাগ, রসিদ, গোপনীয়তা খসড়া, কুইজ, অধ্যয়ন পরিকল্পনা — 0 বাইট আপলোড',
    },
  }, {
    id: 'generators',
    label: { en: 'Generators', ur: 'جنریٹرز (Generators)', hi: 'जनरेटर (Generators)', ar: 'المولدات', bn: 'জেনারেটর (Generators)' },
    shortDesc: {
      en: '48 mega generators: password, PIN, passphrase, random picker, dice, coin flip, lottery, usernames, business names, slogans',
      ur: '48 بڑے جنریٹر: پاس ورڈ، پن، پاس فریز، قرعہ، پاسا، سکہ، لاٹری، صارف نام، کاروباری نام، نعرے',
      hi: '48 बड़े जनरेटर: पासवर्ड, पिन, पासफ़्रेज़, रैंडम पिकर, पासा, सिक्का, लॉटरी, यूज़रनेम, व्यवसाय नाम, स्लोगन',
      ar: '48 مولدًا كبيرًا: كلمات المرور وPIN وعبارة المرور والاختيار العشوائي والنرد والعملة واليانصيب وأسماء المستخدمين والأعمال والشعارات',
      bn: '48টি বড় জেনারেটর: পাসওয়ার্ড, পিন, পাসফ্রেজ, র‍্যান্ডম পিকার, পাশা, কয়েন, লটারি, ইউজারনেম, ব্যবসার নাম, স্লোগান',
    },
  }, {
    id: 'design-utilities',
    label: { en: 'Design & Colour Tools', ur: 'ڈیزائن اور رنگ اوزار (Design & Colour Tools)', hi: 'डिज़ाइन और रंग उपकरण (Design & Colour Tools)', ar: 'أدوات التصميم والألوان', bn: 'ডিজাইন ও রঙের সরঞ্জাম (Design & Colour Tools)' },
    shortDesc: {
      en: '25 mega design tools: colour picker, palette, gradient, contrast checker, box shadow, button maker, CSS generators — 0 bytes uploaded',
      ur: '25 بڑے ڈیزائن اوزار: رنگ چننا، پیليٹ، گریڈینٹ، کنٹراسٹ، شیڈو، بٹن اور سی ایس ایس جنریٹر — صفر بائٹس اپلوڈ',
      hi: '25 बड़े डिज़ाइन उपकरण: कलर पिकर, पैलेट, ग्रेडिएंट, कंट्रास्ट, शैडो, बटन और CSS जनरेटर — 0 बाइट अपलोड',
      ar: '25 أداة تصميم كبرى: منتقي الألوان واللوحة والتدرج والتباين والظل والأزرار ومولدات CSS — صفر بايت مرفوع',
      bn: '25টি বড় ডিজাইন সরঞ্জাম: কালার পিকার, প্যালেট, গ্রেডিয়েন্ট, কন্ট্রাস্ট, শ্যাডো, বাটন ও CSS জেনারেটর — 0 বাইট আপলোড',
    },
  }, {
    id: 'finance-calculators',
    label: { en: 'Finance Calculators', ur: 'مالی کیلکولیٹر (Finance Calculators)', hi: 'वित्त कैलकुलेटर (Finance Calculators)', ar: 'حاسبات المالية', bn: 'অর্থ ক্যালকুলেটর (Finance Calculators)' },
    shortDesc: {
      en: '25 finance calculators: EMI, loan, mortgage, SIP, FD, retirement, salary, break-even, ROI, NPV and IRR with stated assumptions',
      ur: '25 مالی کیلکولیٹر: قسط، قرض، رہن، بچت، ریٹائرمنٹ، تنخواہ اور سرمایہ کاری — مفروضے واضح لکھے ہیں',
      hi: '25 वित्त कैलकुलेटर: EMI, ऋण, बंधक, SIP, FD, सेवानिवृत्ति, वेतन, ROI, NPV और IRR — मान्यताएँ स्पष्ट',
      ar: '25 حاسبة مالية: القسط والقرض والرهن والادخار والتقاعد والراتب والعائد — مع ذكر الافتراضات',
      bn: '25টি অর্থ ক্যালকুলেটর: EMI, ঋণ, বন্ধক, SIP, FD, অবসর, বেতন, ROI, NPV ও IRR — অনুমান স্পষ্ট',
    },
  }, {
    id: 'everyday-calculators',
    label: { en: 'Everyday & Health Calculators', ur: 'روزمرہ اور صحت کیلکولیٹر (Everyday & Health Calculators)', hi: 'रोज़मर्रा और स्वास्थ्य कैलकुलेटर (Everyday & Health Calculators)', ar: 'حاسبات يومية وصحية', bn: 'প্রতিদিনের ও স্বাস্থ্য ক্যালকুলেটর (Everyday & Health Calculators)' },
    shortDesc: {
      en: '25 everyday calculators: age, GPA, attendance, paint, tiles, fuel and electricity bill, BMI, BMR, TDEE, sleep cycles',
      ur: '25 روزمرہ کیلکولیٹر: عمر، جی پی اے، حاضری، پینٹ، ٹائل، ایندھن، بجلی بل، بی ایم آئی اور نیند',
      hi: '25 रोज़मर्रा कैलकुलेटर: आयु, GPA, उपस्थिति, पेंट, टाइल, ईंधन, बिजली बिल, BMI और नींद',
      ar: '25 حاسبة يومية: العمر والمعدل والحضور والدهان والبلاط والوقود وفاتورة الكهرباء ومؤشر كتلة الجسم والنوم',
      bn: '25টি প্রতিদিনের ক্যালকুলেটর: বয়স, GPA, উপস্থিতি, পেইন্ট, টাইল, জ্বালানি, বিদ্যুৎ বিল, BMI ও ঘুম',
    },
  }, {
    id: 'geometry-calculators',
    label: { en: 'Geometry Calculators', ur: 'جیومیٹری کیلکولیٹر (Geometry Calculators)', hi: 'ज्यामिति कैलकुलेटर (Geometry Calculators)', ar: 'حاسبات الهندسة', bn: 'জ্যামিতি ক্যালকুলেটর (Geometry Calculators)' },
    shortDesc: {
      en: '25 geometry calculators: area, volume, distance, midpoint, slope, arc, chord and regular polygons',
      ur: '25 جیومیٹری کیلکولیٹر: رقبہ، حجم، فاصلہ اور ڈھلوان',
      hi: '25 ज्यामिति कैलकुलेटर: क्षेत्रफल, आयतन, दूरी, ढलान',
      ar: '25 حاسبة هندسة: المساحة والحجم والمسافة والميل',
      bn: '25টি জ্যামিতি ক্যালকুলেটর: ক্ষেত্রফল, আয়তন, দূরত্ব, ঢাল',
    },
  }, {
    id: 'statistics-calculators',
    label: { en: 'Statistics Calculators', ur: 'شماریات کیلکولیٹر (Statistics Calculators)', hi: 'सांख्यिकी कैलकुलेटर (Statistics Calculators)', ar: 'حاسبات الإحصاء', bn: 'পরিসংখ্যান ক্যালকুলেটর (Statistics Calculators)' },
    shortDesc: {
      en: '25 statistics calculators: mean, median, variance, standard deviation, quartiles, correlation, regression, probability distributions',
      ur: '25 شماریات کیلکولیٹر: اوسط، وسطانیہ، انحراف اور احتمال',
      hi: '25 सांख्यिकी कैलकुलेटर: माध्य, माध्यिका, विचलन, संभावना',
      ar: '25 حاسبة إحصاء: المتوسط والوسيط والانحراف والاحتمال',
      bn: '25টি পরিসংখ্যান ক্যালকুলেটর: গড়, মধ্যমা, বিচ্যুতি, সম্ভাবনা',
    },
  }, {
    id: 'physics-calculators',
    label: { en: 'Physics Calculators', ur: 'طبیعیات کیلکولیٹر (Physics Calculators)', hi: 'भौतिकी कैलकुलेटर (Physics Calculators)', ar: 'حاسبات الفيزياء', bn: 'পদার্থবিজ্ঞান ক্যালকুলেটর (Physics Calculators)' },
    shortDesc: {
      en: '25 physics calculators: velocity, force, energy, momentum, gravity, projectile, pendulum, Doppler, ideal gas, photon, lens',
      ur: '25 طبیعیات کیلکولیٹر: رفتار، قوت، توانائی اور کشش ثقل',
      hi: '25 भौतिकी कैलकुलेटर: वेग, बल, ऊर्जा, गुरुत्व',
      ar: '25 حاسبة فيزياء: السرعة والقوة والطاقة والجاذبية',
      bn: '25টি পদার্থবিজ্ঞান ক্যালকুলেটর: বেগ, বল, শক্তি, অভিকর্ষ',
    },
  }, {
    id: 'engineering-calculators',
    label: { en: 'Engineering Calculators', ur: 'انجینئرنگ کیلکولیٹر (Engineering Calculators)', hi: 'इंजीनियरिंग कैलकुलेटर (Engineering Calculators)', ar: 'حاسبات الهندسة التطبيقية', bn: 'ইঞ্জিনিয়ারিং ক্যালকুলেটর (Engineering Calculators)' },
    shortDesc: {
      en: '25 engineering calculators: beam deflection, gear ratio, bolt torque, bearing life, spring rate, voltage drop, pipe flow, pump power, stress, buckling, concrete mix, steel weight',
      ur: '25 انجینئرنگ کیلکولیٹر: بیم، گیئر، بولٹ ٹارک، کنکریٹ اور اسٹیل وزن',
      hi: '25 इंजीनियरिंग कैलकुलेटर: बीम, गियर, बोल्ट टॉर्क, कंक्रीट, स्टील वजन',
      ar: '25 حاسبة هندسية: انحراف العوارض والتروس وعزم البراغي والخرسانة',
      bn: '25টি ইঞ্জিনিয়ারিং ক্যালকুলেটর: বিম, গিয়ার, বোল্ট টর্ক, কংক্রিট, স্টিল ওজন',
    },
  }, {
    id: 'chemistry-calculators',
    label: { en: 'Chemistry Calculators', ur: 'کیمسٹری کیلکولیٹر (Chemistry Calculators)', hi: 'रसायन कैलकुलेटर (Chemistry Calculators)', ar: 'حاسبات الكيمياء', bn: 'রসায়ন ক্যালকুলেটর (Chemistry Calculators)' },
    shortDesc: {
      en: '25 chemistry calculators: molarity, dilution, pH, pOH, percent yield, titration, buffer pH, equilibrium, enthalpy, Gibbs energy, moles, gas volume, Arrhenius, Faraday law',
      ur: '25 کیمسٹری کیلکولیٹر: مولیریٹی، pH، ٹائٹریشن، مول اور گیس حجم',
      hi: '25 रसायन कैलकुलेटर: मोलरता, pH, अनुमापन, मोल, गैस आयतन',
      ar: '25 حاسبة كيمياء: المولارية والأس الهيدروجيني والمعايرة والمولات',
      bn: '25টি রসায়ন ক্যালকুলেটর: মোলারিটি, pH, টাইট্রেশন, মোল, গ্যাস আয়তন',
    },
  }, {
    id: 'business-calculators',
    label: { en: 'Business Calculators', ur: 'کاروباری کیلکولیٹر (Business Calculators)', hi: 'व्यवसाय कैलकुलेटर (Business Calculators)', ar: 'حاسبات الأعمال', bn: 'ব্যবসা ক্যালকুলেটর (Business Calculators)' },
    shortDesc: {
      en: '25 business calculators: profit, pricing, invoice, budget, runway, burn rate, CAC, LTV, churn, MRR, ARR, conversion rate, CTR, CPC, CPM, ROAS, AOV, retention, market share, valuation, equity',
      ur: '25 کاروباری کیلکولیٹر: منافع، قیمت، انوائس، بجٹ، CAC، LTV اور ROAS',
      hi: '25 व्यवसाय कैलकुलेटर: लाभ, मूल्य, चालान, बजट, CAC, LTV, ROAS',
      ar: '25 حاسبة أعمال: الربح والتسعير والفواتير والميزانية والعائد على الإعلان',
      bn: '25টি ব্যবসা ক্যালকুলেটর: লাভ, মূল্য, চালান, বাজেট, CAC, LTV, ROAS',
    },
  }, {
    id: 'electrical-calculators',
    label: { en: 'Electrical Calculators', ur: 'بجلی کیلکولیٹر (Electrical Calculators)', hi: 'विद्युत कैलकुलेटर (Electrical Calculators)', ar: 'حاسبات الكهرباء', bn: 'বৈদ্যুতিক ক্যালকুলেটর (Electrical Calculators)' },
    shortDesc: {
      en: '25 electrical calculators: energy consumption, breaker, load, generator, UPS, battery, solar panel, inverter, transformer, motor, LED resistor, antenna, dBm, impedance, resonance, RC filter',
      ur: '25 بجلی کیلکولیٹر: توانائی، بریکر، لوڈ، جنریٹر، UPS، سولر اور انورٹر',
      hi: '25 विद्युत कैलकुलेटर: ऊर्जा, ब्रेकर, लोड, जनरेटर, UPS, सोलर, इन्वर्टर',
      ar: '25 حاسبة كهرباء: الطاقة والقاطع والحمل والمولد والطاقة الشمسية',
      bn: '25টি বৈদ্যুতিক ক্যালকুলেটর: শক্তি, ব্রেকার, লোড, জেনারেটর, UPS, সোলার',
    },
  }, {
    id: 'cooking-calculators',
    label: { en: 'Cooking Calculators', ur: 'کھانا پکانے کیلکولیٹر (Cooking Calculators)', hi: 'खाना पकाने कैलकुलेटर (Cooking Calculators)', ar: 'حاسبات الطبخ', bn: 'রান্নার ক্যালকুলেটর (Cooking Calculators)' },
    shortDesc: {
      en: '25 cooking calculators: baker percentage, pizza dough, hydration, coffee ratio, cold brew, brine, turkey time, egg timer, pasta/rice water, syrup, tempering, jam, fermentation salt, yeast, oven temperature, cups to grams',
      ur: '25 کھانا پکانے کیلکولیٹر: پیزا آٹا، کافی، چاول پانی، خمیر اور کپ سے گرام',
      hi: '25 खाना पकाने कैलकुलेटर: पिज़्ज़ा आटा, कॉफ़ी, चावल पानी, यीस्ट, कप से ग्राम',
      ar: '25 حاسبة طبخ: عجينة البيتزا والقهوة والأرز والخميرة والأكواب إلى غرام',
      bn: '25টি রান্নার ক্যালকুলেটর: পিৎজা ময়দা, কফি, চালের পানি, ইস্ট, কাপ থেকে গ্রাম',
    },
  }, {
    id: 'sports-calculators',
    label: { en: 'Sports Calculators', ur: 'کھیل کیلکولیٹر (Sports Calculators)', hi: 'खेल कैलकुलेटर (Sports Calculators)', ar: 'حاسبات الرياضة', bn: 'খেলাধুলার ক্যালকুলেটর (Sports Calculators)' },
    shortDesc: {
      en: '25 sports calculators: rowing pace, golf handicap, cricket run rate, football points, baseball ERA, Elo rating, marathon, triathlon, calories, Wilks, Sinclair, FTP, TSS, CTL, ATL, swim CSS, VDOT, surfboard volume',
      ur: '25 کھیل کیلکولیٹر: کرکٹ رن ریٹ، میراتھن، FTP، کیلوریز اور VDOT',
      hi: '25 खेल कैलकुलेटर: क्रिकेट रन रेट, मैराथन, FTP, कैलोरी, VDOT',
      ar: '25 حاسبة رياضة: معدل الكريكيت والماراثون والسعرات وFTP',
      bn: '25টি খেলাধুলার ক্যালকুলেটর: ক্রিকেট রান রেট, ম্যারাথন, FTP, ক্যালোরি, VDOT',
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
  { code: 'bn', endonym: 'বাংলা', englishName: 'Bengali', status: 'draft', dir: 'ltr' },
  { code: 'pa', endonym: 'پنجابی / ਪੰਜਾਬੀ', englishName: 'Punjabi', status: 'soon' },
  { code: 'fa', endonym: 'فارسی', englishName: 'Persian', status: 'soon', dir: 'rtl' },
  { code: 'ps', endonym: 'پښتو', englishName: 'Pashto', status: 'soon', dir: 'rtl' },
  { code: 'sd', endonym: 'سنڌي', englishName: 'Sindhi', status: 'soon', dir: 'rtl' },
  { code: 'es', endonym: 'Español', englishName: 'Spanish', status: 'draft', dir: 'ltr' },
  { code: 'fr', endonym: 'Français', englishName: 'French', status: 'draft', dir: 'ltr' },
  { code: 'de', endonym: 'Deutsch', englishName: 'German', status: 'draft', dir: 'ltr' },
  { code: 'pt', endonym: 'Português', englishName: 'Portuguese', status: 'draft', dir: 'ltr' },
  { code: 'tr', endonym: 'Türkçe', englishName: 'Turkish', status: 'draft', dir: 'ltr' },
  { code: 'id', endonym: 'Bahasa Indonesia', englishName: 'Indonesian', status: 'draft', dir: 'ltr' },
  { code: 'ms', endonym: 'Bahasa Melayu', englishName: 'Malay', status: 'soon' },
  { code: 'ru', endonym: 'Русский', englishName: 'Russian', status: 'draft', dir: 'ltr' },
  { code: 'ja', endonym: '日本語', englishName: 'Japanese', status: 'draft', dir: 'ltr' },
  { code: 'ko', endonym: '한국어', englishName: 'Korean', status: 'draft', dir: 'ltr' },
  { code: 'zh', endonym: '中文', englishName: 'Chinese', status: 'soon' },
  { code: 'it', endonym: 'Italiano', englishName: 'Italian', status: 'soon' },
  { code: 'nl', endonym: 'Nederlands', englishName: 'Dutch', status: 'soon' },
  { code: 'pl', endonym: 'Polski', englishName: 'Polish', status: 'soon' },
  { code: 'uk', endonym: 'Українська', englishName: 'Ukrainian', status: 'soon' },
  { code: 'vi', endonym: 'Tiếng Việt', englishName: 'Vietnamese', status: 'draft', dir: 'ltr' },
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
  bn: [
    'টুল খুঁজুন — লিখুন "শব্দ গণনা" বা "hex to rgb"...',
    'লিখুন "shobdo gonona" বা "word counter bengali"...',
    'লিখুন "compress image" বা "merge pdf"...',
    'লিখুন "calculator", "mbps to kbps", বা "liter to gallon"...',
  ],
  es: ["Busca herramientas — prueba \"contador de palabras\"...", "Prueba \"contar palabras\" o \"comprimir imagen\"...", "Prueba \"unir pdf\" o \"calculadora\"..."],
  fr: ["Recherchez des outils — essayez « compteur de mots »...", "Essayez « compter les mots » ou « compresser une image »...", "Essayez « fusionner pdf » ou « calculatrice »..."],
  pt: ["Pesquise ferramentas — tente \"contador de palavras\"...", "Tente \"contar palavras\" ou \"comprimir imagem\"...", "Tente \"juntar pdf\" ou \"calculadora\"..."],
  id: ["Cari alat — coba \"penghitung kata\"...", "Coba \"hitung kata\" atau \"kompres gambar\"...", "Coba \"gabung pdf\" atau \"kalkulator\"..."],
  ru: ["Поиск инструментов — попробуйте «счётчик слов»...", "Попробуйте «подсчёт слов» или «сжать изображение»...", "Попробуйте «объединить pdf» или «калькулятор»..."],
  de: ["Werkzeuge suchen — versuche \"Wörter zählen\"...", "Versuche \"Wörterzähler\" oder \"Bild komprimieren\"...", "Versuche \"PDF zusammenführen\" oder \"Rechner\"..."],
  ja: ["ツールを検索 — 「文字数カウント」を試す...", "「単語数カウント」または「画像圧縮」を試す...", "「PDF結合」または「計算機」を試す..."],
  vi: ["Tìm công cụ — thử \"đếm từ\"...", "Thử \"đếm ký tự\" hoặc \"nén ảnh\"...", "Thử \"gộp pdf\" hoặc \"máy tính\"..."],
  tr: ["Araç ara — \"kelime sayacı\" dene...", "\"Kelime say\" veya \"resim sıkıştır\" dene...", "\"PDF birleştir\" veya \"hesap makinesi\" dene..."],
  ko: ["도구 검색 — '단어 수 세기'를 시도하세요...", "'글자 수 세기' 또는 '이미지 압축'을 시도하세요...", "'PDF 합치기' 또는 '계산기'를 시도하세요..."],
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

const SCREEN_SIZE_SLUG_PARTS = new Set([
  'inches-screen-size',
  'centimeters-screen-size',
  'pixels-screen-size',
  'points-screen-size',
  'picas-screen-size',
  'em-screen-size',
  'rem-screen-size',
]);

const ACCELERATION_SLUG_PARTS = new Set([
  'meters-per-second-squared',
  'feet-per-second-squared',
  'g-force',
  'gal',
  'kilometers-per-hour-per-second',
  'miles-per-hour-per-second',
]);

const CAPACITANCE_SLUG_PARTS = new Set([
  'farad',
  'millifarad',
  'microfarad',
  'nanofarad',
  'picofarad',
  'abfarad',
]);

const DYNAMIC_VISCOSITY_SLUG_PARTS = new Set([
  'pascal-second',
  'millipascal-second',
  'centipoise',
  'poise',
  'pound-per-foot-second',
  'poundal-second-per-sq-ft',
]);

const ELECTRIC_CHARGE_SLUG_PARTS = new Set([
  'coulomb',
  'millicoulomb',
  'microcoulomb',
  'ampere-hour',
  'milliampere-hour',
  'franklin',
]);

const MAGNETIC_FLUX_SLUG_PARTS = new Set([
  'weber',
  'milliweber',
  'maxwell',
  'volt-second',
  'tesla-sq-meter',
  'gauss-sq-cm',
]);

const MASS_FLOW_RATE_SLUG_PARTS = new Set([
  'kg-per-second',
  'g-per-second',
  'lb-per-second',
  'tonnes-per-hour',
  'kg-per-hour',
  'lb-per-hour',
]);

const ELECTRIC_VOLTAGE_SLUG_PARTS = new Set([
  'volt',
  'millivolt',
  'microvolt',
  'kilovolt',
  'megavolt',
  'abvolt',
]);

const MOLAR_AMOUNT_SLUG_PARTS = new Set([
  'mole',
  'millimole',
  'micromole',
  'kilomole',
  'pound-mole',
  'gram-mole',
]);

const RADIATION_DOSE_SLUG_PARTS = new Set([
  'gray',
  'milligray',
  'sievert',
  'millisievert',
  'rad',
  'rem',
]);

const TYPOGRAPHY_SLUG_PARTS = new Set([
  'point',
  'pixel',
  'pica',
  'em',
  'rem',
  'percent',
]);

const FUEL_ECONOMY_SLUG_PARTS = new Set([
  'miles-per-gallon-us',
  'miles-per-gallon-uk',
  'kilometers-per-liter',
  'liters-per-100-km',
  'miles-per-liter',
  'gallons-per-100-miles',
]);

const CONDUCTANCE_SLUG_PARTS = new Set([
  'siemens',
  'millisiemens',
  'microsiemens',
  'mho',
  'kilomho',
]);

const ELECTRIC_RESISTANCE_SLUG_PARTS = new Set([
  'ohm',
  'kiloohm',
  'megaohm',
  'milliohm',
  'abohm',
]);

const INDUCTANCE_SLUG_PARTS = new Set([
  'henry',
  'millihenry',
  'microhenry',
  'nanohenry',
  'abhenry',
]);

const ELECTRIC_FIELD_SLUG_PARTS = new Set([
  'volts-per-meter',
  'kilovolts-per-meter',
  'millivolts-per-meter',
  'newtons-per-coulomb',
  'statvolt-per-cm',
]);

const WAVE_NUMBER_SLUG_PARTS = new Set([
  'per-meter',
  'per-centimeter',
  'per-millimeter',
  'per-inch',
  'kayser',
]);

const THERMAL_CONDUCTIVITY_SLUG_PARTS = new Set([
  'watts-per-meter-kelvin',
  'btu-per-hour-foot-fahrenheit',
  'cal-per-second-cm-celsius',
  'kcal-per-hour-meter-celsius',
]);

const SURFACE_TENSION_SLUG_PARTS = new Set([
  'newtons-per-meter',
  'dynes-per-centimeter',
  'pound-per-foot',
  'erg-per-sq-cm',
]);

const SPECIFIC_VOLUME_SLUG_PARTS = new Set([
  'cubic-meters-per-kg',
  'cubic-feet-per-lb',
  'liters-per-kg',
  'gallons-per-lb',
]);

const MOMENT_OF_INERTIA_SLUG_PARTS = new Set([
  'kg-sq-meter',
  'g-sq-centimeter',
  'lb-sq-foot',
  'slug-sq-foot',
]);

const SPECIFIC_HEAT_SLUG_PARTS = new Set([
  'joules-per-kg-kelvin',
  'btu-per-lb-fahrenheit',
  'cal-per-g-celsius',
  'kj-per-kg-kelvin',
]);

const HEAT_TRANSFER_COEFFICIENT_SLUG_PARTS = new Set([
  'watts-per-sq-meter-kelvin',
  'btu-per-hour-sq-foot-fahrenheit',
  'cal-per-second-sq-cm-celsius',
]);

const MOLAR_VOLUME_SLUG_PARTS = new Set([
  'cubic-meters-per-mole',
  'liters-per-mole',
  'cubic-feet-per-mole',
]);

const ANGULAR_MOMENTUM_SLUG_PARTS = new Set([
  'kg-sq-meter-per-second',
  'joule-second',
  'erg-second',
]);

const IMPULSE_SLUG_PARTS = new Set([
  'newton-second',
  'pound-second',
  'dyne-second',
]);

const MAGNETIC_FIELD_STRENGTH_SLUG_PARTS = new Set([
  'ampere-per-meter',
  'oersted',
  'gilbert-per-cm',
]);

const ENERGY_DENSITY_SLUG_PARTS = new Set([
  'joules-per-liter',
  'btu-per-gallon',
  'kwh-per-liter',
]);

const ENGINE_DISPLACEMENT_SLUG_PARTS = new Set([
  'cubic-centimeters-displacement',
  'cubic-inches-displacement',
  'liters-displacement',
]);

const COOKING_VOLUME_SLUG_PARTS = new Set([
  'cup',
  'tablespoon',
  'teaspoon',
  'milliliter',
  'fluid-ounce',
  'liter',
  'pint',
  'quart',
]);

const POWER_DENSITY_SLUG_PARTS = new Set([
  'watts-per-sq-meter',
  'btu-per-hour-sq-foot',
]);

const CHOLESTEROL_SLUG_PARTS = new Set([
  'mg-per-dl-cholesterol',
  'mmol-per-l-cholesterol',
]);

const BLOOD_GLUCOSE_SLUG_PARTS = new Set([
  'mg-per-dl-glucose',
  'mmol-per-l-glucose',
  'g-per-l-glucose',
  'mg-percent-glucose',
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
  if (catSlug === 'unit-conversion-screen-size') return 'unit-conversion-screen-size';
  if (catSlug === 'unit-conversion-acceleration') return 'unit-conversion-acceleration';
  if (catSlug === 'unit-conversion-capacitance') return 'unit-conversion-capacitance';
  if (catSlug === 'unit-conversion-dynamic-viscosity') return 'unit-conversion-dynamic-viscosity';
  if (catSlug === 'unit-conversion-electric-charge') return 'unit-conversion-electric-charge';
  if (catSlug === 'unit-conversion-magnetic-flux') return 'unit-conversion-magnetic-flux';
  if (catSlug === 'unit-conversion-mass-flow-rate') return 'unit-conversion-mass-flow-rate';
  if (catSlug === 'unit-conversion-electric-voltage') return 'unit-conversion-electric-voltage';
  if (catSlug === 'unit-conversion-molar-amount') return 'unit-conversion-molar-amount';
  if (catSlug === 'unit-conversion-radiation-dose') return 'unit-conversion-radiation-dose';
  if (catSlug === 'unit-conversion-typography') return 'unit-conversion-typography';
  if (catSlug === 'unit-conversion-fuel-economy') return 'unit-conversion-fuel-economy';
  if (catSlug === 'unit-conversion-conductance') return 'unit-conversion-conductance';
  if (catSlug === 'unit-conversion-electric-resistance') return 'unit-conversion-electric-resistance';
  if (catSlug === 'unit-conversion-inductance') return 'unit-conversion-inductance';
  if (catSlug === 'unit-conversion-electric-field') return 'unit-conversion-electric-field';
  if (catSlug === 'unit-conversion-wave-number') return 'unit-conversion-wave-number';
  if (catSlug === 'unit-conversion-thermal-conductivity') return 'unit-conversion-thermal-conductivity';
  if (catSlug === 'unit-conversion-surface-tension') return 'unit-conversion-surface-tension';
  if (catSlug === 'unit-conversion-specific-volume') return 'unit-conversion-specific-volume';
  if (catSlug === 'unit-conversion-moment-of-inertia') return 'unit-conversion-moment-of-inertia';
  if (catSlug === 'unit-conversion-specific-heat') return 'unit-conversion-specific-heat';
  if (catSlug === 'unit-conversion-heat-transfer-coefficient') return 'unit-conversion-heat-transfer-coefficient';
  if (catSlug === 'unit-conversion-molar-volume') return 'unit-conversion-molar-volume';
  if (catSlug === 'unit-conversion-angular-momentum') return 'unit-conversion-angular-momentum';
  if (catSlug === 'unit-conversion-impulse') return 'unit-conversion-impulse';
  if (catSlug === 'unit-conversion-magnetic-field-strength') return 'unit-conversion-magnetic-field-strength';
  if (catSlug === 'unit-conversion-energy-density') return 'unit-conversion-energy-density';
  if (catSlug === 'unit-conversion-engine-displacement') return 'unit-conversion-engine-displacement';
  if (catSlug === 'unit-conversion-cooking-volume') return 'unit-conversion-cooking-volume';
  if (catSlug === 'unit-conversion-power-density') return 'unit-conversion-power-density';
  if (catSlug === 'unit-conversion-cholesterol') return 'unit-conversion-cholesterol';
  if (catSlug === 'unit-conversion-blood-glucose') return 'unit-conversion-blood-glucose';
  if (catSlug === 'calculator-math') return 'calculator-math';
  if (catSlug === 'text-utilities') return 'text-utilities';
  if (catSlug === 'developer-utilities') return 'developer-utilities';
  if (catSlug === 'generators') return 'generators';
  if (catSlug === 'design-utilities') return 'design-utilities';
  if (catSlug === 'finance-calculators') return 'finance-calculators';
  if (catSlug === 'everyday-calculators') return 'everyday-calculators';
  if (catSlug === 'geometry-calculators') return 'geometry-calculators';
  if (catSlug === 'statistics-calculators') return 'statistics-calculators';
  if (catSlug === 'physics-calculators') return 'physics-calculators';
  if (catSlug === 'engineering-calculators') return 'engineering-calculators';
  if (catSlug === 'chemistry-calculators') return 'chemistry-calculators';
  if (catSlug === 'business-calculators') return 'business-calculators';
  if (catSlug === 'electrical-calculators') return 'electrical-calculators';
  if (catSlug === 'cooking-calculators') return 'cooking-calculators';
  if (catSlug === 'sports-calculators') return 'sports-calculators';
  if (catSlug === 'pdf-utilities') return 'pdf';
  if (catSlug === 'image-utilities') return 'image';
  if (catSlug === 'file-utilities') return 'file-utilities';
  if (catSlug === 'creator-utilities') return 'creator-utilities';
  if (catSlug === 'seo-marketing-utilities') return 'seo-marketing-utilities';
  if (catSlug === 'everyday-education-utilities') return 'everyday-education-utilities';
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
    if (SCREEN_SIZE_SLUG_PARTS.has(fromPart) && SCREEN_SIZE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-screen-size';
    }
    if (ACCELERATION_SLUG_PARTS.has(fromPart) && ACCELERATION_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-acceleration';
    }
    if (CAPACITANCE_SLUG_PARTS.has(fromPart) && CAPACITANCE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-capacitance';
    }
    if (DYNAMIC_VISCOSITY_SLUG_PARTS.has(fromPart) && DYNAMIC_VISCOSITY_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-dynamic-viscosity';
    }
    if (ELECTRIC_CHARGE_SLUG_PARTS.has(fromPart) && ELECTRIC_CHARGE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-electric-charge';
    }
    if (MAGNETIC_FLUX_SLUG_PARTS.has(fromPart) && MAGNETIC_FLUX_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-magnetic-flux';
    }
    if (MASS_FLOW_RATE_SLUG_PARTS.has(fromPart) && MASS_FLOW_RATE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-mass-flow-rate';
    }
    if (ELECTRIC_VOLTAGE_SLUG_PARTS.has(fromPart) && ELECTRIC_VOLTAGE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-electric-voltage';
    }
    if (MOLAR_AMOUNT_SLUG_PARTS.has(fromPart) && MOLAR_AMOUNT_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-molar-amount';
    }
    if (RADIATION_DOSE_SLUG_PARTS.has(fromPart) && RADIATION_DOSE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-radiation-dose';
    }
    if (TYPOGRAPHY_SLUG_PARTS.has(fromPart) && TYPOGRAPHY_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-typography';
    }
    if (FUEL_ECONOMY_SLUG_PARTS.has(fromPart) && FUEL_ECONOMY_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-fuel-economy';
    }
    if (CONDUCTANCE_SLUG_PARTS.has(fromPart) && CONDUCTANCE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-conductance';
    }
    if (ELECTRIC_RESISTANCE_SLUG_PARTS.has(fromPart) && ELECTRIC_RESISTANCE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-electric-resistance';
    }
    if (INDUCTANCE_SLUG_PARTS.has(fromPart) && INDUCTANCE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-inductance';
    }
    if (ELECTRIC_FIELD_SLUG_PARTS.has(fromPart) && ELECTRIC_FIELD_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-electric-field';
    }
    if (WAVE_NUMBER_SLUG_PARTS.has(fromPart) && WAVE_NUMBER_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-wave-number';
    }
    if (THERMAL_CONDUCTIVITY_SLUG_PARTS.has(fromPart) && THERMAL_CONDUCTIVITY_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-thermal-conductivity';
    }
    if (SURFACE_TENSION_SLUG_PARTS.has(fromPart) && SURFACE_TENSION_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-surface-tension';
    }
    if (SPECIFIC_VOLUME_SLUG_PARTS.has(fromPart) && SPECIFIC_VOLUME_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-specific-volume';
    }
    if (MOMENT_OF_INERTIA_SLUG_PARTS.has(fromPart) && MOMENT_OF_INERTIA_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-moment-of-inertia';
    }
    if (SPECIFIC_HEAT_SLUG_PARTS.has(fromPart) && SPECIFIC_HEAT_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-specific-heat';
    }
    if (HEAT_TRANSFER_COEFFICIENT_SLUG_PARTS.has(fromPart) && HEAT_TRANSFER_COEFFICIENT_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-heat-transfer-coefficient';
    }
    if (MOLAR_VOLUME_SLUG_PARTS.has(fromPart) && MOLAR_VOLUME_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-molar-volume';
    }
    if (ANGULAR_MOMENTUM_SLUG_PARTS.has(fromPart) && ANGULAR_MOMENTUM_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-angular-momentum';
    }
    if (IMPULSE_SLUG_PARTS.has(fromPart) && IMPULSE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-impulse';
    }
    if (MAGNETIC_FIELD_STRENGTH_SLUG_PARTS.has(fromPart) && MAGNETIC_FIELD_STRENGTH_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-magnetic-field-strength';
    }
    if (ENERGY_DENSITY_SLUG_PARTS.has(fromPart) && ENERGY_DENSITY_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-energy-density';
    }
    if (ENGINE_DISPLACEMENT_SLUG_PARTS.has(fromPart) && ENGINE_DISPLACEMENT_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-engine-displacement';
    }
    if (
      (fromPart === 'fluid-ounce' && COOKING_VOLUME_SLUG_PARTS.has(toPart)) ||
      (toPart === 'fluid-ounce' && COOKING_VOLUME_SLUG_PARTS.has(fromPart))
    ) {
      return 'unit-conversion-cooking-volume';
    }
    if (POWER_DENSITY_SLUG_PARTS.has(fromPart) && POWER_DENSITY_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-power-density';
    }
    if (CHOLESTEROL_SLUG_PARTS.has(fromPart) && CHOLESTEROL_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-cholesterol';
    }
    if (BLOOD_GLUCOSE_SLUG_PARTS.has(fromPart) && BLOOD_GLUCOSE_SLUG_PARTS.has(toPart)) {
      return 'unit-conversion-blood-glucose';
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
      bn: 'যৌথ শব্দ ও অক্ষর গণনাকারী',
      es: "Contador de palabras y caracteres",
      fr: "Compteur de mots et de caractères",
      pt: "Contador de palavras e caracteres",
      id: "Penghitung kata dan karakter",
      ru: "Счётчик слов и символов",
      de: "Wörter- und Zeichenzähler",
      ja: "単語数・文字数カウンター",
      vi: "Bộ đếm từ và ký tự",
      tr: "Kelime ve Karakter Sayacı",
      ko: "단어 및 글자 수 카운터",
    },
    summary: {
      en: 'Count words, characters with or without spaces, sentences, paragraphs, reading time, and UTF-8 bytes in real time.',
      ur: 'الفاظ، حروف (فاصلے سمیت اور بغیر)، جملے، پیراگراف، مطالعہ کا وقت اور متن کا حجم فوری گنیں۔',
      hi: 'बिना अपलोड किए अपने ब्राउज़र में शब्द, अक्षर (स्पेस सहित या बिना), वाक्य, पैराग्राफ, पढ़ने का समय और UTF-8 बाइट्स तुरंत गिनें।',
      ar: 'احسب الكلمات والحروف (مع المسافات وبدونها) والجمل والفقرات ووقت القراءة وحجم UTF-8 فوراً داخل متصفحك.',
      bn: 'আপলোড ছাড়াই আপনার ব্রাউজারে তাৎক্ষণিকভাবে শব্দ, অক্ষর (স্পেসসহ বা ছাড়া), বাক্য, অনুচ্ছেদ, পড়ার সময় এবং UTF-8 বাইট গুনুন।',
      es: "Cuenta palabras, caracteres, frases, tiempo de lectura y bytes UTF-8 al instante en tu navegador, sin subir nada.",
      fr: "Comptez instantanément mots, caractères, phrases, temps de lecture et octets UTF-8 dans votre navigateur, sans envoi.",
      pt: "Conte palavras, caracteres, frases, tempo de leitura e bytes UTF-8 instantaneamente no navegador, sem enviar nada.",
      id: "Hitung kata, karakter, kalimat, waktu membaca, dan byte UTF-8 langsung di browser tanpa mengunggah apa pun.",
      ru: "Мгновенно считайте слова, символы, предложения, время чтения и байты UTF-8 в браузере без загрузки данных.",
      de: "Zähle Wörter, Zeichen, Sätze, Lesezeit und UTF-8-Bytes sofort in deinem Browser, ohne etwas hochzuladen.",
      ja: "単語、文字、文、読書時間、UTF-8バイトをブラウザで即座に数えます。アップロードは不要です。",
      vi: "Đếm từ, ký tự, câu, thời gian đọc và byte UTF-8 ngay trong trình duyệt, không tải lên gì cả.",
      tr: "Kelime, karakter, cümle, okuma süresi ve UTF-8 baytlarını tarayıcında anında say, yükleme yok.",
      ko: "단어, 글자, 문장, 읽기 시간, UTF-8 바이트를 브라우저에서 즉시 세세요. 업로드는 없습니다.",
    },
    seoTitle: {
      en: 'Combined Word & Character Counter — ToolVerse',
      ur: 'لفظ اور حرف شمار کنندہ — ToolVerse',
      hi: 'शब्द और अक्षर काउंटर — ToolVerse',
      ar: 'عداد الكلمات والحروف المشترك — ToolVerse',
      bn: 'যৌথ শব্দ ও অক্ষর গণনাকারী — ToolVerse',
      es: "Contador de palabras y caracteres — ToolVerse",
      fr: "Compteur de mots et de caractères — ToolVerse",
      pt: "Contador de palavras e caracteres — ToolVerse",
      id: "Penghitung kata dan karakter — ToolVerse",
      ru: "Счётчик слов и символов — ToolVerse",
      de: "Wörter- und Zeichenzähler — ToolVerse",
      ja: "単語数・文字数カウンター — ToolVerse",
      vi: "Bộ đếm từ và ký tự — ToolVerse",
      tr: "Kelime ve Karakter Sayacı — ToolVerse",
      ko: "단어 및 글자 수 카운터 — ToolVerse",
    },
    seoDescription: {
      en: 'Count words and characters across English and Urdu with zero uploads and instant browser-side metrics.',
      ur: 'انگریزی اور اردو متن کے الفاظ، حروف اور جملے بغیر کسی فائل اپ لوڈ کے گنیں۔',
      hi: 'अपने ब्राउज़र में शून्य अपलोड के साथ तुरंत शब्द, अक्षर और वाक्य गिनें।',
      ar: 'احسب الكلمات والحروف والجمل مباشرة في متصفحك بدون رفع أي ملفات.',
      bn: 'কোনো ফাইল আপলোড ছাড়াই আপনার ব্রাউজারে দ্রুত শব্দ, অক্ষর ও বাক্য গুনুন।',
      es: "Cuenta palabras y caracteres en tu navegador sin subir archivos.",
      fr: "Comptez mots et caractères dans votre navigateur sans envoyer de fichier.",
      pt: "Conte palavras e caracteres no navegador sem enviar arquivos.",
      id: "Hitung kata dan karakter di browser tanpa mengunggah berkas.",
      ru: "Считайте слова и символы в браузере без загрузки файлов.",
      de: "Zähle Wörter und Zeichen in deinem Browser, ohne Dateien hochzuladen.",
      ja: "ファイルをアップロードせずにブラウザで単語と文字を数えます。",
      vi: "Đếm từ và ký tự trong trình duyệt mà không tải tệp lên.",
      tr: "Dosya yüklemeden tarayıcında kelime ve karakter say.",
      ko: "파일을 업로드하지 않고 브라우저에서 단어와 글자를 세세요.",
    },
    category: {
      en: 'Writing & Text',
      ur: 'تحریر اور متن',
      hi: 'टेक्स्ट और लेखन',
      ar: 'النصوص والكتابة',
      bn: 'লেখালেখি ও টেক্সট',
      es: "Texto y escritura",
      fr: "Texte et écriture",
      pt: "Texto e escrita",
      id: "Teks dan penulisan",
      ru: "Текст и письмо",
      de: "Text und Schreiben",
      ja: "テキストと執筆",
      vi: "Văn bản và viết",
      tr: "Metin ve Yazı",
      ko: "텍스트와 글쓰기",
    },
    processingLabel: {
      en: 'Runs in your browser',
      ur: 'آپ کے براؤزر میں چلتا ہے',
      hi: 'आपके ब्राउज़र में चलता है',
      ar: 'يعمل في متصفحك',
      bn: 'আপনার ব্রাউজারেই চলে',
      es: "Funciona en tu navegador",
      fr: "Fonctionne dans votre navigateur",
      pt: "Funciona no seu navegador",
      id: "Berjalan di browser Anda",
      ru: "Работает в вашем браузере",
      de: "Läuft in deinem Browser",
      ja: "ブラウザで動作します",
      vi: "Chạy trong trình duyệt của bạn",
      tr: "Tarayıcında çalışır",
      ko: "브라우저에서 실행됩니다",
    },
    languagesLabel: {
      en: 'English · اردو · العربية (Draft) · हिन्दी (Draft) · বাংলা (Draft)',
      ur: 'اردو · English · العربية (مسودہ) · हिन्दी (مسودہ) · বাংলা (مسودہ)',
      hi: 'हिन्दी (ड्राफ्ट) · English · اردو',
      ar: 'العربية (مسودة) · English · اردو',
      bn: 'বাংলা (খসড়া) · English · اردو',
      es: "Español (Borrador) · English · اردو",
      fr: "Français (Brouillon) · English · اردو",
      pt: "Português (Rascunho) · English · اردو",
      id: "Bahasa Indonesia (Draf) · English · اردو",
      ru: "Русский (Черновик) · English · اردو",
      de: "Deutsch (Entwurf) · English · اردو",
      ja: "日本語（下書き） · English · اردو",
      vi: "Tiếng Việt (Bản nháp) · English · اردو",
      tr: "Türkçe (Taslak) · English · اردو",
      ko: "한국어 (초안) · English · اردو",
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
      'শব্দ গণনা', 'শব্দ কাউন্টার', 'শব্দ গুনুন', 'অক্ষর গণনা', 'বাক্য', 'অনুচ্ছেদ', 'পড়ার সময়',
      'shobdo gonona', 'shobdo gona', 'shobdo counter', 'word counter bengali', 'word counter bangla', 'bangla word counter', 'akkhor gonona',
      "contador de palabras", "contar palabras", "contador de caracteres", "cuántas palabras", "tiempo de lectura", "compteur de mots", "compter les mots", "compteur de caractères", "nombre de mots", "temps de lecture", "contador de palavras", "contar palavras", "contador de caracteres", "quantas palavras", "tempo de leitura", "penghitung kata", "hitung kata", "penghitung karakter", "jumlah kata", "waktu membaca", "счётчик слов", "подсчёт слов", "счётчик символов", "сколько слов", "время чтения", "wörter zählen", "wörterzähler", "zeichen zählen", "wortanzahl", "lesezeit", "文字数カウント", "単語数カウント", "文字数", "単語数", "読書時間", "đếm từ", "đếm ký tự", "số từ", "thời gian đọc", "kelime sayacı", "kelime say", "karakter sayacı", "kaç kelime", "okuma süresi", "단어 수 세기", "글자 수 세기", "단어 수", "글자 수", "읽기 시간",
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
    { label: 'Password generator', query: 'password generator' },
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
    { label: 'Password generator', query: 'password generator' },
    { label: 'PDF मर्ज', query: 'pdf' },
  ],
  ar: [
    { label: 'عد الكلمات', query: 'عد الكلمات' },
    { label: 'عداد الكلمات', query: 'عداد الكلمات' },
    { label: 'adad al-kalimat', query: 'adad al-kalimat' },
    { label: 'Password generator', query: 'password generator' },
  ],
  bn: [
    { label: 'শব্দ গণনা', query: 'শব্দ গণনা' },
    { label: 'shobdo gonona', query: 'shobdo gonona' },
    { label: 'Password generator', query: 'password generator' },
    { label: 'PDF মার্জ', query: 'pdf' },
  ],
  es: [{ label: "Contador de palabras", query: "contador de palabras" }, { label: "Contar palabras", query: "contar palabras" }, { label: "Generador de contraseñas", query: "password generator" }, { label: "Unir PDF", query: "pdf" }],
  fr: [{ label: "Compteur de mots", query: "compteur de mots" }, { label: "Compter les mots", query: "compter les mots" }, { label: "Mot de passe", query: "password generator" }, { label: "Fusionner PDF", query: "pdf" }],
  pt: [{ label: "Contador de palavras", query: "contador de palavras" }, { label: "Contar palavras", query: "contar palavras" }, { label: "Senha", query: "password generator" }, { label: "Juntar PDF", query: "pdf" }],
  id: [{ label: "Penghitung kata", query: "penghitung kata" }, { label: "Hitung kata", query: "hitung kata" }, { label: "Kata sandi", query: "password generator" }, { label: "Gabung PDF", query: "pdf" }],
  ru: [{ label: "Счётчик слов", query: "счётчик слов" }, { label: "Подсчёт слов", query: "подсчёт слов" }, { label: "Пароль", query: "password generator" }, { label: "Объединить PDF", query: "pdf" }],
  de: [{ label: "Wörter zählen", query: "wörter zählen" }, { label: "Wörterzähler", query: "wörterzähler" }, { label: "Passwort", query: "password generator" }, { label: "PDF zusammenführen", query: "pdf" }],
  ja: [{ label: "文字数カウント", query: "文字数カウント" }, { label: "単語数カウント", query: "単語数カウント" }, { label: "パスワード", query: "password generator" }, { label: "PDF結合", query: "pdf" }],
  vi: [{ label: "Đếm từ", query: "đếm từ" }, { label: "Đếm ký tự", query: "đếm ký tự" }, { label: "Mật khẩu", query: "password generator" }, { label: "Gộp PDF", query: "pdf" }],
  tr: [{ label: "Kelime sayacı", query: "kelime sayacı" }, { label: "Kelime say", query: "kelime say" }, { label: "Şifre", query: "password generator" }, { label: "PDF birleştir", query: "pdf" }],
  ko: [{ label: "단어 수 세기", query: "단어 수 세기" }, { label: "글자 수 세기", query: "글자 수 세기" }, { label: "비밀번호", query: "password generator" }, { label: "PDF 합치기", query: "pdf" }],
};

export const SAMPLE_TEXTS: Record<Lang, string> = {
  en: `Good tools stay out of your way. They open cleanly, accept what you bring them, and return an honest answer without asking you to create an account or upload private drafts to a distant server.

Whether you are trimming an application answer to two hundred words, checking reading time for a five-minute talk, or verifying character limits in two scripts at once, every calculation here stays inside your own browser memory.`,
  ur: `اچھے اوزار آپ کے کام میں رکاوٹ نہیں بنتے۔ وہ فوراً کھلتے ہیں، آپ کی تحریر قبول کرتے ہیں، اور بغیر کسی اکاؤنٹ یا فائل اپلوڈ کے درست نتیجہ دیتے ہیں۔

چاہے آپ کسی درخواست کے لیے دو سو الفاظ پورے کر رہے ہوں، اپنی تقریر کا وقت جانچ رہے ہوں، یا اردو اور انگریزی دونوں زبانوں میں حروف گن رہے ہوں، ہر حساب آپ کے اپنے براؤزر کے اندر رہتا ہے۔`,
  hi: `अच्छे उपकरण आपके रास्ते में नहीं आते। वे साफ़-सुथरे खुलते हैं, आपकी बात स्वीकार करते हैं, और बिना खाता बनाए या सर्वर पर अपलोड किए सीधा परिणाम देते हैं।`,
  ar: `أدوات يومية سريعة ومجانية دائمًا، تعمل على هذا الجهاز فقط.`,
  bn: `প্রতিদিনের টুল, দ্রুত এবং সবসময় ফ্রি।`,
  es: "Herramientas diarias, rápidas y siempre gratis.",
  fr: "Des outils quotidiens, rapides et toujours gratuits.",
  pt: "Ferramentas diárias, rápidas e sempre gratuitas.",
  id: "Alat harian, cepat, dan selalu gratis.",
  ru: "Повседневные инструменты, быстрые и всегда бесплатные.",
  de: "Alltagswerkzeuge, schnell und immer kostenlos.",
  ja: "日常のツール、速くて常に無料です。",
  vi: "Công cụ hằng ngày, nhanh và luôn miễn phí.",
  tr: "Günlük araçlar, hızlı ve her zaman ücretsiz.",
  ko: "일상 도구, 빠르고 항상 무료입니다.",
};

const UI_COPY_BASE = {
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
    langMenuSummary: 'Languages (2 Live · 13 Draft · 15 Soon)',
    footerLangStatus: '2 Live · 13 Draft · 15 Soon',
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
    langMenuSummary: 'زبانیں (2 لائیو · 13 مسودہ · 15 جلد)',
    footerLangStatus: '2 لائیو · 13 مسودہ · 15 جلد',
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
    langMenuSummary: 'भाषाएँ (2 लाइव · 13 ड्राफ्ट · 15 शीघ्र)',
    footerLangStatus: '2 लाइव · 13 ड्राफ्ट · 15 शीघ्र',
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
    langMenuSummary: 'اللغات (2 متاحة · 13 مسودة · 15 قريباً)',
    footerLangStatus: '2 متاحة · 13 مسودة · 15 قريباً',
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
  bn: {
    brand: 'Toolverse',
    brandTagline: 'বিনামূল্যে ব্রাউজার টুল',
    navHome: 'টুলস',
    navAllTools: 'সব টুলস',
    navCounter: 'শব্দ গণনাকারী',
    navTasks: 'বিভাগসমূহ',
    navPrivacy: 'গোপনীয়তা',
    searchShortcutHint: '⌘K',
    searchTriggerLabel: 'টুল খুঁজুন',
    langName: 'বাংলা',
    otherLangName: 'English',
    switchLangAria: 'ভাষার মেনু খুলুন',
    langMenuSummary: 'ভাষা (2 লাইভ · 13 খসড়া · 15 শীঘ্রই)',
    footerLangStatus: '2 লাইভ · 13 খসড়া · 15 শীঘ্রই',
    skipToContent: 'মূল বিষয়বস্তুতে যান',
    themeLight: 'হালকা',
    themeDark: 'অন্ধকার',
    themesLabel: 'থিম',
    switchThemeAria: 'রঙের থিম বদলান',
    switchPolarityAria: 'হালকা বা অন্ধকার মোড বদলান',
    langSoonBadge: 'শীঘ্রই',
    langDraftBadge: 'খসড়া',
    draftNotice: 'মেশিন-অনুবাদিত — ত্রুটির রিপোর্ট করুন',
    draftReportLinkLabel: 'ত্রুটির রিপোর্ট করুন',
    notYetTranslatedNotice: 'এখনো অনুবাদ করা হয়নি — ইংরেজিতে দেখানো হচ্ছে',
    heroEyebrow: 'চিরকাল ফ্রি · লগইন নেই · 0 B আপলোড',
    heroHeadline: 'প্রতিদিনের টুল, স্পষ্ট, দ্রুত — এবং সবসময় ফ্রি।',
    heroHeadlineStart: 'প্রতিদিনের টুল, ',
    heroHeadlineItalic: 'স্পষ্ট, দ্রুত',
    heroHeadlineEnd: ' — এবং সবসময় ফ্রি।',
    heroSubhead:
      'শব্দ গুনুন, ছবি ছোট করুন, PDF জোড়া লাগান, JSON যাচাই করুন এবং কয়েক সেকেন্ডে একক রূপান্তর করুন — কোনো আপলোড ছাড়াই সরাসরি আপনার ডিভাইসে।',
    searchPlaceholder: 'টুল খুঁজুন — যেমন "শব্দ গণনা" বা "shobdo gonona"...',
    searchButton: 'টুল খুঁজুন',
    statsToolsLabel: 'তৈরি টুল',
    statsUploadedLabel: 'কখনও আপলোড হয়নি',
    statsLanguagesLabel: 'পরিকল্পিত ভাষা',
    trustCardBadge: 'শুধু এই ডিভাইসেই চলছে — 0 B',
    trustCardSub: 'প্রতিটি টুল সরাসরি আপনার ব্রাউজার মেমোরিতে চলে। এমনকি অফলাইনেও।',
    marqueeAriaLabel: 'নির্বাচিত ব্রাউজার টুলগুলোর সারি',
    filterAllLabel: 'সব',
    openToolCta: 'টুল খুলুন',
    liveBenchBadge: 'দ্রুত শব্দ গণনাকারী',
    liveBenchHint: 'এখানেই লিখে পরীক্ষা করুন অথবা সম্পূর্ণ টুল খুলুন:',
    openFullInstrument: 'শব্দ গণনাকারী খুলুন',
    urduBannerText: 'ইংরেজি ইন্টারফেস দেখতে চান?',
    urduBannerAction: 'Toolverse ইংরেজিতে দেখুন',
    dismissLabel: 'বন্ধ করুন',
    guidedEyebrow: 'বিভাগ অনুযায়ী ব্রাউজ করুন',
    guidedHeading: 'সব ব্রাউজার টুল',
    guidedLead: 'নিচের বিভাগ থেকে বেছে নিন বা কোনো লগইন ছাড়াই সরাসরি যেকোনো টুল খুলুন।',
    ledgerEyebrow: 'নির্বাচিত ও সংরক্ষিত',
    ledgerHeading: 'দ্রুত প্রবেশ',
    ledgerLead: 'সরাসরি শব্দ গণনাকারীতে যান অথবা এই ব্রাউজারে সংরক্ষিত টুলগুলো খুলুন।',
    statusLive: 'লাইভ ও যাচাইকৃত',
    statusPlanned: 'শীঘ্রই আসছে',
    freeForever: 'চিরকাল ফ্রি',
    saveLabel: 'সংরক্ষণ করুন',
    savedLabel: 'সংরক্ষিত',
    savedHeading: 'আপনার সংরক্ষিত ও সাম্প্রতিক টুল',
    savedEmpty: 'দ্রুত ব্যবহারের জন্য যেকোনো টুল সংরক্ষণ করুন বা শব্দ গণনাকারী খুলুন।',
    clearHistory: 'স্থানীয় তালিকা মুছুন',
    privacyEyebrow: 'সৎ প্রতিশ্রুতি',
    privacyHeading: 'কোনো আপলোড নেই। কোনো ফি নেই।',
    privacyPoints: [
      {
        title: '0 বাইট আপলোড',
        body: 'লেখা পরীক্ষা, ছবি সংকোচন, PDF সম্পাদনা ও সব রূপান্তর সরাসরি আপনার ব্রাউজার মেমোরিতে হয় — ওয়াই-ফাই বন্ধ থাকলেও।',
      },
      {
        title: 'চিরকাল ফ্রি, লগইন নেই',
        body: 'কোনো অ্যাকাউন্ট, দৈনিক সীমা, ওয়াটারমার্ক বা পেইড স্তর নেই। জায়নাব ফাতিমার তৈরি প্রতিটি টুল সবার জন্য উন্মুক্ত।',
      },
      {
        title: 'সৎ ও স্বচ্ছ সংখ্যা',
        body: 'যাচাইকৃত টুলগুলো আজই লাইভ আছে এবং মানব পর্যালোচনা সম্পূর্ণ না হওয়া পর্যন্ত বাকি ভাষাগুলোতে সততার সাথে "খসড়া" বা "শীঘ্রই" লেখা থাকে।',
      },
    ],
    zeroResultsTitle: 'বেঞ্চে মিলে যাওয়া কোনো টুল এখনো নেই।',
    zeroResultsRelax: 'ছোট শব্দ লিখে চেষ্টা করুন, যেমন "শব্দ গণনা", "shobdo gonona", বা "count"।',
    zeroResultsNearest: 'নিকটতম সক্রিয় টুল: যৌথ শব্দ ও অক্ষর গণনাকারী',
    zeroResultsOffer: 'এখনই অফলাইনে শব্দ, অক্ষর বা বাইট গুনতে চান? সরাসরি শব্দ গণনাকারী খুলুন।',
    zeroResultsRequestLabel: 'পরবর্তী কোন টুলটি তৈরি দেখতে চান লিখুন (আপনার ব্রাউজারে সংরক্ষিত):',
    zeroResultsRequestPlaceholder: 'যেমন: ২০০ KB-এর নিচে PDF ছোট করা',
    zeroResultsRequestSubmit: 'স্থানীয় নোট সংরক্ষণ করুন',
    zeroResultsSavedMsg: 'আপনার ব্রাউজারের স্থানীয় অনুরোধ তালিকায় সংরক্ষিত হয়েছে।',
    footerTagline: 'শান্ত, শূন্য-আপলোড ব্রাউজার টুল — চিরকাল ফ্রি।',
    footerColophon: 'জায়নাব ফাতিমা দ্বারা পরিচালিত · চিরকাল ফ্রি, লগইন নেই',
    backToBench: 'হোমে ফিরুন',
    toolTitle: 'যৌথ শব্দ ও অক্ষর গণনাকারী',
    toolJob: 'এক বাইটও আপলোড না করে স্থানীয়ভাবে শব্দ, অক্ষর, বাক্য, পড়ার সময় এবং UTF-8 বাইট মাপুন।',
    inputLabel: 'আপনার লেখা',
    inputPlaceholder: 'এখানে বাংলা, ইংরেজি, উর্দু বা আরবি লেখা টাইপ বা পেস্ট করুন...',
    loadEnSample: 'ইংরেজি নমুনা লোড করুন',
    loadUrSample: 'বাংলা নমুনা লোড করুন',
    loadSampleNative: 'বাংলা নমুনা লোড করুন',
    loadLocalFile: 'স্থানীয় .txt / .md ফাইল খুলুন',
    clearText: 'মুছে ফেলুন',
    readingSpeedLabel: 'পড়ার গতি',
    wpmSlow: '১৮০ শব্দ/মিনিট (ধীর)',
    wpmStandard: '২২০ শব্দ/মিনিট (মানক)',
    wpmFast: '২৬০ শব্দ/মিনিট (দ্রুত)',
    hyphenLabel: 'হাইফেনযুক্ত শব্দকে একটি শব্দ হিসেবে গুনুন',
    statWords: 'শব্দ',
    statCharsWith: 'অক্ষর (স্পেসসহ)',
    statCharsNo: 'অক্ষর (স্পেস ছাড়া)',
    statSentences: 'বাক্য',
    statParagraphs: 'অনুচ্ছেদ',
    statLines: 'লাইন',
    statReadTime: 'পড়ার সময়',
    statSpeakTime: 'বলার সময়',
    statBytes: 'UTF-8 আকার',
    topWordsTitle: 'সবচেয়ে বেশি ব্যবহৃত শব্দ',
    topWordsEmpty: 'শব্দের পুনরাবৃত্তি দেখতে কমপক্ষে দুটি শব্দ লিখুন।',
    copySummary: 'সারাংশ কপি করুন',
    copiedSummary: 'কপি হয়েছে',
    downloadReport: '.txt রিপোর্ট ডাউনলোড করুন',
    limitsTitle: 'সৎ কারিগরি সীমা',
    limitsBody: 'আধুনিক ডেস্কটপ ও মোবাইল ব্রাউজারে ৫,০০০,০০০ অক্ষর পর্যন্ত মসৃণভাবে তাৎক্ষণিক গণনার জন্য পরীক্ষিত। খুব বড় ফাইল আপনার ডিভাইসের মেমোরির ওপর নির্ভর করে।',
    privacyBoxTitle: 'গোপনীয়তা যাচাই',
    privacyBoxBody: 'আপনার লেখা কখনোই আপনার ডিভাইস ছাড়ে না। স্থানীয় ফাইল শুধু ব্রাউজারেই পড়া হয়; নেটওয়ার্ক আপলোড ০ বাইট থাকে।',
    faqTitle: 'ব্যবহারের নিয়ম ও সাধারণ প্রশ্ন',
    faqs: [
      {
        q: 'ToolVerse কি আমার লেখা আপলোড বা সংরক্ষণ করে?',
        a: 'না। প্রতিটি হিসাব সরাসরি আপনার ব্রাউজারে হয়। নেটওয়ার্কে কিছুই পাঠানো হয় না এবং ওয়াই-ফাই বন্ধ রাখলেও এটি কাজ করে।',
      },
      {
        q: 'এটি কি বাংলা, উর্দু, আরবি এবং ইংরেজি শব্দ সঠিকভাবে গোনে?',
        a: 'হ্যাঁ। শব্দ ও বাক্যের সীমানা বাংলা ও দেবনাগরী দাঁড়ি (। ও ॥), উর্দু/আরবি বিরামচিহ্ন এবং ইংরেজি ইউনিকোড অক্ষর সঠিকভাবে চিনতে পারে।',
      },
      {
        q: 'এতে কি কোনো দৈনিক সীমা বা পেইড প্ল্যান আছে?',
        a: 'কখনোই না। প্রতিটি ToolVerse টুল লগইন, ওয়াটারমার্ক বা অক্ষর সীমা ছাড়াই চিরকাল ফ্রি।',
      },
    ],
    reportErrorTitle: 'এই টুলে কোনো সমস্যার রিপোর্ট করুন',
    reportErrorPrompt: 'গণনা বা অনুবাদে কোনো ভুল চোখে পড়েছে? সহজ ভাষায় লিখুন:',
    reportErrorPlaceholder: 'কী হয়েছে লিখুন...',
    reportErrorSubmit: 'স্থানীয় রিপোর্ট জমা দিন',
    reportErrorEmpty: 'পাঠানোর আগে অনুগ্রহ করে সমস্যার একটি ছোট বিবরণ লিখুন।',
    reportErrorThanks: 'ধন্যবাদ। আপনার রিপোর্টটি স্থানীয়ভাবে রেফারেন্স নম্বরসহ সংরক্ষিত হয়েছে:',
    postLaunchAdNote: 'লঞ্চ-পরবর্তী স্পনসর স্থান এখানে সংরক্ষিত — ইনপুট ও ফলাফলের মাঝে কখনো নয়।',
  },
} as const;

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
type UiCopyShape = Widen<(typeof UI_COPY_BASE)['en']>;
const draftUiCopy = (overrides: Partial<UiCopyShape>): UiCopyShape => ({ ...UI_COPY_BASE.en, ...overrides }) as UiCopyShape;

export const UI_COPY: Record<Lang, UiCopyShape> = {
  ...UI_COPY_BASE,
  es: draftUiCopy({
    brandTagline: "HERRAMIENTAS GRATUITAS",
    navHome: "Herramientas",
    navAllTools: "TODAS",
    navCounter: "Contador de palabras",
    navTasks: "Categorías",
    navPrivacy: "Privacidad",
    searchTriggerLabel: "Buscar herramientas",
    langName: "Español",
    switchLangAria: "Abrir menú de idiomas",
    langMenuSummary: "Idiomas (2 en vivo · 13 borrador · 15 pronto)",
    footerLangStatus: "2 en vivo · 13 borrador · 15 pronto",
    skipToContent: "Saltar al contenido",
    themeLight: "Claro",
    themeDark: "Oscuro",
    themesLabel: "Temas",
    langSoonBadge: "Pronto",
    langDraftBadge: "Borrador",
    draftNotice: "Traducido automáticamente — informa de un error",
    draftReportLinkLabel: "Informar de un error",
    notYetTranslatedNotice: "Aún no traducido — se muestra en inglés",
    heroEyebrow: "Gratis siempre · Sin registro · 0 B subidos",
    heroHeadline: "Herramientas diarias, claras, rápidas — y siempre gratis.",
    heroHeadlineStart: "Herramientas diarias, ",
    heroHeadlineItalic: "claras, rápidas",
    heroHeadlineEnd: " — y siempre gratis.",
    heroSubhead: "Cuenta palabras, comprime fotos, une PDF y convierte unidades en segundos, solo en este dispositivo y sin subir nada.",
    searchPlaceholder: "Busca herramientas — prueba \"contador de palabras\"...",
    searchButton: "Buscar",
    statsToolsLabel: "herramientas creadas",
    statsUploadedLabel: "subidos alguna vez",
    statsLanguagesLabel: "idiomas previstos",
    trustCardBadge: "Solo en este dispositivo — 0 B",
    trustCardSub: "Cada herramienta funciona en la memoria de tu navegador, incluso sin conexión.",
    filterAllLabel: "Todo",
    openToolCta: "Abrir herramienta",
    liveBenchBadge: "Contador rápido",
    liveBenchHint: "Escribe aquí o abre el espacio completo:",
    openFullInstrument: "Abrir contador",
    urduBannerText: "¿Prefieres la interfaz en inglés?",
    urduBannerAction: "Ver en inglés",
    dismissLabel: "Cerrar",
    guidedEyebrow: "Explorar por categoría",
    guidedHeading: "Todas las herramientas",
    guidedLead: "Filtra por categoría o abre cualquier herramienta sin registrarte.",
    ledgerEyebrow: "Destacadas y guardadas",
    ledgerHeading: "Acceso rápido",
    ledgerLead: "Abre el contador o tus herramientas guardadas.",
    statusLive: "En vivo y verificado",
    statusPlanned: "Próximamente",
    freeForever: "Gratis siempre",
    saveLabel: "Guardar",
    savedLabel: "Guardado",
    savedHeading: "Tus herramientas guardadas",
    savedEmpty: "Guarda una herramienta o abre el contador para acceso rápido.",
    clearHistory: "Borrar lista local",
    privacyEyebrow: "Garantías honestas",
    privacyHeading: "Sin subidas. Sin pagos.",
    zeroResultsTitle: "Aún no hay una herramienta coincidente.",
    zeroResultsRelax: "Prueba \"contador de palabras\" o \"contar\".",
    zeroResultsNearest: "Herramienta más cercana: Contador de palabras",
    zeroResultsOffer: "Abre el contador de palabras directamente.",
    footerTagline: "Herramientas tranquilas sin subidas — gratis siempre.",
    footerColophon: "Administrado por Zainab Fatima · Gratis siempre, sin registro",
    backToBench: "Volver",
    toolTitle: "Contador de palabras y caracteres",
    toolJob: "Mide palabras, caracteres, frases, tiempo de lectura y bytes UTF-8 localmente sin subir nada.",
    inputLabel: "Tu texto",
    inputPlaceholder: "Escribe o pega tu texto aquí...",
    loadEnSample: "Cargar ejemplo en inglés",
    loadUrSample: "Cargar ejemplo",
    loadSampleNative: "Cargar ejemplo",
    loadLocalFile: "Abrir .txt / .md local",
    clearText: "Borrar",
    readingSpeedLabel: "Ritmo de lectura",
    wpmSlow: "180 ppm (con calma)",
    wpmStandard: "220 ppm (normal)",
    wpmFast: "260 ppm (rápido)",
    hyphenLabel: "Contar palabras con guion como una",
    statWords: "Palabras",
    statCharsWith: "Caracteres (con espacios)",
    statCharsNo: "Caracteres (sin espacios)",
    statSentences: "Frases",
    statParagraphs: "Párrafos",
    statLines: "Líneas",
    statReadTime: "Tiempo de lectura",
    statSpeakTime: "Tiempo al hablar",
    statBytes: "Tamaño UTF-8",
    topWordsTitle: "Palabras más frecuentes",
    topWordsEmpty: "Escribe al menos dos palabras.",
    copySummary: "Copiar resumen",
    copiedSummary: "Copiado",
    downloadReport: "Descargar informe .txt",
    limitsTitle: "Límites técnicos honestos",
    limitsBody: "Probado hasta 5.000.000 de caracteres en navegadores modernos.",
    privacyBoxTitle: "Comprobación de privacidad",
    privacyBoxBody: "Tu texto nunca sale de tu dispositivo; la subida es 0 bytes.",
    faqTitle: "Cómo usar y preguntas frecuentes",
    reportErrorTitle: "Informar de un problema",
    reportErrorPrompt: "¿Ves un conteo o traducción incorrecta? Descríbelo:",
    reportErrorPlaceholder: "Describe qué pasó...",
    reportErrorSubmit: "Enviar informe local",
    reportErrorEmpty: "Escribe una nota breve antes de enviar.",
    reportErrorThanks: "Gracias. Informe guardado localmente con referencia",
    postLaunchAdNote: "Espacio de patrocinador tras el lanzamiento — nunca entre entrada y resultado.",
    privacyPoints: [{ title: "0 bytes subidos", body: "Todo funciona en tu navegador, incluso sin Wi-Fi." }, { title: "Gratis siempre, sin registro", body: "Sin cuentas, límites ni marcas de agua. Zainab Fatima mantiene todo abierto." }, { title: "Solo cifras honestas", body: "Los idiomas en borrador se marcan hasta su revisión humana." }],
    faqs: [{ q: "¿Toolverse sube mi texto?", a: "No. Todo se calcula en tu navegador." }, { q: "¿Cuenta bien mi idioma?", a: "Sí, reconoce letras y puntuación Unicode." }, { q: "¿Hay límite o pago?", a: "Nunca. Gratis siempre, sin registro." }],
  }),
  fr: draftUiCopy({
    brandTagline: "OUTILS GRATUITS",
    navHome: "Outils",
    navAllTools: "TOUS LES OUTILS",
    navCounter: "Compteur de mots",
    navTasks: "Catégories",
    navPrivacy: "Confidentialité",
    searchTriggerLabel: "Rechercher des outils",
    langName: "Français",
    switchLangAria: "Ouvrir le menu des langues",
    langMenuSummary: "Langues (2 en direct · 13 brouillon · 15 bientôt)",
    footerLangStatus: "2 en direct · 13 brouillon · 15 bientôt",
    skipToContent: "Aller au contenu",
    themeLight: "Clair",
    themeDark: "Sombre",
    themesLabel: "Thèmes",
    langSoonBadge: "Bientôt",
    langDraftBadge: "Brouillon",
    draftNotice: "Traduction automatique — signalez une erreur",
    draftReportLinkLabel: "Signaler une erreur",
    notYetTranslatedNotice: "Pas encore traduit — affiché en anglais",
    heroEyebrow: "Gratuit pour toujours · Sans connexion · 0 B envoyé",
    heroHeadline: "Des outils quotidiens, clairs, rapides — et toujours gratuits.",
    heroHeadlineStart: "Des outils quotidiens, ",
    heroHeadlineItalic: "clairs, rapides",
    heroHeadlineEnd: " — et toujours gratuits.",
    heroSubhead: "Comptez les mots, compressez des photos, fusionnez des PDF et convertissez des unités en quelques secondes, uniquement sur cet appareil.",
    searchPlaceholder: "Recherchez des outils — essayez « compteur de mots »...",
    searchButton: "Rechercher",
    statsToolsLabel: "outils créés",
    statsUploadedLabel: "envoyés",
    statsLanguagesLabel: "langues prévues",
    trustCardBadge: "Uniquement sur cet appareil — 0 B",
    trustCardSub: "Chaque outil fonctionne dans la mémoire de votre navigateur, même hors ligne.",
    filterAllLabel: "Tout",
    openToolCta: "Ouvrir l’outil",
    liveBenchBadge: "Compteur rapide",
    liveBenchHint: "Tapez ici ou ouvrez l’espace complet :",
    openFullInstrument: "Ouvrir le compteur",
    urduBannerText: "Préférez-vous l’interface en anglais ?",
    urduBannerAction: "Voir en anglais",
    dismissLabel: "Fermer",
    guidedEyebrow: "Parcourir par catégorie",
    guidedHeading: "Tous les outils",
    guidedLead: "Filtrez par catégorie ou ouvrez un outil sans connexion.",
    ledgerEyebrow: "En vedette et enregistrés",
    ledgerHeading: "Accès rapide",
    ledgerLead: "Ouvrez le compteur ou vos outils enregistrés.",
    statusLive: "En direct et vérifié",
    statusPlanned: "Bientôt",
    freeForever: "Gratuit pour toujours",
    saveLabel: "Enregistrer",
    savedLabel: "Enregistré",
    savedHeading: "Vos outils enregistrés",
    savedEmpty: "Enregistrez un outil ou ouvrez le compteur pour un accès rapide.",
    clearHistory: "Effacer la liste locale",
    privacyEyebrow: "Garanties honnêtes",
    privacyHeading: "Aucun envoi. Aucun paiement.",
    zeroResultsTitle: "Aucun outil correspondant pour le moment.",
    zeroResultsRelax: "Essayez « compteur de mots » ou « compter ».",
    zeroResultsNearest: "Outil le plus proche : Compteur de mots",
    zeroResultsOffer: "Ouvrez directement le compteur de mots.",
    footerTagline: "Outils calmes sans envoi — gratuits pour toujours.",
    footerColophon: "Administré par Zainab Fatima · Gratuit pour toujours, sans connexion",
    backToBench: "Retour",
    toolTitle: "Compteur de mots et de caractères",
    toolJob: "Mesurez mots, caractères, phrases, temps de lecture et octets UTF-8 localement, sans envoi.",
    inputLabel: "Votre texte",
    inputPlaceholder: "Tapez ou collez votre texte ici...",
    loadEnSample: "Charger l’exemple anglais",
    loadUrSample: "Charger l’exemple",
    loadSampleNative: "Charger l’exemple",
    loadLocalFile: "Ouvrir un .txt / .md local",
    clearText: "Effacer",
    readingSpeedLabel: "Vitesse de lecture",
    wpmSlow: "180 mots/min (lent)",
    wpmStandard: "220 mots/min (standard)",
    wpmFast: "260 mots/min (rapide)",
    hyphenLabel: "Compter les mots avec trait d’union comme un",
    statWords: "Mots",
    statCharsWith: "Caractères (avec espaces)",
    statCharsNo: "Caractères (sans espaces)",
    statSentences: "Phrases",
    statParagraphs: "Paragraphes",
    statLines: "Lignes",
    statReadTime: "Temps de lecture",
    statSpeakTime: "Temps de parole",
    statBytes: "Taille UTF-8",
    topWordsTitle: "Mots les plus fréquents",
    topWordsEmpty: "Entrez au moins deux mots.",
    copySummary: "Copier le résumé",
    copiedSummary: "Copié",
    downloadReport: "Télécharger le rapport .txt",
    limitsTitle: "Limites techniques honnêtes",
    limitsBody: "Testé jusqu’à 5 000 000 de caractères dans les navigateurs modernes.",
    privacyBoxTitle: "Vérification de confidentialité",
    privacyBoxBody: "Votre texte ne quitte jamais votre appareil ; envoi : 0 octet.",
    faqTitle: "Utilisation et questions fréquentes",
    reportErrorTitle: "Signaler un problème",
    reportErrorPrompt: "Un comptage ou une traduction incorrecte ? Décrivez-le :",
    reportErrorPlaceholder: "Décrivez ce qui s’est passé...",
    reportErrorSubmit: "Envoyer le rapport local",
    reportErrorEmpty: "Écrivez une courte note avant d’envoyer.",
    reportErrorThanks: "Merci. Rapport enregistré localement, référence",
    postLaunchAdNote: "Espace sponsor après lancement — jamais entre saisie et résultat.",
    privacyPoints: [{ title: "0 octet envoyé", body: "Tout fonctionne dans votre navigateur, même sans Wi-Fi." }, { title: "Gratuit pour toujours", body: "Sans compte, limite ni filigrane. Zainab Fatima garde tout ouvert." }, { title: "Chiffres honnêtes", body: "Les langues brouillon sont signalées jusqu’à révision humaine." }],
    faqs: [{ q: "Toolverse envoie-t-il mon texte ?", a: "Non. Tout est calculé dans votre navigateur." }, { q: "Compte-t-il bien ma langue ?", a: "Oui, il reconnaît les lettres et la ponctuation Unicode." }, { q: "Y a-t-il une limite ou un paiement ?", a: "Jamais. Gratuit pour toujours, sans connexion." }],
  }),
  pt: draftUiCopy({
    brandTagline: "FERRAMENTAS GRATUITAS",
    navHome: "Ferramentas",
    navAllTools: "TODAS",
    navCounter: "Contador de palavras",
    navTasks: "Categorias",
    navPrivacy: "Privacidade",
    searchTriggerLabel: "Pesquisar ferramentas",
    langName: "Português",
    switchLangAria: "Abrir menu de idiomas",
    langMenuSummary: "Idiomas (2 ao vivo · 13 rascunho · 15 em breve)",
    footerLangStatus: "2 ao vivo · 13 rascunho · 15 em breve",
    skipToContent: "Pular para o conteúdo",
    themeLight: "Claro",
    themeDark: "Escuro",
    themesLabel: "Temas",
    langSoonBadge: "Em breve",
    langDraftBadge: "Rascunho",
    draftNotice: "Traduzido automaticamente — informe um erro",
    draftReportLinkLabel: "Informar um erro",
    notYetTranslatedNotice: "Ainda não traduzido — exibido em inglês",
    heroEyebrow: "Grátis para sempre · Sem login · 0 B enviado",
    heroHeadline: "Ferramentas diárias, claras, rápidas — e sempre gratuitas.",
    heroHeadlineStart: "Ferramentas diárias, ",
    heroHeadlineItalic: "claras, rápidas",
    heroHeadlineEnd: " — e sempre gratuitas.",
    heroSubhead: "Conte palavras, comprima fotos, junte PDFs e converta unidades em segundos, só neste dispositivo e sem enviar nada.",
    searchPlaceholder: "Pesquise ferramentas — tente \"contador de palavras\"...",
    searchButton: "Pesquisar",
    statsToolsLabel: "ferramentas criadas",
    statsUploadedLabel: "enviados",
    statsLanguagesLabel: "idiomas planejados",
    trustCardBadge: "Só neste dispositivo — 0 B",
    trustCardSub: "Cada ferramenta funciona na memória do seu navegador, mesmo offline.",
    filterAllLabel: "Tudo",
    openToolCta: "Abrir ferramenta",
    liveBenchBadge: "Contador rápido",
    liveBenchHint: "Digite aqui ou abra o espaço completo:",
    openFullInstrument: "Abrir contador",
    urduBannerText: "Prefere a interface em inglês?",
    urduBannerAction: "Ver em inglês",
    dismissLabel: "Fechar",
    guidedEyebrow: "Explorar por categoria",
    guidedHeading: "Todas as ferramentas",
    guidedLead: "Filtre por categoria ou abra qualquer ferramenta sem login.",
    ledgerEyebrow: "Destaques e salvas",
    ledgerHeading: "Acesso rápido",
    ledgerLead: "Abra o contador ou suas ferramentas salvas.",
    statusLive: "Ao vivo e verificado",
    statusPlanned: "Em breve",
    freeForever: "Grátis para sempre",
    saveLabel: "Salvar",
    savedLabel: "Salvo",
    savedHeading: "Suas ferramentas salvas",
    savedEmpty: "Salve uma ferramenta ou abra o contador para acesso rápido.",
    clearHistory: "Limpar lista local",
    privacyEyebrow: "Garantias honestas",
    privacyHeading: "Sem envios. Sem pagamentos.",
    zeroResultsTitle: "Ainda não há ferramenta correspondente.",
    zeroResultsRelax: "Tente \"contador de palavras\" ou \"contar\".",
    zeroResultsNearest: "Ferramenta mais próxima: Contador de palavras",
    zeroResultsOffer: "Abra o contador de palavras diretamente.",
    footerTagline: "Ferramentas tranquilas sem envios — grátis para sempre.",
    footerColophon: "Administrado por Zainab Fatima · Grátis para sempre, sem login",
    backToBench: "Voltar",
    toolTitle: "Contador de palavras e caracteres",
    toolJob: "Meça palavras, caracteres, frases, tempo de leitura e bytes UTF-8 localmente, sem enviar nada.",
    inputLabel: "Seu texto",
    inputPlaceholder: "Digite ou cole seu texto aqui...",
    loadEnSample: "Carregar exemplo em inglês",
    loadUrSample: "Carregar exemplo",
    loadSampleNative: "Carregar exemplo",
    loadLocalFile: "Abrir .txt / .md local",
    clearText: "Limpar",
    readingSpeedLabel: "Ritmo de leitura",
    wpmSlow: "180 ppm (calmo)",
    wpmStandard: "220 ppm (padrão)",
    wpmFast: "260 ppm (rápido)",
    hyphenLabel: "Contar palavras com hífen como uma",
    statWords: "Palavras",
    statCharsWith: "Caracteres (com espaços)",
    statCharsNo: "Caracteres (sem espaços)",
    statSentences: "Frases",
    statParagraphs: "Parágrafos",
    statLines: "Linhas",
    statReadTime: "Tempo de leitura",
    statSpeakTime: "Tempo de fala",
    statBytes: "Tamanho UTF-8",
    topWordsTitle: "Palavras mais frequentes",
    topWordsEmpty: "Digite pelo menos duas palavras.",
    copySummary: "Copiar resumo",
    copiedSummary: "Copiado",
    downloadReport: "Baixar relatório .txt",
    limitsTitle: "Limites técnicos honestos",
    limitsBody: "Testado até 5.000.000 de caracteres em navegadores modernos.",
    privacyBoxTitle: "Verificação de privacidade",
    privacyBoxBody: "Seu texto nunca sai do dispositivo; envio: 0 bytes.",
    faqTitle: "Como usar e perguntas frequentes",
    reportErrorTitle: "Informar um problema",
    reportErrorPrompt: "Viu contagem ou tradução errada? Descreva:",
    reportErrorPlaceholder: "Descreva o que aconteceu...",
    reportErrorSubmit: "Enviar relatório local",
    reportErrorEmpty: "Escreva uma nota curta antes de enviar.",
    reportErrorThanks: "Obrigado. Relatório salvo localmente, referência",
    postLaunchAdNote: "Espaço de patrocinador após lançamento — nunca entre entrada e resultado.",
    privacyPoints: [{ title: "0 bytes enviados", body: "Tudo funciona no navegador, mesmo sem Wi-Fi." }, { title: "Grátis para sempre", body: "Sem contas, limites ou marcas d’água. Zainab Fatima mantém tudo aberto." }, { title: "Números honestos", body: "Idiomas em rascunho são marcados até revisão humana." }],
    faqs: [{ q: "O Toolverse envia meu texto?", a: "Não. Tudo é calculado no navegador." }, { q: "Conta bem meu idioma?", a: "Sim, reconhece letras e pontuação Unicode." }, { q: "Há limite ou pagamento?", a: "Nunca. Grátis para sempre, sem login." }],
  }),
  id: draftUiCopy({
    brandTagline: "ALAT GRATIS",
    navHome: "Alat",
    navAllTools: "SEMUA ALAT",
    navCounter: "Penghitung kata",
    navTasks: "Kategori",
    navPrivacy: "Privasi",
    searchTriggerLabel: "Cari alat",
    langName: "Bahasa Indonesia",
    switchLangAria: "Buka menu bahasa",
    langMenuSummary: "Bahasa (2 langsung · 13 draf · 15 segera)",
    footerLangStatus: "2 langsung · 13 draf · 15 segera",
    skipToContent: "Lewati ke konten",
    themeLight: "Terang",
    themeDark: "Gelap",
    themesLabel: "Tema",
    langSoonBadge: "Segera",
    langDraftBadge: "Draf",
    draftNotice: "Terjemahan mesin — laporkan kesalahan",
    draftReportLinkLabel: "Laporkan kesalahan",
    notYetTranslatedNotice: "Belum diterjemahkan — ditampilkan dalam bahasa Inggris",
    heroEyebrow: "Gratis selamanya · Tanpa login · 0 B diunggah",
    heroHeadline: "Alat harian, jelas, cepat — dan selalu gratis.",
    heroHeadlineStart: "Alat harian, ",
    heroHeadlineItalic: "jelas, cepat",
    heroHeadlineEnd: " — dan selalu gratis.",
    heroSubhead: "Hitung kata, kompres foto, gabungkan PDF, dan konversi satuan dalam hitungan detik, hanya di perangkat ini tanpa unggahan.",
    searchPlaceholder: "Cari alat — coba \"penghitung kata\"...",
    searchButton: "Cari",
    statsToolsLabel: "alat dibuat",
    statsUploadedLabel: "pernah diunggah",
    statsLanguagesLabel: "bahasa direncanakan",
    trustCardBadge: "Hanya di perangkat ini — 0 B",
    trustCardSub: "Setiap alat berjalan di memori browser Anda, bahkan offline.",
    filterAllLabel: "Semua",
    openToolCta: "Buka alat",
    liveBenchBadge: "Penghitung cepat",
    liveBenchHint: "Ketik di sini atau buka ruang lengkap:",
    openFullInstrument: "Buka penghitung",
    urduBannerText: "Lebih suka antarmuka bahasa Inggris?",
    urduBannerAction: "Lihat dalam bahasa Inggris",
    dismissLabel: "Tutup",
    guidedEyebrow: "Jelajahi kategori",
    guidedHeading: "Semua alat",
    guidedLead: "Filter menurut kategori atau buka alat apa pun tanpa login.",
    ledgerEyebrow: "Unggulan & tersimpan",
    ledgerHeading: "Akses cepat",
    ledgerLead: "Buka penghitung atau alat tersimpan Anda.",
    statusLive: "Langsung & terverifikasi",
    statusPlanned: "Segera hadir",
    freeForever: "Gratis selamanya",
    saveLabel: "Simpan",
    savedLabel: "Tersimpan",
    savedHeading: "Alat tersimpan Anda",
    savedEmpty: "Simpan alat atau buka penghitung untuk akses cepat.",
    clearHistory: "Hapus daftar lokal",
    privacyEyebrow: "Jaminan jujur",
    privacyHeading: "Tanpa unggahan. Tanpa bayar.",
    zeroResultsTitle: "Belum ada alat yang cocok.",
    zeroResultsRelax: "Coba \"penghitung kata\" atau \"hitung\".",
    zeroResultsNearest: "Alat terdekat: Penghitung kata",
    zeroResultsOffer: "Buka penghitung kata langsung.",
    footerTagline: "Alat tenang tanpa unggahan — gratis selamanya.",
    footerColophon: "Dikelola oleh Zainab Fatima · Gratis selamanya, tanpa login",
    backToBench: "Kembali",
    toolTitle: "Penghitung kata dan karakter",
    toolJob: "Ukur kata, karakter, kalimat, waktu membaca, dan byte UTF-8 secara lokal tanpa unggahan.",
    inputLabel: "Teks Anda",
    inputPlaceholder: "Ketik atau tempel teks Anda di sini...",
    loadEnSample: "Muat contoh bahasa Inggris",
    loadUrSample: "Muat contoh",
    loadSampleNative: "Muat contoh",
    loadLocalFile: "Buka .txt / .md lokal",
    clearText: "Hapus",
    readingSpeedLabel: "Kecepatan membaca",
    wpmSlow: "180 kpm (santai)",
    wpmStandard: "220 kpm (standar)",
    wpmFast: "260 kpm (cepat)",
    hyphenLabel: "Hitung kata berstrip sebagai satu",
    statWords: "Kata",
    statCharsWith: "Karakter (dengan spasi)",
    statCharsNo: "Karakter (tanpa spasi)",
    statSentences: "Kalimat",
    statParagraphs: "Paragraf",
    statLines: "Baris",
    statReadTime: "Waktu membaca",
    statSpeakTime: "Waktu berbicara",
    statBytes: "Ukuran UTF-8",
    topWordsTitle: "Kata tersering",
    topWordsEmpty: "Masukkan minimal dua kata.",
    copySummary: "Salin ringkasan",
    copiedSummary: "Tersalin",
    downloadReport: "Unduh laporan .txt",
    limitsTitle: "Batas teknis yang jujur",
    limitsBody: "Diuji hingga 5.000.000 karakter di browser modern.",
    privacyBoxTitle: "Pemeriksaan privasi",
    privacyBoxBody: "Teks Anda tidak pernah meninggalkan perangkat; unggahan 0 byte.",
    faqTitle: "Cara memakai & pertanyaan umum",
    reportErrorTitle: "Laporkan masalah",
    reportErrorPrompt: "Melihat hitungan atau terjemahan salah? Jelaskan:",
    reportErrorPlaceholder: "Jelaskan yang terjadi...",
    reportErrorSubmit: "Kirim laporan lokal",
    reportErrorEmpty: "Tulis catatan singkat sebelum mengirim.",
    reportErrorThanks: "Terima kasih. Laporan tersimpan lokal dengan referensi",
    postLaunchAdNote: "Ruang sponsor setelah peluncuran — tidak pernah di antara masukan dan hasil.",
    privacyPoints: [{ title: "0 byte diunggah", body: "Semua berjalan di browser, bahkan tanpa Wi-Fi." }, { title: "Gratis selamanya", body: "Tanpa akun, batas, atau tanda air. Zainab Fatima menjaga semuanya terbuka." }, { title: "Angka yang jujur", body: "Bahasa draf ditandai hingga ditinjau manusia." }],
    faqs: [{ q: "Apakah Toolverse mengunggah teks saya?", a: "Tidak. Semua dihitung di browser Anda." }, { q: "Apakah bahasa saya dihitung akurat?", a: "Ya, huruf dan tanda baca Unicode dikenali." }, { q: "Ada batas atau biaya?", a: "Tidak pernah. Gratis selamanya, tanpa login." }],
  }),
  ru: draftUiCopy({
    brandTagline: "БЕСПЛАТНЫЕ ИНСТРУМЕНТЫ",
    navHome: "Инструменты",
    navAllTools: "ВСЕ ИНСТРУМЕНТЫ",
    navCounter: "Счётчик слов",
    navTasks: "Категории",
    navPrivacy: "Конфиденциальность",
    searchTriggerLabel: "Поиск инструментов",
    langName: "Русский",
    switchLangAria: "Открыть меню языков",
    langMenuSummary: "Языки (2 доступно · 13 черновик · 15 скоро)",
    footerLangStatus: "2 доступно · 13 черновик · 15 скоро",
    skipToContent: "Перейти к содержимому",
    themeLight: "Светлая",
    themeDark: "Тёмная",
    themesLabel: "Темы",
    langSoonBadge: "Скоро",
    langDraftBadge: "Черновик",
    draftNotice: "Машинный перевод — сообщите об ошибке",
    draftReportLinkLabel: "Сообщить об ошибке",
    notYetTranslatedNotice: "Ещё не переведено — показано на английском",
    heroEyebrow: "Бесплатно навсегда · Без входа · 0 Б загружено",
    heroHeadline: "Повседневные инструменты, понятные, быстрые — и всегда бесплатные.",
    heroHeadlineStart: "Повседневные инструменты, ",
    heroHeadlineItalic: "понятные, быстрые",
    heroHeadlineEnd: " — и всегда бесплатные.",
    heroSubhead: "Считайте слова, сжимайте фото, объединяйте PDF и преобразуйте единицы за секунды — только на этом устройстве, без загрузки.",
    searchPlaceholder: "Поиск инструментов — попробуйте «счётчик слов»...",
    searchButton: "Найти",
    statsToolsLabel: "инструментов создано",
    statsUploadedLabel: "загружено",
    statsLanguagesLabel: "языков запланировано",
    trustCardBadge: "Только на этом устройстве — 0 Б",
    trustCardSub: "Каждый инструмент работает в памяти браузера, даже офлайн.",
    filterAllLabel: "Все",
    openToolCta: "Открыть инструмент",
    liveBenchBadge: "Быстрый счётчик",
    liveBenchHint: "Введите текст здесь или откройте полный инструмент:",
    openFullInstrument: "Открыть счётчик",
    urduBannerText: "Предпочитаете английский интерфейс?",
    urduBannerAction: "Смотреть на английском",
    dismissLabel: "Закрыть",
    guidedEyebrow: "По категориям",
    guidedHeading: "Все инструменты",
    guidedLead: "Фильтруйте по категории или открывайте инструменты без входа.",
    ledgerEyebrow: "Избранное и сохранённое",
    ledgerHeading: "Быстрый доступ",
    ledgerLead: "Откройте счётчик или сохранённые инструменты.",
    statusLive: "Доступно и проверено",
    statusPlanned: "Скоро",
    freeForever: "Бесплатно навсегда",
    saveLabel: "Сохранить",
    savedLabel: "Сохранено",
    savedHeading: "Ваши сохранённые инструменты",
    savedEmpty: "Сохраните инструмент или откройте счётчик для быстрого доступа.",
    clearHistory: "Очистить локальный список",
    privacyEyebrow: "Честные гарантии",
    privacyHeading: "Без загрузки. Без оплаты.",
    zeroResultsTitle: "Пока нет подходящего инструмента.",
    zeroResultsRelax: "Попробуйте «счётчик слов» или «подсчёт».",
    zeroResultsNearest: "Ближайший инструмент: Счётчик слов",
    zeroResultsOffer: "Откройте счётчик слов напрямую.",
    footerTagline: "Спокойные инструменты без загрузки — бесплатно навсегда.",
    footerColophon: "Администратор: Zainab Fatima · Бесплатно навсегда, без входа",
    backToBench: "Назад",
    toolTitle: "Счётчик слов и символов",
    toolJob: "Измеряйте слова, символы, предложения, время чтения и байты UTF-8 локально, без загрузки.",
    inputLabel: "Ваш текст",
    inputPlaceholder: "Введите или вставьте текст здесь...",
    loadEnSample: "Загрузить английский пример",
    loadUrSample: "Загрузить пример",
    loadSampleNative: "Загрузить пример",
    loadLocalFile: "Открыть локальный .txt / .md",
    clearText: "Очистить",
    readingSpeedLabel: "Скорость чтения",
    wpmSlow: "180 слов/мин (медленно)",
    wpmStandard: "220 слов/мин (обычно)",
    wpmFast: "260 слов/мин (быстро)",
    hyphenLabel: "Считать слова с дефисом как одно",
    statWords: "Слова",
    statCharsWith: "Символы (с пробелами)",
    statCharsNo: "Символы (без пробелов)",
    statSentences: "Предложения",
    statParagraphs: "Абзацы",
    statLines: "Строки",
    statReadTime: "Время чтения",
    statSpeakTime: "Время речи",
    statBytes: "Размер UTF-8",
    topWordsTitle: "Частые слова",
    topWordsEmpty: "Введите хотя бы два слова.",
    copySummary: "Копировать итог",
    copiedSummary: "Скопировано",
    downloadReport: "Скачать отчёт .txt",
    limitsTitle: "Честные технические пределы",
    limitsBody: "Проверено до 5 000 000 символов в современных браузерах.",
    privacyBoxTitle: "Проверка конфиденциальности",
    privacyBoxBody: "Ваш текст никогда не покидает устройство; загрузка — 0 байт.",
    faqTitle: "Как пользоваться и частые вопросы",
    reportErrorTitle: "Сообщить о проблеме",
    reportErrorPrompt: "Заметили неверный подсчёт или перевод? Опишите:",
    reportErrorPlaceholder: "Опишите, что произошло...",
    reportErrorSubmit: "Отправить локальный отчёт",
    reportErrorEmpty: "Напишите короткую заметку перед отправкой.",
    reportErrorThanks: "Спасибо. Отчёт сохранён локально, номер",
    postLaunchAdNote: "Место спонсора после запуска — никогда между вводом и результатом.",
    privacyPoints: [{ title: "0 байт загружено", body: "Всё работает в браузере, даже без Wi-Fi." }, { title: "Бесплатно навсегда", body: "Без аккаунтов, лимитов и водяных знаков. Zainab Fatima сохраняет доступ открытым." }, { title: "Честные цифры", body: "Черновые языки отмечены до человеческой проверки." }],
    faqs: [{ q: "Toolverse загружает мой текст?", a: "Нет. Всё считается в вашем браузере." }, { q: "Точно ли считается мой язык?", a: "Да, распознаются буквы и пунктуация Unicode." }, { q: "Есть лимит или оплата?", a: "Никогда. Бесплатно навсегда, без входа." }],
  }),
  de: draftUiCopy({
    brandTagline: "KOSTENLOSE WERKZEUGE",
    navHome: "Werkzeuge",
    navAllTools: "ALLE WERKZEUGE",
    navCounter: "Wörter zählen",
    navTasks: "Kategorien",
    navPrivacy: "Datenschutz",
    searchTriggerLabel: "Werkzeuge suchen",
    langName: "Deutsch",
    switchLangAria: "Sprachmenü öffnen",
    langMenuSummary: "Sprachen (2 live · 13 Entwurf · 15 bald)",
    footerLangStatus: "2 live · 13 Entwurf · 15 bald",
    skipToContent: "Zum Inhalt springen",
    themeLight: "Hell",
    themeDark: "Dunkel",
    themesLabel: "Designs",
    langSoonBadge: "Bald",
    langDraftBadge: "Entwurf",
    draftNotice: "Automatisch übersetzt — Fehler melden",
    draftReportLinkLabel: "Fehler melden",
    notYetTranslatedNotice: "Noch nicht übersetzt — auf Englisch angezeigt",
    heroEyebrow: "Immer kostenlos · Keine Anmeldung · 0 B hochgeladen",
    heroHeadline: "Alltagswerkzeuge, klar, schnell — und immer kostenlos.",
    heroHeadlineStart: "Alltagswerkzeuge, ",
    heroHeadlineItalic: "klar, schnell",
    heroHeadlineEnd: " — und immer kostenlos.",
    heroSubhead: "Zähle Wörter, komprimiere Fotos, führe PDFs zusammen und rechne Einheiten in Sekunden um — nur auf diesem Gerät, ohne Upload.",
    searchPlaceholder: "Werkzeuge suchen — versuche \"Wörter zählen\"...",
    searchButton: "Suchen",
    statsToolsLabel: "Werkzeuge erstellt",
    statsUploadedLabel: "jemals hochgeladen",
    statsLanguagesLabel: "geplante Sprachen",
    trustCardBadge: "Nur auf diesem Gerät — 0 B",
    trustCardSub: "Jedes Werkzeug läuft im Speicher deines Browsers, auch offline.",
    filterAllLabel: "Alle",
    openToolCta: "Werkzeug öffnen",
    liveBenchBadge: "Schnellzähler",
    liveBenchHint: "Tippe hier oder öffne den ganzen Arbeitsbereich:",
    openFullInstrument: "Zähler öffnen",
    urduBannerText: "Lieber die englische Oberfläche?",
    urduBannerAction: "Auf Englisch ansehen",
    dismissLabel: "Schließen",
    guidedEyebrow: "Nach Kategorie stöbern",
    guidedHeading: "Alle Werkzeuge",
    guidedLead: "Filtere nach Kategorie oder öffne jedes Werkzeug ohne Anmeldung.",
    ledgerEyebrow: "Ausgewählt & gespeichert",
    ledgerHeading: "Schnellzugriff",
    ledgerLead: "Öffne den Zähler oder deine gespeicherten Werkzeuge.",
    statusLive: "Live & geprüft",
    statusPlanned: "Demnächst",
    freeForever: "Immer kostenlos",
    saveLabel: "Speichern",
    savedLabel: "Gespeichert",
    savedHeading: "Deine gespeicherten Werkzeuge",
    savedEmpty: "Speichere ein Werkzeug oder öffne den Zähler für Schnellzugriff.",
    clearHistory: "Lokale Liste löschen",
    privacyEyebrow: "Ehrliche Garantien",
    privacyHeading: "Kein Upload. Keine Zahlung.",
    zeroResultsTitle: "Noch kein passendes Werkzeug.",
    zeroResultsRelax: "Versuche \"Wörter zählen\" oder \"zählen\".",
    zeroResultsNearest: "Nächstes Werkzeug: Wörter zählen",
    zeroResultsOffer: "Öffne den Wörterzähler direkt.",
    footerTagline: "Ruhige Werkzeuge ohne Upload — immer kostenlos.",
    footerColophon: "Betreut von Zainab Fatima · Immer kostenlos, keine Anmeldung",
    backToBench: "Zurück",
    toolTitle: "Wörter- und Zeichenzähler",
    toolJob: "Miss Wörter, Zeichen, Sätze, Lesezeit und UTF-8-Bytes lokal, ohne Upload.",
    inputLabel: "Dein Text",
    inputPlaceholder: "Tippe oder füge deinen Text hier ein...",
    loadEnSample: "Englisches Beispiel laden",
    loadUrSample: "Beispiel laden",
    loadSampleNative: "Beispiel laden",
    loadLocalFile: "Lokale .txt / .md öffnen",
    clearText: "Löschen",
    readingSpeedLabel: "Lesetempo",
    wpmSlow: "180 WpM (ruhig)",
    wpmStandard: "220 WpM (normal)",
    wpmFast: "260 WpM (schnell)",
    hyphenLabel: "Wörter mit Bindestrich als eins zählen",
    statWords: "Wörter",
    statCharsWith: "Zeichen (mit Leerzeichen)",
    statCharsNo: "Zeichen (ohne Leerzeichen)",
    statSentences: "Sätze",
    statParagraphs: "Absätze",
    statLines: "Zeilen",
    statReadTime: "Lesezeit",
    statSpeakTime: "Sprechzeit",
    statBytes: "UTF-8-Größe",
    topWordsTitle: "Häufigste Wörter",
    topWordsEmpty: "Gib mindestens zwei Wörter ein.",
    copySummary: "Zusammenfassung kopieren",
    copiedSummary: "Kopiert",
    downloadReport: "Bericht .txt herunterladen",
    limitsTitle: "Ehrliche technische Grenzen",
    limitsBody: "Getestet bis 5.000.000 Zeichen in modernen Browsern.",
    privacyBoxTitle: "Datenschutzprüfung",
    privacyBoxBody: "Dein Text verlässt dein Gerät nie; Upload ist 0 Byte.",
    faqTitle: "Anleitung & häufige Fragen",
    reportErrorTitle: "Problem melden",
    reportErrorPrompt: "Falsche Zählung oder Übersetzung gesehen? Beschreibe es:",
    reportErrorPlaceholder: "Beschreibe, was passiert ist...",
    reportErrorSubmit: "Lokalen Bericht senden",
    reportErrorEmpty: "Schreibe vor dem Senden eine kurze Notiz.",
    reportErrorThanks: "Danke. Bericht lokal gespeichert, Referenz",
    postLaunchAdNote: "Sponsorplatz nach dem Start — nie zwischen Eingabe und Ergebnis.",
    privacyPoints: [{"title": "0 Byte hochgeladen", "body": "Alles läuft in deinem Browser, auch ohne WLAN."}, {"title": "Immer kostenlos", "body": "Keine Konten, Limits oder Wasserzeichen. Zainab Fatima hält alles offen."}, {"title": "Ehrliche Zahlen", "body": "Entwurfssprachen sind bis zur menschlichen Prüfung markiert."}],
    faqs: [{"q": "Lädt Toolverse meinen Text hoch?", "a": "Nein. Alles wird in deinem Browser berechnet."}, {"q": "Zählt es meine Sprache genau?", "a": "Ja, Unicode-Buchstaben und Satzzeichen werden erkannt."}, {"q": "Gibt es ein Limit oder Zahlung?", "a": "Nie. Immer kostenlos, keine Anmeldung."}],
  }),
  ja: draftUiCopy({
    brandTagline: "無料ツール",
    navHome: "ツール",
    navAllTools: "すべてのツール",
    navCounter: "文字数カウント",
    navTasks: "カテゴリー",
    navPrivacy: "プライバシー",
    searchTriggerLabel: "ツールを検索",
    langName: "日本語",
    switchLangAria: "言語メニューを開く",
    langMenuSummary: "言語（2 公開中 · 13 下書き · 15 近日）",
    footerLangStatus: "2 公開中 · 13 下書き · 15 近日",
    skipToContent: "コンテンツへスキップ",
    themeLight: "ライト",
    themeDark: "ダーク",
    themesLabel: "テーマ",
    langSoonBadge: "近日",
    langDraftBadge: "下書き",
    draftNotice: "機械翻訳 — エラーを報告",
    draftReportLinkLabel: "エラーを報告",
    notYetTranslatedNotice: "未翻訳 — 英語で表示",
    heroEyebrow: "常に無料 · ログイン不要 · アップロード 0 B",
    heroHeadline: "日常のツール、明確で速く — 常に無料。",
    heroHeadlineStart: "日常のツール、",
    heroHeadlineItalic: "明確で速く",
    heroHeadlineEnd: " — 常に無料。",
    heroSubhead: "単語を数え、写真を圧縮し、PDFを結合し、単位を変換 — この端末だけで、アップロードなし。",
    searchPlaceholder: "ツールを検索 — 「文字数カウント」を試す...",
    searchButton: "検索",
    statsToolsLabel: "作成されたツール",
    statsUploadedLabel: "アップロード",
    statsLanguagesLabel: "予定言語",
    trustCardBadge: "この端末のみ — 0 B",
    trustCardSub: "すべてのツールはブラウザのメモリで動作し、オフラインでも使えます。",
    filterAllLabel: "すべて",
    openToolCta: "ツールを開く",
    liveBenchBadge: "クイックカウンター",
    liveBenchHint: "ここに入力するか、全体を開いてください：",
    openFullInstrument: "カウンターを開く",
    urduBannerText: "英語の画面がよいですか？",
    urduBannerAction: "英語で見る",
    dismissLabel: "閉じる",
    guidedEyebrow: "カテゴリーで探す",
    guidedHeading: "すべてのツール",
    guidedLead: "カテゴリーで絞り込むか、ログインなしでツールを開けます。",
    ledgerEyebrow: "おすすめと保存済み",
    ledgerHeading: "クイックアクセス",
    ledgerLead: "カウンターや保存したツールを開けます。",
    statusLive: "公開中・確認済み",
    statusPlanned: "近日公開",
    freeForever: "常に無料",
    saveLabel: "保存",
    savedLabel: "保存済み",
    savedHeading: "保存したツール",
    savedEmpty: "ツールを保存するか、カウンターを開いてください。",
    clearHistory: "ローカルリストを消去",
    privacyEyebrow: "正直な保証",
    privacyHeading: "アップロードなし。支払いなし。",
    zeroResultsTitle: "一致するツールはまだありません。",
    zeroResultsRelax: "「文字数カウント」または「数える」を試してください。",
    zeroResultsNearest: "最も近いツール：文字数カウント",
    zeroResultsOffer: "文字数カウンターを直接開く。",
    footerTagline: "アップロードなしの静かなツール — 常に無料。",
    footerColophon: "Zainab Fatima が管理 · 常に無料、ログイン不要",
    backToBench: "戻る",
    toolTitle: "単語数・文字数カウンター",
    toolJob: "単語、文字、文、読書時間、UTF-8バイトをローカルで測ります。アップロードなし。",
    inputLabel: "あなたのテキスト",
    inputPlaceholder: "ここにテキストを入力または貼り付け...",
    loadEnSample: "英語の例を読み込む",
    loadUrSample: "例を読み込む",
    loadSampleNative: "例を読み込む",
    loadLocalFile: "ローカル .txt / .md を開く",
    clearText: "消去",
    readingSpeedLabel: "読書速度",
    wpmSlow: "180 語/分（ゆっくり）",
    wpmStandard: "220 語/分（標準）",
    wpmFast: "260 語/分（速い）",
    hyphenLabel: "ハイフンの単語を1つとして数える",
    statWords: "単語",
    statCharsWith: "文字（スペースあり）",
    statCharsNo: "文字（スペースなし）",
    statSentences: "文",
    statParagraphs: "段落",
    statLines: "行",
    statReadTime: "読書時間",
    statSpeakTime: "話す時間",
    statBytes: "UTF-8 サイズ",
    topWordsTitle: "頻出単語",
    topWordsEmpty: "少なくとも2語入力してください。",
    copySummary: "要約をコピー",
    copiedSummary: "コピー済み",
    downloadReport: "レポート .txt をダウンロード",
    limitsTitle: "正直な技術的限界",
    limitsBody: "現代のブラウザで5,000,000文字までテスト済み。",
    privacyBoxTitle: "プライバシー確認",
    privacyBoxBody: "テキストは端末を離れません。アップロードは0バイトです。",
    faqTitle: "使い方とよくある質問",
    reportErrorTitle: "問題を報告",
    reportErrorPrompt: "数え方や翻訳の誤りを見つけましたか？説明してください：",
    reportErrorPlaceholder: "何が起きたか説明...",
    reportErrorSubmit: "ローカルレポートを送信",
    reportErrorEmpty: "送信前に短いメモを書いてください。",
    reportErrorThanks: "ありがとう。レポートは参照番号付きでローカル保存されました",
    postLaunchAdNote: "公開後のスポンサー枠 — 入力と結果の間には決して置きません。",
    privacyPoints: [{"title": "アップロード0バイト", "body": "すべてブラウザで動作し、Wi-Fiなしでも使えます。"}, {"title": "常に無料", "body": "アカウント、制限、透かしなし。Zainab Fatima がすべて開いています。"}, {"title": "正直な数字", "body": "下書き言語は人による確認まで表示されます。"}],
    faqs: [{"q": "Toolverseはテキストをアップロードしますか？", "a": "いいえ。すべてブラウザで計算されます。"}, {"q": "私の言語を正確に数えますか？", "a": "はい、Unicodeの文字と句読点を認識します。"}, {"q": "制限や支払いはありますか？", "a": "決してありません。常に無料、ログイン不要です。"}],
  }),
  vi: draftUiCopy({
    brandTagline: "CÔNG CỤ MIỄN PHÍ",
    navHome: "Công cụ",
    navAllTools: "TẤT CẢ CÔNG CỤ",
    navCounter: "Đếm từ",
    navTasks: "Danh mục",
    navPrivacy: "Quyền riêng tư",
    searchTriggerLabel: "Tìm công cụ",
    langName: "Tiếng Việt",
    switchLangAria: "Mở menu ngôn ngữ",
    langMenuSummary: "Ngôn ngữ (2 trực tiếp · 13 bản nháp · 15 sắp có)",
    footerLangStatus: "2 trực tiếp · 13 bản nháp · 15 sắp có",
    skipToContent: "Chuyển tới nội dung",
    themeLight: "Sáng",
    themeDark: "Tối",
    themesLabel: "Chủ đề",
    langSoonBadge: "Sắp có",
    langDraftBadge: "Bản nháp",
    draftNotice: "Dịch máy — báo lỗi",
    draftReportLinkLabel: "Báo lỗi",
    notYetTranslatedNotice: "Chưa dịch — hiển thị bằng tiếng Anh",
    heroEyebrow: "Miễn phí mãi mãi · Không đăng nhập · 0 B tải lên",
    heroHeadline: "Công cụ hằng ngày, rõ ràng, nhanh — và luôn miễn phí.",
    heroHeadlineStart: "Công cụ hằng ngày, ",
    heroHeadlineItalic: "rõ ràng, nhanh",
    heroHeadlineEnd: " — và luôn miễn phí.",
    heroSubhead: "Đếm từ, nén ảnh, gộp PDF và đổi đơn vị trong vài giây, chỉ trên thiết bị này và không tải lên.",
    searchPlaceholder: "Tìm công cụ — thử \"đếm từ\"...",
    searchButton: "Tìm",
    statsToolsLabel: "công cụ đã tạo",
    statsUploadedLabel: "đã tải lên",
    statsLanguagesLabel: "ngôn ngữ dự kiến",
    trustCardBadge: "Chỉ trên thiết bị này — 0 B",
    trustCardSub: "Mỗi công cụ chạy trong bộ nhớ trình duyệt, kể cả ngoại tuyến.",
    filterAllLabel: "Tất cả",
    openToolCta: "Mở công cụ",
    liveBenchBadge: "Bộ đếm nhanh",
    liveBenchHint: "Nhập tại đây hoặc mở không gian đầy đủ:",
    openFullInstrument: "Mở bộ đếm",
    urduBannerText: "Thích giao diện tiếng Anh hơn?",
    urduBannerAction: "Xem bằng tiếng Anh",
    dismissLabel: "Đóng",
    guidedEyebrow: "Duyệt theo danh mục",
    guidedHeading: "Tất cả công cụ",
    guidedLead: "Lọc theo danh mục hoặc mở bất kỳ công cụ nào không cần đăng nhập.",
    ledgerEyebrow: "Nổi bật & đã lưu",
    ledgerHeading: "Truy cập nhanh",
    ledgerLead: "Mở bộ đếm hoặc công cụ đã lưu của bạn.",
    statusLive: "Trực tiếp & đã kiểm chứng",
    statusPlanned: "Sắp ra mắt",
    freeForever: "Miễn phí mãi mãi",
    saveLabel: "Lưu",
    savedLabel: "Đã lưu",
    savedHeading: "Công cụ đã lưu của bạn",
    savedEmpty: "Lưu một công cụ hoặc mở bộ đếm để truy cập nhanh.",
    clearHistory: "Xóa danh sách cục bộ",
    privacyEyebrow: "Bảo đảm trung thực",
    privacyHeading: "Không tải lên. Không thanh toán.",
    zeroResultsTitle: "Chưa có công cụ phù hợp.",
    zeroResultsRelax: "Thử \"đếm từ\" hoặc \"đếm\".",
    zeroResultsNearest: "Công cụ gần nhất: Đếm từ",
    zeroResultsOffer: "Mở bộ đếm từ trực tiếp.",
    footerTagline: "Công cụ yên tĩnh không tải lên — miễn phí mãi mãi.",
    footerColophon: "Quản lý bởi Zainab Fatima · Miễn phí mãi mãi, không đăng nhập",
    backToBench: "Quay lại",
    toolTitle: "Bộ đếm từ và ký tự",
    toolJob: "Đo từ, ký tự, câu, thời gian đọc và byte UTF-8 cục bộ, không tải lên.",
    inputLabel: "Văn bản của bạn",
    inputPlaceholder: "Nhập hoặc dán văn bản tại đây...",
    loadEnSample: "Tải ví dụ tiếng Anh",
    loadUrSample: "Tải ví dụ",
    loadSampleNative: "Tải ví dụ",
    loadLocalFile: "Mở .txt / .md cục bộ",
    clearText: "Xóa",
    readingSpeedLabel: "Tốc độ đọc",
    wpmSlow: "180 từ/phút (chậm)",
    wpmStandard: "220 từ/phút (chuẩn)",
    wpmFast: "260 từ/phút (nhanh)",
    hyphenLabel: "Đếm từ có gạch nối là một",
    statWords: "Từ",
    statCharsWith: "Ký tự (có khoảng trắng)",
    statCharsNo: "Ký tự (không khoảng trắng)",
    statSentences: "Câu",
    statParagraphs: "Đoạn",
    statLines: "Dòng",
    statReadTime: "Thời gian đọc",
    statSpeakTime: "Thời gian nói",
    statBytes: "Kích thước UTF-8",
    topWordsTitle: "Từ thường gặp nhất",
    topWordsEmpty: "Nhập ít nhất hai từ.",
    copySummary: "Sao chép tóm tắt",
    copiedSummary: "Đã sao chép",
    downloadReport: "Tải báo cáo .txt",
    limitsTitle: "Giới hạn kỹ thuật trung thực",
    limitsBody: "Đã kiểm tra tới 5.000.000 ký tự trên trình duyệt hiện đại.",
    privacyBoxTitle: "Kiểm tra quyền riêng tư",
    privacyBoxBody: "Văn bản không bao giờ rời thiết bị; tải lên là 0 byte.",
    faqTitle: "Cách dùng & câu hỏi thường gặp",
    reportErrorTitle: "Báo cáo sự cố",
    reportErrorPrompt: "Thấy đếm hoặc dịch sai? Hãy mô tả:",
    reportErrorPlaceholder: "Mô tả điều đã xảy ra...",
    reportErrorSubmit: "Gửi báo cáo cục bộ",
    reportErrorEmpty: "Viết ghi chú ngắn trước khi gửi.",
    reportErrorThanks: "Cảm ơn. Báo cáo đã lưu cục bộ với mã tham chiếu",
    postLaunchAdNote: "Vị trí nhà tài trợ sau ra mắt — không bao giờ giữa đầu vào và kết quả.",
    privacyPoints: [{"title": "0 byte tải lên", "body": "Mọi thứ chạy trong trình duyệt, kể cả không có Wi-Fi."}, {"title": "Miễn phí mãi mãi", "body": "Không tài khoản, giới hạn hay hình mờ. Zainab Fatima giữ mọi thứ mở."}, {"title": "Con số trung thực", "body": "Ngôn ngữ bản nháp được đánh dấu tới khi người kiểm tra."}],
    faqs: [{"q": "Toolverse có tải văn bản của tôi lên không?", "a": "Không. Mọi thứ tính trong trình duyệt."}, {"q": "Có đếm đúng ngôn ngữ của tôi không?", "a": "Có, nhận diện chữ và dấu câu Unicode."}, {"q": "Có giới hạn hoặc thanh toán không?", "a": "Không bao giờ. Miễn phí mãi mãi, không đăng nhập."}],
  }),
  tr: draftUiCopy({
    brandTagline: "ÜCRETSİZ ARAÇLAR",
    navHome: "Araçlar",
    navAllTools: "TÜM ARAÇLAR",
    navCounter: "Kelime sayacı",
    navTasks: "Kategoriler",
    navPrivacy: "Gizlilik",
    searchTriggerLabel: "Araç ara",
    langName: "Türkçe",
    switchLangAria: "Dil menüsünü aç",
    langMenuSummary: "Diller (2 canlı · 13 taslak · 15 yakında)",
    footerLangStatus: "2 canlı · 13 taslak · 15 yakında",
    skipToContent: "İçeriğe geç",
    themeLight: "Açık",
    themeDark: "Koyu",
    themesLabel: "Temalar",
    langSoonBadge: "Yakında",
    langDraftBadge: "Taslak",
    draftNotice: "Makine çevirisi — hata bildir",
    draftReportLinkLabel: "Hata bildir",
    notYetTranslatedNotice: "Henüz çevrilmedi — İngilizce gösteriliyor",
    heroEyebrow: "Her zaman ücretsiz · Giriş yok · 0 B yüklendi",
    heroHeadline: "Günlük araçlar, net, hızlı — ve her zaman ücretsiz.",
    heroHeadlineStart: "Günlük araçlar, ",
    heroHeadlineItalic: "net, hızlı",
    heroHeadlineEnd: " — ve her zaman ücretsiz.",
    heroSubhead: "Kelime say, fotoğraf sıkıştır, PDF birleştir ve birim çevir — yalnızca bu cihazda, yükleme yok.",
    searchPlaceholder: "Araç ara — \"kelime sayacı\" dene...",
    searchButton: "Ara",
    statsToolsLabel: "oluşturulan araç",
    statsUploadedLabel: "yüklenen",
    statsLanguagesLabel: "planlanan dil",
    trustCardBadge: "Yalnızca bu cihazda — 0 B",
    trustCardSub: "Her araç tarayıcı belleğinde çalışır, çevrimdışı bile.",
    filterAllLabel: "Tümü",
    openToolCta: "Aracı aç",
    liveBenchBadge: "Hızlı sayaç",
    liveBenchHint: "Buraya yaz veya tam alanı aç:",
    openFullInstrument: "Sayacı aç",
    urduBannerText: "İngilizce arayüzü mü tercih edersin?",
    urduBannerAction: "İngilizce gör",
    dismissLabel: "Kapat",
    guidedEyebrow: "Kategoriye göre gez",
    guidedHeading: "Tüm araçlar",
    guidedLead: "Kategoriye göre filtrele veya girişsiz araç aç.",
    ledgerEyebrow: "Öne çıkan & kaydedilen",
    ledgerHeading: "Hızlı erişim",
    ledgerLead: "Sayacı veya kaydedilen araçlarını aç.",
    statusLive: "Canlı & doğrulandı",
    statusPlanned: "Yakında",
    freeForever: "Her zaman ücretsiz",
    saveLabel: "Kaydet",
    savedLabel: "Kaydedildi",
    savedHeading: "Kaydedilen araçların",
    savedEmpty: "Hızlı erişim için araç kaydet veya sayacı aç.",
    clearHistory: "Yerel listeyi temizle",
    privacyEyebrow: "Dürüst garantiler",
    privacyHeading: "Yükleme yok. Ödeme yok.",
    zeroResultsTitle: "Henüz eşleşen araç yok.",
    zeroResultsRelax: "\"kelime sayacı\" veya \"say\" dene.",
    zeroResultsNearest: "En yakın araç: Kelime sayacı",
    zeroResultsOffer: "Kelime sayacını doğrudan aç.",
    footerTagline: "Yüklemesiz sakin araçlar — her zaman ücretsiz.",
    footerColophon: "Zainab Fatima yönetiyor · Her zaman ücretsiz, giriş yok",
    backToBench: "Geri",
    toolTitle: "Kelime ve Karakter Sayacı",
    toolJob: "Kelime, karakter, cümle, okuma süresi ve UTF-8 baytlarını yerel ölç, yükleme yok.",
    inputLabel: "Metnin",
    inputPlaceholder: "Metnini buraya yaz veya yapıştır...",
    loadEnSample: "İngilizce örneği yükle",
    loadUrSample: "Örneği yükle",
    loadSampleNative: "Örneği yükle",
    loadLocalFile: "Yerel .txt / .md aç",
    clearText: "Temizle",
    readingSpeedLabel: "Okuma hızı",
    wpmSlow: "180 kelime/dk (sakin)",
    wpmStandard: "220 kelime/dk (standart)",
    wpmFast: "260 kelime/dk (hızlı)",
    hyphenLabel: "Tireli kelimeleri bir say",
    statWords: "Kelimeler",
    statCharsWith: "Karakterler (boşluklu)",
    statCharsNo: "Karakterler (boşluksuz)",
    statSentences: "Cümleler",
    statParagraphs: "Paragraflar",
    statLines: "Satırlar",
    statReadTime: "Okuma süresi",
    statSpeakTime: "Konuşma süresi",
    statBytes: "UTF-8 boyutu",
    topWordsTitle: "En sık kelimeler",
    topWordsEmpty: "En az iki kelime gir.",
    copySummary: "Özeti kopyala",
    copiedSummary: "Kopyalandı",
    downloadReport: "Rapor .txt indir",
    limitsTitle: "Dürüst teknik sınırlar",
    limitsBody: "Modern tarayıcılarda 5.000.000 karaktere kadar test edildi.",
    privacyBoxTitle: "Gizlilik kontrolü",
    privacyBoxBody: "Metnin cihazından hiç ayrılmaz; yükleme 0 bayt.",
    faqTitle: "Nasıl kullanılır & sık sorular",
    reportErrorTitle: "Sorun bildir",
    reportErrorPrompt: "Yanlış sayım veya çeviri mi gördün? Açıkla:",
    reportErrorPlaceholder: "Ne olduğunu açıkla...",
    reportErrorSubmit: "Yerel rapor gönder",
    reportErrorEmpty: "Göndermeden önce kısa not yaz.",
    reportErrorThanks: "Teşekkürler. Rapor referansla yerel kaydedildi",
    postLaunchAdNote: "Lansman sonrası sponsor alanı — asla giriş ile sonuç arasında değil.",
    privacyPoints: [{"title": "0 bayt yüklendi", "body": "Her şey tarayıcında çalışır, Wi-Fi olmadan bile."}, {"title": "Her zaman ücretsiz", "body": "Hesap, limit veya filigran yok. Zainab Fatima her şeyi açık tutuyor."}, {"title": "Dürüst sayılar", "body": "Taslak diller insan kontrolüne kadar işaretlidir."}],
    faqs: [{"q": "Toolverse metnimi yükler mi?", "a": "Hayır. Her şey tarayıcında hesaplanır."}, {"q": "Dilimi doğru sayar mı?", "a": "Evet, Unicode harf ve noktalama tanınır."}, {"q": "Limit veya ödeme var mı?", "a": "Asla. Her zaman ücretsiz, giriş yok."}],
  }),
  ko: draftUiCopy({
    brandTagline: "무료 도구",
    navHome: "도구",
    navAllTools: "모든 도구",
    navCounter: "단어 수 세기",
    navTasks: "카테고리",
    navPrivacy: "개인정보",
    searchTriggerLabel: "도구 검색",
    langName: "한국어",
    switchLangAria: "언어 메뉴 열기",
    langMenuSummary: "언어 (2 공개 · 13 초안 · 15 예정)",
    footerLangStatus: "2 공개 · 13 초안 · 15 예정",
    skipToContent: "콘텐츠로 건너뛰기",
    themeLight: "라이트",
    themeDark: "다크",
    themesLabel: "테마",
    langSoonBadge: "예정",
    langDraftBadge: "초안",
    draftNotice: "기계 번역 — 오류 신고",
    draftReportLinkLabel: "오류 신고",
    notYetTranslatedNotice: "아직 번역되지 않음 — 영어로 표시",
    heroEyebrow: "항상 무료 · 로그인 없음 · 업로드 0 B",
    heroHeadline: "일상 도구, 명확하고 빠르며 — 항상 무료입니다.",
    heroHeadlineStart: "일상 도구, ",
    heroHeadlineItalic: "명확하고 빠르며",
    heroHeadlineEnd: " — 항상 무료입니다.",
    heroSubhead: "단어 세기, 사진 압축, PDF 합치기, 단위 변환을 몇 초 만에 — 이 기기에서만, 업로드 없이.",
    searchPlaceholder: "도구 검색 — '단어 수 세기'를 시도하세요...",
    searchButton: "검색",
    statsToolsLabel: "만든 도구",
    statsUploadedLabel: "업로드됨",
    statsLanguagesLabel: "예정 언어",
    trustCardBadge: "이 기기에서만 — 0 B",
    trustCardSub: "모든 도구는 브라우저 메모리에서 실행되며 오프라인에서도 됩니다.",
    filterAllLabel: "전체",
    openToolCta: "도구 열기",
    liveBenchBadge: "빠른 카운터",
    liveBenchHint: "여기에 입력하거나 전체 공간을 여세요:",
    openFullInstrument: "카운터 열기",
    urduBannerText: "영어 화면을 선호하시나요?",
    urduBannerAction: "영어로 보기",
    dismissLabel: "닫기",
    guidedEyebrow: "카테고리별 탐색",
    guidedHeading: "모든 도구",
    guidedLead: "카테고리로 필터링하거나 로그인 없이 도구를 여세요.",
    ledgerEyebrow: "추천 및 저장됨",
    ledgerHeading: "빠른 접근",
    ledgerLead: "카운터나 저장한 도구를 여세요.",
    statusLive: "공개 및 검증됨",
    statusPlanned: "곧 출시",
    freeForever: "항상 무료",
    saveLabel: "저장",
    savedLabel: "저장됨",
    savedHeading: "저장한 도구",
    savedEmpty: "빠른 접근을 위해 도구를 저장하거나 카운터를 여세요.",
    clearHistory: "로컬 목록 지우기",
    privacyEyebrow: "정직한 보장",
    privacyHeading: "업로드 없음. 결제 없음.",
    zeroResultsTitle: "아직 일치하는 도구가 없습니다.",
    zeroResultsRelax: "'단어 수 세기' 또는 '세기'를 시도하세요.",
    zeroResultsNearest: "가장 가까운 도구: 단어 수 세기",
    zeroResultsOffer: "단어 카운터를 바로 여세요.",
    footerTagline: "업로드 없는 조용한 도구 — 항상 무료.",
    footerColophon: "Zainab Fatima 관리 · 항상 무료, 로그인 없음",
    backToBench: "뒤로",
    toolTitle: "단어 및 글자 수 카운터",
    toolJob: "단어, 글자, 문장, 읽기 시간, UTF-8 바이트를 로컬에서 측정하세요. 업로드 없음.",
    inputLabel: "내 텍스트",
    inputPlaceholder: "여기에 텍스트를 입력하거나 붙여넣으세요...",
    loadEnSample: "영어 예시 불러오기",
    loadUrSample: "예시 불러오기",
    loadSampleNative: "예시 불러오기",
    loadLocalFile: "로컬 .txt / .md 열기",
    clearText: "지우기",
    readingSpeedLabel: "읽기 속도",
    wpmSlow: "180 단어/분 (천천히)",
    wpmStandard: "220 단어/분 (표준)",
    wpmFast: "260 단어/분 (빠르게)",
    hyphenLabel: "하이픈 단어를 하나로 세기",
    statWords: "단어",
    statCharsWith: "글자 (공백 포함)",
    statCharsNo: "글자 (공백 제외)",
    statSentences: "문장",
    statParagraphs: "문단",
    statLines: "줄",
    statReadTime: "읽기 시간",
    statSpeakTime: "말하기 시간",
    statBytes: "UTF-8 크기",
    topWordsTitle: "자주 쓰는 단어",
    topWordsEmpty: "최소 두 단어를 입력하세요.",
    copySummary: "요약 복사",
    copiedSummary: "복사됨",
    downloadReport: "보고서 .txt 다운로드",
    limitsTitle: "정직한 기술 한계",
    limitsBody: "최신 브라우저에서 5,000,000자까지 테스트했습니다.",
    privacyBoxTitle: "개인정보 확인",
    privacyBoxBody: "텍스트는 기기를 떠나지 않습니다. 업로드는 0바이트입니다.",
    faqTitle: "사용법 및 자주 묻는 질문",
    reportErrorTitle: "문제 신고",
    reportErrorPrompt: "잘못된 세기나 번역을 보셨나요? 설명해 주세요:",
    reportErrorPlaceholder: "무슨 일이 있었는지 설명...",
    reportErrorSubmit: "로컬 보고서 보내기",
    reportErrorEmpty: "보내기 전에 짧은 메모를 쓰세요.",
    reportErrorThanks: "감사합니다. 보고서가 참조 번호와 함께 로컬에 저장되었습니다",
    postLaunchAdNote: "출시 후 후원 공간 — 입력과 결과 사이에는 절대 없습니다.",
    privacyPoints: [{"title": "업로드 0바이트", "body": "모든 것이 브라우저에서 실행되며 Wi-Fi 없이도 됩니다."}, {"title": "항상 무료", "body": "계정, 제한, 워터마크 없음. Zainab Fatima가 모두 열어 둡니다."}, {"title": "정직한 숫자", "body": "초안 언어는 사람이 검토할 때까지 표시됩니다."}],
    faqs: [{"q": "Toolverse가 내 텍스트를 업로드하나요?", "a": "아니요. 모든 것은 브라우저에서 계산됩니다."}, {"q": "내 언어를 정확히 세나요?", "a": "네, 유니코드 문자와 구두점을 인식합니다."}, {"q": "제한이나 결제가 있나요?", "a": "절대 없습니다. 항상 무료, 로그인 없음."}],
  }),
};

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
  px: 'pixel',
  pixel: 'pixel',
  pixels: 'pixel',
  'pixels-screen-size': 'pixels-screen-size',
  point: 'point',
  points: 'point',
  'points-screen-size': 'points-screen-size',
  pc: 'pica',
  pica: 'pica',
  picas: 'pica',
  'picas-screen-size': 'picas-screen-size',
  em: 'em',
  'em-screen-size': 'em-screen-size',
  rem: 'rem',
  'rem-screen-size': 'rem-screen-size',
  'inches-screen-size': 'inches-screen-size',
  'inch-screen-size': 'inches-screen-size',
  'centimeters-screen-size': 'centimeters-screen-size',
  'centimeter-screen-size': 'centimeters-screen-size',
  'meters-per-second-squared': 'meters-per-second-squared',
  'meter-per-second-squared': 'meters-per-second-squared',
  'm/s2': 'meters-per-second-squared',
  'feet-per-second-squared': 'feet-per-second-squared',
  'foot-per-second-squared': 'feet-per-second-squared',
  'ft/s2': 'feet-per-second-squared',
  'g-force': 'g-force',
  gforce: 'g-force',
  'kilometers-per-hour-per-second': 'kilometers-per-hour-per-second',
  'kilometer-per-hour-per-second': 'kilometers-per-hour-per-second',
  'km/h/s': 'kilometers-per-hour-per-second',
  'miles-per-hour-per-second': 'miles-per-hour-per-second',
  'mile-per-hour-per-second': 'miles-per-hour-per-second',
  'mph/s': 'miles-per-hour-per-second',
  farad: 'farad',
  farads: 'farad',
  millifarad: 'millifarad',
  millifarads: 'millifarad',
  mf: 'millifarad',
  microfarad: 'microfarad',
  microfarads: 'microfarad',
  uf: 'microfarad',
  'µf': 'microfarad',
  nanofarad: 'nanofarad',
  nanofarads: 'nanofarad',
  nf: 'nanofarad',
  picofarad: 'picofarad',
  picofarads: 'picofarad',
  pf: 'picofarad',
  abfarad: 'abfarad',
  abfarads: 'abfarad',
  abf: 'abfarad',
  'pascal-second': 'pascal-second',
  'pascal-seconds': 'pascal-second',
  pas: 'pascal-second',
  'pa-s': 'pascal-second',
  'millipascal-second': 'millipascal-second',
  'millipascal-seconds': 'millipascal-second',
  mpas: 'millipascal-second',
  'mpa-s': 'millipascal-second',
  centipoise: 'centipoise',
  centipoises: 'centipoise',
  cp: 'centipoise',
  poise: 'poise',
  poises: 'poise',
  'pound-per-foot-second': 'pound-per-foot-second',
  'pounds-per-foot-second': 'pound-per-foot-second',
  'lb/ft-s': 'pound-per-foot-second',
  'poundal-second-per-sq-ft': 'poundal-second-per-sq-ft',
  'poundal-second-per-square-foot': 'poundal-second-per-sq-ft',
  'pdl-s-ft2': 'poundal-second-per-sq-ft',
  coulomb: 'coulomb',
  coulombs: 'coulomb',
  millicoulomb: 'millicoulomb',
  millicoulombs: 'millicoulomb',
  mc: 'millicoulomb',
  microcoulomb: 'microcoulomb',
  microcoulombs: 'microcoulomb',
  uc: 'microcoulomb',
  'µc': 'microcoulomb',
  'ampere-hour': 'ampere-hour',
  'ampere-hours': 'ampere-hour',
  ah: 'ampere-hour',
  'milliampere-hour': 'milliampere-hour',
  'milliampere-hours': 'milliampere-hour',
  mah: 'milliampere-hour',
  franklin: 'franklin',
  franklins: 'franklin',
  fr: 'franklin',
  statcoulomb: 'franklin',
  statcoulombs: 'franklin',
  weber: 'weber',
  webers: 'weber',
  wb: 'weber',
  milliweber: 'milliweber',
  milliwebers: 'milliweber',
  mwb: 'milliweber',
  maxwell: 'maxwell',
  maxwells: 'maxwell',
  mx: 'maxwell',
  'volt-second': 'volt-second',
  'volt-seconds': 'volt-second',
  'v-s': 'volt-second',
  vs: 'volt-second',
  'tesla-sq-meter': 'tesla-sq-meter',
  'tesla-square-meter': 'tesla-sq-meter',
  'tesla-meter-squared': 'tesla-sq-meter',
  't-m2': 'tesla-sq-meter',
  tm2: 'tesla-sq-meter',
  'gauss-sq-cm': 'gauss-sq-cm',
  'gauss-square-cm': 'gauss-sq-cm',
  'gauss-square-centimeter': 'gauss-sq-cm',
  'g-cm2': 'gauss-sq-cm',
  gcm2: 'gauss-sq-cm',
  'kg/s': 'kg-per-second',
  kgs: 'kg-per-second',
  'kg-per-second': 'kg-per-second',
  'kilogram-per-second': 'kg-per-second',
  'kilograms-per-second': 'kg-per-second',
  'g/s': 'g-per-second',
  gs: 'g-per-second',
  'g-per-second': 'g-per-second',
  'gram-per-second': 'g-per-second',
  'grams-per-second': 'g-per-second',
  'lb/s': 'lb-per-second',
  'lb-per-second': 'lb-per-second',
  'pound-per-second': 'lb-per-second',
  'pounds-per-second': 'lb-per-second',
  't/h': 'tonnes-per-hour',
  'tonnes-per-hour': 'tonnes-per-hour',
  'tonne-per-hour': 'tonnes-per-hour',
  'tonnes/hour': 'tonnes-per-hour',
  'kg/h': 'kg-per-hour',
  kgh: 'kg-per-hour',
  'kg-per-hour': 'kg-per-hour',
  'kilogram-per-hour': 'kg-per-hour',
  'kilograms-per-hour': 'kg-per-hour',
  'lb/h': 'lb-per-hour',
  lbh: 'lb-per-hour',
  'lb-per-hour': 'lb-per-hour',
  'pound-per-hour': 'lb-per-hour',
  'pounds-per-hour': 'lb-per-hour',
  volt: 'volt',
  volts: 'volt',
  millivolt: 'millivolt',
  millivolts: 'millivolt',
  mv: 'millivolt',
  microvolt: 'microvolt',
  microvolts: 'microvolt',
  uv: 'microvolt',
  kilovolt: 'kilovolt',
  kilovolts: 'kilovolt',
  kv: 'kilovolt',
  megavolt: 'megavolt',
  megavolts: 'megavolt',
  abvolt: 'abvolt',
  abvolts: 'abvolt',
  abv: 'abvolt',
  mole: 'mole',
  moles: 'mole',
  mol: 'mole',
  millimole: 'millimole',
  millimoles: 'millimole',
  mmol: 'millimole',
  micromole: 'micromole',
  micromoles: 'micromole',
  umol: 'micromole',
  kilomole: 'kilomole',
  kilomoles: 'kilomole',
  kmol: 'kilomole',
  'pound-mole': 'pound-mole',
  'pound-moles': 'pound-mole',
  'lb-mol': 'pound-mole',
  lbmol: 'pound-mole',
  'gram-mole': 'gram-mole',
  'gram-moles': 'gram-mole',
  'g-mol': 'gram-mole',
  gmol: 'gram-mole',
  gray: 'gray',
  grays: 'gray',
  grey: 'gray',
  gy: 'gray',
  milligray: 'milligray',
  milligrays: 'milligray',
  mgy: 'milligray',
  sievert: 'sievert',
  sieverts: 'sievert',
  sv: 'sievert',
  millisievert: 'millisievert',
  millisieverts: 'millisievert',
  msv: 'millisievert',
  rems: 'rem',
  ems: 'em',
  percent: 'percent',
  percentage: 'percent',
  'miles-per-gallon-us': 'miles-per-gallon-us',
  'mpg-us': 'miles-per-gallon-us',
  mpg: 'miles-per-gallon-us',
  'miles-per-gallon-uk': 'miles-per-gallon-uk',
  'mpg-uk': 'miles-per-gallon-uk',
  'kilometers-per-liter': 'kilometers-per-liter',
  'kilometres-per-litre': 'kilometers-per-liter',
  'km-per-liter': 'kilometers-per-liter',
  kmpl: 'kilometers-per-liter',
  'liters-per-100-km': 'liters-per-100-km',
  'litres-per-100-km': 'liters-per-100-km',
  'miles-per-liter': 'miles-per-liter',
  'miles-per-litre': 'miles-per-liter',
  'gallons-per-100-miles': 'gallons-per-100-miles',
  siemens: 'siemens',
  millisiemens: 'millisiemens',
  microsiemens: 'microsiemens',
  mho: 'mho',
  mhos: 'mho',
  kilomho: 'kilomho',
  kilomhos: 'kilomho',
  ohm: 'ohm',
  ohms: 'ohm',
  kiloohm: 'kiloohm',
  kiloohms: 'kiloohm',
  kohm: 'kiloohm',
  megaohm: 'megaohm',
  megaohms: 'megaohm',
  megohm: 'megaohm',
  megohms: 'megaohm',
  milliohm: 'milliohm',
  milliohms: 'milliohm',
  abohm: 'abohm',
  abohms: 'abohm',
  henry: 'henry',
  henries: 'henry',
  millihenry: 'millihenry',
  millihenries: 'millihenry',
  microhenry: 'microhenry',
  microhenries: 'microhenry',
  nanohenry: 'nanohenry',
  nanohenries: 'nanohenry',
  abhenry: 'abhenry',
  abhenries: 'abhenry',
  'volts-per-meter': 'volts-per-meter',
  'volt-per-meter': 'volts-per-meter',
  'kilovolts-per-meter': 'kilovolts-per-meter',
  'kilovolt-per-meter': 'kilovolts-per-meter',
  'millivolts-per-meter': 'millivolts-per-meter',
  'millivolt-per-meter': 'millivolts-per-meter',
  'newtons-per-coulomb': 'newtons-per-coulomb',
  'newton-per-coulomb': 'newtons-per-coulomb',
  'statvolt-per-cm': 'statvolt-per-cm',
  'statvolts-per-cm': 'statvolt-per-cm',  'per-meter': 'per-meter',
  'per-centimeter': 'per-centimeter',
  'per-millimeter': 'per-millimeter',
  'per-inch': 'per-inch',
  'kayser': 'kayser',
  'kaysers': 'kayser',  'watts-per-meter-kelvin': 'watts-per-meter-kelvin',
  'btu-per-hour-foot-fahrenheit': 'btu-per-hour-foot-fahrenheit',
  'cal-per-second-cm-celsius': 'cal-per-second-cm-celsius',
  'kcal-per-hour-meter-celsius': 'kcal-per-hour-meter-celsius',  'newtons-per-meter': 'newtons-per-meter',
  'dynes-per-centimeter': 'dynes-per-centimeter',
  'pound-per-foot': 'pound-per-foot',
  'erg-per-sq-cm': 'erg-per-sq-cm',
  'cubic-meters-per-kg': 'cubic-meters-per-kg',
  'cubic-feet-per-lb': 'cubic-feet-per-lb',
  'liters-per-kg': 'liters-per-kg',
  'gallons-per-lb': 'gallons-per-lb',
  'kg-sq-meter': 'kg-sq-meter',
  'g-sq-centimeter': 'g-sq-centimeter',
  'lb-sq-foot': 'lb-sq-foot',
  'slug-sq-foot': 'slug-sq-foot',
  'joules-per-kg-kelvin': 'joules-per-kg-kelvin',
  'btu-per-lb-fahrenheit': 'btu-per-lb-fahrenheit',
  'cal-per-g-celsius': 'cal-per-g-celsius',
  'kj-per-kg-kelvin': 'kj-per-kg-kelvin',
  'watts-per-sq-meter-kelvin': 'watts-per-sq-meter-kelvin',
  'btu-per-hour-sq-foot-fahrenheit': 'btu-per-hour-sq-foot-fahrenheit',
  'cal-per-second-sq-cm-celsius': 'cal-per-second-sq-cm-celsius',
  'cubic-meters-per-mole': 'cubic-meters-per-mole',
  'liters-per-mole': 'liters-per-mole',
  'cubic-feet-per-mole': 'cubic-feet-per-mole',
  'kg-sq-meter-per-second': 'kg-sq-meter-per-second',
  'joule-second': 'joule-second',
  'erg-second': 'erg-second',
  'newton-second': 'newton-second',
  'pound-second': 'pound-second',
  'dyne-second': 'dyne-second',
  'ampere-per-meter': 'ampere-per-meter',
  'oersted': 'oersted',
  'gilbert-per-cm': 'gilbert-per-cm',
  'oersteds': 'oersted',
  'joules-per-liter': 'joules-per-liter',
  'btu-per-gallon': 'btu-per-gallon',
  'kwh-per-liter': 'kwh-per-liter',
  'cubic-centimeters-displacement': 'cubic-centimeters-displacement',
  'cubic-inches-displacement': 'cubic-inches-displacement',
  'liters-displacement': 'liters-displacement',
  'mg-per-dl-glucose': 'mg-per-dl-glucose',
  'mmol-per-l-glucose': 'mmol-per-l-glucose',
  'g-per-l-glucose': 'g-per-l-glucose',
  'mg-percent-glucose': 'mg-percent-glucose',
  'mg-per-dl-cholesterol': 'mg-per-dl-cholesterol',
  'mmol-per-l-cholesterol': 'mmol-per-l-cholesterol',
  'watts-per-sq-meter': 'watts-per-sq-meter',
  'btu-per-hour-sq-foot': 'btu-per-hour-sq-foot',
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
  if (canon === 'us-fluid-ounce' && slugPart === 'fluid-ounce') return true;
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
    // Strip Devanagari & Bengali nukta and zero-width joiners
    .replace(/[\u093C\u09BC\u200C\u200D]/g, '')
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
    const bnTitle = normalizeSearchText(tool.title.bn ?? '');
    const kwJoined = normalizeSearchText(tool.keywords.join(' '));
    const haystack = normalizeSearchText(
      [
        tool.slug,
        enTitle,
        urTitle,
        hiTitle,
        arTitle,
        bnTitle,
        tool.summary.en,
        tool.summary.ur,
        tool.summary.hi ?? '',
        tool.summary.ar ?? '',
        tool.summary.bn ?? '',
        tool.category.en,
        tool.category.ur,
        tool.category.hi ?? '',
        tool.category.ar ?? '',
        tool.category.bn ?? '',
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
    if (enTitle === q || tool.slug === q.replace(/\s+/g, '-')) {
      score += 200;
    }
    if (
      enTitle.includes(q) ||
      urTitle.includes(q) ||
      hiTitle.includes(q) ||
      arTitle.includes(q) ||
      bnTitle.includes(q) ||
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
          arTitle.includes(tok) ||
          bnTitle.includes(tok),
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
