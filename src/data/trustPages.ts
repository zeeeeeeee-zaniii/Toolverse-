// DEC-140 (report fix B1, F-83/84/85/86/88): real trust pages.
// One source of truth shared by the React view (TrustPage) and the
// build-time prerender, so static HTML and the app never disagree.
// English and Urdu are hand-written; other locales fall back to English
// and are noindex under the EN+UR indexing tier until human quality.
export type TrustPageSlug = 'privacy' | 'about' | 'terms' | 'contact' | 'dmca' | 'privacy-proof' | 'guide-form-photo-sizes' | 'guide-urdu-tools' | 'guide-bijli-bill-slab' | 'guide-zakat-calculation';

export interface TrustSection {
  heading: string;
  body: string[];
}

export interface TrustPage {
  slug: TrustPageSlug;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  sectionsEn: TrustSection[];
  sectionsUr: TrustSection[];
}

export const TRUST_CONTACT_EMAIL = 'fatima@toolkorahub.app';
export const TRUST_INSTAGRAM = 'https://www.instagram.com/buildwithzainab_/';

export const TRUST_PAGES: TrustPage[] = [
  {
    slug: 'privacy',
    titleEn: 'Privacy Policy',
    titleUr: 'پرائیویسی پالیسی',
    descriptionEn:
      'How ToolKoraHub handles your data: tools run in your browser and your files are not uploaded. What analytics, fonts and local storage actually do, in plain language.',
    descriptionUr:
      'ToolKoraHub آپ کا ڈیٹا کیسے سنبھالتا ہے: ٹولز آپ کے براؤزر میں چلتے ہیں اور آپ کی فائلیں اپلوڈ نہیں ہوتیں۔ اینالٹکس، فونٹس اور لوکل اسٹوریج کی سادہ وضاحت۔',
    sectionsEn: [
      {
        heading: 'The short version',
        body: [
          'ToolKoraHub is built and run by Zainab Fatima. The tools on this site run in your own browser: when you merge a PDF, compress a photo or count words, that work happens on your device and the file or text you entered is not uploaded to our server.',
          'That does not mean your browser makes no network requests at all. Loading any website, including this one, contacts servers. The sections below name every third party involved so you can judge for yourself instead of trusting a slogan.',
        ],
      },
      {
        heading: 'What we do not collect',
        body: [
          'There are no user accounts, so we hold no names, passwords or profiles for visitors. We do not receive the files or text you process with the tools, and we do not sell personal data to anyone.',
        ],
      },
      {
        heading: 'Analytics (Google)',
        body: [
          'We use Google Analytics through Google Tag Manager to see aggregate usage — for example how many people visited and which tools are popular — so we know what to improve. Google may set cookies and process your IP address and device information under its own privacy policy. Analytics never receives the contents of your files or the text you type into a tool.',
          'You can block this with your browser settings, a content blocker, or Google\'s own opt-out tools; every tool keeps working without it.',
        ],
      },
      {
        heading: 'Fonts (Google Fonts)',
        body: [
          'Page fonts are loaded from Google Fonts, which means your browser contacts Google\'s font servers and Google sees your IP address for that request. No tool input is sent with font requests.',
        ],
      },
      {
        heading: 'Currency rates',
        body: [
          'Currency conversion tools fetch public exchange rates from open.er-api.com. Only the request for rates leaves your device; the amounts you convert stay in your browser.',
        ],
      },
      {
        heading: 'Storage on your device',
        body: [
          'The site saves small preferences in your browser\'s local storage: your language, light/dark theme, saved and recently used tools, and a cached tool list so pages load faster and can work offline after a first visit. This stays on your device, is not sent to us, and you can clear it any time in your browser\'s site-data settings.',
        ],
      },
      {
        heading: 'Hosting',
        body: [
          'The site is hosted on Cloudflare Pages. Like any host, Cloudflare processes basic request data (IP address, browser type, requested page) to serve pages and protect against abuse, under its own privacy policy.',
        ],
      },
      {
        heading: 'Children',
        body: [
          'ToolKoraHub is a general-audience utility site and is not directed at children. We do not knowingly collect personal information from children; with no accounts and no uploads, there is nothing for a child to submit to us.',
        ],
      },
      {
        heading: 'Your rights and contact',
        body: [
          `Zainab Fatima is the person responsible for this site. For any privacy question, or to ask what data exists about you (in practice: aggregate analytics only), email ${TRUST_CONTACT_EMAIL} or message @buildwithzainab_ on Instagram. If this policy changes, the new version will be published on this page.`,
        ],
      },
    ],
    sectionsUr: [
      {
        heading: 'مختصر بات',
        body: [
          'ToolKoraHub کو Zainab Fatima نے بنایا ہے اور وہی اسے چلاتی ہیں۔ اس سائٹ کے ٹولز آپ کے اپنے براؤزر میں چلتے ہیں: جب آپ PDF جوڑتے ہیں، تصویر چھوٹی کرتے ہیں یا الفاظ گنتے ہیں تو یہ کام آپ کے آلے پر ہوتا ہے اور آپ کی فائل یا متن ہمارے سرور پر اپلوڈ نہیں ہوتا۔',
          'اس کا مطلب یہ نہیں کہ براؤزر کوئی نیٹ ورک درخواست ہی نہیں بھیجتا۔ ہر ویب سائٹ لوڈ ہوتے وقت سرورز سے رابطہ کرتی ہے۔ نیچے ہر تیسرے فریق کا نام واضح لکھا ہے تاکہ آپ خود فیصلہ کر سکیں، کسی نعرے پر بھروسا نہ کرنا پڑے۔',
        ],
      },
      {
        heading: 'ہم کیا جمع نہیں کرتے',
        body: [
          'یہاں کوئی صارف اکاؤنٹ نہیں، اس لیے ہمارے پاس نام، پاس ورڈ یا پروفائل نہیں ہوتے۔ ٹولز میں استعمال ہونے والی آپ کی فائلیں یا متن ہمیں نہیں ملتا، اور ہم کسی کا ذاتی ڈیٹا فروخت نہیں کرتے۔',
        ],
      },
      {
        heading: 'اینالٹکس (Google)',
        body: [
          'ہم Google Tag Manager کے ذریعے Google Analytics استعمال کرتے ہیں تاکہ مجموعی استعمال دیکھ سکیں — مثلاً کتنے لوگ آئے اور کون سے ٹولز مقبول ہیں۔ Google اپنی پالیسی کے تحت کوکیز رکھ سکتا ہے اور IP ایڈریس و آلے کی معلومات پراسیس کر سکتا ہے۔ آپ کی فائلوں یا ٹول میں لکھا متن اینالٹکس کو کبھی نہیں ملتا۔',
          'آپ براؤزر سیٹنگز یا بلاکر سے اسے روک سکتے ہیں؛ تمام ٹولز اس کے بغیر بھی چلتے رہیں گے۔',
        ],
      },
      {
        heading: 'فونٹس (Google Fonts)',
        body: [
          'صفحے کے فونٹس Google Fonts سے لوڈ ہوتے ہیں، یعنی آپ کا براؤزر Google کے فونٹ سرورز سے رابطہ کرتا ہے اور اس درخواست میں آپ کا IP ایڈریس Google کو نظر آتا ہے۔ فونٹ درخواست کے ساتھ ٹول کا کوئی متن نہیں جاتا۔',
        ],
      },
      {
        heading: 'کرنسی ریٹس',
        body: [
          'کرنسی تبدیلی والے ٹولز open.er-api.com سے عوامی شرحیں منگواتے ہیں۔ صرف شرح کی درخواست آپ کے آلے سے جاتی ہے؛ جو رقم آپ بدلتے ہیں وہ براؤزر میں ہی رہتی ہے۔',
        ],
      },
      {
        heading: 'آپ کے آلے پر محفوظ معلومات',
        body: [
          'سائٹ آپ کے براؤزر کی لوکل اسٹوریج میں چھوٹی ترجیحات رکھتی ہے: زبان، لائٹ/ڈارک تھیم، محفوظ اور حالیہ ٹولز، اور ٹولز کی فہرست تاکہ صفحات تیزی سے کھلیں۔ یہ سب آپ کے آلے پر رہتا ہے، ہمیں نہیں بھیجا جاتا، اور آپ براؤزر سیٹنگز سے کسی بھی وقت صاف کر سکتے ہیں۔',
        ],
      },
      {
        heading: 'ہوسٹنگ',
        body: [
          'سائٹ Cloudflare Pages پر ہوسٹ ہے۔ ہر ہوسٹ کی طرح Cloudflare صفحات دینے اور غلط استعمال سے بچاؤ کے لیے بنیادی درخواست معلومات (IP ایڈریس، براؤزر، مطلوبہ صفحہ) اپنی پالیسی کے تحت پراسیس کرتا ہے۔',
        ],
      },
      {
        heading: 'بچے',
        body: [
          'ToolKoraHub عام استعمال کی سائٹ ہے، بچوں کے لیے خاص نہیں بنائی گئی۔ ہم جان بوجھ کر بچوں کی ذاتی معلومات جمع نہیں کرتے؛ اکاؤنٹ اور اپلوڈ نہ ہونے کی وجہ سے بچے کے پاس ہمیں بھیجنے کے لیے کچھ ہوتا ہی نہیں۔',
        ],
      },
      {
        heading: 'آپ کے حقوق اور رابطہ',
        body: [
          `اس سائٹ کی ذمہ دار Zainab Fatima ہیں۔ پرائیویسی کے کسی سوال کے لیے ${TRUST_CONTACT_EMAIL} پر ای میل کریں یا Instagram پر @buildwithzainab_ کو پیغام بھیجیں۔ پالیسی بدلے تو نئی صورت اسی صفحے پر شائع ہوگی۔`,
        ],
      },
    ],
  },
  {
    slug: 'about',
    titleEn: 'About ToolKoraHub',
    titleUr: 'ToolKoraHub کے بارے میں',
    descriptionEn:
      'ToolKoraHub is a free, no-login collection of browser tools built by Zainab Fatima, Urdu-first with full right-to-left support.',
    descriptionUr:
      'ToolKoraHub مفت، بغیر لاگ ان براؤزر ٹولز کا مجموعہ ہے جو Zainab Fatima نے بنایا ہے — اردو سب سے پہلے، مکمل دائیں سے بائیں سپورٹ کے ساتھ۔',
    sectionsEn: [
      {
        heading: 'Who builds this',
        body: [
          'ToolKoraHub is built and maintained by Zainab Fatima, a website and AI-agent developer. You can see her work and message her on Instagram at @buildwithzainab_.',
        ],
      },
      {
        heading: 'Why it exists',
        body: [
          'Everyday file tasks — shrinking a photo for an online form, merging PDFs, making an invoice, calculating zakat — usually mean uploading personal documents to a stranger\'s server, creating an account, or hitting a paywall. ToolKoraHub does these jobs inside your browser instead: free, no login, and your files stay on your device.',
          'It is Urdu-first, with full right-to-left support, alongside English and other languages, and it includes Pakistan-specific tools such as form-photo sizes for NADRA, FPSC and PPSC, zakat and bijli-bill calculators, and CNIC formatting.',
        ],
      },
      {
        heading: 'Honest limits',
        body: [
          'This is a young, independently built site. Some tools are simpler than the big commercial alternatives, some language versions are machine-translated and still improving, and results from calculators are estimates — always confirm important figures with the official source. When a tool cannot do something properly in the browser, we would rather leave it out than fake it.',
        ],
      },
      {
        heading: 'Accessibility',
        body: [
          'We aim for keyboard-usable controls, readable contrast in light and dark themes, and correct language/direction markup for Urdu and other right-to-left languages. If something is hard to use with assistive technology, tell us on the contact page and we will treat it as a bug.',
        ],
      },
    ],
    sectionsUr: [
      {
        heading: 'یہ کس نے بنایا',
        body: [
          'ToolKoraHub کو Zainab Fatima نے بنایا ہے اور وہی اسے سنبھالتی ہیں۔ وہ ویب سائٹ اور AI ایجنٹ ڈویلپر ہیں؛ Instagram پر @buildwithzainab_ پر ان کا کام دیکھا اور پیغام بھیجا جا سکتا ہے۔',
        ],
      },
      {
        heading: 'یہ کیوں بنایا گیا',
        body: [
          'روزمرہ کے فائل کام — آن لائن فارم کے لیے تصویر چھوٹی کرنا، PDF جوڑنا، انوائس بنانا، زکوٰۃ کا حساب — عام طور پر ذاتی دستاویزات کسی اجنبی سرور پر اپلوڈ کرنے، اکاؤنٹ بنانے یا ادائیگی مانگتے ہیں۔ ToolKoraHub یہ کام آپ کے براؤزر کے اندر کرتا ہے: مفت، بغیر لاگ ان، اور آپ کی فائلیں آپ کے آلے پر رہتی ہیں۔',
          'یہ اردو کو سب سے پہلے رکھتا ہے، مکمل دائیں سے بائیں سپورٹ کے ساتھ، انگریزی اور دیگر زبانوں سمیت۔ اس میں پاکستان کے خاص ٹولز بھی ہیں، جیسے NADRA، FPSC اور PPSC فارم فوٹو سائز، زکوٰۃ اور بجلی بل کیلکولیٹر، اور CNIC فارمیٹ۔',
        ],
      },
      {
        heading: 'ایماندارانہ حدود',
        body: [
          'یہ ایک نئی، آزادانہ بنائی گئی سائٹ ہے۔ کچھ ٹولز بڑی تجارتی سائٹوں سے سادہ ہیں، کچھ زبانوں کا ترجمہ ابھی مشینی ہے اور بہتر ہو رہا ہے، اور کیلکولیٹر کے نتائج اندازے ہیں — اہم اعداد ہمیشہ سرکاری ذریعے سے تصدیق کریں۔ جو کام براؤزر میں درست نہ ہو سکے، اسے جعلی بنانے کے بجائے ہم چھوڑ دینا بہتر سمجھتے ہیں۔',
        ],
      },
      {
        heading: 'رسائی (Accessibility)',
        body: [
          'ہماری کوشش ہے کہ کنٹرول کی بورڈ سے چلیں، لائٹ اور ڈارک دونوں میں متن واضح پڑھا جائے، اور اردو و دیگر دائیں سے بائیں زبانوں کی سمت درست ہو۔ اگر معاون ٹیکنالوجی سے کوئی مشکل ہو تو رابطہ صفحے سے بتائیں، ہم اسے خرابی سمجھ کر درست کریں گے۔',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    titleEn: 'Terms of Use',
    titleUr: 'استعمال کی شرائط',
    descriptionEn:
      'Terms for using ToolKoraHub: free browser tools provided as-is, calculator results are estimates, and you are responsible for checking important outputs.',
    descriptionUr:
      'ToolKoraHub استعمال کی شرائط: مفت براؤزر ٹولز جیسے ہیں ویسے فراہم کیے جاتے ہیں، کیلکولیٹر نتائج اندازے ہیں، اور اہم نتائج کی جانچ آپ کی ذمہ داری ہے۔',
    sectionsEn: [
      {
        heading: 'Free to use',
        body: [
          'ToolKoraHub tools are free to use for personal and commercial work, with no account. Files and documents you create with the tools are yours.',
        ],
      },
      {
        heading: 'Provided as-is',
        body: [
          'The tools are provided "as is", without warranty of any kind. We work to keep them accurate and available, but we cannot guarantee that every result is error-free or that the site will always be reachable. Keep your own copies of important original files before editing them.',
        ],
      },
      {
        heading: 'Calculators and estimates',
        body: [
          'Calculator results — including tax, zakat, electricity bill, loan, health and aggregate calculators — are estimates based on the values you enter and the rules built into each tool. Rates and official rules change. For money, health, legal or admission decisions, confirm the figure with the official authority or a qualified professional before acting on it.',
        ],
      },
      {
        heading: 'Your responsibility',
        body: [
          'Only process files and content you have the right to use. Do not use the tools to break the law, infringe someone else\'s rights, or attempt to disrupt or gain unauthorised access to the site or its admin area.',
        ],
      },
      {
        heading: 'Signatures and documents',
        body: [
          'Editing a PDF (merging, splitting, annotating) can invalidate existing digital signatures and may drop bookmarks, form fields or attachments. Check the output before submitting it anywhere official.',
        ],
      },
      {
        heading: 'Changes',
        body: [
          'Tools and these terms may change as the site improves. The current version on this page is the one that applies.',
        ],
      },
    ],
    sectionsUr: [
      {
        heading: 'مفت استعمال',
        body: [
          'ToolKoraHub کے ٹولز ذاتی اور تجارتی کام کے لیے مفت ہیں، بغیر اکاؤنٹ کے۔ ٹولز سے بنائی گئی فائلیں اور دستاویزات آپ کی اپنی ہیں۔',
        ],
      },
      {
        heading: 'جیسا ہے ویسا',
        body: [
          'ٹولز "جیسے ہیں ویسے" فراہم کیے جاتے ہیں، کسی ضمانت کے بغیر۔ ہم انہیں درست اور دستیاب رکھنے کی کوشش کرتے ہیں، لیکن ہر نتیجے کے بے خطا ہونے یا سائٹ کے ہمیشہ کھلنے کی ضمانت نہیں دے سکتے۔ اہم اصل فائلوں کی اپنی نقل ضرور رکھیں۔',
        ],
      },
      {
        heading: 'کیلکولیٹر اور اندازے',
        body: [
          'کیلکولیٹر کے نتائج — ٹیکس، زکوٰۃ، بجلی بل، قرض، صحت اور ایگریگیٹ سمیت — آپ کی درج کردہ اقدار اور ٹول میں شامل اصولوں پر مبنی اندازے ہیں۔ شرحیں اور سرکاری اصول بدلتے رہتے ہیں۔ پیسے، صحت، قانون یا داخلے کے فیصلے سے پہلے اعداد سرکاری ادارے یا اہل ماہر سے تصدیق کریں۔',
        ],
      },
      {
        heading: 'آپ کی ذمہ داری',
        body: [
          'صرف وہی فائلیں اور مواد استعمال کریں جن کا آپ کو حق حاصل ہے۔ ٹولز کو قانون توڑنے، کسی کے حقوق متاثر کرنے، یا سائٹ/ایڈمن حصے میں غیر مجاز داخلے کی کوشش کے لیے استعمال نہ کریں۔',
        ],
      },
      {
        heading: 'دستخط اور دستاویزات',
        body: [
          'PDF میں تبدیلی (جوڑنا، تقسیم، نوٹ لگانا) موجودہ ڈیجیٹل دستخط ختم کر سکتی ہے اور بک مارک، فارم خانے یا منسلکات ختم ہو سکتے ہیں۔ کسی سرکاری جگہ جمع کرانے سے پہلے نتیجہ جانچ لیں۔',
        ],
      },
      {
        heading: 'تبدیلیاں',
        body: [
          'سائٹ بہتر ہوتے ہوئے ٹولز اور یہ شرائط بدل سکتی ہیں۔ اس صفحے پر موجود موجودہ صورت ہی لاگو ہوگی۔',
        ],
      },
    ],
  },
  {
    slug: 'contact',
    titleEn: 'Contact',
    titleUr: 'رابطہ',
    descriptionEn:
      'Contact ToolKoraHub: email fatima@toolkorahub.app or message @buildwithzainab_ on Instagram for bugs, tool requests and privacy questions.',
    descriptionUr:
      'ToolKoraHub سے رابطہ: خرابی، نئے ٹول کی درخواست یا پرائیویسی سوال کے لیے fatima@toolkorahub.app پر ای میل کریں یا Instagram پر @buildwithzainab_ کو پیغام بھیجیں۔',
    sectionsEn: [
      {
        heading: 'Get in touch',
        body: [
          `ToolKoraHub is run by Zainab Fatima. Email: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
          'Bug reports are most useful with the tool name, your device/browser, and what you expected versus what happened. Please never email passwords, OTPs, CNIC numbers or private documents — we never need them to fix a tool.',
        ],
      },
      {
        heading: 'Tool requests',
        body: [
          'If a tool you need is missing, say what job it should do. Requests that help many people, especially Urdu and Pakistan form-related tasks, go to the front of the queue.',
        ],
      },
    ],
    sectionsUr: [
      {
        heading: 'رابطہ کریں',
        body: [
          `ToolKoraHub کو Zainab Fatima چلاتی ہیں۔ ای میل: ${TRUST_CONTACT_EMAIL}۔ Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM})۔`,
          'خرابی کی اطلاع میں ٹول کا نام، آپ کا آلہ/براؤزر، اور متوقع و اصل نتیجہ لکھیں تو مدد آسان ہوتی ہے۔ پاس ورڈ، OTP، CNIC نمبر یا ذاتی دستاویزات کبھی ای میل نہ کریں — ٹول درست کرنے کے لیے ہمیں ان کی کبھی ضرورت نہیں۔',
        ],
      },
      {
        heading: 'نئے ٹول کی درخواست',
        body: [
          'اگر مطلوبہ ٹول موجود نہیں تو بتائیں وہ کیا کام کرے۔ جو درخواستیں زیادہ لوگوں کے کام آئیں، خاص طور پر اردو اور پاکستان فارم سے متعلق، وہ پہلے نمبر پر رکھی جاتی ہیں۔',
        ],
      },
    ],
  },
  {
    slug: 'dmca',
    titleEn: 'Copyright / DMCA',
    titleUr: 'کاپی رائٹ / DMCA',
    descriptionEn:
      'Copyright policy for ToolKoraHub: tools process your files in your browser and host no user uploads. How to report a copyright concern.',
    descriptionUr:
      'ToolKoraHub کی کاپی رائٹ پالیسی: ٹولز آپ کی فائلیں براؤزر میں پراسیس کرتے ہیں اور کوئی اپلوڈ ہوسٹ نہیں ہوتا۔ کاپی رائٹ شکایت کا طریقہ۔',
    sectionsEn: [
      {
        heading: 'No user uploads are hosted',
        body: [
          'ToolKoraHub tools process files inside the visitor\'s browser. We do not host, store or publish files uploaded by users, so there is no user content on our servers to take down.',
        ],
      },
      {
        heading: 'Reporting a concern',
        body: [
          `If you believe material on this site itself (text, images or code) infringes your copyright, email ${TRUST_CONTACT_EMAIL} with: your name and contact, identification of the work, the exact page URL, and a statement that you believe in good faith the use is not authorised. We will review and respond, and remove or correct material where the claim is valid.`,
          'The ToolKoraHub name, logo and site content belong to Zainab Fatima unless stated otherwise. Open-source libraries used by the site remain under their own licences.',
        ],
      },
    ],
    sectionsUr: [
      {
        heading: 'کوئی اپلوڈ ہوسٹ نہیں ہوتا',
        body: [
          'ToolKoraHub کے ٹولز فائلیں صارف کے براؤزر کے اندر پراسیس کرتے ہیں۔ ہم صارفین کی فائلیں ہوسٹ، محفوظ یا شائع نہیں کرتے، اس لیے ہمارے سرور پر ہٹانے کے لیے صارف مواد موجود ہی نہیں۔',
        ],
      },
      {
        heading: 'شکایت کا طریقہ',
        body: [
          `اگر آپ سمجھتے ہیں کہ سائٹ کا اپنا مواد (متن، تصاویر یا کوڈ) آپ کے کاپی رائٹ کی خلاف ورزی ہے تو ${TRUST_CONTACT_EMAIL} پر ای میل کریں: اپنا نام و رابطہ، کام کی شناخت، صفحے کا درست URL، اور یہ بیان کہ آپ نیک نیتی سے سمجھتے ہیں کہ استعمال مجاز نہیں۔ ہم جائزہ لے کر جواب دیں گے اور درست دعوے پر مواد ہٹا یا درست کر دیں گے۔`,
          'ToolKoraHub کا نام، لوگو اور سائٹ مواد Zainab Fatima کا ہے، جب تک کہیں اور نہ لکھا ہو۔ سائٹ میں استعمال شدہ اوپن سورس لائبریریاں اپنے لائسنس کے تحت رہتی ہیں۔',
        ],
      },
    ],
  },
  {
    slug: 'privacy-proof',
    titleEn: 'Verify It Yourself: Files Stay on Your Device',
    titleUr: 'خود جانچیں: فائلیں آپ کے آلے پر رہتی ہیں',
    descriptionEn: 'How to verify with browser DevTools that ToolKoraHub tools process your files locally and do not upload them.',
    descriptionUr: 'براؤزر DevTools سے خود جانچیں کہ ToolKoraHub ٹولز آپ کی فائلیں مقامی طور پر پراسیس کرتے ہیں اور اپلوڈ نہیں کرتے۔',
    sectionsEn: [
      { heading: 'The 1-minute check', body: [
        'Open any file tool, for example the PDF Merger or Image Compressor. Press F12 (or right-click, Inspect) and open the Network tab. Clear it, then choose a file and run the tool.',
        'You will see the page, fonts and analytics requests that loaded the site, but no request carrying your file. The result is created in the page and downloaded from your own browser.',
        'Stronger check: load the tool once, turn on airplane mode, and run it again. Tools that need no live data keep working because the work is local. Currency tools are the exception: they fetch public exchange rates, never your amounts.',
      ]},
      { heading: 'What still leaves your device', body: [
        'Honest list: Google Analytics (aggregate visits), Google Fonts, exchange-rate requests, and normal hosting request data. All of it is named in the Privacy Policy. Your file contents and tool text are not part of any of it.',
      ]},
    ],
    sectionsUr: [
      { heading: 'ایک منٹ کی جانچ', body: [
        'کوئی فائل ٹول کھولیں، مثلاً PDF مرجر یا تصویر کمپریسر۔ F12 دبائیں اور Network ٹیب کھولیں۔ اسے صاف کریں، پھر فائل منتخب کر کے ٹول چلائیں۔',
        'آپ کو صفحہ، فونٹس اور اینالٹکس کی درخواستیں نظر آئیں گی، لیکن آپ کی فائل لے جانے والی کوئی درخواست نہیں۔ نتیجہ صفحے کے اندر بنتا ہے اور آپ کے براؤزر سے ڈاؤن لوڈ ہوتا ہے۔',
        'مزید مضبوط جانچ: ٹول ایک بار لوڈ کریں، ایئرپلین موڈ آن کریں اور دوبارہ چلائیں۔ جن ٹولز کو لائیو ڈیٹا نہیں چاہیے وہ چلتے رہیں گے کیونکہ کام مقامی ہے۔ کرنسی ٹولز استثنا ہیں: وہ عوامی شرحیں منگواتے ہیں، آپ کی رقم نہیں۔',
      ]},
      { heading: 'پھر بھی کیا جاتا ہے', body: [
        'ایماندارانہ فہرست: Google Analytics (مجموعی وزٹ)، Google Fonts، کرنسی شرح کی درخواستیں، اور ہوسٹنگ کی معمول کی درخواست معلومات۔ یہ سب پرائیویسی پالیسی میں لکھا ہے۔ آپ کی فائل کا مواد اور ٹول کا متن اس میں شامل نہیں۔',
      ]},
    ],
  },
  {
    slug: 'guide-form-photo-sizes',
    titleEn: 'Pakistan Form Photo Sizes: PPSC, FPSC, NADRA, Passport',
    titleUr: 'پاکستان فارم فوٹو سائز: PPSC، FPSC، NADRA، پاسپورٹ',
    descriptionEn: 'Photo size and KB limits commonly required by PPSC, FPSC, NADRA and passport forms, and how to make an exact-KB photo free in your browser.',
    descriptionUr: 'PPSC، FPSC، NADRA اور پاسپورٹ فارموں کے عام فوٹو سائز اور KB حدود، اور براؤزر میں مفت درست KB تصویر بنانے کا طریقہ۔',
    sectionsEn: [
      { heading: 'Common requirements', body: [
        'Online forms in Pakistan commonly ask for a small JPG photo. Typical limits people meet: PPSC applications under about 25KB, FPSC under about 30KB, passport/DGIP photos around 35x45mm and under about 20KB, NADRA-style ID photos around 350x467 pixels, and signatures around 10-20KB.',
        'These limits change and each portal is the final authority. Always read the size written on the form you are filling, then make the photo to that exact KB.',
      ]},
      { heading: 'Make it in one minute', body: [
        'Open the Form Photo Hub, pick the exact-KB tool for your limit (20KB, 50KB, 100KB), choose your photo, and download the result. The photo is processed in your browser and is not uploaded, which matters for CNIC and passport pictures.',
        'Tips: use a plain background, face the camera straight, avoid shadows and filters, and check the downloaded file size before submitting. If the portal rejects it, try the next lower KB size.',
      ]},
    ],
    sectionsUr: [
      { heading: 'عام شرائط', body: [
        'پاکستان کے آن لائن فارم عام طور پر چھوٹی JPG تصویر مانگتے ہیں۔ عام حدود: PPSC درخواست تقریباً 25KB سے کم، FPSC تقریباً 30KB سے کم، پاسپورٹ/DGIP تصویر تقریباً 35x45mm اور 20KB سے کم، NADRA طرز کی شناختی تصویر تقریباً 350x467 پکسل، اور دستخط تقریباً 10-20KB۔',
        'یہ حدود بدلتی رہتی ہیں اور ہر پورٹل ہی حتمی اختیار ہے۔ جو فارم بھر رہے ہیں اس پر لکھا سائز ضرور پڑھیں، پھر تصویر اسی درست KB پر بنائیں۔',
      ]},
      { heading: 'ایک منٹ میں بنائیں', body: [
        'Form Photo Hub کھولیں، اپنی حد کے درست KB والا ٹول چنیں (20KB، 50KB، 100KB)، تصویر منتخب کریں اور نتیجہ ڈاؤن لوڈ کریں۔ تصویر براؤزر میں پراسیس ہوتی ہے اور اپلوڈ نہیں ہوتی، جو CNIC اور پاسپورٹ تصویر کے لیے اہم ہے۔',
        'مشورے: سادہ پس منظر رکھیں، چہرہ سیدھا کیمرے کی طرف ہو، سائے اور فلٹر سے بچیں، اور جمع کرانے سے پہلے ڈاؤن لوڈ شدہ فائل کا سائز جانچ لیں۔ پورٹل رد کرے تو اس سے کم KB آزمائیں۔',
      ]},
    ],
  },
  {
    slug: 'guide-urdu-tools',
    titleEn: 'Urdu Tools Guide: Word Counter, Roman Urdu, Typing',
    titleUr: 'اردو ٹولز گائیڈ: ورڈ کاؤنٹر، رومن اردو، ٹائپنگ',
    descriptionEn: 'Free Urdu tools in your browser: Urdu word counter, Roman Urdu to Urdu converter, Urdu typing pad, rupees in Urdu words and Hijri calendar.',
    descriptionUr: 'براؤزر میں مفت اردو ٹولز: اردو ورڈ کاؤنٹر، رومن اردو سے اردو کنورٹر، اردو ٹائپنگ پیڈ، رقم اردو الفاظ میں اور ہجری کیلنڈر۔',
    sectionsEn: [
      { heading: 'Start here', body: [
        'For essays and assignments, the Word Counter counts Urdu words and characters as you type. The Roman Urdu to Urdu Converter turns Roman Urdu text into Urdu script. The Urdu Typing Pad gives an on-screen Urdu keyboard when your device has none.',
        'For forms and cheques, Rupees in Words (Urdu) writes an amount in Urdu words. The Hijri Calendar Converter switches between Hijri and Gregorian dates. Zakat, bijli bill and PTA mobile tax calculators cover common Pakistan calculations.',
        'Everything is free, needs no login, and your text stays in your browser. Switch the site language to Urdu for a full right-to-left interface.',
      ]},
    ],
    sectionsUr: [
      { heading: 'یہاں سے شروع کریں', body: [
        'مضمون اور اسائنمنٹ کے لیے ورڈ کاؤنٹر لکھتے وقت اردو الفاظ اور حروف گنتا ہے۔ رومن اردو سے اردو کنورٹر رومن متن کو اردو رسم الخط میں بدلتا ہے۔ اردو ٹائپنگ پیڈ اسکرین پر اردو کی بورڈ دیتا ہے جب آلے میں نہ ہو۔',
        'فارم اور چیک کے لیے رقم اردو الفاظ میں لکھنے والا ٹول موجود ہے۔ ہجری کیلنڈر کنورٹر ہجری اور عیسوی تاریخ بدلتا ہے۔ زکوٰۃ، بجلی بل اور PTA موبائل ٹیکس کیلکولیٹر پاکستان کے عام حساب کے لیے ہیں۔',
        'سب مفت ہے، لاگ ان نہیں چاہیے، اور آپ کا متن براؤزر میں رہتا ہے۔ مکمل دائیں سے بائیں انٹرفیس کے لیے سائٹ کی زبان اردو کر لیں۔',
      ]},
    ],
  },

  {
    slug: 'guide-bijli-bill-slab',
    titleEn: 'Pakistan Bijli Bill Slab Guide: Why 201 Units Cost So Much More',
    titleUr: 'پاکستان بجلی بل سلیب گائیڈ: 201 یونٹ اتنے مہنگے کیوں',
    descriptionEn: 'How residential electricity slabs and protected-consumer status work in Pakistan, why crossing 200 units jumps the bill, and how to estimate your bill from units.',
    descriptionUr: 'پاکستان میں گھریلو بجلی سلیب اور محفوظ صارف کی حیثیت کیسے کام کرتی ہے، 200 یونٹ سے اوپر بل کیوں اچانک بڑھتا ہے، اور یونٹس سے بل کا اندازہ کیسے لگائیں۔',
    sectionsEn: [
      { heading: 'Slabs: price rises in steps', body: [
        'Residential electricity in Pakistan is charged in slabs: the first block of units (for example up to 100) has one per-unit price, the next block (101-200) a higher one, then 201-300, 301-400 and above higher still. Because later units cost more, doubling your units more than doubles the energy charge.',
        'On top of the energy charge come fixed charges, fuel price adjustment, quarterly tariff adjustment, electricity duty, GST and other levies. These change by month and by company (LESCO, K-Electric, IESCO, MEPCO and others), which is why two homes with the same units can receive different bills.',
      ]},
      { heading: 'Protected vs unprotected: the 200-unit line', body: [
        'Consumers who stay at or below 200 units for several consecutive months are treated as protected and charged lower rates. Cross above 200 and you can lose that status, so the next bill is charged at unprotected rates — this is the jump people notice when 201 units cost far more than 199.',
        'Practical saving follows from the structure: keep monthly use under the slab boundary you are near, shift heavy loads (iron, water pump, AC) out of the same billing period where possible, and read your meter near the reading date so an estimated reading does not push you over a boundary.',
      ]},
      { heading: 'Estimate before the bill arrives', body: [
        'Use the Bijli Bill Calculator Pakistan on ToolKoraHub: enter your units to see the slab-based estimate and understand which slab you fall in. It is an estimate for planning — tariffs are revised by NEPRA and the government, and the amount payable is always the one printed on your official bill.',
      ]},
    ],
    sectionsUr: [
      { heading: 'سلیب: قیمت مرحلہ وار بڑھتی ہے', body: [
        'پاکستان میں گھریلو بجلی سلیب کے حساب سے لگتی ہے: پہلے یونٹس کی قیمت کم، اگلے مرحلے (101-200) کی زیادہ، پھر 201-300 اور اس سے اوپر مزید زیادہ۔ اسی لیے یونٹس دوگنے ہونے پر بل دوگنے سے زیادہ بڑھتا ہے۔',
        'انرجی چارج کے اوپر فکسڈ چارجز، فیول پرائس ایڈجسٹمنٹ، سہ ماہی ایڈجسٹمنٹ، ڈیوٹی اور ٹیکس بھی آتے ہیں جو ہر مہینے اور کمپنی کے مطابق بدلتے ہیں۔',
      ]},
      { heading: 'محفوظ اور غیر محفوظ: 200 یونٹ کی لکیر', body: [
        'جو صارف کئی مہینے 200 یونٹ یا اس سے کم رہیں وہ محفوظ (protected) کہلاتے ہیں اور کم شرح دیتے ہیں۔ 200 سے اوپر جانے پر یہ حیثیت ختم ہو سکتی ہے، اسی لیے 201 یونٹ کا بل 199 سے کہیں زیادہ آتا ہے۔',
        'بچت کا عملی طریقہ یہی ہے: ماہانہ استعمال قریبی سلیب حد سے نیچے رکھیں اور بھاری لوڈ ایک ہی بلنگ مدت میں جمع نہ کریں۔',
      ]},
      { heading: 'بل آنے سے پہلے اندازہ', body: [
        'ToolKoraHub کا بجلی بل کیلکولیٹر استعمال کریں: یونٹس لکھیں اور سلیب کے مطابق اندازہ دیکھیں۔ یہ منصوبہ بندی کا اندازہ ہے؛ قابل ادائیگی رقم ہمیشہ اصل بل پر لکھی ہوتی ہے۔',
      ]},
    ],
  },
  {
    slug: 'guide-zakat-calculation',
    titleEn: 'How to Calculate Zakat in Pakistan: Nisab, 2.5%, Gold and Cash',
    titleUr: 'پاکستان میں زکوٰۃ کا حساب: نصاب، 2.5 فیصد، سونا اور نقدی',
    descriptionEn: 'Step-by-step zakat calculation: what counts as zakatable wealth, the nisab threshold for gold and silver, debts, and common mistakes.',
    descriptionUr: 'زکوٰۃ کا مرحلہ وار حساب: کون سا مال شامل ہے، سونے چاندی کا نصاب، قرض، اور عام غلطیاں۔',
    sectionsEn: [
      { heading: 'The three questions', body: [
        'Zakat calculation answers three questions: (1) What is my zakatable wealth? (2) Does it reach the nisab? (3) Has a lunar year passed while it stayed at or above nisab? If yes to all, zakat is 2.5% of the net amount.',
        'Zakatable wealth normally includes cash, bank balances, gold, silver, trade goods/stock held for sale, and money owed to you that you expect to recover. Your home, car and personal belongings are not included. Debts that are due are subtracted.',
      ]},
      { heading: 'Nisab: gold or silver measure', body: [
        'The nisab threshold is commonly measured as the value of 87.48 grams of gold or 612.36 grams of silver. Because silver is cheaper, the silver nisab is much lower, and many scholars advise using it so more wealth is purified and more reaches those in need; others use the gold measure. This choice changes whether zakat is due at all for smaller amounts, so follow the guidance you trust.',
        'Value gold and silver at today\'s market rate on your zakat date. For jewellery, practice differs between schools of thought, especially for pieces in regular personal use.',
      ]},
      { heading: 'Worked example and tool', body: [
        'Example: cash and bank Rs 400,000, gold worth Rs 600,000, trade goods Rs 200,000, debts due Rs 100,000. Net = Rs 1,100,000. If that is above your nisab, zakat = 2.5% of 1,100,000 = Rs 27,500.',
        'The Zakat Calculator Pakistan on ToolKoraHub does this arithmetic for you in your browser. It is a calculator, not a fatwa: for pensions, business stock valuation, or joint family wealth, confirm with a qualified scholar.',
      ]},
    ],
    sectionsUr: [
      { heading: 'تین سوال', body: [
        'زکوٰۃ کے حساب میں تین سوال ہیں: (1) میرا قابل زکوٰۃ مال کتنا ہے؟ (2) کیا وہ نصاب تک پہنچتا ہے؟ (3) کیا اس پر قمری سال گزرا ہے؟ تینوں کا جواب ہاں ہو تو زکوٰۃ خالص مال کا 2.5 فیصد ہے۔',
        'قابل زکوٰۃ مال میں عام طور پر نقدی، بینک بیلنس، سونا، چاندی، فروخت کے لیے تجارتی مال اور وصول طلب رقم شامل ہے۔ گھر، گاڑی اور ذاتی استعمال کی چیزیں شامل نہیں۔ واجب الادا قرض گھٹایا جاتا ہے۔',
      ]},
      { heading: 'نصاب: سونا یا چاندی', body: [
        'نصاب عام طور پر 87.48 گرام سونے یا 612.36 گرام چاندی کی قیمت سے ناپا جاتا ہے۔ چاندی سستی ہے اس لیے اس کا نصاب کم بنتا ہے اور بہت سے علماء اسی کی طرف رہنمائی کرتے ہیں۔ جس رہنمائی پر آپ کو اعتماد ہو اسی پر عمل کریں۔',
        'سونے چاندی کی قیمت زکوٰۃ کی تاریخ کے بازار ریٹ سے لگائیں۔ زیورات کے بارے میں مسالک میں اختلاف ہے، خاص طور پر روزمرہ استعمال کے زیور پر۔',
      ]},
      { heading: 'مثال اور ٹول', body: [
        'مثال: نقدی و بینک 400,000 روپے، سونا 600,000، تجارتی مال 200,000، قرض 100,000۔ خالص = 1,100,000 روپے۔ نصاب سے اوپر ہو تو زکوٰۃ = اس کا 2.5 فیصد = 27,500 روپے۔',
        'ToolKoraHub کا زکوٰۃ کیلکولیٹر یہ حساب براؤزر میں کر دیتا ہے۔ یہ کیلکولیٹر ہے، فتویٰ نہیں؛ پنشن یا کاروباری مال جیسے معاملات میں مستند عالم سے تصدیق کریں۔',
      ]},
    ],
  },
];

export const TRUST_PAGE_SLUGS = TRUST_PAGES.map((p) => p.slug);

export function getTrustPage(slug: string): TrustPage | undefined {
  return TRUST_PAGES.find((p) => p.slug === slug);
}
