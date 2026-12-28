// Turkish body sections for the trust + guide pages (trustPages.ts).
// Hand-translated, same facts and structure as the English source:
// owner Zainab Fatima, analytics/fonts/currency/local-storage
// disclosures unchanged. Lazy-loaded by TrustPage; the prerender
// imports it statically and asserts completeness at build time.
import {
  TRUST_CONTACT_EMAIL,
  TRUST_INSTAGRAM,
  type TrustPageSlug,
  type TrustSection,
} from './trustPages';

export const TRUST_SECTIONS_TR: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'Kısa hali',
      body: [
        'ToolKoraHub, Zainab Fatima tarafından yapılır ve işletilir. Bu sitedeki araçlar kendi tarayıcında çalışır: bir PDF birleştirdiğinde, bir fotoğrafı sıkıştırdığında ya da kelime saydığında bu iş cihazında olur ve girdiğin dosya ya da metin sunucumuza yüklenmez.',
        'Bu, tarayıcının hiç ağ isteği yapmadığı anlamına gelmez. Bu site dahil her web sitesini yüklemek sunucularla iletişim kurar. Aşağıdaki bölümler ilgili her üçüncü tarafı adlandırır; böylece bir slogana güvenmek yerine kendin karar verebilirsin.',
      ],
    },
    {
      heading: 'Toplamadıklarımız',
      body: [
        'Kullanıcı hesabı yok; bu yüzden ziyaretçilerin adlarını, parolalarını ya da profillerini tutmuyoruz. Araçlarla işlediğin dosyaları ya da metni almıyoruz ve kişisel verileri kimseye satmıyoruz.',
      ],
    },
    {
      heading: 'Analiz (Google)',
      body: [
        'Toplam kullanımı görmek için Google Tag Manager üzerinden Google Analytics kullanıyoruz — örneğin kaç kişinin ziyaret ettiğini ve hangi araçların popüler olduğunu — böylece neyi iyileştireceğimizi biliriz. Google, kendi gizlilik politikasına göre çerez koyabilir ve IP adresini ve cihaz bilgilerini işleyebilir. Analiz, dosyalarının içeriğini ya da bir araca yazdığın metni asla almaz.',
        'Bunu tarayıcı ayarlarınla, bir içerik engelleyiciyle ya da Google’ın kendi vazgeçme araçlarıyla engelleyebilirsin; her araç onsuz da çalışmaya devam eder.',
      ],
    },
    {
      heading: 'Yazı tipleri (Google Fonts)',
      body: [
        'Sayfa yazı tipleri Google Fonts’tan yüklenir; bu, tarayıcının Google’ın yazı tipi sunucularıyla iletişim kurduğu ve Google’ın o istekte IP adresini gördüğü anlamına gelir. Yazı tipi istekleriyle araç girdisi gönderilmez.',
      ],
    },
    {
      heading: 'Döviz kurları',
      body: [
        'Para birimi dönüştürme araçları, halka açık döviz kurlarını open.er-api.com adresinden alır. Cihazından yalnızca kur isteği ayrılır; dönüştürdüğün tutarlar tarayıcında kalır.',
      ],
    },
    {
      heading: 'Cihazındaki depolama',
      body: [
        'Site, tarayıcının yerel depolamasında küçük tercihleri saklar: dilin, açık/koyu teman, kaydedilen ve yakın zamanda kullanılan araçlar ve sayfaların daha hızlı yüklenmesi ve ilk ziyaretten sonra çevrimdışı çalışabilmesi için önbelleğe alınmış bir araç listesi. Bu, cihazında kalır, bize gönderilmez ve tarayıcının site verileri ayarlarından istediğin zaman temizleyebilirsin.',
      ],
    },
    {
      heading: 'Barındırma',
      body: [
        'Site Cloudflare Pages üzerinde barındırılır. Her barındırıcı gibi Cloudflare, sayfaları sunmak ve kötüye kullanıma karşı korumak için temel istek verilerini (IP adresi, tarayıcı türü, istenen sayfa) kendi gizlilik politikasına göre işler.',
      ],
    },
    {
      heading: 'Çocuklar',
      body: [
        'ToolKoraHub genel kitleye yönelik bir yardımcı araç sitesidir ve çocuklara yönelik değildir. Çocuklardan bilerek kişisel bilgi toplamıyoruz; hesap ve yükleme olmadığından çocuğun bize göndereceği bir şey yoktur.',
      ],
    },
    {
      heading: 'Hakların ve iletişim',
      body: [
        `Bu siteden sorumlu kişi Zainab Fatima’dır. Herhangi bir gizlilik sorusu için ya da hakkında hangi verilerin var olduğunu sormak için (pratikte: yalnızca toplu analiz) ${TRUST_CONTACT_EMAIL} adresine e-posta gönder ya da Instagram’da @buildwithzainab_ hesabına mesaj yaz. Bu politika değişirse yeni sürüm bu sayfada yayımlanır.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Bunu kim yapıyor',
      body: [
        'ToolKoraHub, web sitesi ve yapay zekâ ajanı geliştiricisi Zainab Fatima tarafından yapılır ve sürdürülür. Çalışmasını görebilir ve Instagram’da @buildwithzainab_ adresinden ona yazabilirsin.',
      ],
    },
    {
      heading: 'Neden var',
      body: [
        'Günlük dosya işleri — çevrimiçi bir form için fotoğrafı küçültmek, PDF birleştirmek, fatura oluşturmak, zekât hesaplamak — genellikle kişisel belgeleri bir yabancının sunucusuna yüklemek, hesap oluşturmak ya da ödeme duvarına çarpmak demektir. ToolKoraHub bu işleri bunun yerine tarayıcında yapar: ücretsiz, giriş yok ve dosyaların cihazında kalır.',
        'Urduca önceliklidir; sağdan sola yazıya tam destekle, İngilizce ve diğer dillerin yanında. NADRA, FPSC ve PPSC form fotoğrafı boyutları, zekât ve elektrik faturası hesaplayıcıları ve CNIC biçimlendirmesi gibi Pakistan’a özgü araçları da içerir.',
      ],
    },
    {
      heading: 'Dürüst sınırlar',
      body: [
        'Bu, genç ve bağımsız yapılmış bir sitedir. Bazı araçlar büyük ticari alternatiflerden daha basittir, bazı dil sürümleri makine çevirisidir ve hâlâ iyileşmektedir ve hesaplayıcı sonuçları tahmindir — önemli rakamları her zaman resmî kaynaktan doğrula. Bir araç bir şeyi tarayıcıda düzgün yapamadığında, sahte yapmaktansa dışarıda bırakmayı tercih ederiz.',
      ],
    },
    {
      heading: 'Erişilebilirlik',
      body: [
        'Klavye ile kullanılabilir kontroller, açık ve koyu temalarda okunabilir kontrast ve Urduca ve diğer sağdan sola diller için doğru dil/yön işaretlemesi hedefliyoruz. Yardımcı teknolojiyle kullanılması zor bir şey varsa iletişim sayfasından bize söyle; bunu bir hata olarak ele alırız.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Ücretsiz kullanım',
      body: [
        'ToolKoraHub araçları kişisel ve ticari iş için hesapsız, ücretsiz kullanılabilir. Araçlarla oluşturduğun dosyalar ve belgeler senindir.',
      ],
    },
    {
      heading: 'Olduğu gibi sunulur',
      body: [
        'Araçlar herhangi bir garanti olmadan “olduğu gibi” sunulur. Onları doğru ve kullanılabilir tutmak için çalışırız ama her sonucun hatasız olduğunu ya da siteye her zaman ulaşılabileceğini garanti edemeyiz. Düzenlemeden önce önemli özgün dosyalarının kendi kopyalarını sakla.',
      ],
    },
    {
      heading: 'Hesaplayıcılar ve tahminler',
      body: [
        'Hesaplayıcı sonuçları — vergi, zekât, elektrik faturası, kredi, sağlık ve kabul ortalamaları dahil — girdiğin değerlere ve her araca yerleşik kurallara dayalı tahminlerdir. Oranlar ve resmî kurallar değişir. Para, sağlık, hukuk ya da kabul kararlarında, ona göre hareket etmeden önce rakamı resmî makam ya da nitelikli bir uzmanla doğrula.',
      ],
    },
    {
      heading: 'Sorumluluğun',
      body: [
        'Yalnızca kullanma hakkın olan dosyaları ve içeriği işle. Araçları yasayı çiğnemek, başkasının haklarını ihlal etmek ya da siteyi veya yönetim alanını bozmayı veya yetkisiz erişmeyi denemek için kullanma.',
      ],
    },
    {
      heading: 'İmzalar ve belgeler',
      body: [
        'Bir PDF’yi düzenlemek (birleştirme, bölme, açıklama ekleme) mevcut dijital imzaları geçersiz kılabilir ve yer imlerini, form alanlarını ya da ekleri düşürebilir. Resmî bir yere göndermeden önce sonucu kontrol et.',
      ],
    },
    {
      heading: 'Değişiklikler',
      body: [
        'Site iyileştikçe araçlar ve bu koşullar değişebilir. Bu sayfadaki güncel sürüm geçerli olandır.',
      ],
    },
  ],
  contact: [
    {
      heading: 'İletişime geç',
      body: [
        `ToolKoraHub, Zainab Fatima tarafından işletilir. E-posta: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Hata bildirimleri, aracın adı, cihazın/tarayıcın ve beklediğin ile olan karşılaştırmasıyla en yararlıdır. Lütfen asla parola, OTP, CNIC numarası ya da özel belge e-postayla gönderme — bir aracı düzeltmek için onlara asla ihtiyacımız olmaz.',
      ],
    },
    {
      heading: 'Araç istekleri',
      body: [
        'İhtiyacın olan bir araç eksikse, hangi işi yapması gerektiğini söyle. Birçok kişiye yardım eden istekler, özellikle Urduca ve Pakistan formu ile ilgili işler, kuyruğun önüne geçer.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Kullanıcı yüklemesi barındırılmaz',
      body: [
        'ToolKoraHub araçları dosyaları ziyaretçinin tarayıcısında işler. Kullanıcıların yüklediği dosyaları barındırmıyor, saklamıyor ya da yayımlamıyoruz; bu yüzden sunucularımızda kaldırılacak kullanıcı içeriği yoktur.',
      ],
    },
    {
      heading: 'Bir kaygıyı bildirme',
      body: [
        `Bu sitenin kendisindeki malzemenin (metin, görseller ya da kod) telif hakkını ihlal ettiğine inanıyorsan ${TRUST_CONTACT_EMAIL} adresine şunları gönder: adın ve iletişimin, eserin tanımı, tam sayfa URL’si ve kullanımın yetkili olmadığına iyi niyetle inandığın ifadesi. İnceleyip yanıt veririz ve iddianın geçerli olduğu yerde malzemeyi kaldırır ya da düzeltiriz.`,
        'ToolKoraHub adı, logosu ve site içeriği, aksi belirtilmedikçe Zainab Fatima’ya aittir. Sitenin kullandığı açık kaynak kütüphaneler kendi lisansları altında kalır.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: '1 dakikalık kontrol',
      body: [
        'PDF Birleştirici ya da Görsel Sıkıştırıcı gibi herhangi bir dosya aracını aç. F12’ye bas (ya da sağ tıkla, İncele) ve Ağ sekmesini aç. Temizle, sonra bir dosya seç ve aracı çalıştır.',
        'Siteyi yükleyen sayfayı, yazı tiplerini ve analiz isteklerini görürsün ama dosyanı taşıyan bir istek görmezsin. Sonuç sayfada oluşturulur ve kendi tarayıcından indirilir.',
        'Daha güçlü kontrol: aracı bir kez yükle, uçak modunu aç ve tekrar çalıştır. Canlı veriye ihtiyacı olmayan araçlar çalışmaya devam eder çünkü iş yereldir. Para birimi araçları istisnadır: halka açık döviz kurlarını alırlar, tutarlarını asla almazlar.',
      ],
    },
    {
      heading: 'Cihazından yine de ayrılanlar',
      body: [
        'Dürüst liste: Google Analytics (toplu ziyaretler), Google Fonts, döviz kuru istekleri ve normal barındırma istek verileri. Hepsi Gizlilik Politikasında adlandırılır. Dosyalarının içeriği ve araç metnin bunların hiçbirinin parçası değildir.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Yaygın gereksinimler',
      body: [
        'Pakistan’daki çevrimiçi formlar genellikle küçük bir JPG fotoğraf ister. İnsanların karşılaştığı tipik sınırlar: PPSC başvuruları yaklaşık 25KB altında, FPSC yaklaşık 30KB altında, pasaport/DGIP fotoğrafları yaklaşık 35x45mm ve yaklaşık 20KB altında, NADRA tarzı kimlik fotoğrafları yaklaşık 350x467 piksel ve imzalar yaklaşık 10-20KB.',
        'Bu sınırlar değişir ve her portal son otoritedir. Doldurduğun formda yazan boyutu her zaman oku, sonra fotoğrafı o tam KB’de yap.',
      ],
    },
    {
      heading: 'Bir dakikada yap',
      body: [
        'Form Fotoğrafı Merkezini aç, sınırın için tam KB aracını seç (20KB, 50KB, 100KB), fotoğrafını seç ve sonucu indir. Fotoğraf tarayıcında işlenir ve yüklenmez; bu, CNIC ve pasaport fotoğrafları için önemlidir.',
        'İpuçları: düz bir arka plan kullan, kameraya düz bak, gölge ve filtrelerden kaçın ve göndermeden önce indirilen dosya boyutunu kontrol et. Portal reddederse bir sonraki düşük KB boyutunu dene.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Buradan başla',
      body: [
        'Kompozisyonlar ve ödevler için Kelime Sayacı, yazarken Urduca kelimeleri ve karakterleri sayar. Roman Urduca’dan Urduca’ya Dönüştürücü, Roman Urduca metni Urduca yazıya çevirir. Urduca Yazma Paneli, cihazında yoksa ekran üstü Urduca klavye verir.',
        'Formlar ve çekler için Yazıyla Rupi (Urduca), bir tutarı Urduca kelimelerle yazar. Hicri Takvim Dönüştürücü, Hicri ve Miladi tarihler arasında geçiş yapar. Zekât, elektrik faturası ve PTA cep telefonu vergisi hesaplayıcıları yaygın Pakistan hesaplarını kapsar.',
        'Her şey ücretsizdir, giriş gerektirmez ve metnin tarayıcında kalır. Tam sağdan sola arayüz için site dilini Urduca’ya çevir.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Kademeler: fiyat basamaklarla yükselir',
      body: [
        'Pakistan’da konut elektriği kademelerle ücretlendirilir: ilk birim bloğunun (örneğin 100’e kadar) birim başına bir fiyatı vardır, sonraki bloğun (101-200) daha yüksek, sonra 201-300, 301-400 ve üzeri daha da yüksek. Sonraki birimler daha pahalı olduğu için birimlerini ikiye katlamak enerji ücretini ikiden fazla katlar.',
        'Enerji ücretinin üstüne sabit ücretler, yakıt fiyatı ayarı, üç aylık tarife ayarı, elektrik vergisi, GST ve diğer kesintiler gelir. Bunlar aya ve şirkete göre (LESCO, K-Electric, IESCO, MEPCO ve diğerleri) değişir; bu yüzden aynı birime sahip iki ev farklı faturalar alabilir.',
      ],
    },
    {
      heading: 'Korumalı ya da korumasız: 200 birim çizgisi',
      body: [
        'Ardışık birkaç ay 200 birimde ya da altında kalan tüketiciler korumalı sayılır ve daha düşük oranlarla ücretlendirilir. 200’ü aşarsan bu durumu kaybedebilirsin; böylece sonraki fatura korumasız oranlarla ücretlendirilir — 201 birim 199’dan çok daha pahalı olduğunda insanların fark ettiği sıçrama budur.',
        'Pratik tasarruf yapıdan doğar: aylık kullanımı yakın olduğun kademe sınırının altında tut, ağır yükleri (ütü, su pompası, klima) mümkün olduğunda aynı fatura döneminden çıkar ve tahmini bir okumanın seni sınırın üstüne itmemesi için sayacını okuma tarihine yakın oku.',
      ],
    },
    {
      heading: 'Fatura gelmeden tahmin et',
      body: [
        'ToolKoraHub’daki Pakistan Elektrik Faturası Hesaplayıcısını kullan: kademeye dayalı tahmini görmek ve hangi kademeye düştüğünü anlamak için birimlerini gir. Bu, planlama için bir tahmindir — hesaplayıcı S.R.O. 279(I)/2026 konut tarifesini kullanır (12 Şub 2026, son doğrulama 2026-12-27), tarifeler NEPRA ve hükümet tarafından gözden geçirilir ve ödenecek tutar her zaman resmî faturanda basılı olandır.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Üç soru',
      body: [
        'Zekât hesabı üç soruyu yanıtlar: (1) Zekâta tabi varlığım nedir? (2) Nisaba ulaşıyor mu? (3) Nisapta ya da üstünde kalırken bir kameri yıl geçti mi? Hepsine evetse zekât, net tutarın %2,5’idir.',
        'Zekâta tabi varlık normalde nakit, banka bakiyeleri, altın, gümüş, satılık ticari mallar/stok ve geri almayı beklediğin sana borçlu olunan parayı içerir. Evin, araban ve kişisel eşyaların dahil değildir. Vadesi gelen borçlar çıkarılır.',
      ],
    },
    {
      heading: 'Nisab: altın ya da gümüş ölçüsü',
      body: [
        'Nisab eşiği genellikle 87,48 gram altın ya da 612,36 gram gümüşün değeri olarak ölçülür. Gümüş daha ucuz olduğu için gümüş nisabı çok daha düşüktür ve birçok âlim, daha fazla varlığın arınması ve daha fazlasının ihtiyacı olanlara ulaşması için onu kullanmayı tavsiye eder; başkaları altın ölçüsünü kullanır. Bu seçim, daha küçük tutarlar için zekâtın hiç gerekip gerekmediğini değiştirir; bu yüzden güvendiğin rehberliği izle.',
        'Altın ve gümüşü zekât tarihinde bugünün piyasa fiyatıyla değerlendir. Mücevher için, özellikle düzenli kişisel kullanımda olan parçalarda, uygulama mezhepler arasında farklılık gösterir.',
      ],
    },
    {
      heading: 'Çözülmüş örnek ve araç',
      body: [
        'Örnek: nakit ve banka Rs 400.000, Rs 600.000 değerinde altın, ticari mallar Rs 200.000, vadesi gelen borçlar Rs 100.000. Net = Rs 1.100.000. Bu, nisabının üstündeyse zekât = 1.100.000’in %2,5’i = Rs 27.500.',
        'ToolKoraHub’daki Pakistan Zekât Hesaplayıcısı bu hesabı tarayıcında senin için yapar. Bu bir hesaplayıcıdır, fetva değildir: emekli maaşları, işletme stoğu değerlemesi ya da ortak aile varlığı için nitelikli bir âlime doğrula.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Önce sıra, sonra boyut',
      body: [
        'Portallar genellikle birkaç belge içeren tek bir PDF ister. Onları ilanın listelediği sıraya koy (genellikle CNIC, fotoğraf sayfası, eğitim sertifikaları, deneyim), birleştir ve yalnızca sonra sıkıştır. Her dosyayı önce ayrı sıkıştırmak kaliteyi boşa harcar ve son boyutu öngörülemez yapar.',
        'ToolKoraHub’daki PDF Birleştiriciyi kullan, sonra birleştirilmiş dosyayı aç ve küçültmeden önce her sayfanın var, dik ve okunabilir olduğunu kontrol et.',
      ],
    },
    {
      heading: 'Tam KB sınırları',
      body: [
        'Portal 500KB altında diyorsa sınırın tam üstünü değil, biraz altını hedefle; çünkü portallar kilobaytı biraz farklı ölçer. Tam boyut araçları (PDF’yi 100KB, 200KB, 500KB, 1MB’ye sıkıştır) kaliteyi otomatik arar. Taranan sayfalar metin PDF’lerinden çok daha az sıkışır; 100KB’ye zorlanan bulanık bir tarama okunamaz hale gelebilir ve başvuruyu reddettirebilir; bu yüzden kötü bir taramayı ezmek yerine iyi ışıkta tekrar tara.',
        'Tam boyut sıkıştırması sayfaları rasterleştirebilir; bu, seçilebilir metni ve dijital imza geçerliliğini kaldırır. Özgün birleştirilmiş PDF’ni sakla; yalnızca sıkıştırılmış kopyayı gönder.',
      ],
    },
    {
      heading: 'Göndermeden önce son kontrol',
      body: [
        'Yükleyeceğin tam dosyayı aç. İlk ve son sayfayı kontrol et, en küçük metinde %100 yakınlaştır, dosya adının basit olduğunu doğrula (adın ve belge, özel karakter yok) ve gönderdiğinin bir kopyasını tarihle sakla.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Sabit ilişkiler',
      body: [
        'Birimler arasındaki ilişkiler değişmez: 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla ve Pencap’ın çoğunda 1 murabba (kare) = 25 acre. Böylece 10 marla yarım kanal, 2 kanal çeyrek acre’dir.',
      ],
    },
    {
      heading: 'Hangi marla? 272,25 mi 225 fit kare mi',
      body: [
        'Tapu kayıtlarında kullanılan standart marla 272,25 fit karedir (30,25 yarda kare); bu, 1 kanal = 5.445 fit kare ve 1 acre = 43.560 fit kare yapar. Bazı konut dernekleri ve eski şehir parselleri 225 fit kare (25 yarda kare) marla kullanır; kanallarını 4.500 fit kare yapar. Fark yaklaşık %17’dir; fiyat pazarlığını değiştirmeye yeter, bu yüzden satıcının ve kaydın hangi marlayı kullandığını her zaman sor ve fard/kayıt belgesiyle doğrula.',
      ],
    },
    {
      heading: 'Çözülmüş örnekler',
      body: [
        'Standart marlayla 5 marla parsel 5 x 272,25 = 1.361,25 fit karedir. 1 kanal parsel 20 marla = 5.445 fit karedir. 3 kanal 10 marla arazi 70 marladır; 70/160 = 0,4375 acre’dir.',
        'ToolKoraHub’daki Marla Kanal Acre Dönüştürücü bu hesabı anında yapar. Birimleri dönüştürür; belirli bir kayıtta sahipliği, sınırları ya da marla standardını doğrulamaz.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Kademeler yıllık maaşa uygulanır',
      body: [
        'Maaş vergisi ay ay değil, toplam yıllık vergiye tabi maaş üzerinden hesaplanır. Her kademe yalnızca içindeki geliri vergilendirir: ilk kademe %0 ile, sonraki küçük bir yüzdeyle ve yüksek kademeler daha yüksek oranlarla vergilendirilebilir. Bu yüzden etkin oranın, son rupine uygulanan en üst kademe oranından düşüktür.',
        'İşverenler yıllık maaşını tahmin eder, yıllık vergiyi hesaplar ve her ay yaklaşık on ikide birini keser. İkramiye, birikmiş ödemeler, yıl ortası zam ya da yıl ortası giriş/çıkış tahmini değiştirir; böylece bir ay farkı kapatan daha büyük bir kesinti gösterebilir.',
      ],
    },
    {
      heading: 'Ne sayılır, ne vergiyi azaltır',
      body: [
        'Temel maaş ve çoğu nakit ödenek vergiye tabidir. Bazı ödenek ve yan hakların Gelir Vergisi Kararnamesi altında belirli muafiyetleri ya da azaltılmış uygulaması vardır ve onaylı ihtiyat fonu, emekli maaşı ve belirli yatırım/bağış kredileri, beyannamede düzgün talep edildiğinde nihai yükümlülüğü azaltabilir. Beyan eden ya da etmeyen durumu esas olarak diğer birçok işlemde kesinti oranlarını etkiler; maaş için kademe hesabı çekirdektir.',
      ],
    },
    {
      heading: 'Tahmin et, sonra doğrula',
      body: [
        'ToolKoraHub’daki Pakistan Maaş Vergisi Hesaplayıcısı, 2026-27 mali yılı maaş kademelerini (2026 Finans Yasası, son doğrulama 2026-12-27) kullanarak aylık maaşından aylık kesintiyi tahmin eder. Kademeler bütçelerde gözden geçirilir; bu yüzden sonucu planlama tahmini say ve maaş bordron ve ilgili vergi yılı için FBR kademe tablosuyla doğrula. Bu rehber genel bilgidir, özel durumun için vergi tavsiyesi değildir.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Her faturanın ihtiyaç duyduğu beş şey',
      body: [
        'Profesyonel bir fatura şunları içerir: adın ya da işletme adın ve iletişimin, müşteri adı, benzersiz bir fatura numarası, düzenleme tarihi ve ödeme vade tarihi ve her satır için miktar, oran ve tutarla işin ayrıntılı listesi. Toplamı, herhangi bir vergi ya da indirimi kendi satırı olarak ve açık ödeme talimatlarını (banka, cüzdan ya da ödeme bağlantısı) ekle. Eksik ödeme talimatları, biten bir işin geç ödenmesinin en yaygın nedenidir.',
        'Faturaları sırayla numaralandır (örneğin INV-001, INV-002) ve iptal edilen bir fatura için bile numarayı asla yeniden kullanma. Sıralı numaralar kayıtlarını, vergi beyannameni ve müşteri takiplerini denetlemeyi kolaylaştırır.',
      ],
    },
    {
      heading: 'Vade tarihleri, avanslar ve geç ödeme',
      body: [
        'Vade tarihini yalnızca “Net 30” olarak değil, takvim tarihi olarak belirt; böylece saatin ne zaman başladığı tartışması olmaz. Yeni müşteriler için işe başlamadan önce %50 avans, Pakistan’daki serbest çalışanlar için normal uygulamadır ve her iki tarafı korur. Ödeme gecikirse faturayı tekrar ekleyerek kibar bir hatırlatma gönder; geç ödemelerin çoğu unutkanlıktır, ret değildir.',
      ],
    },
    {
      heading: 'Tarayıcında ücretsiz oluştur',
      body: [
        'ToolKoraHub’daki Fatura Oluşturucu Merkezi, giriş ve yükleme olmadan tarayıcında çalışan fatura, makbuz ve teklif araçlarını toplar; böylece müşteri adları ve tutarlar cihazında kalır. Göndermeden önce toplamı, vergi satırını ve banka ayrıntılarını bir kez kontrol et ve düzenlediğin her faturanın bir kopyasını sakla. Bu rehber genel bilgidir, vergi ya da hukuk tavsiyesi değildir; gelirinin vergi uygulamasını FBR rehberliği ya da bir muhasebeciyle doğrula.',
      ],
    },
  ],
};
