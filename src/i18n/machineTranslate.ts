// DEC-125: organized machine-translation layer for the 30 live languages.
//
// English and Urdu copy is human-written in the catalog. The other 28
// languages already have human/machine UI copy in UI_COPY, but tool
// titles, summaries, categories and field labels only exist in EN/UR.
// This module translates that remaining English text at runtime with:
//   1. phrase replacements for repeated site copy,
//   2. a converter-title pattern ("A to B Converter") per language,
//   3. a common-word dictionary (tool/button/unit vocabulary).
// Proper nouns, acronyms (PDF, JSON, QR, BMI) and numbers are kept as-is.
// Results are cached, so homepage cards and search stay fast. No network
// calls: translation is local, matching the browser-only privacy promise.

export type MachineLang =
  | 'ur' | 'hi' | 'ar' | 'bn' | 'es' | 'fr' | 'pt' | 'id' | 'ru' | 'de'
  | 'ja' | 'vi' | 'tr' | 'ko' | 'zh' | 'th' | 'fa' | 'tl' | 'sw' | 'pa'
  | 'ps' | 'sd' | 'ms' | 'it' | 'nl' | 'pl' | 'uk' | 'ta' | 'te';

// Column order for every translation array below.
const LANG_ORDER: MachineLang[] = [
  'ur', 'hi', 'ar', 'bn', 'es', 'fr', 'pt', 'id', 'ru', 'de',
  'ja', 'vi', 'tr', 'ko', 'zh', 'th', 'fa', 'tl', 'sw', 'pa',
  'ps', 'sd', 'ms', 'it', 'nl', 'pl', 'uk', 'ta', 'te',
];

const langIndex = (lang: MachineLang): number => LANG_ORDER.indexOf(lang);

// "{a} to {b} Converter" in each language.
const CONVERTER_TEMPLATE: string[] = [
  '{a} سے {b} کنورٹر', '{a} से {b} कन्वर्टर', 'محول {a} إلى {b}', '{a} থেকে {b} কনভার্টার',
  'Convertidor de {a} a {b}', 'Convertisseur {a} en {b}', 'Conversor de {a} para {b}',
  'Konverter {a} ke {b}', 'Конвертер {a} в {b}', '{a} zu {b} Umrechner',
  '{a}から{b}への変換', 'Chuyển đổi {a} sang {b}', '{a} - {b} Dönüştürücü',
  '{a}에서 {b} 변환기', '{a} 转 {b} 转换器', 'แปลง {a} เป็น {b}',
  'مبدل {a} به {b}', 'Converter ng {a} sa {b}', 'Kibadilishaji cha {a} hadi {b}',
  '{a} توں {b} کنورٹر', 'د {a} څخه {b} ته بدلونکی', '{a} کان {b} ڪنورٽر',
  'Penukar {a} kepada {b}', 'Convertitore da {a} a {b}', '{a} naar {b} Omzetter',
  'Konwerter {a} na {b}', 'Конвертер {a} в {b}', '{a} முதல் {b} மாற்றி',
  '{a} నుండి {b} కన్వర్టర్',
];

// Repeated phrases, longest first at runtime.
const PHRASES: Record<string, string[]> = {
  'runs in your browser': [
    'آپ کے براؤزر میں چلتا ہے', 'आपके ब्राउज़र में चलता है', 'يعمل في متصفحك', 'আপনার ব্রাউজারে চলে',
    'Funciona en tu navegador', 'Fonctionne dans votre navigateur', 'Funciona no seu navegador',
    'Berjalan di browser Anda', 'Работает в вашем браузере', 'Läuft in deinem Browser',
    'ブラウザで動作します', 'Chạy trong trình duyệt của bạn', 'Tarayıcınızda çalışır',
    '브라우저에서 실행됩니다', '在您的浏览器中运行', 'ทำงานในเบราว์เซอร์ของคุณ',
    'در مرورگر شما اجرا می‌شود', 'Tumatakbo sa iyong browser', 'Inaendeshwa kwenye kivinjari chako',
    'تہاڈے براؤزر وچ چلدا ہے', 'ستاسو په براوزر کې چلیږي', 'توهان جي برائوزر ۾ هلي ٿو',
    'Berjalan dalam pelayar anda', 'Funziona nel tuo browser', 'Werkt in je browser',
    'Działa w Twojej przeglądarce', 'Працює у вашому браузері', 'உங்கள் உலாவியில் இயங்கும்',
    'మీ బ్రౌజర్‌లో నడుస్తుంది',
  ],
  'in your browser': [
    'آپ کے براؤزر میں', 'आपके ब्राउज़र में', 'في متصفحك', 'আপনার ব্রাউজারে',
    'en tu navegador', 'dans votre navigateur', 'no seu navegador', 'di browser Anda',
    'в вашем браузере', 'in deinem Browser', 'ブラウザで', 'trong trình duyệt của bạn',
    'tarayıcınızda', '브라우저에서', '在您的浏览器中', 'ในเบราว์เซอร์ของคุณ',
    'در مرورگر شما', 'sa iyong browser', 'kwenye kivinjari chako', 'تہاڈے براؤزر وچ',
    'ستاسو په براوزر کې', 'توهان جي برائوزر ۾', 'dalam pelayar anda', 'nel tuo browser',
    'in je browser', 'w Twojej przeglądarce', 'у вашому браузері', 'உங்கள் உலாவியில்',
    'మీ బ్రౌజర్‌లో',
  ],
  'free online': [
    'مفت آن لائن', 'मुफ़्त ऑनलाइन', 'مجاني عبر الإنترنت', 'ফ্রি অনলাইন',
    'Gratis en línea', 'Gratuit en ligne', 'Grátis online', 'Gratis online',
    'Бесплатно онлайн', 'Kostenlos online', '無料オンライン', 'Miễn phí trực tuyến',
    'Ücretsiz çevrimiçi', '무료 온라인', '免费在线', 'ฟรีออนไลน์',
    'رایگان آنلاین', 'Libreng online', 'Bure mtandaoni', 'مفت آن لائن',
    'وړیا آنلاین', 'مفت آن لائن', 'Percuma dalam talian', 'Gratis online',
    'Gratis online', 'Za darmo online', 'Безкоштовно онлайн', 'இலவச ஆன்லைன்',
    'ఉచిత ఆన్‌లైన్',
  ],
  'zero uploads': [
    'صفر اپلوڈ', 'शून्य अपलोड', 'بدون رفع', 'কোনো আপলোড নেই',
    'sin subidas', 'sans envoi', 'sem envios', 'tanpa unggahan',
    'без загрузки', 'ohne Upload', 'アップロードなし', 'không tải lên',
    'yükleme yok', '업로드 없음', '无需上传', 'ไม่ต้องอัปโหลด',
    'بدون بارگذاری', 'walang upload', 'bila kupakia', 'اپلوڈ نہیں',
    'بې له پورته کولو', 'اپلوڊ ناهي', 'tanpa muat naik', 'senza caricamenti',
    'zonder uploads', 'bez wysyłania', 'без завантажень', 'பதிவேற்றம் இல்லை',
    'అప్‌లోడ్ లేదు',
  ],
  'no uploads': [
    'کوئی اپلوڈ نہیں', 'कोई अपलोड नहीं', 'بدون رفع', 'কোনো আপলোড নেই',
    'sin subidas', 'sans envoi', 'sem envios', 'tanpa unggahan',
    'без загрузки', 'ohne Upload', 'アップロードなし', 'không tải lên',
    'yükleme yok', '업로드 없음', '无需上传', 'ไม่ต้องอัปโหลด',
    'بدون بارگذاری', 'walang upload', 'bila kupakia', 'اپلوڈ نہیں',
    'بې له پورته کولو', 'اپلوڊ ناهي', 'tanpa muat naik', 'senza caricamenti',
    'zonder uploads', 'bez wysyłania', 'без завантажень', 'பதிவேற்றம் இல்லை',
    'అప్‌లోడ్ లేదు',
  ],
  'unit conversion': [
    'اکائی تبدیلی', 'इकाई रूपांतरण', 'تحويل الوحدات', 'একক রূপান্তর',
    'Conversión de unidades', "Conversion d'unités", 'Conversão de unidades', 'Konversi satuan',
    'Конвертация единиц', 'Einheitenumrechnung', '単位変換', 'Chuyển đổi đơn vị',
    'Birim dönüştürme', '단위 변환', '单位转换', 'การแปลงหน่วย',
    'تبدیل واحد', 'Pag-convert ng unit', 'Ubadilishaji wa vitengo', 'اکائی تبدیلی',
    'د واحد بدلون', 'يونٽ تبديلي', 'Penukaran unit', 'Conversione di unità',
    'Eenheden omzetten', 'Konwersja jednostek', 'Конвертація одиниць', 'அலகு மாற்றம்',
    'యూనిట్ మార్పిడి',
  ],
  'with exact factors': [
    'درست عوامل کے ساتھ', 'सटीक गुणकों के साथ', 'بعوامل دقيقة', 'সঠিক গুণকসহ',
    'con factores exactos', 'avec des facteurs exacts', 'com fatores exatos', 'dengan faktor tepat',
    'с точными коэффициентами', 'mit exakten Faktoren', '正確な係数で', 'với hệ số chính xác',
    'kesin katsayılarla', '정확한 계수로', '使用精确系数', 'ด้วยตัวประกอบที่แม่นยำ',
    'با ضرایب دقیق', 'na may eksaktong factor', 'kwa vipengele sahihi', 'درست عوامل نال',
    'د دقیقو عواملو سره', 'صحيح عنصرن سان', 'dengan faktor tepat', 'con fattori esatti',
    'met exacte factoren', 'z dokładnymi współczynnikami', 'з точними коефіцієнтами',
    'சரியான காரணிகளுடன்', 'ఖచ్చితమైన కారకాలతో',
  ],
  'local browser tools': [
    'مقامی براؤزر اوزار', 'स्थानीय ब्राउज़र टूल', 'أدوات متصفح محلية', 'স্থানীয় ব্রাউজার টুল',
    'herramientas locales del navegador', 'outils locaux du navigateur', 'ferramentas locais do navegador',
    'alat browser lokal', 'локальные инструменты браузера', 'lokale Browser-Tools',
    'ローカルブラウザツール', 'công cụ trình duyệt cục bộ', 'yerel tarayıcı araçları',
    '로컬 브라우저 도구', '本地浏览器工具', 'เครื่องมือเบราว์เซอร์ในเครื่อง',
    'ابزارهای محلی مرورگر', 'mga lokal na tool sa browser', 'zana za kivinjari za ndani',
    'مقامی براؤزر اوزار', 'ځايي براوزر وسایل', 'مقامي برائوزر اوزار', 'alat pelayar tempatan',
    'strumenti locali del browser', 'lokale browsertools', 'lokalne narzędzia przeglądarki',
    'локальні інструменти браузера', 'உள்ளூர் உலாவி கருவிகள்', 'స్థానిక బ్రౌజర్ సాధనాలు',
  ],
  'electric current': [
    'برقی کرنٹ', 'विद्युत धारा', 'تيار كهربائي', 'বৈদ্যুতিক প্রবাহ',
    'corriente eléctrica', 'courant électrique', 'corrente elétrica', 'arus listrik',
    'электрический ток', 'elektrischer Strom', '電流', 'dòng điện',
    'elektrik akımı', '전류', '电流', 'กระแสไฟฟ้า',
    'جریان الکتریکی', 'kuryente', 'mkondo wa umeme', 'بجلی کرنٹ',
    'برېښنايي جریان', 'بجلي ڪرنٽ', 'arus elektrik', 'corrente elettrica',
    'elektrische stroom', 'prąd elektryczny', 'електричний струм', 'மின்னோட்டம்',
    'విద్యుత్ ప్రవాహం',
  ],
};

