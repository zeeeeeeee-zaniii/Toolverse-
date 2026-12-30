// DEC-142/143/144/145 (report F-19/F-40/F-44/F-45/F-48/F-85): hand-written unique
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
  // Spanish/Hindi/Bengali/Arabic/French/Portuguese/Indonesian/Russian/
  // German/Japanese/Vietnamese/Turkish/Korean/Chinese/Thai/Persian/
  // Tagalog/Swahili/Punjabi/Pashto/Sindhi/Malay/Italian/Dutch/Polish/Ukrainian/Tamil/Telugu inner content lives in
  // src/data/toolContentEs.ts / toolContentHi.ts / toolContentBn.ts /
  // toolContentAr.ts / toolContentFr.ts / toolContentPt.ts /
  // toolContentId.ts / toolContentRu.ts / toolContentDe.ts /
  // toolContentJa.ts / toolContentVi.ts / toolContentTr.ts /
  // toolContentKo.ts / toolContentZh.ts / toolContentTh.ts / toolContentFa.ts /
  // toolContentTl.ts / toolContentSw.ts / toolContentPa.ts /
  // toolContentPs.ts / toolContentSd.ts / toolContentMs.ts / toolContentIt.ts / toolContentNl.ts / toolContentPl.ts / toolContentUk.ts / toolContentTa.ts / toolContentTe.ts (imported
  // only by scripts/prerender.ts so it stays out of the runtime bundle) and is
  // merged at prerender time; these fields document the shape.
  es?: ToolContentSection[];
  hi?: ToolContentSection[];
  bn?: ToolContentSection[];
  ar?: ToolContentSection[];
  fr?: ToolContentSection[];
  pt?: ToolContentSection[];
  id?: ToolContentSection[];
  ru?: ToolContentSection[];
  de?: ToolContentSection[];
  ja?: ToolContentSection[];
  vi?: ToolContentSection[];
  tr?: ToolContentSection[];
  ko?: ToolContentSection[];
  zh?: ToolContentSection[];
  th?: ToolContentSection[];
  fa?: ToolContentSection[];
  tl?: ToolContentSection[];
  sw?: ToolContentSection[];
  pa?: ToolContentSection[];
  ps?: ToolContentSection[];
  sd?: ToolContentSection[];
  ms?: ToolContentSection[];
  it?: ToolContentSection[];
  nl?: ToolContentSection[];
  pl?: ToolContentSection[];
  uk?: ToolContentSection[];
  ta?: ToolContentSection[];
  te?: ToolContentSection[];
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
  'batch-image-processor': {
    en: [
      s('Compress, resize and convert many images in one go',
        'Select up to 50 images at once, choose one output format (JPEG, WebP or PNG), one quality level and an optional maximum width or height, and every image is processed with the same settings. Download the results one by one, or take all of them together as a single ZIP. Typical uses: shrinking a whole folder of product photos for a shop or website, preparing a set of images for a form or email, or converting a batch of screenshots to one format.',
        'Everything runs in your browser, one image at a time so phones do not stall. Nothing is uploaded — 0 bytes leave your device — which matters for ID scans, family photos and client work.'),
      s('Settings, limits and honest trade-offs',
        'JPEG and WebP shrink photographs the most; quality around 75–85% usually looks clean on screen at a fraction of the original size. PNG keeps transparency, but a re-encoded PNG can be larger than the original file, so choose PNG for logos and graphics, not for shrinking photos. Resize only ever shrinks: an image already smaller than your maximum keeps its size, and aspect ratio is always preserved, so nothing gets stretched.',
        'The batch limits are 50 images, 30 MB per image and 200 MB in total — these are browser-memory limits, not a paywall, and the tool is free with no login. Very large photos on a low-memory phone can still fail one by one; the rest of the batch continues, and you can retry the failed image alone in the single-image compressor. Re-encoding removes EXIF metadata such as camera model and GPS location, which is good for privacy; keep your originals if you need that data. Animated GIFs become a single still frame, and transparent images saved as JPEG are flattened onto white.'),
      s('Example',
        'A seller has 30 product photos at 4 MB each and the shop needs images under 1600 pixels wide: select all 30, set JPEG at 80% quality and max width 1600, process once, and download the ZIP — typically a few hundred KB per photo instead of several MB.'),
    ],
    ur: [
      s('کئی تصویریں ایک ساتھ کمپریس، ری سائز اور کنورٹ کریں',
        'ایک ساتھ 50 تصویروں تک منتخب کریں، ایک آؤٹ پٹ فارمیٹ (JPEG، WebP یا PNG)، ایک کوالٹی اور اختیاری زیادہ سے زیادہ چوڑائی یا اونچائی چنیں — تمام تصویریں ایک ہی سیٹنگ سے پراسیس ہوں گی۔ نتائج ایک ایک کر کے ڈاؤن لوڈ کریں یا سب کو ایک ZIP میں لے لیں۔ دکان یا ویب سائٹ کے لیے پروڈکٹ فوٹوز، فارم یا ای میل کے لیے تصویروں کا سیٹ، یا اسکرین شاٹس کو ایک فارمیٹ میں بدلنے کے لیے مفید ہے۔',
        'سب کچھ براؤزر میں ہوتا ہے، ایک وقت میں ایک تصویر تاکہ موبائل اٹکے نہیں۔ کچھ بھی اپ لوڈ نہیں ہوتا — 0 بائٹس — شناختی دستاویزات اور خاندانی تصویروں کے لیے یہی سب سے اہم بات ہے۔'),
      s('سیٹنگ، حد اور ایماندارانہ بات',
        'JPEG اور WebP سے فوٹو سب سے زیادہ چھوٹی ہوتی ہے؛ 75 سے 85 فیصد کوالٹی عام طور پر اسکرین پر صاف نظر آتی ہے۔ PNG شفافیت رکھتا ہے مگر دوبارہ بنائی گئی PNG اصل سے بڑی بھی ہو سکتی ہے، اس لیے PNG لوگو اور گرافکس کے لیے چنیں، فوٹو چھوٹی کرنے کے لیے نہیں۔ ری سائز صرف چھوٹا کرتا ہے، تناسب ہمیشہ برقرار رہتا ہے۔',
        'حد یہ ہے: 50 تصویریں، ہر تصویر 30 MB تک، کل 200 MB — یہ براؤزر میموری کی حد ہے، کوئی پے وال نہیں، ٹول مفت اور بغیر لاگ ان ہے۔ دوبارہ انکوڈ کرنے سے EXIF معلومات (کیمرہ، مقام) ختم ہو جاتی ہیں جو پرائیویسی کے لیے اچھا ہے؛ اصل فائلیں اپنے پاس رکھیں۔ متحرک GIF ایک ساکن فریم بن جائے گی اور شفاف تصویر JPEG میں سفید پس منظر پر آئے گی۔'),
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
      s('Limits and example',
        'One image at a time, up to 30 MB, and the download is a transparent PNG at the original dimensions. The tolerance setting (10 strict to 120 loose, starting at 42) controls how much of a similar colour counts as background: raise it if a halo remains, lower it if parts of the subject disappear. Example: a shoe photographed against a white wall — remove the background, then place the PNG on your shop banner colour.'),
    ],
    ur: [
      s('سادہ پس منظر ختم کریں',
        'یہ ٹول یکساں پس منظر (دیوار، چادر، سادہ رنگ) کو شفاف کر کے PNG دیتا ہے جسے نئے پس منظر یا پروڈکٹ لسٹنگ پر لگایا جا سکتا ہے۔ تصویر اپلوڈ نہیں ہوتی۔',
        'بھیڑ والا منظر، ملتے جلتے رنگ کے سامنے بال اور شفاف چیزیں مشکل ہوتی ہیں۔ شناختی تصویر کے لیے اکثر سادہ پس منظر ہی چاہیے ہوتا ہے، شفاف نہیں۔'),
      s('حد اور مثال',
        'ایک وقت میں ایک تصویر، 30 MB تک، اور ڈاؤن لوڈ اصل سائز کی شفاف PNG ہوتی ہے۔ ٹولرنس سیٹنگ (10 سخت سے 120 نرم، آغاز 42) طے کرتی ہے کہ ملتا جلتا رنگ کتنا پس منظر سمجھا جائے۔ مثال: سفید دیوار کے سامنے جوتے کی تصویر کا پس منظر ختم کر کے PNG اپنی دکان کے بینر پر لگائیں۔'),
    ],
  },
  'pdf-compressor': {
    en: [
      s('Make a PDF smaller so it can be sent',
        'Portals and email often cap attachments at 1–2MB while scanned PDFs arrive much larger. This compressor re-saves your PDF with object streams — a lossless tidy-up of the file structure — and shows the real before/after sizes. It does not re-encode images or reduce quality, so a PDF that is already compact may barely shrink; the result says so honestly instead of pretending.',
        'The document stays in your browser; nothing is uploaded.'),
      s('How much smaller, and what is lost',
        'Documents produced by office software often shrink noticeably; scanned, image-heavy PDFs shrink little this way because their size is the page images, which this tool does not touch. Nothing is lost — text, images and print quality stay exactly as they were. Digital signatures will not validate in the re-saved copy — keep the original.',
        'If a portal demands an exact limit such as 100KB or 200KB, use the exact-size variants below; they keep searching quality until the file fits.'),
      s('Limits and example',
        'One PDF at a time, up to 30 MB, with no page limit inside that size. Example: a 1.8MB office report that a portal caps at 1MB — run it here first; if the re-save does not get it under the cap, use the exact-size tool, which renders pages as images at lower quality until the file fits.'),
    ],
    ur: [
      s('PDF چھوٹی کریں تاکہ بھیجی جا سکے',
        'پورٹل اور ای میل اکثر 1–2MB کی حد رکھتے ہیں۔ یہ ٹول PDF کو بہتر ساخت کے ساتھ دوبارہ محفوظ کر کے سائز کم کرتا ہے، تصاویر کی کوالٹی نہیں گھٹاتا، اس لیے اسکین والی PDF میں فرق کم پڑ سکتا ہے اور نتیجہ اصل پہلے/بعد کا سائز صاف بتاتا ہے۔ دستاویز براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'دفتری سافٹ ویئر کی بنی PDF اکثر خاصی چھوٹی ہو جاتی ہے، اسکین والی میں فرق کم پڑتا ہے کیونکہ اس کا سائز صفحات کی تصاویر ہیں جنہیں یہ ٹول نہیں چھیڑتا۔ کوالٹی بالکل برقرار رہتی ہے۔ اصل فائل رکھیں، دوبارہ محفوظ شدہ کاپی میں ڈیجیٹل دستخط درست نہیں رہیں گے۔'),
      s('حد اور مثال',
        'ایک وقت میں ایک PDF، 30 MB تک، اس سائز کے اندر صفحات کی کوئی حد نہیں۔ مثال: 1.8MB کی رپورٹ اور پورٹل کی حد 1MB ہو تو پہلے یہاں آزمائیں؛ پھر بھی بڑی رہے تو مطلوبہ سائز والا ٹول استعمال کریں جو صفحات کی کوالٹی گھٹا کر فائل حد کے اندر لاتا ہے۔'),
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
      s('Format and example',
        'The download is an SVG file, so it stays sharp at any print size from a visiting card to a shop board. Example: paste your WhatsApp chat link (https://wa.me/923001234567) and print the code at the counter — customers scan and the chat opens with your number ready, no typing.'),
    ],
    ur: [
      s('لنک یا متن کا QR کوڈ بنائیں',
        'URL، متن، فون نمبر یا وائی فائی تفصیل لکھیں اور QR کوڈ ڈاؤن لوڈ کریں — دکان کے کاؤنٹر، پوسٹر یا شیئر کرنے کے لیے۔ کوڈ براؤزر میں بنتا ہے، آپ کا متن سرور پر نہیں جاتا۔',
        'چھوٹا لنک آسان کوڈ بناتا ہے جو دور سے اسکین ہوتا ہے۔ گہرا کوڈ ہلکے پس منظر پر رکھیں، اردگرد کی سفید جگہ نہ کاٹیں، اور چھپائی سے پہلے فون سے آزما لیں۔ پاس ورڈ جیسی خفیہ معلومات عوامی کوڈ میں نہ ڈالیں۔'),
      s('فارمیٹ اور مثال',
        'ڈاؤن لوڈ SVG فائل ہوتی ہے، اس لیے وزٹنگ کارڈ سے دکان کے بورڈ تک ہر سائز میں صاف چھپتی ہے۔ مثال: اپنا واٹس ایپ لنک (https://wa.me/923001234567) لکھ کر کوڈ کاؤنٹر پر لگائیں — گاہک اسکین کرے گا اور آپ کے نمبر کی چیٹ خود کھل جائے گی۔'),
    ],
  },
  'zakat-calculator-pakistan': {
    en: [
      s('Zakat at 2.5% above the nisab',
        'Enter your zakatable wealth — cash, bank balance, gold, silver, trade goods and money owed to you — minus debts due, and the calculator applies the standard 2.5% rate. Zakat is due when net wealth reaches the nisab threshold (the value of 87.48g of gold or 612.36g of silver, by the commonly used measures) and a lunar year has passed over it.'),
      s('Methodology and caution',
        'Formula: zakat = 2.5% × (cash + gold value + silver value + trade goods + receivables − debts due), payable only if the net amount is at or above nisab. Gold and silver prices change daily, so value them at today\'s rate. The calculator\'s default rates (gold Rs 386,136/tola, silver Rs 4,752/tola, All Pakistan Sarafa Gems & Jewellers Association, 26–27 Dec 2026; last verified 2026-12-27) are an editable example only. Scholars differ on details such as jewellery in regular use, pension funds and business stock valuation.',
        'Worked example with the default rates: cash Rs 500,000 plus 3 tola gold (3 × Rs 386,136 = Rs 1,158,408) gives zakatable wealth of Rs 1,658,408. The silver nisab is 52.5 × Rs 4,752 = Rs 249,480 and the gold nisab is 7.5 × Rs 386,136 = Rs 2,896,020; this calculator uses the lower of the two, so wealth is above nisab and zakat due is 2.5% × Rs 1,658,408 = Rs 41,460. Change the rates to today\'s before relying on your own figure. This is an estimate to help you calculate, not a fatwa. For your exact situation, confirm with a qualified scholar or your bank\'s zakat guidance.'),
    ],
    ur: [
      s('نصاب سے اوپر 2.5 فیصد زکوٰۃ',
        'نقدی، بینک بیلنس، سونا، چاندی، تجارتی مال اور وصول طلب رقم جمع کریں، واجب الادا قرض گھٹائیں، کیلکولیٹر 2.5 فیصد شرح لگا دیتا ہے۔ زکوٰۃ تب واجب ہے جب مال نصاب (عام پیمانے کے مطابق 87.48 گرام سونا یا 612.36 گرام چاندی کی قیمت) تک پہنچے اور اس پر قمری سال گزر جائے۔',
        'فارمولا: زکوٰۃ = 2.5٪ × (نقدی + سونا + چاندی + تجارتی مال + وصول طلب − قرض)۔ سونے چاندی کی قیمت روز بدلتی ہے، آج کی قیمت لگائیں۔ کیلکولیٹر کی طے شدہ قیمتیں (سونا 386,136 روپے فی تولہ، چاندی 4,752 روپے فی تولہ، آل پاکستان صرافہ ایسوسی ایشن، 26–27 دسمبر 2026؛ آخری تصدیق 2026-12-27) صرف قابلِ تبدیلی مثال ہیں۔ مثال: نقدی 500,000 روپے اور 3 تولہ سونا (3 × 386,136 = 1,158,408) ملا کر مال 1,658,408 روپے؛ چاندی کا نصاب 52.5 × 4,752 = 249,480 روپے، اس لیے زکوٰۃ 2.5٪ × 1,658,408 = 41,460 روپے۔ یہ اندازہ ہے، فتویٰ نہیں؛ اپنی صورتحال کے لیے مستند عالم سے تصدیق کریں۔'),
    ],
  },
  'bijli-bill-calculator-pakistan': {
    en: [
      s('Estimate a Pakistan electricity bill from units',
        'Enter the units consumed and the calculator estimates the bill using the residential slab structure: the per-unit price rises in steps as consumption crosses thresholds (for example the first 100 units, then 101–200, 201–300 and above), so a bill grows faster than the unit count. Protected consumers — those staying at or below 200 units in recent months — are charged at lower protected rates, which is why crossing 200 units can make the next bill jump sharply.'),
      s('What the estimate includes, and what it cannot',
        'A real bill also carries fixed charges, fuel price adjustment (FPA), quarterly tariff adjustment (QTA), electricity duty, GST and other taxes/levies that change by month, DISCO and consumer category. Tariffs are revised by NEPRA and the government, so any calculator can only estimate. Slab rates used here: S.R.O. 279(I)/2026 domestic tariff (12 Feb 2026), last verified 2026-12-27 — protected Rs 10.54/unit (first 100) and Rs 13.01 (101–200); unprotected every unit at the slab rate reached (Rs 22.44 up to 100 units, rising to Rs 47.20 above 700).',
        'Worked example (energy charges only, before fixed charges and taxes): a protected consumer using exactly 200 units pays 100 × Rs 10.54 + 100 × Rs 13.01 = Rs 2,355. At 201 units the consumer is unprotected and every unit is charged at the 201–300 slab rate: 201 × Rs 33.10 = Rs 6,653. That one extra unit more than doubles the energy charge, which is the jump people see on the bill. Use the result to understand your slab and plan usage; the amount payable is always the one printed on your official bill from your DISCO (LESCO, K-Electric, IESCO and others).'),
    ],
    ur: [
      s('یونٹس سے بجلی بل کا اندازہ',
        'استعمال شدہ یونٹس لکھیں، کیلکولیٹر گھریلو سلیب کے حساب سے اندازہ لگاتا ہے: یونٹس بڑھنے کے ساتھ فی یونٹ قیمت مرحلہ وار بڑھتی ہے، اس لیے بل یونٹس سے زیادہ تیزی سے بڑھتا ہے۔ محفوظ (protected) صارفین، جو حالیہ مہینوں میں 200 یونٹس یا اس سے کم رہے ہوں، کم شرح دیتے ہیں — اسی لیے 200 سے اوپر جانے پر بل اچانک بڑھ جاتا ہے۔',
        'اصل بل میں فکسڈ چارجز، فیول پرائس ایڈجسٹمنٹ، سہ ماہی ایڈجسٹمنٹ، ڈیوٹی اور ٹیکس بھی ہوتے ہیں جو ہر مہینے بدلتے ہیں۔ سلیب شرحیں S.R.O. 279(I)/2026 (12 فروری 2026) کے مطابق ہیں، آخری تصدیق 2026-12-27۔ مثال (صرف یونٹ چارج، ٹیکس اور فکسڈ چارج کے بغیر): محفوظ صارف کے 200 یونٹ = 100 × 10.54 + 100 × 13.01 = 2,355 روپے؛ 201 یونٹ پر غیر محفوظ شرح سے 201 × 33.10 = 6,653 روپے — ایک یونٹ سے چارج دوگنا سے زیادہ۔ یہ اندازہ ہے؛ قابل ادائیگی رقم ہمیشہ آپ کی کمپنی کے اصل بل پر لکھی ہوتی ہے۔'),
    ],
  },
  'pakistan-salary-tax-calculator': {
    en: [
      s('Salary income tax in Pakistan, slab by slab',
        'Enter monthly salary and the calculator annualises it, applies the salaried-individual slab rates (tax rises in steps as annual income crosses each threshold), then divides back to a monthly withholding estimate. Allowances that are part of taxable salary, and any tax already deducted, affect the final figure.'),
      s('Methodology and caution',
        'Formula: annual taxable salary = monthly salary × 12; tax = slab calculation on that annual amount; monthly deduction ≈ annual tax ÷ 12. Rates used here are the FY 2026-27 salaried slabs from the Finance Act 2026 (effective 1 Jul 2026; last verified 2026-12-27): 0% up to Rs 600,000 a year; 1% from Rs 600,001 to 1,200,000; Rs 6,000 + 11% above Rs 1,200,000 up to 2,200,000; Rs 116,000 + 20% above Rs 2,200,000 up to 3,200,000; Rs 316,000 + 25% above Rs 3,200,000 up to 4,100,000; Rs 541,000 + 29% above Rs 4,100,000 up to 5,600,000; Rs 976,000 + 32% above Rs 5,600,000 up to 7,000,000; and Rs 1,424,000 + 35% above Rs 7,000,000. Rates and thresholds are set in the Finance Act and can change each budget year; non-salary income, tax credits (for example on donations or investment) and adjustable withholding are not included.',
        'Worked example: a salary of Rs 150,000 a month is Rs 1,800,000 a year. Tax is Rs 6,000 + 11% of the Rs 600,000 above Rs 1,200,000 = Rs 72,000 a year, about Rs 6,000 a month. This is an estimate for planning. Your employer\'s payroll and the FBR return calculation are the authoritative figures.'),
    ],
    ur: [
      s('پاکستان میں تنخواہ پر انکم ٹیکس',
        'ماہانہ تنخواہ لکھیں، کیلکولیٹر اسے سالانہ بنا کر تنخواہ دار افراد کے سلیب لگاتا ہے اور ماہانہ کٹوتی کا اندازہ دیتا ہے۔ ٹیکس آمدنی کے مرحلوں کے ساتھ بڑھتا ہے۔',
        'فارمولا: سالانہ تنخواہ = ماہانہ × 12، پھر سلیب کے مطابق ٹیکس، ماہانہ کٹوتی ≈ سالانہ ٹیکس ÷ 12۔ یہاں مالی سال 2026-27 کی شرحیں (فنانس ایکٹ 2026، یکم جولائی 2026 سے؛ آخری تصدیق 2026-12-27) استعمال ہوئی ہیں۔ شرحیں ہر بجٹ میں بدل سکتی ہیں۔ مثال: ماہانہ 150,000 روپے تنخواہ سالانہ 1,800,000 روپے؛ ٹیکس 6,000 + 11٪ × 600,000 = سالانہ 72,000 روپے، یعنی ماہانہ تقریباً 6,000 روپے۔ یہ منصوبہ بندی کا اندازہ ہے؛ اصل رقم آپ کے ادارے کی پے رول اور FBR حساب سے ہوگی۔'),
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
      s('Limits and example',
        'One photo at a time, up to 30 MB. JPG quality is adjustable from 50 to 100 and starts at 92, which keeps the picture clean at a reasonable file size. Example: a portal rejects your iPhone photo because it is HEIC — convert it here at the default quality and upload the JPG instead.'),
    ],
    ur: [
      s('آئی فون کی HEIC تصویر ہر جگہ کھولیں',
        'آئی فون تصاویر HEIC میں محفوظ کرتا ہے جو بہت سے کمپیوٹر اور پورٹل نہیں کھول سکتے۔ یہ ٹول براؤزر میں اسے عام JPG میں بدل دیتا ہے جو ہر جگہ اپلوڈ اور شیئر ہو سکتی ہے۔',
        'JPG اعلیٰ کوالٹی کی کاپی ہے، اصل فائل اپنے پاس رکھیں۔ تصویر اپلوڈ نہیں ہوتی۔'),
      s('حد اور مثال',
        'ایک وقت میں ایک تصویر، 30 MB تک۔ JPG کوالٹی 50 سے 100 تک منتخب کی جا سکتی ہے اور آغاز 92 سے ہوتا ہے۔ مثال: پورٹل آئی فون کی HEIC تصویر قبول نہ کرے تو یہاں بدل کر JPG اپلوڈ کریں۔'),
    ],
  },
  'ocr-image-to-text': {
    en: [
      s('Extract text from an image or screenshot',
        'Choose a photo of a page, a screenshot or a scanned document and OCR (optical character recognition) reads the text so you can copy, search and edit it instead of retyping. Urdu and English are supported.',
        'Recognition runs in your browser; the image is not uploaded.'),
      s('Getting accurate results',
        'OCR accuracy depends on the source: sharp focus, straight pages, good light and clear contrast matter more than anything else. Handwriting, decorative fonts, low-resolution screenshots and text over busy backgrounds will produce errors, so always proofread numbers, names and CNIC-style digits before using the result. For a long document, process one clear page at a time rather than a single blurry photo of several pages.'),
      s('Limits and example',
        'One image at a time, up to 30 MB, and the result downloads as a plain text file. Language codes: eng for English, urd for Urdu, eng+urd for a mixed page. The first run downloads the OCR engine and language data once; after that recognition is local and your image is never uploaded. Example: photograph one page of printed notes, run eng+urd, then copy the text into your assignment draft and proofread it.'),
    ],
    ur: [
      s('تصویر سے متن نکالیں',
        'صفحے کی تصویر، اسکرین شاٹ یا اسکین شدہ دستاویز منتخب کریں، OCR متن پڑھ کر کاپی اور ترمیم کے قابل بنا دیتا ہے۔ اردو اور انگریزی دونوں چلتے ہیں۔ تصویر اپلوڈ نہیں ہوتی۔',
        'درستگی کا انحصار تصویر پر ہے: صاف فوکس، سیدھا صفحہ اور اچھی روشنی سب سے اہم ہے۔ نمبر اور نام استعمال سے پہلے ضرور جانچ لیں۔'),
      s('حد اور مثال',
        'ایک وقت میں ایک تصویر، 30 MB تک، نتیجہ سادہ ٹیکسٹ فائل میں ڈاؤن لوڈ ہوتا ہے۔ زبان کے کوڈ: انگریزی کے لیے eng، اردو کے لیے urd، ملے جلے صفحے کے لیے eng+urd۔ پہلی بار OCR انجن ایک بار ڈاؤن لوڈ ہوتا ہے، اس کے بعد سب براؤزر میں ہوتا ہے اور تصویر اپلوڈ نہیں ہوتی۔ مثال: نوٹس کے ایک صفحے کی تصویر پر eng+urd چلائیں اور متن کاپی کر کے جانچ لیں۔'),
    ],
  },
  'image-resizer': {
    en: [
      s('Resize an image to exact pixels',
        'Set the width and height you need — for a profile picture, a form field or a website slot — and download the resized image. Keeping the aspect ratio avoids stretched faces; unlock it only when a portal demands exact dimensions regardless of proportion.'),
      s('Enlarging has limits',
        'Shrinking keeps quality well. Enlarging beyond the original size cannot invent detail, so a small image made large will look soft; start from the largest original you have. Resizing re-encodes the file, which also strips EXIF/GPS metadata. Everything happens locally, with no upload.'),
      s('Format and example',
        'One image at a time and the download is always a PNG at exactly the width and height you set, so a transparent logo stays transparent. There is no server size limit because nothing is uploaded; very large photos depend on device memory. Example: a form asks for a 600×600 photo — set width 600 with aspect ratio kept, and check the height before downloading.'),
    ],
    ur: [
      s('تصویر کو درست پکسل سائز میں کریں',
        'مطلوبہ چوڑائی اور اونچائی لکھیں اور بدلی ہوئی تصویر ڈاؤن لوڈ کریں۔ تناسب برقرار رکھنے سے چہرہ بگڑتا نہیں۔',
        'چھوٹا کرنا کوالٹی برقرار رکھتا ہے، اصل سے بڑا کرنے سے تفصیل نہیں بنتی اور تصویر دھندلی لگے گی۔ سب کچھ براؤزر میں ہوتا ہے، اپلوڈ نہیں ہوتا۔'),
      s('فارمیٹ اور مثال',
        'ایک وقت میں ایک تصویر اور ڈاؤن لوڈ ہمیشہ PNG ہوتی ہے، بالکل اسی چوڑائی اور اونچائی میں جو آپ نے لکھی، اس لیے شفاف لوگو شفاف رہتا ہے۔ سرور کی کوئی حد نہیں کیونکہ اپلوڈ نہیں ہوتا؛ بہت بڑی تصویر آلے کی میموری پر منحصر ہے۔ مثال: فارم 600×600 تصویر مانگے تو چوڑائی 600 رکھیں اور ڈاؤن لوڈ سے پہلے اونچائی دیکھ لیں۔'),
    ],
  },
  // DEC-143 batch 2 (F-19/F-40): next 10 priority tools.
  'pdf-to-image': {
    en: [
      s('Turn PDF pages into images',
        'Choose a PDF and download its pages as images you can insert into slides, share on WhatsApp, or attach where a portal accepts pictures but not PDF. Each page is rendered in your browser; the document is not uploaded, so certificates, bills and ID scans stay on your device.'),
      s('Resolution and readability',
        'A page image is a picture of the page: text in it is not selectable or searchable, and zooming in beyond the rendered resolution will look soft. For print or close reading, keep and share the original PDF instead. Very long documents produce many images and depend on device memory, so convert a few pages at a time if a large file stalls. If you only need the words, the OCR tool extracts text from a page image.'),
      s('Limits and example',
        'Every page is rendered at double size (scale 2) as a PNG: a one-page PDF downloads as a single PNG, a longer document as one ZIP with page-1.png, page-2.png and so on. There is no fixed page cap, but each page is held in device memory, so very long documents are better split first. Example: a 3-page certificate PDF becomes a ZIP of three PNGs you can attach where only images are accepted.'),
    ],
    ur: [
      s('PDF صفحات کو تصویر میں بدلیں',
        'PDF منتخب کریں اور اس کے صفحات تصویروں کی صورت میں ڈاؤن لوڈ کریں — سلائیڈ، واٹس ایپ یا ایسے پورٹل کے لیے جہاں صرف تصویر چلتی ہے۔ دستاویز اپلوڈ نہیں ہوتی، سب براؤزر میں ہوتا ہے۔',
        'تصویر میں متن منتخب یا تلاش نہیں ہو سکتا اور زیادہ بڑا کرنے سے دھندلا لگے گا؛ پڑھنے کے لیے اصل PDF رکھیں۔ لمبی دستاویز آلے کی میموری پر منحصر ہے۔'),
      s('حد اور مثال',
        'ہر صفحہ دوگنے سائز (scale 2) میں PNG بنتا ہے: ایک صفحے کی PDF ایک PNG، لمبی دستاویز ایک ZIP میں page-1.png، page-2.png وغیرہ۔ صفحات کی مقررہ حد نہیں مگر ہر صفحہ آلے کی میموری میں رہتا ہے، اس لیے بہت لمبی دستاویز پہلے تقسیم کر لیں۔ مثال: 3 صفحات کے سرٹیفکیٹ کی PDF تین PNG کی ZIP بن جائے گی۔'),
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
      s('Limits and example',
        'One PDF at a time, up to 30 MB, and every page with selectable text is carried into the .docx with its page break. Example: a 10-page typed report you need to update — convert it, edit the wording in Word, and re-check any table against the original PDF before sending.'),
    ],
    ur: [
      s('PDF کا متن Word فائل میں — جزوی تبدیلی',
        'یہ ٹول PDF کا منتخب ہونے والا متن نکال کر Word (.docx) فائل بنا دیتا ہے جس میں ترمیم ہو سکتی ہے۔ یہ جزوی تبدیلی ہے: متن اور صفحات رہتے ہیں، فونٹ، جدول اور تصاویر سادہ ہو جاتے ہیں۔ فائل اپلوڈ نہیں ہوتی۔',
        'اسکین شدہ PDF میں متن نہیں ہوتا، اس کے لیے پہلے OCR استعمال کریں۔ تبدیلی کے بعد نام اور اعداد اصل سے ملا کر دیکھ لیں۔'),
      s('حد اور مثال',
        'ایک وقت میں ایک PDF، 30 MB تک، اور منتخب ہونے والے متن والا ہر صفحہ اپنے صفحہ وقفے سمیت Word فائل میں آتا ہے۔ مثال: 10 صفحات کی ٹائپ شدہ رپورٹ بدل کر Word میں ترمیم کریں اور جدول اصل PDF سے ملا کر دیکھ لیں۔'),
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
  'compress-image-to-20kb': {
    en: [
      s('Photo under 20KB for strict form limits',
        'Some portals allow only 20KB for a photo — the strictest common limit. This tool searches JPEG quality and dimensions automatically until your image fits under 20KB, entirely in your browser, so an ID or passport photo is never uploaded. At this size every pixel matters: the result is meant to be recognised, not admired.'),
      s('How to keep the face clear at 20KB',
        'Start from a sharp photo cropped tightly around the face with a plain background; busy backgrounds spend the tiny KB budget on detail the portal does not need. If the portal also fixes exact pixels, resize to those dimensions first, then compress. Re-encoding removes EXIF/GPS metadata. If 20KB makes the face unreadable, retake the photo in daylight rather than shrinking a blurry one, and confirm the current advertisement really demands 20KB — many portals accept 50KB.'),
    ],
    ur: [
      s('سخت فارم حد کے لیے 20KB سے کم تصویر',
        'کچھ پورٹل تصویر کے لیے صرف 20KB کی اجازت دیتے ہیں۔ یہ ٹول خود کوالٹی اور ابعاد تلاش کر کے تصویر 20KB سے کم کر دیتا ہے، سب براؤزر میں ہوتا ہے اور تصویر اپلوڈ نہیں ہوتی۔'),
      s('چہرہ واضح کیسے رکھیں',
        'صاف تصویر چہرے کے قریب سے کاٹیں اور پس منظر سادہ رکھیں۔ پورٹل پکسل بھی مقرر کرے تو پہلے سائز درست کریں۔ موجودہ اشتہار کی شرط تصدیق کریں، بہت سے پورٹل 50KB قبول کرتے ہیں۔'),
    ],
  },
  'compress-image-to-200kb': {
    en: [
      s('Photo under 200KB with detail to spare',
        'When a portal allows 200KB, this tool fits your photo under that limit while keeping noticeably more detail than the 20KB, 50KB or 100KB versions — good for scanned documents, certificates and clearer profile photos. Quality is searched automatically in your browser; nothing is uploaded.'),
      s('Do not shrink more than the form asks',
        'If the form allows 200KB, use the full budget: over-compressing to 50KB only makes text and faces harder to read. Check whether the limit is per file or for all attachments together, and whether exact pixels are also required. Re-encoding removes EXIF/GPS metadata, so keep your original photo unchanged.'),
    ],
    ur: [
      s('200KB سے کم تصویر، زیادہ تفصیل کے ساتھ',
        'پورٹل 200KB کی اجازت دے تو یہ ٹول تصویر اس حد سے کم کر دیتا ہے اور چھوٹی حدوں سے زیادہ تفصیل برقرار رہتی ہے۔ اسکین شدہ دستاویزات اور سرٹیفکیٹ کے لیے مفید ہے۔ تصویر اپلوڈ نہیں ہوتی۔'),
      s('ضرورت سے زیادہ نہ گھٹائیں',
        'حد 200KB ہو تو پورا بجٹ استعمال کریں؛ 50KB تک گھٹانے سے متن اور چہرہ پڑھنا مشکل ہو جاتا ہے۔ یہ بھی دیکھ لیں کہ حد فی فائل ہے یا تمام فائلوں کی مجموعی۔ اصل تصویر اپنے پاس رکھیں۔'),
    ],
  },
  'image-resize-to-kb': {
    en: [
      s('Any KB target you type, not just presets',
        'Forms do not always ask for a round number. Type your exact target — 30KB, 75KB, 150KB — and this tool searches JPEG quality and dimensions until the image fits under it. The result shows the before and after size, output dimensions and quality used. Processing is local; the image never leaves your device.'),
      s('Choosing a sensible target',
        'Aim a little under the stated limit, because portals measure kilobytes slightly differently and a file at exactly the limit can still be rejected. Very small targets force smaller dimensions, so text in a scanned document may become unreadable — in that case crop to the needed part first. The output is always JPEG, so transparency in a PNG is flattened onto a background.'),
    ],
    ur: [
      s('اپنی مرضی کا KB ہدف لکھیں',
        'ہر فارم کا سائز گول عدد نہیں ہوتا۔ اپنا درست ہدف لکھیں، مثلاً 30KB یا 75KB، ٹول خود کوالٹی تلاش کر کے تصویر اس سے کم کر دیتا ہے۔ تصویر آلے سے باہر نہیں جاتی۔'),
      s('مناسب ہدف چنیں',
        'حد سے تھوڑا کم رکھیں کیونکہ پورٹل KB کی پیمائش میں معمولی فرق کرتے ہیں۔ بہت چھوٹے ہدف پر ابعاد بھی کم ہو جاتے ہیں اور اسکین شدہ متن پڑھنا مشکل ہو سکتا ہے۔ نتیجہ ہمیشہ JPEG ہوتا ہے۔'),
    ],
  },
  'pakistan-passport-photo-maker': {
    en: [
      s('Pakistan passport-size photo, 35×45 mm',
        'This maker crops your photo to the Pakistan passport size — 35×45 mm, 413×531 pixels — and gives you a ready-to-download image for passport, CNIC-related and form use. Everything happens in your browser, so your face photo is never uploaded to a server.'),
      s('Size is only half the requirement',
        'A correct size does not guarantee acceptance: authorities also check plain light background, face centred and fully visible, neutral expression, no shadows, and recent photo rules that change between offices and advertisements. This tool crops to size; it does not remove or replace your background. Always compare the result with the current official instructions before submitting, and use the Form Photo Hub presets when a portal wants different pixels or a KB limit.'),
    ],
    ur: [
      s('پاکستانی پاسپورٹ سائز تصویر، 35×45 ملی میٹر',
        'یہ ٹول آپ کی تصویر کو پاکستانی پاسپورٹ سائز 35×45 ملی میٹر (413×531 پکسل) میں کاٹ کر ڈاؤن لوڈ کے لیے تیار کر دیتا ہے۔ سب براؤزر میں ہوتا ہے، تصویر اپلوڈ نہیں ہوتی۔'),
      s('سائز آدھی شرط ہے',
        'درست سائز قبولیت کی ضمانت نہیں: سادہ روشن پس منظر، چہرہ درمیان میں اور واضح، اور حالیہ تصویر کی شرائط بھی دیکھی جاتی ہیں۔ یہ ٹول پس منظر نہیں بدلتا۔ جمع کرانے سے پہلے موجودہ سرکاری ہدایات سے ضرور ملا لیں۔'),
    ],
  },
  'font-generator': {
    en: [
      s('Stylish copy-paste text from Unicode characters',
        'Type a name or short line and get it back in several decorative styles you can copy into Instagram, WhatsApp, games and bios. These are not installed fonts — each style is built from special Unicode characters that merely look like a different font, which is why the text pastes anywhere without a font file. Everything is generated locally.'),
      s('Where stylish text can break',
        'Because the characters are unusual, some apps show boxes or missing glyphs, screen readers may read the text strangely or skip it, and search engines cannot match a styled name to the plain spelling. Urdu script itself is not restyled by these maps; mainly English letters change. Use styled text for decoration, and keep important names and information in plain text as well.'),
    ],
    ur: [
      s('یونیکوڈ حروف سے اسٹائلش متن',
        'نام یا مختصر جملہ لکھیں اور کئی خوبصورت انداز حاصل کریں جنہیں انسٹاگرام، واٹس ایپ اور گیمز میں کاپی کر کے لگایا جا سکتا ہے۔ یہ انسٹال شدہ فونٹ نہیں بلکہ خاص یونیکوڈ حروف ہیں، اسی لیے ہر جگہ چل جاتے ہیں۔'),
      s('احتیاط کہاں ہے',
        'کچھ ایپس میں یہ حروف خانوں کی شکل میں نظر آ سکتے ہیں، اسکرین ریڈر انہیں درست نہیں پڑھتا اور تلاش میں سادہ نام سے میل نہیں کھاتا۔ اردو رسم الخط نہیں بدلتا، زیادہ تر انگریزی حروف بدلتے ہیں۔ اہم معلومات سادہ متن میں بھی رکھیں۔'),
    ],
  },
  'grammar-checker': {
    en: [
      s('A rule-based first pass over English text',
        'Paste English text and this checker flags common mistakes — repeated words, extra spaces, a/an mix-ups, capitalisation and frequent verb errors — and shows a corrected version with each fix listed. It runs entirely in your browser, so essays, emails and application drafts stay private.'),
      s('What a rule-based checker cannot do',
        'This is a pattern checker, not a human editor and not an AI model: it catches mechanical errors it has rules for, but it cannot judge meaning, tone, word choice in context, or complex sentence structure, and it can miss real errors or flag correct text. Treat its corrections as suggestions, read the final version yourself, and for important writing ask a person to proofread.'),
    ],
    ur: [
      s('انگریزی متن کی اصول پر مبنی جانچ',
        'انگریزی متن لکھیں، یہ ٹول عام غلطیاں پکڑتا ہے — دہرائے الفاظ، اضافی خالی جگہ، a/an کی غلطی اور بڑے حروف — اور درست شدہ شکل ہر تبدیلی کے ساتھ دکھاتا ہے۔ سب براؤزر میں ہوتا ہے، متن نجی رہتا ہے۔'),
      s('اس کی حد کیا ہے',
        'یہ اصولوں پر چلنے والا چیکر ہے، انسانی ایڈیٹر یا AI ماڈل نہیں: معنی، انداز اور پیچیدہ جملے نہیں پرکھ سکتا، کچھ غلطیاں رہ سکتی ہیں۔ تبدیلیاں تجویز سمجھیں اور حتمی متن خود پڑھ کر دیکھ لیں۔'),
    ],
  },
  'paraphrasing-tool': {
    en: [
      s('Rewrite English sentences with synonyms',
        'Paste an English sentence and common words are swapped for synonyms, giving you the same meaning in different words — a starting point when a sentence feels repetitive or you want a simpler phrasing. The rewrite happens locally in your browser and reports how many words changed.'),
      s('Synonym rewriting needs your judgement',
        'This is dictionary-based rewriting, not understanding: a synonym can shift meaning, break a technical term, or make a sentence sound unnatural, and sentences with no listed words come back unchanged. Always read the result and fix the flow yourself. Paraphrasing someone else\'s work still needs credit to the original source; changing words does not make copied ideas your own.'),
    ],
    ur: [
      s('مترادف الفاظ سے جملہ دوبارہ لکھیں',
        'انگریزی جملہ لکھیں، عام الفاظ مترادف سے بدل جاتے ہیں اور وہی مطلب دوسرے الفاظ میں مل جاتا ہے۔ یہ کام براؤزر میں ہوتا ہے اور بدلے گئے الفاظ کی تعداد بھی بتائی جاتی ہے۔'),
      s('اپنی سمجھ ضروری ہے',
        'یہ لغت پر مبنی تبدیلی ہے، سمجھ بوجھ نہیں: مترادف معنی بدل سکتا ہے یا جملہ غیر فطری لگ سکتا ہے۔ نتیجہ ہمیشہ پڑھ کر درست کریں۔ کسی اور کے کام کو بدل کر لکھنے پر بھی اصل ماخذ کا حوالہ دینا ضروری ہے۔'),
    ],
  },
  'compress-pdf-to-exact-size': {
    en: [
      s('PDF under the exact KB or MB a form demands',
        'Type a target size and this tool first re-saves the PDF efficiently; only if that is not enough does it render pages as images at gradually lower scale and quality until the file fits. Use it when a portal says the attachment must be under, for example, 100KB, 500KB or 1MB. The document is processed in your browser and never uploaded.'),
      s('What exact-size compression costs',
        'If pages have to be rasterised, selectable text, links and form fields are lost and small print can blur, so keep your original PDF and check the compressed copy page by page before submitting. A target far below the document\'s natural size may be unreachable without unreadable pages; in that case split the PDF or ask whether a larger limit is allowed instead of forcing it.'),
    ],
    ur: [
      s('PDF فارم کی مقررہ KB یا MB حد سے کم',
        'ہدف سائز لکھیں، ٹول پہلے PDF کو مؤثر انداز میں دوبارہ محفوظ کرتا ہے؛ ضرورت پڑے تو صفحات کو بتدریج کم معیار کی تصویر بنا کر فائل حد سے کم کر دیتا ہے۔ دستاویز اپلوڈ نہیں ہوتی۔'),
      s('اس کی قیمت کیا ہے',
        'صفحات تصویر بن جائیں تو منتخب ہونے والا متن، لنک اور فارم خانے ختم ہو جاتے ہیں اور چھوٹا متن دھندلا ہو سکتا ہے۔ اصل PDF رکھیں اور جمع کرانے سے پہلے ہر صفحہ دیکھ لیں۔'),
    ],
  },
  'speech-to-text': {
    en: [
      s('Voice typing page you save and open yourself',
        'Honestly stated: this tool generates a small standalone web page that uses your browser\'s built-in speech recognition. Copy the page, save it as an HTML file, open it in Chrome, allow the microphone, and speak in Urdu or English to see your words as text. ToolKoraHub itself does not record or receive your voice.'),
      s('Browser and privacy limits',
        'Speech recognition depends on the browser: Chrome supports it, several other browsers do not, and recognition quality drops with background noise, distance from the mic and mixed languages. In Chrome, recognition may be processed by the browser vendor service rather than fully on your device, so do not dictate passwords or sensitive information. Punctuation and spelling still need your own correction afterwards.'),
    ],
    ur: [
      s('آواز سے لکھنے کا صفحہ، خود محفوظ کر کے کھولیں',
        'واضح بات: یہ ٹول ایک چھوٹا ویب صفحہ بناتا ہے جو آپ کے براؤزر کی آواز پہچاننے کی سہولت استعمال کرتا ہے۔ صفحہ کاپی کر کے HTML فائل کے طور پر محفوظ کریں، Chrome میں کھولیں، مائیک کی اجازت دیں اور اردو یا انگریزی بول کر متن دیکھیں۔ ToolKoraHub آپ کی آواز ریکارڈ نہیں کرتا۔'),
      s('براؤزر اور پرائیویسی کی حد',
        'یہ سہولت براؤزر پر منحصر ہے: Chrome میں چلتی ہے، کئی دوسرے براؤزرز میں نہیں۔ شور اور فاصلے سے معیار گرتا ہے۔ Chrome میں پہچان براؤزر کمپنی کی سروس سے ہو سکتی ہے، اس لیے پاس ورڈ یا حساس بات نہ بولیں۔'),
    ],
  },
  'screen-recorder': {
    en: [
      s('Screen recording page you save and open yourself',
        'Honestly stated: this tool generates a small standalone recorder page. Copy it, save it as an HTML file, open it in a desktop browser, choose the screen or window to share, and download the recording as a WebM video. The recording is created on your device; ToolKoraHub does not receive it.'),
      s('Permissions and practical limits',
        'The browser asks permission every time and lets you pick exactly what is shared — check that choice before recording anything private, and remember notifications can appear on screen. Mobile browsers generally cannot record the whole screen this way. Long recordings grow large and depend on device memory, so record in shorter parts for tutorials, and test sound first if you need audio.'),
    ],
    ur: [
      s('اسکرین ریکارڈنگ کا صفحہ، خود محفوظ کر کے کھولیں',
        'واضح بات: یہ ٹول ایک چھوٹا ریکارڈر صفحہ بناتا ہے۔ اسے کاپی کر کے HTML فائل محفوظ کریں، کمپیوٹر کے براؤزر میں کھولیں، اسکرین یا ونڈو منتخب کریں اور ریکارڈنگ WebM ویڈیو کے طور پر ڈاؤن لوڈ کریں۔ ریکارڈنگ آپ کے آلے پر بنتی ہے۔'),
      s('اجازت اور عملی حد',
        'براؤزر ہر بار اجازت مانگتا ہے اور آپ منتخب کرتے ہیں کہ کیا دکھایا جائے؛ نجی چیز ریکارڈ کرنے سے پہلے یہ انتخاب دیکھ لیں، نوٹیفکیشن بھی اسکرین پر آ سکتے ہیں۔ موبائل براؤزر عام طور پر پوری اسکرین ریکارڈ نہیں کر سکتے۔ لمبی ریکارڈنگ بڑی ہو جاتی ہے، چھوٹے حصوں میں ریکارڈ کریں۔'),
    ],
  },
  // DEC-145 batch 4 (F-19/F-40): next 10 priority tools.
  'marla-kanal-acre-converter': {
    en: [
      s('Marla, kanal and acre in one conversion',
        'Enter a value in marla, kanal, acre, square feet or square yards and see it in all five units at once — the units plots and farmland are actually quoted in across Pakistan. Example: a 10 marla plot is 0.5 kanal, 2,722.5 sq ft and 302.5 sq yd; a 1 kanal plot is 20 marla and an acre is 8 kanal (160 marla, 43,560 sq ft).'),
      s('Which marla? Confirm before you buy or sell',
        'This converter uses the standard Punjab marla of 272.25 sq ft, so 1 kanal = 5,445 sq ft. Some areas and older records use a 225 sq ft marla, which changes every figure by about 17%. Before a purchase, sale or registry, confirm which marla the local record and the seller are using, and verify the plot dimensions on the ground — area conversion cannot detect an irregular plot shape or a short measurement.'),
    ],
    ur: [
      s('مرلہ، کنال اور ایکڑ ایک ہی تبدیلی میں',
        'مرلہ، کنال، ایکڑ، مربع فٹ یا مربع گز میں قیمت لکھیں اور پانچوں اکائیاں ایک ساتھ دیکھیں۔ مثال: 10 مرلہ پلاٹ 0.5 کنال، 2,722.5 مربع فٹ اور 302.5 مربع گز ہوتا ہے؛ 1 کنال 20 مرلہ اور 1 ایکڑ 8 کنال ہوتا ہے۔'),
      s('کون سا مرلہ؟ خرید و فروخت سے پہلے تصدیق کریں',
        'یہ ٹول پنجاب کا معیاری مرلہ 272.25 مربع فٹ لیتا ہے۔ کچھ علاقوں اور پرانے ریکارڈ میں 225 مربع فٹ کا مرلہ بھی چلتا ہے جس سے ہر عدد بدل جاتا ہے۔ سودے یا رجسٹری سے پہلے مقامی ریکارڈ سے مرلہ کی قسم اور زمین پر پیمائش ضرور تصدیق کریں۔'),
    ],
  },
  'cnic-formatter': {
    en: [
      s('13 digits into the 5-7-1 CNIC format',
        'Type or paste a 13-digit CNIC number with or without dashes or spaces, and the formatter returns it in the standard written form: five digits, dash, seven digits, dash, one digit — for example 35202-1234567-1. It is a typing aid for forms, records and documents where the dashed format is expected.'),
      s('Formatting is not verification',
        'This tool only arranges digits you provide; it does not check the number with NADRA, confirm that a card exists, or tell you whose number it is. Any 13 digits will format neatly, including a wrong or invented number, so read the digits back against the card itself. Formatting runs in your browser and nothing is sent anywhere — still, a CNIC number is sensitive personal data, so do not share it publicly or paste it into sites you do not trust.'),
    ],
    ur: [
      s('13 ہندسے 5-7-1 شناختی کارڈ شکل میں',
        'شناختی کارڈ کے 13 ہندسے ڈیش یا خالی جگہ سمیت یا بغیر لکھیں، ٹول انہیں معیاری شکل میں دے دیتا ہے: پانچ ہندسے، ڈیش، سات ہندسے، ڈیش، ایک ہندسہ — مثلاً 35202-1234567-1۔ فارم اور ریکارڈ میں لکھنے کے لیے مفید ہے۔'),
      s('شکل دینا تصدیق نہیں ہے',
        'یہ ٹول صرف ہندسے ترتیب دیتا ہے؛ NADRA سے جانچ نہیں کرتا اور نہ بتاتا ہے کہ کارڈ موجود ہے یا کس کا ہے۔ کوئی بھی 13 ہندسے صاف شکل میں آ جائیں گے، اس لیے اصل کارڈ سے ملا کر پڑھ لیں۔ سب براؤزر میں ہوتا ہے، کچھ کہیں نہیں جاتا — پھر بھی شناختی نمبر حساس معلومات ہے، عوامی طور پر نہ بانٹیں۔'),
    ],
  },
  'hijri-calendar-converter': {
    en: [
      s('Gregorian date to Hijri date',
        'Enter a Gregorian date as YYYY-MM-DD and the converter shows the corresponding Hijri (Islamic) date in English and Urdu, using the calculated Islamic calendar built into your browser. Use it to find the Hijri date of a birthday, a document date, or an upcoming Ramadan or Eid in planning terms.'),
      s('Calculated calendar vs moon sighting',
        'The Hijri month in Pakistan begins with the official moon sighting, which can differ from the calculated calendar by one day. Around Ramadan, Eid-ul-Fitr and Eid-ul-Adha, treat this result as a close estimate and follow the announcement of the Ruet-e-Hilal Committee and your local masjid for the actual first day, fasts and holidays.'),
    ],
    ur: [
      s('عیسوی تاریخ سے ہجری تاریخ',
        'عیسوی تاریخ YYYY-MM-DD کی شکل میں لکھیں، ٹول اس کے برابر ہجری تاریخ انگریزی اور اردو میں دکھا دیتا ہے۔ یہ براؤزر کے حسابی اسلامی کیلنڈر پر مبنی ہے۔'),
      s('حسابی کیلنڈر اور چاند کی رویت',
        'پاکستان میں ہجری مہینہ سرکاری رویت سے شروع ہوتا ہے جو حسابی کیلنڈر سے ایک دن آگے پیچھے ہو سکتا ہے۔ رمضان اور عیدین کے قریب اسے قریبی اندازہ سمجھیں اور اصل دن کے لیے رویت ہلال کمیٹی اور مقامی مسجد کے اعلان پر عمل کریں۔'),
    ],
  },
  'prayer-times-any-city': {
    en: [
      s('Prayer times for major cities, or your own coordinates',
        'Pick a city — Lahore, Karachi, Islamabad, Dubai, Riyadh, Makkah, London, New York, Toronto, Sydney, Delhi, Dhaka, Kuala Lumpur or Istanbul — or enter custom latitude, longitude and timezone offset, add the date, and the tool estimates Fajr, sunrise, Dhuhr, Asr, Maghrib and Isha from the position of the sun. Custom coordinates cover villages and towns with no published timetable.'),
      s('Method, and why your masjid may differ',
        'The estimate uses Fajr at 18 degrees and Isha at 17 degrees below the horizon, and Asr by the Shafi shadow rule; Hanafi Asr begins later, so Asr here will read earlier than a Hanafi timetable. City presets use the standard timezone without daylight saving, so in DST months abroad the clock times shift by an hour. Local masjid calendars also apply their own conventions and safety minutes, so differences of a few minutes are normal. Use this for planning and travel, and follow your masjid timetable for jamaat.'),
    ],
    ur: [
      s('بڑے شہروں کے نماز اوقات، یا اپنے کوآرڈینیٹ سے',
        'شہر منتخب کریں — لاہور، کراچی، اسلام آباد، دبئی، ریاض، مکہ، لندن، نیویارک اور دیگر — یا اپنا عرض بلد، طول بلد اور ٹائم زون لکھیں، تاریخ شامل کریں، ٹول سورج کی پوزیشن سے فجر، طلوع، ظہر، عصر، مغرب اور عشاء کا اندازہ لگا دیتا ہے۔'),
      s('طریقہ، اور مسجد کے وقت سے فرق کیوں',
        'اندازہ فجر 18 درجے اور عشاء 17 درجے پر، اور عصر شافعی اصول پر مبنی ہے؛ حنفی عصر بعد میں شروع ہوتی ہے اس لیے یہاں عصر پہلے آئے گی۔ شہروں کے لیے معیاری ٹائم زون ہے، ڈے لائٹ سیونگ شامل نہیں۔ جماعت کے لیے اپنی مسجد کے اوقات پر عمل کریں۔'),
    ],
  },
  'pdf-rotator': {
    en: [
      s('Fix sideways scanned pages',
        'Choose a PDF, say which pages to rotate (for example 1-3 or 2,5) and by 90, 180 or 270 degrees, and download a copy with those pages upright. It fixes the common scan problem where a landscape certificate or a phone-scanned page sits sideways in an otherwise correct document. Processing is local; the file is not uploaded.'),
      s('Rotation flag, not re-drawn content',
        'Rotation is saved in the page settings and the content itself is untouched, so quality does not change. A few older viewers ignore the rotation flag, so open the result once before submitting it. As with any PDF edit, the copy is a new file: digital signatures will not validate in it, so keep the original.'),
    ],
    ur: [
      s('ترچھے اسکین شدہ صفحات سیدھے کریں',
        'PDF منتخب کریں، بتائیں کن صفحات کو (مثلاً 1-3 یا 2,5) کتنے درجے (90، 180 یا 270) گھمانا ہے، اور سیدھی کاپی ڈاؤن لوڈ کریں۔ فائل اپلوڈ نہیں ہوتی، سب براؤزر میں ہوتا ہے۔'),
      s('احتیاط',
        'گھماؤ صفحے کی سیٹنگ میں محفوظ ہوتا ہے، مواد نہیں بدلتا اس لیے کوالٹی برقرار رہتی ہے۔ کچھ پرانے ویوئر اسے نہیں مانتے، جمع کرانے سے پہلے نتیجہ کھول کر دیکھ لیں۔ اصل فائل رکھیں، نئی کاپی میں ڈیجیٹل دستخط درست نہیں رہیں گے۔'),
    ],
  },
  'pdf-watermark-adder': {
    en: [
      s('A diagonal text watermark on every page',
        'Type your watermark text — CONFIDENTIAL, DRAFT, COPY, your business name — set opacity between 5 and 90 percent, and every page of the PDF gets the same diagonal centred watermark. Offices mark quotations and drafts this way so a printed copy is recognisable at a glance. The document stays in your browser.'),
      s('A watermark is a label, not protection',
        'A watermark does not lock the file: the text under it can still be copied, and a determined person can remove or cover the mark. Use low opacity (around 15–25%) so body text stays readable, and check one page before sending. For real access control you need password encryption, which this tool does not add. Keep the clean original.'),
    ],
    ur: [
      s('ہر صفحے پر ترچھا واٹر مارک',
        'واٹر مارک کا متن لکھیں — CONFIDENTIAL، DRAFT یا کاروبار کا نام — شفافیت 5 سے 90 فیصد رکھیں، اور PDF کے ہر صفحے پر ایک جیسا ترچھا واٹر مارک لگ جائے گا۔ دستاویز براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔'),
      s('واٹر مارک نشان ہے، حفاظت نہیں',
        'واٹر مارک فائل کو بند نہیں کرتا: نیچے کا متن کاپی ہو سکتا ہے اور نشان ہٹایا بھی جا سکتا ہے۔ کم شفافیت (15–25 فیصد) رکھیں تاکہ متن پڑھا جا سکے، اور بھیجنے سے پہلے ایک صفحہ دیکھ لیں۔ اصل صاف فائل اپنے پاس رکھیں۔'),
    ],
  },
  'pdf-unlocker': {
    en: [
      s('Remove owner restrictions from your own PDF',
        'Some PDFs open freely but block printing, copying or editing — those are owner restrictions. If your PDF opens without a password, this tool re-saves it without those restrictions so you can print or annotate your own document. Everything runs in your browser; the file is not uploaded.'),
      s('What it cannot do, stated plainly',
        'A PDF that asks for a password just to open cannot be unlocked here, and this tool does not guess or crack passwords. For such a file you need the password from whoever issued it; bank statements, for example, usually open with a password the bank tells you. Only remove restrictions from documents you own or have permission to use.'),
    ],
    ur: [
      s('اپنی PDF سے مالک کی پابندیاں ہٹائیں',
        'کچھ PDF کھل تو جاتی ہیں مگر چھپائی، کاپی یا ترمیم روکتی ہیں — یہ مالک کی پابندیاں ہیں۔ آپ کی PDF بغیر پاس ورڈ کھلتی ہو تو یہ ٹول ان پابندیوں کے بغیر نئی کاپی دے دیتا ہے۔ فائل اپلوڈ نہیں ہوتی۔'),
      s('جو یہ نہیں کر سکتا، واضح بات',
        'جو PDF کھلنے کے لیے ہی پاس ورڈ مانگے وہ یہاں نہیں کھلے گی، اور یہ ٹول پاس ورڈ توڑتا بھی نہیں۔ ایسے فائل کا پاس ورڈ جاری کرنے والے سے لیں۔ صرف اپنی یا اجازت والی دستاویز کی پابندی ہٹائیں۔'),
    ],
  },
  'pdf-page-deleter': {
    en: [
      s('Remove the pages you do not want to send',
        'Enter the pages to delete — for example 2 or 4-5 — and download the PDF with those pages gone and the rest in their original order. Typical uses: dropping a blank scanned page, removing an internal page before sharing, or cutting an extra form page a portal does not want. Processing is local.'),
      s('Check page numbers before deleting',
        'Page numbers count from 1 as the document opens, which may not match printed page numbers at the bottom of pages. Open the result and confirm the right pages went before you send it, and keep the original file — deletion in the copy cannot be undone, and digital signatures will not validate in the edited copy.'),
    ],
    ur: [
      s('جو صفحات نہیں بھیجنے، وہ ہٹا دیں',
        'حذف کرنے والے صفحات لکھیں، مثلاً 2 یا 4-5، اور باقی صفحات اصل ترتیب میں ڈاؤن لوڈ کریں۔ خالی اسکین صفحہ یا اندرونی صفحہ ہٹانے کے لیے مفید ہے۔ فائل اپلوڈ نہیں ہوتی۔'),
      s('حذف سے پہلے صفحہ نمبر جانچیں',
        'صفحہ نمبر دستاویز کے کھلنے کی ترتیب سے 1 سے شروع ہوتے ہیں، صفحے پر چھپے نمبر سے مختلف ہو سکتے ہیں۔ نتیجہ کھول کر تصدیق کریں اور اصل فائل رکھیں، کیونکہ کاپی میں حذف واپس نہیں ہوتا۔'),
    ],
  },
  'pdf-page-extractor': {
    en: [
      s('Pull selected pages into a new PDF',
        'Enter the pages you need — 1-3,5 style — and download just those pages as a separate PDF with their original content. Send one chapter instead of a whole book, one certificate from a combined scan, or the signed page on its own. This is the same job as the PDF Splitter; use whichever page you landed on. The file is processed locally.'),
      s('Ranges and what carries over',
        'A dash means through (3-7 is five pages) and commas separate pages or ranges; numbers beyond the document are ignored, so check the downloaded page count. Extracted pages are copies in a new file: digital signatures will not validate and bookmarks or form fields may not carry over. Keep the original document unchanged.'),
    ],
    ur: [
      s('منتخب صفحات نئی PDF میں نکالیں',
        'مطلوبہ صفحات لکھیں، مثلاً 1-3,5، اور صرف وہی صفحات الگ PDF میں ڈاؤن لوڈ کریں۔ پوری کتاب کی بجائے ایک باب یا ایک سرٹیفکیٹ بھیجنے کے لیے مفید ہے۔ فائل اپلوڈ نہیں ہوتی۔'),
      s('احتیاط',
        'ڈیش کا مطلب "سے تک" ہے اور کاما الگ صفحات کے لیے ہے۔ ڈاؤن لوڈ کے بعد صفحات کی تعداد دیکھ لیں۔ نئی فائل میں ڈیجیٹل دستخط درست نہیں رہیں گے، اصل دستاویز اپنے پاس رکھیں۔'),
    ],
  },
  'pdf-page-reorderer': {
    en: [
      s('Put PDF pages in the right order',
        'Type the new sequence — for example 3,1,2, or a range like 5-1 to reverse a document scanned back to front — and download the PDF rebuilt in that order. It fixes scans fed into a feeder in the wrong order and forms whose pages were merged out of sequence. Processing is local; nothing is uploaded.'),
      s('Unlisted pages are left out',
        'Only the pages you list appear in the result, in the order you list them, so list every page if you want to keep them all — a page can also be listed twice to duplicate it. Count the pages in the download against the original before sending, and keep the original file, since signatures will not validate in the rebuilt copy.'),
    ],
    ur: [
      s('PDF صفحات درست ترتیب میں لائیں',
        'نئی ترتیب لکھیں، مثلاً 3,1,2، یا الٹی اسکین شدہ دستاویز کے لیے 5-1، اور اسی ترتیب میں بنی PDF ڈاؤن لوڈ کریں۔ فائل اپلوڈ نہیں ہوتی، سب براؤزر میں ہوتا ہے۔'),
      s('جو صفحہ نہیں لکھا، وہ رہ جائے گا',
        'نتیجے میں صرف لکھے گئے صفحات اسی ترتیب میں آتے ہیں، اس لیے سب رکھنے ہوں تو سب لکھیں۔ ڈاؤن لوڈ کے صفحات اصل سے گن کر ملا لیں اور اصل فائل رکھیں۔'),
    ],
  },

  // DEC-146 content batch A (F-19/F-40): unique EN+UR.
'text-cleaner': {
    en: [
      s('Clean messy copied text in seconds',
        'Paste text copied from a PDF, website, WhatsApp message or scanned note and remove the clutter that comes with it: extra spaces, repeated blank lines, stray line breaks in the middle of sentences, tabs and trailing spaces. Choose the cleaning options you need, preview the result, then copy the tidy version into your assignment, email, form or document without fixing every line by hand.',
        'Cleaning runs entirely in your browser. Your text is not uploaded or stored, so private notes, drafts and personal messages stay on your own device.'),
      s('What it can and cannot fix',
        'This tool fixes spacing and line structure; it does not correct spelling, grammar, translation or meaning, and it cannot guess where a missing space or full stop belongs. Removing line breaks can also join headings, lists or addresses that were meant to stay separate, so read the cleaned result before using it. Keep the original copy until you are sure nothing important, such as a code block, table spacing or poetry lines, was flattened by mistake.'),
    ],
    ur: [
      s('بکھرا ہوا متن صاف کریں',
        'PDF، ویب سائٹ یا پیغام سے کاپی کیا گیا متن یہاں لگائیں اور اضافی خالی جگہیں، بار بار خالی سطریں اور جملوں کے درمیان ٹوٹی سطریں ختم کریں۔ صاف شدہ متن اسائنمنٹ، ای میل یا فارم میں استعمال کریں۔',
        'یہ کام براؤزر میں ہوتا ہے، متن اپلوڈ نہیں ہوتا۔ یہ ہجے یا گرامر درست نہیں کرتا، اس لیے نتیجہ استعمال سے پہلے پڑھ لیں اور اصل متن اپنے پاس رکھیں۔'),
    ],
  },
  'text-diff-checker': {
    en: [
      s('See exactly what changed between two texts',
        'Paste an original version and a revised version, and the checker highlights additions, deletions and changed words or lines. It suits students comparing essay drafts, developers checking configuration or code snippets, editors reviewing corrections, and anyone verifying that a copied paragraph, address or list was not altered accidentally before sending it onward.',
        'Both texts are compared locally in your browser. Nothing is uploaded, which matters when the drafts contain unpublished work, personal details or office documents.'),
      s('Reading the result honestly',
        'A diff shows character, word or line differences depending on the mode, but it does not judge which version is correct. Reformatting, extra spaces or a changed line ending can appear as a difference even when the meaning is identical, while a single changed digit in a long account number can be easy to overlook. For contracts, figures and official text, scan every highlighted change slowly and confirm the final version in the original document as well.'),
    ],
    ur: [
      s('دو متنوں کا فرق دیکھیں',
        'اصل اور تبدیل شدہ متن لگائیں، یہ ٹول شامل، حذف اور تبدیل شدہ الفاظ یا سطریں نمایاں کر دیتا ہے۔ اسائنمنٹ کے مسودے، کوڈ یا دستاویز کی تبدیلیاں جانچنے کے لیے مفید ہے۔',
        'موازنہ براؤزر میں ہوتا ہے، کچھ اپلوڈ نہیں ہوتا۔ اضافی خالی جگہ بھی فرق بن سکتی ہے اور یہ ٹول یہ نہیں بتاتا کہ کون سا متن درست ہے، اس لیے اہم اعداد غور سے دیکھیں۔'),
    ],
  },
  'image-format-converter': {
    en: [
      s('Convert JPG, PNG and WebP without uploading',
        'Choose an image and convert it to the format a website, form or app expects: JPG for small photo files, PNG when sharp edges or transparency matter, and WebP for a smaller modern web image. Conversion happens in your browser, so personal photos, screenshots and ID images are never sent to a server just to change their file type.',
        'Download the converted copy and keep the original until you have checked size, quality and background in the place where the image will be used.'),
      s('Format limits to know',
        'JPG does not support transparency, so a transparent PNG converted to JPG will gain a solid background, usually white. PNG files can be much larger for photographs, while WebP is widely supported in modern browsers but some older portals still reject it. Converting a small or blurry image to another format cannot restore lost detail. Animated images and multi-page files may also lose animation or extra frames during a simple browser conversion.'),
    ],
    ur: [
      s('تصویر کا فارمیٹ بدلیں',
        'تصویر منتخب کر کے JPG، PNG یا WebP میں تبدیل کریں۔ JPG چھوٹی تصویر کے لیے، PNG شفاف پس منظر کے لیے اور WebP ویب سائٹ کے لیے موزوں ہے۔ تبدیلی براؤزر میں ہوتی ہے، تصویر اپلوڈ نہیں ہوتی۔',
        'JPG میں شفافیت نہیں رہتی اور کچھ پرانے پورٹل WebP قبول نہیں کرتے۔ چھوٹی یا دھندلی تصویر کا فارمیٹ بدلنے سے تفصیل واپس نہیں آتی، اصل فائل اپنے پاس رکھیں۔'),
    ],
  },
  'base64-encoder': {
    en: [
      s('Encode and decode Base64 text locally',
        'Paste plain text to get its Base64 form, or paste a Base64 string to decode it back to readable text. Developers use this for API examples, data URIs, configuration values, email-related strings and debugging tokens or payloads. Because encoding and decoding run in your browser, the text you paste is not uploaded to a server for processing.',
        'Copy the result only after checking that the full string was included, since one missing character can make a Base64 value invalid or change the decoded output.'),
      s('Base64 is encoding, not encryption',
        'Base64 only rewrites data using letters, numbers, plus, slash and equals padding; anyone can decode it, so it must never be treated as password protection or secure storage. It also makes data roughly one third larger. Binary files, images and text with special characters need the correct UTF-8 handling, and a decoded result that looks like random symbols may mean the original was binary data, compressed data or encrypted elsewhere.'),
    ],
    ur: [
      s('Base64 انکوڈ اور ڈی کوڈ کریں',
        'عام متن لگائیں تو Base64 بن جائے گا، اور Base64 لگائیں تو اصل متن واپس ملے گا۔ یہ API، ڈیٹا اور ڈیولپر کاموں میں استعمال ہوتا ہے اور براؤزر میں ہی چلتا ہے، متن اپلوڈ نہیں ہوتا۔',
        'Base64 خفیہ کاری نہیں ہے، کوئی بھی اسے ڈی کوڈ کر سکتا ہے، اس لیے پاس ورڈ چھپانے کے لیے استعمال نہ کریں۔ ایک حرف بھی کم ہو تو نتیجہ خراب ہو سکتا ہے۔'),
    ],
  },
  'uuid-generator': {
    en: [
      s('Generate random UUIDs for development and records',
        'Create one or many version 4 UUIDs for database rows, test data, file names, API examples, orders, sessions and development fixtures where a unique identifier is needed without a central counter. Copy a single value or a batch in the format your project expects, with hyphens in the standard 8-4-4-4-12 grouping.',
        'Generation uses random values available in your browser and happens on your device. Generated identifiers are not sent to a server or saved for you, so copy and store the ones you actually use.'),
      s('Uniqueness and security limits',
        'A random UUID is designed so accidental collisions are extremely unlikely, but uniqueness in your own system still depends on database constraints and correct use. A UUID is an identifier, not a password, secret key or proof of identity; do not use one alone to protect private data or authorise access. If a system requires a different version, ordered identifiers or a specific prefix, check that requirement before inserting generated values.'),
    ],
    ur: [
      s('منفرد UUID بنائیں',
        'ڈیٹا بیس، ٹیسٹ ڈیٹا، فائل نام یا API مثال کے لیے ایک یا کئی UUID بنائیں اور کاپی کریں۔ یہ براؤزر میں بنتے ہیں، سرور پر نہیں جاتے اور محفوظ بھی نہیں ہوتے، اس لیے مطلوبہ قدر خود سنبھالیں۔',
        'UUID صرف شناخت ہے، پاس ورڈ یا خفیہ کلید نہیں۔ اپنے سسٹم میں انفرادیت کے لیے ڈیٹا بیس کی شرط بھی ضروری ہے اور مطلوبہ ورژن پہلے تصدیق کریں۔'),
    ],
  },
  'calculator': {
    en: [
      s('A quick everyday calculator in your browser',
        'Add, subtract, multiply, divide and use percentages for shopping totals, class work, household hisaab, measurements and quick checks while filling forms. The calculator works instantly on your device, needs no account and sends no numbers to a server, so private amounts and rough working stay with you.',
        'Use clear between separate calculations and check that brackets and percentage entries match the question you meant to ask, especially when copying a long expression from a message or worksheet.'),
      s('Accuracy and sensible checks',
        'Like most digital calculators, results use floating-point arithmetic, so very long decimals can show tiny rounding differences in the final digits. Money should be rounded to the smallest unit you actually pay, and tax, profit, interest or official charges must be confirmed from the relevant bill or authority rather than assumed here. For an important result, repeat the calculation in a different order or estimate the answer first to catch a misplaced decimal point.'),
    ],
    ur: [
      s('روزمرہ کا کیلکولیٹر',
        'جمع، تفریق، ضرب، تقسیم اور فیصد کے حساب خریداری، پڑھائی اور گھریلو حساب کے لیے فوراً کریں۔ یہ براؤزر میں چلتا ہے، اعداد سرور پر نہیں جاتے اور اکاؤنٹ بھی نہیں چاہیے۔',
        'لمبے اعشاریہ میں معمولی راؤنڈنگ فرق آ سکتا ہے۔ ٹیکس، منافع یا سرکاری رقم اصل بل یا متعلقہ ادارے سے تصدیق کریں اور اہم نتیجہ دوبارہ جانچیں۔'),
    ],
  },
  'date-calculator': {
    en: [
      s('Count days between dates or add days to a date',
        'Find how many days, weeks or months lie between two dates, work out a deadline a set number of days from today, or check the gap between an issue date and an expiry date. Students use it for assignment timelines, offices for notice periods, and families for travel, events and document validity planning.',
        'Dates are calculated in your browser and are not uploaded. Enter day, month and year carefully, because a swapped day and month can produce a confident but wrong answer.'),
      s('Calendar rules and limits',
        'Results follow the Gregorian calendar, including leap years, but months have different lengths so one month is not a fixed number of days. Business-day rules, public holidays, court deadlines and official cut-off times are not included unless you count them separately. For visas, admissions, contracts and legal notices, confirm the counting method in the official instructions, since some rules include the start date and others begin counting from the next day.'),
    ],
    ur: [
      s('تاریخوں کے درمیان دن گنیں',
        'دو تاریخوں کے درمیان دن، ہفتے یا مہینے معلوم کریں، یا کسی تاریخ میں دن شامل کر کے آخری تاریخ نکالیں۔ اسائنمنٹ، سفر اور دستاویز کی میعاد کے لیے مفید ہے۔ حساب براؤزر میں ہوتا ہے۔',
        'مہینوں کے دن برابر نہیں ہوتے اور سرکاری چھٹیاں شامل نہیں ہوتیں۔ ویزا، داخلے یا قانونی نوٹس کے لیے گنتی کا اصول سرکاری ہدایت سے تصدیق کریں۔'),
    ],
  },
  'unit-converter': {
    en: [
      s('Convert common units without searching each formula',
        'Convert length, weight, temperature, area, volume and other everyday units for study, cooking, travel, shopping and technical work. Enter a value, choose the starting unit and target unit, and read the converted result immediately. The calculation runs in your browser, so your numbers are not uploaded or stored.',
        'Check the unit labels before copying the result, especially with similar names such as grams and kilograms, millilitres and litres, or inches and centimetres in a size chart.'),
      s('Precision and where to be careful',
        'Conversions use standard definitions, but the displayed result may be rounded, so keep extra decimals for engineering, medicine, laboratory work or official measurements and follow the required standard for that field. Temperature conversion is not a simple multiplication because Celsius and Fahrenheit have different zero points. Local measures can also vary by place and trade, so confirm any non-standard unit, such as a local land or weight measure, from a reliable local source.'),
    ],
    ur: [
      s('اکائیاں تبدیل کریں',
        'لمبائی، وزن، درجہ حرارت، رقبہ اور حجم جیسی اکائیاں پڑھائی، کھانا پکانے، سفر اور خریداری کے لیے تبدیل کریں۔ قدر لکھیں، اکائیاں منتخب کریں اور نتیجہ فوراً دیکھیں۔ حساب براؤزر میں ہوتا ہے۔',
        'نتیجہ راؤنڈ ہو سکتا ہے، اس لیے دوا، لیب یا سرکاری پیمائش میں مطلوبہ معیار استعمال کریں۔ مقامی اکائیاں علاقے کے حساب سے مختلف ہو سکتی ہیں، تصدیق ضرور کریں۔'),
    ],
  },
  'pdf-signature-adder': {
    en: [
      s('Place a visible signature on a PDF page',
        'Draw your signature, type it in a handwriting style, or place a signature image on the correct page and position, then download the signed-looking copy for a form, letter, agreement draft or application. The PDF and signature stay in your browser during processing; they are not uploaded to a server, which is important for personal documents.',
        'Check every page after downloading, confirm the signature does not cover text or a stamp area, and keep the unsigned original in case the receiving office asks for corrections.'),
      s('Visual signature, not a digital signature',
        'This adds a visual signature image to the page. It is not a cryptographic digital signature, does not use a certificate, and does not prove identity, signing time or that the document was unchanged afterwards. If a bank, court, employer or government portal requires a certified digital signature or a specific e-sign service, use that approved method instead and do not rely on a placed image alone.'),
    ],
    ur: [
      s('PDF پر نظر آنے والا دستخط لگائیں',
        'دستخط بنائیں، لکھیں یا تصویر کی صورت میں درست صفحے اور جگہ پر لگا کر PDF ڈاؤن لوڈ کریں۔ فائل اور دستخط براؤزر میں رہتے ہیں، اپلوڈ نہیں ہوتے۔ اصل فائل بھی اپنے پاس رکھیں۔',
        'یہ صرف نظر آنے والا دستخط ہے، سرٹیفکیٹ والا ڈیجیٹل دستخط نہیں اور شناخت یا تبدیلی نہ ہونے کا ثبوت نہیں دیتا۔ بینک یا سرکاری پورٹل کی شرط ہو تو منظور شدہ طریقہ استعمال کریں۔'),
    ],
  },
  'pdf-form-filler': {
    en: [
      s('Fill a PDF form without printing it',
        'Open a PDF form, click the fields or place text where answers belong, and download a completed copy for admission, job, bank or office use. Filling happens in your browser, so names, addresses, identity numbers and other personal details in the form are not uploaded to a server by this tool.',
        'Zoom in on small fields, complete every required box, and review the downloaded PDF page by page before sending it, because a field that looked filled on screen must also appear correctly in the saved file.'),
      s('Field types and honest limits',
        'Some PDFs contain proper interactive fields, while others are flat scans where text must be placed manually on top of the page. Checkboxes, radio buttons, date formats and signature boxes need extra care. This tool cannot verify that your answers are correct, calculate official fees, or submit the form for you. If a portal requires its own online form, a certified signature or a flattened final copy, follow those instructions exactly.'),
    ],
    ur: [
      s('PDF فارم پرنٹ کیے بغیر بھریں',
        'PDF فارم کھولیں، خانوں میں جواب لکھیں یا درست جگہ متن رکھیں اور مکمل کاپی ڈاؤن لوڈ کریں۔ ذاتی معلومات براؤزر میں رہتی ہیں، اپلوڈ نہیں ہوتیں۔ بھیجنے سے پہلے ہر صفحہ دیکھیں۔',
        'کچھ فارم اسکین شدہ ہوتے ہیں جن پر متن خود رکھنا پڑتا ہے۔ یہ ٹول جواب کی درستگی نہیں جانچتا اور فارم جمع بھی نہیں کرتا، پورٹل کی ہدایت ضرور مانیں۔'),
    ],
  },
  'pdf-editor': {
    en: [
      s('Add text, notes and marks to a PDF',
        'Open a PDF and add typed text, notes, highlights, shapes or simple annotations where a correction, label, date or explanation is needed, then download the marked copy. It is handy for reviewing an assignment, labelling a scanned page, adding a missing note to a form, or pointing a reader to one section without printing and scanning again.',
        'Editing runs in your browser and the document is not uploaded, so office files, study material and personal records remain on your device during the process.'),
      s('What this editor does not do',
        'This is an annotation-style editor: it adds new text and marks on top of pages, but it does not truly edit the original embedded text, reflow paragraphs, replace fonts or rebuild the document layout. Covering old text with a white box does not remove the underlying words, so never use that method to hide sensitive information. For major rewriting, edit the source document and export a fresh PDF; keep the original file unchanged as your record.'),
    ],
    ur: [
      s('PDF پر متن اور نوٹ شامل کریں',
        'PDF کھول کر متن، نوٹ، نشان یا وضاحت شامل کریں اور نئی کاپی ڈاؤن لوڈ کریں۔ اسائنمنٹ دیکھنے، اسکین پر لیبل لگانے یا فارم میں نوٹ بڑھانے کے لیے مفید ہے۔ فائل براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'یہ اصل متن تبدیل نہیں کرتا، صرف اوپر نیا متن اور نشان لگاتا ہے۔ سفید خانے سے چھپایا گیا متن اندر موجود رہ سکتا ہے، اس لیے حساس معلومات اس طرح نہ چھپائیں۔'),
    ],
  },
  'pdf-to-excel-converter': {
    en: [
      s('Turn PDF tables into a spreadsheet you can work with',
        'Convert a PDF containing marks lists, price tables, statements or reports into an Excel file so rows can be sorted, filtered, totalled and corrected instead of retyped by hand. Processing is done in your browser where possible, keeping the document off a server, which matters for financial and student records.',
        'Open the downloaded spreadsheet and compare totals, headings and a few sample rows against the PDF before using the data for accounts, results or a report.'),
      s('Table quality decides the result',
        'Clean, text-based tables convert best. Scanned pages, merged cells, multi-line headings, rotated pages and tables drawn only with lines can produce split columns, missing values or numbers stored as text. Dates and amounts may also be interpreted differently by spreadsheet settings. This conversion is a starting point for checking, not a certified copy of the original record, so never delete the PDF or submit figures without reconciling them.'),
    ],
    ur: [
      s('PDF جدول کو Excel میں بدلیں',
        'نمبروں کی فہرست، قیمتوں کا جدول یا رپورٹ Excel میں تبدیل کریں تاکہ قطاریں ترتیب، فلٹر اور جمع کی جا سکیں اور دوبارہ لکھنا نہ پڑے۔ کام براؤزر میں ہوتا ہے، دستاویز اپلوڈ نہیں ہوتی۔',
        'اسکین شدہ یا پیچیدہ جدول میں کالم ٹوٹ سکتے ہیں اور اعداد غلط جگہ جا سکتے ہیں۔ استعمال سے پہلے مجموعہ اور چند قطاریں اصل PDF سے ملائیں، اصل فائل نہ حذف کریں۔'),
    ],
  },
  'pdf-to-powerpoint-converter': {
    en: [
      s('Turn PDF pages into presentation slides',
        'Convert a PDF report, lecture handout or proposal into PowerPoint slides so the material can be presented, reordered and annotated in class or a meeting. Each page becomes slide content that you can review in your usual presentation software, instead of rebuilding every heading and diagram from scratch.',
        'Conversion runs in your browser and the PDF is not uploaded, which helps when slides contain unpublished research, office plans or student work. Download and open the file before the presentation day.'),
      s('Layout limits to expect',
        'A PDF fixes layout for reading, while PowerPoint expects editable objects, so fonts, spacing, tables and complex graphics may shift or arrive as images rather than editable text. Long portrait pages can look crowded on a wide slide and small text may be unreadable from the back of a room. Treat the result as a draft: enlarge key points, split dense pages, check every slide, and keep the original PDF as the accurate reference.'),
    ],
    ur: [
      s('PDF کو PowerPoint سلائیڈز میں بدلیں',
        'رپورٹ، لیکچر یا تجویز کی PDF کو سلائیڈز میں تبدیل کریں تاکہ کلاس یا میٹنگ میں پیش کیا جا سکے اور ترتیب بدلی جا سکے۔ تبدیلی براؤزر میں ہوتی ہے، فائل اپلوڈ نہیں ہوتی۔',
        'فونٹ، جدول اور گرافک بدل سکتے ہیں یا تصویر بن سکتے ہیں۔ نتیجے کو مسودہ سمجھیں، ہر سلائیڈ دیکھیں، چھوٹا متن بڑا کریں اور اصل PDF حوالے کے لیے رکھیں۔'),
    ],
  },
  'compress-pdf-to-100kb': {
    en: [
      s('PDF under 100KB for strict form uploads',
        'When a portal, email form or application accepts only a very small PDF, this exact-size tool reduces image quality and resolution step by step until the file fits under 100KB. It suits a single scanned certificate, CNIC copy, photo page or short signed form where readability matters more than print detail.',
        'Compression happens in your browser; identity and certificate scans are not uploaded. Download the result and zoom in to confirm names, numbers and stamps are still readable before submitting.'),
      s('When 100KB is too small',
        'A long, image-heavy PDF may become blurry or fail to reach 100KB without losing essential detail. In that case split the document, remove blank pages, rescan at a sensible resolution, or use the 200KB, 500KB or 1MB variant if the receiving system allows it. Never submit an unreadable file just because it fits the size limit, and keep the clear original for verification.'),
    ],
    ur: [
      s('سخت فارم کے لیے PDF 100KB سے کم کریں',
        'جب پورٹل صرف بہت چھوٹی PDF قبول کرے تو یہ ٹول کوالٹی مرحلہ وار کم کر کے فائل 100KB سے نیچے لاتا ہے۔ ایک سرٹیفکیٹ، شناختی کارڈ یا مختصر فارم کے لیے موزوں ہے۔ فائل براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'لمبی تصویری PDF دھندلی ہو سکتی ہے۔ نام، نمبر اور مہر پڑھنے کے قابل ہوں تو ہی جمع کریں، ورنہ صفحات الگ کریں یا بڑا سائز والا ٹول استعمال کریں۔'),
    ],
  },
  'compress-pdf-to-200kb': {
    en: [
      s('PDF under 200KB for applications and email forms',
        'Use this variant when an admission, job or office upload allows 200KB: enough room for a few scanned pages with better readability than the strictest 100KB limit, while still small for slow connections. The tool lowers embedded image quality and resolution until the PDF fits under the target, then offers the smaller copy for download.',
        'Your documents stay in the browser during compression and are not uploaded, which is the safer route for degrees, transcripts and personal certificates.'),
      s('Balancing size and clarity',
        'Text-based PDFs are already small and may change little, while scanned pages drive almost all the size. Check small print, signatures and QR or barcode areas after compression, since those fail first. If pages are still unclear, crop blank borders before compressing, remove duplicate pages, or move to the 500KB tool when the portal permits. Always retain the original scan as the clear record.'),
    ],
    ur: [
      s('درخواست کے لیے PDF 200KB سے کم کریں',
        'جب داخلے، نوکری یا دفتر کا پورٹل 200KB اجازت دے تو یہ ٹول چند اسکین شدہ صفحات کو اس حد سے نیچے لاتا ہے اور پڑھنے کی وضاحت 100KB سے بہتر رہتی ہے۔ دستاویزات براؤزر میں رہتی ہیں، اپلوڈ نہیں ہوتیں۔',
        'چھوٹا متن، دستخط اور بارکوڈ ضرور دیکھیں۔ وضاحت کم ہو تو خالی کنارے کاٹیں، نقل صفحات نکالیں یا اجازت ہو تو 500KB والا ٹول استعمال کریں۔ اصل اسکین رکھیں۔'),
    ],
  },
  'compress-pdf-to-500kb': {
    en: [
      s('PDF under 500KB for multi-page documents',
        'Choose the 500KB target for a CV with certificates, a short report, scanned assignment or several office pages that must stay clearly readable but are too large for a portal or WhatsApp and email sharing. Compression reduces image data inside the PDF until it fits under half a megabyte, usually with a gentler quality loss than stricter limits.',
        'Processing is local in your browser, so multi-page personal and office documents are not uploaded merely to make them smaller.'),
      s('Check the pages that matter most',
        'Even at 500KB, dense scans, handwriting, stamps and tables can soften. Open the result at full size and inspect the smallest text and any page a reviewer must verify. If the file is already under 500KB, compression may offer little benefit and can only reduce quality. For a very long document, splitting into logical parts or using the 1MB variant, where allowed, is better than forcing unreadable pages.'),
    ],
    ur: [
      s('کئی صفحات کے لیے PDF 500KB سے کم کریں',
        'CV کے ساتھ سرٹیفکیٹ، مختصر رپورٹ یا اسائنمنٹ کے لیے 500KB حد موزوں ہے، صفحات واضح بھی رہتے ہیں اور فائل پورٹل یا ای میل کے لیے چھوٹی بھی ہو جاتی ہے۔ کام براؤزر میں ہوتا ہے، اپلوڈ نہیں ہوتا۔',
        'ہاتھ کی لکھائی، مہر اور جدول پھر بھی نرم ہو سکتے ہیں۔ نتیجہ بڑا کر کے دیکھیں۔ فائل پہلے ہی چھوٹی ہو تو مزید کمپریشن فائدہ نہیں دے گی، اصل کاپی رکھیں۔'),
    ],
  },
  'compress-pdf-to-1mb': {
    en: [
      s('PDF under 1MB while keeping good readability',
        'Use the 1MB variant for longer reports, combined application packs, scanned notes and office documents where the limit is one megabyte and clarity should stay close to the original. The tool reduces oversized embedded images until the file fits under 1MB, avoiding the harsher quality loss needed for 100KB or 200KB targets.',
        'Compression runs in your browser and the document is not uploaded, so lengthy personal, academic or business files remain on your device.'),
      s('When even 1MB is not enough',
        'A book-length scan or a PDF full of high-resolution photos may still be blurry at 1MB or may not reach the target cleanly. Remove blank and duplicate pages, split the file into chapters or sections, or ask whether the receiver accepts a larger attachment or a link. Check diagrams, tables and signatures in the downloaded copy, and never replace your only clear original with the compressed version.'),
    ],
    ur: [
      s('اچھی وضاحت کے ساتھ PDF 1MB سے کم کریں',
        'لمبی رپورٹ، درخواست کے مجموعے یا اسکین شدہ نوٹس کے لیے 1MB حد میں وضاحت اصل کے قریب رہتی ہے اور سخت حدوں جتنی کوالٹی کم نہیں ہوتی۔ فائل براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'کتاب جیسی لمبی اسکین پھر بھی دھندلی ہو سکتی ہے۔ خالی صفحات نکالیں یا فائل حصوں میں بانٹیں۔ خاکے، جدول اور دستخط دیکھ کر ہی بھیجیں، اصل کاپی رکھیں۔'),
    ],
  },
  'pdf-cropper': {
    en: [
      s('Crop PDF page margins and unwanted borders',
        'Trim wide white borders, scanner edges or empty space from PDF pages so the actual content appears larger and cleaner on screen and in print. Cropping is useful for scanned book pages, certificates photographed with extra background, and slides saved as PDF with wasted margins around the useful area.',
        'The PDF is processed in your browser and not uploaded. Preview the crop carefully, apply it, then check the first, middle and last pages of the downloaded file before sharing it.'),
      s('Cropping hides, it may not erase',
        'Many PDF crops change the visible page box rather than permanently deleting content outside it. That means cropped-out text or images may still exist in the file and could be recovered by other software, so do not use cropping alone to hide identity numbers, signatures or private notes. Also leave a small margin around headings, page numbers and stamps, because printers and portals can clip edges that sit too close to the boundary.'),
    ],
    ur: [
      s('PDF کے اضافی کنارے کاٹیں',
        'اسکین شدہ صفحات کے سفید کنارے اور خالی جگہ کاٹیں تاکہ اصل مواد بڑا اور صاف نظر آئے۔ سرٹیفکیٹ، کتاب کے صفحات اور سلائیڈز کے لیے مفید ہے۔ فائل براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'کاٹنے سے باہر کا مواد ہمیشہ مستقل ختم نہیں ہوتا، اس لیے شناختی نمبر یا دستخط چھپانے کے لیے اس پر بھروسا نہ کریں۔ سرخی اور مہر کے گرد تھوڑی جگہ چھوڑیں۔'),
    ],
  },
  'pdf-grayscale-converter': {
    en: [
      s('Convert a colour PDF to black and white shades',
        'Turn colour pages into grayscale to reduce visual distraction, prepare a document for black-and-white printing, or make scanned pages look uniform before sharing. Charts, highlighted notes and colour photographs become shades of grey while the page layout and text stay in place.',
        'Conversion happens in your browser and the document is not uploaded, so office reports, assignments and personal scans remain private during processing. Keep the colour original until the grayscale copy has been checked.'),
      s('What grayscale can harm',
        'Colour often carries meaning: red corrections, green approval marks, map legends, chart series and warning labels may become hard to distinguish once converted. Light yellow highlighting can almost disappear, and pale text may lose contrast. Grayscale does not always make a file much smaller, especially for text-based PDFs. Review every important page, and do not submit a grayscale copy where an office requires colour copies of stamps, photos or identity documents.'),
    ],
    ur: [
      s('رنگین PDF کو سیاہ سفید رنگت میں بدلیں',
        'رنگین صفحات کو گرے اسکیل میں بدل کر سیاہ سفید پرنٹ کے لیے تیار کریں یا اسکین کو یکساں بنائیں۔ ترتیب اور متن وہیں رہتا ہے، رنگ سرمئی رنگت بن جاتے ہیں۔ فائل براؤزر میں رہتی ہے۔',
        'چارٹ، نقشے اور رنگین نشانات کا فرق ختم ہو سکتا ہے اور ہلکی نمایاں کاری غائب ہو سکتی ہے۔ جہاں رنگین کاپی لازم ہو وہاں یہ نہ بھیجیں، اصل فائل رکھیں۔'),
    ],
  },
  'pdf-ocr-converter': {
    en: [
      s('Make scanned PDF text searchable with OCR',
        'Optical character recognition reads the words inside scanned pages and images, then produces text you can search, copy and reuse instead of retyping a whole chapter, notice or old document. It helps students quote from scanned notes, offices find a name inside a scan, and readers copy a paragraph from a photographed page.',
        'OCR runs in your browser where possible and the document is not uploaded, which matters for personal records and unpublished material. Clear, straight, high-contrast scans give the best result.'),
      s('OCR accuracy is never guaranteed',
        'Blur, shadows, handwriting, decorative fonts, tables, stamps and mixed Urdu and English text can all cause wrong letters, missing lines or jumbled order. Numbers deserve special checking because one misread digit changes a date, amount or roll number. Treat OCR output as a draft to proofread against the original page, not as a certified transcript, and keep the scanned PDF as the authoritative copy.'),
    ],
    ur: [
      s('اسکین شدہ PDF کا متن قابل تلاش بنائیں',
        'OCR اسکین شدہ صفحے کے الفاظ پڑھ کر ایسا متن بناتا ہے جسے تلاش اور کاپی کیا جا سکے، تاکہ پورا باب یا نوٹس دوبارہ نہ لکھنا پڑے۔ صاف اور سیدھا اسکین بہتر نتیجہ دیتا ہے۔ فائل براؤزر میں رہتی ہے۔',
        'دھند، سایہ، ہاتھ کی لکھائی اور اردو انگریزی ملا متن غلطیاں پیدا کر سکتا ہے۔ اعداد خاص طور پر اصل صفحے سے ملائیں اور OCR کو مصدقہ نقل نہ سمجھیں۔'),
    ],
  },
  'pdf-compare-tool': {
    en: [
      s('Compare two PDFs and spot the changes',
        'Place an earlier PDF beside a revised one to find changed paragraphs, figures, dates or pages before approving a report, assignment, quotation or agreement draft. A visual and text comparison is faster than reading both files line by line, especially when only a few numbers changed in a long document.',
        'Both files are compared in your browser and are not uploaded, so drafts, prices and personal documents stay on your device. Keep both originals with clear file names.'),
      s('Differences need human judgement',
        'Reflowed text, new page breaks, changed fonts, scanned pages and moved images can appear as large differences even when the wording barely changed. Equally, a small highlighted change in a total, deadline or name can be the most important one on the page. This tool helps you locate changes; it does not decide which version is correct, legally binding or approved. Confirm important differences with the sender or source document.'),
    ],
    ur: [
      s('دو PDF کا موازنہ کریں',
        'پرانی اور نئی PDF رکھ کر تبدیل شدہ پیراگراف، اعداد، تاریخیں اور صفحات تلاش کریں، تاکہ رپورٹ، اسائنمنٹ یا معاہدے کا مسودہ منظور کرنے سے پہلے فرق واضح ہو۔ فائلیں براؤزر میں رہتی ہیں، اپلوڈ نہیں ہوتیں۔',
        'فونٹ یا صفحہ بندی بدلنے سے بھی بڑا فرق نظر آ سکتا ہے، جبکہ چھوٹا عددی فرق سب سے اہم ہو سکتا ہے۔ یہ ٹول درست یا قانونی نسخہ نہیں بتاتا، تصدیق خود کریں۔'),
    ],
  },
  'pdf-page-number-adder': {
    en: [
      s('Add page numbers to a PDF before printing or submission',
        'Stamp clear page numbers on an assignment, report, thesis draft, scanned bundle or office file so pages can be referenced in discussion and put back in order after printing. Choose the position and starting number that match your document, for example starting the main report at page one after a title page.',
        'Numbering is applied in your browser and the PDF is not uploaded. Download the numbered copy and flip through it to confirm numbers do not cover footnotes, stamps or existing printed numbers.'),
      s('Numbering choices and limits',
        'Added numbers are a new layer on each page; they do not update a table of contents, cross-references or index automatically. If the document already has printed numbers, adding another set can confuse readers, so crop or cover only with care and keep the original. University and office formats often specify position and style, including separate numbering for front matter, so follow the required format rather than guessing.'),
    ],
    ur: [
      s('PDF پر صفحہ نمبر لگائیں',
        'اسائنمنٹ، رپورٹ یا اسکین شدہ مجموعے پر واضح صفحہ نمبر لگائیں تاکہ حوالہ آسان ہو اور پرنٹ کے بعد ترتیب نہ بگڑے۔ جگہ اور آغاز کا نمبر منتخب کریں۔ فائل براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'یہ نمبر فہرست یا حوالوں کو خود نہیں بدلتے۔ پہلے سے نمبر ہوں تو دوہرے نمبر الجھن پیدا کر سکتے ہیں۔ یونیورسٹی یا دفتر کا مقررہ انداز ضرور دیکھیں۔'),
    ],
  },
  'image-cropper': {
    en: [
      s('Crop a photo to the part that matters',
        'Cut away extra background, straighten the focus on a face or product, and crop to square, portrait or landscape shapes for profiles, forms, thumbnails and online listings. A tighter crop often makes a small image clearer because the subject fills the frame instead of being lost in empty space.',
        'Cropping happens in your browser and the photo is not uploaded, so family pictures, ID photos and product images stay private. Keep the uncropped original for later sizes.'),
      s('Crop once, check the edges',
        'Cropping removes pixels from the downloaded copy, and enlarging a tiny cropped area will look soft or pixelated. Leave a little space around heads, hands, text and logos so nothing important touches the edge. For form photos, confirm the required aspect ratio and pixel size first; a beautiful crop in the wrong shape can still be rejected by a portal.'),
    ],
    ur: [
      s('تصویر کا مطلوبہ حصہ کاٹیں',
        'اضافی پس منظر کاٹ کر چہرے یا چیز کو نمایاں کریں اور پروفائل، فارم یا تھمب نیل کے لیے مربع یا لمبی شکل منتخب کریں۔ تصویر براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔ اصل تصویر اپنے پاس رکھیں۔',
        'چھوٹے حصے کو بڑا کرنے سے تصویر دھندلی ہوگی۔ سر، متن اور لوگو کے گرد جگہ چھوڑیں اور فارم کے لیے مطلوبہ شکل اور پکسل پہلے تصدیق کریں۔'),
    ],
  },
  'image-rotator': {
    en: [
      s('Rotate a sideways photo or scan upright',
        'Turn an image by 90, 180 or 270 degrees, or fine-tune the angle, when a phone photo, scanned certificate or screenshot arrives sideways or upside down. Correct orientation makes documents readable, forms acceptable and thumbnails look professional instead of forcing every viewer to tilt their head.',
        'Rotation is done in your browser and the image is not uploaded. Download the corrected copy and open it once to confirm the top of the document is truly at the top.'),
      s('Rotation and quality notes',
        'Quarter turns are lossless in layout, although saving again as JPG can slightly reduce quality, so prefer PNG for text-heavy scans when file size allows. Fine-angle straightening may crop corners or add blank edges. Rotating an image does not fix perspective distortion from photographing a page at an angle, and some apps read orientation metadata differently, so check the final file where it will be used.'),
    ],
    ur: [
      s('ٹیڑھی تصویر سیدھی کریں',
        'فون کی تصویر یا اسکین شدہ سرٹیفکیٹ کو 90، 180 یا 270 درجے گھما کر سیدھا کریں تاکہ دستاویز آسانی سے پڑھی جا سکے اور فارم میں قبول ہو۔ تصویر براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'JPG دوبارہ محفوظ کرنے سے کوالٹی تھوڑی کم ہو سکتی ہے۔ زاویے سے لی گئی تصویر کی بگاڑ صرف گھمانے سے ختم نہیں ہوتی، حتمی فائل کھول کر دیکھیں۔'),
    ],
  },
  'image-flipper': {
    en: [
      s('Flip an image horizontally or vertically',
        'Mirror a photo left to right or top to bottom for design layouts, product presentation, a selfie that looks reversed, or a scan captured the wrong way round. Flipping can also help a graphic face toward text on a poster, thumbnail or social media design instead of away from it.',
        'The image is flipped in your browser and never uploaded, so personal photos and design drafts stay on your device. Keep the original orientation as a separate copy.'),
      s('When flipping causes problems',
        'Mirroring reverses all text, logos, number plates, signatures and uniform details, making documents and evidence images misleading or invalid. A flipped face or room can also look subtly wrong to people who know it. Never flip an identity photo, certificate, receipt or official scan for submission. Use flipping for creative work, and label or keep records clear when the mirrored version is only a design choice.'),
    ],
    ur: [
      s('تصویر کو آئینے کی طرح الٹیں',
        'تصویر کو دائیں بائیں یا اوپر نیچے الٹ کر ڈیزائن، تھمب نیل یا سیلفی کی سمت درست کریں۔ یہ کام براؤزر میں ہوتا ہے، تصویر اپلوڈ نہیں ہوتی۔ اصل سمت والی کاپی الگ رکھیں۔',
        'الٹنے سے متن، لوگو، نمبر پلیٹ اور دستخط بھی الٹ جاتے ہیں۔ شناختی تصویر، سرٹیفکیٹ یا رسید جمع کرانے کے لیے کبھی الٹی تصویر استعمال نہ کریں۔'),
    ],
  },
  'watermark-adder': {
    en: [
      s('Add a text or logo watermark to an image',
        'Place your name, brand, shop logo or a word such as Sample or Draft across a photo or design before sharing it online. A visible watermark helps viewers recognise the source when an image is reposted and can discourage casual reuse of product photos, artwork and portfolio samples.',
        'Watermarking runs in your browser and the image is not uploaded. Keep a clean original without the mark for printing, clients and future edits.'),
      s('Protection has honest limits',
        'A watermark is a deterrent, not complete copyright protection: marks can be cropped out, covered or edited away, especially in a corner. A large central mark is harder to remove but can spoil the viewing experience and hide product detail. Use a semi-transparent mark, repeat it only where needed, and keep original files and dates as your stronger record of ownership.'),
    ],
    ur: [
      s('تصویر پر واٹر مارک لگائیں',
        'آن لائن بھیجنے سے پہلے تصویر یا ڈیزائن پر اپنا نام، لوگو یا نمونہ جیسا لفظ لگائیں تاکہ دوبارہ اشاعت میں ماخذ پہچانا جا سکے۔ تصویر براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔ صاف اصل کاپی رکھیں۔',
        'واٹر مارک مکمل حفاظت نہیں، کونے والا نشان کاٹا جا سکتا ہے۔ بڑا مرکزی نشان تصویر خراب کر سکتا ہے، اس لیے ہلکا اور مناسب نشان استعمال کریں۔'),
    ],
  },
  'meme-maker': {
    en: [
      s('Make a meme from your own image and caption',
        'Add bold top and bottom text to a photo, screenshot or reaction image and download a shareable meme for friends, class groups or social media. Adjust the wording until the joke lands quickly, because a meme is usually read in a second while scrolling.',
        'Your image and caption are processed in your browser and are not uploaded, so private photos stay private until you choose to share the finished meme yourself.'),
      s('Make it readable and fair',
        'Short text in a clear font with strong contrast works best; long sentences shrink until nobody can read them on a phone. Check spelling, names and cropped faces before posting. Use images you have the right to share, avoid mocking private people or spreading a false claim as a joke, and remember that a screenshot can travel far beyond the group it was made for.'),
    ],
    ur: [
      s('اپنی تصویر سے میم بنائیں',
        'تصویر یا اسکرین شاٹ پر اوپر نیچے نمایاں متن لگا کر دوستوں اور سوشل میڈیا کے لیے میم ڈاؤن لوڈ کریں۔ مختصر اور واضح جملہ موبائل پر جلدی پڑھا جاتا ہے۔ تصویر براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'ہجے اور نام دیکھ کر بھیجیں۔ ایسی تصویر استعمال کریں جسے بانٹنے کا حق ہو، نجی لوگوں کا مذاق یا جھوٹی بات پھیلانے سے بچیں۔'),
    ],
  },
  'image-blur-tool': {
    en: [
      s('Blur faces, plates and private details in a photo',
        'Soften a selected area or the whole image before sharing a screenshot, street photo, document image or class picture. Blurring can hide a face, vehicle number plate, address, phone number or account detail while keeping the rest of the image useful for explanation or reporting a problem.',
        'Blurring happens in your browser and the original photo is not uploaded. Download the blurred copy, zoom in, and confirm every sensitive detail is unreadable before posting or sending it.'),
      s('Blur strongly enough',
        'A light blur can sometimes be sharpened or guessed, especially for short numbers and familiar faces, so use a strong blur or cover the area completely for identity numbers, passwords, OTPs and financial details. Check reflections, backgrounds, file names and other copies of the same image too. Blurring the picture does not remove location metadata by itself; use the metadata remover as well when sharing publicly.'),
    ],
    ur: [
      s('تصویر میں چہرہ یا نجی تفصیل دھندلی کریں',
        'اسکرین شاٹ یا تصویر بانٹنے سے پہلے چہرہ، نمبر پلیٹ، پتہ یا فون نمبر دھندلا کریں تاکہ باقی تصویر استعمال کے قابل رہے۔ یہ کام براؤزر میں ہوتا ہے، اصل تصویر اپلوڈ نہیں ہوتی۔',
        'ہلکی دھندلاہٹ سے نمبر اندازہ ہو سکتا ہے، اس لیے شناختی نمبر اور پاس ورڈ مضبوطی سے چھپائیں۔ پس منظر بھی دیکھیں اور مقام کی معلومات الگ سے ختم کریں۔'),
    ],
  },
  'image-grayscale-converter': {
    en: [
      s('Turn a colour photo into black and white',
        'Convert a portrait, product shot, scanned page or design image to grayscale for a classic look, uniform documents, photocopy-friendly pages or a calmer social media aesthetic. Removing colour can also emphasise light, shadow, texture and expression that colour sometimes distracts from.',
        'Conversion runs in your browser and the photo is not uploaded. Save the grayscale copy separately and keep the colour original for printing, forms or later editing.'),
      s('Check contrast after converting',
        'Colours that looked distinct can become nearly identical shades of grey, so charts, uniforms, warning signs and highlighted text may lose meaning. Skin tones and pale backgrounds can also merge. Adjust brightness or contrast if the result looks flat, and do not submit a grayscale image where a portal, employer or office specifically requires a colour photograph or colour document copy.'),
    ],
    ur: [
      s('رنگین تصویر سیاہ سفید کریں',
        'تصویر، اسکین یا ڈیزائن کو گرے اسکیل میں بدل کر کلاسیکی انداز، یکساں دستاویز یا فوٹو کاپی کے قابل صفحہ بنائیں۔ تبدیلی براؤزر میں ہوتی ہے، تصویر اپلوڈ نہیں ہوتی۔ رنگین اصل کاپی رکھیں۔',
        'مختلف رنگ ایک جیسی سرمئی رنگت بن سکتے ہیں، اس لیے چارٹ اور نمایاں متن دیکھیں۔ جہاں رنگین تصویر لازم ہو وہاں سیاہ سفید کاپی جمع نہ کریں۔'),
    ],
  },
  'image-collage-maker': {
    en: [
      s('Combine several photos into one collage',
        'Arrange family pictures, product angles, before-and-after shots, event highlights or study diagrams into a single image for sharing, printing or posting. A collage tells a small story at a glance and avoids sending many separate files to a group or customer.',
        'Photos are combined in your browser and are not uploaded, so personal albums and customer product images remain on your device. Download the finished collage and check it at phone size before sharing.'),
      s('Layout, quality and privacy checks',
        'Images with very different shapes may be cropped by the chosen grid, so keep faces and important text away from cell edges. A collage exported too small will look blurry when zoomed, while a very large one may be slow to send. Before posting, check every photo in the grid for bystanders, number plates, addresses and documents that should not be public.'),
    ],
    ur: [
      s('کئی تصویروں کا کولاج بنائیں',
        'خاندانی تصویریں، چیز کے مختلف رخ یا تقریب کی جھلکیاں ایک تصویر میں جوڑ کر بانٹیں یا پرنٹ کریں، تاکہ الگ الگ فائلیں نہ بھیجنی پڑیں۔ تصویریں براؤزر میں رہتی ہیں، اپلوڈ نہیں ہوتیں۔',
        'مختلف شکل کی تصویریں خانے میں کٹ سکتی ہیں، چہرے اور متن کنارے سے دور رکھیں۔ اشاعت سے پہلے نمبر پلیٹ، پتہ اور نجی دستاویز ہر تصویر میں دیکھیں۔'),
    ],
  },
  'image-metadata-remover': {
    en: [
      s('Remove EXIF location and camera data from a photo',
        'Strip embedded metadata such as GPS location, device model, date and time, and editing software details before posting a photo publicly or sending it to strangers. The visible picture stays the same, but hidden information that could reveal where and when it was taken is removed from the downloaded copy.',
        'Removal runs in your browser and the photo is not uploaded. Keep your original privately if you want the date and location history for your own album.'),
      s('What metadata removal cannot do',
        'It does not blur faces, plates, landmarks, reflections or signs visible in the image itself, and it cannot recall copies already shared elsewhere. Some apps and platforms strip metadata automatically, while others preserve parts of it, so removing it yourself is the controlled option. After downloading, you can verify the cleaned file with a metadata viewer and still review the picture content before posting.'),
    ],
    ur: [
      s('تصویر سے مقام اور کیمرہ معلومات ختم کریں',
        'عوامی اشاعت سے پہلے تصویر میں چھپی GPS مقام، آلے، تاریخ اور وقت کی معلومات ختم کریں۔ نظر آنے والی تصویر وہی رہتی ہے مگر جگہ اور وقت کا سراغ کم ہو جاتا ہے۔ تصویر براؤزر میں رہتی ہے، اپلوڈ نہیں ہوتی۔',
        'یہ چہرہ، نمبر پلیٹ یا نظر آنے والے نشان نہیں چھپاتا اور پہلے بانٹی گئی کاپیاں واپس نہیں لاتا۔ اشاعت سے پہلے تصویر کا مواد بھی خود دیکھیں۔'),
    ],
  },

  // DEC-146 content batch B (F-19/F-40): unique EN+UR.
'image-colour-picker': {
    en: [
      s('Pick the exact colour from any image',
        'Open a photo, screenshot or logo and click or tap any point to read its colour as HEX, RGB and HSL values you can copy into a website, design tool or document. It is handy for matching a brand colour from a logo, copying a shade from a poster, or checking what colour a button in a screenshot really is.',
        'The image is read in your browser and never uploaded, so screenshots containing private chats, documents or client work stay on your device.'),
      s('Why the picked colour can differ slightly',
        'JPEG compression blends neighbouring pixels, so a colour sampled from a JPG may be a few values away from the original design colour; a PNG logo usually gives a cleaner reading. Anti-aliased edges also contain in-between shades, so sample from the middle of a solid area, not the border. Screen brightness and colour profiles affect what you see, but the copied HEX value is the stored pixel value.',
        'For print work, remember that screen RGB colours do not map exactly to CMYK ink, so confirm important brand colours with a print proof.'),
    ],
    ur: [
      s('تصویر سے اصل رنگ معلوم کریں',
        'کوئی تصویر، اسکرین شاٹ یا لوگو کھولیں اور کسی بھی جگہ کلک کریں، رنگ کی HEX، RGB اور HSL قدریں مل جائیں گی جو ویب سائٹ یا ڈیزائن میں استعمال ہو سکتی ہیں۔ تصویر براؤزر میں پڑھی جاتی ہے، اپلوڈ نہیں ہوتی، اس لیے نجی اسکرین شاٹ محفوظ رہتے ہیں۔'),
      s('معمولی فرق کی وجہ',
        'JPG کمپریشن قریبی پکسلز ملا دیتی ہے اس لیے رنگ اصل سے تھوڑا مختلف ہو سکتا ہے؛ PNG لوگو سے زیادہ صاف نتیجہ ملتا ہے۔ کناروں کی بجائے رنگ کے درمیان سے نمونہ لیں۔'),
    ],
  },
  'jpg-to-png-converter': {
    en: [
      s('Convert JPG to PNG in your browser',
        'Choose a JPG or JPEG photo and download the same picture as a PNG file. PNG is useful when a form, editor or website asks for PNG specifically, or when you plan further editing and want to avoid adding more JPEG compression damage with every save.',
        'Conversion runs locally in your browser; the photo is not uploaded to any server, which keeps personal and ID photos private.'),
      s('What PNG conversion does and does not do',
        'PNG is lossless from this point onward, but it cannot restore detail that JPEG compression already removed — a blurry or blocky JPG stays blurry as PNG. The PNG file is usually much larger than the JPG, sometimes several times bigger for photos, so it is a poor choice when a portal has a strict KB limit. JPG has no transparency, so the converted PNG will not gain a transparent background; removing a background needs a background-remover tool.',
        'Keep the original JPG as well, because it remains the smaller file for sharing and uploads.'),
    ],
    ur: [
      s('JPG کو PNG میں بدلیں',
        'JPG تصویر منتخب کریں اور وہی تصویر PNG فائل کے طور پر ڈاؤن لوڈ کریں۔ جب کوئی فارم یا ایڈیٹر خاص طور پر PNG مانگے یا مزید ایڈیٹنگ کرنی ہو تو یہ مفید ہے۔ تبدیلی براؤزر میں ہوتی ہے، تصویر اپلوڈ نہیں ہوتی۔'),
      s('حدود',
        'PNG آگے کے لیے بغیر نقصان کے ہے مگر JPG میں پہلے سے ختم شدہ تفصیل واپس نہیں لا سکتا۔ PNG فائل عام طور پر کہیں بڑی ہوتی ہے اور شفاف پس منظر بھی خود نہیں بنتا۔ اصل JPG بھی اپنے پاس رکھیں۔'),
    ],
  },
  'png-to-jpg-converter': {
    en: [
      s('Convert PNG to a smaller JPG',
        'Choose a PNG image and download it as JPG, usually at a fraction of the original file size. This suits photo uploads, email attachments and websites where a large PNG would load slowly or exceed a size limit, while JPG quality is more than good enough for photographs.',
        'The file is converted in your browser and never uploaded, so screenshots and personal images stay private.'),
      s('Transparency and quality loss',
        'JPG does not support transparency. Any transparent area in your PNG is flattened onto a solid background, normally white, so a logo designed for a dark background may look wrong after conversion — check the result before using it. JPG compression is also lossy: sharp text, line art and flat graphics can develop fuzzy edges, where PNG usually stays cleaner.',
        'For photos the trade-off is normally worth it; for logos, icons and screenshots with small text, keep PNG unless size is the problem. Always keep the original PNG.'),
    ],
    ur: [
      s('PNG کو چھوٹی JPG میں بدلیں',
        'PNG تصویر منتخب کریں اور JPG کے طور پر ڈاؤن لوڈ کریں، فائل عام طور پر کافی چھوٹی ہو جاتی ہے۔ فوٹو اپلوڈ، ای میل اور ویب سائٹ کے لیے مفید ہے۔ تبدیلی براؤزر میں ہوتی ہے، تصویر اپلوڈ نہیں ہوتی۔'),
      s('شفافیت اور کوالٹی',
        'JPG میں شفافیت نہیں ہوتی، شفاف حصہ عام طور پر سفید پس منظر بن جاتا ہے، اس لیے لوگو استعمال سے پہلے چیک کریں۔ باریک متن اور لائنوں کے کنارے بھی دھندلے ہو سکتے ہیں۔ اصل PNG ہمیشہ اپنے پاس رکھیں۔'),
    ],
  },
  'webp-to-jpg-converter': {
    en: [
      s('Open WebP images everywhere as JPG',
        'WebP is common on websites but still refused by some editors, forms and older software. Choose a WebP file and download it as a widely supported JPG that opens in almost any app, prints normally and uploads to portals that only accept JPG.',
        'Conversion happens in your browser; nothing is uploaded, so personal photos saved from websites stay on your device.'),
      s('Animation, transparency and quality',
        'An animated WebP becomes a single still JPG — the animation is lost, so use a video or GIF tool if movement matters. Transparency is flattened onto a solid background because JPG cannot store it. Re-encoding to JPG is lossy, so fine detail may soften slightly; for most photos the difference is invisible, but keep the original WebP if you may need the best quality or the transparent version later.',
        'If the destination accepts WebP, there is no benefit in converting: WebP is usually smaller at the same quality.'),
    ],
    ur: [
      s('WebP کو JPG میں بدلیں',
        'WebP ویب سائٹس پر عام ہے مگر کچھ ایڈیٹرز اور فارم اسے قبول نہیں کرتے۔ WebP فائل منتخب کریں اور JPG ڈاؤن لوڈ کریں جو تقریباً ہر ایپ میں کھلتی ہے۔ تبدیلی براؤزر میں ہوتی ہے، کچھ اپلوڈ نہیں ہوتا۔'),
      s('اینیمیشن اور شفافیت',
        'متحرک WebP ایک ساکن JPG بن جائے گی، اینیمیشن ختم ہو جائے گی۔ شفاف حصہ ٹھوس پس منظر میں بدل جاتا ہے اور کوالٹی میں معمولی کمی آ سکتی ہے، اس لیے اصل WebP فائل اپنے پاس رکھیں۔'),
    ],
  },
  'webp-converter': {
    en: [
      s('Convert images to and from WebP',
        'Turn JPG or PNG images into WebP for smaller web files, or convert WebP back to JPG or PNG for software that cannot open it. WebP typically makes photos noticeably smaller than JPG at similar visual quality, which helps pages load faster, especially on mobile data.',
        'Files are processed in your browser and never uploaded, so client images and personal photos remain private.'),
      s('Choosing the right direction and format',
        'Convert to WebP for websites and sharing where the receiver supports it; convert from WebP when a form, printer or older editor demands JPG or PNG. Lossy WebP discards some detail like JPG, while lossless WebP suits graphics but gives bigger files. Transparency survives in WebP and PNG but is flattened in JPG, and animation does not survive conversion to a still format.',
        'Repeatedly converting between lossy formats degrades quality each time, so always convert from the original file, not from an already converted copy.'),
      s('Example',
        'Example: a product photo for an online shop converts to WebP to load faster, while the same file becomes JPG when a marketplace upload form rejects WebP.'),
    ],
    ur: [
      s('WebP میں اور WebP سے تبدیلی',
        'JPG یا PNG کو WebP بنا کر ویب کے لیے فائل چھوٹی کریں، یا WebP کو واپس JPG/PNG میں بدلیں جب سافٹ ویئر اسے نہ کھولے۔ WebP عام طور پر اسی کوالٹی پر JPG سے چھوٹی ہوتی ہے۔ فائلیں براؤزر میں پروسیس ہوتی ہیں، اپلوڈ نہیں ہوتیں۔'),
      s('درست انتخاب',
        'شفافیت WebP اور PNG میں رہتی ہے، JPG میں ختم ہو جاتی ہے، اور اینیمیشن ساکن فارمیٹ میں نہیں بچتی۔ بار بار تبدیلی کوالٹی گھٹاتی ہے، اس لیے ہمیشہ اصل فائل سے تبدیل کریں۔'),
    ],
  },
  'svg-converter': {
    en: [
      s('Convert SVG logos and icons to usable images',
        'SVG is a vector format that scales without blurring, ideal for logos and icons, but many forms, social platforms and office tools want PNG or JPG instead. This converter renders your SVG at the size you choose and downloads a standard image you can upload anywhere.',
        'The file is processed in your browser and not uploaded, so unreleased logos and client artwork stay private.'),
      s('Size, transparency and the reverse direction',
        'Because SVG scales cleanly, export larger than you need — a PNG exported too small will blur when stretched, and enlarging it later cannot recover the sharpness. PNG keeps transparent backgrounds; JPG flattens them onto a solid colour. Going the other way, tracing a photo into SVG does not recreate true editable vector artwork: photos become heavy, messy shapes, though simple flat logos trace reasonably well.',
        'Keep the original SVG as your master file; every PNG or JPG is just a fixed-size copy of it.'),
      s('Example',
        'Example: export a logo at 1024 pixels wide for a presentation slide, even if it will display at 300, so it stays crisp on high-resolution screens.'),
    ],
    ur: [
      s('SVG لوگو کو قابل استعمال تصویر بنائیں',
        'SVG ویکٹر فارمیٹ ہے جو بڑا کرنے پر دھندلا نہیں ہوتا، مگر بہت سے فارم اور پلیٹ فارم PNG یا JPG مانگتے ہیں۔ یہ ٹول آپ کے منتخب سائز پر تصویر بنا کر ڈاؤن لوڈ دیتا ہے۔ فائل براؤزر میں پروسیس ہوتی ہے، اپلوڈ نہیں ہوتی۔'),
      s('سائز اور شفافیت',
        'ضرورت سے بڑا سائز نکالیں، چھوٹی PNG بعد میں بڑی کرنے پر دھندلی ہوگی۔ PNG میں شفافیت رہتی ہے، JPG میں ختم ہو جاتی ہے۔ تصویر کو SVG بنانا اصل ویکٹر آرٹ واپس نہیں لاتا۔ اصل SVG ہمیشہ محفوظ رکھیں۔'),
    ],
  },
  'image-upscaler': {
    en: [
      s('Enlarge an image to bigger dimensions',
        'Choose a small image and download a version with larger pixel dimensions, for example doubling width and height so it fills a bigger space on a page, slide or print layout without the receiving software stretching it crudely.',
        'Enlarging happens in your browser; the image is never uploaded, so personal photos stay on your device.'),
      s('Honest limit: bigger pixels, not recovered detail',
        'This tool enlarges the pixels that already exist using interpolation — it does not use AI detail recovery and cannot invent detail that was never captured. A small, soft photo becomes a larger, soft photo; text that was unreadable stays unreadable, only bigger. Edges may look smoother than a crude stretch, but sharpness, faces and fine patterns will not genuinely improve, and the file size grows.',
        'If quality matters, find the original larger photo. Upscaling helps mainly when a system demands minimum dimensions, not when you need real clarity.'),
      s('Example',
        'Example: a 400-pixel image that a portal insists must be at least 800 pixels wide can meet the dimension rule here, even though its real sharpness is unchanged.'),
    ],
    ur: [
      s('تصویر کے ابعاد بڑے کریں',
        'چھوٹی تصویر منتخب کریں اور بڑے پکسل ابعاد والی کاپی ڈاؤن لوڈ کریں، مثلاً چوڑائی اور اونچائی دوگنی، تاکہ وہ صفحے یا سلائیڈ میں بڑی جگہ بھر سکے۔ یہ کام براؤزر میں ہوتا ہے، تصویر اپلوڈ نہیں ہوتی۔'),
      s('اصل حد',
        'یہ ٹول موجودہ پکسلز کو بڑا کرتا ہے، مصنوعی ذہانت سے کھوئی تفصیل واپس نہیں لاتا۔ دھندلی تصویر بڑی ہو کر بھی دھندلی رہے گی اور فائل کا سائز بڑھ جائے گا۔ اصل بڑی تصویر مل جائے تو وہی بہتر ہے۔'),
    ],
  },
  'image-enhancer': {
    en: [
      s('Brighten, sharpen and clean up a photo',
        'Adjust brightness, contrast, saturation and sharpness to rescue a dull, dark or flat-looking photo — a product picture taken indoors, a scanned document that looks grey, or a screenshot that needs more punch before sharing.',
        'Adjustments are applied in your browser and the photo is not uploaded, so family pictures and documents stay private.'),
      s('What enhancement can and cannot fix',
        'These are classic image adjustments, not AI restoration. They can rebalance light and colour, but they cannot remove motion blur, fix a badly out-of-focus shot, or recover a face lost in darkness and noise. Pushing sliders too far creates harsh contrast, oversaturated colours, visible noise and white halos around edges, so small changes usually look best.',
        'Work on a copy and keep the original. If the photo is for an official form, avoid heavy enhancement: portals expect a natural, recognisable image, and over-processing can cause rejection.'),
      s('Example',
        'Example: raise brightness slightly and add a touch of contrast to an indoor product photo, then compare side by side before saving the enhanced copy.'),
    ],
    ur: [
      s('تصویر روشن اور صاف کریں',
        'روشنی، کنٹراسٹ، رنگ اور تیزی ایڈجسٹ کر کے مدھم یا تاریک تصویر بہتر بنائیں، مثلاً گھر کے اندر لی گئی پروڈکٹ تصویر یا سرمئی اسکین۔ تبدیلیاں براؤزر میں ہوتی ہیں، تصویر اپلوڈ نہیں ہوتی۔'),
      s('کیا ٹھیک نہیں ہو سکتا',
        'یہ عام ایڈجسٹمنٹ ہے، مصنوعی ذہانت سے بحالی نہیں۔ حرکت کا دھندلا پن یا فوکس سے باہر تصویر ٹھیک نہیں ہوگی، اور زیادہ ایڈجسٹمنٹ سے رنگ خراب اور شور بڑھ سکتا ہے۔ اصل فائل رکھیں اور سرکاری فارم کے لیے تصویر قدرتی رکھیں۔'),
    ],
  },
  'qr-code-scanner': {
    en: [
      s('Scan a QR code with your camera or an image',
        'Point your camera at a QR code, or open a saved image or screenshot containing one, and the scanner reads the text or link inside it. Use it for payment codes, Wi-Fi codes, menu codes, event tickets and codes printed on documents when your phone camera app does not offer scanning.',
        'Decoding happens in your browser. Camera access is used only while you scan, and images you open are not uploaded.'),
      s('Safety and scanning tips',
        'A QR code can hide any link, including fake bank, prize or login pages, so read the decoded address carefully before opening it — especially codes stuck over genuine ones in public places. For a clean scan, hold the code flat, fill most of the frame, avoid glare, and increase screen brightness when scanning from another screen. Damaged, tiny or low-contrast codes may not decode at all.',
        'If the camera is blocked, allow camera permission for this site in your browser settings, or use the image option instead.'),
    ],
    ur: [
      s('کیمرے یا تصویر سے QR کوڈ اسکین کریں',
        'کیمرہ QR کوڈ کی طرف کریں یا کوڈ والی محفوظ تصویر کھولیں، اسکینر اندر موجود متن یا لنک پڑھ دے گا۔ ادائیگی، وائی فائی، مینیو اور ٹکٹ کے کوڈز کے لیے مفید ہے۔ ڈی کوڈنگ براؤزر میں ہوتی ہے، تصاویر اپلوڈ نہیں ہوتیں۔'),
      s('حفاظت اور مشورے',
        'QR کوڈ میں جعلی بینک یا لاگ اِن لنک بھی چھپا ہو سکتا ہے، اس لیے لنک کھولنے سے پہلے پتہ غور سے پڑھیں۔ کوڈ سیدھا رکھیں، چمک سے بچیں اور اسکرین کی روشنی بڑھائیں۔ خراب یا بہت چھوٹا کوڈ شاید نہ پڑھا جائے۔'),
    ],
  },
  'id-photo-maker': {
    en: [
      s('Make a passport-style ID photo at home',
        'Upload-free in your browser: choose a clear front-facing photo, crop it to the head-and-shoulders framing ID photos require, set the background, and download a correctly sized image — or a printable sheet with multiple copies — for passports, CNIC-related forms, admissions and job applications.',
        'Your photo never leaves the device, which is the safe way to handle identity pictures.'),
      s('Requirements differ — verify before submitting',
        'Every authority sets its own rules for size, background colour, head position, glasses, head coverings and how recent the photo must be, and these rules change. A photo that passes one portal can be rejected by another, so compare your result with the current official instructions before submitting or printing. Use daylight, a plain background and a neutral expression; heavy filters or beauty mode can cause rejection.',
        'This tool prepares the photo; it cannot guarantee acceptance by NADRA, a passport office or any other authority.'),
      s('Example',
        'Example: take the photo facing a window in daylight, keep your head centred with space above it, and only then crop to the required size here.'),
    ],
    ur: [
      s('گھر پر شناختی تصویر بنائیں',
        'سامنے کی طرف دیکھتی صاف تصویر منتخب کریں، سر اور کندھوں کی مناسب کراپ کریں، پس منظر منتخب کریں اور درست سائز کی تصویر یا پرنٹ کے لیے شیٹ ڈاؤن لوڈ کریں۔ تصویر آلے سے باہر نہیں جاتی، شناختی تصویر کے لیے یہی محفوظ طریقہ ہے۔'),
      s('شرائط تصدیق کریں',
        'ہر ادارے کے سائز، پس منظر اور انداز کے اصول الگ ہوتے ہیں اور بدل بھی سکتے ہیں، اس لیے جمع کرانے سے پہلے موجودہ سرکاری ہدایات سے موازنہ کریں۔ دن کی روشنی اور سادہ پس منظر استعمال کریں، فلٹر سے بچیں۔ قبولیت کی ضمانت یہ ٹول نہیں دے سکتا۔'),
    ],
  },
  'image-background-changer': {
    en: [
      s('Replace a photo background with a new colour or scene',
        'Choose a photo and swap its background for a plain colour — white or blue for ID and form photos, a brand colour for product shots — or a cleaner backdrop for profile pictures and listings, without installing photo-editing software.',
        'Processing runs in your browser and the image is not uploaded, so personal and product photos stay private.'),
      s('Edge quality and honest limits',
        'Automatic background detection works best when the subject stands out clearly from a plain, contrasting background. Busy scenes, hair strands, transparent objects, shadows and clothing close in colour to the background can produce rough edges, missing pieces or a visible halo. Zoom in and inspect the outline before using the result officially; retaking the photo against a plain wall usually beats fixing a messy cut-out.',
        'For official ID photos, confirm the required background colour first — the wrong shade is a common reason for rejection.'),
      s('Example',
        'Example: a seller photographing shoes against a cluttered room gets a cleaner listing image on white, provided the shoe edges contrast with the original background.'),
    ],
    ur: [
      s('تصویر کا پس منظر بدلیں',
        'تصویر منتخب کریں اور پس منظر سادہ رنگ سے بدل دیں — شناختی تصویر کے لیے سفید یا نیلا، پروڈکٹ کے لیے برانڈ رنگ — بغیر کوئی سافٹ ویئر انسٹال کیے۔ پروسیسنگ براؤزر میں ہوتی ہے، تصویر اپلوڈ نہیں ہوتی۔'),
      s('کناروں کی کوالٹی',
        'سادہ اور مختلف رنگ کے پس منظر پر نتیجہ بہتر آتا ہے۔ بال، شفاف چیزیں، سائے اور پس منظر جیسے رنگ کے کپڑے کنارے خراب کر سکتے ہیں۔ استعمال سے پہلے کنارے بڑا کر کے دیکھیں اور سرکاری تصویر کے لیے مطلوبہ رنگ پہلے تصدیق کریں۔'),
    ],
  },
  'word-to-pdf-converter': {
    en: [
      s('Turn a Word document into a shareable PDF',
        'Choose a DOC or DOCX file and download it as PDF, so the layout looks the same on every device and the receiver cannot accidentally edit your text. It suits assignments, CVs, letters and quotations that must arrive exactly as you formatted them.',
        'Conversion runs in your browser; the document is not uploaded, so contracts and personal letters stay private.'),
      s('Layout differences to check',
        'Browser conversion is not Microsoft Word itself. Complex tables, text boxes, headers, footnotes, unusual fonts and precisely positioned images may shift, wrap differently or substitute a similar font. Simple documents — essays, letters, standard CVs — usually convert cleanly, but always open the PDF and page through it before sending, especially if page count or a signature block matters.',
        'Keep the original Word file for future edits; editing the PDF afterwards is far more limited. Password-protected documents must be unlocked first.'),
      s('Example',
        'Example: an assignment with a title page, headings and a references list converts well, while a heavily designed brochure deserves a careful page-by-page check.'),
    ],
    ur: [
      s('ورڈ دستاویز کو PDF بنائیں',
        'DOC یا DOCX فائل منتخب کریں اور PDF ڈاؤن لوڈ کریں تاکہ ترتیب ہر آلے پر ایک جیسی رہے اور متن غلطی سے تبدیل نہ ہو۔ اسائنمنٹ، CV اور خطوط کے لیے مفید ہے۔ تبدیلی براؤزر میں ہوتی ہے، دستاویز اپلوڈ نہیں ہوتی۔'),
      s('ترتیب چیک کریں',
        'براؤزر کی تبدیلی اصل مائیکروسافٹ ورڈ جیسی نہیں ہوتی۔ پیچیدہ جدول، خاص فونٹ اور تصویروں کی جگہ بدل سکتی ہے، اس لیے بھیجنے سے پہلے PDF کھول کر ہر صفحہ دیکھیں۔ اصل ورڈ فائل آئندہ تبدیلی کے لیے رکھیں۔'),
    ],
  },
  'excel-to-pdf-converter': {
    en: [
      s('Convert a spreadsheet to PDF for sharing',
        'Choose an XLS or XLSX file and download it as PDF, so marks sheets, price lists, budgets and reports can be read by anyone without Excel, and numbers cannot be changed accidentally by the receiver.',
        'The spreadsheet is processed in your browser and never uploaded, which matters for salary sheets, accounts and student records.'),
      s('What may not carry over',
        'A PDF is a snapshot: formulas become their calculated values, and editing, filtering and sorting are gone. Wide sheets may be scaled down or split across pages, charts and conditional formatting can render differently, and hidden rows, comments or extra sheets may not appear as you expect. Check every page of the PDF, particularly totals and column headings, before sending it to an office or client.',
        'Keep the original spreadsheet — it remains the only version where figures can be corrected and recalculated.'),
      s('Example',
        'Example: a monthly expense sheet becomes a tidy PDF for a manager, while the original spreadsheet stays with you for next month and its formulas keep working.'),
    ],
    ur: [
      s('اسپریڈ شیٹ کو PDF بنائیں',
        'XLS یا XLSX فائل منتخب کریں اور PDF ڈاؤن لوڈ کریں تاکہ نمبر شیٹ، قیمتوں کی فہرست اور رپورٹ بغیر ایکسل کے بھی پڑھی جا سکے اور اعداد غلطی سے نہ بدلیں۔ فائل براؤزر میں پروسیس ہوتی ہے، اپلوڈ نہیں ہوتی۔'),
      s('کیا منتقل نہیں ہوتا',
        'PDF ایک ساکن کاپی ہے: فارمولے اپنی قدر بن جاتے ہیں اور ایڈیٹنگ ختم ہو جاتی ہے۔ چوڑی شیٹ چھوٹی یا کئی صفحات میں بٹ سکتی ہے اور چارٹ مختلف نظر آ سکتے ہیں۔ بھیجنے سے پہلے ہر صفحہ اور مجموعے چیک کریں، اصل فائل اپنے پاس رکھیں۔'),
    ],
  },
  'powerpoint-to-pdf-converter': {
    en: [
      s('Convert slides to PDF for easy sharing',
        'Choose a PPT or PPTX presentation and download it as PDF, one slide per page, so students, clients and colleagues can read it on any device without PowerPoint, and your fonts and layout stay fixed.',
        'Conversion happens in your browser; the presentation is not uploaded, so unpublished business and class material stays private.'),
      s('Animations and media do not survive',
        'PDF is static: slide transitions, animations, embedded video and audio, and clickable triggers are lost, and builds that reveal bullet points step by step collapse into their final state. Unusual fonts may be substituted and precisely placed shapes can shift slightly, so page through the PDF before a class or meeting. Speaker notes are not part of the slide pages unless the tool offers that option.',
        'Keep the original presentation for presenting and editing; the PDF is the handout and archive copy.'),
      s('Example',
        'Example: lecture slides become a PDF students can annotate on tablets, while you keep presenting from the original file with its animations intact.'),
    ],
    ur: [
      s('سلائیڈز کو PDF بنائیں',
        'PPT یا PPTX پریزنٹیشن منتخب کریں اور PDF ڈاؤن لوڈ کریں، ہر صفحے پر ایک سلائیڈ، تاکہ طلبہ اور ساتھی بغیر پاورپوائنٹ کے کسی بھی آلے پر پڑھ سکیں۔ تبدیلی براؤزر میں ہوتی ہے، فائل اپلوڈ نہیں ہوتی۔'),
      s('اینیمیشن ختم ہو جاتی ہے',
        'PDF ساکن ہوتی ہے: ٹرانزیشن، اینیمیشن، ویڈیو اور آڈیو ختم ہو جاتے ہیں اور مرحلہ وار نکات آخری حالت میں نظر آتے ہیں۔ خاص فونٹ بدل سکتے ہیں، اس لیے کلاس یا میٹنگ سے پہلے PDF دیکھ لیں۔ اصل پریزنٹیشن اپنے پاس رکھیں۔'),
    ],
  },
  'pdf-to-text-converter': {
    en: [
      s('Extract readable text from a PDF',
        'Choose a PDF and pull out its text so you can copy it into notes, search it, quote it in an assignment, or feed it into another tool. It works on reports, e-books, question papers and documents exported from Word or similar software.',
        'Extraction runs in your browser; the PDF is not uploaded, so contracts, results and personal documents stay private.'),
      s('Scanned pages and layout limits',
        'Only real, selectable text can be extracted. A scanned page is just a picture, so it yields little or no text — that needs OCR instead. Multi-column layouts, tables, headers and footers may come out in a jumbled order, and line breaks often appear mid-sentence, so the result needs a quick clean-up before formal use. Password-protected PDFs must be unlocked first.',
        'For a quick check, try selecting text in the PDF with your mouse: if nothing highlights, extraction will be empty.'),
      s('Example',
        'Example: extract a question paper to build a revision list, then search the text for repeated topics instead of rereading every page manually.'),
    ],
    ur: [
      s('PDF سے متن نکالیں',
        'PDF منتخب کریں اور اس کا متن نکال کر نوٹس، تلاش یا اسائنمنٹ میں استعمال کریں۔ رپورٹ، ای بک اور سوالیہ پرچوں پر کام کرتا ہے۔ یہ عمل براؤزر میں ہوتا ہے، PDF اپلوڈ نہیں ہوتی۔'),
      s('اسکین شدہ صفحات کی حد',
        'صرف اصل قابل انتخاب متن نکلتا ہے۔ اسکین شدہ صفحہ تصویر ہوتا ہے، اس کے لیے OCR چاہیے۔ کالم اور جدول کی ترتیب بگڑ سکتی ہے، اس لیے رسمی استعمال سے پہلے متن صاف کر لیں۔ پاس ورڈ والی PDF پہلے کھولنی پڑے گی۔'),
    ],
  },
  'text-to-pdf-converter': {
    en: [
      s('Turn plain text into a clean PDF',
        'Paste or type text — notes, an essay draft, a letter, a list — and download it as a neatly paginated PDF that opens identically everywhere and is easy to print or submit where a PDF attachment is required.',
        'The PDF is generated in your browser; your text is not sent to a server, so private notes and drafts stay on your device.'),
      s('Formatting is deliberately simple',
        'Plain text carries no fonts, bold, tables or images, so the output uses a standard readable layout with automatic page breaks. Long lines wrap, and spacing you typed with multiple spaces may collapse. Urdu and other right-to-left text should be checked in the downloaded file, as shaping and direction can vary. If you need headings, tables or a logo, prepare the document in a word processor and convert that instead.',
        'Keep your original text as well; it is far easier to edit than the finished PDF.'),
      s('Example',
        'Example: meeting notes typed in a hurry become a presentable PDF attachment, with page numbers and margins handled for you automatically.'),
    ],
    ur: [
      s('سادہ متن کو PDF بنائیں',
        'نوٹس، مضمون یا خط لکھیں یا پیسٹ کریں اور صاف ستھری PDF ڈاؤن لوڈ کریں جو ہر جگہ ایک جیسی کھلے اور پرنٹ یا جمع کرانے میں آسان ہو۔ PDF براؤزر میں بنتی ہے، متن سرور پر نہیں جاتا۔'),
      s('فارمیٹنگ سادہ ہوتی ہے',
        'سادہ متن میں فونٹ، بولڈ، جدول یا تصویر نہیں ہوتی، اس لیے نتیجہ معیاری ترتیب میں آتا ہے۔ اردو متن ڈاؤن لوڈ کر کے ضرور چیک کریں۔ سرخیوں اور جدول کے لیے ورڈ پروسیسر میں دستاویز بنا کر تبدیل کریں۔ اصل متن بھی رکھیں۔'),
    ],
  },
  'zip-creator': {
    en: [
      s('Bundle files into one ZIP archive',
        'Add documents, photos or a whole project folder and download them as a single ZIP file that is easier to email, upload or archive than dozens of loose attachments. ZIP also compresses text and documents well, though photos and videos are already compressed and shrink very little.',
        'The archive is built in your browser; your files are not uploaded, so personal documents and client work stay private.'),
      s('Practical limits',
        'There is no server limit, but your device memory sets the real ceiling: very large videos or thousands of files can stall a phone, so split huge bundles into parts. A plain ZIP is not encryption — anyone who receives it can open it, so do not treat it as protection for sensitive files. File names with unusual characters may display differently on other systems.',
        'After creating an important archive, open it once to confirm every file is inside before deleting the originals.'),
    ],
    ur: [
      s('فائلوں کو ایک ZIP میں بند کریں',
        'دستاویزات، تصاویر یا پورا پروجیکٹ فولڈر شامل کریں اور ایک ZIP فائل ڈاؤن لوڈ کریں جو ای میل یا اپلوڈ میں آسان ہو۔ متن اور دستاویزات اچھی طرح سکڑتی ہیں، تصاویر اور ویڈیو بہت کم۔ آرکائیو براؤزر میں بنتا ہے، فائلیں اپلوڈ نہیں ہوتیں۔'),
      s('عملی حدود',
        'سرور کی حد نہیں مگر آلے کی میموری اصل حد ہے؛ بہت بڑی فائلیں حصوں میں بانٹیں۔ سادہ ZIP خفیہ کاری نہیں، جسے ملے وہ کھول سکتا ہے۔ اصل فائلیں حذف کرنے سے پہلے آرکائیو کھول کر تصدیق کر لیں۔'),
    ],
  },
  'zip-extractor': {
    en: [
      s('Open a ZIP file and download its contents',
        'Choose a ZIP archive and list the files inside it, then download the ones you need — useful when a portal, teacher or client sends a bundle and your device has no unzip app installed.',
        'Extraction happens in your browser; the archive is not uploaded, so documents inside stay private.'),
      s('Passwords, nested archives and safety',
        'Password-protected ZIP files cannot be opened without the correct password, and damaged archives may list files that fail to extract. A ZIP inside a ZIP must be extracted in two steps. Treat archives from unknown senders with caution: extracted programs and scripts can carry malware, so only open executable files from sources you trust, and let your antivirus scan downloads.',
        'Very large archives are limited by device memory; if extraction stalls, try a computer or ask the sender to split the bundle.'),
      s('Example',
        'Example: a teacher sends assignment files as one ZIP; extract only the worksheet you need and leave the rest untouched inside the archive.'),
    ],
    ur: [
      s('ZIP فائل کھولیں اور مواد نکالیں',
        'ZIP آرکائیو منتخب کریں، اندر کی فائلوں کی فہرست دیکھیں اور مطلوبہ فائلیں ڈاؤن لوڈ کریں۔ جب آلے میں ان زپ ایپ نہ ہو تو یہ خاص طور پر مفید ہے۔ عمل براؤزر میں ہوتا ہے، آرکائیو اپلوڈ نہیں ہوتا۔'),
      s('پاس ورڈ اور حفاظت',
        'پاس ورڈ والی ZIP درست پاس ورڈ کے بغیر نہیں کھلے گی اور خراب آرکائیو کی فائلیں ناکام ہو سکتی ہیں۔ نامعلوم بھیجنے والے کی پروگرام فائلیں نہ کھولیں، ان میں میل ویئر ہو سکتا ہے۔ بہت بڑی فائلیں آلے کی میموری پر منحصر ہیں۔'),
    ],
  },
  'resume-builder': {
    en: [
      s('Build a focused one-to-two-page resume',
        'Fill in your contact details, summary, experience, education and skills, choose a clean layout, and download a polished resume tailored to a specific job. A resume is the short, targeted document employers in business, tech and most private-sector roles expect: strongest, most relevant points first, usually one page for early careers and two at most.',
        'Your details stay in your browser and are not uploaded, so phone numbers and work history remain private.'),
      s('Make it pass both software and humans',
        'Many companies screen resumes with applicant-tracking software, so use standard section headings, include keywords from the job advertisement honestly, and avoid putting vital text inside images or fancy graphics. Every claim must be true and provable in an interview — invented experience collapses under simple questions. Proofread names, dates and phone numbers twice; a wrong digit costs the interview.',
        'Tailor a fresh copy for each role instead of sending one generic resume everywhere.'),
      s('Example',
        'Example: applying for a support role, move customer-service experience and communication skills to the top and drop unrelated duties that dilute the match.'),
    ],
    ur: [
      s('مختصر اور مرکوز ریزیومے بنائیں',
        'رابطے کی تفصیل، خلاصہ، تجربہ، تعلیم اور مہارتیں بھریں، صاف ترتیب منتخب کریں اور کسی خاص نوکری کے لیے تیار ریزیومے ڈاؤن لوڈ کریں۔ ریزیومے مختصر ہوتا ہے، عام طور پر ایک سے دو صفحات، سب سے متعلقہ نکات پہلے۔ تفصیلات براؤزر میں رہتی ہیں، اپلوڈ نہیں ہوتیں۔'),
      s('سافٹ ویئر اور انسان دونوں کے لیے',
        'بہت سی کمپنیاں پہلے سافٹ ویئر سے چھانٹی کرتی ہیں، اس لیے معیاری سرخیاں اور اشتہار کے اصل الفاظ ایمانداری سے استعمال کریں۔ ہر دعویٰ سچا اور انٹرویو میں ثابت ہونے والا ہو۔ نام، تاریخ اور فون نمبر دو بار چیک کریں۔'),
    ],
  },
  'cv-maker': {
    en: [
      s('Build a detailed CV for academic and formal roles',
        'Create a complete curriculum vitae covering education, research, publications, teaching, projects, certifications and references. Unlike a short resume, a CV is comprehensive and grows over a career; universities, research posts, scholarships and many government or international applications ask for a CV precisely because they want the full record.',
        'Everything is assembled in your browser and not uploaded, so personal history and referee details stay private.'),
      s('CV versus resume, and accuracy',
        'Send a CV where the advertisement says CV, academic or detailed profile; send a one-to-two-page resume for most private-sector jobs, where a long CV can look unfocused. Keep entries in reverse chronological order, give exact institution names and dates, and never list a degree, publication or certificate you do not hold — academic employers verify documents. Update the CV after every course, project or job so it is ready when a deadline appears.',
        'Ask referees before naming them, and use contact details they have agreed to share.'),
    ],
    ur: [
      s('تعلیمی اور رسمی کرداروں کے لیے تفصیلی CV',
        'تعلیم، تحقیق، اشاعت، تدریس، پروجیکٹس، سرٹیفکیٹ اور حوالوں سمیت مکمل CV بنائیں۔ مختصر ریزیومے کے برعکس CV جامع ہوتا ہے اور کیریئر کے ساتھ بڑھتا ہے؛ جامعات، وظائف اور سرکاری درخواستیں یہی مانگتی ہیں۔ سب کچھ براؤزر میں بنتا ہے، اپلوڈ نہیں ہوتا۔'),
      s('CV اور ریزیومے کا فرق',
        'جہاں اشتہار CV مانگے وہاں CV بھیجیں، زیادہ تر نجی نوکریوں کے لیے ایک دو صفحات کا ریزیومے بہتر ہے۔ اداروں کے اصل نام اور درست تاریخیں لکھیں، کوئی ڈگری یا سرٹیفکیٹ جعلی نہ لکھیں کیونکہ تصدیق ہوتی ہے۔ حوالہ دینے سے پہلے اجازت لیں۔'),
    ],
  },
  'barcode-generator': {
    en: [
      s('Generate barcodes for products and labels',
        'Enter a code or text, choose a barcode type such as Code 128 for general labels or EAN-13 for retail products, and download a crisp barcode image for packaging, inventory stickers, library books, asset tags and price labels.',
        'Barcodes are generated in your browser; your product codes are not uploaded or shared.'),
      s('Getting a barcode that actually scans',
        'Scanners need contrast and quiet space: print black on white, leave clear margins on both sides, and do not stretch the image unevenly, which distorts bar widths. EAN and UPC codes have fixed lengths and a check digit, so invalid numbers are rejected or corrected — a generated code does not register your product with any retail authority; official retail barcodes come through GS1 registration. Always test-scan a printed sample with a phone or scanner before printing a full batch.',
        'For small labels, keep the encoded text short so the bars stay wide enough to read.'),
      s('Example',
        'Example: a small shop labels storage boxes with Code 128 barcodes encoding shelf numbers, then scans them during stock counts instead of typing.'),
    ],
    ur: [
      s('پروڈکٹس اور لیبل کے لیے بارکوڈ بنائیں',
        'کوڈ یا متن لکھیں، بارکوڈ کی قسم منتخب کریں جیسے عام لیبل کے لیے Code 128 یا خوردہ پروڈکٹ کے لیے EAN-13، اور پیکنگ، انوینٹری یا قیمت کے لیبل کے لیے صاف تصویر ڈاؤن لوڈ کریں۔ بارکوڈ براؤزر میں بنتا ہے، کوڈ اپلوڈ نہیں ہوتے۔'),
      s('اسکین ہونے والا بارکوڈ',
        'سفید پر کالا چھاپیں، دونوں طرف خالی جگہ چھوڑیں اور تصویر کو غیر برابر نہ کھینچیں۔ بنایا گیا کوڈ کسی ادارے میں پروڈکٹ رجسٹر نہیں کرتا؛ سرکاری خوردہ بارکوڈ GS1 سے ملتا ہے۔ پوری کھیپ چھاپنے سے پہلے نمونہ اسکین کر کے آزمائیں۔'),
    ],
  },
  'certificate-generator': {
    en: [
      s('Design certificates for courses and events',
        'Enter the recipient name, course or achievement, date and issuer, pick a template, and download a print-ready certificate for training sessions, school competitions, workshops, appreciation awards and completion ceremonies.',
        'Names and details are processed in your browser and not uploaded, so participant lists stay private.'),
      s('Accuracy and honest use',
        'Proofread every name spelling exactly as the recipient writes it — reprinting because of one wrong letter is the most common certificate mistake. A generated certificate is only as meaningful as the issuer behind it: it does not create an accredited qualification, and using templates to imitate a university, board or government certificate is forgery. For verifiable awards, add a certificate number or verification contact your organisation actually maintains.',
        'Print on good card stock or share the PDF; keep a record list of who received which certificate.'),
      s('Example',
        'Example: a training institute issues completion certificates the same day, keeping a simple register so any certificate can be verified later on request.'),
    ],
    ur: [
      s('کورس اور تقریبات کے سرٹیفکیٹ بنائیں',
        'وصول کنندہ کا نام، کورس یا کارنامہ، تاریخ اور جاری کرنے والا لکھیں، سانچہ منتخب کریں اور پرنٹ کے لیے تیار سرٹیفکیٹ ڈاؤن لوڈ کریں۔ تربیت، مقابلے اور ورکشاپ کے لیے مفید ہے۔ تفصیلات براؤزر میں رہتی ہیں، اپلوڈ نہیں ہوتیں۔'),
      s('درستگی اور ایماندارانہ استعمال',
        'ہر نام کی املا وصول کنندہ کے مطابق چیک کریں۔ بنایا گیا سرٹیفکیٹ خود کوئی تسلیم شدہ سند نہیں بناتا، اور کسی جامعہ یا سرکاری ادارے کے سرٹیفکیٹ کی نقل جعل سازی ہے۔ تصدیق کے لیے سرٹیفکیٹ نمبر شامل کریں اور وصول کنندگان کی فہرست رکھیں۔'),
    ],
  },
  'wifi-qr-code-generator': {
    en: [
      s('Let guests join Wi-Fi by scanning a code',
        'Enter your network name and password and generate a QR code that phones scan to join your Wi-Fi automatically — no spelling out a long password. Print it for a home guest room, cafe counter, office reception or classroom wall.',
        'The code is created in your browser; your Wi-Fi password is not uploaded to any server.'),
      s('Security: the password is inside the code',
        'The QR code contains your password in readable form. Anyone who photographs the printed code can extract the password and join later, so display it only where trusted people can see it, and prefer a separate guest network for customers. After changing your Wi-Fi password, old printed codes stop working and must be regenerated. Type the network name exactly, including capitals, or phones will fail to connect.',
        'Test the code with your own phone before printing it for others.'),
      s('Example',
        'Example: a cafe places the code on each table for customers, while staff devices stay on the separate private network with a different password.'),
    ],
    ur: [
      s('اسکین کر کے وائی فائی سے جڑیں',
        'نیٹ ورک کا نام اور پاس ورڈ لکھیں اور QR کوڈ بنائیں جسے اسکین کر کے مہمان وائی فائی سے جڑ جائیں، لمبا پاس ورڈ بتانے کی ضرورت نہیں۔ گھر، کیفے یا دفتر کے لیے چھاپیں۔ کوڈ براؤزر میں بنتا ہے، پاس ورڈ اپلوڈ نہیں ہوتا۔'),
      s('حفاظت',
        'QR کوڈ کے اندر پاس ورڈ پڑھنے کے قابل شکل میں ہوتا ہے؛ جو اس کی تصویر لے لے وہ بعد میں بھی جڑ سکتا ہے، اس لیے صرف قابل اعتماد جگہ لگائیں اور گاہکوں کے لیے الگ گیسٹ نیٹ ورک رکھیں۔ پاس ورڈ بدلنے پر پرانا کوڈ کام نہیں کرے گا۔'),
    ],
  },
  'vcard-qr-code-generator': {
    en: [
      s('Share your contact card by QR code',
        'Enter your name, phone, email, company and website, and generate a vCard QR code. When someone scans it, their phone offers to save you as a contact — ideal for business cards, shop counters, resumes and event badges, where typing a number by hand invites mistakes.',
        'Your details are encoded in your browser and not uploaded, so your phone number is shared only with people you show the code to.'),
      s('Keep it scannable and current',
        'Every extra field makes the QR pattern denser and harder to scan, especially printed small, so include the essentials and skip long addresses or notes. Use the full phone number with country code so it works for international contacts. A printed code cannot be edited: if your number or job changes, regenerate and reprint. Test-scan with a second phone and confirm the saved contact looks right.',
        'Remember the code is public to anyone who sees it; do not print a private number you would not hand out.'),
    ],
    ur: [
      s('QR کوڈ سے رابطہ کارڈ شیئر کریں',
        'نام، فون، ای میل، کمپنی اور ویب سائٹ لکھیں اور vCard QR کوڈ بنائیں۔ اسکین کرنے والے کے فون میں آپ کا رابطہ محفوظ کرنے کی پیشکش آئے گی۔ کاروباری کارڈ، دکان اور ایونٹ کے لیے مفید ہے۔ تفصیلات براؤزر میں کوڈ ہوتی ہیں، اپلوڈ نہیں ہوتیں۔'),
      s('آسان اسکین اور تازہ معلومات',
        'زیادہ خانے کوڈ کو گھنا اور اسکین مشکل بنا دیتے ہیں، صرف ضروری معلومات رکھیں۔ فون نمبر ملکی کوڈ سمیت لکھیں۔ چھپا کوڈ بدلا نہیں جا سکتا؛ نمبر بدلے تو نیا بنائیں۔ دوسرے فون سے اسکین کر کے آزمائیں۔'),
    ],
  },
  'whatsapp-qr-code-generator': {
    en: [
      s('Start a WhatsApp chat by scanning a code',
        'Enter a WhatsApp number and an optional pre-filled message, and generate a QR code that opens a chat with that number when scanned. Shops print it on counters and packaging, freelancers add it to profiles and invoices, and it saves customers from saving the number first.',
        'The code is generated in your browser; the number is not uploaded, and it is shared only where you display the code.'),
      s('Number format and honest expectations',
        'Use the full international format with country code and no plus sign, spaces or leading zero — for Pakistan that means starting with 92 — or the chat will fail to open. The pre-filled message is only a suggestion the sender can edit or delete before sending. Scanning opens WhatsApp; it does not guarantee the number is active on WhatsApp, so test the code yourself first.',
        'Anyone who sees the code can message that number, so use a business number rather than a private one for public display.'),
    ],
    ur: [
      s('اسکین کر کے واٹس ایپ چیٹ شروع کریں',
        'واٹس ایپ نمبر اور چاہیں تو پہلے سے لکھا پیغام درج کریں اور QR کوڈ بنائیں جسے اسکین کرنے پر اس نمبر سے چیٹ کھل جائے۔ دکانوں، فری لانسرز اور رسیدوں کے لیے مفید ہے۔ کوڈ براؤزر میں بنتا ہے، نمبر اپلوڈ نہیں ہوتا۔'),
      s('نمبر کی شکل',
        'مکمل بین الاقوامی شکل لکھیں، ملکی کوڈ سمیت، بغیر جمع کے نشان، خالی جگہ یا شروع کے صفر کے — پاکستان کے لیے 92 سے شروع کریں — ورنہ چیٹ نہیں کھلے گی۔ پہلے سے لکھا پیغام بھیجنے والا بدل سکتا ہے۔ عوامی نمائش کے لیے کاروباری نمبر استعمال کریں اور پہلے خود آزمائیں۔'),
    ],
  },
  'mp3-cutter': {
    en: [
      s('Trim an MP3 to the part you need',
        'Open an MP3, set start and end points, and download just that section — a chorus for a ringtone, one answer from a long lecture recording, a clip from a voice note, or the useful minute from an hour-long file.',
        'Cutting happens in your browser; the audio is not uploaded, so private recordings and voice notes stay on your device.'),
      s('Precision and quality',
        'Browser cutting re-encodes the selected section, so a small quality loss is possible and the cut may land a fraction of a second from the exact point you chose; listen to the result before sharing it. Keep the original file, because the trimmed copy cannot restore the removed parts. Only cut and share audio you own or have permission to use — trimming a song does not change its copyright.',
        'For very long recordings, device memory is the limit; if a huge file stalls, trim it in stages or use a computer.'),
    ],
    ur: [
      s('MP3 کا مطلوبہ حصہ کاٹیں',
        'MP3 کھولیں، آغاز اور اختتام مقرر کریں اور صرف وہی حصہ ڈاؤن لوڈ کریں — رنگ ٹون کے لیے دھن، لیکچر کا ایک جواب یا وائس نوٹ کا کلپ۔ کٹائی براؤزر میں ہوتی ہے، آڈیو اپلوڈ نہیں ہوتی۔'),
      s('درستگی اور کوالٹی',
        'براؤزر میں کٹائی دوبارہ انکوڈ کرتی ہے، اس لیے معمولی کوالٹی کمی اور لمحے بھر کا فرق ممکن ہے؛ شیئر کرنے سے پہلے سن لیں۔ اصل فائل رکھیں۔ صرف وہی آڈیو کاٹیں جس کے آپ مالک ہوں یا اجازت ہو، کاٹنے سے کاپی رائٹ نہیں بدلتا۔'),
    ],
  },
  'ringtone-maker': {
    en: [
      s('Make a ringtone from your own audio',
        'Choose a song or recording you own, pick the catchiest section, trim it to ringtone length and download it ready to set as your call or alarm tone. A short, loud, recognisable part works far better than a quiet intro.',
        'The audio is processed in your browser and never uploaded, so personal recordings stay private.'),
      s('Length, format and phone differences',
        'Most phones expect ringtones around 30 to 40 seconds; longer files may be refused or cut off by the phone itself. Android generally accepts MP3 ringtones directly, while iPhones require the M4R format and transfer through Finder or iTunes, so check what your phone accepts before assuming the download will install. Volume matters too: a section that sounds fine in headphones may be too quiet from a phone speaker.',
        'Use only audio you own or are licensed to use; making a ringtone does not remove copyright.'),
      s('Example',
        'Example: choose the loudest, most recognisable few seconds rather than the opening bars, so you notice the call in a noisy street.'),
    ],
    ur: [
      s('اپنی آڈیو سے رنگ ٹون بنائیں',
        'اپنا گانا یا ریکارڈنگ منتخب کریں، سب سے نمایاں حصہ چنیں، رنگ ٹون کی لمبائی میں کاٹیں اور کال یا الارم ٹون کے لیے ڈاؤن لوڈ کریں۔ مختصر اور اونچی آواز والا حصہ خاموش آغاز سے بہتر رہتا ہے۔ آڈیو براؤزر میں پروسیس ہوتی ہے، اپلوڈ نہیں ہوتی۔'),
      s('لمبائی اور فارمیٹ',
        'زیادہ تر فون 30 سے 40 سیکنڈ کی رنگ ٹون قبول کرتے ہیں۔ اینڈرائیڈ عام طور پر MP3 لے لیتا ہے جبکہ آئی فون کو M4R فارمیٹ اور کمپیوٹر سے منتقلی چاہیے، اس لیے پہلے فون کی شرط دیکھیں۔ صرف اپنی یا اجازت والی آڈیو استعمال کریں۔'),
    ],
  },
  'wav-to-mp3-converter': {
    en: [
      s('Shrink WAV recordings to portable MP3',
        'WAV files from recorders and editing software are large and awkward to send. Convert them to MP3 and the same recording becomes a fraction of the size, playable on every phone and easy to share by WhatsApp or email.',
        'Conversion runs in your browser; recordings are not uploaded, so interviews and voice notes stay private.'),
      s('The quality trade-off',
        'MP3 is lossy: it permanently discards audio detail that is hardest to hear, and higher bitrates keep more quality at a bigger size. For speech, a modest bitrate is plenty; for music you care about, choose a higher one. Once converted, the discarded detail cannot be recovered from the MP3, so archive the original WAV if the recording has long-term value, such as a master take or evidence recording.',
        'Converting an MP3 that was merely renamed to WAV gains nothing; the source quality is the ceiling.'),
      s('Example',
        'Example: a one-hour lecture recorded as WAV becomes a small MP3 students can download on mobile data without waiting or filling their storage.'),
    ],
    ur: [
      s('WAV ریکارڈنگ کو MP3 بنائیں',
        'ریکارڈر اور ایڈیٹنگ سافٹ ویئر کی WAV فائلیں بڑی ہوتی ہیں۔ MP3 میں بدلنے سے وہی ریکارڈنگ کہیں چھوٹی ہو جاتی ہے، ہر فون پر چلتی ہے اور واٹس ایپ یا ای میل سے آسانی سے جاتی ہے۔ تبدیلی براؤزر میں ہوتی ہے، ریکارڈنگ اپلوڈ نہیں ہوتی۔'),
      s('کوالٹی کا سودا',
        'MP3 مستقل طور پر کچھ آڈیو تفصیل ختم کر دیتا ہے؛ زیادہ بٹ ریٹ پر کوالٹی بہتر اور فائل بڑی ہوتی ہے۔ تقریر کے لیے معمولی بٹ ریٹ کافی ہے۔ قیمتی ریکارڈنگ کی اصل WAV فائل محفوظ رکھیں کیونکہ ختم شدہ تفصیل واپس نہیں آتی۔'),
    ],
  },
  'mp3-to-wav-converter': {
    en: [
      s('Convert MP3 to WAV for editing software',
        'Some editors, samplers and older tools work best with uncompressed WAV. Convert an MP3 to WAV when your software demands it, or when you need a format that will not lose further quality through repeated editing and re-saving.',
        'The file is converted in your browser and not uploaded, so personal audio stays on your device.'),
      s('Honest limit: no quality comes back',
        'MP3 compression already discarded part of the original sound, and converting to WAV cannot restore it. The WAV file will be many times larger while sounding exactly like the MP3 it came from — bigger file, same quality. Convert only for compatibility or editing workflow, not in the hope of better sound, and avoid converting back and forth, which only adds loss each time it returns to MP3.',
        'If you need true original quality, find the source recording before it was compressed.'),
      s('Example',
        'Example: a podcast editor converts a guest MP3 to WAV so the editing timeline handles it smoothly alongside the main recording tracks.'),
    ],
    ur: [
      s('ایڈیٹنگ کے لیے MP3 کو WAV بنائیں',
        'کچھ ایڈیٹرز اور پرانے ٹولز غیر کمپریسڈ WAV کے ساتھ بہتر چلتے ہیں۔ جب سافٹ ویئر مانگے یا بار بار ایڈیٹنگ میں مزید کوالٹی نہ گھٹانی ہو تو MP3 کو WAV میں بدلیں۔ فائل براؤزر میں تبدیل ہوتی ہے، اپلوڈ نہیں ہوتی۔'),
      s('اصل حد',
        'MP3 کمپریشن میں ختم شدہ آواز WAV بنانے سے واپس نہیں آتی۔ فائل کئی گنا بڑی ہو جائے گی مگر آواز وہی رہے گی۔ صرف مطابقت یا ایڈیٹنگ کے لیے تبدیل کریں، بہتر آواز کی امید پر نہیں۔ اصل کوالٹی کے لیے ماخذ ریکارڈنگ تلاش کریں۔'),
    ],
  },
  'voice-changer': {
    en: [
      s('Change a voice recording with fun effects',
        'Record or open a voice clip and apply pitch and effect changes — deeper, higher, robot-like or echoing — for jokes, videos, storytelling characters and creative projects, then download the result.',
        'Processing happens in your browser; recordings are not uploaded, so private voice notes stay on your device.'),
      s('Effects, not guaranteed anonymity',
        'These are audio effects, not professional voice disguise. Pitch shifting changes how a voice sounds, but speech patterns, accent, background sounds and the content itself can still identify a person, so never rely on this tool to stay anonymous in a sensitive situation. Extreme settings quickly become unintelligible, so adjust in small steps and listen back. Only alter and share recordings of other people with their permission.',
        'Keep the original recording; effects applied to a downloaded copy cannot be undone.'),
      s('Example',
        'Example: a storyteller records one narration and creates a deeper villain voice and a higher character voice from the same take for a short video.'),
    ],
    ur: [
      s('آواز کی ریکارڈنگ پر اثرات لگائیں',
        'وائس کلپ ریکارڈ کریں یا کھولیں اور آواز بھاری، باریک، روبوٹ جیسی یا گونج دار بنائیں — مذاق، ویڈیو اور کہانی کے کرداروں کے لیے — پھر نتیجہ ڈاؤن لوڈ کریں۔ پروسیسنگ براؤزر میں ہوتی ہے، ریکارڈنگ اپلوڈ نہیں ہوتی۔'),
      s('اثرات، گمنامی کی ضمانت نہیں',
        'یہ آڈیو اثرات ہیں، پیشہ ورانہ بھیس نہیں۔ لہجہ، انداز اور پس منظر کی آوازیں پھر بھی شناخت کرا سکتی ہیں، اس لیے حساس معاملے میں گمنامی کے لیے اس پر بھروسا نہ کریں۔ دوسروں کی ریکارڈنگ صرف اجازت سے بدلیں اور شیئر کریں۔ اصل فائل رکھیں۔'),
    ],
  },
  'video-to-gif-converter': {
    en: [
      s('Turn a short video clip into a GIF',
        'Choose a video, pick a short section, and download it as an animated GIF that loops anywhere — chats, posts, tutorials and reaction messages — without needing a video player or sound.',
        'Conversion runs in your browser; the video is not uploaded, so personal clips stay private.'),
      s('Size, length and no audio',
        'GIF is an old, inefficient format: even a few seconds can produce a file larger than the original video, and quality is limited to 256 colours per frame, so gradients can band and look grainy. Audio is always lost. Keep clips short, reduce dimensions and frame rate for sharing, and prefer MP4 wherever the platform accepts video, because it is smaller and sharper at the same length.',
        'Long or high-resolution videos are limited by device memory; trim to the essential seconds first.'),
      s('Example',
        'Example: a three-second product demonstration loops silently on a shop page, showing the movement instantly without asking visitors to press play.'),
    ],
    ur: [
      s('مختصر ویڈیو کلپ کو GIF بنائیں',
        'ویڈیو منتخب کریں، مختصر حصہ چنیں اور متحرک GIF ڈاؤن لوڈ کریں جو چیٹ، پوسٹ اور ٹیوٹوریل میں بغیر پلیئر کے چلتی رہے۔ تبدیلی براؤزر میں ہوتی ہے، ویڈیو اپلوڈ نہیں ہوتی۔'),
      s('سائز، لمبائی اور آڈیو',
        'GIF پرانا اور غیر مؤثر فارمیٹ ہے: چند سیکنڈ کی فائل اصل ویڈیو سے بڑی ہو سکتی ہے، رنگ محدود ہوتے ہیں اور آڈیو ہمیشہ ختم ہو جاتی ہے۔ کلپ مختصر رکھیں اور جہاں ممکن ہو MP4 استعمال کریں جو چھوٹی اور صاف ہوتی ہے۔ لمبی ویڈیو آلے کی میموری پر منحصر ہے۔'),
    ],
  },

  // DEC-146 content batch C (F-19/F-40): unique EN+UR.
'video-trimmer': {
    en: [
      s('Cut the part of a video you actually need',
        'Choose a video, set the start and end time, and download only that section — for example removing a long blank beginning from a lecture recording, keeping one good moment from a family clip, or shortening a screen recording before sending it. Trimming is useful when the full file is too long for a message, a form, or a social post but the important part is only a few seconds.',
        'The video is processed in your browser and is not uploaded to a server, so personal clips stay on your device.'),
      s('Accuracy, formats and limits',
        'Depending on the file and browser, the cut may land on the nearest keyframe rather than the exact frame you picked, so check the first and last second of the result. The output format depends on what your browser can encode; some unusual codecs, very high resolutions, or very long videos may fail or take a long time. There is no server size limit because there is no upload — the real limit is your phone or computer memory and processing power. Keep the original file until you have watched the trimmed copy all the way through.'),
    ],
    ur: [
      s('ویڈیو کا مطلوبہ حصہ کاٹیں',
        'ویڈیو منتخب کریں، آغاز اور اختتام مقرر کریں اور صرف وہی حصہ ڈاؤن لوڈ کریں، مثلاً لیکچر کی خالی شروعات ہٹانا۔ ویڈیو براؤزر میں پراسیس ہوتی ہے، سرور پر اپلوڈ نہیں ہوتی۔'),
      s('حدود',
        'کٹ بعض اوقات قریب ترین کی فریم پر لگتا ہے، اس لیے پہلا اور آخری سیکنڈ دیکھیں۔ لمبی ویڈیو آلے کی میموری کی وجہ سے ناکام ہو سکتی ہے؛ اصل فائل رکھیں۔'),
    ],
  },
  'video-frame-extractor': {
    en: [
      s('Save a still picture from a video',
        'Open a video, move to the moment you want, and save that frame as an image. This is handy for a thumbnail, a screenshot of a slide in a recorded lecture, a clear face from a moving clip, or evidence of what was on screen at a particular second. You can step through the video and capture more than one frame if the first try catches a blink or motion blur.',
        'Frames are extracted locally in your browser; the video itself is never uploaded.'),
      s('Quality and honest limits',
        'The saved image can never be sharper than the video itself: a 480p clip gives a 480p frame, and heavy compression in the original shows up as blockiness in the still. Frames during fast movement are often blurred, so pause on a steady moment. Some formats and codecs that your browser cannot play also cannot be extracted here. Large videos depend on device memory, not a server limit, so a very long file may be slow on a phone. Check the downloaded image at full size before using it as a thumbnail or document.'),
    ],
    ur: [
      s('ویڈیو سے تصویر نکالیں',
        'ویڈیو کھولیں، مطلوبہ لمحے پر جائیں اور فریم تصویر کے طور پر محفوظ کریں۔ تھمب نیل یا لیکچر کی سلائیڈ کے لیے مفید ہے۔ فریم براؤزر میں نکلتا ہے، ویڈیو اپلوڈ نہیں ہوتی۔'),
      s('کوالٹی کی حد',
        'تصویر ویڈیو سے زیادہ صاف نہیں ہو سکتی؛ 480p کلپ سے 480p فریم ملے گا اور تیز حرکت میں دھندلا پن آئے گا۔ جو فارمیٹ براؤزر نہ چلائے اس سے فریم نہیں نکلے گا۔'),
    ],
  },
  'audio-cutter': {
    en: [
      s('Trim an audio file to the part you need',
        'Choose an audio file, mark the start and end, and download just that section — a ringtone from a song you own, one answer from a long voice recording, the useful minute from a lecture, or an intro removed before sharing. Cutting in the browser is quicker than installing an audio editor for a single simple job.',
        'Your audio is processed on your device and is not uploaded, which matters for voice notes and private recordings.'),
      s('What to expect from the result',
        'Cut points are as accurate as the browser decoder allows, so listen to the beginning and end of the result before using it. Re-encoding can slightly reduce quality, and the output format depends on browser support; unusual formats may not open at all. There is no server upload limit — long or high-bitrate files are limited by device memory and may be slow on a phone. Keep the original recording, especially if it is the only copy, and confirm you have the right to reuse music before publishing a cut of it.'),
    ],
    ur: [
      s('آڈیو کا مطلوبہ حصہ کاٹیں',
        'آڈیو منتخب کریں، آغاز اور اختتام نشان زد کریں اور صرف وہی حصہ ڈاؤن لوڈ کریں، مثلاً رنگ ٹون یا وائس ریکارڈنگ کا ایک جواب۔ آڈیو آلے پر پراسیس ہوتی ہے، اپلوڈ نہیں ہوتی۔'),
      s('حدود',
        'نتیجے کا آغاز اور اختتام سن کر دیکھیں۔ دوبارہ انکوڈ کرنے سے کوالٹی معمولی کم ہو سکتی ہے اور غیر معمولی فارمیٹ شاید نہ کھلے۔ اصل ریکارڈنگ اپنے پاس رکھیں۔'),
    ],
  },
  'audio-joiner': {
    en: [
      s('Join audio files into one track',
        'Add two or more audio files, arrange them in order, and download a single combined file. Students join separately recorded parts of a presentation, teachers combine short lesson clips, and anyone can merge voice notes into one file that is easier to send and play. Joining in the browser avoids installing software for a simple merge.',
        'Files stay on your device; nothing is uploaded to a server.'),
      s('Levels, gaps and format limits',
        'The joiner places files back to back; it does not automatically match loudness, remove silence between parts, or crossfade, so a quiet recording followed by a loud one will still sound uneven. Files with different sample rates or formats are re-encoded to a common output, which can slightly reduce quality, and some formats your browser cannot decode will fail. Total length is limited by device memory rather than a server cap. Listen through the joins in the downloaded file and keep the original parts until you are satisfied.'),
    ],
    ur: [
      s('آڈیو فائلیں جوڑیں',
        'دو یا زیادہ آڈیو فائلیں شامل کریں، ترتیب درست کریں اور ایک ملی ہوئی فائل ڈاؤن لوڈ کریں۔ پریزنٹیشن کے حصے یا وائس نوٹس جوڑنے کے لیے مفید ہے۔ فائلیں اپلوڈ نہیں ہوتیں۔'),
      s('حدود',
        'آواز کی بلندی برابر کرنا یا خاموشی ہٹانا خود نہیں ہوتا۔ مختلف فارمیٹ دوبارہ انکوڈ ہوتے ہیں جس سے کوالٹی معمولی کم ہو سکتی ہے۔ جوڑ سن کر اصل فائلیں رکھیں۔'),
    ],
  },
  'text-to-speech': {
    en: [
      s('Listen to text read aloud',
        'Type or paste text and your browser reads it aloud using a voice installed on your device. Students use it to proofread an essay by ear, revise notes while walking, or hear how a sentence sounds before presenting. It is also a quick accessibility aid when reading a long passage on screen is tiring.',
        'Speech is generated by your browser and operating system; the text is not sent to a ToolKoraHub server.'),
      s('Voices, languages and limits',
        'Available voices depend entirely on your device and browser — one phone may offer several English voices and an Urdu voice, another may offer only one. Urdu quality varies a lot, and Roman Urdu is usually pronounced as if it were English, so results can sound wrong. Very long text may pause, skip, or stop on some browsers; read it in smaller paragraphs if that happens. This tool does not create a downloadable studio-quality recording, and pronunciation of names, abbreviations and numbers is approximate. Always read the original yourself for exams, contracts, or anything exact.'),
    ],
    ur: [
      s('متن سن کر پڑھیں',
        'متن لکھیں یا پیسٹ کریں، براؤزر آلے کی آواز میں اسے پڑھ کر سناتا ہے۔ مضمون کان سے جانچنے یا نوٹس دہرانے کے لیے مفید ہے۔ متن سرور پر نہیں جاتا۔'),
      s('آوازوں کی حد',
        'دستیاب آوازیں آلے اور براؤزر پر منحصر ہیں؛ اردو آواز ہر آلے پر نہیں ہوتی اور رومن اردو اکثر انگریزی لہجے میں پڑھی جاتی ہے۔ لمبا متن چھوٹے پیراگراف میں پڑھوائیں۔'),
    ],
  },
  'font-changer': {
    en: [
      s('Turn plain text into styled Unicode text',
        'Type a name, heading, or short line and get the same words in many decorative styles — bold, script, circled, small caps and more — ready to copy into a bio, caption, username, or message where normal font choices are not available. These are not real fonts; each style swaps ordinary letters for look-alike Unicode characters that most apps display without any installation.',
        'Conversion happens instantly in your browser and your text is not uploaded.'),
      s('Where styled text can cause problems',
        'Because the characters are symbols rather than real letters, screen readers may read them letter by letter, skip them, or announce strange names, so styled text is poor for accessibility and should never carry essential information alone. Search engines and in-app search may not match styled words to normal spelling, and some apps or older phones show boxes instead of the characters. Urdu and many other scripts have few or no styled equivalents, so they usually pass through unchanged. Use styles for decoration, keep important names and keywords in plain text too.'),
    ],
    ur: [
      s('سجاوٹی یونیکوڈ متن بنائیں',
        'نام یا مختصر سطر لکھیں اور بولڈ، اسکرپٹ اور دائرے والے حروف سمیت کئی انداز حاصل کریں۔ یہ اصل فونٹ نہیں، حروف کی جگہ ملتے جلتے یونیکوڈ نشانات آتے ہیں۔ متن اپلوڈ نہیں ہوتا۔'),
      s('احتیاط',
        'اسکرین ریڈر ان نشانات کو غلط پڑھ سکتا ہے یا چھوڑ سکتا ہے؛ ضروری معلومات صرف سجاوٹی متن میں نہ لکھیں۔ تلاش میں بھی یہ عام ہجے سے نہیں ملتے۔'),
    ],
  },
  'stylish-name-generator': {
    en: [
      s('Decorative versions of your name',
        'Enter your name and get many ready-to-copy stylish versions using Unicode symbols, brackets, stars, and letter styles, suitable for a game profile, social bio, or display name where plain text looks dull. Try a shorter nickname if the full name becomes too long for the app you are pasting into, and preview how it looks before saving it anywhere public.',
        'Names are styled in your browser; nothing you type is uploaded or stored.'),
      s('Honest limits of stylish names',
        'These are template decorations around Unicode look-alike letters, not a real font and not AI design. Screen readers may read the symbols aloud or skip the name entirely, which makes heavily decorated names hard for visually impaired people and for anyone searching for you by name. Some platforms reject certain symbols in usernames, strip them, or display empty boxes on older devices. Keep a plain version of your name somewhere in your profile so friends can still find and recognise you.'),
    ],
    ur: [
      s('نام کے سجاوٹی انداز',
        'نام لکھیں اور نشانات و ستاروں کے ساتھ کئی تیار انداز حاصل کریں، گیم پروفائل یا بائیو کے لیے۔ لمبا نام نہ سمائے تو مختصر عرفی نام آزمائیں۔ کچھ اپلوڈ نہیں ہوتا۔'),
      s('حدود',
        'یہ اصل فونٹ یا اے آئی ڈیزائن نہیں، تیار سانچوں کی سجاوٹ ہے۔ اسکرین ریڈر نام چھوڑ سکتا ہے اور بعض پلیٹ فارم کچھ نشانات قبول نہیں کرتے۔ سادہ نام بھی رکھیں۔'),
    ],
  },
  'urdu-typing-pad': {
    en: [
      s('Type Urdu on any keyboard',
        'This pad lets you write Urdu script without installing an Urdu keyboard: use the on-screen keys, or type with a standard keyboard where the pad maps keys to Urdu letters. It suits a quick message, a name or address in Urdu, a school assignment line, or text you want to copy into another app. The result is ordinary Unicode Urdu text, so it pastes correctly into messages, documents and social posts.',
        'Typing and copying happen in your browser; your text is not uploaded.'),
      s('Tips and limits',
        'Urdu is written right to left, so the cursor behaviour can feel reversed at first, especially when you mix English words or numbers into a line — check the pasted result in the destination app before sending. The pad does not spell-check, add diacritics automatically, or convert Roman Urdu sentences into Urdu script for you; it only produces the letters you press. For long documents a proper Urdu keyboard in your phone or computer settings will be faster, but for occasional lines this pad needs no installation and works on shared computers too.'),
    ],
    ur: [
      s('اردو لکھیں، کی بورڈ انسٹال کیے بغیر',
        'اسکرین کے بٹن یا عام کی بورڈ سے اردو رسم الخط لکھیں۔ پیغام، نام یا اسکول کے کام کے لیے مفید ہے اور نتیجہ عام یونیکوڈ متن ہے جو ہر جگہ چسپاں ہوتا ہے۔ متن اپلوڈ نہیں ہوتا۔'),
      s('حدود',
        'انگریزی الفاظ یا اعداد ملانے پر ترتیب الٹی محسوس ہو سکتی ہے؛ بھیجنے سے پہلے دیکھ لیں۔ یہ پیڈ رومن اردو کو خود اردو رسم الخط میں نہیں بدلتا۔'),
    ],
  },
  'text-summariser': {
    en: [
      s('Shorten a long passage to its key sentences',
        'Paste an article, notes, or a long paragraph and get a shorter version made from the most important sentences of your own text. It helps you skim a long reading before class, pull the main points out of meeting notes, or decide whether a full article is worth reading. Choose a shorter or longer summary depending on how much detail you need to keep.',
        'Summarising runs in your browser; the text you paste is not uploaded.'),
      s('Extractive, not AI — read with care',
        'This is an extractive summariser, not an AI that understands meaning: it scores sentences by word frequency and position and copies the highest-scoring ones word for word. That means it cannot rephrase, combine ideas, or notice that a later sentence contradicts an earlier one, and it may keep a striking sentence while dropping a crucial condition or number. Short or poorly structured text gives weak results. Use the summary as a map, then read the original for anything you will quote, submit, or act on.'),
    ],
    ur: [
      s('اہم جملے الگ کریں',
        'مضمون یا نوٹس پیسٹ کریں اور اپنے ہی متن کے اہم ترین جملوں پر مشتمل مختصر صورت حاصل کریں۔ کلاس سے پہلے لمبی تحریر دیکھنے کے لیے مفید ہے۔ متن اپلوڈ نہیں ہوتا۔'),
      s('یہ اے آئی نہیں',
        'یہ استخراجی خلاصہ ساز ہے: الفاظ کی تکرار دیکھ کر جملے چنتا اور لفظ بہ لفظ نقل کرتا ہے۔ اہم شرط یا عدد چھوٹ سکتا ہے، اس لیے اصل متن ضرور پڑھیں۔'),
    ],
  },
  'bold-text-generator': {
    en: [
      s('Bold text for bios, captions and messages',
        'Type your words and get bold versions you can copy into places that offer no formatting buttons — an Instagram or WhatsApp bio line, a caption heading, a username, or a chat message where you want one phrase to stand out. Several bold styles are provided, including serif and sans-serif looks, so you can match the tone of the rest of your profile.',
        'Conversion is instant in your browser and your text stays on your device.'),
      s('Why this is not real bold',
        'The output uses Unicode mathematical bold characters that merely look bold; it is not the bold formatting of a word processor. Screen readers may announce each character separately or skip it, so bold Unicode is an accessibility problem for essential information. Search may not match these characters to the plain spelling, and a few apps or older phones render them as boxes. Urdu script has no bold Unicode equivalents, so Urdu words pass through unchanged. Use it for short decorative headings and keep key names and keywords in plain text as well.'),
    ],
    ur: [
      s('بولڈ متن بنائیں',
        'الفاظ لکھیں اور بولڈ انداز حاصل کریں جو بائیو، کیپشن یا پیغام میں کاپی ہو سکیں جہاں فارمیٹنگ کے بٹن نہیں ہوتے۔ تبدیلی براؤزر میں ہوتی ہے، متن اپلوڈ نہیں ہوتا۔'),
      s('یہ اصل بولڈ نہیں',
        'نتیجہ یونیکوڈ کے بولڈ نما نشانات ہیں۔ اسکرین ریڈر انہیں الگ الگ پڑھ سکتا ہے یا چھوڑ سکتا ہے اور تلاش میں یہ عام ہجے سے نہیں ملتے۔ اردو کے بولڈ متبادل نہیں ہوتے۔'),
    ],
  },
  'cursive-text-generator': {
    en: [
      s('Flowing script-style text to copy and paste',
        'Type a name, quote, or short greeting and get cursive and calligraphy-style versions ready to paste into a bio, caption, invitation line, or message. It gives a handwritten feel in apps that only accept plain text, without installing a font or making an image of your words. Short lines look best; a whole paragraph in script style becomes hard to read.',
        'Styling happens in your browser and nothing you type is uploaded.'),
      s('Readability and accessibility limits',
        'These styles are Unicode look-alike characters, not a real cursive font, and some letters in certain styles are borrowed from mathematical symbol sets. Screen readers often read them as strange symbol names or skip them, so cursive Unicode is not accessible for important information. Search engines may not match the styled spelling, and some apps or older devices show boxes. Urdu has no cursive Unicode equivalent set, so Urdu text stays unchanged. Keep a plain-text version of names and key words alongside the decorative one.'),
    ],
    ur: [
      s('خوش خط انداز کا متن',
        'نام یا مختصر سلام لکھیں اور خوش خط نما انداز حاصل کریں جو بائیو یا کیپشن میں چسپاں ہو سکیں۔ مختصر سطریں بہتر لگتی ہیں، پورا پیراگراف پڑھنا مشکل ہوتا ہے۔ متن اپلوڈ نہیں ہوتا۔'),
      s('حدود',
        'یہ اصل فونٹ نہیں، یونیکوڈ نشانات ہیں۔ اسکرین ریڈر انہیں غلط پڑھ سکتا ہے یا چھوڑ سکتا ہے اور بعض ایپس میں ڈبے آتے ہیں۔ اہم نام سادہ متن میں بھی رکھیں۔'),
    ],
  },
  'remove-duplicate-lines': {
    en: [
      s('Clean a list by removing repeated lines',
        'Paste a list — names, phone numbers, email addresses, product codes, or lines of data — and get the same list with duplicate lines removed, keeping the first occurrence of each. It is the quick fix for a merged contact list, a copied spreadsheet column, or keywords pasted together from several sources where the same entry appears again and again.',
        'Cleaning happens in your browser, so lists containing personal data are not uploaded.'),
      s('What counts as a duplicate',
        'Lines must match to be treated as duplicates; depending on the options you choose, differences in capital letters, extra spaces at the start or end, or a trailing comma can make two lines count as different. The tool compares whole lines only — it will not notice that two different spellings refer to the same person, and it cannot merge partial duplicates inside a line. Sort or trim spaces first if your list is messy, then remove duplicates, and always keep a copy of the original list until you have checked the cleaned result line by line.'),
    ],
    ur: [
      s('دہرائی گئی سطریں ہٹائیں',
        'نام، نمبر یا کوڈز کی فہرست پیسٹ کریں اور دہرائی گئی سطریں ہٹا کر صاف فہرست حاصل کریں، ہر سطر کی پہلی صورت برقرار رہتی ہے۔ صفائی براؤزر میں ہوتی ہے، معلومات اپلوڈ نہیں ہوتیں۔'),
      s('احتیاط',
        'بڑے چھوٹے حروف یا اضافی خالی جگہ کا فرق سطروں کو الگ بنا سکتا ہے۔ یہ ٹول ایک ہی شخص کے دو ہجے نہیں پہچانتا۔ اصل فہرست رکھ کر نتیجہ جانچیں۔'),
    ],
  },
  'slug-generator': {
    en: [
      s('Turn a title into a clean URL slug',
        'Type a blog title, product name, or heading and get a lowercase, hyphen-separated slug ready for a web address — for example turning a long article title into short readable words joined by dashes. Clean slugs are easier to share, easier to remember, and clearer to search engines than addresses full of spaces, capitals, and symbols.',
        'The slug is generated in your browser as you type; nothing is uploaded.'),
      s('Rules applied, and what to check yourself',
        'Spaces and punctuation become hyphens, repeated hyphens collapse into one, and accented letters are usually simplified to their plain form. Urdu script has no direct Latin slug, so Urdu titles need transliteration or an English version typed by you; automatic conversion of Urdu words is not reliable. A slug alone does not make a page rank, and very long slugs are usually trimmed by hand to the main keywords. Check that the slug is unique on your site, avoid changing the slug of an already published page without a redirect, and keep it stable once shared.'),
    ],
    ur: [
      s('عنوان کو سلگ میں بدلیں',
        'بلاگ کا عنوان لکھیں اور چھوٹے حروف و ڈیش والی سلگ حاصل کریں جو ویب ایڈریس کے لیے تیار ہو۔ صاف سلگ بانٹنے اور یاد رکھنے میں آسان ہوتی ہے۔ کچھ اپلوڈ نہیں ہوتا۔'),
      s('اصول اور احتیاط',
        'خالی جگہ اور اوقاف ڈیش بن جاتے ہیں۔ اردو عنوان کے لیے انگریزی صورت خود لکھیں کیونکہ براہ راست سلگ نہیں ہوتی۔ شائع شدہ صفحے کی سلگ بغیر ری ڈائریکٹ کے نہ بدلیں۔'),
    ],
  },
  'word-frequency-counter': {
    en: [
      s('See which words appear most often',
        'Paste an essay, article, transcript, or any block of text and get a ranked list of words with how many times each one occurs. Writers spot words they overuse, students check whether key terms appear enough in an assignment, and anyone analysing feedback or reviews can see the words people repeat most. It works on Urdu text as well as English, since words are split on spaces.',
        'Counting runs in your browser; your text is not uploaded.'),
      s('How to read the results honestly',
        'Frequency is a clue, not a verdict: common words like "the" and "and" naturally top the list, so look past them to the meaningful words. Capitalisation and punctuation can split one word into two entries unless the options normalise them, and different forms of a word — "write", "writes", "writing" — are counted separately because the tool does no stemming or meaning analysis. A high count does not prove a topic is important or that a text is well written. Use the list to guide your own editing, then judge the writing by reading it.'),
    ],
    ur: [
      s('سب سے زیادہ آنے والے الفاظ',
        'متن پیسٹ کریں اور الفاظ کی درجہ بند فہرست حاصل کریں کہ ہر لفظ کتنی بار آیا ہے۔ زیادہ استعمال ہونے والے الفاظ اور اہم اصطلاحات دیکھنے کے لیے مفید ہے۔ متن اپلوڈ نہیں ہوتا۔'),
      s('نتیجہ کیسے پڑھیں',
        'عام الفاظ فطری طور پر اوپر آتے ہیں، ان سے آگے بامعنی الفاظ دیکھیں۔ لفظ کی مختلف صورتیں الگ گنی جاتی ہیں کیونکہ ٹول معنی کا تجزیہ نہیں کرتا۔'),
    ],
  },
  'lorem-ipsum-generator': {
    en: [
      s('Placeholder text for layouts and mockups',
        'Generate paragraphs, sentences, or words of classic Lorem Ipsum dummy text to fill a website layout, app screen, brochure, or presentation while the real words are still being written. Designers use placeholder text to judge spacing, line length, and typography without being distracted by actual content, and to show a client how a page will look once filled.',
        'Text is generated in your browser; nothing is uploaded or stored.'),
      s('Use it as filler, never as final copy',
        'Lorem Ipsum is scrambled Latin-like filler with no real meaning, so it must never be published as if it were content, submitted in an assignment, or left in a client website by mistake — always search a finished project for "Lorem" before launch. Placeholder text also tends to be a different length from real Urdu or English copy, so a layout that fits dummy text perfectly may break with real headings and longer words. Replace it early with realistic draft text, especially for right-to-left Urdu layouts, before judging the final design.'),
    ],
    ur: [
      s('عارضی متن بنائیں',
        'ویب سائٹ یا بروشر کے لیے لورم اپسم عارضی متن بنائیں جب اصل الفاظ ابھی لکھے جا رہے ہوں۔ اس سے جگہ اور فونٹ کا اندازہ لگتا ہے۔ متن براؤزر میں بنتا ہے۔'),
      s('حتمی متن نہ سمجھیں',
        'یہ بے معنی عارضی متن ہے؛ اسے شائع کرنا یا کلائنٹ کی ویب سائٹ میں چھوڑنا غلطی ہے۔ لانچ سے پہلے لفظ Lorem تلاش کریں اور جلد اصل مسودہ رکھ کر ڈیزائن جانچیں۔'),
    ],
  },
  'rupees-in-words-urdu': {
    en: [
      s('Write a rupee amount in Urdu words',
        'Enter an amount in figures and get it written out in Urdu words, the way it is needed on a cheque, a receipt, a rent agreement, or a payment voucher where the amount in words protects against alteration. Writing large amounts correctly in Urdu — with lakh and crore — is where mistakes creep in, and this converter spells the number for you instantly.',
        'Conversion happens in your browser; the amount you enter is not uploaded.'),
      s('Check before you sign or submit',
        'Always compare the words with the figures digit by digit before signing a cheque or submitting a document; banks generally follow the amount in words when the two disagree, so a mismatch can delay or bounce a payment. Spelling conventions for Urdu number words can vary slightly between banks and offices, and some forms also want the paisa part written separately. This tool converts the number you give it — it does not verify that the amount itself is correct, and it is not a substitute for the bank or office format you were given.'),
    ],
    ur: [
      s('رقم اردو الفاظ میں لکھیں',
        'رقم اعداد میں لکھیں اور اردو الفاظ میں حاصل کریں، جیسے چیک، رسید یا کرایہ نامے پر درکار ہوتا ہے۔ لاکھ اور کروڑ والی رقم میں غلطی کا امکان کم ہو جاتا ہے۔ رقم اپلوڈ نہیں ہوتی۔'),
      s('دستخط سے پہلے جانچیں',
        'الفاظ اور اعداد ہندسہ بہ ہندسہ ملائیں؛ اختلاف ہو تو بینک عموماً الفاظ والی رقم مانتا ہے۔ یہ ٹول صرف دی گئی رقم بدلتا ہے، اس کی درستگی نہیں جانچتا۔'),
    ],
  },
  'lakh-crore-formatter': {
    en: [
      s('Format numbers the Pakistani and Indian way',
        'Enter a large number and see it grouped in the lakh-crore system — 1,00,000 for one lakh and 1,00,00,000 for one crore — instead of the international thousand-million grouping. This is how amounts are read in Pakistani and Indian news, property listings, salaries, and business deals, and converting by hand is exactly where zeros get miscounted.',
        'Formatting is instant in your browser; nothing is uploaded.'),
      s('Grouping is not conversion',
        'This tool only adds commas in the South Asian pattern and names the value in lakh and crore; it does not convert currency, adjust for inflation, or change the number itself. Be careful when copying a formatted figure into a spreadsheet or bank form, where commas may be rejected or misread — paste plain digits there. International readers may misread lakh-crore grouping, so in documents meant for a global audience, write the amount in words as well. For cheques and legal papers, confirm the figure against the amount in words before signing.'),
    ],
    ur: [
      s('لاکھ کروڑ کے نظام میں عدد لکھیں',
        'بڑا عدد لکھیں اور اسے لاکھ کروڑ کے نظام میں دیکھیں، مثلاً ایک لاکھ کے لیے 1,00,000۔ پاکستانی خبروں اور کاروبار میں رقم اسی طرح پڑھی جاتی ہے۔ کچھ اپلوڈ نہیں ہوتا۔'),
      s('یہ صرف کاما لگانا ہے',
        'یہ ٹول کرنسی تبدیل نہیں کرتا اور عدد نہیں بدلتا۔ بینک فارم یا اسپریڈ شیٹ میں سادہ ہندسے لکھیں۔ چیک میں رقم الفاظ سے ملا کر دستخط کریں۔'),
    ],
  },
  'qibla-direction-calculator': {
    en: [
      s('Find the direction of the Kaaba from where you are',
        'Enter your city or coordinates and get the Qibla direction as a compass bearing in degrees from north, calculated from the great-circle route to the Kaaba in Makkah. It helps when you are travelling, staying in a new place, or checking the direction of a prayer space at home or in an office.',
        'The calculation runs in your browser. If you type coordinates manually, they are not uploaded.'),
      s('Approximate — verify before you rely on it',
        'The bearing is mathematically sound for the coordinates given, but the result is only as good as those coordinates: a wrong city point, a phone GPS reading taken indoors, or a compass disturbed by metal, magnets, and electrical wiring can each shift the direction you actually face by several degrees. Phone compasses need calibration away from metal objects. For a mosque, a permanent prayer hall, or any decision that matters, verify the direction with a local scholar, an established mosque alignment, or a proper survey rather than relying on a single phone reading.'),
    ],
    ur: [
      s('قبلہ کی سمت معلوم کریں',
        'شہر یا کوآرڈینیٹس لکھیں اور قبلہ کی سمت شمال سے ڈگری میں حاصل کریں۔ سفر یا نئی جگہ نماز کی سمت جانچنے کے لیے مفید ہے۔ حساب براؤزر میں ہوتا ہے، کوآرڈینیٹس اپلوڈ نہیں ہوتے۔'),
      s('اندازاً ہے، تصدیق کریں',
        'غلط مقام یا دھات سے متاثر کمپاس سمت کئی ڈگری بدل سکتا ہے۔ کمپاس دھات سے دور رکھ کر کیلیبریٹ کریں۔ مسجد کے لیے مقامی عالم یا مستند سمت سے تصدیق کریں۔'),
    ],
  },
  'hijri-to-gregorian-converter': {
    en: [
      s('Convert a Hijri date to the Gregorian calendar',
        'Enter a Hijri day, month, and year and get the matching Gregorian date — useful for finding the English date of a past Ramadan, a birth date recorded in Hijri, an Islamic event anniversary, or a document that mentions only the Hijri year. The converter uses the standard arithmetic (tabular) Islamic calendar, so conversion is instant for any year.',
        'Conversion happens in your browser; the date you enter is not uploaded.'),
      s('Approximate — official dates follow moon sighting',
        'The arithmetic calendar can differ by one day, occasionally two, from the date actually observed in Pakistan or elsewhere, because the real Hijri month begins with the sighting of the crescent and official announcements by the Ruet-e-Hilal Committee or local authority. Use this result for planning, history, and everyday reference, but for Ramadan, Eid, Hajj, or any legal and official purpose, always confirm with the officially announced date. Historical dates before standardised calendars can differ by more, so treat old conversions as approximate.'),
    ],
    ur: [
      s('ہجری سے عیسوی تاریخ',
        'ہجری دن، مہینہ اور سال لکھیں اور مقابل عیسوی تاریخ حاصل کریں۔ گزشتہ رمضان یا ہجری پیدائش کی تاریخ معلوم کرنے کے لیے مفید ہے۔ تاریخ اپلوڈ نہیں ہوتی۔'),
      s('اندازاً ہے، سرکاری اعلان دیکھیں',
        'حسابی کیلنڈر اصل تاریخ سے ایک دن، کبھی دو دن، مختلف ہو سکتا ہے کیونکہ مہینہ چاند دیکھنے سے شروع ہوتا ہے۔ رمضان اور عید کے لیے سرکاری اعلان ہی معتبر ہے۔'),
    ],
  },
  'gregorian-to-hijri-converter': {
    en: [
      s('Convert a Gregorian date to the Hijri calendar',
        'Pick an English-calendar date and see the corresponding Hijri day, month, and year — for checking which Hijri date a birthday falls on this year, planning around Islamic months, or labelling a document with both calendars. The converter uses the standard arithmetic (tabular) Islamic calendar, giving an instant result for past and future dates alike.',
        'Everything is calculated in your browser; nothing is uploaded.'),
      s('Approximate — moon sighting decides officially',
        'Because the real Hijri month starts with crescent sighting, the observed date in Pakistan can be one day, occasionally two, different from this arithmetic result. That difference matters most at the start of Ramadan, Shawwal for Eid-ul-Fitr, and Zil-Hajj for Eid-ul-Adha and Hajj. Use this converter for planning and general reference, and confirm religious observance and official deadlines with the Ruet-e-Hilal Committee announcement or your local authority. For very old historical dates, calendar conventions differed, so treat conversions as approximate.'),
    ],
    ur: [
      s('عیسوی سے ہجری تاریخ',
        'عیسوی تاریخ منتخب کریں اور مقابل ہجری دن، مہینہ اور سال دیکھیں۔ سالگرہ کی ہجری تاریخ یا اسلامی مہینوں کی منصوبہ بندی کے لیے مفید ہے۔ کچھ اپلوڈ نہیں ہوتا۔'),
      s('اندازاً ہے، چاند کا اعلان معتبر ہے',
        'اصل مہینہ چاند دیکھنے سے شروع ہوتا ہے، اس لیے مشاہدہ شدہ تاریخ ایک دن، کبھی دو دن، مختلف ہو سکتی ہے۔ رمضان اور عید کے لیے رویت ہلال کے اعلان سے تصدیق کریں۔'),
    ],
  },
  'tola-masha-ratti-converter': {
    en: [
      s('Convert gold weights between tola, masha, ratti and grams',
        'Enter a weight in tola, masha, ratti, or grams and see the equivalents in the other units — the system still used by jewellers across Pakistan and India, where 1 tola equals 12 masha, 1 masha equals 8 ratti, and 1 tola is about 11.66 grams. It helps you understand a jeweller quotation, compare an old family piece recorded in tola with a modern gram scale, or check a bill.',
        'Conversion is instant in your browser; nothing is uploaded.'),
      s('Weight only — not purity or price',
        'This converter changes units only. It says nothing about gold purity (karat), making charges, wastage, or the day rate, all of which decide the actual price and vary between jewellers and cities. Small rounding differences also appear because shops may round grams differently. Before buying or selling, confirm the weight on a calibrated scale, ask for the karat and per-gram rate in writing, and compare the total — not just the tola figure. For legal or inheritance documents, have the weight verified by a certified jeweller or authority.'),
    ],
    ur: [
      s('تولہ، ماشہ، رتی اور گرام بدلیں',
        'وزن کسی ایک اکائی میں لکھیں اور باقی اکائیوں میں برابر وزن دیکھیں۔ ایک تولہ بارہ ماشے، ایک ماشہ آٹھ رتی اور ایک تولہ تقریباً 11.66 گرام ہوتا ہے۔ تبدیلی براؤزر میں ہوتی ہے۔'),
      s('صرف وزن، قیمت نہیں',
        'قیراط، بنوائی اور دن کا ریٹ اصل قیمت طے کرتے ہیں۔ خرید و فروخت سے پہلے وزن مستند ترازو پر جانچیں اور ریٹ لکھ کر لیں۔'),
    ],
  },
  'typing-speed-calculator': {
    en: [
      s('Measure your typing speed and accuracy',
        'Type the passage shown and get your speed in words per minute (WPM) along with accuracy — useful practice for office jobs, data-entry tests, computer exams, and anyone who wants to type assignments faster. Repeat the test a few times; your first attempt on an unfamiliar keyboard or passage is usually your slowest.',
        'The test runs entirely in your browser; what you type is not uploaded or stored.'),
      s('How WPM is counted, and its limits',
        'Standard WPM counts every five characters, including spaces, as one word, so it can differ from a simple count of words you typed. Accuracy matters as much as speed: many employers and exams penalise errors, and fast-but-wrong typing scores poorly. Results vary with the passage difficulty, keyboard, posture, and whether autocorrect or predictive text is helping — turn those off for an honest measure. A short one-minute test also flatters speed compared with sustained typing over an hour. Use the score to track your own progress over weeks, not as an official certificate.'),
    ],
    ur: [
      s('ٹائپنگ کی رفتار ناپیں',
        'دکھایا گیا متن ٹائپ کریں اور الفاظ فی منٹ میں رفتار کے ساتھ درستگی حاصل کریں۔ دفتری ملازمت اور ڈیٹا انٹری ٹیسٹ کی مشق کے لیے مفید ہے۔ متن اپلوڈ نہیں ہوتا۔'),
      s('رفتار کیسے گنی جاتی ہے',
        'ہر پانچ حروف، خالی جگہ سمیت، ایک لفظ گنے جاتے ہیں۔ درستگی بھی اتنی ہی اہم ہے؛ تیز مگر غلط ٹائپنگ کے نمبر کم آتے ہیں۔ یہ اسکور سرکاری سرٹیفکیٹ نہیں۔'),
    ],
  },
  'instagram-caption-generator': {
    en: [
      s('Caption ideas for your Instagram post',
        'Choose a topic or mood and get ready-to-use caption lines for a photo, reel, or story — short one-liners, friendly questions that invite comments, and lines you can pair with hashtags. It is a starting point when the picture is ready but the words are not, whether for a personal account, a small business page, or a student project.',
        'Captions are assembled in your browser from built-in templates; nothing you enter is uploaded.'),
      s('Template-based, not AI — make it yours',
        'This generator combines pre-written phrases and templates; it is not AI, does not see your photo, and does not know your audience, so some suggestions will not fit and repeated use can sound generic. Edit every caption into your own voice, check that claims about a product or result are true, and avoid copying the same line across many posts. Hashtags help discovery only when they match the actual content; irrelevant popular tags can hurt trust. Never post a caption that promises something your photo, product, or service does not deliver.'),
    ],
    ur: [
      s('کیپشن کے خیالات',
        'موضوع یا مزاج منتخب کریں اور تصویر یا ریل کے لیے تیار کیپشن حاصل کریں۔ جب تصویر تیار ہو مگر الفاظ نہ سوجھیں تو یہ اچھا آغاز ہے۔ معلومات اپلوڈ نہیں ہوتیں۔'),
      s('یہ اے آئی نہیں',
        'یہ جنریٹر تیار سانچے جوڑتا ہے، آپ کی تصویر نہیں دیکھتا۔ ہر کیپشن اپنے انداز میں بدلیں، دعوے سچ رکھیں اور غیر متعلقہ ہیش ٹیگ نہ لگائیں۔'),
    ],
  },
  'youtube-title-generator': {
    en: [
      s('Title ideas for your YouTube video',
        'Enter your video topic or keyword and get title variations built around proven patterns — how-to, list, question, and curiosity formats — that you can adapt for a tutorial, vlog, review, or lesson. A clear title that states the benefit helps a viewer decide in a second whether to click, and helps YouTube understand what the video is about.',
        'Titles are generated in your browser from templates; your topic is not uploaded.'),
      s('Templates, not AI — honesty still decides clicks',
        'This tool rearranges your keyword into pre-written title patterns; it is not AI and cannot watch your video or know what actually happens in it. A title that overpromises — a result, price, or secret the video does not deliver — may earn a click once but loses watch time, trust, and subscribers. Keep the main keyword near the start, keep the title short enough to read on a phone, and make sure the thumbnail and title say the same thing. No title formula guarantees views or ranking; the video itself has to keep the promise.'),
    ],
    ur: [
      s('عنوان کے خیالات',
        'موضوع یا کلیدی لفظ لکھیں اور کیسے کریں، فہرست اور سوال والے انداز میں عنوانات حاصل کریں۔ واضح عنوان ناظر کو فوراً فیصلہ کرنے میں مدد دیتا ہے۔ موضوع اپلوڈ نہیں ہوتا۔'),
      s('سانچے ہیں، اے آئی نہیں',
        'یہ ٹول آپ کی ویڈیو نہیں دیکھ سکتا۔ جو وعدہ ویڈیو پوری نہ کرے وہ اعتماد کھو دیتا ہے۔ کوئی فارمولا ویوز یا رینکنگ کی ضمانت نہیں دیتا۔'),
    ],
  },
  'youtube-tag-generator': {
    en: [
      s('Tag ideas from your video keyword',
        'Enter your main keyword or topic and get a list of related tag phrases — long-tail variations, question forms, and common word orders — ready to copy into your video tags. Tags are a small supporting signal that can help YouTube understand misspellings and related searches, especially for a new channel whose topic is not yet obvious from its history.',
        'Tags are built in your browser from your keyword; nothing is uploaded.'),
      s('What tags can and cannot do',
        'This generator expands your keyword with template patterns; it is not AI, has no access to YouTube search data, and cannot tell you real search volume or competition. Modern YouTube ranking depends far more on title, thumbnail, watch time, and viewer satisfaction than on tags, so stuffing tags will not rescue a weak video. Use only tags that genuinely describe your content — misleading tags for unrelated popular topics violate YouTube policy and can harm the channel. Keep the list focused, put the exact main keyword first, and spend the saved time on the video itself.'),
    ],
    ur: [
      s('ٹیگ کے خیالات',
        'بنیادی کلیدی لفظ لکھیں اور متعلقہ ٹیگ جملوں کی فہرست حاصل کریں جو ویڈیو ٹیگز میں کاپی ہو سکیں۔ ٹیگز یوٹیوب کو موضوع سمجھنے میں معمولی مدد دیتے ہیں۔ کچھ اپلوڈ نہیں ہوتا۔'),
      s('ٹیگز کی حد',
        'یہ جنریٹر سانچوں سے لفظ پھیلاتا ہے، اے آئی نہیں اور اصل سرچ حجم نہیں بتا سکتا۔ رینکنگ عنوان، تھمب نیل اور واچ ٹائم پر زیادہ منحصر ہے۔ گمراہ کن ٹیگ نہ لگائیں۔'),
    ],
  },
  'bio-generator': {
    en: [
      s('A short bio for your profile',
        'Enter your role, skills, or interests and get concise bio lines for Instagram, LinkedIn, a portfolio, or a freelancer profile — one-line introductions, friendly versions, and professional versions you can copy and adjust. A good bio answers three things quickly: who you are, what you do, and what the reader should do next.',
        'Bios are assembled in your browser from templates; your details are not uploaded or stored.'),
      s('Template-based — truth and specifics win',
        'This generator fills pre-written patterns with the words you give it; it is not AI and does not know your experience, so the result is only as honest and specific as your input. Never keep a claim you cannot support — a degree, job title, client count, or result you do not have can cost you the opportunity when checked. Replace generic phrases with one concrete detail, such as your city, your main skill, or the kind of work you want. Check character limits in the app you paste into, and keep contact details you do not want public out of the bio.'),
    ],
    ur: [
      s('پروفائل کے لیے بائیو',
        'کردار یا مہارت لکھیں اور انسٹاگرام یا فری لانس پروفائل کے لیے مختصر بائیو حاصل کریں۔ اچھی بائیو بتاتی ہے آپ کون ہیں، کیا کرتے ہیں اور آگے کیا کرنا ہے۔ معلومات اپلوڈ نہیں ہوتیں۔'),
      s('سانچے ہیں، سچائی ضروری ہے',
        'یہ جنریٹر اے آئی نہیں اور آپ کا تجربہ نہیں جانتا۔ وہ دعویٰ نہ رکھیں جو ثابت نہ کر سکیں۔ عام جملوں کی جگہ ایک ٹھوس تفصیل رکھیں۔'),
    ],
  },
  'business-name-generator': {
    en: [
      s('Name ideas for a new business or brand',
        'Enter a keyword, industry, or the feeling you want and get business name combinations — descriptive names, invented word blends, and short brandable options — to start a shortlist for a shop, online store, agency, or YouTube channel. A good name is easy to say, easy to spell after hearing it once, and still available where you need it.',
        'Names are combined in your browser from word lists and templates; your idea is not uploaded.'),
      s('Ideas only — availability is your check',
        'This generator is template-based, not AI branding, and it cannot check whether a name is already used, trademarked, or available as a domain and social handle. Before printing anything, search the name on Google, Instagram, and your domain registrar, and check business registration and trademark rules in Pakistan or your country — a name that clashes with an existing brand can force an expensive rename. Say each finalist aloud, test how it looks in a logo and a web address, and ask a few customers what they think it sells. The generator gives options; the legal and market check is yours.'),
    ],
    ur: [
      s('کاروباری نام کے خیالات',
        'کلیدی لفظ یا شعبہ لکھیں اور دکان، آن لائن اسٹور یا چینل کے لیے ناموں کے امتزاج حاصل کریں۔ اچھا نام بولنے اور سن کر لکھنے میں آسان ہوتا ہے۔ خیال اپلوڈ نہیں ہوتا۔'),
      s('دستیابی خود جانچیں',
        'یہ جنریٹر اے آئی برانڈنگ نہیں اور ٹریڈ مارک یا ڈومین کی دستیابی نہیں جانچ سکتا۔ چھپائی سے پہلے گوگل، انسٹاگرام اور ڈومین پر تلاش کریں۔'),
    ],
  },
  'instagram-username-generator': {
    en: [
      s('Username ideas for Instagram',
        'Enter your name, niche, or a keyword and get username combinations with dots, underscores, and descriptive words — options for a personal account, a creator page, a small business, or a study account. Short, readable usernames are easier for people to remember, mention, and type correctly when they search for you.',
        'Usernames are combined in your browser; nothing you enter is uploaded.'),
      s('Availability and rules are not checked here',
        'This generator is template-based, not AI, and it has no connection to Instagram, so it cannot tell you whether a username is taken, reserved, or against platform rules. Try your favourites in the app itself and keep a few backups ready. Avoid usernames that impersonate a real person or brand, stuff in too many numbers and underscores, or will embarrass you when shared with an employer or client later. If the account is for a business, check the same name is available on other platforms and as a domain before committing to it everywhere.'),
    ],
    ur: [
      s('یوزر نیم کے خیالات',
        'نام یا شعبہ لکھیں اور نقطے و انڈر اسکور کے ساتھ یوزر نیم کے امتزاج حاصل کریں۔ مختصر نام یاد رکھنے اور تلاش کرنے میں آسان ہوتا ہے۔ کچھ اپلوڈ نہیں ہوتا۔'),
      s('دستیابی یہاں نہیں جانچی جاتی',
        'یہ جنریٹر انسٹاگرام سے منسلک نہیں، اس لیے نام لیا جا چکا ہے یا نہیں، یہ نہیں بتا سکتا۔ پسندیدہ نام ایپ میں آزمائیں اور متبادل تیار رکھیں۔'),
    ],
  },
  'spin-the-wheel': {
    en: [
      s('Spin a wheel to pick a winner or make a choice',
        'Add names, prizes, tasks, or options, spin the wheel, and let it land on one — for a classroom activity, a giveaway among followers, choosing who presents first, or settling a friendly decision where everyone agrees to accept the result. You can edit the entries, remove a winner after each spin, and spin again for the next round.',
        'The wheel runs in your browser; the names you enter are not uploaded.'),
      s('Fair for fun, not for serious draws',
        'The result uses your browser random number generator, which is fine for games and classroom choices but is not a certified draw system. For a prize giveaway with real value, follow the platform rules, keep a record of entries, and consider a verifiable method so participants can trust the outcome. The wheel cannot check for duplicate or fake entries — clean your list first. If a result is disputed, the honest fix is to agree the rules before spinning, not to keep re-spinning until someone likes the answer.'),
    ],
    ur: [
      s('پہیہ گھما کر انتخاب کریں',
        'نام یا اختیارات شامل کریں، پہیہ گھمائیں اور ایک نتیجہ حاصل کریں۔ کلاس کی سرگرمی یا دوستانہ فیصلے کے لیے مفید ہے جہاں سب نتیجہ قبول کریں۔ نام اپلوڈ نہیں ہوتے۔'),
      s('تفریح کے لیے ٹھیک ہے',
        'نتیجہ براؤزر کے رینڈم نمبر سے آتا ہے، مستند قرعہ اندازی نہیں۔ قیمتی انعام کے لیے اصول مانیں، ریکارڈ رکھیں اور قابل تصدیق طریقہ اختیار کریں۔'),
    ],
  },
  'random-picker': {
    en: [
      s('Pick a random name or item from a list',
        'Paste a list of names, entries, or options and let the picker choose one at random — a student to answer a question, a winner from comments, a topic for today practice, or who makes the tea. Picking again gives a fresh result, and removing each chosen item lets you draw several different winners without repeats.',
        'Selection happens in your browser; your list is not uploaded or stored.'),
      s('Random, with honest limits',
        'The choice uses your browser built-in random generator: good enough for classroom, family, and casual giveaway use, but not an audited or certified lottery system. It treats every line you paste as one entry, so duplicate names quietly get double chances — clean the list before picking. For a valuable prize or an official selection, publish the entry list and rules first and use a verifiable method participants can check. Agree before picking whether re-picks are allowed; re-rolling until a favourite wins is not random selection.'),
    ],
    ur: [
      s('بے ترتیب انتخاب کریں',
        'ناموں کی فہرست پیسٹ کریں اور بے ترتیب ایک منتخب کریں، مثلاً جواب دینے والا طالب علم یا تبصروں سے فاتح۔ فہرست اپلوڈ یا محفوظ نہیں ہوتی۔'),
      s('حدود',
        'یہ مستند لاٹری نظام نہیں۔ دہرایا گیا نام دوگنا موقع پاتا ہے، اس لیے فہرست پہلے صاف کریں۔ قیمتی انعام کے لیے اصول اور فہرست پہلے شائع کریں تاکہ سب کو اعتماد ہو۔'),
    ],
  },
  'team-name-generator': {
    en: [
      s('Name ideas for your team, group, or squad',
        'Pick a style — funny, professional, sporty, or tech — add a keyword if you like, and get team name combinations for a cricket or football side, a class project group, a gaming squad, a quiz team, or an office department. A memorable name is short enough to chant or type, and clear enough that new members understand the group at a glance.',
        'Names are combined in your browser from word lists; nothing is uploaded.'),
      s('Templates, and checks before you commit',
        'This generator mixes adjectives, animals, and theme words from templates; it is not AI and does not know your group, your school, or your league rules. Check that a favourite name is not already used by another team in your tournament or platform, is not offensive in Urdu, English, or another language your audience speaks, and can be shortened into a handle or jersey print. For a business or public team, also check trademark and social availability. Shortlist three, let the team vote, and keep the runner-up as a backup.'),
    ],
    ur: [
      s('ٹیم کے نام کے خیالات',
        'انداز منتخب کریں اور کرکٹ ٹیم، کلاس گروپ یا گیمنگ اسکواڈ کے نام حاصل کریں۔ یادگار نام مختصر ہوتا ہے اور نئے ارکان کو گروپ فوراً سمجھ آتا ہے۔ کچھ اپلوڈ نہیں ہوتا۔'),
      s('فیصلے سے پہلے جانچیں',
        'یہ جنریٹر سانچوں سے نام جوڑتا ہے، اے آئی نہیں۔ دیکھ لیں نام پہلے سے استعمال نہ ہو اور کسی زبان میں ناگوار نہ لگے۔ ٹیم سے ووٹ کرائیں۔'),
    ],
  },

  // DEC-146 content batch D (F-19/F-40): unique EN+UR.
'yaml-formatter': {
    en: [
      s('Format and check YAML safely',
        'Paste YAML from a Docker Compose file, GitHub Actions workflow, Kubernetes manifest or app config and the formatter re-indents it consistently, so nested keys line up and structure is easy to scan. It also surfaces basic syntax problems such as bad indentation or a missing colon before you commit the file and wait for a pipeline to fail.',
        'Formatting happens in your browser. Config files often contain hostnames, paths and sometimes secrets, so nothing is uploaded or stored here — but still remove real passwords and tokens before sharing a file with anyone.'),
      s('YAML rules that catch people out',
        'YAML uses spaces for indentation, never tabs, and two spaces per level is the common convention. Values like yes, no, on and off can be read as booleans by some parsers, and a value containing a colon or hash sign usually needs quotes. Anchors, aliases and multi-line strings are valid YAML, but a formatter may present them differently from how you wrote them, so review the result before replacing your original file.'),
    ],
    ur: [
      s('YAML کو درست شکل دیں',
        'Docker Compose یا GitHub Actions کی YAML لگائیں، ٹول انڈینٹ درست کر کے ڈھانچہ واضح کرتا ہے اور غلط انڈینٹ یا رہ گیا کولن جیسی غلطیاں دکھاتا ہے۔',
        'کام براؤزر میں ہوتا ہے، کچھ اپلوڈ نہیں ہوتا۔ اصل پاس ورڈ اور ٹوکن بانٹنے سے پہلے نکال دیں۔ YAML میں ٹیب نہیں، خالی جگہ استعمال ہوتی ہے اور ہر سطح پر دو خالی جگہیں عام اصول ہیں۔'),
    ],
  },
  'jwt-decoder': {
    en: [
      s('Read a JWT header and payload',
        'Paste a JSON Web Token and the decoder splits it into its three parts and shows the header and payload as readable JSON: the signing algorithm, issuer, subject, expiry time and any custom claims. Developers use it to check why an API rejected a token, whether it has expired, or which user and roles it claims to represent.',
        'Decoding is done locally in your browser. A token is a credential, so never paste a live production token into a site you do not trust, and never share one in chat, tickets or screenshots.'),
      s('Decoding is not verification',
        'Anyone can decode a JWT because the payload is only Base64URL-encoded, not encrypted. Seeing claims proves nothing about who issued the token. Trust comes from verifying the signature with the correct key on your server and checking expiry, issuer and audience. This tool does not verify signatures and cannot tell you a token is genuine. Never put secrets or sensitive personal data in a JWT payload, because every holder can read it.'),
    ],
    ur: [
      s('JWT پڑھیں',
        'ٹوکن لگائیں، ہیڈر اور پے لوڈ پڑھنے کے قابل JSON میں نظر آئے گا: الگورتھم، جاری کنندہ، صارف اور میعاد۔ اس سے معلوم ہوتا ہے کہ API نے ٹوکن کیوں رد کیا۔',
        'ڈی کوڈنگ براؤزر میں ہوتی ہے۔ ٹوکن اسناد ہے، اصل پروڈکشن ٹوکن کسی غیر بھروسے والی جگہ نہ لگائیں۔'),
      s('ڈی کوڈ کرنا تصدیق نہیں',
        'پے لوڈ خفیہ نہیں، صرف Base64URL میں لکھا ہے، ہر رکھنے والا پڑھ سکتا ہے۔ اصل بھروسا سرور پر دستخط کی تصدیق سے آتا ہے، یہ ٹول وہ نہیں کرتا۔'),
    ],
  },
  'regex-tester': {
    en: [
      s('Test a regular expression against real text',
        'Enter a pattern, add flags such as global, case-insensitive or multiline, then paste sample text to see every match highlighted with its groups. It is the quick way to build patterns for emails, phone numbers, dates, log lines or search-and-replace work without repeatedly running your whole application.',
        'Testing runs in your browser, so sample logs or customer text you paste are not uploaded. Still, replace real personal data with invented examples when you can.'),
      s('Flavours, greediness and safety',
        'This tester follows JavaScript regular expression syntax. Python, PHP, Java and .NET differ in details such as lookbehind support and named groups, so a pattern that works here may need small changes elsewhere. Quantifiers like .* are greedy by default and can swallow more than intended; lazy forms like .*? often fix that. Avoid nested quantifiers on long input, because some patterns can backtrack catastrophically and freeze the tab. Test with edge cases: empty text, line breaks, and text that should not match.'),
    ],
    ur: [
      s('ریجیکس آزمائیں',
        'پیٹرن اور فلیگ لگائیں، نمونہ متن پر تمام میچ اور گروپ دیکھیں۔ ای میل، فون یا لاگ لائن کے پیٹرن بنانے کا تیز طریقہ ہے۔',
        'جانچ براؤزر میں ہوتی ہے، متن اپلوڈ نہیں ہوتا۔ اصل ذاتی معلومات کی جگہ فرضی مثالیں بہتر ہیں۔'),
      s('حدود',
        'یہ JavaScript ریجیکس ہے، دیگر زبانوں میں معمولی فرق ہو سکتا ہے۔ .* ضرورت سے زیادہ پکڑ سکتا ہے، .*? اکثر حل ہے۔ نہ ملنے والی مثالوں سے بھی جانچیں۔'),
    ],
  },
  'csv-to-json-converter': {
    en: [
      s('Turn spreadsheet rows into JSON',
        'Paste CSV data or load a CSV file and the converter produces a JSON array, using the first row as keys for each object. That is the shape most APIs, JavaScript apps and data imports expect, so a sheet exported from Excel or Google Sheets becomes usable in code in seconds.',
        'Conversion runs in your browser. Customer lists, marks sheets and sales data are not uploaded or stored, which matters when the file contains phone numbers or addresses.'),
      s('Headers, quotes and types',
        'Keep the header row clean: short names without spaces make better JSON keys, and duplicate headers will overwrite each other. Fields containing commas must be quoted in the CSV, as spreadsheet exports already do. Values stay as text unless the converter detects numbers or booleans, so check IDs and phone numbers carefully — a leading zero can be lost if a value is treated as a number, and dates may remain strings that your code must parse itself.'),
    ],
    ur: [
      s('CSV کو JSON بنائیں',
        'CSV لگائیں، پہلی سطر کلید بن کر JSON فہرست تیار ہو جاتی ہے جو API اور JavaScript ایپس مانگتی ہیں۔ Excel سے نکلی فائل کوڈ کے قابل ہو جاتی ہے۔',
        'تبدیلی براؤزر میں ہوتی ہے، فہرست یا نمبر اپلوڈ نہیں ہوتے۔'),
      s('احتیاط',
        'ہیڈر چھوٹے رکھیں، دہرائے گئے ہیڈر ایک دوسرے کو مٹا سکتے ہیں۔ شناختی اور فون نمبر جانچیں، عدد سمجھے جانے پر شروع کا صفر ختم ہو سکتا ہے۔'),
    ],
  },
  'json-to-csv-converter': {
    en: [
      s('Turn JSON records into a spreadsheet file',
        'Paste a JSON array of objects, such as an API response or a database export, and download it as CSV that Excel and Google Sheets open directly. Each object becomes a row and each key becomes a column, which is ideal for sharing order lists, user reports or survey results with people who do not read JSON.',
        'Everything is converted in your browser, so exports containing emails or order details never leave your device.'),
      s('Nested data needs flattening',
        'CSV is flat, so nested objects and arrays inside a record cannot keep their structure. They are either flattened into dotted column names or written as text, and either way some detail can become hard to use in a spreadsheet. Records with different keys produce empty cells where a key is missing. Before sharing, open the CSV and check totals, dates and long ID numbers, because spreadsheet apps may reformat numbers, drop leading zeros or turn codes into dates.'),
    ],
    ur: [
      s('JSON کو CSV بنائیں',
        'JSON فہرست لگائیں اور CSV ڈاؤن لوڈ کریں جو Excel میں کھلتی ہے۔ ہر ریکارڈ سطر اور ہر کلید کالم بن جاتی ہے، رپورٹ بانٹنے کے لیے آسان۔',
        'تبدیلی براؤزر میں ہوتی ہے، تفصیل آلے سے باہر نہیں جاتی۔'),
      s('حد',
        'CSV چپٹی ہے، اندرونی آبجیکٹ اور فہرستیں شکل برقرار نہیں رکھ سکتیں۔ بانٹنے سے پہلے تاریخ، لمبے نمبر اور شروع کے صفر جانچیں، اسپریڈشیٹ انہیں بدل سکتی ہے۔'),
    ],
  },
  'xml-to-json-converter': {
    en: [
      s('Convert XML feeds and configs to JSON',
        'Paste XML from an RSS feed, a sitemap, an Android layout, a SOAP response or an old config file and get equivalent JSON that modern JavaScript tools can consume. Elements become keys, repeated elements become arrays, and text content is preserved so you can inspect the structure quickly.',
        'Conversion is local to your browser. XML from internal systems can contain endpoints and identifiers, so keeping it off a server is the safer default.'),
      s('Attributes and ambiguity',
        'XML and JSON do not map perfectly. Attributes need a naming convention, often a prefix, to sit beside child elements, and a single child may become an object while two children become an array, which can break code that expects one shape. Mixed content, namespaces, comments and processing instructions may be simplified or dropped. Treat the output as a faithful reading aid and a starting point for migration, then validate it against your own schema before production use.'),
    ],
    ur: [
      s('XML کو JSON بنائیں',
        'RSS، سائٹ میپ یا پرانی ترتیب کا XML لگائیں اور برابر JSON پائیں۔ عناصر کلید اور دہرائے گئے عناصر فہرست بنتے ہیں۔',
        'تبدیلی براؤزر میں ہوتی ہے، اندرونی XML سرور پر نہیں جاتا۔'),
      s('ابہام',
        'XML اور JSON کا میل مکمل نہیں۔ ایک عنصر آبجیکٹ اور دو فہرست بن سکتے ہیں۔ نیم اسپیس سادہ ہو سکتے ہیں۔ نتیجہ اپنی اسکیما سے جانچ کر استعمال کریں۔'),
    ],
  },
  'timestamp-converter': {
    en: [
      s('Convert Unix timestamps to readable dates',
        'Enter a Unix timestamp in seconds or milliseconds and see the matching date and time, or pick a date and get its timestamp. Developers use this constantly when reading API responses, database rows, log files and token expiry claims, where times are stored as numbers rather than readable dates.',
        'Conversion happens in your browser using your device clock and timezone settings.'),
      s('Seconds, milliseconds and timezones',
        'A current timestamp in seconds has 10 digits; in milliseconds it has 13. Mixing them up lands you in 1970 or tens of thousands of years ahead, the classic sign of the wrong unit. A Unix timestamp itself is timezone-free — it marks one instant worldwide — but the readable date depends on the timezone you display it in, so the same value is a different wall-clock time in Karachi and in London. Always state the timezone when sharing a converted time, and remember your device clock being wrong will skew now-based results.'),
    ],
    ur: [
      s('ٹائم اسٹیمپ کو تاریخ بنائیں',
        'سیکنڈ یا ملی سیکنڈ میں ٹائم اسٹیمپ لکھ کر تاریخ دیکھیں، یا تاریخ سے ٹائم اسٹیمپ لیں۔ API، ڈیٹا بیس اور لاگ میں یہ روز کام آتا ہے۔',
        'تبدیلی براؤزر میں آلے کی گھڑی اور ٹائم زون کے مطابق ہوتی ہے۔'),
      s('اکائی اور ٹائم زون',
        'سیکنڈ میں دس اور ملی سیکنڈ میں تیرہ ہندسے ہوتے ہیں؛ غلط اکائی 1970 لے جائے گی۔ دکھائی دینے والا وقت شہر کے مطابق بدلتا ہے، ٹائم زون ضرور لکھیں۔'),
    ],
  },
  'password-strength-checker': {
    en: [
      s('Check how strong a password really is',
        'Type a password or a pattern you are considering and the checker estimates its strength from length, character variety and predictability, with practical suggestions to improve it. Length matters most: a long passphrase of several unrelated words usually beats a short password crowded with symbols.',
        'Checking runs in your browser and the password is not sent or stored. Even so, the safest habit is to test a similar pattern rather than the exact password you use for banking or email, and never type a real password into any site you do not trust.'),
      s('What strength scores cannot promise',
        'A score is an estimate against guessing attacks, not a guarantee. A strong password reused on another site still falls if that site leaks it, and no password protects an account without two-factor authentication where it is offered. Avoid names, birthdays, keyboard walks and famous quotes, because cracking tools try those first. Use a unique password per account, keep them in a reputable password manager, and turn on two-factor authentication for important accounts.'),
    ],
    ur: [
      s('پاس ورڈ کی مضبوطی جانچیں',
        'پاس ورڈ کا انداز لکھیں، ٹول لمبائی اور اندازے کی آسانی دیکھ کر مضبوطی اور تجاویز دیتا ہے۔ چند الفاظ کا لمبا جملہ اکثر چھوٹے علامتی پاس ورڈ سے بہتر ہے۔',
        'جانچ براؤزر میں ہوتی ہے، پاس ورڈ محفوظ نہیں ہوتا۔ اصل بینک پاس ورڈ یہاں نہ لکھیں۔'),
      s('حد',
        'اسکور اندازہ ہے، ضمانت نہیں۔ دہرایا گیا پاس ورڈ لیک ہونے پر کام نہیں آتا۔ ہر اکاؤنٹ کا الگ پاس ورڈ، پاس ورڈ مینیجر اور دو مرحلہ تصدیق استعمال کریں۔'),
    ],
  },
  'cps-test': {
    en: [
      s('Measure your clicks per second',
        'Click or tap the test area as fast as you can for the chosen duration and the test reports your clicks per second along with the total count. Gamers use it to compare mice, grip styles and clicking techniques such as jitter or butterfly clicking, and to track whether practice is actually improving speed.',
        'The test runs entirely in your browser; no account is needed and results stay on your device unless you choose to share them.'),
      s('Why scores vary between runs',
        'Short tests flatter burst speed, while longer ones expose fatigue, so compare scores only at the same duration. Hardware matters too: a mouse with a light switch, a high polling rate and a stable surface will outscore a worn laptop trackpad, and touchscreen taps behave differently again. Browser and device lag can also swallow clicks at very high rates. Warm up first, keep your wrist relaxed, and stop if clicking hurts — speed is not worth a strain injury.'),
    ],
    ur: [
      s('فی سیکنڈ کلک ناپیں',
        'مقررہ وقت میں تیزی سے کلک کریں، ٹول فی سیکنڈ کلک اور کل تعداد بتاتا ہے۔ گیمرز ماؤس اور تکنیک اسی سے جانچتے ہیں۔',
        'ٹیسٹ براؤزر میں چلتا ہے، نتیجہ آلے پر رہتا ہے۔'),
      s('نتیجہ کیوں بدلتا ہے',
        'چھوٹا ٹیسٹ اچانک رفتار اور لمبا تھکن دکھاتا ہے، موازنہ ایک ہی وقت پر کریں۔ ہلکا ماؤس بہتر نتیجہ دے گا۔ کلائی آرام دہ رکھیں، درد ہو تو رک جائیں۔'),
    ],
  },
  'reaction-time-test': {
    en: [
      s('Test how fast you react',
        'Wait for the signal, then click or tap the moment it changes. The test measures the gap in milliseconds and averages several rounds, because a single attempt is mostly luck. It is a fun benchmark for gamers and a simple way to notice how sleep, caffeine or distraction affect your responses.',
        'Everything runs locally in your browser and no result is uploaded.'),
      s('What affects your score',
        'A typical human visual reaction time is roughly 200 to 300 milliseconds, and scores far below that usually mean anticipation rather than reaction. Your display refresh rate, mouse or touchscreen latency and browser load all add delay that is not your fault, so treat the number as a comparison with your own past attempts on the same device, not as a medical or scientific measurement. Guessing early invalidates a round. Rest between rounds, focus on the signal area, and do not use this test to judge fitness to drive or work.'),
    ],
    ur: [
      s('ردعمل کی رفتار جانچیں',
        'اشارہ بدلتے ہی کلک کریں۔ ٹول ملی سیکنڈ ناپ کر کئی کوششوں کی اوسط نکالتا ہے، کیونکہ ایک کوشش قسمت ہوتی ہے۔',
        'سب براؤزر میں ہوتا ہے، نتیجہ اپلوڈ نہیں ہوتا۔'),
      s('اسکور کی حد',
        'عام ردعمل 200 سے 300 ملی سیکنڈ ہوتا ہے، بہت کم اسکور اکثر اندازے کا نتیجہ ہے۔ اسکرین اور ماؤس کی سستی بھی شامل ہے، اسے طبی پیمائش نہ سمجھیں۔'),
    ],
  },
  'keyboard-tester': {
    en: [
      s('Check every key on your keyboard',
        'Press keys one by one and the on-screen keyboard lights up each key it receives, so dead, stuck or double-firing keys stand out immediately. Use it after a spill, when buying a used laptop, or when a game or shortcut stops responding and you need to know whether the problem is hardware or software.',
        'Key presses are read in your browser only and are not recorded or sent anywhere. Do not type passwords while testing, as a habit, even though this page does not store them.'),
      s('Reading the results',
        'A key that never lights up may be faulty, blocked by debris, or simply not exposed to the browser — some Fn combinations, media keys and laptop-specific keys are handled by the operating system and never reach a web page. Ghosting, where certain key combinations drop a press, is a hardware limit of many cheap keyboards and matters for gaming. If a key registers twice for one press, the switch may be worn or dirty; cleaning or replacing the keycap or switch is a hardware fix, not a setting.'),
    ],
    ur: [
      s('ہر کلید جانچیں',
        'کلیدیں دبائیں، اسکرین کا کی بورڈ ہر موصول کلید روشن کرتا ہے۔ خراب یا دو بار لگنے والی کلید فوراً نظر آتی ہے، خاص کر استعمال شدہ لیپ ٹاپ خریدتے وقت۔',
        'دباؤ صرف براؤزر میں پڑھا جاتا ہے، ریکارڈ نہیں ہوتا۔ جانچ میں پاس ورڈ نہ لکھیں۔'),
      s('نتیجہ سمجھیں',
        'کچھ Fn اور میڈیا کلیدیں نظام خود سنبھالتا ہے، صفحے تک نہیں پہنچتیں۔ ایک دباؤ پر دو بار لگنا گندے یا گھسے سوئچ کی نشانی ہو سکتی ہے۔'),
    ],
  },
  'mic-test': {
    en: [
      s('Check your microphone before a call',
        'Allow microphone access and speak at your normal volume to see the level meter move and hear a short playback of your own voice. It answers the questions that matter before an interview, class or recording: is the right microphone selected, is it too quiet or clipping, and is background noise drowning you out?',
        'Audio is processed in your browser for the level meter and playback. This page does not upload or store your recording, but only grant microphone permission on sites you trust, and check the browser indicator to confirm which site is listening.'),
      s('Fixing common problems',
        'If the meter does not move, check that the browser has permission, the correct input device is selected in system settings, and any headset mute switch is off. Flat, distorted audio usually means you are too close or the gain is too high; faint audio means the opposite. Echo on calls often comes from speakers feeding back into the microphone, so headphones help. Close other apps that may be holding the microphone, then reload and test again.'),
    ],
    ur: [
      s('کال سے پہلے مائیک جانچیں',
        'اجازت دے کر بولیں، لیول میٹر ہلے گا اور اپنی آواز سنائی دے گی۔ انٹرویو سے پہلے درست مائیک، آواز کی سطح اور شور معلوم ہو جائے گا۔',
        'آواز براؤزر میں رہتی ہے، ریکارڈنگ اپلوڈ نہیں ہوتی۔ اجازت صرف بھروسے والی سائٹ کو دیں۔'),
      s('مسئلے حل کریں',
        'میٹر نہ ہلے تو اجازت، منتخب آلہ اور میوٹ بٹن جانچیں۔ پھٹی آواز زیادہ قربت یا گین سے ہوتی ہے۔ گونج کے لیے ہیڈفون استعمال کریں۔'),
    ],
  },
  'webcam-test': {
    en: [
      s('Preview your webcam before you join',
        'Allow camera access and the test shows your live preview, so you can check framing, lighting, focus and whether the correct camera is selected before an interview, online class or meeting. It is far better to discover a covered lens or a ceiling-facing laptop camera here than in front of everyone.',
        'The preview is rendered in your browser. This page does not upload, record or store your video. Only grant camera permission to sites you trust, and watch for the browser or device camera indicator whenever the camera is active.'),
      s('Improving the picture, and privacy habits',
        'Face a window or lamp rather than sitting with bright light behind you, raise the camera to eye level, and clean the lens — a surprising share of blurry webcams is simply a fingerprint. If no preview appears, check browser permission, close other apps using the camera, and confirm the right device in system settings. When you are done, close the tab or revoke permission, and consider a physical lens cover for everyday privacy.'),
    ],
    ur: [
      s('ویب کیم پہلے دیکھیں',
        'اجازت دیں، براہ راست تصویر سے فریم، روشنی، فوکس اور درست کیمرہ جانچیں۔ ڈھکا لینز میٹنگ سے پہلے معلوم ہونا بہتر ہے۔',
        'تصویر براؤزر میں دکھتی ہے، ویڈیو اپلوڈ یا ریکارڈ نہیں ہوتی۔ اجازت صرف بھروسے والی سائٹ کو دیں۔'),
      s('تصویر اور پرائیویسی',
        'روشنی کی طرف رخ کریں، کیمرہ آنکھ کی سطح پر رکھیں، لینز صاف کریں۔ تصویر نہ آئے تو اجازت جانچیں اور دوسری ایپس بند کریں۔ کام ختم ہو تو ٹیب بند کریں۔'),
    ],
  },
  'typing-test': {
    en: [
      s('Measure typing speed and accuracy',
        'Type the passage shown and the test reports words per minute, accuracy and errors as you go. Students preparing for office or data-entry work, and anyone who writes all day, can use it to set a baseline and watch real progress over weeks of practice.',
        'The test runs in your browser and your typing is not uploaded or stored.'),
      s('How WPM is counted, and how to improve',
        'Words per minute here follows the standard convention of five characters per word, including spaces, so scores are comparable across tests. Accuracy matters more than raw speed: fast typing full of corrections is slower in real work than steady typing at a slightly lower speed. To improve, keep fingers on the home row, look at the screen rather than the keys, practise in short daily sessions, and work on the specific letters you miss. Scores vary with the passage, keyboard and tiredness, so judge progress by your average over several tests, not one best run.'),
    ],
    ur: [
      s('ٹائپنگ رفتار ناپیں',
        'پیراگراف لکھیں، ٹول فی منٹ الفاظ، درستگی اور غلطیاں بتاتا ہے۔ دفتر یا ڈیٹا انٹری کی تیاری میں پیش رفت دیکھنے کے لیے مفید ہے۔',
        'ٹیسٹ براؤزر میں چلتا ہے، ٹائپنگ اپلوڈ نہیں ہوتی۔'),
      s('درستگی پہلے',
        'معیاری اصول پانچ حروف فی لفظ ہے۔ غلطیوں بھری تیز ٹائپنگ اصل کام میں سست پڑتی ہے۔ انگلیاں درمیانی قطار پر رکھیں اور روز مختصر مشق کریں۔'),
    ],
  },
  'hash-generator': {
    en: [
      s('Generate a hash fingerprint of any text',
        'Enter text and generate its hash with common algorithms such as SHA-256, SHA-512, SHA-1 or MD5. A hash is a fixed-length fingerprint: the same input always gives the same output, and changing one character changes the result completely. Developers use hashes to verify file integrity, compare data without exposing it, and check downloads against published checksums.',
        'Hashing runs in your browser, so the text you enter is not uploaded or stored. Do not paste real passwords into any online tool as a habit, even a local one.'),
      s('Hashing is not encryption',
        'A hash cannot be reversed to recover the original text, and it is not encryption — there is no key and no decryption step. That also means a plain fast hash is the wrong way to store passwords: attackers can guess billions of candidates per second. Password storage needs a slow, salted password hashing function such as bcrypt, scrypt or Argon2 on the server. For integrity checks, prefer SHA-256 or stronger; MD5 and SHA-1 are broken for security purposes and suitable only for non-security checksums.'),
    ],
    ur: [
      s('متن کا ہیش بنائیں',
        'متن سے SHA-256 یا دیگر الگورتھم کا ہیش پائیں۔ ایک حرف بدلنے سے نتیجہ مکمل بدل جاتا ہے، اسی سے فائل کی سالمیت جانچی جاتی ہے۔',
        'ہیش براؤزر میں بنتا ہے، متن اپلوڈ نہیں ہوتا۔ اصل پاس ورڈ آن لائن ٹول میں نہ لکھیں۔'),
      s('ہیش انکرپشن نہیں',
        'ہیش سے اصل متن واپس نہیں ملتا اور اس میں کلید نہیں ہوتی۔ پاس ورڈ کے لیے سست نمک والا طریقہ جیسے bcrypt یا Argon2 چاہیے۔ MD5 سیکیورٹی کے لیے ٹوٹ چکا ہے۔'),
    ],
  },
  'sha-256-generator': {
    en: [
      s('Create a SHA-256 hash instantly',
        'Type or paste text and get its SHA-256 hash as 64 hexadecimal characters. SHA-256 is the workhorse of modern integrity checking: software downloads, blockchain records, certificate fingerprints and API signatures all rely on it. If two files or texts produce the same SHA-256 hash, they are for practical purposes identical.',
        'The hash is computed in your browser. Your text is not uploaded, logged or stored, so you can hash internal strings without sending them to a server.'),
      s('Using SHA-256 correctly',
        'SHA-256 is a one-way fingerprint, not encryption, and there is no way to recover the input from the output. It is also too fast to store passwords safely on its own; use Argon2, bcrypt or scrypt with a unique salt for that job. When comparing a download against a published checksum, compute the hash of the file itself, not of its name, and make sure you obtained the expected checksum from the official source — a checksum copied from the same untrusted place as the file proves little.'),
    ],
    ur: [
      s('SHA-256 ہیش بنائیں',
        'متن لکھ کر 64 ہیکس حروف کا ہیش پائیں۔ ڈاؤن لوڈ، سرٹیفکیٹ اور API دستخط میں یہی معیار ہے؛ ایک جیسا ہیش عملی طور پر ایک جیسی فائل ہے۔',
        'ہیش براؤزر میں بنتا ہے، متن اپلوڈ یا محفوظ نہیں ہوتا۔'),
      s('درست استعمال',
        'یہ یک طرفہ فنگر پرنٹ ہے، انکرپشن نہیں۔ پاس ورڈ کے لیے اکیلا بہت تیز ہے، Argon2 یا bcrypt استعمال کریں۔ متوقع چیک سم سرکاری ذریعے سے لیں۔'),
    ],
  },
  'md5-generator': {
    en: [
      s('Generate an MD5 checksum',
        'Enter text and get its MD5 hash as 32 hexadecimal characters. MD5 still appears in older systems, file mirrors and legacy databases, so generating one is useful when you must match a checksum a system already publishes or compare data with an old record.',
        'Hashing happens in your browser; the text is not uploaded or stored.'),
      s('MD5 is broken for security',
        'Be clear about the limit: MD5 is not safe for passwords, signatures or proving a file has not been tampered with. Collision attacks can craft two different inputs with the same MD5 hash, and its speed lets attackers guess passwords at enormous rates. Never store passwords as MD5, with or without a salt. Use SHA-256 or stronger for integrity, and Argon2, bcrypt or scrypt for password storage. Keep MD5 only for non-security checksums and compatibility with systems you do not control. When you migrate a legacy system, record both the old MD5 and a new SHA-256 during the transition so old records still match while new checks use the stronger hash.'),
    ],
    ur: [
      s('MD5 چیک سم بنائیں',
        'متن سے 32 ہیکس حروف کا MD5 پائیں۔ پرانے نظاموں کے موجودہ چیک سم سے ملان میں یہ کام آتا ہے۔',
        'ہیش براؤزر میں بنتا ہے، متن اپلوڈ نہیں ہوتا۔'),
      s('سیکیورٹی کے لیے ٹوٹ چکا ہے',
        'MD5 پاس ورڈ یا دستخط کے لیے محفوظ نہیں، دو مختلف متن کا ایک MD5 بن سکتا ہے۔ سالمیت کے لیے SHA-256 اور پاس ورڈ کے لیے Argon2 استعمال کریں۔'),
    ],
  },
  'hmac-generator': {
    en: [
      s('Sign a message with HMAC',
        'Enter a message and a secret key, choose an algorithm such as HMAC-SHA256, and generate the authentication code. APIs and webhooks use HMAC so the receiver can confirm a message really came from a holder of the shared secret and was not altered in transit — payment callbacks and signed webhook payloads are the classic examples.',
        'Generation runs in your browser and neither message nor key is uploaded or stored. Treat the key as a credential: use a test key here, never paste a live production secret into any web page, and rotate any secret you suspect has been exposed.'),
      s('How verification works',
        'The receiver recomputes the HMAC over the exact bytes received, using the same key and algorithm, and compares it with the supplied value using a constant-time comparison. Small differences break it: re-serialised JSON, changed whitespace, a different character encoding or a timestamp format change all produce a different code. HMAC proves authenticity and integrity, not secrecy — the message itself remains readable, so use HTTPS as well. Prefer SHA-256 or stronger; avoid HMAC-MD5 in new systems.'),
    ],
    ur: [
      s('HMAC دستخط بنائیں',
        'پیغام اور خفیہ کلید سے تصدیقی کوڈ بنائیں۔ API اور ویب ہک اسی سے جانچتے ہیں کہ پیغام اصل بھیجنے والے کا ہے اور بدلا نہیں گیا۔',
        'کوڈ براؤزر میں بنتا ہے، کلید اپلوڈ نہیں ہوتی۔ یہاں آزمائشی کلید رکھیں، اصل راز نہ لگائیں۔'),
      s('تصدیق',
        'وصول کنندہ اسی کلید سے اصل بائٹس پر دوبارہ کوڈ نکال کر ملاتا ہے۔ شکل یا خالی جگہ بدلنے سے کوڈ بدل جاتا ہے۔ یہ رازداری نہیں، HTTPS بھی چاہیے۔'),
    ],
  },
  'url-encoder': {
    en: [
      s('Percent-encode text for a URL',
        'Type text containing spaces, Urdu or other non-English characters, or symbols such as ampersand and question mark, and the encoder converts it into percent-encoded form that can travel safely inside a web address. This is what browsers do behind the scenes when you share a link containing a search query or a file name with spaces.',
        'Encoding runs in your browser; nothing you type is uploaded or stored.'),
      s('Component encoding versus whole URLs',
        'Encode the part that varies — a query value, a path segment, a file name — not an entire URL, because encoding the whole address would also encode the slashes and colon that give it structure. A space becomes %20 in most contexts; the plus sign for spaces belongs to form encoding in query strings and means something different in a path. Encoding is not encryption and not a security filter: anyone can decode it, and encoded input still needs proper validation on the server.'),
    ],
    ur: [
      s('URL انکوڈ کریں',
        'خالی جگہ، اردو حروف یا علامتوں والا متن فیصد شکل میں بدلیں تاکہ ویب پتے میں محفوظ جائے، جیسے تلاش کے الفاظ والا لنک۔',
        'انکوڈنگ براؤزر میں ہوتی ہے، متن اپلوڈ نہیں ہوتا۔'),
      s('حصہ انکوڈ کریں',
        'بدلنے والا حصہ انکوڈ کریں، پورا پتہ نہیں، ورنہ سلیش بھی انکوڈ ہو جائے گا۔ یہ خفیہ کاری نہیں، ہر کوئی پڑھ سکتا ہے اور سرور جانچ پھر بھی ضروری ہے۔'),
    ],
  },
  'url-decoder': {
    en: [
      s('Decode a percent-encoded URL',
        'Paste an encoded address or query string full of %20, %2F and similar sequences and read it as normal text again. It helps when debugging redirect links, inspecting tracking parameters, recovering a readable file name, or checking where a shortened or wrapped link actually points.',
        'Decoding runs in your browser, so links containing tokens or personal parameters are not sent to a server. Still avoid sharing decoded links that carry private tokens.'),
      s('Decoding is not the same as trusting',
        'A decoded link can still lead somewhere harmful, and double-encoded values may need decoding twice before the real destination shows. Check the actual domain letter by letter before opening anything from an unknown sender, because look-alike domains hide well inside long encoded strings. Plus signs are ambiguous: in a query string they usually mean a space, in a path they are literal. If decoding fails, the input probably contains a stray percent sign that was never encoded properly.'),
    ],
    ur: [
      s('URL ڈی کوڈ کریں',
        '%20 جیسی علامتوں بھرا پتہ عام متن میں پڑھیں۔ ری ڈائریکٹ، ٹریکنگ پیرامیٹر اور چھپے لنک کی اصل منزل جانچنے میں مدد ملتی ہے۔',
        'ڈی کوڈنگ براؤزر میں ہوتی ہے، ٹوکن والے لنک سرور کو نہیں جاتے۔'),
      s('بھروسا نہ کریں',
        'ڈی کوڈ شدہ لنک بھی نقصان دہ ہو سکتا ہے۔ کھولنے سے پہلے اصل ڈومین حرف بہ حرف جانچیں، ملتے جلتے نام لمبی سطر میں چھپ جاتے ہیں۔'),
    ],
  },
  'html-formatter': {
    en: [
      s('Beautify messy HTML',
        'Paste compressed, minified or poorly indented HTML and the formatter re-indents tags and attributes into a readable structure, so you can find the unclosed div, the nested list or the misplaced closing tag that is breaking your layout. It is equally useful for reading the markup of an email template or a copied page section.',
        'Formatting is done in your browser. Page source from internal tools or client work is not uploaded or stored.'),
      s('Formatting changes whitespace, not meaning — mostly',
        'A formatter should not change what the page renders, but whitespace can matter in a few places: inside pre and textarea elements, between inline elements where a space appears on screen, and inside script or style blocks. Review formatted output before deploying it, especially around those elements. Formatting also does not fix invalid HTML or make it accessible; it only makes problems easier to see. Keep your original file until you have confirmed the formatted version renders identically.'),
    ],
    ur: [
      s('HTML ترتیب دیں',
        'دبا یا بکھرا HTML لگائیں، ٹیگ پڑھنے کے قابل ڈھانچے میں آ جائیں گے اور کھلا رہ گیا div یا غلط بند ٹیگ مل جائے گا۔',
        'فارمیٹنگ براؤزر میں ہوتی ہے، کوڈ اپلوڈ نہیں ہوتا۔'),
      s('احتیاط',
        'pre اور textarea کے اندر خالی جگہ معنی رکھ سکتی ہے، نتیجہ جانچ کر لگائیں۔ فارمیٹنگ غلط HTML درست نہیں کرتی، صرف مسئلہ دکھاتی ہے۔ اصل فائل رکھیں۔'),
    ],
  },
  'css-formatter': {
    en: [
      s('Format CSS so you can actually read it',
        'Paste minified or tangled CSS and get it back with consistent indentation, one declaration per line and clear separation between rules. Finding the duplicate property, the missing closing brace or the media query that overrides your layout becomes far quicker than scanning a single compressed line.',
        'Formatting runs locally in your browser; your stylesheet is not uploaded or stored.'),
      s('Order and specificity still rule',
        'Formatting does not change which rules win: cascade order, specificity and important flags behave exactly as before, so a tidier file can still contain the same conflict. Watch comments that carry meaning, such as licence headers or build instructions, and check that data URIs and long values survive untouched. If you use a preprocessor like SCSS, format the source files with a tool that understands nesting and variables rather than formatting the compiled output and editing that. A quick visual check of one page after formatting confirms nothing shifted before you commit the cleaned file.'),
    ],
    ur: [
      s('CSS ترتیب دیں',
        'دبی یا الجھی CSS کو یکساں انڈینٹ اور ہر اعلان الگ سطر میں پائیں۔ دہرائی خاصیت یا رہ گیا بریس تلاش کرنا آسان ہو جاتا ہے۔',
        'فارمیٹنگ براؤزر میں ہوتی ہے، اسٹائل شیٹ اپلوڈ نہیں ہوتی۔'),
      s('اصول برقرار',
        'ترتیب اور مخصوصیت پہلے جیسی رہتی ہے، صاف فائل میں بھی وہی تنازع ہو سکتا ہے۔ لائسنس تبصرے جانچیں۔ SCSS ہو تو اصل فائل ترتیب دیں۔'),
    ],
  },
  'sql-formatter': {
    en: [
      s('Format SQL queries for reading and review',
        'Paste a long one-line query and the formatter breaks it into clauses — SELECT, FROM, JOIN, WHERE, GROUP BY — with consistent indentation and keyword casing. Reviewing a report query, debugging a join, or explaining a query to a teammate is much easier when the structure is visible.',
        'Formatting happens in your browser. Queries can reveal table names and business logic, so keeping them off a server is the right default; still remove real customer values from literals before sharing.'),
      s('Dialects and safe habits',
        'SQL dialects differ: MySQL, PostgreSQL, SQL Server and SQLite each have syntax the others reject, so choose the closest dialect if the tool offers one and always run the formatted query in a safe environment before trusting it. Formatting never makes a query safe or fast — it does not add parameterisation against SQL injection, fix a missing WHERE clause on an UPDATE, or create indexes. Check destructive statements twice, and keep a copy of the original query until the formatted version is proven.'),
    ],
    ur: [
      s('SQL ترتیب دیں',
        'لمبی کوئری کو SELECT، FROM، JOIN اور WHERE حصوں میں توڑ کر پڑھیں۔ رپورٹ جانچنا اور جوائن کی غلطی تلاش کرنا آسان ہو جاتا ہے۔',
        'فارمیٹنگ براؤزر میں ہوتی ہے۔ بانٹنے سے پہلے اصل گاہک کی قیمتیں نکال دیں۔'),
      s('حفاظت',
        'نظاموں کی SQL میں فرق ہوتا ہے، نتیجہ محفوظ ماحول میں آزمائیں۔ فارمیٹنگ انجیکشن سے بچاؤ یا WHERE کی کمی حل نہیں کرتی۔ حذف والی کوئری دو بار جانچیں۔'),
    ],
  },
  'xml-formatter': {
    en: [
      s('Pretty-print XML for inspection',
        'Paste compressed or single-line XML from an API response, sitemap, RSS feed or config file and the formatter indents elements and attributes into a clear tree. Mismatched tags and wrong nesting, the usual causes of a parser error, become visible instead of hiding in one long line.',
        'Formatting is local to your browser, so internal XML containing endpoints or identifiers is not uploaded or stored.'),
      s('Whitespace and validity',
        'Pretty-printing adds whitespace between elements. In most data XML that is harmless, but in document-style XML where text and elements mix, added spaces can change the content. A formatter also does not validate against a schema: well-formed XML can still be wrong for the system that consumes it. If a parser still rejects the file, check the XML declaration, character encoding, namespaces and unescaped ampersands, and keep the original until the formatted version is accepted. For feeds and sitemaps, also confirm the file still opens in the consuming tool, because some parsers are stricter about declarations than browsers are.'),
    ],
    ur: [
      s('XML ترتیب دیں',
        'دبا ہوا XML واضح درخت کی شکل میں انڈینٹ کریں۔ بے میل ٹیگ اور غلط گھونسلہ، پارسر غلطی کی عام وجہ، نظر آ جائے گا۔',
        'فارمیٹنگ براؤزر میں ہوتی ہے، اندرونی XML اپلوڈ نہیں ہوتا۔'),
      s('حد',
        'جہاں متن اور عناصر ملے ہوں وہاں بڑھی خالی جگہ مواد بدل سکتی ہے۔ فارمیٹر اسکیما کی تصدیق نہیں کرتا۔ مسئلہ رہے تو انکوڈنگ اور نیم اسپیس جانچیں۔'),
    ],
  },
  'cron-expression-generator': {
    en: [
      s('Build a cron schedule without memorising syntax',
        'Choose the minute, hour, day, month and weekday pattern in plain controls and the generator writes the matching cron expression, ready to paste into a server crontab, a CI schedule or a task runner. It removes the most common cron mistake: putting a value in the wrong field and running a job every minute instead of once a day.',
        'The expression is built in your browser; nothing about your schedule is uploaded or stored.'),
      s('Check timezone and dialect before deploying',
        'A cron expression says when, but the timezone belongs to the system running it. A job set for 2 AM runs at 2 AM server time, which may be UTC even if you live in Pakistan, and daylight-saving shifts can skip or repeat an hour in some regions. Dialects also differ: standard cron has five fields, while some schedulers add seconds or a year field, and day-of-week numbering is not identical everywhere. Test with a harmless command and a near-future time before trusting a schedule with backups or emails.'),
    ],
    ur: [
      s('کرون شیڈول بنائیں',
        'منٹ، گھنٹہ، دن اور مہینہ منتخب کریں، جنریٹر کرون اظہار لکھ دیتا ہے۔ اس سے قیمت غلط خانے میں لگنے کی عام غلطی ختم ہوتی ہے۔',
        'اظہار براؤزر میں بنتا ہے، شیڈول اپلوڈ نہیں ہوتا۔'),
      s('ٹائم زون جانچیں',
        'وقت سرور کے ٹائم زون پر چلے گا جو UTC بھی ہو سکتا ہے۔ کچھ شیڈولر سیکنڈ کا خانہ رکھتے ہیں۔ اہم کام سے پہلے بے ضرر حکم سے آزمائیں۔'),
    ],
  },
  'cron-expression-explainer': {
    en: [
      s('Translate a cron expression into plain words',
        'Paste an expression such as 0 9 * * 1-5 and read what it actually means: at 09:00, Monday to Friday. The explainer helps when inheriting a server, reviewing a deployment, or double-checking your own schedule before it runs a backup, report or cleanup job at an unexpected hour.',
        'Explanation happens in your browser; the expression is not uploaded or stored.'),
      s('The traps plain words reveal',
        'The classic surprise is the day fields: when both day-of-month and day-of-week are restricted, standard cron runs the job when either matches, not only when both do. Step values, lists and ranges also interact in ways that are easy to misread, and some schedulers use six fields with seconds or different weekday numbers. The explainer describes the expression, not your server clock, so confirm the timezone the scheduler uses and watch the first real run before relying on it. Writing the plain-words meaning as a comment beside the job saves the next person from decoding the same expression again.'),
    ],
    ur: [
      s('کرون اظہار سمجھیں',
        'اظہار لگائیں اور سادہ الفاظ میں مطلب پڑھیں، جیسے صبح نو بجے پیر سے جمعہ۔ بیک اپ یا رپورٹ کے شیڈول کی تصدیق میں مفید ہے۔',
        'وضاحت براؤزر میں ہوتی ہے، اظہار اپلوڈ نہیں ہوتا۔'),
      s('پیچیدگی',
        'مہینے اور ہفتے کا دن دونوں مقرر ہوں تو کام کسی ایک کے ملنے پر چلتا ہے، صرف دونوں پر نہیں۔ سرور کا ٹائم زون تصدیق کریں اور پہلا چلنا دیکھیں۔'),
    ],
  },
  'ulid-generator': {
    en: [
      s('Generate ULIDs that sort by creation time',
        'A ULID is a 26-character identifier that combines a millisecond timestamp with randomness, so IDs generated later sort after earlier ones as plain text. That makes database indexes and log files friendlier than random UUIDs, while still avoiding a central counter. Generate one or a batch and copy them into tests, fixtures or seed data.',
        'IDs are generated in your browser with cryptographic randomness where available; nothing is uploaded or stored.'),
      s('Sortable also means the time is visible',
        'Because the timestamp is encoded in the ULID, anyone holding one can read roughly when it was created. That is fine for orders and records, but do not use ULIDs as secret tokens, password-reset links or session identifiers — predictability of the time part and the visible creation moment are features here, not protection. Collision risk is extremely low with proper randomness, yet uniqueness in a database should still be enforced with a unique constraint rather than assumed. Generated in batches for seed data, ULIDs also keep test records in a realistic creation order.'),
    ],
    ur: [
      s('ULID بنائیں',
        'ULID چھبیس حروف کا نمبر ہے جس میں وقت اور بے ترتیبی ملتی ہے، اس لیے نمبر ترتیب میں رہتے ہیں اور ڈیٹا بیس انڈیکس آسان رہتا ہے۔',
        'نمبر براؤزر میں بنتے ہیں، کچھ اپلوڈ نہیں ہوتا۔'),
      s('وقت ظاہر ہے',
        'رکھنے والا اندازاً جان سکتا ہے کہ نمبر کب بنا، اس لیے اسے خفیہ ٹوکن یا سیشن نمبر نہ بنائیں۔ ڈیٹا بیس میں انفرادیت کی شرط پھر بھی لگائیں۔'),
    ],
  },
  'nanoid-generator': {
    en: [
      s('Generate short, URL-friendly unique IDs',
        'Nano ID produces compact random identifiers, commonly 21 characters, using a URL-safe alphabet. They suit short links, file names, invite codes, test data and client-side record IDs where a full UUID feels heavy but collisions still must be practically impossible.',
        'Generation happens in your browser with cryptographic randomness where available. The IDs are not uploaded, logged or stored, so a batch you generate here exists only where you paste it.'),
      s('Length is the safety dial',
        'Uniqueness is probabilistic, not guaranteed by a registry. The default length gives an astronomically low collision chance for normal volumes; shortening IDs to look neat raises collision risk quickly, especially once you generate millions. Do the maths for your expected volume before shrinking. Also separate identification from authorisation: a random ID in a URL is not access control, and unguessable IDs must not replace login checks, expiry or revocation for anything sensitive. If an ID will be typed by people, consider a smaller alphabet without look-alike characters and accept the longer length that keeps it safe.'),
    ],
    ur: [
      s('Nano ID بنائیں',
        'مختصر URL دوست بے ترتیب نمبر بنائیں، عام طور پر اکیس حروف۔ مختصر لنک، فائل نام اور دعوتی کوڈ کے لیے موزوں ہے۔',
        'نمبر براؤزر میں بنتے ہیں، اپلوڈ یا محفوظ نہیں ہوتے۔'),
      s('لمبائی ہی حفاظت ہے',
        'انفرادیت امکان پر ہے۔ نمبر چھوٹا کرنے سے ٹکراؤ کا خطرہ بڑھتا ہے، خاص کر لاکھوں پر۔ حساس چیز کے لیے یہ لاگ ان جانچ کا متبادل نہیں۔'),
    ],
  },
  'json-minifier': {
    en: [
      s('Shrink JSON by removing whitespace',
        'Paste formatted JSON and the minifier strips indentation, line breaks and unnecessary spaces, producing the smallest valid form. Smaller payloads help when JSON is embedded in a page, stored in a cookie or local storage, sent over a slow connection, or compared as a compact string.',
        'Minifying runs in your browser, so API responses and config data are not uploaded or stored.'),
      s('Smaller is not always better',
        'Minified JSON is hard for humans to read and diff, so keep a formatted source in version control and minify only the copy you ship or store. Whitespace inside string values is preserved, because it is data, not formatting. Minifying also does not compress repeated keys or shorten numbers; gzip or Brotli compression on the server usually saves far more for network transfer. If the minifier reports an error, the input was not valid JSON to begin with — fix that first rather than forcing output. Trailing commas and single quotes are the most common reasons valid-looking JSON is rejected.'),
    ],
    ur: [
      s('JSON چھوٹا کریں',
        'ترتیب شدہ JSON سے انڈینٹ اور خالی جگہ ہٹا کر سب سے چھوٹی درست شکل پائیں، صفحے، اسٹوریج یا سست کنکشن کے لیے مفید۔',
        'کام براؤزر میں ہوتا ہے، ڈیٹا اپلوڈ نہیں ہوتا۔'),
      s('حد',
        'دبا JSON پڑھنا مشکل ہے، ترتیب شدہ اصل ورژن کنٹرول میں رکھیں۔ متن کے اندر کی خالی جگہ برقرار رہتی ہے۔ نیٹ ورک کے لیے gzip زیادہ بچت کرتی ہے۔'),
    ],
  },
  'meta-tag-generator': {
    en: [
      s('Generate title, description and social meta tags',
        'Enter your page title, description, URL and share image, and the generator writes the HTML meta tags for search results and social previews: standard description, Open Graph for Facebook and WhatsApp, and Twitter card tags. Paste the result into the head of your page so links you share show a proper title, summary and image instead of a bare address.',
        'Tags are generated in your browser from what you type; nothing is uploaded or stored.'),
      s('Tags help presentation, not magic rankings',
        'Meta tags describe your page; they do not guarantee ranking or clicks. Keep titles unique per page and roughly within the length search engines display, write descriptions that honestly summarise the page, and use an absolute URL for the share image at a sensible size, commonly 1200 by 630 pixels. After publishing, test the real URL with the platform debugger tools, because social sites cache previews aggressively and an old image can linger after you fix the tags.'),
    ],
    ur: [
      s('میٹا ٹیگ بنائیں',
        'عنوان، تفصیل، پتہ اور تصویر لکھ کر تلاش اور سماجی جھلک کے ٹیگ پائیں۔ نتیجہ صفحے کے head میں لگائیں تاکہ لنک درست جھلک دکھائے۔',
        'ٹیگ براؤزر میں بنتے ہیں، مواد اپلوڈ نہیں ہوتا۔'),
      s('ضمانت نہیں',
        'ٹیگ درجہ بندی کی ضمانت نہیں دیتے۔ عنوان الگ رکھیں، تصویر کا مکمل پتہ دیں، عام سائز 1200 ضرب 630 ہے۔ شائع کر کے اصل پتہ جانچیں، پرانی جھلک کیش میں رہ سکتی ہے۔'),
    ],
  },
  'robots-txt-generator': {
    en: [
      s('Create a robots.txt for your website',
        'Choose which crawlers may access which parts of your site and the generator writes a valid robots.txt, including your sitemap location. Place the file at the root of your domain, for example yoursite.com/robots.txt, where search engines look for it before crawling.',
        'The file is generated in your browser from your choices; nothing is uploaded or stored.'),
      s('Robots.txt is guidance, not security',
        'Understand the limits before relying on it. Robots.txt asks well-behaved crawlers to stay away; it does not block access, hide a page from people, or protect private files — anyone can read the file itself, so never list secret paths in it. A disallowed page can still appear in search results as a bare link if other sites link to it; to remove a page from results use a noindex directive on the page itself, and to protect content use real authentication. One wrong slash can block your whole site, so test the file in Search Console after publishing.'),
    ],
    ur: [
      s('robots.txt بنائیں',
        'منتخب کریں کون سے کرالر کہاں جا سکتے ہیں، جنریٹر سائٹ میپ سمیت درست فائل لکھ دیتا ہے۔ اسے ڈومین کی جڑ میں رکھیں۔',
        'فائل براؤزر میں بنتی ہے، انتخاب اپلوڈ نہیں ہوتے۔'),
      s('حفاظت نہیں',
        'یہ صرف درخواست ہے، رسائی نہیں روکتی اور فائل ہر کوئی پڑھ سکتا ہے، خفیہ راستے نہ لکھیں۔ حفاظت کے لیے لاگ ان اور نتائج سے ہٹانے کے لیے noindex استعمال کریں۔'),
    ],
  },
  'pdf-password-protect': {
    en: [
      s('Real AES-256 encryption, not a label',
        'Choose a PDF, set a password, and download a copy encrypted with AES-256 (the ISO 32000-2 R=6 standard used by modern PDF readers). The file will not open in Chrome, Acrobat or any standard reader without your password. Everything runs in your browser; the PDF and password are never uploaded.',
        'You can also set a separate owner password and permission flags for printing and copying. Permission flags are honoured by standard readers but are advisory — a determined person with the open password can strip them. The open password is the real protection.'),
      s('Before you encrypt',
        'Keep the original and store the password somewhere safe. A lost password cannot be recovered by us or anyone else — that is what real encryption means. Use a password you do not reuse elsewhere for sensitive documents, and test-open the encrypted copy once before deleting or sending anything. Encrypting a PDF that already carries a digital signature invalidates that signature, so sign after encrypting only if your reader workflow supports it; normally you choose one or the other.'),
    ],
    ur: [
      s('اصل AES-256 انکرپشن', 'PDF منتخب کریں، پاس ورڈ لگائیں اور AES-256 سے محفوظ نقل ڈاؤن لوڈ کریں۔ فائل آپ کے پاس ورڈ کے بغیر کسی معیاری ریڈر میں نہیں کھلے گی۔ سب کچھ براؤزر میں ہوتا ہے، فائل اور پاس ورڈ اپلوڈ نہیں ہوتے۔',
        'پرنٹ اور کاپی کی اجازت بھی مقرر کر سکتے ہیں، مگر یہ اجازتیں مشورتی ہیں؛ اصل حفاظت کھولنے والا پاس ورڈ ہے۔'),
      s('احتیاط', 'اصل فائل اور پاس ورڈ محفوظ رکھیں۔ گم شدہ پاس ورڈ کوئی واپس نہیں لا سکتا، یہی اصل انکرپشن کا مطلب ہے۔ بھیجنے سے پہلے محفوظ نقل ایک بار کھول کر آزما لیں۔'),
    ],
  },
  'pdf-digital-signature': {
    en: [
      s('A cryptographic signature that breaks if the document changes',
        'Enter your name and reason, and the tool adds a real PKCS#7 digital signature to the PDF in your browser. If anyone changes even one byte afterwards, signature verification fails — that tamper-evidence is what a typed signature picture cannot give you. The RSA-2048 certificate is generated on your device; the private key never leaves browser memory and is not stored.',
        'This is different from the PDF Signature Adder, which draws a visible typed signature. This tool signs cryptographically; combine both if you want a visible name and a verifiable signature.'),
      s('Honest limit: self-signed means integrity, not identity',
        'The certificate is self-signed, so readers such as Acrobat will show the signature as valid but the signer identity as untrusted or unknown. Anyone can generate a certificate with any name, so this proves the document was not altered after signing, not who signed it. For legally trusted identity you need a certificate issued by a recognised certificate authority. There is also no trusted timestamp; the signing time is your device clock. Already-signed or encrypted PDFs are refused rather than silently broken.'),
    ],
    ur: [
      s('دستاویز بدلے تو دستخط ٹوٹ جاتا ہے', 'نام اور وجہ لکھیں، ٹول براؤزر میں اصل PKCS#7 ڈیجیٹل دستخط لگا دیتا ہے۔ بعد میں ایک بائٹ بھی بدلے تو تصدیق ناکام ہو جاتی ہے۔ سرٹیفکیٹ آپ کے آلے پر بنتا ہے اور نجی کلید براؤزر سے باہر نہیں جاتی۔'),
      s('ایماندارانہ حد', 'سرٹیفکیٹ خود دستخط شدہ ہے، اس لیے یہ ثابت کرتا ہے کہ دستاویز بعد میں نہیں بدلی، یہ نہیں کہ دستخط کس نے کیے۔ قانونی شناخت کے لیے مستند ادارے کا سرٹیفکیٹ چاہیے۔ پہلے سے دستخط شدہ یا انکرپٹڈ PDF قبول نہیں کی جاتی تاکہ موجودہ دستخط نہ ٹوٹے۔'),
    ],
  },

};

// Calculator methodology (F-48/F-85): formula + source + disclaimer for
// prerendered calculators that do not have full content above.
export const CALCULATOR_METHOD: Record<string, { en: string; ur: string; es?: string; hi?: string; bn?: string; ar?: string; fr?: string; pt?: string; id?: string; ru?: string; de?: string; ja?: string; vi?: string; tr?: string; ko?: string; zh?: string; th?: string; fa?: string; tl?: string; sw?: string; pa?: string; ps?: string; sd?: string; ms?: string; it?: string; nl?: string; pl?: string; uk?: string; ta?: string; te?: string }> = {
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
    en: 'Method: phone value × the editable tax rate you enter (25% default is an example only, last reviewed 2026-12-27 — not an official PTA/FBR slab). Actual duty depends on the phone\'s value category and passport/CNIC registration type and is revised in budgets and by SRO; the amount shown in the DIRBS portal at registration time is authoritative.',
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
    en: 'Method: flat-rate estimate — units × the per-unit rate you enter, plus fixed charges. This generic tool does not apply Pakistan slab rates; for those use the Bijli Bill Calculator Pakistan. Taxes and adjustments vary; your official bill is authoritative.',
    ur: 'طریقہ: فلیٹ ریٹ اندازہ — یونٹس × آپ کی لکھی فی یونٹ قیمت، جمع فکسڈ چارجز۔ یہ عام ٹول پاکستان سلیب شرحیں نہیں لگاتا؛ ان کے لیے Bijli Bill Calculator Pakistan استعمال کریں۔ اصل بل حتمی ہے۔',
  },
  'date-difference-calculator': {
    en: 'Method: exact calendar days between the two dates, accounting for month lengths and leap years. Whether both end dates are counted depends on your purpose (for example leave or notice periods), so check the convention you need.',
    ur: 'طریقہ: دو تاریخوں کے درمیان درست کیلنڈر دن، لیپ سال سمیت۔ دونوں سرے گننے ہیں یا نہیں، مقصد کے مطابق دیکھ لیں۔',
  },
};

// Category guidance appended to prerendered tool pages without full
// content (F-44 PDF guidance, F-45 image/EXIF, F-46 dev labels).
export const CATEGORY_GUIDANCE: Record<string, { en: ToolContentSection; ur: ToolContentSection; es?: ToolContentSection; hi?: ToolContentSection; bn?: ToolContentSection; ar?: ToolContentSection; fr?: ToolContentSection; pt?: ToolContentSection; id?: ToolContentSection; ru?: ToolContentSection; de?: ToolContentSection; ja?: ToolContentSection; vi?: ToolContentSection; tr?: ToolContentSection; ko?: ToolContentSection; zh?: ToolContentSection; th?: ToolContentSection; fa?: ToolContentSection; tl?: ToolContentSection; sw?: ToolContentSection; pa?: ToolContentSection; ps?: ToolContentSection; sd?: ToolContentSection; ms?: ToolContentSection; it?: ToolContentSection; nl?: ToolContentSection; pl?: ToolContentSection; uk?: ToolContentSection; ta?: ToolContentSection; te?: ToolContentSection }> = {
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
