// DEC-195 (Urdu terminology / search vocabulary): engine specs carry
// titleUr = English title + "(Tool)", so top Pakistan tool pages had
// English <title>/H1 on /ur/ while every other locale had a reviewed
// native title. These are the words people actually search in Urdu
// (loanwords included: کیلکولیٹر، کنورٹر، فوٹو), not bookish coinages.
// Prerender applies them to title/seoTitle; App applies them to the
// runtime document title so both agree.
export const UR_TOOL_TITLES: Record<string, string> = {
  'bijli-bill-calculator-pakistan': 'بجلی بل کیلکولیٹر پاکستان',
  'zakat-calculator-pakistan': 'زکوٰۃ کیلکولیٹر پاکستان',
  'pakistan-salary-tax-calculator': 'تنخواہ ٹیکس کیلکولیٹر پاکستان',
  'marla-kanal-acre-converter': 'مرلہ کنال ایکڑ کنورٹر',
  'cnic-formatter': 'شناختی کارڈ (CNIC) نمبر فارمیٹر',
  'passport-photo-maker': 'پاسپورٹ فوٹو میکر',
  'pakistan-passport-photo-maker': 'پاکستان پاسپورٹ فوٹو میکر',
  'compress-image-to-50kb': 'تصویر 50KB تک کمپریس کریں',
  'compress-image-to-20kb': 'تصویر 20KB تک کمپریس کریں',
  'compress-image-to-100kb': 'تصویر 100KB تک کمپریس کریں',
  'compress-image-to-200kb': 'تصویر 200KB تک کمپریس کریں',
  'roman-urdu-to-urdu-converter': 'رومن اردو سے اردو کنورٹر',
  'urdu-typing-pad': 'اردو ٹائپنگ پیڈ',
  'rupees-in-words-urdu': 'روپے الفاظ میں لکھیں (اردو)',
  'pta-mobile-tax-calculator': 'موبائل ٹیکس کیلکولیٹر پاکستان (PTA)',
  'tola-masha-ratti-converter': 'تولہ ماشہ رتی کنورٹر',
  'mdcat-aggregate-calculator': 'ایم ڈی کیٹ (MDCAT) ایگریگیٹ کیلکولیٹر',
  'uet-aggregate-calculator': 'UET ایگریگیٹ کیلکولیٹر',
  'nust-aggregate-calculator': 'NUST ایگریگیٹ کیلکولیٹر',
  'income-tax-calculator': 'انکم ٹیکس کیلکولیٹر',
  'gold-price-calculator': 'سونا قیمت کیلکولیٹر',
};