// Common-word dictionary. Keys are lowercase English; values follow LANG_ORDER.
const WORDS: Record<string, string[]> = {
  tool: ['آلہ','टूल','أداة','টুল','herramienta','outil','ferramenta','alat','инструмент','Werkzeug','ツール','công cụ','araç','도구','工具','เครื่องมือ','ابزار','tool','zana','اوزار','وسیله','اوزار','alat','strumento','tool','narzędzie','інструмент','கருவி','సాధనం'],
  tools: ['اوزار','टूल','أدوات','টুল','herramientas','outils','ferramentas','alat','инструменты','Werkzeuge','ツール','công cụ','araçlar','도구','工具','เครื่องมือ','ابزارها','mga tool','zana','اوزار','وسایل','اوزار','alat','strumenti','tools','narzędzia','інструменти','கருவிகள்','సాధనాలు'],
  converter: ['کنورٹر','कन्वर्टर','محول','কনভার্টার','convertidor','convertisseur','conversor','konverter','конвертер','Umrechner','変換器','bộ chuyển đổi','dönüştürücü','변환기','转换器','ตัวแปลง','مبدل','converter','kibadilishaji','کنورٹر','بدلونکی','ڪنورٽر','penukar','convertitore','omzetter','konwerter','конвертер','மாற்றி','కన్వర్టర్'],
  converters: ['کنورٹرز','कन्वर्टर','محولات','কনভার্টার','convertidores','convertisseurs','conversores','konverter','конвертеры','Umrechner','変換器','bộ chuyển đổi','dönüştürücüler','변환기','转换器','ตัวแปลง','مبدل‌ها','mga converter','vibadilishaji','کنورٹر','بدلونکي','ڪنورٽر','penukar','convertitori','omzetters','konwertery','конвертери','மாற்றிகள்','కన్వర్టర్లు'],
  calculator: ['کیلکولیٹر','कैलकुलेटर','حاسبة','ক্যালকুলেটর','calculadora','calculatrice','calculadora','kalkulator','калькулятор','Rechner','計算機','máy tính','hesaplayıcı','계산기','计算器','เครื่องคิดเลข','ماشین‌حساب','calculator','kikokotoo','کیلکولیٹر','کیلکولیټر','ڪيلڪيوليٽر','kalkulator','calcolatrice','rekenmachine','kalkulator','калькулятор','கணிப்பான்','కాలిక్యులేటర్'],
  calculators: ['کیلکولیٹرز','कैलकुलेटर','حاسبات','ক্যালকুলেটর','calculadoras','calculatrices','calculadoras','kalkulator','калькуляторы','Rechner','計算機','máy tính','hesaplayıcılar','계산기','计算器','เครื่องคิดเลข','ماشین‌حساب‌ها','mga calculator','vikokotoo','کیلکولیٹر','کیلکولیټرونه','ڪيلڪيوليٽر','kalkulator','calcolatrici','rekenmachines','kalkulatory','калькулятори','கணிப்பான்கள்','కాలిక్యులేటర్లు'],
  generator: ['جنریٹر','जनरेटर','مولد','জেনারেটর','generador','générateur','gerador','generator','генератор','Generator','生成器','trình tạo','oluşturucu','생성기','生成器','ตัวสร้าง','تولیدکننده','generator','kitengenezaji','جنریٹر','جنریټر','جنريٽر','penjana','generatore','generator','generator','генератор','உருவாக்கி','జనరేటర్'],
  maker: ['بنانے والا','निर्माता','صانع','নির্মাতা','creador','créateur','criador','pembuat','создатель','Ersteller','メーカー','trình tạo','oluşturucu','생성기','制作器','ตัวสร้าง','سازنده','tagagawa','kitengenezaji','بنان والا','جوړونکی','ٺاهيندڙ','pembuat','creatore','maker','kreator','творець','உருவாக்கி','తయారీదారు'],
  checker: ['جانچ کار','चेकर','فاحص','পরীক্ষক','verificador','vérificateur','verificador','pemeriksa','проверка','Prüfer','チェッカー','trình kiểm tra','denetleyici','검사기','检查器','ตัวตรวจสอบ','بررسی‌کننده','checker','kikaguzi','جانچ کار','څارونکی','جاچيندڙ','penyemak','verificatore','controleur','sprawdzacz','перевірка','சரிபார்ப்பி','తనిఖీదారు'],
  formatter: ['فارمیٹر','फ़ॉर्मेटर','منسق','ফরম্যাটার','formateador','formateur','formatador','pemformat','форматтер','Formatierer','フォーマッタ','trình định dạng','biçimlendirici','포맷터','格式化器','ตัวจัดรูปแบบ','قالب‌بند','formatter','kiformati','فارمیٹر','فارمټر','فارميٽر','pemformat','formattatore','formatter','formater','форматувальник','வடிவமைப்பி','ఫార్మాటర్'],
  counter: ['شمار کنندہ','काउंटर','عداد','গণনাকারী','contador','compteur','contador','penghitung','счётчик','Zähler','カウンター','bộ đếm','sayaç','카운터','计数器','ตัวนับ','شمارنده','tagabilang','kihesabu','گنتی','شمېرونکی','ڳڻپيندڙ','pengira','contatore','teller','licznik','лічильник','எண்ணி','లెక్కింపు'],
  merger: ['مرجر','मर्जर','دمج','মার্জার','fusionador','fusion','mesclador','penggabung','объединение','Zusammenführer','結合','trình gộp','birleştirici','병합기','合并器','ตัวรวม','ادغام‌کننده','pagsasama','kiunganishi','مرجر','یوځای کوونکی','ملائيندڙ','penggabung','unione','samenvoeger','łączenie','об’єднання','இணைப்பி','విలీనం'],
  splitter: ['اسپلٹر','स्प्लिटर','مقسم','স্প্লিটার','divisor','diviseur','divisor','pemecah','разделитель','Teiler','分割','trình tách','bölücü','분할기','分割器','ตัวแยก','تقسیم‌کننده','panghati','kigawanyaji','اسپلٹر','وېشونکی','ورهائيندڙ','pemecah','divisore','splitser','dzielnik','розділювач','பிரிப்பி','విభజన'],
  compressor: ['کمپریسر','कंप्रेसर','ضاغط','কম্প্রেসর','compresor','compresseur','compressor','kompresor','компрессор','Kompressor','圧縮','trình nén','sıkıştırıcı','압축기','压缩器','ตัวบีบอัด','فشرده‌ساز','compressor','kibanishi','کمپریسر','کمپریسر','ڪمپريسر','pemampat','compressore','compressor','kompresor','компресор','அமுக்கி','కంప్రెసర్'],
  editor: ['ایڈیٹر','संपादक','محرر','সম্পাদক','editor','éditeur','editor','editor','редактор','Editor','エディタ','trình chỉnh sửa','düzenleyici','편집기','编辑器','ตัวแก้ไข','ویرایشگر','editor','kihariri','ایڈیٹر','ایډیټر','ايڊيٽر','editor','editor','editor','edytor','редактор','திருத்தி','ఎడిటర్'],
  image: ['تصویر','छवि','صورة','ছবি','imagen','image','imagem','gambar','изображение','Bild','画像','hình ảnh','görüntü','이미지','图片','รูปภาพ','تصویر','larawan','picha','تصویر','انځور','تصوير','imej','immagine','afbeelding','obraz','зображення','படம்','చిత్రం'],
  photo: ['تصویر','फ़ोटो','صورة','ছবি','foto','photo','foto','foto','фото','Foto','写真','ảnh','fotoğraf','사진','照片','รูปถ่าย','عکس','larawan','picha','تصویر','عکس','تصوير','gambar','foto','foto','zdjęcie','фото','புகைப்படம்','ఫోటో'],
  text: ['متن','टेक्स्ट','نص','টেক্সট','texto','texte','texto','teks','текст','Text','テキスト','văn bản','metin','텍스트','文本','ข้อความ','متن','teksto','maandishi','متن','متن','متن','teks','testo','tekst','tekst','текст','உரை','వచనం'],
  word: ['لفظ','शब्द','كلمة','শব্দ','palabra','mot','palavra','kata','слово','Wort','単語','từ','kelime','단어','词','คำ','کلمه','salita','neno','لفظ','کلمه','لفظ','perkataan','parola','woord','słowo','слово','சொல்','పదం'],
  words: ['الفاظ','शब्द','كلمات','শব্দ','palabras','mots','palavras','kata','слова','Wörter','単語','từ','kelimeler','단어','词','คำ','کلمات','mga salita','maneno','لفظ','کلمې','لفظ','perkataan','parole','woorden','słowa','слова','சொற்கள்','పదాలు'],
  character: ['حرف','अक्षर','حرف','অক্ষর','carácter','caractère','caractere','karakter','символ','Zeichen','文字','ký tự','karakter','문자','字符','ตัวอักษร','نویسه','karakter','herufi','حرف','توری','حرف','aksara','carattere','teken','znak','символ','எழுத்து','అక్షరం'],
  file: ['فائل','फ़ाइल','ملف','ফাইল','archivo','fichier','arquivo','file','файл','Datei','ファイル','tệp','dosya','파일','文件','ไฟล์','فایل','file','faili','فائل','دوتنه','فائيل','fail','file','bestand','plik','файл','கோப்பு','ఫైల్'],
  files: ['فائلیں','फ़ाइलें','ملفات','ফাইল','archivos','fichiers','arquivos','file','файлы','Dateien','ファイル','tệp','dosyalar','파일','文件','ไฟล์','فایل‌ها','mga file','faili','فائلاں','دوتنې','فائيلون','fail','file','bestanden','pliki','файли','கோப்புகள்','ఫైళ్లు'],
  document: ['دستاویز','दस्तावेज़','مستند','নথি','documento','document','documento','dokumen','документ','Dokument','ドキュメント','tài liệu','belge','문서','文档','เอกสาร','سند','dokumento','hati','دستاویز','سند','دستاويز','dokumen','documento','document','dokument','документ','ஆவணம்','పత్రం'],
  page: ['صفحہ','पेज','صفحة','পৃষ্ঠা','página','page','página','halaman','страница','Seite','ページ','trang','sayfa','페이지','页','หน้า','صفحه','pahina','ukurasa','صفحہ','پاڼه','صفحو','halaman','pagina','pagina','strona','сторінка','பக்கம்','పేజీ'],
  download: ['ڈاؤن لوڈ','डाउनलोड','تنزيل','ডাউনলোড','descargar','télécharger','baixar','unduh','скачать','herunterladen','ダウンロード','tải xuống','indir','다운로드','下载','ดาวน์โหลด','دانلود','i-download','pakua','ڈاؤن لوڈ','ډاونلوډ','ڊائون لوڊ','muat turun','scarica','download','pobierz','завантажити','பதிவிறக்கு','డౌన్‌లోడ్'],
  upload: ['اپلوڈ','अपलोड','رفع','আপলোড','subir','envoyer','enviar','unggah','загрузить','hochladen','アップロード','tải lên','yükle','업로드','上传','อัปโหลด','بارگذاری','i-upload','pakia','اپلوڈ','پورته کول','اپلوڊ','muat naik','carica','upload','wgraj','завантажити','பதிவேற்று','అప్‌లోడ్'],
  copy: ['کاپی','कॉपी','نسخ','কপি','copiar','copier','copiar','salin','копировать','kopieren','コピー','sao chép','kopyala','복사','复制','คัดลอก','کپی','kopyahin','nakili','کاپی','کاپي','ڪاپي','salin','copia','kopieer','kopiuj','копіювати','நகல்','కాపీ'],
  result: ['نتیجہ','परिणाम','نتيجة','ফলাফল','resultado','résultat','resultado','hasil','результат','Ergebnis','結果','kết quả','sonuç','결과','结果','ผลลัพธ์','نتیجه','resulta','matokeo','نتیجہ','پایله','نتيجو','keputusan','risultato','resultaat','wynik','результат','முடிவு','ఫలితం'],
  enter: ['درج کریں','दर्ज करें','أدخل','লিখুন','ingresa','saisissez','insira','masukkan','введите','eingeben','入力','nhập','gir','입력','输入','ป้อน','وارد کنید','ilagay','ingiza','درج کرو','داخل کړئ','داخل ڪريو','masukkan','inserisci','voer in','wpisz','введіть','உள்ளிடு','నమోదు చేయండి'],
  value: ['قدر','मान','قيمة','মান','valor','valeur','valor','nilai','значение','Wert','値','giá trị','değer','값','值','ค่า','مقدار','halaga','thamani','قدر','ارزښت','قدر','nilai','valore','waarde','wartość','значення','மதிப்பு','విలువ'],
  from: ['سے','से','من','থেকে','desde','de','de','dari','из','von','から','từ','-den','에서','从','จาก','از','mula sa','kutoka','توں','څخه','کان','daripada','da','van','z','з','இருந்து','నుండి'],
  to: ['میں','में','إلى','তে','a','en','para','ke','в','zu','へ','sang','-e','로','到','เป็น','به','sa','hadi','نوں','ته','ڏانهن','kepada','a','naar','na','в','க்கு','కు'],
  free: ['مفت','मुफ़्त','مجاني','ফ্রি','gratis','gratuit','grátis','gratis','бесплатно','kostenlos','無料','miễn phí','ücretsiz','무료','免费','ฟรี','رایگان','libre','bure','مفت','وړیا','مفت','percuma','gratis','gratis','za darmo','безкоштовно','இலவசம்','ఉచితం'],
  browser: ['براؤزر','ब्राउज़र','متصفح','ব্রাউজার','navegador','navigateur','navegador','browser','браузер','Browser','ブラウザ','trình duyệt','tarayıcı','브라우저','浏览器','เบราว์เซอร์','مرورگر','browser','kivinjari','براؤزر','براوزر','برائوزر','pelayar','browser','browser','przeglądarka','браузер','உலாவி','బ్రౌజర్'],
  online: ['آن لائن','ऑनलाइन','عبر الإنترنت','অনলাইন','en línea','en ligne','online','online','онлайн','online','オンライン','trực tuyến','çevrimiçi','온라인','在线','ออนไลน์','آنلاین','online','mtandaoni','آن لائن','آنلاین','آن لائن','dalam talian','online','online','online','онлайн','ஆன்லைன்','ఆన్‌లైన్'],
  date: ['تاریخ','तारीख','تاريخ','তারিখ','fecha','date','data','tanggal','дата','Datum','日付','ngày','tarih','날짜','日期','วันที่','تاریخ','petsa','tarehe','تاریخ','نېټه','تاريخ','tarikh','data','datum','data','дата','தேதி','తేదీ'],
  time: ['وقت','समय','وقت','সময়','tiempo','temps','tempo','waktu','время','Zeit','時間','thời gian','zaman','시간','时间','เวลา','زمان','oras','muda','وقت','وخت','وقت','masa','tempo','tijd','czas','час','நேரம்','సమయం'],
  colour: ['رنگ','रंग','لون','রঙ','color','couleur','cor','warna','цвет','Farbe','色','màu','renk','색상','颜色','สี','رنگ','kulay','rangi','رنگ','رنګ','رنگ','warna','colore','kleur','kolor','колір','நிறம்','రంగు'],
  color: ['رنگ','रंग','لون','রঙ','color','couleur','cor','warna','цвет','Farbe','色','màu','renk','색상','颜色','สี','رنگ','kulay','rangi','رنگ','رنګ','رنگ','warna','colore','kleur','kolor','колір','நிறம்','రంగు'],
  password: ['پاس ورڈ','पासवर्ड','كلمة المرور','পাসওয়ার্ড','contraseña','mot de passe','senha','kata sandi','пароль','Passwort','パスワード','mật khẩu','şifre','비밀번호','密码','รหัสผ่าน','گذرواژه','password','nenosiri','پاس ورڈ','پټنوم','پاسورڊ','kata laluan','password','wachtwoord','hasło','пароль','கடவுச்சொல்','పాస్‌వర్డ్'],
  name: ['نام','नाम','اسم','নাম','nombre','nom','nome','nama','имя','Name','名前','tên','ad','이름','名称','ชื่อ','نام','pangalan','jina','ناں','نوم','نالو','nama','nome','naam','nazwa','ім’я','பெயர்','పేరు'],
  number: ['عدد','संख्या','رقم','সংখ্যা','número','nombre','número','angka','число','Zahl','数','số','sayı','숫자','数字','ตัวเลข','عدد','numero','nambari','عدد','شمېره','عدد','nombor','numero','getal','liczba','число','எண்','సంఖ్య'],
  percentage: ['فیصد','प्रतिशत','نسبة مئوية','শতাংশ','porcentaje','pourcentage','porcentagem','persentase','процент','Prozentsatz','パーセント','phần trăm','yüzde','백분율','百分比','เปอร์เซ็นต์','درصد','porsyento','asilimia','فیصد','سلنه','سيڪڙو','peratusan','percentuale','percentage','procent','відсоток','சதவீதம்','శాతం'],
  unit: ['اکائی','इकाई','وحدة','একক','unidad','unité','unidade','satuan','единица','Einheit','単位','đơn vị','birim','단위','单位','หน่วย','واحد','unit','kitengo','اکائی','واحد','يونٽ','unit','unità','eenheid','jednostka','одиниця','அலகு','యూనిట్'],
  units: ['اکائیاں','इकाइयाँ','وحدات','একক','unidades','unités','unidades','satuan','единицы','Einheiten','単位','đơn vị','birimler','단위','单位','หน่วย','واحدها','mga unit','vitengo','اکائیاں','واحدونه','يونٽون','unit','unità','eenheden','jednostki','одиниці','அலகுகள்','యూనిట్లు'],
  length: ['لمبائی','लंबाई','طول','দৈর্ঘ্য','longitud','longueur','comprimento','panjang','длина','Länge','長さ','chiều dài','uzunluk','길이','长度','ความยาว','طول','haba','urefu','لمبائی','اوږدوالی','ڊيگهه','panjang','lunghezza','lengte','długość','довжина','நீளம்','పొడవు'],
  weight: ['وزن','वजन','وزن','ওজন','peso','poids','peso','berat','вес','Gewicht','重さ','trọng lượng','ağırlık','무게','重量','น้ำหนัก','وزن','timbang','uzito','وزن','وزن','وزن','berat','peso','gewicht','waga','вага','எடை','బరువు'],
  area: ['رقبہ','क्षेत्रफल','مساحة','ক্ষেত্রফল','área','surface','área','luas','площадь','Fläche','面積','diện tích','alan','면적','面积','พื้นที่','مساحت','lawak','eneo','رقبہ','ساحه','ايراضي','luas','area','oppervlakte','powierzchnia','площа','பரப்பு','వైశాల్యం'],
  volume: ['حجم','आयतन','حجم','আয়তন','volumen','volume','volume','volume','объём','Volumen','体積','thể tích','hacim','부피','体积','ปริมาตร','حجم','bolyum','ujazo','حجم','حجم','حجم','isipadu','volume','volume','objętość','об’єм','கனஅளவு','ఘనపరిమాణం'],
  speed: ['رفتار','गति','سرعة','গতি','velocidad','vitesse','velocidade','kecepatan','скорость','Geschwindigkeit','速度','tốc độ','hız','속도','速度','ความเร็ว','سرعت','bilis','kasi','رفتار','سرعت','رفتار','kelajuan','velocità','snelheid','prędkość','швидкість','வேகம்','వేగం'],
  temperature: ['درجہ حرارت','तापमान','حرارة','তাপমাত্রা','temperatura','température','temperatura','suhu','температура','Temperatur','温度','nhiệt độ','sıcaklık','온도','温度','อุณหภูมิ','دما','temperatura','joto','درجہ حرارت','تودوخه','گرمي پد','suhu','temperatura','temperatuur','temperatura','температура','வெப்பநிலை','ఉష్ణోగ్రత'],
  currency: ['کرنسی','मुद्रा','عملة','মুদ্রা','moneda','devise','moeda','mata uang','валюта','Währung','通貨','tiền tệ','para birimi','통화','货币','สกุลเงิน','ارز','pera','sarafu','کرنسی','اسعار','ڪرنسي','mata wang','valuta','valuta','waluta','валюта','நாணயம்','కరెన్సీ'],
  age: ['عمر','आयु','عمر','বয়স','edad','âge','idade','usia','возраст','Alter','年齢','tuổi','yaş','나이','年龄','อายุ','سن','edad','umri','عمر','عمر','عمر','umur','età','leeftijd','wiek','вік','வயது','వయస్సు'],
  tax: ['ٹیکس','कर','ضريبة','কর','impuesto','impôt','imposto','pajak','налог','Steuer','税金','thuế','vergi','세금','税','ภาษี','مالیات','buwis','kodi','ٹیکس','ټکس','ٽيڪس','cukai','tassa','belasting','podatek','податок','வரி','పన్ను'],
  salary: ['تنخواہ','वेतन','راتب','বেতন','salario','salaire','salário','gaji','зарплата','Gehalt','給与','lương','maaş','급여','工资','เงินเดือน','حقوق','sahod','mshahara','تنخواہ','معاش','پگهار','gaji','stipendio','salaris','pensja','зарплата','சம்பளம்','జీతం'],
};

