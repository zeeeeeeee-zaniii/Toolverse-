// DEC-142/143 (report F-19/F-40/F-44/F-45/F-48/F-85): hand-written unique
// content for the top prerendered tool pages (EN + UR), plus calculator
// methodology lines. Before this, every tool page carried the same
// templated description + how-to + FAQ (~15-20 unique words), which is
// exactly the thin-content pattern the 2026-12-25 audit flagged.
// Facts only: limits are stated as device/browser limits (there is no
// server upload limit because files never leave the device), rates and
// rules are labelled estimates that must be confirmed officially.

export interface ToolContentSection {
  heading: string;
  body: string[];
}

export interface ToolContent {
  en: ToolContentSection[];
  ur: ToolContentSection[];
}

const s = (heading: string, ...body: string[]): ToolContentSection => ({ heading, body });

export const TOOL_CONTENT: Record<string, ToolContent> = {
  'word-counter': {
    en: [
      s('What this word counter counts',
        'Paste or type any text and the counter reports words, characters (with and without spaces), sentences, paragraphs and an estimated reading time. It is built for students checking essay limits, writers watching a word budget, and anyone filling a form that caps characters — including Urdu text, where words are separated by spaces just as in English.',
        'Counting happens instantly in your browser as you type. Nothing is sent to a server, so drafts, exam answers and private notes stay on your device.'),
      s('How counting works, and its limits',
        'A "word" is a run of characters separated by spaces or line breaks, the same rule most word processors use. Hyphenated words count as one, numbers count as words, and punctuation attached to a word does not create a new one. Different platforms (Word, Google Docs, a university portal) can differ by a word or two on text full of symbols, URLs or emojis, so treat the result as exact for normal prose and approximate for symbol-heavy text.',
        'Reading time assumes an average adult reading speed; your own speed and the difficulty of the text will change the real time.'),
      s('Example',
        'An assignment limited to 500 words: paste the draft, watch the word count, and trim until you are safely under the limit. If the portal instead limits characters, use the character count including spaces, which is what most form fields measure.'),
    ],
    ur: [
      s('یہ ورڈ کاؤنٹر کیا گنتا ہے',
        'کوئی بھی متن لکھیں یا پیسٹ کریں، کاؤنٹر الفاظ، حروف (خالی جگہ سمیت اور بغیر)، جملے، پیراگراف اور پڑھنے کا اندازاً وقت بتا دیتا ہے۔ یہ مضمون کی حد چیک کرنے والے طلبہ، لکھاریوں اور فارم بھرنے والوں کے لیے ہے — اردو متن پر بھی کام کرتا ہے۔',
        'گنتی آپ کے براؤزر میں فوراً ہوتی ہے، کچھ بھی سرور پر نہیں جاتا، اس لیے آپ کا متن آپ کے آلے پر ہی رہتا ہے۔'),
      s('گنتی کا طریقہ اور حد',
        'لفظ وہ ہے جو خالی جگہ یا نئی سطر سے الگ ہو، یہی اصول زیادہ تر ورڈ پروسیسرز کا ہے۔ مختلف ویب سائٹس علامتوں والے متن میں ایک دو الفاظ کا فرق کر سکتی ہیں، اس لیے عام متن میں نتیجہ درست اور علامتوں والے متن میں اندازاً سمجھیں۔'),
    ],
  },
  'image-compressor': {
    en: [
      s('Shrink a photo without uploading it',
        'Choose a JPG, PNG or WebP image and the compressor re-encodes it at a lower quality and, if needed, smaller dimensions, so the file size drops while the picture still looks clean on screen. Typical uses: a photo that is too large for an online form, an image that makes a website slow, or a picture you want to send on a slow connection.',
        'Everything runs in your browser. The photo is never uploaded, which matters for CNIC scans, passport photos and family pictures.'),
      s('Quality, size and what changes',
        'JPEG compression is lossy: the smaller you go, the more fine detail is discarded. For form uploads the usual target is a file under a stated KB limit with the face still clearly recognisable; for websites, keep dimensions close to how large the image will actually be displayed. Re-encoding also removes embedded EXIF metadata such as camera model and GPS location, which is a privacy benefit — but keep your original if you need that metadata.',
        'There is no server size limit because there is no upload; very large photos are limited by your phone or computer memory, so close other heavy tabs if a huge image stalls.'),
      s('If you need an exact KB size',
        'When a form says "photo must be under 50KB", use the exact-KB tools (Compress Image to 50KB / 100KB) or the Form Photo Hub presets instead — they search quality automatically until the file fits under the limit.'),
    ],
    ur: [
      s('تصویر اپلوڈ کیے بغیر سائز کم کریں',
        'JPG، PNG یا WebP تصویر منتخب کریں، کمپریسر اس کی کوالٹی اور ضرورت پڑے تو ابعاد کم کر کے فائل چھوٹی کر دیتا ہے جبکہ تصویر اسکرین پر صاف نظر آتی ہے۔ آن لائن فارم، ویب سائٹ یا سست انٹرنیٹ پر بھیجنے کے لیے مفید ہے۔',
        'سب کچھ براؤزر میں ہوتا ہے، تصویر اپلوڈ نہیں ہوتی — شناختی کارڈ اور پاسپورٹ تصویر کے لیے یہی سب سے اہم بات ہے۔'),
      s('کوالٹی اور میٹا ڈیٹا',
        'JPEG کمپریشن میں جتنا سائز کم ہوگا اتنی باریک تفصیل کم ہوگی۔ دوبارہ انکوڈ کرنے سے EXIF معلومات (کیمرہ، مقام) بھی ختم ہو جاتی ہیں جو پرائیویسی کے لیے اچھا ہے، مگر اصل فائل اپنے پاس رکھیں۔ سرور کی کوئی حد نہیں کیونکہ اپلوڈ ہی نہیں ہوتا؛ بہت بڑی تصویر آلے کی میموری پر منحصر ہے۔'),
    ],
  },
  'pdf-merger': {
    en: [
      s('Combine PDFs into one file',
        'Add two or more PDF files, arrange them in the order you want, and download a single merged PDF. Students merge assignment parts, offices combine scanned pages, and applicants join a CV with certificates into one attachment for a job portal.',
        'Merging happens in your browser; documents are not uploaded, so bank statements, contracts and ID scans stay private.'),
      s('What to check before and after',
        'Keep the original files. Merging creates a new document: digital signatures on the originals will no longer validate in the merged copy, and bookmarks, form fields, links or attachments may not carry over. Password-protected PDFs must be unlocked first (with the password you own) before they can be merged.',
        'There is no upload limit; very large files are bounded by device memory. If a merge stalls, merge in smaller batches and then combine the results.'),
      s('Example',
        'A job application asks for one PDF under 2MB: merge CV + degree + CNIC scan here, then if the result is still too large, run it through the PDF Compressor or the exact-size tool to fit the limit.'),
    ],
    ur: [
      s('PDF فائلوں کو ایک فائل میں جوڑیں',
        'دو یا زیادہ PDF فائلیں شامل کریں، ترتیب درست کریں اور ایک ملی ہوئی PDF ڈاؤن لوڈ کریں۔ اسائنمنٹ کے حصے، اسکین شدہ صفحات یا CV کے ساتھ سرٹیفکیٹ جوڑنے کے لیے مفید ہے۔',
        'یہ کام براؤزر میں ہوتا ہے، دستاویزات اپلوڈ نہیں ہوتیں، اس لیے بینک اسٹیٹمنٹ اور شناختی دستاویزات محفوظ رہتی ہیں۔'),
      s('احتیاط',
        'اصل فائلیں اپنے پاس رکھیں۔ نئی فائل میں ڈیجیٹل دستخط درست نہیں رہیں گے اور بک مارک یا فارم خانے ختم ہو سکتے ہیں۔ پاس ورڈ والی PDF پہلے کھولنی پڑے گی۔ بہت بڑی فائلیں آلے کی میموری پر منحصر ہیں۔'),
    ],
  },
  'pdf-splitter': {
    en: [
      s('Extract pages from a PDF',
        'Upload-free in your browser: choose a PDF, enter the pages you need — for example 1-3, 5 or 2,4,6-8 — and download just those pages as a new PDF. Use it to send one chapter instead of a whole book, separate a signed page, or pull a single certificate out of a combined scan.'),
      s('Range syntax and limits',
        'Ranges use page numbers as they appear in the document, starting at 1. A dash means "through" (3-7 is pages 3,4,5,6,7) and commas separate individual pages or ranges. Pages outside the document are ignored, so double-check the downloaded file before sending it.',
        'As with merging, digital signatures will not validate in the extracted copy and interactive elements may be dropped. Keep the original. Large files depend on device memory, not a server limit.'),
    ],
    ur: [
      s('PDF سے صفحات نکالیں',
        'PDF منتخب کریں اور مطلوبہ صفحات لکھیں، مثلاً 1-3، 5 یا 2,4,6-8، اور صرف وہی صفحات نئی PDF میں ڈاؤن لوڈ کریں۔ پوری کتاب کی بجائے ایک باب یا ایک سرٹیفکیٹ بھیجنے کے لیے مفید ہے۔',
        'ڈیش کا مطلب "سے تک" ہے اور کاما الگ صفحات کے لیے ہے۔ اصل فائل رکھیں، نکالی گئی کاپی میں ڈیجیٹل دستخط درست نہیں رہیں گے۔'),
    ],
  },
  'compress-image-to-50kb': {
    en: [
      s('Photo under 50KB for online forms',
        'Many Pakistani job and admission portals reject photos over 50KB. This tool takes your photo and automatically searches JPEG quality (and dimensions if needed) until the file is under 50KB, then lets you download it. The same approach works for the 20KB, 100KB and 200KB variants linked below.',
        'Processing is local: your photo is not uploaded, which is the safe way to handle ID and passport pictures.'),
      s('Keeping the face recognisable',
        'Start from a clear, well-lit photo cropped close to the face — the less background, the more quality budget is left for the face itself. If the result looks soft, retake the photo in daylight rather than shrinking a blurry one further. Re-encoding removes EXIF/GPS metadata.',
        'Always confirm the portal\'s own requirement (some ask for exact pixels as well as KB); the Form Photo Hub presets cover NADRA, FPSC, PPSC and NTS sizes.'),
    ],
    ur: [
      s('آن لائن فارم کے لیے 50KB سے کم تصویر',
        'بہت سے پاکستانی پورٹل 50KB سے بڑی تصویر قبول نہیں کرتے۔ یہ ٹول خود کوالٹی تلاش کر کے تصویر 50KB سے کم کر دیتا ہے۔ تصویر اپلوڈ نہیں ہوتی، سب براؤزر میں ہوتا ہے۔',
        'صاف اور روشن تصویر سے شروع کریں اور چہرہ قریب سے کاٹیں تاکہ نتیجہ واضح رہے۔ پورٹل کی اصل شرط (پکسل اور KB) ضرور تصدیق کریں۔'),
    ],
  },
  'photo-resizer-for-online-forms': {
    en: [
      s('Presets for NADRA, FPSC, PPSC and NTS forms',
        'Pick a preset and the tool centre-crops your photo to that form\'s pixel size and compresses it under the usual KB limit: passport 413×531 under 20KB, FPSC 600×600 under 30KB, PPSC 600×600 under 25KB, NADRA 350×467, NTS 600×600 under 30KB. A custom width, height and KB target is also available for other portals.',
        'Your photo never leaves the device.'),
      s('Presets change — verify before submitting',
        'Departments revise photo requirements between advertisements, and some portals check exact dimensions while others only check file size. Treat the preset as a strong starting point and compare it with the current advertisement or portal instructions before you submit. If your head is cut off by the centre crop, use a photo with more space around the face.',
        'Signature uploads usually have their own smaller limit; use the Signature Resizer for those.'),
    ],
    ur: [
      s('NADRA، FPSC، PPSC اور NTS فارم کے پری سیٹ',
        'پری سیٹ منتخب کریں، ٹول تصویر کو اس فارم کے پکسل سائز میں کاٹ کر معمول کی KB حد سے کم کر دیتا ہے: پاسپورٹ 413×531، FPSC اور PPSC 600×600، NADRA 350×467۔ اپنی مرضی کا سائز بھی دیا جا سکتا ہے۔ تصویر آلے سے باہر نہیں جاتی۔',
        'محکمے ہر اشتہار میں شرط بدل سکتے ہیں، اس لیے جمع کرانے سے پہلے موجودہ اشتہار سے سائز اور KB ضرور ملا لیں۔'),
    ],
  },
  'passport-photo-maker': {
    en: [
      s('Make a passport-size photo from any picture',
        'Choose a clear front-facing photo and the maker crops it to passport proportions so you can download a print-ready or upload-ready image. It suits visa, passport and ID applications where a studio visit is not possible.',
        'The photo is processed in your browser and is not uploaded — important for identity documents.'),
      s('What makes a photo acceptable',
        'Most authorities want a plain light background, face looking straight at the camera, neutral expression, no shadows on the face, and recent likeness. Glasses glare, head coverings that hide the face outline, and heavy filters are common rejection reasons. Exact size differs by country and document, so check the requirement for your application and use the Pakistan preset tool for DGIP/NADRA sizes.',
        'This tool crops and resizes; it does not alter your face or background, so start from a photo that already meets the rules.'),
    ],
    ur: [
      s('کسی بھی تصویر سے پاسپورٹ سائز فوٹو',
        'صاف، سامنے کی طرف دیکھتی تصویر منتخب کریں، ٹول اسے پاسپورٹ تناسب میں کاٹ کر ڈاؤن لوڈ کے قابل بنا دیتا ہے۔ تصویر براؤزر میں پراسیس ہوتی ہے، اپلوڈ نہیں ہوتی۔',
        'سادہ روشن پس منظر، سیدھا چہرہ اور بغیر سائے کی تصویر قبول ہوتی ہے۔ ہر ملک اور دستاویز کا سائز مختلف ہے، اپنی درخواست کی شرط ضرور دیکھیں۔'),
    ],
  },
  'background-remover': {
    en: [
      s('Remove a plain background in the browser',
        'This remover detects a fairly uniform background — a wall, a sheet, a solid colour — and makes it transparent, giving you a PNG you can place on a new background, a product listing or a document. It works best when the subject stands out clearly from what is behind it.',
        'No upload: the image is processed on your device.'),
      s('Honest limits',
        'Busy scenes, hair against a similar-coloured background, and transparent or reflective objects are hard for any automatic remover, and edges may need cleanup. For ID photos, many portals actually require a plain background rather than transparency — in that case keep the background and just resize. For product photos, a plain backdrop and good light will give a cleaner cut than any software fix afterwards.'),
    ],
    ur: [
      s('سادہ پس منظر ختم کریں',
        'یہ ٹول یکساں پس منظر (دیوار، چادر، سادہ رنگ) کو شفاف کر کے PNG دیتا ہے جسے نئے پس منظر یا پروڈکٹ لسٹنگ پر لگایا جا سکتا ہے۔ تصویر اپلوڈ نہیں ہوتی۔',
        'بھیڑ والا منظر، ملتے جلتے رنگ کے سامنے بال اور شفاف چیزیں مشکل ہوتی ہیں۔ شناختی تصویر کے لیے اکثر سادہ پس منظر ہی چاہیے ہوتا ہے، شفاف نہیں۔'),
    ],
  },
  'pdf-compressor': {
    en: [
      s('Make a PDF smaller so it can be sent',
        'Portals and email often cap attachments at 1–2MB while scanned PDFs arrive at 5–20MB. This compressor re-encodes the images inside your PDF at a lower quality, which is where most of the size usually is, and gives you a smaller file to download.',
        'The document stays in your browser; nothing is uploaded.'),
      s('How much smaller, and what is lost',
        'Scanned, image-heavy PDFs shrink the most; text-only PDFs are already small and may barely change. Lower quality means softer scanned text, so check that signatures, stamps and small print are still readable before submitting. Digital signatures will not validate in the compressed copy — keep the original.',
        'If a portal demands an exact limit such as 100KB or 200KB, use the exact-size variants below; they keep searching quality until the file fits.'),
    ],
    ur: [
      s('PDF چھوٹی کریں تاکہ بھیجی جا سکے',
        'پورٹل اور ای میل اکثر 1–2MB کی حد رکھتے ہیں جبکہ اسکین شدہ PDF کہیں بڑی ہوتی ہے۔ یہ ٹول PDF کے اندر کی تصاویر کی کوالٹی کم کر کے فائل چھوٹی کر دیتا ہے۔ دستاویز براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'اسکین والی PDF سب سے زیادہ چھوٹی ہوتی ہے، صرف متن والی میں فرق کم پڑتا ہے۔ دستخط اور چھوٹا متن پڑھنے کے قابل ہے یا نہیں، جمع کرانے سے پہلے دیکھ لیں۔ اصل فائل رکھیں۔'),
    ],
  },
  'qr-code-generator': {
    en: [
      s('Create a QR code for a link, text or contact',
        'Enter a URL, plain text, a phone number or Wi-Fi details and download a QR code image you can print on a shop counter, add to a poster, or share so people can open your link with one scan instead of typing it.',
        'The code is generated in your browser; the text you enter is not sent to a server.'),
      s('Making a code that scans reliably',
        'Shorter content makes a simpler code that scans from farther away, so prefer a short URL over a long one with tracking parameters. Keep strong contrast (dark code on a light background), leave the white margin around the code intact, and test-scan the printed size with a phone before printing many copies.',
        'A QR code cannot be edited after printing — if the link changes, generate and print a new code. Anyone who can see the code can read its contents, so never put passwords or private data in a public code.'),
    ],
    ur: [
      s('لنک یا متن کا QR کوڈ بنائیں',
        'URL، متن، فون نمبر یا وائی فائی تفصیل لکھیں اور QR کوڈ ڈاؤن لوڈ کریں — دکان کے کاؤنٹر، پوسٹر یا شیئر کرنے کے لیے۔ کوڈ براؤزر میں بنتا ہے، آپ کا متن سرور پر نہیں جاتا۔',
        'چھوٹا لنک آسان کوڈ بناتا ہے جو دور سے اسکین ہوتا ہے۔ گہرا کوڈ ہلکے پس منظر پر رکھیں، اردگرد کی سفید جگہ نہ کاٹیں، اور چھپائی سے پہلے فون سے آزما لیں۔ پاس ورڈ جیسی خفیہ معلومات عوامی کوڈ میں نہ ڈالیں۔'),
    ],
  },
  'zakat-calculator-pakistan': {
    en: [
      s('Zakat at 2.5% above the nisab',
        'Enter your zakatable wealth — cash, bank balance, gold, silver, trade goods and money owed to you — minus debts due, and the calculator applies the standard 2.5% rate. Zakat is due when net wealth reaches the nisab threshold (the value of 87.48g of gold or 612.36g of silver, by the commonly used measures) and a lunar year has passed over it.'),
      s('Methodology and caution',
        'Formula: zakat = 2.5% × (cash + gold value + silver value + trade goods + receivables − debts due), payable only if the net amount is at or above nisab. Gold and silver prices change daily, so value them at today\'s rate. Scholars differ on details such as jewellery in regular use, pension funds and business stock valuation.',
        'This is an estimate to help you calculate, not a fatwa. For your exact situation, confirm with a qualified scholar or your bank\'s zakat guidance.'),
    ],
    ur: [
      s('نصاب سے اوپر 2.5 فیصد زکوٰۃ',
        'نقدی، بینک بیلنس، سونا، چاندی، تجارتی مال اور وصول طلب رقم جمع کریں، واجب الادا قرض گھٹائیں، کیلکولیٹر 2.5 فیصد شرح لگا دیتا ہے۔ زکوٰۃ تب واجب ہے جب مال نصاب (عام پیمانے کے مطابق 87.48 گرام سونا یا 612.36 گرام چاندی کی قیمت) تک پہنچے اور اس پر قمری سال گزر جائے۔',
        'فارمولا: زکوٰۃ = 2.5٪ × (نقدی + سونا + چاندی + تجارتی مال + وصول طلب − قرض)۔ سونے چاندی کی قیمت روز بدلتی ہے، آج کی قیمت لگائیں۔ یہ اندازہ ہے، فتویٰ نہیں؛ اپنی صورتحال کے لیے مستند عالم سے تصدیق کریں۔'),
    ],
  },
  'bijli-bill-calculator-pakistan': {
    en: [
      s('Estimate a Pakistan electricity bill from units',
        'Enter the units consumed and the calculator estimates the bill using the residential slab structure: the per-unit price rises in steps as consumption crosses thresholds (for example the first 100 units, then 101–200, 201–300 and above), so a bill grows faster than the unit count. Protected consumers — those staying at or below 200 units in recent months — are charged at lower protected rates, which is why crossing 200 units can make the next bill jump sharply.'),
      s('What the estimate includes, and what it cannot',
        'A real bill also carries fixed charges, fuel price adjustment (FPA), quarterly tariff adjustment (QTA), electricity duty, GST and other taxes/levies that change by month, DISCO and consumer category. Tariffs are revised by NEPRA and the government, so any calculator can only estimate.',
        'Use the result to understand your slab and plan usage; the amount payable is always the one printed on your official bill from your DISCO (LESCO, K-Electric, IESCO and others).'),
    ],
    ur: [
      s('یونٹس سے بجلی بل کا اندازہ',
        'استعمال شدہ یونٹس لکھیں، کیلکولیٹر گھریلو سلیب کے حساب سے اندازہ لگاتا ہے: یونٹس بڑھنے کے ساتھ فی یونٹ قیمت مرحلہ وار بڑھتی ہے، اس لیے بل یونٹس سے زیادہ تیزی سے بڑھتا ہے۔ محفوظ (protected) صارفین، جو حالیہ مہینوں میں 200 یونٹس یا اس سے کم رہے ہوں، کم شرح دیتے ہیں — اسی لیے 200 سے اوپر جانے پر بل اچانک بڑھ جاتا ہے۔',
        'اصل بل میں فکسڈ چارجز، فیول پرائس ایڈجسٹمنٹ، سہ ماہی ایڈجسٹمنٹ، ڈیوٹی اور ٹیکس بھی ہوتے ہیں جو ہر مہینے بدلتے ہیں۔ یہ اندازہ ہے؛ قابل ادائیگی رقم ہمیشہ آپ کی کمپنی کے اصل بل پر لکھی ہوتی ہے۔'),
    ],
  },
  'pakistan-salary-tax-calculator': {
    en: [
      s('Salary income tax in Pakistan, slab by slab',
        'Enter monthly salary and the calculator annualises it, applies the salaried-individual slab rates (tax rises in steps as annual income crosses each threshold), then divides back to a monthly withholding estimate. Allowances that are part of taxable salary, and any tax already deducted, affect the final figure.'),
      s('Methodology and caution',
        'Formula: annual taxable salary = monthly salary × 12; tax = slab calculation on that annual amount; monthly deduction ≈ annual tax ÷ 12. Rates and thresholds are set in the Finance Act and can change each budget year; non-salary income, tax credits (for example on donations or investment) and adjustable withholding are not included.',
        'This is an estimate for planning. Your employer\'s payroll and the FBR return calculation are the authoritative figures.'),
    ],
    ur: [
      s('پاکستان میں تنخواہ پر انکم ٹیکس',
        'ماہانہ تنخواہ لکھیں، کیلکولیٹر اسے سالانہ بنا کر تنخواہ دار افراد کے سلیب لگاتا ہے اور ماہانہ کٹوتی کا اندازہ دیتا ہے۔ ٹیکس آمدنی کے مرحلوں کے ساتھ بڑھتا ہے۔',
        'فارمولا: سالانہ تنخواہ = ماہانہ × 12، پھر سلیب کے مطابق ٹیکس، ماہانہ کٹوتی ≈ سالانہ ٹیکس ÷ 12۔ شرحیں ہر بجٹ میں بدل سکتی ہیں۔ یہ منصوبہ بندی کا اندازہ ہے؛ اصل رقم آپ کے ادارے کی پے رول اور FBR حساب سے ہوگی۔'),
    ],
  },
  'roman-urdu-to-urdu-converter': {
    en: [
      s('Type Roman Urdu, read Urdu script',
        'Write Urdu the way you type it on a phone — "mera naam", "shukriya", "kaise ho" — and the converter transliterates it into Urdu script (Nastaliq) that you can copy into documents, posts and messages. It suits people who speak Urdu fluently but type faster in Roman letters.'),
      s('Transliteration limits',
        'Roman Urdu has no single spelling standard, and some sounds map to more than one Urdu letter, so the result is a best-effort conversion, not a dictionary translation. Names, English loanwords and ambiguous spellings may need a quick manual correction. Writing clear, standard Roman spellings (for example "kh" for خ, "gh" for غ, "ch" for چ) gives the cleanest output.',
        'Conversion runs in your browser; your text is not uploaded.'),
    ],
    ur: [
      s('رومن اردو لکھیں، اردو رسم الخط پائیں',
        'جس طرح فون پر لکھتے ہیں ویسے رومن اردو لکھیں اور ٹول اسے اردو رسم الخط میں بدل دیتا ہے جسے کاپی کر کے دستاویز یا پیغام میں لگایا جا سکتا ہے۔',
        'رومن اردو کا کوئی ایک معیار نہیں اور کچھ آوازوں کے ایک سے زیادہ حروف ہوتے ہیں، اس لیے نتیجہ بہترین کوشش ہے؛ نام اور انگریزی الفاظ میں معمولی درستگی خود کر لیں۔ متن براؤزر میں رہتا ہے، اپلوڈ نہیں ہوتا۔'),
    ],
  },
  'whatsapp-link-generator': {
    en: [
      s('A tap-to-chat WhatsApp link for your number',
        'Enter a phone number with country code (for Pakistan, 92 followed by the number without the leading 0) and optionally a pre-filled message. The generator builds a wa.me link you can put in an Instagram bio, a shop page or a QR code, so customers start a chat in one tap without saving your number.'),
      s('Check before you share',
        'Test the link yourself first: a missing country code or a kept leading zero is the most common reason links fail. The pre-filled message is visible to anyone who opens the link, so keep it generic. Sharing your number in a public link means anyone can message you — use a business number if that is a concern.',
        'The link is generated locally; your number is not sent to ToolKoraHub.'),
    ],
    ur: [
      s('اپنے نمبر کا واٹس ایپ چیٹ لنک',
        'ملک کے کوڈ سمیت نمبر لکھیں (پاکستان کے لیے 92 کے بعد نمبر، شروع کا 0 ہٹا کر) اور چاہیں تو پہلے سے لکھا پیغام شامل کریں۔ بنایا گیا wa.me لنک انسٹاگرام بائیو، دکان کے صفحے یا QR کوڈ میں لگائیں، گاہک ایک کلک میں چیٹ شروع کر سکے گا۔',
        'لنک پہلے خود آزمائیں؛ کوڈ کی کمی یا شروع کا 0 سب سے عام غلطی ہے۔ عوامی لنک میں نمبر سب کو نظر آئے گا، ضرورت ہو تو کاروباری نمبر استعمال کریں۔'),
    ],
  },
  'json-formatter': {
    en: [
      s('Format and read JSON clearly',
        'Paste compact or messy JSON and the formatter re-prints it with consistent indentation so nested objects and arrays are easy to read, copy and debug. If the JSON is invalid, you get an error instead of silently broken output. This page is for formatting; to only check validity with diagnostics, use the JSON Validator linked below.'),
      s('Privacy and limits',
        'Formatting runs in your browser — API responses, config files and tokens you paste are not uploaded. Very large JSON (many megabytes) is limited by device memory and may be slow to render; format the relevant section instead. Formatting changes whitespace only, never keys, values or their order.'),
    ],
    ur: [
      s('JSON کو صاف انداز میں لکھیں',
        'بے ترتیب JSON پیسٹ کریں، فارمیٹر اسے یکساں انڈینٹ کے ساتھ دوبارہ لکھ دیتا ہے تاکہ پڑھنا اور غلطی تلاش کرنا آسان ہو۔ غلط JSON پر خاموش خرابی کی بجائے ایرر ملتا ہے۔ صرف درستگی جانچنی ہو تو نیچے دیا JSON Validator استعمال کریں۔',
        'یہ کام براؤزر میں ہوتا ہے، آپ کا کوڈ یا ٹوکن اپلوڈ نہیں ہوتا۔ فارمیٹنگ صرف خالی جگہ بدلتی ہے، ڈیٹا نہیں۔'),
    ],
  },
  'json-validator': {
    en: [
      s('Check whether JSON is valid',
        'Paste JSON and the validator parses it strictly: trailing commas, single quotes, unquoted keys and missing brackets are reported as errors with the parser message, so you can find and fix the problem. Valid JSON is confirmed as valid. To pretty-print it afterwards, use the JSON Formatter.'),
      s('What validation does and does not prove',
        'Valid means the syntax follows the JSON standard; it does not prove the data matches your API schema, that required fields exist, or that values are sensible. Duplicate keys are technically accepted by most parsers, with the last value winning — check for them manually in config files.',
        'Validation is local; pasted data never leaves your browser.'),
    ],
    ur: [
      s('JSON درست ہے یا نہیں جانچیں',
        'JSON پیسٹ کریں، ویلیڈیٹر اسے سختی سے جانچتا ہے: اضافی کاما، سنگل کوٹس یا غائب بریکٹ ایرر کے ساتھ بتائے جاتے ہیں۔ درست JSON کی تصدیق ہو جاتی ہے۔ خوبصورت انداز میں لکھنے کے لیے JSON Formatter استعمال کریں۔',
        'درست ہونے کا مطلب صرف نحو درست ہے، یہ نہیں کہ ڈیٹا آپ کے سسٹم کے مطابق بھی ہے۔ جانچ براؤزر میں ہوتی ہے، ڈیٹا باہر نہیں جاتا۔'),
    ],
  },
  'heic-to-jpg-converter': {
    en: [
      s('Open iPhone HEIC photos anywhere',
        'iPhones save photos as HEIC, which many Windows PCs, portals and older apps cannot open. This converter decodes the HEIC file in your browser and gives you a standard JPG that uploads and shares everywhere.'),
      s('Quality and privacy notes',
        'JPG is lossy, so the converted file is a high-quality copy, not a bit-identical original — keep the HEIC if you archive photos. Conversion of large photos takes a few seconds and depends on device memory. Your photo is not uploaded, which matters for personal pictures. If a file fails, it may be a HEIF variant or a Live Photo component rather than a still image; export a still from the Photos app and try again.'),
    ],
    ur: [
      s('آئی فون کی HEIC تصویر ہر جگہ کھولیں',
        'آئی فون تصاویر HEIC میں محفوظ کرتا ہے جو بہت سے کمپیوٹر اور پورٹل نہیں کھول سکتے۔ یہ ٹول براؤزر میں اسے عام JPG میں بدل دیتا ہے جو ہر جگہ اپلوڈ اور شیئر ہو سکتی ہے۔',
        'JPG اعلیٰ کوالٹی کی کاپی ہے، اصل فائل اپنے پاس رکھیں۔ تصویر اپلوڈ نہیں ہوتی۔'),
    ],
  },
  'ocr-image-to-text': {
    en: [
      s('Extract text from an image or screenshot',
        'Choose a photo of a page, a screenshot or a scanned document and OCR (optical character recognition) reads the text so you can copy, search and edit it instead of retyping. Urdu and English are supported.',
        'Recognition runs in your browser; the image is not uploaded.'),
      s('Getting accurate results',
        'OCR accuracy depends on the source: sharp focus, straight pages, good light and clear contrast matter more than anything else. Handwriting, decorative fonts, low-resolution screenshots and text over busy backgrounds will produce errors, so always proofread numbers, names and CNIC-style digits before using the result. For a long document, process one clear page at a time rather than a single blurry photo of several pages.'),
    ],
    ur: [
      s('تصویر سے متن نکالیں',
        'صفحے کی تصویر، اسکرین شاٹ یا اسکین شدہ دستاویز منتخب کریں، OCR متن پڑھ کر کاپی اور ترمیم کے قابل بنا دیتا ہے۔ اردو اور انگریزی دونوں چلتے ہیں۔ تصویر اپلوڈ نہیں ہوتی۔',
        'درستگی کا انحصار تصویر پر ہے: صاف فوکس، سیدھا صفحہ اور اچھی روشنی سب سے اہم ہے۔ نمبر اور نام استعمال سے پہلے ضرور جانچ لیں۔'),
    ],
  },
  'image-resizer': {
    en: [
      s('Resize an image to exact pixels',
        'Set the width and height you need — for a profile picture, a form field or a website slot — and download the resized image. Keeping the aspect ratio avoids stretched faces; unlock it only when a portal demands exact dimensions regardless of proportion.'),
      s('Enlarging has limits',
        'Shrinking keeps quality well. Enlarging beyond the original size cannot invent detail, so a small image made large will look soft; start from the largest original you have. Resizing re-encodes the file, which also strips EXIF/GPS metadata. Everything happens locally, with no upload.'),
    ],
    ur: [
      s('تصویر کو درست پکسل سائز میں کریں',
        'مطلوبہ چوڑائی اور اونچائی لکھیں اور بدلی ہوئی تصویر ڈاؤن لوڈ کریں۔ تناسب برقرار رکھنے سے چہرہ بگڑتا نہیں۔',
        'چھوٹا کرنا کوالٹی برقرار رکھتا ہے، اصل سے بڑا کرنے سے تفصیل نہیں بنتی اور تصویر دھندلی لگے گی۔ سب کچھ براؤزر میں ہوتا ہے، اپلوڈ نہیں ہوتا۔'),
    ],
  },
  // DEC-143 batch 2 (F-19/F-40): next 10 priority tools.
  'pdf-to-image': {
    en: [
      s('Turn PDF pages into images',
        'Choose a PDF and download its pages as images you can insert into slides, share on WhatsApp, or attach where a portal accepts pictures but not PDF. Each page is rendered in your browser; the document is not uploaded, so certificates, bills and ID scans stay on your device.'),
      s('Resolution and readability',
        'A page image is a picture of the page: text in it is not selectable or searchable, and zooming in beyond the rendered resolution will look soft. For print or close reading, keep and share the original PDF instead. Very long documents produce many images and depend on device memory, so convert a few pages at a time if a large file stalls. If you only need the words, the OCR tool extracts text from a page image.'),
    ],
    ur: [
      s('PDF صفحات کو تصویر میں بدلیں',
        'PDF منتخب کریں اور اس کے صفحات تصویروں کی صورت میں ڈاؤن لوڈ کریں — سلائیڈ، واٹس ایپ یا ایسے پورٹل کے لیے جہاں صرف تصویر چلتی ہے۔ دستاویز اپلوڈ نہیں ہوتی، سب براؤزر میں ہوتا ہے۔',
        'تصویر میں متن منتخب یا تلاش نہیں ہو سکتا اور زیادہ بڑا کرنے سے دھندلا لگے گا؛ پڑھنے کے لیے اصل PDF رکھیں۔ لمبی دستاویز آلے کی میموری پر منحصر ہے۔'),
    ],
  },
  'image-to-pdf': {
    en: [
      s('Combine photos into one PDF',
        'Add one or more images — scanned pages, CNIC front and back, receipts, assignment photos — arrange them in order, and download a single PDF that portals and offices accept as one attachment. Images are processed locally and never uploaded.'),
      s('Order, size and quality checks',
        'Check page order and orientation before downloading; a sideways scan stays sideways in the PDF. Very large photos make a heavy PDF, so if the result must fit a size limit (for example under 2MB), compress the images first or run the finished PDF through the PDF Compressor. Keep your original photos: the PDF is a copy for submission, not a replacement archive.'),
    ],
    ur: [
      s('تصویروں کو ایک PDF میں جوڑیں',
        'ایک یا زیادہ تصاویر شامل کریں — اسکین شدہ صفحات، شناختی کارڈ کے دونوں رخ یا رسیدیں — ترتیب درست کریں اور ایک PDF ڈاؤن لوڈ کریں۔ تصاویر اپلوڈ نہیں ہوتیں۔',
        'ڈاؤن لوڈ سے پہلے ترتیب اور رخ دیکھ لیں۔ فائل بڑی ہو تو پہلے تصاویر کمپریس کریں۔ اصل تصاویر اپنے پاس رکھیں۔'),
    ],
  },
  'case-converter': {
    en: [
      s('Change text case and make clean slugs',
        'Paste a heading or paragraph and convert it between UPPERCASE, lowercase, Title Case, camelCase, snake_case and kebab-case, or turn a title into a clean URL slug. Writers fix headings typed in caps lock, students format assignment titles, and developers prepare variable names and page URLs. Conversion is instant and local; your text is not sent anywhere.'),
      s('What case conversion cannot decide',
        'Title Case here capitalises words mechanically; style guides differ on small words like "of" and "the", and proper names (McDonald, iPhone, Urdu names in Roman script) may need a manual fix afterwards. Slugs remove spaces and punctuation, so check that the result still reads clearly and does not collide with an existing page name.'),
    ],
    ur: [
      s('حروف کی ترتیب بدلیں اور سلیگ بنائیں',
        'عنوان یا متن لکھیں اور اسے بڑے حروف، چھوٹے حروف، ٹائٹل کیس یا URL سلیگ میں بدلیں۔ سب کچھ براؤزر میں فوراً ہوتا ہے، متن کہیں نہیں جاتا۔',
        'خاص نام (جیسے iPhone) خود درست کرنے پڑ سکتے ہیں، اور سلیگ بنانے کے بعد پڑھ کر ضرور دیکھ لیں کہ مطلب واضح ہے۔'),
    ],
  },
  'compress-image-to-100kb': {
    en: [
      s('Photo under 100KB for forms and portals',
        'When a portal allows 100KB instead of 50KB, this tool searches JPEG quality automatically until your photo fits under 100KB, keeping more detail than the stricter limit. It suits admission forms, job applications and profile uploads where a clearer face matters. Processing is local; the photo is not uploaded.'),
      s('Getting a clear result under the limit',
        'Start from a sharp, well-lit photo cropped close to the subject — background detail spends the KB budget that your face needs. If the portal also demands exact pixels, resize to those dimensions first, then compress. Re-encoding removes EXIF/GPS metadata, and the original should be kept unchanged. Always confirm the current advertisement requirement, because KB limits differ between portals and change between rounds.'),
    ],
    ur: [
      s('فارم کے لیے 100KB سے کم تصویر',
        'یہ ٹول خود کوالٹی تلاش کر کے تصویر 100KB سے کم کر دیتا ہے، 50KB والی حد سے زیادہ تفصیل برقرار رہتی ہے۔ تصویر اپلوڈ نہیں ہوتی۔',
        'صاف اور روشن تصویر سے شروع کریں۔ پورٹل پکسل بھی مانگے تو پہلے سائز درست کریں۔ موجودہ اشتہار کی شرط ضرور تصدیق کریں۔'),
    ],
  },
  'signature-resizer-for-online-forms': {
    en: [
      s('Signature image at exact pixels and KB',
        'Online job and admission forms often ask for a signature image at exact dimensions under a small KB limit. This tool resizes your signature scan to the width and height you enter (600×200 pixels and 50KB by default) and compresses it under your KB target, ready to upload. The image is processed in your browser and never uploaded — important for a signature.'),
      s('A clean scan works best',
        'Sign with a dark pen on plain white paper, photograph or scan it straight-on in good light, and crop tightly around the signature before resizing. Shadows, ruled lines and a grey background waste the KB budget and can make the signature look faint. Every portal sets its own size, so copy the exact pixels and KB from the current form instead of relying on the defaults.'),
    ],
    ur: [
      s('دستخط کی تصویر درست پکسل اور KB میں',
        'آن لائن فارم اکثر دستخط کی تصویر مخصوص سائز اور کم KB میں مانگتے ہیں۔ یہ ٹول آپ کی لکھی چوڑائی، اونچائی اور KB کے مطابق تصویر تیار کر دیتا ہے۔ تصویر اپلوڈ نہیں ہوتی۔',
        'سفید کاغذ پر گہرے قلم سے دستخط کریں اور سیدھی، روشن تصویر لیں۔ ہر پورٹل کا سائز الگ ہوتا ہے، فارم سے درست پکسل اور KB لکھیں۔'),
    ],
  },
  'pdf-to-word-converter': {
    en: [
      s('PDF text into an editable Word file — honestly partial',
        'This converter extracts the selectable text from your PDF, page by page, and saves it as a Word (.docx) file you can edit. It is a partial conversion by design: text and page breaks are kept, while fonts, tables, columns and images are simplified. That is enough to recover and rework the words of a document, but it will not recreate a complex layout. Everything runs locally; the PDF is not uploaded.'),
      s('Scanned PDFs need OCR first',
        'If a PDF is a scanned image with no selectable text, there is nothing to extract and the tool will say so. Run a page image through the OCR tool to get editable text instead. After converting, proofread names, numbers and tables against the original before using the Word file officially.'),
    ],
    ur: [
      s('PDF کا متن Word فائل میں — جزوی تبدیلی',
        'یہ ٹول PDF کا منتخب ہونے والا متن نکال کر Word (.docx) فائل بنا دیتا ہے جس میں ترمیم ہو سکتی ہے۔ یہ جزوی تبدیلی ہے: متن اور صفحات رہتے ہیں، فونٹ، جدول اور تصاویر سادہ ہو جاتے ہیں۔ فائل اپلوڈ نہیں ہوتی۔',
        'اسکین شدہ PDF میں متن نہیں ہوتا، اس کے لیے پہلے OCR استعمال کریں۔ تبدیلی کے بعد نام اور اعداد اصل سے ملا کر دیکھ لیں۔'),
    ],
  },
  'password-generator': {
    en: [
      s('Strong random passwords, generated on your device',
        'Choose a length between 8 and 64 characters and generate a random password using your browser cryptographic randomness, with every character class guaranteed to appear at least once. Nothing is uploaded or stored by this site; the password exists only on your screen until you copy it into your password manager.'),
      s('Length beats cleverness',
        'A longer password is far harder to guess than a short complicated one, so use 16 characters or more wherever a site allows it, and a different password for every account — reuse is how one leaked site unlocks others. Save it in a password manager rather than a screenshot or chat message, and turn on two-factor authentication for email and banking.'),
    ],
    ur: [
      s('مضبوط بے ترتیب پاس ورڈ، آپ کے آلے پر',
        '8 سے 64 حروف کی لمبائی منتخب کریں اور براؤزر کی محفوظ بے ترتیبی سے پاس ورڈ بنائیں۔ کچھ بھی اپلوڈ یا محفوظ نہیں ہوتا؛ پاس ورڈ صرف آپ کی اسکرین پر ہوتا ہے۔',
        'لمبا پاس ورڈ چھوٹے پیچیدہ پاس ورڈ سے زیادہ محفوظ ہے؛ جہاں ممکن ہو 16 یا زیادہ حروف رکھیں اور ہر اکاؤنٹ کا پاس ورڈ الگ رکھیں۔ اسے پاس ورڈ مینیجر میں محفوظ کریں۔'),
    ],
  },
  'mp4-to-mp3-converter': {
    en: [
      s('Extract MP3 audio from a video',
        'Choose an MP4 or WebM video with sound and download just its audio as an MP3, at a bitrate you pick between 64 and 320 kbps. Lectures, recorded classes and voice notes become small audio files you can replay on any phone. Decoding and encoding happen in your browser; the video is not uploaded.'),
      s('Bitrate, size and limits',
        'Higher bitrate means clearer sound and a larger file; 128–192 kbps is a good balance for speech, while music benefits from more. Only use audio you have the right to copy. Long videos are bounded by device memory and decoding time, and a video with no audio track, or a format your browser cannot decode, will fail with a clear message instead of a broken file.'),
    ],
    ur: [
      s('ویڈیو سے MP3 آڈیو نکالیں',
        'آواز والی MP4 یا WebM ویڈیو منتخب کریں اور صرف اس کی آواز MP3 میں ڈاؤن لوڈ کریں، بٹ ریٹ 64 سے 320 kbps تک منتخب کیا جا سکتا ہے۔ ویڈیو اپلوڈ نہیں ہوتی۔',
        'زیادہ بٹ ریٹ سے آواز صاف اور فائل بڑی ہوتی ہے؛ تقریر کے لیے 128–192 kbps مناسب ہے۔ صرف وہی آڈیو استعمال کریں جس کا آپ کو حق ہو۔ لمبی ویڈیو آلے کی میموری پر منحصر ہے۔'),
    ],
  },
  'video-compressor': {
    en: [
      s('Shrink a video for WhatsApp and email',
        'Pick a video, choose an output width (320–1280 pixels) and bitrate, and the tool re-encodes a smaller copy in your browser — nothing is uploaded. It is made for clips that are too large to send: class recordings, family videos and screen captures. Output is WebM, which plays in modern browsers and players.'),
      s('Real-time encoding and quality trade-offs',
        'Compression re-encodes in real time, so a one-minute clip takes about a minute, and clips are kept under 90 seconds for reliability. Lower width and bitrate make a much smaller file but softer picture and sound; 640 pixels wide at about 1 Mbps is a sensible starting point for phone viewing. Keep your original video — compression discards detail that cannot be recovered.'),
    ],
    ur: [
      s('واٹس ایپ اور ای میل کے لیے ویڈیو چھوٹی کریں',
        'ویڈیو منتخب کریں، چوڑائی اور بٹ ریٹ لکھیں، ٹول براؤزر میں چھوٹی کاپی بنا دیتا ہے۔ کچھ اپلوڈ نہیں ہوتا۔ نتیجہ WebM ہوتا ہے جو جدید پلیئرز میں چلتا ہے۔',
        'یہ عمل اصل وقت میں ہوتا ہے، ایک منٹ کی کلپ کو تقریباً ایک منٹ لگتا ہے اور کلپ 90 سیکنڈ سے کم رکھی جاتی ہے۔ اصل ویڈیو اپنے پاس رکھیں۔'),
    ],
  },
  'youtube-thumbnail-downloader': {
    en: [
      s('Get a YouTube thumbnail in every available size',
        'Paste a YouTube video link or its 11-character video ID and the tool lists the thumbnail image links YouTube itself publishes: maxresdefault (1280×720), sddefault (640×480), hqdefault (480×360) and mqdefault (320×180). Open a link, then save the image. Creators use it to study thumbnail design and to recover their own video artwork.'),
      s('Availability and fair use',
        'Older or low-resolution videos may not have a maxres thumbnail; if that link shows a placeholder, use hqdefault instead. A thumbnail is the creator artwork: studying it is fine, but re-uploading someone else thumbnail as your own can violate copyright and YouTube policy. For your own videos, the same links give you a clean copy of the artwork you published.'),
    ],
    ur: [
      s('یوٹیوب تھمب نیل ہر دستیاب سائز میں',
        'یوٹیوب ویڈیو کا لنک یا اس کی 11 حروف والی ID لکھیں، ٹول تھمب نیل کے تمام سائز کے لنک دے دیتا ہے: 1280×720 سے 320×180 تک۔ لنک کھول کر تصویر محفوظ کر لیں۔',
        'پرانی ویڈیوز میں بڑا سائز موجود نہیں ہوتا، تب hqdefault استعمال کریں۔ کسی اور کا تھمب نیل اپنا بنا کر لگانا کاپی رائٹ کے خلاف ہو سکتا ہے۔'),
    ],
  },
};

// Calculator methodology (F-48/F-85): formula + source + disclaimer for
// prerendered calculators that do not have full content above.
export const CALCULATOR_METHOD: Record<string, { en: string; ur: string }> = {
  'bmi-calculator': {
    en: 'Method: BMI = weight (kg) ÷ height (m)². Categories follow the WHO adult bands: under 18.5 underweight, 18.5–24.9 normal, 25–29.9 overweight, 30+ obese. BMI is a screening estimate, not a diagnosis; muscle mass, age and pregnancy change its meaning. Confirm health decisions with a doctor.',
    ur: 'طریقہ: BMI = وزن (کلوگرام) ÷ قد (میٹر)²۔ درجے WHO کے بالغ معیار کے مطابق ہیں۔ یہ اندازہ ہے، تشخیص نہیں؛ صحت کے فیصلے ڈاکٹر سے تصدیق کریں۔',
  },
  'emi-calculator': {
    en: 'Method: EMI = P × r(1+r)ⁿ ÷ ((1+r)ⁿ − 1), where P is the loan amount, r the monthly interest rate and n the number of monthly payments. Bank charges, insurance and variable rates are not included; the bank\'s repayment schedule is authoritative.',
    ur: 'طریقہ: EMI = P × r(1+r)ⁿ ÷ ((1+r)ⁿ − 1)، جہاں P قرض، r ماہانہ شرح اور n قسطوں کی تعداد ہے۔ بینک چارجز شامل نہیں؛ بینک کا شیڈول ہی حتمی ہے۔',
  },
  'loan-calculator': {
    en: 'Method: standard amortisation — each monthly payment covers that month\'s interest on the remaining balance first, then principal. Total interest = (monthly payment × months) − loan amount. Fees and variable rates are excluded; confirm with the lender.',
    ur: 'طریقہ: معیاری قسط بندی — ہر قسط پہلے اس مہینے کا سود، پھر اصل رقم ادا کرتی ہے۔ فیس اور بدلتی شرح شامل نہیں؛ قرض دینے والے سے تصدیق کریں۔',
  },
  'compound-interest-calculator': {
    en: 'Method: final amount = P(1 + r/n)^(n×t), where P is principal, r the annual rate, n compounding periods per year and t years. Inflation, tax and fees are not deducted, so real purchasing power will differ.',
    ur: 'طریقہ: حتمی رقم = P(1 + r/n)^(n×t)۔ مہنگائی، ٹیکس اور فیس نہیں گھٹائی گئی، اس لیے اصل قوت خرید مختلف ہوگی۔',
  },
  'discount-calculator': {
    en: 'Method: sale price = original price × (1 − discount% ÷ 100); you save the difference. Tax, delivery charges and stacked offers are not included unless you add them to the price first.',
    ur: 'طریقہ: رعایتی قیمت = اصل قیمت × (1 − رعایت٪ ÷ 100)۔ ٹیکس اور ڈیلیوری شامل نہیں۔',
  },
  'age-calculator': {
    en: 'Method: exact calendar difference between the birth date and the target date, expressed in years, months and days, accounting for month lengths and leap years. Official age for documents follows the date on your CNIC/birth certificate.',
    ur: 'طریقہ: تاریخ پیدائش اور مطلوبہ تاریخ کا درست کیلنڈر فرق، مہینوں کی لمبائی اور لیپ سال سمیت۔ سرکاری عمر شناختی کارڈ کی تاریخ سے ہوتی ہے۔',
  },
  'grade-calculator': {
    en: 'Method: percentage = obtained ÷ total × 100, mapped to the grade bands shown. Every board and university sets its own bands, so confirm against your institution\'s grading scheme before relying on the letter grade.',
    ur: 'طریقہ: فیصد = حاصل کردہ ÷ کل × 100۔ ہر بورڈ اور یونیورسٹی کے درجے اپنے ہوتے ہیں، اپنے ادارے سے تصدیق کریں۔',
  },
  'gpa-calculator': {
    en: 'Method: GPA = Σ(grade points × credit hours) ÷ Σ credit hours, on the common 4.0 scale. Institutions differ in grade-point tables and rounding; your transcript GPA is authoritative.',
    ur: 'طریقہ: GPA = Σ(گریڈ پوائنٹس × کریڈٹ آورز) ÷ کل کریڈٹ آورز، عام 4.0 پیمانے پر۔ اداروں کے جدول مختلف ہوتے ہیں؛ ٹرانسکرپٹ ہی حتمی ہے۔',
  },
  'cgpa-calculator': {
    en: 'Method: CGPA = Σ(semester GPA × semester credit hours) ÷ total credit hours. If your university weights semesters differently or converts CGPA to percentage with its own formula, use theirs for official purposes.',
    ur: 'طریقہ: CGPA = Σ(سمیسٹر GPA × کریڈٹ آورز) ÷ کل کریڈٹ آورز۔ سرکاری مقصد کے لیے اپنی یونیورسٹی کا فارمولا استعمال کریں۔',
  },
  'mdcat-aggregate-calculator': {
    en: 'Method: aggregate combines matric, intermediate and MDCAT marks with the weightage currently used for admissions (commonly 10% matric, 40% FSc, 50% MDCAT). Weightages and eligibility rules are set by PMC/universities and can change each year — confirm in the current admission notice.',
    ur: 'طریقہ: ایگریگیٹ میٹرک، انٹر اور MDCAT کو موجودہ وزن (عموماً 10٪، 40٪، 50٪) سے جوڑتا ہے۔ وزن ہر سال بدل سکتا ہے، موجودہ داخلہ نوٹس سے تصدیق کریں۔',
  },
  'nust-aggregate-calculator': {
    en: 'Method: aggregate combines matric, intermediate and NET marks with NUST\'s published weightage for the relevant programme. Merit formulas differ by programme and year; the official NUST admission notice is authoritative.',
    ur: 'طریقہ: ایگریگیٹ میٹرک، انٹر اور NET کو NUST کے شائع شدہ وزن سے جوڑتا ہے۔ فارمولا پروگرام اور سال کے مطابق بدلتا ہے؛ سرکاری نوٹس حتمی ہے۔',
  },
  'uet-aggregate-calculator': {
    en: 'Method: aggregate combines matric, intermediate and ECAT marks with UET\'s published weightage. Confirm the current year\'s formula in the official UET admission notice before making decisions.',
    ur: 'طریقہ: ایگریگیٹ میٹرک، انٹر اور ECAT کو UET کے شائع شدہ وزن سے جوڑتا ہے۔ موجودہ سال کا فارمولا سرکاری نوٹس سے تصدیق کریں۔',
  },
  'pta-mobile-tax-calculator': {
    en: 'Method: estimate based on the PTA/FBR duty slabs for the phone\'s value category and passport/CNIC registration type. Duties are revised in budgets and by SRO; the amount shown in the DIRBS portal at registration time is authoritative.',
    ur: 'طریقہ: فون کی قیمت کے درجے اور رجسٹریشن قسم کے مطابق PTA/FBR ڈیوٹی کا اندازہ۔ ڈیوٹی بجٹ میں بدلتی ہے؛ DIRBS پورٹل کی رقم حتمی ہے۔',
  },
  'gold-price-calculator': {
    en: 'Method: value = weight (tola) × price per tola you enter, adjusted for purity (for example 22K is 22/24 of 24K). Enter today\'s local rate; jewellers add making charges and may deduct on buy-back, so the shop quote will differ.',
    ur: 'طریقہ: قیمت = وزن (تولہ) × فی تولہ قیمت، خالص پن کے مطابق۔ آج کا مقامی ریٹ لکھیں؛ سنار بنوائی شامل کرتا ہے، اس لیے دکان کی قیمت مختلف ہوگی۔',
  },
  'income-tax-calculator': {
    en: 'Method: slab calculation on annual income under the salaried/non-salaried rates selected. Rates change with each Finance Act and credits/adjustments are excluded; FBR\'s calculation on your return is authoritative.',
    ur: 'طریقہ: سالانہ آمدنی پر سلیب کے مطابق حساب۔ شرحیں ہر بجٹ میں بدلتی ہیں؛ FBR کا حساب حتمی ہے۔',
  },
  'attendance-calculator': {
    en: 'Method: attendance % = classes attended ÷ classes held × 100. "Classes you can miss" assumes the target percentage you set and no change in total classes; your institution\'s attendance policy decides eligibility.',
    ur: 'طریقہ: حاضری ٪ = حاضر کلاسیں ÷ کل کلاسیں × 100۔ اہلیت کا فیصلہ آپ کے ادارے کی پالیسی سے ہوتا ہے۔',
  },
  'electricity-bill-calculator': {
    en: 'Method: slab-based estimate from units consumed, like the Pakistan bijli bill calculator. Fixed charges, fuel adjustment and taxes vary by month and company; your official bill is authoritative.',
    ur: 'طریقہ: یونٹس کے حساب سے سلیب اندازہ۔ فکسڈ چارجز اور ٹیکس ہر مہینے بدلتے ہیں؛ اصل بل حتمی ہے۔',
  },
  'date-difference-calculator': {
    en: 'Method: exact calendar days between the two dates, accounting for month lengths and leap years. Whether both end dates are counted depends on your purpose (for example leave or notice periods), so check the convention you need.',
    ur: 'طریقہ: دو تاریخوں کے درمیان درست کیلنڈر دن، لیپ سال سمیت۔ دونوں سرے گننے ہیں یا نہیں، مقصد کے مطابق دیکھ لیں۔',
  },
};

// Category guidance appended to prerendered tool pages without full
// content (F-44 PDF guidance, F-45 image/EXIF, F-46 dev labels).
export const CATEGORY_GUIDANCE: Record<string, { en: ToolContentSection; ur: ToolContentSection }> = {
  'pdf-utilities': {
    en: s('PDF guidance: limits, signatures and safety',
      'This tool runs in your browser, so there is no upload size limit — very large PDFs are bounded by your device memory instead. Editing a PDF (merging, splitting, compressing, rotating) creates a new file: digital signatures will not validate in the copy, and bookmarks, form fields, links or attachments may be dropped, so always keep the original. Password-protected PDFs can only be processed after you unlock them with a password you own. Before submitting a processed PDF to a portal, open it once and check page order, readability and file size against the portal\'s stated limit.'),
    ur: s('PDF رہنمائی: حد، دستخط اور احتیاط',
      'یہ ٹول براؤزر میں چلتا ہے، اپلوڈ کی کوئی حد نہیں؛ بہت بڑی فائل آلے کی میموری پر منحصر ہے۔ PDF میں تبدیلی سے نئی فائل بنتی ہے: ڈیجیٹل دستخط درست نہیں رہیں گے اور بک مارک یا فارم خانے ختم ہو سکتے ہیں، اس لیے اصل فائل رکھیں۔ جمع کرانے سے پہلے فائل کھول کر صفحات کی ترتیب اور سائز ضرور دیکھ لیں۔'),
  },
  'image-utilities': {
    en: s('Image guidance: formats, quality and EXIF privacy',
      'Processing happens on your device; photos are not uploaded. Re-encoding an image (compress, resize, convert) removes embedded EXIF metadata such as GPS location and camera details, which protects your privacy when sharing ID or family photos — keep the original if you need that metadata. JPG suits photos and small file sizes, PNG suits transparency and sharp graphics, and WebP is smaller still where supported. If a portal states both pixel dimensions and a KB limit, satisfy both: resize first, then compress to the KB target.'),
    ur: s('تصویر رہنمائی: فارمیٹ، کوالٹی اور EXIF پرائیویسی',
      'پراسیسنگ آپ کے آلے پر ہوتی ہے، تصویر اپلوڈ نہیں ہوتی۔ تصویر دوبارہ انکوڈ کرنے سے EXIF معلومات (مقام، کیمرہ) ختم ہو جاتی ہیں جو پرائیویسی کے لیے اچھا ہے؛ اصل فائل اپنے پاس رکھیں۔ پورٹل پکسل اور KB دونوں مانگے تو پہلے سائز درست کریں، پھر KB تک کمپریس کریں۔'),
  },
  'developer-utilities': {
    en: s('Developer tool notes: privacy and correctness',
      'Input is processed locally in your browser, so code, tokens and config you paste are not sent to a server — still, avoid pasting production secrets into any website, including this one, as a matter of habit. Outputs follow the relevant standard (JSON, JWT, regex, YAML) as implemented by your browser; edge cases such as duplicate JSON keys, regex flavour differences and YAML anchors/comments can behave differently in other tools, so verify critical output in your own stack.'),
    ur: s('ڈویلپر ٹول نوٹ: پرائیویسی اور درستگی',
      'متن براؤزر میں پراسیس ہوتا ہے، سرور پر نہیں جاتا — پھر بھی اصل خفیہ کوڈ کسی بھی ویب سائٹ میں نہ ڈالنے کی عادت رکھیں۔ اہم نتیجہ اپنے سسٹم میں بھی جانچ لیں، کیونکہ کنارے کے معاملات میں ٹولز کا رویہ مختلف ہو سکتا ہے۔'),
  },
  'finance-calculators': {
    en: s('Calculator methodology and disclaimer',
      'Results use the standard formula for this calculation with the values you enter; rounding is to the nearest rupee/percent shown. Rates, slabs and rules (tax, duties, tariffs) are revised by authorities and can change each year, and fees or charges outside the formula are not included. Treat the result as a planning estimate and confirm important figures with the official source — bank, FBR, DISCO or your institution — before acting.'),
    ur: s('کیلکولیٹر طریقہ اور وضاحت',
      'نتیجہ اس حساب کے معیاری فارمولے سے آپ کی اقدار پر مبنی ہے۔ شرحیں اور سلیب ہر سال بدل سکتے ہیں اور فارمولے سے باہر کے چارجز شامل نہیں۔ اسے منصوبہ بندی کا اندازہ سمجھیں اور اہم اعداد سرکاری ذریعے سے تصدیق کریں۔'),
  },
  'everyday-calculators': {
    en: s('Calculator methodology and disclaimer',
      'Results use the standard formula for this calculation with the values you enter. Health-related figures (such as BMI) are screening estimates, not medical advice, and institutional rules (grading, attendance, merit) vary by organisation. Confirm important decisions with the authoritative source.'),
    ur: s('کیلکولیٹر طریقہ اور وضاحت',
      'نتیجہ معیاری فارمولے سے آپ کی اقدار پر مبنی ہے۔ صحت کے اعداد اندازے ہیں، طبی مشورہ نہیں، اور اداروں کے اصول مختلف ہوتے ہیں۔ اہم فیصلے مستند ذریعے سے تصدیق کریں۔'),
  },
};