Object.assign(WORDS, {
  convert: ['تبدیل کریں','बदलें','حوّل','রূপান্তর করুন','convertir','convertir','converter','konversi','конвертировать','umrechnen','変換','chuyển đổi','dönüştür','변환','转换','แปลง','تبدیل کنید','i-convert','badilisha','تبدیل کرو','بدل کړئ','تبديل ڪريو','tukar','converti','omzetten','konwertuj','конвертувати','மாற்று','మార్చండి'],
  calculate: ['حساب کریں','गणना करें','احسب','হিসাব করুন','calcular','calculer','calcular','hitung','рассчитать','berechnen','計算','tính','hesapla','계산','计算','คำนวณ','محاسبه کنید','kalkulahin','kokotoa','حساب کرو','حساب کړئ','حساب ڪريو','kira','calcola','bereken','oblicz','обчислити','கணக்கிடு','లెక్కించండి'],
  generate: ['بنائیں','बनाएँ','أنشئ','তৈরি করুন','generar','générer','gerar','buat','создать','erstellen','生成','tạo','oluştur','생성','生成','สร้าง','تولید کنید','gumawa','tengeneza','بناؤ','جوړ کړئ','ٺاهيو','jana','genera','genereer','generuj','створити','உருவாக்கு','సృష్టించండి'],
  count: ['گنتی','गिनें','عدّ','গণনা','contar','compter','contar','hitung','считать','zählen','数える','đếm','say','세기','计数','นับ','شمارش','bilangin','hesabu','گنتی','شمېرل','ڳڻپ','kira','conta','tel','licz','рахувати','எண்ணு','లెక్కించు'],
  merge: ['جوڑیں','मर्ज करें','ادمج','যোগ করুন','fusionar','fusionner','mesclar','gabung','объединить','zusammenführen','結合','gộp','birleştir','병합','合并','รวม','ادغام کنید','pagsamahin','unganisha','جوڑو','یوځای کړئ','ملايو','gabung','unisci','samenvoegen','połącz','об’єднати','இணை','విలీనం చేయండి'],
  split: ['الگ کریں','विभाजित करें','قسّم','ভাগ করুন','dividir','diviser','dividir','pecah','разделить','teilen','分割','tách','böl','분할','分割','แยก','تقسیم کنید','hatiin','gawanya','وکھ کرو','وېشئ','ورهايو','pecah','dividi','splits','podziel','розділити','பிரி','విభజించండి'],
  compress: ['کمپریس کریں','कंप्रेस करें','اضغط','কম্প্রেস করুন','comprimir','compresser','comprimir','kompres','сжать','komprimieren','圧縮','nén','sıkıştır','압축','压缩','บีบอัด','فشرده کنید','i-compress','banisha','کمپریس کرو','کمپریس کړئ','ڪمپريس ڪريو','mampat','comprimi','comprimeer','kompresuj','стиснути','அமுக்கு','కంప్రెస్ చేయండి'],
  resize: ['سائز بدلیں','आकार बदलें','غيّر الحجم','আকার বদলান','redimensionar','redimensionner','redimensionar','ubah ukuran','изменить размер','Größe ändern','リサイズ','đổi kích thước','boyutlandır','크기 조정','调整大小','ปรับขนาด','تغییر اندازه','baguhin ang laki','badili ukubwa','سائز بدلو','اندازه بدل کړئ','سائيز بدلايو','ubah saiz','ridimensiona','formaat wijzigen','zmień rozmiar','змінити розмір','அளவை மாற்று','పరిమాణం మార్చండి'],
  create: ['بنائیں','बनाएँ','أنشئ','তৈরি করুন','crear','créer','criar','buat','создать','erstellen','作成','tạo','oluştur','만들기','创建','สร้าง','ایجاد کنید','gumawa','tengeneza','بناؤ','جوړ کړئ','ٺاهيو','cipta','crea','maak','utwórz','створити','உருவாக்கு','సృష్టించండి'],
  check: ['جانچیں','जाँचें','تحقق','যাচাই করুন','verificar','vérifier','verificar','periksa','проверить','prüfen','確認','kiểm tra','kontrol et','확인','检查','ตรวจสอบ','بررسی کنید','suriin','kagua','جانچو','وګورئ','جاچيو','semak','verifica','controleer','sprawdź','перевірити','சரிபார்','తనిఖీ చేయండి'],
  format: ['فارمیٹ','फ़ॉर्मेट','تنسيق','ফরম্যাট','formato','format','formato','format','формат','Format','形式','định dạng','biçim','형식','格式','รูปแบบ','قالب','format','muundo','فارمیٹ','بڼه','فارميٽ','format','formato','formaat','format','формат','வடிவம்','ఫార్మాట్'],
  remove: ['ہٹائیں','हटाएँ','إزالة','সরান','eliminar','supprimer','remover','hapus','удалить','entfernen','削除','xóa','kaldır','제거','移除','ลบ','حذف کنید','alisin','ondoa','ہٹاؤ','لرې کړئ','هٽايو','buang','rimuovi','verwijder','usuń','видалити','அகற்று','తొలగించండి'],
  add: ['شامل کریں','जोड़ें','أضف','যোগ করুন','añadir','ajouter','adicionar','tambah','добавить','hinzufügen','追加','thêm','ekle','추가','添加','เพิ่ม','افزودن','idagdag','ongeza','شامل کرو','زیات کړئ','شامل ڪريو','tambah','aggiungi','toevoegen','dodaj','додати','சேர்','జోడించండి'],
  compare: ['موازنہ کریں','तुलना करें','قارن','তুলনা করুন','comparar','comparer','comparar','bandingkan','сравнить','vergleichen','比較','so sánh','karşılaştır','비교','比较','เปรียบเทียบ','مقایسه کنید','ihambing','linganisha','موازنہ کرو','پرتلنه کړئ','ڀيٽيو','banding','confronta','vergelijk','porównaj','порівняти','ஒப்பிடு','పోల్చండి'],
  clean: ['صاف کریں','साफ़ करें','نظّف','পরিষ্কার করুন','limpiar','nettoyer','limpar','bersihkan','очистить','bereinigen','クリーニング','làm sạch','temizle','정리','清理','ทำความสะอาด','پاک کنید','linisin','safisha','صاف کرو','پاک کړئ','صاف ڪريو','bersihkan','pulisci','opschoon','wyczyść','очистити','சுத்தம் செய்','శుభ్రం చేయండి'],
  change: ['بدلیں','बदलें','غيّر','বদলান','cambiar','changer','alterar','ubah','изменить','ändern','変更','thay đổi','değiştir','변경','更改','เปลี่ยน','تغییر دهید','baguhin','badilisha','بدلو','بدل کړئ','بدلايو','tukar','cambia','wijzig','zmień','змінити','மாற்று','మార్చండి'],
  select: ['منتخب کریں','चुनें','اختر','নির্বাচন করুন','seleccionar','sélectionner','selecionar','pilih','выбрать','auswählen','選択','chọn','seç','선택','选择','เลือก','انتخاب کنید','piliin','chagua','چنو','وټاکئ','چونڊيو','pilih','seleziona','selecteer','wybierz','вибрати','தேர்ந்தெடு','ఎంచుకోండి'],
  choose: ['منتخب کریں','चुनें','اختر','বেছে নিন','elegir','choisir','escolher','pilih','выбрать','wählen','選択','chọn','seç','선택','选择','เลือก','انتخاب کنید','piliin','chagua','چنو','وټاکئ','چونڊيو','pilih','scegli','kies','wybierz','вибрати','தேர்ந்தெடு','ఎంచుకోండి'],
  start: ['شروع کریں','शुरू करें','ابدأ','শুরু করুন','iniciar','démarrer','iniciar','mulai','начать','starten','開始','bắt đầu','başla','시작','开始','เริ่ม','شروع کنید','simulan','anza','شروع کرو','پیل کړئ','شروع ڪريو','mula','inizia','start','start','почати','தொடங்கு','ప్రారంభించండి'],
  clear: ['صاف کریں','साफ़ करें','مسح','মুছুন','borrar','effacer','limpar','hapus','очистить','löschen','クリア','xóa','temizle','지우기','清除','ล้าง','پاک کنید','i-clear','futa','صاف کرو','پاک کړئ','صاف ڪريو','kosongkan','cancella','wis','wyczyść','очистити','அழி','క్లియర్ చేయండి'],
  view: ['دیکھیں','देखें','عرض','দেখুন','ver','voir','ver','lihat','просмотр','ansehen','表示','xem','görüntüle','보기','查看','ดู','مشاهده','tingnan','tazama','ویکھو','وګورئ','ڏسو','lihat','visualizza','bekijk','zobacz','переглянути','பார்','చూడండి'],
  all: ['تمام','सभी','كل','সব','todos','tous','todos','semua','все','alle','すべて','tất cả','tümü','모든','全部','ทั้งหมด','همه','lahat','yote','سارے','ټول','سڀ','semua','tutti','alle','wszystkie','всі','அனைத்தும்','అన్నీ'],
  search: ['تلاش کریں','खोजें','بحث','খুঁজুন','buscar','rechercher','pesquisar','cari','поиск','suchen','検索','tìm kiếm','ara','검색','搜索','ค้นหา','جستجو','hanapin','tafuta','لبھو','لټون','ڳوليو','cari','cerca','zoeken','szukaj','пошук','தேடு','వెతకండి'],
  open: ['کھولیں','खोलें','فتح','খুলুন','abrir','ouvrir','abrir','buka','открыть','öffnen','開く','mở','aç','열기','打开','เปิด','باز کنید','buksan','fungua','کھولو','پرانیزئ','کوليو','buka','apri','open','otwórz','відкрити','திற','తెరవండి'],
  close: ['بند کریں','बंद करें','إغلاق','বন্ধ করুন','cerrar','fermer','fechar','tutup','закрыть','schließen','閉じる','đóng','kapat','닫기','关闭','ปิด','بستن','isara','funga','بند کرو','بند کړئ','بند ڪريو','tutup','chiudi','sluiten','zamknij','закрити','மூடு','మూసివేయండి'],
  save: ['محفوظ کریں','सहेजें','حفظ','সংরক্ষণ করুন','guardar','enregistrer','salvar','simpan','сохранить','speichern','保存','lưu','kaydet','저장','保存','บันทึก','ذخیره کنید','i-save','hifadhi','محفوظ کرو','خوندي کړئ','محفوظ ڪريو','simpan','salva','opslaan','zapisz','зберегти','சேமி','సేవ్ చేయండి'],
  settings: ['ترتیبات','सेटिंग्स','إعدادات','সেটিংস','ajustes','paramètres','configurações','pengaturan','настройки','Einstellungen','設定','cài đặt','ayarlar','설정','设置','การตั้งค่า','تنظیمات','mga setting','mipangilio','ترتیبات','تنظیمات','سيٽنگون','tetapan','impostazioni','instellingen','ustawienia','налаштування','அமைப்புகள்','సెట్టింగ్‌లు'],
  quality: ['معیار','गुणवत्ता','جودة','মান','calidad','qualité','qualidade','kualitas','качество','Qualität','品質','chất lượng','kalite','품질','质量','คุณภาพ','کیفیت','kalidad','ubora','معیار','کیفیت','معيار','kualiti','qualità','kwaliteit','jakość','якість','தரம்','నాణ్యత'],
  size: ['سائز','आकार','حجم','আকার','tamaño','taille','tamanho','ukuran','размер','Größe','サイズ','kích thước','boyut','크기','大小','ขนาด','اندازه','laki','ukubwa','سائز','اندازه','سائيز','saiz','dimensione','grootte','rozmiar','розмір','அளவு','పరిమాణం'],
  original: ['اصل','मूल','أصلي','মূল','original','original','original','asli','оригинал','Original','元の','gốc','orijinal','원본','原始','ต้นฉบับ','اصلی','orihinal','asilia','اصل','اصلي','اصل','asal','originale','origineel','oryginał','оригінал','அசல்','అసలు'],
  new: ['نیا','नया','جديد','নতুন','nuevo','nouveau','novo','baru','новый','neu','新しい','mới','yeni','새','新','ใหม่','جدید','bago','mpya','نواں','نوی','نئون','baharu','nuovo','nieuw','nowy','новий','புதிய','కొత్త'],
  total: ['کل','कुल','إجمالي','মোট','total','total','total','total','итого','gesamt','合計','tổng','toplam','합계','总计','รวม','مجموع','kabuuan','jumla','کل','ټول','ڪل','jumlah','totale','totaal','razem','разом','மொத்தம்','మొత్తం'],
  average: ['اوسط','औसत','متوسط','গড়','promedio','moyenne','média','rata-rata','среднее','Durchschnitt','平均','trung bình','ortalama','평균','平均','ค่าเฉลี่ย','میانگین','average','wastani','اوسط','اوسط','سراسري','purata','media','gemiddelde','średnia','середнє','சராசரி','సగటు'],
  width: ['چوڑائی','चौड़ाई','عرض','প্রস্থ','ancho','largeur','largura','lebar','ширина','Breite','幅','chiều rộng','genişlik','너비','宽度','ความกว้าง','عرض','lapad','upana','چوڑائی','پلنوالی','ويڪر','lebar','larghezza','breedte','szerokość','ширина','அகலம்','వెడల్పు'],
  height: ['اونچائی','ऊँचाई','ارتفاع','উচ্চতা','alto','hauteur','altura','tinggi','высота','Höhe','高さ','chiều cao','yükseklik','높이','高度','ความสูง','ارتفاع','taas','urefu','اونچائی','لوړوالی','اوچائي','tinggi','altezza','hoogte','wysokość','висота','உயரம்','ఎత్తు'],
  distance: ['فاصلہ','दूरी','مسافة','দূরত্ব','distancia','distance','distância','jarak','расстояние','Entfernung','距離','khoảng cách','mesafe','거리','距离','ระยะทาง','فاصله','distansya','umbali','فاصلہ','واټن','فاصلو','jarak','distanza','afstand','odległość','відстань','தூரம்','దూరం'],
  price: ['قیمت','कीमत','سعر','দাম','precio','prix','preço','harga','цена','Preis','価格','giá','fiyat','가격','价格','ราคา','قیمت','presyo','bei','قیمت','بیه','قيمت','harga','prezzo','prijs','cena','ціна','விலை','ధర'],
  cost: ['لاگت','लागत','تكلفة','খরচ','costo','coût','custo','biaya','стоимость','Kosten','費用','chi phí','maliyet','비용','成本','ต้นทุน','هزینه','gastos','gharama','لاگت','لګښت','لاڳت','kos','costo','kosten','koszt','вартість','செலவு','ఖర్చు'],
  rate: ['شرح','दर','معدل','হার','tasa','taux','taxa','tarif','ставка','Rate','レート','tỷ lệ','oran','비율','费率','อัตรา','نرخ','rate','kiwango','شرح','نرخ','شرح','kadar','tasso','tarief','stawka','ставка','விகிதம்','రేటు'],
  amount: ['رقم','राशि','مبلغ','পরিমাণ','cantidad','montant','valor','jumlah','сумма','Betrag','金額','số lượng','tutar','금액','金额','จำนวน','مبلغ','halaga','kiasi','رقم','مقدار','رقم','amaun','importo','bedrag','kwota','сума','தொகை','మొత్తం'],
  duration: ['مدت','अवधि','مدة','সময়কাল','duración','durée','duração','durasi','длительность','Dauer','期間','thời lượng','süre','기간','时长','ระยะเวลา','مدت','tagal','muda','مدت','موده','مدت','tempoh','durata','duur','czas trwania','тривалість','காலம்','వ్యవధి'],
  second: ['سیکنڈ','सेकंड','ثانية','সেকেন্ড','segundo','seconde','segundo','detik','секунда','Sekunde','秒','giây','saniye','초','秒','วินาที','ثانیه','segundo','sekunde','سیکنڈ','ثانیه','سيڪنڊ','saat','secondo','seconde','sekunda','секунда','வினாடி','సెకను'],
  seconds: ['سیکنڈ','सेकंड','ثوانٍ','সেকেন্ড','segundos','secondes','segundos','detik','секунды','Sekunden','秒','giây','saniye','초','秒','วินาที','ثانیه','segundo','sekunde','سیکنڈ','ثانیې','سيڪنڊ','saat','secondi','seconden','sekundy','секунди','வினாடிகள்','సెకన్లు'],
  minute: ['منٹ','मिनट','دقيقة','মিনিট','minuto','minute','minuto','menit','минута','Minute','分','phút','dakika','분','分钟','นาที','دقیقه','minuto','dakika','منٹ','دقیقه','منٽ','minit','minuto','minuut','minuta','хвилина','நிமிடம்','నిమిషం'],
  minutes: ['منٹ','मिनट','دقائق','মিনিট','minutos','minutes','minutos','menit','минуты','Minuten','分','phút','dakika','분','分钟','นาที','دقیقه','minuto','dakika','منٹ','دقیقې','منٽ','minit','minuti','minuten','minuty','хвилини','நிமிடங்கள்','నిమిషాలు'],
  hour: ['گھنٹہ','घंटा','ساعة','ঘণ্টা','hora','heure','hora','jam','час','Stunde','時間','giờ','saat','시간','小时','ชั่วโมง','ساعت','oras','saa','گھنٹہ','ساعت','ڪلاڪ','jam','ora','uur','godzina','година','மணி','గంట'],
  hours: ['گھنٹے','घंटे','ساعات','ঘণ্টা','horas','heures','horas','jam','часы','Stunden','時間','giờ','saat','시간','小时','ชั่วโมง','ساعت','oras','saa','گھنٹے','ساعتونه','ڪلاڪ','jam','ore','uren','godziny','години','மணிநேரம்','గంటలు'],
  day: ['دن','दिन','يوم','দিন','día','jour','dia','hari','день','Tag','日','ngày','gün','일','天','วัน','روز','araw','siku','دن','ورځ','ڏينهن','hari','giorno','dag','dzień','день','நாள்','రోజు'],
  days: ['دن','दिन','أيام','দিন','días','jours','dias','hari','дни','Tage','日','ngày','gün','일','天','วัน','روز','araw','siku','دن','ورځې','ڏينهن','hari','giorni','dagen','dni','дні','நாட்கள்','రోజులు'],
  week: ['ہفتہ','सप्ताह','أسبوع','সপ্তাহ','semana','semaine','semana','minggu','неделя','Woche','週','tuần','hafta','주','周','สัปดาห์','هفته','linggo','wiki','ہفتہ','اونۍ','هفتو','minggu','settimana','week','tydzień','тиждень','வாரம்','వారం'],
  month: ['مہینہ','महीना','شهر','মাস','mes','mois','mês','bulan','месяц','Monat','月','tháng','ay','월','月','เดือน','ماه','buwan','mwezi','مہینہ','میاشت','مهينو','bulan','mese','maand','miesiąc','місяць','மாதம்','నెల'],
  year: ['سال','साल','سنة','বছর','año','an','ano','tahun','год','Jahr','年','năm','yıl','년','年','ปี','سال','taon','mwaka','سال','کال','سال','tahun','anno','jaar','rok','рік','ஆண்டு','సంవత్సరం'],
  years: ['سال','साल','سنوات','বছর','años','ans','anos','tahun','годы','Jahre','年','năm','yıl','년','年','ปี','سال','taon','miaka','سال','کالونه','سال','tahun','anni','jaren','lata','роки','ஆண்டுகள்','సంవత్సరాలు'],
});

Object.assign(WORDS, {
  finance: ['مالیات','वित्त','مالية','অর্থ','finanzas','finance','finanças','keuangan','финансы','Finanzen','金融','tài chính','finans','금융','金融','การเงิน','مالی','pananalapi','fedha','مالیات','مالي','ماليات','kewangan','finanza','financiën','finanse','фінанси','நிதி','ఆర్థిక'],
  business: ['کاروبار','व्यवसाय','أعمال','ব্যবসা','negocios','entreprise','negócios','bisnis','бизнес','Geschäft','ビジネス','kinh doanh','iş','비즈니스','商业','ธุรกิจ','کسب‌وکار','negosyo','biashara','کاروبار','سوداګري','ڪاروبار','perniagaan','business','zakelijk','biznes','бізнес','வணிகம்','వ్యాపారం'],
  health: ['صحت','स्वास्थ्य','صحة','স্বাস্থ্য','salud','santé','saúde','kesehatan','здоровье','Gesundheit','健康','sức khỏe','sağlık','건강','健康','สุขภาพ','سلامت','kalusugan','afya','صحت','روغتیا','صحت','kesihatan','salute','gezondheid','zdrowie','здоров’я','ஆரோக்கியம்','ఆరోగ్యం'],
  education: ['تعلیم','शिक्षा','تعليم','শিক্ষা','educación','éducation','educação','pendidikan','образование','Bildung','教育','giáo dục','eğitim','교육','教育','การศึกษา','آموزش','edukasyon','elimu','تعلیم','زده کړه','تعليم','pendidikan','istruzione','onderwijs','edukacja','освіта','கல்வி','విద్య'],
  developer: ['ڈویلپر','डेवलपर','مطور','ডেভেলপার','desarrollador','développeur','desenvolvedor','pengembang','разработчик','Entwickler','開発者','lập trình viên','geliştirici','개발자','开发者','นักพัฒนา','توسعه‌دهنده','developer','msanidi','ڈویلپر','پرمختیا ورکوونکی','ڊيولپر','pembangun','sviluppatore','ontwikkelaar','programista','розробник','டெவலப்பர்','డెవలపర్'],
  design: ['ڈیزائن','डिज़ाइन','تصميم','নকশা','diseño','design','design','desain','дизайн','Design','デザイン','thiết kế','tasarım','디자인','设计','ออกแบบ','طراحی','disenyo','usanifu','ڈیزائن','ډیزاین','ڊيزائن','reka bentuk','design','ontwerp','projektowanie','дизайн','வடிவமைப்பு','డిజైన్'],
  creator: ['تخلیق کار','क्रिएटर','منشئ','সৃষ্টিকর্তা','creador','créateur','criador','kreator','создатель','Ersteller','クリエイター','người sáng tạo','içerik üretici','크리에이터','创作者','ผู้สร้าง','سازنده','creator','mtengenezaji','تخلیق کار','جوړونکی','تخليق ڪار','pencipta','creatore','maker','twórca','творець','படைப்பாளி','సృష్టికర్త'],
  social: ['سماجی','सोशल','اجتماعي','সামাজিক','social','social','social','sosial','социальный','sozial','ソーシャル','xã hội','sosyal','소셜','社交','โซเชียล','اجتماعی','social','kijamii','سماجی','ټولنیز','سماجي','sosial','social','sociaal','społeczny','соціальний','சமூக','సామాజిక'],
  everyday: ['روزمرہ','रोज़मर्रा','يومي','দৈনন্দিন','diario','quotidien','diário','sehari-hari','повседневный','Alltag','日常','hằng ngày','günlük','일상','日常','ประจำวัน','روزمره','araw-araw','kila siku','روز دے','ورځنی','روزانو','harian','quotidiano','dagelijks','codzienny','щоденний','தினசரி','రోజువారీ'],
  science: ['سائنس','विज्ञान','علوم','বিজ্ঞান','ciencia','science','ciência','sains','наука','Wissenschaft','科学','khoa học','bilim','과학','科学','วิทยาศาสตร์','علم','agham','sayansi','سائنس','ساینس','سائنس','sains','scienza','wetenschap','nauka','наука','அறிவியல்','విజ్ఞానం'],
  physics: ['طبیعیات','भौतिकी','فيزياء','পদার্থবিজ্ঞান','física','physique','física','fisika','физика','Physik','物理','vật lý','fizik','물리','物理','ฟิสิกส์','فیزیک','pisika','fizikia','طبیعیات','فزیک','طبعيات','fizik','fisica','natuurkunde','fizyka','фізика','இயற்பியல்','భౌతికశాస్త్రం'],
  chemistry: ['کیمیا','रसायन','كيمياء','রসায়ন','química','chimie','química','kimia','химия','Chemie','化学','hóa học','kimya','화학','化学','เคมี','شیمی','kimika','kemia','کیمیا','کیمیا','ڪيميا','kimia','chimica','chemie','chemia','хімія','வேதியியல்','రసాయనశాస్త్రం'],
  geometry: ['جیومیٹری','ज्यामिति','هندسة','জ্যামিতি','geometría','géométrie','geometria','geometri','геометрия','Geometrie','幾何学','hình học','geometri','기하학','几何','เรขาคณิต','هندسه','heometriya','jiometri','جیومیٹری','هندسه','جيوميٽري','geometri','geometria','meetkunde','geometria','геометрія','வடிவியல்','జ్యామితి'],
  statistics: ['شماریات','सांख्यिकी','إحصاء','পরিসংখ্যান','estadística','statistiques','estatística','statistik','статистика','Statistik','統計','thống kê','istatistik','통계','统计','สถิติ','آمار','estadistika','takwimu','شماریات','احصایه','شماريات','statistik','statistica','statistiek','statystyka','статистика','புள்ளியியல்','గణాంకాలు'],
  engineering: ['انجینئرنگ','इंजीनियरिंग','هندسة','প্রকৌশল','ingeniería','ingénierie','engenharia','teknik','инженерия','Ingenieurwesen','工学','kỹ thuật','mühendislik','공학','工程','วิศวกรรม','مهندسی','inhinyeriya','uhandisi','انجینئرنگ','انجنیري','انجنيئرنگ','kejuruteraan','ingegneria','techniek','inżynieria','інженерія','பொறியியல்','ఇంజనీరింగ్'],
  electrical: ['بجلی','विद्युत','كهرباء','বৈদ্যুতিক','eléctrico','électrique','elétrico','listrik','электрический','elektrisch','電気','điện','elektrik','전기','电气','ไฟฟ้า','برقی','elektrikal','umeme','بجلی','برېښنا','بجلي','elektrik','elettrico','elektrisch','elektryczny','електричний','மின்சாரம்','విద్యుత్'],
  cooking: ['کھانا پکانا','खाना पकाना','طبخ','রান্না','cocina','cuisine','culinária','memasak','кулинария','Kochen','料理','nấu ăn','yemek','요리','烹饪','ทำอาหาร','آشپزی','pagluluto','kupika','کھانا پکانا','پخلی','رڌڻ','memasak','cucina','koken','gotowanie','кулінарія','சமையல்','వంట'],
  sports: ['کھیل','खेल','رياضة','খেলাধুলা','deportes','sports','esportes','olahraga','спорт','Sport','スポーツ','thể thao','spor','스포츠','体育','กีฬา','ورزش','isports','michezo','کھیل','لوبې','راند','sukan','sport','sport','sport','спорт','விளையாட்டு','క్రీడలు'],
  music: ['موسیقی','संगीत','موسيقى','সঙ্গীত','música','musique','música','musik','музыка','Musik','音楽','âm nhạc','müzik','음악','音乐','ดนตรี','موسیقی','musika','muziki','موسیقی','موسیقي','موسيقي','muzik','musica','muziek','muzyka','музика','இசை','సంగీతం'],
  photography: ['فوٹوگرافی','फोटोग्राफी','تصوير','ফটোগ্রাফি','fotografía','photographie','fotografia','fotografi','фотография','Fotografie','写真','nhiếp ảnh','fotoğrafçılık','사진','摄影','การถ่ายภาพ','عکاسی','potograpiya','upigaji picha','فوٹوگرافی','عکاسي','فوٽوگرافي','fotografi','fotografia','fotografie','fotografia','фотографія','புகைப்படம்','ఫోటోగ్రఫీ'],
  construction: ['تعمیرات','निर्माण','بناء','নির্মাণ','construcción','construction','construção','konstruksi','строительство','Bau','建設','xây dựng','inşaat','건설','建筑','การก่อสร้าง','ساخت‌وساز','konstruksyon','ujenzi','تعمیرات','ساختماني','تعميرات','pembinaan','costruzione','bouw','budownictwo','будівництво','கட்டுமானம்','నిర్మాణం'],
  automotive: ['گاڑیاں','ऑटोमोटिव','سيارات','অটোমোটিভ','automotriz','automobile','automotivo','otomotif','автомобильный','Automobil','自動車','ô tô','otomotiv','자동차','汽车','ยานยนต์','خودرو','automotibo','magari','گاڑیاں','موټر','گاڏيون','automotif','automobilistico','auto','motoryzacja','автомобільний','வாகனம்','ఆటోమొబైల్'],
  data: ['ڈیٹا','डेटा','بيانات','ডেটা','datos','données','dados','data','данные','Daten','データ','dữ liệu','veri','데이터','数据','ข้อมูล','داده','data','data','ڈیٹا','ډیټا','ڊيٽا','data','dati','data','dane','дані','தரவு','డేటా'],
  storage: ['اسٹوریج','स्टोरेज','تخزين','সংরক্ষণ','almacenamiento','stockage','armazenamento','penyimpanan','хранение','Speicher','ストレージ','lưu trữ','depolama','저장','存储','ที่เก็บข้อมูล','ذخیره‌سازی','imbakan','hifadhi','اسٹوریج','ذخیره','اسٽوريج','storan','archiviazione','opslag','przechowywanie','зберігання','சேமிப்பு','నిల్వ'],
  transfer: ['منتقلی','स्थानांतरण','نقل','স্থানান্তর','transferencia','transfert','transferência','transfer','передача','Übertragung','転送','chuyển','aktarım','전송','传输','การโอน','انتقال','paglipat','uhamisho','منتقلی','لېږد','منتقلي','pemindahan','trasferimento','overdracht','transfer','передача','பரிமாற்றம்','బదిలీ'],
  pressure: ['دباؤ','दबाव','ضغط','চাপ','presión','pression','pressão','tekanan','давление','Druck','圧力','áp suất','basınç','압력','压力','ความดัน','فشار','presyon','shinikizo','دباؤ','فشار','دٻاءُ','tekanan','pressione','druk','ciśnienie','тиск','அழுத்தம்','ఒత్తిడి'],
  power: ['طاقت','शक्ति','قدرة','শক্তি','potencia','puissance','potência','daya','мощность','Leistung','電力','công suất','güç','전력','功率','กำลัง','توان','kuryente','nguvu','طاقت','ځواک','طاقت','kuasa','potenza','vermogen','moc','потужність','சக்தி','శక్తి'],
  energy: ['توانائی','ऊर्जा','طاقة','শক্তি','energía','énergie','energia','energi','энергия','Energie','エネルギー','năng lượng','enerji','에너지','能量','พลังงาน','انرژی','enerhiya','nishati','توانائی','انرژي','توانائي','tenaga','energia','energie','energia','енергія','ஆற்றல்','శక్తి'],
  force: ['قوت','बल','قوة','বল','fuerza','force','força','gaya','сила','Kraft','力','lực','kuvvet','힘','力','แรง','نیرو','puwersa','nguvu','قوت','ځواک','قوت','daya','forza','kracht','siła','сила','விசை','బలం'],
  density: ['کثافت','घनत्व','كثافة','ঘনত্ব','densidad','densité','densidade','kepadatan','плотность','Dichte','密度','mật độ','yoğunluk','밀도','密度','ความหนาแน่น','چگالی','densidad','msongamano','کثافت','کثافت','ڪثافت','ketumpatan','densità','dichtheid','gęstość','густина','அடர்த்தி','సాంద్రత'],
  frequency: ['تعدد','आवृत्ति','تردد','কম্পাঙ্ক','frecuencia','fréquence','frequência','frekuensi','частота','Frequenz','周波数','tần số','frekans','주파수','频率','ความถี่','فرکانس','dalas','masafa','تعدد','فریکوینسي','تعدد','frekuensi','frequenza','frequentie','częstotliwość','частота','அதிர்வெண்','ఫ్రీక్వెన్సీ'],
  voltage: ['وولٹیج','वोल्टेज','جهد','ভোল্টেজ','voltaje','tension','voltagem','tegangan','напряжение','Spannung','電圧','điện áp','gerilim','전압','电压','แรงดันไฟฟ้า','ولتاژ','boltahe','volteji','وولٹیج','ولټاژ','وولٽيج','voltan','tensione','spanning','napięcie','напруга','மின்னழுத்தம்','వోల్టేజ్'],
  resistance: ['مزاحمت','प्रतिरोध','مقاومة','রোধ','resistencia','résistance','resistência','hambatan','сопротивление','Widerstand','抵抗','điện trở','direnç','저항','电阻','ความต้านทาน','مقاومت','paglaban','upinzani','مزاحمت','مقاومت','مزاحمت','rintangan','resistenza','weerstand','opór','опір','எதிர்ப்பு','నిరోధకత'],
  angle: ['زاویہ','कोण','زاوية','কোণ','ángulo','angle','ângulo','sudut','угол','Winkel','角度','góc','açı','각도','角度','มุม','زاویه','anggulo','pembe','زاویہ','زاویه','زاويو','sudut','angolo','hoek','kąt','кут','கோணம்','కోణం'],
  mass: ['کمیت','द्रव्यमान','كتلة','ভর','masa','masse','massa','massa','масса','Masse','質量','khối lượng','kütle','질량','质量','มวล','جرم','masa','misa','کمیت','کتلې','ڪميت','jisim','massa','massa','masa','маса','நிறை','ద్రవ్యరాశి'],
  paper: ['کاغذ','कागज़','ورق','কাগজ','papel','papier','papel','kertas','бумага','Papier','紙','giấy','kağıt','종이','纸','กระดาษ','کاغذ','papel','karatasi','کاغذ','کاغذ','ڪاغذ','kertas','carta','papier','papier','папір','காகிதம்','కాగితం'],
  screen: ['اسکرین','स्क्रीन','شاشة','স্ক্রিন','pantalla','écran','tela','layar','экран','Bildschirm','画面','màn hình','ekran','화면','屏幕','หน้าจอ','صفحه‌نمایش','screen','skrini','اسکرین','سکرین','اسڪرين','skrin','schermo','scherm','ekran','екран','திரை','స్క్రీన్'],
  utilities: ['سہولیات','उपयोगिताएँ','أدوات مساعدة','ইউটিলিটি','utilidades','utilitaires','utilitários','utilitas','утилиты','Dienstprogramme','ユーティリティ','tiện ích','araçlar','유틸리티','实用工具','ยูทิลิตี้','ابزارهای کاربردی','mga utility','huduma','سہولیات','اسانتیاوې','سهولتون','utiliti','utilità','hulpprogramma’s','narzędzia','утиліти','பயன்பாடுகள்','యుటిలిటీలు'],
  utility: ['سہولت','उपयोगिता','أداة مساعدة','ইউটিলিটি','utilidad','utilitaire','utilitário','utilitas','утилита','Dienstprogramm','ユーティリティ','tiện ích','araç','유틸리티','实用工具','ยูทิลิตี้','ابزار کاربردی','utility','huduma','سہولت','اسانتیا','سهولت','utiliti','utilità','hulpprogramma','narzędzie','утиліта','பயன்பாடு','యుటిలిటీ'],
  languages: ['زبانیں','भाषाएँ','لغات','ভাষা','idiomas','langues','idiomas','bahasa','языки','Sprachen','言語','ngôn ngữ','diller','언어','语言','ภาษา','زبان‌ها','mga wika','lugha','بولیاں','ژبې','ٻوليون','bahasa','lingue','talen','języki','мови','மொழிகள்','భాషలు'],
  categories: ['زمرے','श्रेणियाँ','فئات','বিভাগ','categorías','catégories','categorias','kategori','категории','Kategorien','カテゴリ','danh mục','kategoriler','카테고리','类别','หมวดหมู่','دسته‌ها','mga kategorya','makundi','زمرے','کټګورۍ','زمرا','kategori','categorie','categorieën','kategorie','категорії','வகைகள்','వర్గాలు'],
  category: ['زمرہ','श्रेणी','فئة','বিভাগ','categoría','catégorie','categoria','kategori','категория','Kategorie','カテゴリ','danh mục','kategori','카테고리','类别','หมวดหมู่','دسته','kategorya','kundi','زمرہ','کټګوري','زمره','kategori','categoria','categorie','kategoria','категорія','வகை','వర్గం'],
  meter: ['میٹر','मीटर','متر','মিটার','metro','mètre','metro','meter','метр','Meter','メートル','mét','metre','미터','米','เมตร','متر','metro','mita','میٹر','متر','ميٽر','meter','metro','meter','metr','метр','மீட்டர்','మీటర్'],
  metre: ['میٹر','मीटर','متر','মিটার','metro','mètre','metro','meter','метр','Meter','メートル','mét','metre','미터','米','เมตร','متر','metro','mita','میٹر','متر','ميٽر','meter','metro','meter','metr','метр','மீட்டர்','మీటర్'],
  meters: ['میٹر','मीटर','أمتار','মিটার','metros','mètres','metros','meter','метры','Meter','メートル','mét','metre','미터','米','เมตร','متر','metro','mita','میٹر','متره','ميٽر','meter','metri','meters','metry','метри','மீட்டர்','మీటర్లు'],
  kilometer: ['کلومیٹر','किलोमीटर','كيلومتر','কিলোমিটার','kilómetro','kilomètre','quilômetro','kilometer','километр','Kilometer','キロメートル','kilômét','kilometre','킬로미터','公里','กิโลเมตร','کیلومتر','kilometro','kilomita','کلومیٹر','کیلومتر','ڪلوميٽر','kilometer','chilometro','kilometer','kilometr','кілометр','கிலோமீட்டர்','కిలోమీటర్'],
  kilometre: ['کلومیٹر','किलोमीटर','كيلومتر','কিলোমিটার','kilómetro','kilomètre','quilômetro','kilometer','километр','Kilometer','キロメートル','kilômét','kilometre','킬로미터','公里','กิโลเมตร','کیلومتر','kilometro','kilomita','کلومیٹر','کیلومتر','ڪلوميٽر','kilometer','chilometro','kilometer','kilometr','кілометр','கிலோமீட்டர்','కిలోమీటర్'],
  centimeter: ['سینٹی میٹر','सेंटीमीटर','سنتيمتر','সেন্টিমিটার','centímetro','centimètre','centímetro','sentimeter','сантиметр','Zentimeter','センチメートル','centimét','santimetre','센티미터','厘米','เซนติเมตร','سانتی‌متر','sentimetro','sentimita','سینٹی میٹر','سانتي متر','سينٽي ميٽر','sentimeter','centimetro','centimeter','centymetr','сантиметр','சென்டிமீட்டர்','సెంటీమీటర్'],
  centimetre: ['سینٹی میٹر','सेंटीमीटर','سنتيمتر','সেন্টিমিটার','centímetro','centimètre','centímetro','sentimeter','сантиметр','Zentimeter','センチメートル','centimét','santimetre','센티미터','厘米','เซนติเมตร','سانتی‌متر','sentimetro','sentimita','سینٹی میٹر','سانتي متر','سينٽي ميٽر','sentimeter','centimetro','centimeter','centymetr','сантиметр','சென்டிமீட்டர்','సెంటీమీటర్'],
  millimeter: ['ملی میٹر','मिलीमीटर','مليمتر','মিলিমিটার','milímetro','millimètre','milímetro','milimeter','миллиметр','Millimeter','ミリメートル','milimét','milimetre','밀리미터','毫米','มิลลิเมตร','میلی‌متر','milimetro','milimita','ملی میٹر','ملي متر','ملي ميٽر','milimeter','millimetro','millimeter','milimetr','міліметр','மில்லிமீட்டர்','మిల్లీమీటర్'],
  millimetre: ['ملی میٹر','मिलीमीटर','مليمتر','মিলিমিটার','milímetro','millimètre','milímetro','milimeter','миллиметр','Millimeter','ミリメートル','milimét','milimetre','밀리미터','毫米','มิลลิเมตร','میلی‌متر','milimetro','milimita','ملی میٹر','ملي متر','ملي ميٽر','milimeter','millimetro','millimeter','milimetr','міліметр','மில்லிமீட்டர்','మిల్లీమీటర్'],
  inch: ['انچ','इंच','بوصة','ইঞ্চি','pulgada','pouce','polegada','inci','дюйм','Zoll','インチ','inch','inç','인치','英寸','นิ้ว','اینچ','pulgada','inchi','انچ','انچ','انچ','inci','pollice','inch','cal','дюйм','அங்குலம்','అంగుళం'],
  foot: ['فٹ','फुट','قدم','ফুট','pie','pied','pé','kaki','фут','Fuß','フィート','foot','fit','피트','英尺','ฟุต','فوت','talampakan','futi','فٹ','فوټ','فوٽ','kaki','piede','voet','stopa','фут','அடி','అడుగు'],
  feet: ['فٹ','फुट','أقدام','ফুট','pies','pieds','pés','kaki','футы','Fuß','フィート','foot','fit','피트','英尺','ฟุต','فوت','talampakan','futi','فٹ','فوټه','فوٽ','kaki','piedi','voet','stopy','фути','அடி','అడుగులు'],
  yard: ['گز','गज','ياردة','গজ','yarda','yard','jarda','yard','ярд','Yard','ヤード','yard','yarda','야드','码','หลา','یارد','yarda','yadi','گز','ګز','گز','ela','iarda','yard','jard','ярд','யார்டு','గజం'],
  mile: ['میل','मील','ميل','মাইল','milla','mile','milha','mil','миля','Meile','マイル','dặm','mil','마일','英里','ไมล์','مایل','milya','maili','میل','میل','ميل','batu','miglio','mijl','mila','миля','மைல்','మైలు'],
  kilogram: ['کلوگرام','किलोग्राम','كيلوغرام','কিলোগ্রাম','kilogramo','kilogramme','quilograma','kilogram','килограмм','Kilogramm','キログラム','kilôgam','kilogram','킬로그램','公斤','กิโลกรัม','کیلوگرم','kilogramo','kilogramu','کلوگرام','کیلوګرام','ڪلوگرام','kilogram','chilogrammo','kilogram','kilogram','кілограм','கிலோகிராம்','కిలోగ్రాము'],
  gram: ['گرام','ग्राम','غرام','গ্রাম','gramo','gramme','grama','gram','грамм','Gramm','グラム','gam','gram','그램','克','กรัม','گرم','gramo','gramu','گرام','ګرام','گرام','gram','grammo','gram','gram','грам','கிராம்','గ్రాము'],
  gramme: ['گرام','ग्राम','غرام','গ্রাম','gramo','gramme','grama','gram','грамм','Gramm','グラム','gam','gram','그램','克','กรัม','گرم','gramo','gramu','گرام','ګرام','گرام','gram','grammo','gram','gram','грам','கிராம்','గ్రాము'],
  pound: ['پاؤنڈ','पाउंड','رطل','পাউন্ড','libra','livre','libra','pon','фунт','Pfund','ポンド','pound','libre','파운드','磅','ปอนด์','پوند','libra','pauni','پاؤنڈ','پونډ','پائونڊ','paun','libbra','pond','funt','фунт','பவுண்டு','పౌండ్'],
  ounce: ['اونس','औंस','أونصة','আউন্স','onza','once','onça','ons','унция','Unze','オンス','ounce','ons','온스','盎司','ออนซ์','اونس','onsa','aunsi','اونس','اونس','آئونس','auns','oncia','ons','uncja','унція','அவுன்ஸ்','ఔన్స్'],
  liter: ['لیٹر','लीटर','لتر','লিটার','litro','litre','litro','liter','литр','Liter','リットル','lít','litre','리터','升','ลิตร','لیتر','litro','lita','لیٹر','لیتر','ليٽر','liter','litro','liter','litr','літр','லிட்டர்','లీటరు'],
  litre: ['لیٹر','लीटर','لتر','লিটার','litro','litre','litro','liter','литр','Liter','リットル','lít','litre','리터','升','ลิตร','لیتر','litro','lita','لیٹر','لیتر','ليٽر','liter','litro','liter','litr','літр','லிட்டர்','లీటరు'],
  gallon: ['گیلن','गैलन','غالون','গ্যালন','galón','gallon','galão','galon','галлон','Gallone','ガロン','gallon','galon','갤런','加仑','แกลลอน','گالن','galon','galoni','گیلن','ګیلن','گيلن','gelen','gallone','gallon','galon','галон','கேலன்','గ్యాలన్'],
  degree: ['ڈگری','डिग्री','درجة','ডিগ্রি','grado','degré','grau','derajat','градус','Grad','度','độ','derece','도','度','องศา','درجه','degree','digrii','ڈگری','درجه','درجو','darjah','grado','graad','stopień','градус','டிகிரி','డిగ్రీ'],
  and: ['اور','और','و','এবং','y','et','e','dan','и','und','と','và','ve','및','和','และ','و','at','na','تے','او','۽','dan','e','en','i','та','மற்றும்','మరియు'],
  or: ['یا','या','أو','বা','o','ou','ou','atau','или','oder','または','hoặc','veya','또는','或','หรือ','یا','o','au','یا','یا','يا','atau','o','of','lub','або','அல்லது','లేదా'],
  with: ['کے ساتھ','के साथ','مع','সহ','con','avec','com','dengan','с','mit','と','với','ile','와','与','ด้วย','با','na may','na','نال','سره','سان','dengan','con','met','z','з','உடன்','తో'],
  without: ['کے بغیر','के बिना','بدون','ছাড়া','sin','sans','sem','tanpa','без','ohne','なしで','không có','olmadan','없이','无','โดยไม่มี','بدون','walang','bila','بغیر','پرته له','کان سواءِ','tanpa','senza','zonder','bez','без','இல்லாமல்','లేకుండా'],
  in: ['میں','में','في','তে','en','dans','em','di','в','in','で','trong','içinde','에서','在','ใน','در','sa','katika','وچ','کې','۾','dalam','in','in','w','у','இல்','లో'],
  your: ['آپ کا','आपका','خاصتك','আপনার','tu','votre','seu','Anda','ваш','dein','あなたの','của bạn','sizin','당신의','您的','ของคุณ','شما','iyong','yako','تہاڈا','ستاسو','توهان جو','anda','tuo','je','Twój','ваш','உங்கள்','మీ'],
  for: ['کے لیے','के लिए','لـ','জন্য','para','pour','para','untuk','для','für','ための','cho','için','위한','用于','สำหรับ','برای','para sa','kwa','لئی','لپاره','لاءِ','untuk','per','voor','dla','для','க்காக','కోసం'],
  of: ['کا','का','من','এর','de','de','de','dari','из','von','の','của','-nin','의','的','ของ','از','ng','ya','دا','د','جو','daripada','di','van','z','з','இன்','యొక్క'],
  per: ['فی','प्रति','لكل','প্রতি','por','par','por','per','на','pro','あたり','mỗi','başına','당','每','ต่อ','در هر','bawat','kwa kila','فی','هر','في','setiap','per','per','na','на','ஒன்றுக்கு','ఒక్కో'],
  using: ['استعمال کرتے ہوئے','उपयोग करके','باستخدام','ব্যবহার করে','usando','en utilisant','usando','menggunakan','используя','mit','使用して','bằng cách dùng','kullanarak','사용하여','使用','โดยใช้','با استفاده از','gamit ang','kwa kutumia','ورتنے ہوئے','په کارولو سره','استعمال ڪندي','menggunakan','usando','met','używając','використовуючи','பயன்படுத்தி','ఉపయోగించి'],
  locally: ['مقامی طور پر','स्थानीय रूप से','محلياً','স্থানীয়ভাবে','localmente','localement','localmente','secara lokal','локально','lokal','ローカルで','cục bộ','yerel olarak','로컬에서','本地','ในเครื่อง','به‌صورت محلی','lokal','ndani','مقامی طور تے','په ځايي توګه','مقامي طور تي','secara tempatan','localmente','lokaal','lokalnie','локально','உள்ளூரில்','స్థానికంగా'],
  instantly: ['فوری طور پر','तुरंत','فوراً','তাৎক্ষণিকভাবে','al instante','instantanément','instantaneamente','seketika','мгновенно','sofort','即座に','ngay lập tức','anında','즉시','立即','ทันที','فوراً','agad','mara moja','فوراً','سمدستي','فوري طور تي','serta-merta','istantaneamente','direct','natychmiast','миттєво','உடனே','వెంటనే'],
  exact: ['درست','सटीक','دقيق','সঠিক','exacto','exact','exato','tepat','точный','exakt','正確な','chính xác','kesin','정확한','精确','แม่นยำ','دقیق','eksakto','sahihi','درست','دقیق','صحيح','tepat','esatto','exact','dokładny','точний','சரியான','ఖచ్చితమైన'],
  current: ['موجودہ','वर्तमान','حالي','বর্তমান','actual','actuel','atual','saat ini','текущий','aktuell','現在の','hiện tại','güncel','현재','当前','ปัจจุบัน','فعلی','kasalukuyan','wa sasa','موجودہ','اوسنی','موجوده','semasa','attuale','huidig','obecny','поточний','தற்போதைய','ప్రస్తుత'],
  local: ['مقامی','स्थानीय','محلي','স্থানীয়','local','local','local','lokal','локальный','lokal','ローカル','cục bộ','yerel','로컬','本地','ในเครื่อง','محلی','lokal','wa ndani','مقامی','ځايي','مقامي','tempatan','locale','lokaal','lokalny','локальний','உள்ளூர்','స్థానిక'],
  automatic: ['خودکار','स्वचालित','تلقائي','স্বয়ংক্রিয়','automático','automatique','automático','otomatis','автоматический','automatisch','自動','tự động','otomatik','자동','自动','อัตโนมัติ','خودکار','awtomatiko','kiotomatiki','خودکار','اتوماتیک','خودڪار','automatik','automatico','automatisch','automatyczny','автоматичний','தானியங்கி','స్వయంచాలక'],
  any: ['کوئی بھی','कोई भी','أي','যেকোনো','cualquier','tout','qualquer','apa pun','любой','beliebig','任意の','bất kỳ','herhangi bir','모든','任何','ใด ๆ','هر','anumang','yoyote','کوئی وی','هر','ڪو به','sebarang','qualsiasi','elke','dowolny','будь-який','எந்த','ఏదైనా'],
  chosen: ['منتخب','चुना हुआ','مختار','নির্বাচিত','elegido','choisi','escolhido','terpilih','выбранный','gewählt','選択した','đã chọn','seçilen','선택한','选定的','ที่เลือก','انتخاب‌شده','pinili','iliyochaguliwa','چنیا','ټاکل شوی','چونڊيل','dipilih','scelto','gekozen','wybrany','обраний','தேர்ந்தெடுக்கப்பட்ட','ఎంచుకున్న'],
  major: ['بڑے','प्रमुख','رئيسية','প্রধান','principales','principales','principais','utama','крупные','große','主要な','lớn','büyük','주요','主要','หลัก','اصلی','pangunahin','kuu','وڈے','لوی','وڏا','utama','principali','grote','główne','великі','முக்கிய','ప్రధాన'],
  cities: ['شہر','शहर','مدن','শহর','ciudades','villes','cidades','kota','города','Städte','都市','thành phố','şehirler','도시','城市','เมือง','شهرها','lungsod','miji','شہر','ښارونه','شهر','bandar','città','steden','miasta','міста','நகரங்கள்','నగరాలు'],
  device: ['آلہ','डिवाइस','جهاز','ডিভাইস','dispositivo','appareil','dispositivo','perangkat','устройство','Gerät','デバイス','thiết bị','cihaz','기기','设备','อุปกรณ์','دستگاه','device','kifaa','آلہ','وسیله','آلو','peranti','dispositivo','apparaat','urządzenie','пристрій','சாதனம்','పరికరం'],
  clock: ['گھڑی','घड़ी','ساعة','ঘড়ি','reloj','horloge','relógio','jam','часы','Uhr','時計','đồng hồ','saat','시계','时钟','นาฬิกา','ساعت','orasan','saa','گھڑی','ګړۍ','گهڙي','jam','orologio','klok','zegar','годинник','கடிகாரம்','గడియారం'],
  zones: ['زون','ज़ोन','مناطق','জোন','zonas','zones','zonas','zona','зоны','Zonen','ゾーン','múi','bölgeler','시간대','时区','เขต','مناطق','sona','kanda','زون','زونونه','زون','zon','zone','zones','strefy','зони','மண்டலங்கள்','జోన్లు'],
  note: ['نوٹ','नोट','ملاحظة','নোট','nota','note','nota','catatan','заметка','Notiz','メモ','ghi chú','not','메모','备注','หมายเหตุ','یادداشت','tala','kumbuka','نوٹ','یادښت','نوٽ','nota','nota','notitie','notatka','примітка','குறிப்பு','గమనిక'],
  reference: ['حوالہ','संदर्भ','مرجع','রেফারেন্স','referencia','référence','referência','referensi','справка','Referenz','参照','tham chiếu','referans','참조','参考','อ้างอิง','مرجع','sanggunian','rejea','حوالہ','حواله','حوالو','rujukan','riferimento','referentie','odniesienie','довідка','குறிப்பு','సూచన'],
  formula: ['فارمولا','सूत्र','صيغة','সূত্র','fórmula','formule','fórmula','rumus','формула','Formel','公式','công thức','formül','공식','公式','สูตร','فرمول','pormula','fomula','فارمولا','فورمول','فارمولو','formula','formula','formule','wzór','формула','சூத்திரம்','సూత్రం'],
  mode: ['موڈ','मोड','وضع','মোড','modo','mode','modo','mode','режим','Modus','モード','chế độ','mod','모드','模式','โหมด','حالت','mode','hali','موڈ','حالت','موڊ','mod','modalità','modus','tryb','режим','முறை','మోడ్'],
  factors: ['عوامل','गुणक','عوامل','গুণক','factores','facteurs','fatores','faktor','коэффициенты','Faktoren','係数','hệ số','katsayılar','계수','系数','ตัวประกอบ','ضرایب','factor','vipengele','عوامل','عوامل','عنصر','faktor','fattori','factoren','współczynniki','коефіцієнти','காரணிகள்','కారకాలు'],
  uploads: ['اپلوڈ','अपलोड','رفع','আপলোড','subidas','envois','envios','unggahan','загрузки','Uploads','アップロード','tải lên','yüklemeler','업로드','上传','อัปโหลด','بارگذاری','upload','upakiaji','اپلوڈ','پورته کول','اپلوڊ','muat naik','caricamenti','uploads','wysyłki','завантаження','பதிவேற்றங்கள்','అప్‌లోడ్‌లు'],
  uploaded: ['اپلوڈ شدہ','अपलोड किया','تم الرفع','আপলোড করা','subido','envoyé','enviado','terunggah','загружено','hochgeladen','アップロード済み','đã tải lên','yüklendi','업로드됨','已上传','อัปโหลดแล้ว','بارگذاری شد','na-upload','imepakiwa','اپلوڈ ہویا','پورته شوی','اپلوڊ ٿيل','dimuat naik','caricato','geüpload','wgrano','завантажено','பதிவேற்றப்பட்டது','అప్‌లోడ్ చేయబడింది'],
  zero: ['صفر','शून्य','صفر','শূন্য','cero','zéro','zero','nol','ноль','null','ゼロ','không','sıfır','0','零','ศูนย์','صفر','sero','sifuri','صفر','صفر','ٻڙي','sifar','zero','nul','zero','нуль','பூஜ்ஜியம்','సున్నా'],
  into: ['میں','में','إلى','তে','en','en','em','menjadi','в','in','へ','thành','-e','로','到','เป็น','به','sa','kuwa','وچ','ته','۾','kepada','in','in','w','у','ஆக','గా'],
  between: ['کے درمیان','के बीच','بين','মধ্যে','entre','entre','entre','antara','между','zwischen','の間','giữa','arasında','사이','之间','ระหว่าง','بین','sa pagitan','kati ya','دے درمیان','ترمنځ','جي وچ ۾','antara','tra','tussen','między','між','இடையே','మధ్య'],
  each: ['ہر','प्रत्येक','كل','প্রতিটি','cada','chaque','cada','setiap','каждый','jede','各','mỗi','her','각','每','แต่ละ','هر','bawat','kila','ہر','هر','هر','setiap','ogni','elke','każdy','кожен','ஒவ்வொரு','ప్రతి'],
  every: ['ہر','हर','كل','প্রতিটি','cada','chaque','cada','setiap','каждый','jede','すべての','mọi','her','모든','每','ทุก','هر','bawat','kila','ہر','هر','هر','setiap','ogni','elke','każdy','кожен','ஒவ்வொரு','ప్రతి'],
  first: ['پہلا','पहला','أول','প্রথম','primero','premier','primeiro','pertama','первый','erste','最初','đầu tiên','ilk','첫','第一','แรก','اول','una','kwanza','پہلا','لومړی','پهريون','pertama','primo','eerste','pierwszy','перший','முதல்','మొదటి'],
  swap: ['بدلیں','बदलें','تبديل','অদলবদল','intercambiar','échanger','trocar','tukar','поменять','tauschen','交換','hoán đổi','değiştir','교환','交换','สลับ','جابه‌جایی','pagpalitin','badilisha','بدلو','بدل کړئ','مٽايو','tukar','scambia','wissel','zamień','поміняти','மாற்று','మార్చండి'],
  preview: ['پیش نظارہ','पूर्वावलोकन','معاينة','পূর্বরূপ','vista previa','aperçu','pré-visualização','pratinjau','предпросмотр','Vorschau','プレビュー','xem trước','önizleme','미리보기','预览','ตัวอย่าง','پیش‌نمایش','preview','hakiki','پیش نظارہ','مخکتنه','پيش ڏيک','pratonton','anteprima','voorbeeld','podgląd','попередній перегляд','முன்னோட்டம்','ప్రివ్యూ'],
  minimum: ['کم از کم','न्यूनतम','الحد الأدنى','সর্বনিম্ন','mínimo','minimum','mínimo','minimum','минимум','Minimum','最小','tối thiểu','minimum','최소','最小','ขั้นต่ำ','حداقل','minimum','kiwango cha chini','گھٹ توں گھٹ','لږ تر لږه','گهٽ ۾ گهٽ','minimum','minimo','minimum','minimum','мінімум','குறைந்தபட்சம்','కనీసం'],
  maximum: ['زیادہ سے زیادہ','अधिकतम','الحد الأقصى','সর্বোচ্চ','máximo','maximum','máximo','maksimum','максимум','Maximum','最大','tối đa','maksimum','최대','最大','สูงสุด','حداکثر','maximum','kiwango cha juu','ودھ توں ودھ','ډېر تر ډېره','وڌ ۾ وڌ','maksimum','massimo','maximum','maksimum','максимум','அதிகபட்சம்','గరిష్ఠం'],
  quick: ['فوری','त्वरित','سريع','দ্রুত','rápido','rapide','rápido','cepat','быстрый','schnell','クイック','nhanh','hızlı','빠른','快速','ด่วน','سریع','mabilis','haraka','فوری','ګړندی','تڪڙو','pantas','rapido','snel','szybki','швидкий','விரைவு','వేగవంతమైన'],
  values: ['قدریں','मान','قيم','মান','valores','valeurs','valores','nilai','значения','Werte','値','giá trị','değerler','값','值','ค่า','مقادیر','halaga','thamani','قدریں','ارزښتونه','قدرون','nilai','valori','waarden','wartości','значення','மதிப்புகள்','విలువలు'],
  presets: ['پہلے سے طے','प्रीसेट','إعدادات مسبقة','প্রিসেট','preajustes','préréglages','predefinições','preset','пресеты','Voreinstellungen','プリセット','cài đặt sẵn','ön ayarlar','프리셋','预设','ค่าที่ตั้งไว้','پیش‌تنظیم','preset','mipangilio','پہلے توں طے','مخکې ټاکل','اڳواٽ مقرر','pratetap','preimpostazioni','voorinstellingen','ustawienia wstępne','попередні налаштування','முன்னமைவுகள்','ప్రీసెట్లు'],
  converted: ['تبدیل شدہ','परिवर्तित','محول','রূপান্তরিত','convertido','converti','convertido','terkonversi','конвертировано','umgerechnet','変換済み','đã chuyển đổi','dönüştürüldü','변환됨','已转换','แปลงแล้ว','تبدیل‌شده','na-convert','imebadilishwa','تبدیل ہویا','بدل شوی','تبديل ٿيل','ditukar','convertito','omgezet','przeliczono','конвертовано','மாற்றப்பட்டது','మార్చబడింది'],
  editorial: ['ادارتی','संपादकीय','تحريري','সম্পাদকীয়','editorial','éditorial','editorial','editorial','редакционный','redaktionell','編集','biên tập','editoryal','편집','编辑','บรรณาธิการ','تحریریه','editorial','uhariri','ادارتی','اداري','ادارتي','editorial','editoriale','redactioneel','redakcyjny','редакційний','தலையங்கம்','సంపాదకీయ'],
  review: ['جائزہ','समीक्षा','مراجعة','পর্যালোচনা','revisión','revue','revisão','ulasan','обзор','Überprüfung','レビュー','đánh giá','inceleme','검토','审查','รีวิว','بررسی','repaso','ukaguzi','جائزہ','بیاکتنه','جائزو','semakan','revisione','beoordeling','przegląd','огляд','மதிப்பாய்வு','సమీక్ష'],
});

// DEC-147: hand-reviewed exact strings, batch 1 (hi, ar, bn, es).
// Checked line by line against the English; these win over the word
// dictionary so core sentences and top tool titles read naturally.
// A language joins the indexing tier only when its tool summaries are
// reviewed too — until then it stays noindex (quality gate, DEC-140).
const REVIEWED: Record<string, Record<string, string>> = {
  hi: {
    'How to use: choose your file, pick the options, and download the result. The file is processed in your browser and is not uploaded. Free, no login. Keep your original file; editing can change signatures, bookmarks or metadata.': 'उपयोग: अपनी फ़ाइल चुनें, विकल्प चुनें और परिणाम डाउनलोड करें। फ़ाइल आपके ब्राउज़र में प्रोसेस होती है और अपलोड नहीं होती। मुफ़्त, बिना लॉगिन। मूल फ़ाइल संभालकर रखें; संपादन से हस्ताक्षर, बुकमार्क या मेटाडेटा बदल सकता है।',
    'How to use: enter your text or values, check the result, then copy or download it. Everything runs in your browser and your input is not uploaded. Free, no login. Calculator results are estimates — confirm important figures with the official source.': 'उपयोग: अपना टेक्स्ट या मान लिखें, परिणाम देखें, फिर कॉपी या डाउनलोड करें। सब कुछ आपके ब्राउज़र में चलता है और आपका इनपुट अपलोड नहीं होता। मुफ़्त, बिना लॉगिन। कैलकुलेटर के परिणाम अनुमान हैं — ज़रूरी आँकड़े आधिकारिक स्रोत से जाँचें।',
    'Browser utilities built by Zainab Fatima.': 'Zainab Fatima द्वारा बनाए गए ब्राउज़र टूल।',
    'Frequently asked questions': 'अक्सर पूछे जाने वाले सवाल',
    'Popular free tools': 'लोकप्रिय मुफ़्त टूल',
    'More free tools': 'और मुफ़्त टूल',
    'Search tools': 'टूल खोजें',
    'Is {0} free to use?': 'क्या {0} मुफ़्त है?',
    'Yes. {0} on ToolKoraHub is completely free, with no login and no paid plan.': 'हाँ। ToolKoraHub पर {0} पूरी तरह मुफ़्त है, बिना लॉगिन और बिना किसी पेड प्लान के।',
    'Are my files uploaded when I use {0}?': 'क्या {0} इस्तेमाल करने पर मेरी फ़ाइलें अपलोड होती हैं?',
    'No. {0} runs in your browser, so your files stay on your device and are not uploaded.': 'नहीं। {0} आपके ब्राउज़र में चलता है, इसलिए फ़ाइलें आपके डिवाइस पर ही रहती हैं और अपलोड नहीं होतीं।',
    'Do I need to install anything or create an account for {0}?': 'क्या {0} के लिए कुछ इंस्टॉल करना या अकाउंट बनाना पड़ता है?',
    'No. Open {0} in your browser and use it straight away — no installation, no login. It works in 30 languages, including Urdu.': 'नहीं। {0} ब्राउज़र में खोलें और तुरंत इस्तेमाल करें — न इंस्टॉल, न लॉगिन। यह उर्दू समेत 30 भाषाओं में काम करता है।',
    'PDF Merger': 'PDF मर्जर', 'PDF Splitter': 'PDF स्प्लिटर', 'Image Compressor': 'इमेज कंप्रेसर',
    'Word Counter': 'शब्द काउंटर', 'Passport Photo Maker': 'पासपोर्ट फ़ोटो मेकर',
    'Background Remover': 'बैकग्राउंड रिमूवर', 'QR Code Generator': 'QR कोड जनरेटर',
    'Age Calculator': 'आयु कैलकुलेटर', 'Password Generator': 'पासवर्ड जनरेटर',
    'Compress Image to 50KB': 'इमेज को 50KB तक कंप्रेस करें',
    'Compress Image to 20KB': 'इमेज को 20KB तक कंप्रेस करें',
    'Compress Image to 100KB': 'इमेज को 100KB तक कंप्रेस करें',
    'Compress Image to 200KB': 'इमेज को 200KB तक कंप्रेस करें',
    'that run in your browser': 'जो आपके ब्राउज़र में चलते हैं',
    'files are not uploaded': 'फ़ाइलें अपलोड नहीं होतीं',
    'No login': 'बिना लॉगिन',
  },
  ar: {
    'How to use: choose your file, pick the options, and download the result. The file is processed in your browser and is not uploaded. Free, no login. Keep your original file; editing can change signatures, bookmarks or metadata.': 'طريقة الاستخدام: اختر ملفك، حدد الخيارات، ثم نزّل النتيجة. تتم معالجة الملف في متصفحك ولا يتم رفعه. مجاني، بدون تسجيل دخول. احتفظ بملفك الأصلي؛ فقد يغيّر التحرير التوقيعات أو الإشارات المرجعية أو البيانات الوصفية.',
    'How to use: enter your text or values, check the result, then copy or download it. Everything runs in your browser and your input is not uploaded. Free, no login. Calculator results are estimates — confirm important figures with the official source.': 'طريقة الاستخدام: أدخل النص أو القيم، تحقق من النتيجة، ثم انسخها أو نزّلها. كل شيء يعمل في متصفحك ولا يتم رفع ما تدخله. مجاني، بدون تسجيل دخول. نتائج الحاسبات تقديرية — تأكد من الأرقام المهمة من المصدر الرسمي.',
    'Browser utilities built by Zainab Fatima.': 'أدوات متصفح من صنع Zainab Fatima.',
    'Frequently asked questions': 'الأسئلة الشائعة',
    'Popular free tools': 'أدوات مجانية شائعة',
    'More free tools': 'المزيد من الأدوات المجانية',
    'Search tools': 'ابحث عن أداة',
    'Is {0} free to use?': 'هل {0} مجاني؟',
    'Yes. {0} on ToolKoraHub is completely free, with no login and no paid plan.': 'نعم. {0} على ToolKoraHub مجاني تمامًا، بدون تسجيل دخول وبدون أي خطة مدفوعة.',
    'Are my files uploaded when I use {0}?': 'هل يتم رفع ملفاتي عند استخدام {0}؟',
    'No. {0} runs in your browser, so your files stay on your device and are not uploaded.': 'لا. يعمل {0} في متصفحك، لذا تبقى ملفاتك على جهازك ولا يتم رفعها.',
    'Do I need to install anything or create an account for {0}?': 'هل أحتاج إلى تثبيت شيء أو إنشاء حساب لاستخدام {0}؟',
    'No. Open {0} in your browser and use it straight away — no installation, no login. It works in 30 languages, including Urdu.': 'لا. افتح {0} في متصفحك واستخدمه فورًا — بدون تثبيت وبدون تسجيل دخول. يعمل بـ30 لغة، منها الأردية.',
    'PDF Merger': 'دمج PDF', 'PDF Splitter': 'تقسيم PDF', 'Image Compressor': 'ضغط الصور',
    'Word Counter': 'عدّاد الكلمات', 'Passport Photo Maker': 'صانع صور جواز السفر',
    'Background Remover': 'إزالة الخلفية', 'QR Code Generator': 'مولّد رمز QR',
    'Age Calculator': 'حاسبة العمر', 'Password Generator': 'مولّد كلمات المرور',
    'Compress Image to 50KB': 'ضغط الصورة إلى 50KB',
    'Compress Image to 20KB': 'ضغط الصورة إلى 20KB',
    'Compress Image to 100KB': 'ضغط الصورة إلى 100KB',
    'Compress Image to 200KB': 'ضغط الصورة إلى 200KB',
    'that run in your browser': 'تعمل في متصفحك',
    'files are not uploaded': 'لا يتم رفع الملفات',
    'No login': 'بدون تسجيل دخول',
  },
  bn: {
    'How to use: choose your file, pick the options, and download the result. The file is processed in your browser and is not uploaded. Free, no login. Keep your original file; editing can change signatures, bookmarks or metadata.': 'ব্যবহার: আপনার ফাইল বেছে নিন, অপশন ঠিক করুন, তারপর ফলাফল ডাউনলোড করুন। ফাইলটি আপনার ব্রাউজারেই প্রসেস হয়, আপলোড হয় না। ফ্রি, লগইন ছাড়া। মূল ফাইলটি রেখে দিন; সম্পাদনায় স্বাক্ষর, বুকমার্ক বা মেটাডেটা বদলাতে পারে।',
    'How to use: enter your text or values, check the result, then copy or download it. Everything runs in your browser and your input is not uploaded. Free, no login. Calculator results are estimates — confirm important figures with the official source.': 'ব্যবহার: আপনার টেক্সট বা মান লিখুন, ফলাফল দেখুন, তারপর কপি বা ডাউনলোড করুন। সবকিছু আপনার ব্রাউজারেই চলে এবং আপনার ইনপুট আপলোড হয় না। ফ্রি, লগইন ছাড়া। ক্যালকুলেটরের ফলাফল অনুমান — জরুরি সংখ্যা অফিসিয়াল উৎস থেকে যাচাই করুন।',
    'Browser utilities built by Zainab Fatima.': 'Zainab Fatima-এর তৈরি ব্রাউজার টুল।',
    'Frequently asked questions': 'সাধারণ জিজ্ঞাসা',
    'Popular free tools': 'জনপ্রিয় ফ্রি টুল',
    'More free tools': 'আরও ফ্রি টুল',
    'Search tools': 'টুল খুঁজুন',
    'Is {0} free to use?': '{0} কি ফ্রি?',
    'Yes. {0} on ToolKoraHub is completely free, with no login and no paid plan.': 'হ্যাঁ। ToolKoraHub-এ {0} সম্পূর্ণ ফ্রি, লগইন বা পেইড প্ল্যান ছাড়া।',
    'Are my files uploaded when I use {0}?': '{0} ব্যবহারে কি আমার ফাইল আপলোড হয়?',
    'No. {0} runs in your browser, so your files stay on your device and are not uploaded.': 'না। {0} আপনার ব্রাউজারেই চলে, তাই ফাইল আপনার ডিভাইসেই থাকে, আপলোড হয় না।',
    'Do I need to install anything or create an account for {0}?': '{0}-এর জন্য কি কিছু ইনস্টল বা অ্যাকাউন্ট খুলতে হয়?',
    'No. Open {0} in your browser and use it straight away — no installation, no login. It works in 30 languages, including Urdu.': 'না। {0} ব্রাউজারে খুলেই ব্যবহার করুন — ইনস্টল বা লগইন লাগবে না। এটি উর্দুসহ 30টি ভাষায় কাজ করে।',
    'PDF Merger': 'PDF মার্জার', 'PDF Splitter': 'PDF স্প্লিটার', 'Image Compressor': 'ইমেজ কম্প্রেসর',
    'Word Counter': 'শব্দ গণনাকারী', 'Passport Photo Maker': 'পাসপোর্ট ছবি মেকার',
    'Background Remover': 'ব্যাকগ্রাউন্ড রিমুভার', 'QR Code Generator': 'QR কোড জেনারেটর',
    'Age Calculator': 'বয়স ক্যালকুলেটর', 'Password Generator': 'পাসওয়ার্ড জেনারেটর',
    'Compress Image to 50KB': 'ছবি 50KB পর্যন্ত কম্প্রেস করুন',
    'Compress Image to 20KB': 'ছবি 20KB পর্যন্ত কম্প্রেস করুন',
    'Compress Image to 100KB': 'ছবি 100KB পর্যন্ত কম্প্রেস করুন',
    'Compress Image to 200KB': 'ছবি 200KB পর্যন্ত কম্প্রেস করুন',
    'that run in your browser': 'যা আপনার ব্রাউজারেই চলে',
    'files are not uploaded': 'ফাইল আপলোড হয় না',
    'No login': 'লগইন ছাড়া',
  },
  es: {
    'How to use: choose your file, pick the options, and download the result. The file is processed in your browser and is not uploaded. Free, no login. Keep your original file; editing can change signatures, bookmarks or metadata.': 'Cómo usarlo: elige tu archivo, ajusta las opciones y descarga el resultado. El archivo se procesa en tu navegador y no se sube. Gratis, sin registro. Guarda tu archivo original; la edición puede cambiar firmas, marcadores o metadatos.',
    'How to use: enter your text or values, check the result, then copy or download it. Everything runs in your browser and your input is not uploaded. Free, no login. Calculator results are estimates — confirm important figures with the official source.': 'Cómo usarlo: escribe tu texto o valores, revisa el resultado y cópialo o descárgalo. Todo funciona en tu navegador y lo que escribes no se sube. Gratis, sin registro. Los resultados de las calculadoras son estimaciones: confirma las cifras importantes en la fuente oficial.',
    'Browser utilities built by Zainab Fatima.': 'Herramientas de navegador creadas por Zainab Fatima.',
    'Frequently asked questions': 'Preguntas frecuentes',
    'Popular free tools': 'Herramientas gratuitas populares',
    'More free tools': 'Más herramientas gratuitas',
    'Search tools': 'Buscar herramientas',
    'Is {0} free to use?': '¿{0} es gratis?',
    'Yes. {0} on ToolKoraHub is completely free, with no login and no paid plan.': 'Sí. {0} en ToolKoraHub es completamente gratis, sin registro y sin plan de pago.',
    'Are my files uploaded when I use {0}?': '¿Se suben mis archivos al usar {0}?',
    'No. {0} runs in your browser, so your files stay on your device and are not uploaded.': 'No. {0} funciona en tu navegador, así que tus archivos se quedan en tu dispositivo y no se suben.',
    'Do I need to install anything or create an account for {0}?': '¿Necesito instalar algo o crear una cuenta para {0}?',
    'No. Open {0} in your browser and use it straight away — no installation, no login. It works in 30 languages, including Urdu.': 'No. Abre {0} en tu navegador y úsalo al momento: sin instalación y sin registro. Funciona en 30 idiomas, incluido el urdu.',
    'PDF Merger': 'Unir PDF', 'PDF Splitter': 'Dividir PDF', 'Image Compressor': 'Comprimir imágenes',
    'Word Counter': 'Contador de palabras', 'Passport Photo Maker': 'Foto de pasaporte',
    'Background Remover': 'Quitar fondo', 'QR Code Generator': 'Generador de códigos QR',
    'Age Calculator': 'Calculadora de edad', 'Password Generator': 'Generador de contraseñas',
    'Compress Image to 50KB': 'Comprimir imagen a 50KB',
    'Compress Image to 20KB': 'Comprimir imagen a 20KB',
    'Compress Image to 100KB': 'Comprimir imagen a 100KB',
    'Compress Image to 200KB': 'Comprimir imagen a 200KB',
    'that run in your browser': 'que funcionan en tu navegador',
    'files are not uploaded': 'los archivos no se suben',
    'No login': 'Sin registro',
  },
};

const cache = new Map<string, string>();

// DEC-148: reviewed priority titles/summaries (hi/ar/bn/es) live in a
// lazy chunk so the main bundle stays small; registering merges them
// into REVIEWED and clears cached machine translations for that lang.
export function registerReviewed(lang: string, entries: Record<string, string>): void {
  REVIEWED[lang] = { ...(REVIEWED[lang] ?? {}), ...entries };
  for (const key of [...cache.keys()]) {
    if (key.startsWith(`${lang}\u0000`)) cache.delete(key);
  }
}
const phraseEntries = Object.entries(PHRASES).sort((a, b) => b[0].length - a[0].length);

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function translateWord(word: string, idx: number): string {
  // Keep acronyms and format names untouched (PDF, JSON, QR, BMI, UUID).
  if (/^[A-Z][A-Z0-9]{1,5}$/.test(word)) return word;
  const lower = word.toLowerCase();
  const direct = WORDS[lower]?.[idx];
  if (direct) {
    return /^[A-Z]/.test(word)
      ? direct.charAt(0).toUpperCase() + direct.slice(1)
      : direct;
  }
  // Simple plural fallback: calculators -> calculator, pages -> page.
  for (const suffix of ['es', 's']) {
    if (lower.endsWith(suffix) && lower.length > suffix.length + 2) {
      const singular = WORDS[lower.slice(0, -suffix.length)]?.[idx];
      if (singular) return singular;
    }
  }
  return word;
}

function translateWords(text: string, idx: number): string {
  return text.replace(/[A-Za-z][A-Za-z'-]*/g, (word) => translateWord(word, idx));
}

/**
 * Machine-translate English catalog/UI text into one of the 29 non-English
 * live languages. English input returns unchanged. Cached per language.
 */
export function machineTranslate(text: string, lang: string): string {
  if (!text || lang === 'en') return text;
  const idx = langIndex(lang as MachineLang);
  if (idx < 0) return text;
  const key = `${lang}\u0000${text}`;
  const cached = cache.get(key);
  if (cached !== undefined) return cached;

  const reviewed = REVIEWED[lang]?.[text];
  if (reviewed) { cache.set(key, reviewed); return reviewed; }

  let out = text;

  // Converter titles get a natural per-language pattern first, so the
  // word pass below never mangles the "to" position.
  const converter = out.match(/^(.+?)\s+to\s+(.+?)\s+Converter$/i);
  if (converter) {
    const a = translateWords(converter[1], idx);
    const b = translateWords(converter[2], idx);
    out = CONVERTER_TEMPLATE[idx].replace('{a}', a).replace('{b}', b);
    cache.set(key, out);
    return out;
  }

  const reviewedPhrases = REVIEWED[lang];
  if (reviewedPhrases) {
    for (const [phrase, replacement] of Object.entries(reviewedPhrases).sort((a, b) => b[0].length - a[0].length)) {
      if (phrase.includes('{0}')) continue;
      out = out.replace(new RegExp(escapeRegExp(phrase), 'gi'), replacement);
    }
  }
  for (const [phrase, translations] of phraseEntries) {
    const replacement = translations[idx];
    if (!replacement) continue;
    out = out.replace(new RegExp(escapeRegExp(phrase), 'gi'), replacement);
  }
  out = translateWords(out, idx);

  cache.set(key, out);
  return out;
}
