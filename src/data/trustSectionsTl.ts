// Tagalog/Filipino body sections for the trust + guide pages
// (trustPages.ts). Hand-translated, same facts and structure as the
// English source: owner Zainab Fatima, analytics/fonts/currency/
// local-storage disclosures unchanged. Lazy-loaded by TrustPage; the
// prerender imports it statically and asserts completeness at build
// time.
import {
  TRUST_CONTACT_EMAIL,
  TRUST_INSTAGRAM,
  type TrustPageSlug,
  type TrustSection,
} from './trustPages';

export const TRUST_SECTIONS_TL: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'Ang maikling bersyon',
      body: [
        'Ang ToolKoraHub ay ginawa at pinapatakbo ni Zainab Fatima. Tumatakbo ang tools sa site na ito sa sarili mong browser: kapag pinagsama mo ang PDF, ni-compress ang larawan o binilang ang salita, nangyayari ang trabahong iyon sa device mo at hindi ina-upload sa server namin ang file o tekstong inilagay mo.',
        'Hindi ibig sabihin nito na walang network requests ang browser mo. Ang pag-load ng anumang website, kasama ito, ay kumokontak sa servers. Pinapangalanan ng mga seksyon sa ibaba ang bawat third party na kasali para makapaghusga ka mismo sa halip na magtiwala sa slogan.',
      ],
    },
    {
      heading: 'Ano ang hindi namin kinokolekta',
      body: [
        'Walang user accounts, kaya wala kaming hawak na pangalan, password o profile ng mga bisita. Hindi namin natatanggap ang files o tekstong pinoproseso mo gamit ang tools, at hindi namin ibinebenta ang personal na data kaninuman.',
      ],
    },
    {
      heading: 'Analytics (Google)',
      body: [
        'Gumagamit kami ng Google Analytics sa pamamagitan ng Google Tag Manager para makita ang kabuuang paggamit — halimbawa ilang tao ang bumisita at aling tools ang sikat — para malaman namin kung ano ang pagbubutihin. Maaaring maglagay ang Google ng cookies at iproseso ang IP address at impormasyon ng device mo sa ilalim ng sarili nitong privacy policy. Hindi kailanman natatanggap ng analytics ang laman ng files mo o ang tekstong tina-type mo sa tool.',
        'Maaari mo itong harangin gamit ang browser settings mo, content blocker, o sariling opt-out tools ng Google; patuloy na gumagana ang bawat tool kahit wala ito.',
      ],
    },
    {
      heading: 'Fonts (Google Fonts)',
      body: [
        'Nilo-load ang page fonts mula sa Google Fonts, ibig sabihin kumokontak ang browser mo sa font servers ng Google at nakikita ng Google ang IP address mo para sa request na iyon. Walang tool input na ipinapadala kasama ng font requests.',
      ],
    },
    {
      heading: 'Currency rates',
      body: [
        'Kumukuha ang currency conversion tools ng pampublikong exchange rates mula sa open.er-api.com. Ang request lang para sa rates ang umaalis sa device mo; nananatili sa browser mo ang mga halagang kino-convert mo.',
      ],
    },
    {
      heading: 'Storage sa device mo',
      body: [
        'Nagse-save ang site ng maliliit na preferences sa local storage ng browser mo: ang wika mo, light/dark theme, naka-save at kamakailang ginamit na tools, at naka-cache na listahan ng tools para mas mabilis mag-load ang pages at makagana offline pagkatapos ng unang pagbisita. Nananatili ito sa device mo, hindi ipinapadala sa amin, at maaari mong burahin anumang oras sa site-data settings ng browser mo.',
      ],
    },
    {
      heading: 'Hosting',
      body: [
        'Naka-host ang site sa Cloudflare Pages. Tulad ng anumang host, pinoproseso ng Cloudflare ang pangunahing request data (IP address, uri ng browser, hiniling na page) para maghatid ng pages at magprotekta laban sa pang-aabuso, sa ilalim ng sarili nitong privacy policy.',
      ],
    },
    {
      heading: 'Mga bata',
      body: [
        'Ang ToolKoraHub ay utility site para sa pangkalahatang audience at hindi nakadirekta sa mga bata. Hindi namin sinasadyang kolektahin ang personal na impormasyon mula sa mga bata; walang accounts at walang uploads, kaya walang maisusumite ang bata sa amin.',
      ],
    },
    {
      heading: 'Ang mga karapatan mo at pakikipag-ugnayan',
      body: [
        `Si Zainab Fatima ang taong responsable sa site na ito. Para sa anumang tanong sa privacy, o para itanong kung anong data ang mayroon tungkol sa iyo (sa praktika: kabuuang analytics lang), mag-email sa ${TRUST_CONTACT_EMAIL} o mag-message sa @buildwithzainab_ sa Instagram. Kung magbago ang patakarang ito, ilalathala ang bagong bersyon sa page na ito.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Sino ang gumagawa nito',
      body: [
        'Ang ToolKoraHub ay ginawa at pinapanatili ni Zainab Fatima, isang website at AI-agent developer. Makikita mo ang trabaho niya at makakapag-message ka sa kanya sa Instagram sa @buildwithzainab_.',
      ],
    },
    {
      heading: 'Bakit ito umiiral',
      body: [
        'Ang pang-araw-araw na file tasks — pagpapaliit ng larawan para sa online form, pagsasama ng PDFs, paggawa ng invoice, pagkalkula ng zakat — karaniwang nangangahulugang pag-upload ng personal na documents sa server ng estranghero, paggawa ng account, o pagtama sa paywall. Ginagawa ng ToolKoraHub ang mga trabahong ito sa loob ng browser mo sa halip: libre, walang login, at nananatili ang files mo sa device mo.',
        'Urdu ang una ito, na may buong right-to-left support, kasama ang English at iba pang wika, at kasama nito ang Pakistan-specific tools tulad ng form-photo sizes para sa NADRA, FPSC at PPSC, zakat at bijli-bill calculators, at CNIC formatting.',
      ],
    },
    {
      heading: 'Tapat na limitasyon',
      body: [
        'Bata at independently built na site ito. Mas simple ang ilang tools kaysa malalaking commercial alternatives, machine-translated at bumubuti pa ang ilang language versions, at tantiya ang results mula sa calculators — palaging kumpirmahin ang mahahalagang numero sa opisyal na source. Kapag hindi magawa nang maayos ng tool ang isang bagay sa browser, mas gusto naming iwan ito kaysa pekein.',
      ],
    },
    {
      heading: 'Accessibility',
      body: [
        'Layunin namin ang keyboard-usable controls, nababasang contrast sa light at dark themes, at tamang language/direction markup para sa Urdu at iba pang right-to-left na wika. Kung may mahirap gamitin gamit ang assistive technology, sabihin sa amin sa contact page at ituturing namin itong bug.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Libreng gamitin',
      body: [
        'Libre ang ToolKoraHub tools para sa personal at commercial na trabaho, walang account. Sa iyo ang files at documents na ginagawa mo gamit ang tools.',
      ],
    },
    {
      heading: 'Ibinibigay as-is',
      body: [
        'Ibinibigay ang tools nang "as is", walang warranty ng anumang uri. Nagsisikap kaming panatilihing tumpak at available ang mga ito, ngunit hindi namin magagarantiya na walang error ang bawat result o palaging maaabot ang site. Itago ang sarili mong kopya ng mahahalagang orihinal na files bago i-edit ang mga ito.',
      ],
    },
    {
      heading: 'Calculators at tantiya',
      body: [
        'Tantiya ang calculator results — kasama ang tax, zakat, electricity bill, loan, health at aggregate calculators — batay sa values na inilalagay mo at sa rules na nakabuilt-in sa bawat tool. Nagbabago ang rates at opisyal na rules. Para sa desisyon tungkol sa pera, kalusugan, legal o admission, kumpirmahin ang numero sa opisyal na awtoridad o kwalipikadong propesyonal bago kumilos dito.',
      ],
    },
    {
      heading: 'Responsibilidad mo',
      body: [
        'Iproseso lang ang files at content na may karapatan kang gamitin. Huwag gamitin ang tools para labagin ang batas, labagin ang karapatan ng iba, o subukang guluhin o makakuha ng hindi awtorisadong access sa site o admin area nito.',
      ],
    },
    {
      heading: 'Pirma at documents',
      body: [
        'Ang pag-edit ng PDF (pagsasama, paghahati, pag-annotate) ay maaaring magpawalang-bisa sa umiiral na digital signatures at maaaring mag-alis ng bookmarks, form fields o attachments. Suriin ang output bago isumite kahit saan na opisyal.',
      ],
    },
    {
      heading: 'Mga pagbabago',
      body: [
        'Maaaring magbago ang tools at mga tuntuning ito habang bumubuti ang site. Ang kasalukuyang bersyon sa page na ito ang naaangkop.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Makipag-ugnayan',
      body: [
        `Pinapatakbo ni Zainab Fatima ang ToolKoraHub. Email: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Pinakakapaki-pakinabang ang bug reports na may pangalan ng tool, device/browser mo, at kung ano ang inaasahan mo kumpara sa nangyari. Huwag kailanman mag-email ng passwords, OTPs, CNIC numbers o pribadong documents — hindi namin kailangan ang mga iyon para ayusin ang tool.',
      ],
    },
    {
      heading: 'Tool requests',
      body: [
        'Kung kulang ang tool na kailangan mo, sabihin kung anong trabaho ang dapat nitong gawin. Ang requests na makakatulong sa maraming tao, lalo na ang Urdu at Pakistan form-related tasks, ay napupunta sa unahan ng pila.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Walang user uploads na naka-host',
      body: [
        'Pinoproseso ng ToolKoraHub tools ang files sa loob ng browser ng bisita. Hindi kami nagho-host, nag-iimbak o naglalathala ng files na in-upload ng users, kaya walang user content sa servers namin na kailangang alisin.',
      ],
    },
    {
      heading: 'Pag-ulat ng alalahanin',
      body: [
        `Kung naniniwala kang lumalabag sa copyright mo ang materyal sa site na ito mismo (teksto, larawan o code), mag-email sa ${TRUST_CONTACT_EMAIL} na may: pangalan at contact mo, pagkakakilanlan ng akda, exact na page URL, at pahayag na naniniwala ka nang may good faith na hindi awtorisado ang paggamit. Susuriin namin at tutugon, at aalisin o itatama ang materyal kung saan wasto ang claim.`,
        'Ang pangalan, logo at site content ng ToolKoraHub ay kay Zainab Fatima maliban kung iba ang nakasaad. Nananatili ang open-source libraries na ginagamit ng site sa ilalim ng sarili nilang licences.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'Ang 1-minutong pagsusuri',
      body: [
        'Buksan ang anumang file tool, halimbawa ang PDF Merger o Image Compressor. Pindutin ang F12 (o right-click, Inspect) at buksan ang Network tab. Linisin ito, pagkatapos pumili ng file at patakbuhin ang tool.',
        'Makikita mo ang page, fonts at analytics requests na nag-load ng site, ngunit walang request na nagdadala ng file mo. Ginagawa ang result sa page at dina-download mula sa sarili mong browser.',
        'Mas matibay na pagsusuri: i-load ang tool nang isang beses, i-on ang airplane mode, at patakbuhin itong muli. Patuloy na gumagana ang tools na hindi nangangailangan ng live data dahil lokal ang trabaho. Eksepsyon ang currency tools: kumukuha ang mga ito ng pampublikong exchange rates, hindi kailanman ang halaga mo.',
      ],
    },
    {
      heading: 'Ano pa ang umaalis sa device mo',
      body: [
        'Tapat na listahan: Google Analytics (kabuuang pagbisita), Google Fonts, exchange-rate requests, at normal na hosting request data. Pinapangalanan ang lahat ng ito sa Privacy Policy. Hindi bahagi ng alinman nito ang laman ng file mo at tool text.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Karaniwang kinakailangan',
      body: [
        'Karaniwang humihingi ang online forms sa Pakistan ng maliit na JPG photo. Karaniwang limits na nakikita ng tao: PPSC applications na mas mababa sa humigit-kumulang 25KB, FPSC na mas mababa sa humigit-kumulang 30KB, passport/DGIP photos na humigit-kumulang 35x45mm at mas mababa sa humigit-kumulang 20KB, NADRA-style ID photos na humigit-kumulang 350x467 pixels, at pirma na humigit-kumulang 10-20KB.',
        'Nagbabago ang limits na ito at ang bawat portal ang huling awtoridad. Palaging basahin ang sukat na nakasulat sa form na pinupunan mo, pagkatapos gawin ang larawan sa exact KB na iyon.',
      ],
    },
    {
      heading: 'Gawin ito sa isang minuto',
      body: [
        'Buksan ang Form Photo Hub, piliin ang exact-KB tool para sa limit mo (20KB, 50KB, 100KB), piliin ang larawan mo, at i-download ang result. Pinoproseso ang larawan sa browser mo at hindi ina-upload, na mahalaga para sa CNIC at passport pictures.',
        'Tips: gumamit ng plain background, humarap nang tuwid sa camera, iwasan ang anino at filters, at suriin ang na-download na file size bago isumite. Kung tanggihan ito ng portal, subukan ang susunod na mas mababang KB size.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Magsimula dito',
      body: [
        'Para sa essays at assignments, binibilang ng Word Counter ang Urdu words at characters habang nagta-type ka. Ginagawang Urdu script ng Roman Urdu to Urdu Converter ang Roman Urdu text. Nagbibigay ang Urdu Typing Pad ng on-screen Urdu keyboard kapag wala ang device mo.',
        'Para sa forms at tseke, isinusulat ng Rupees in Words (Urdu) ang halaga sa Urdu words. Pinapalitan ng Hijri Calendar Converter ang Hijri at Gregorian dates. Sinasaklaw ng Zakat, bijli bill at PTA mobile tax calculators ang karaniwang Pakistan calculations.',
        'Libre ang lahat, walang login, at nananatili ang teksto mo sa browser mo. Ilipat ang site language sa Urdu para sa buong right-to-left interface.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Slabs: tumataas ang presyo nang hakbang-hakbang',
      body: [
        'Sinasaklaw ang residential electricity sa Pakistan sa slabs: ang unang block ng units (halimbawa hanggang 100) ay may isang per-unit price, ang susunod na block (101-200) ay mas mataas, pagkatapos ang 201-300, 301-400 at mas mataas pa ay mas mataas pa. Dahil mas mahal ang huling units, ang pagdodoble ng units mo ay higit pa sa nagdodoble ng energy charge.',
        'Sa ibabaw ng energy charge dumarating ang fixed charges, fuel price adjustment, quarterly tariff adjustment, electricity duty, GST at iba pang levies. Nagbabago ang mga ito ayon sa buwan at kumpanya (LESCO, K-Electric, IESCO, MEPCO at iba pa), kaya maaaring makatanggap ng magkaibang bill ang dalawang bahay na may parehong units.',
      ],
    },
    {
      heading: 'Protected vs unprotected: ang 200-unit line',
      body: [
        'Ang consumers na nananatili sa o mas mababa sa 200 units sa ilang magkakasunod na buwan ay itinuturing na protected at sinisingil ng mas mababang rates. Lumampas sa 200 at maaari mong mawala ang status na iyon, kaya sinisingil ang susunod na bill sa unprotected rates — ito ang talon na napapansin ng tao kapag mas mahal nang malaki ang 201 units kaysa 199.',
        'Sumusunod ang praktikal na pagtitipid sa structure: panatilihin ang buwanang paggamit sa ilalim ng slab boundary na malapit ka, ilipat ang mabibigat na loads (plantsa, water pump, AC) palabas ng parehong billing period kung maaari, at basahin ang metro mo malapit sa reading date para hindi ka itulak ng estimated reading lampas sa boundary.',
      ],
    },
    {
      heading: 'Tantiyahin bago dumating ang bill',
      body: [
        'Gamitin ang Bijli Bill Calculator Pakistan sa ToolKoraHub: ilagay ang units mo para makita ang slab-based estimate at maunawaan kung saang slab ka nabibilang. Tantiya ito para sa pagpaplano — ginagamit ng calculator ang S.R.O. 279(I)/2026 domestic tariff (12 Feb 2026, huling na-verify 2026-12-27), binabago ng NEPRA at gobyerno ang tariffs, at ang halagang babayaran ay palaging ang nakalimbag sa opisyal mong bill.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Ang tatlong tanong',
      body: [
        'Sinasagot ng zakat calculation ang tatlong tanong: (1) Ano ang zakatable wealth ko? (2) Umaabot ba ito sa nisab? (3) Lumipas na ba ang lunar year habang nananatili itong nasa o mas mataas sa nisab? Kung oo sa lahat, ang zakat ay 2.5% ng net amount.',
        'Karaniwang kasama sa zakatable wealth ang cash, bank balances, ginto, pilak, trade goods/stock na hawak para ibenta, at perang utang sa iyo na inaasahan mong mabawi. Hindi kasama ang bahay, kotse at personal na gamit mo. Ibinabawas ang mga utang na due na.',
      ],
    },
    {
      heading: 'Nisab: sukatan ng ginto o pilak',
      body: [
        'Karaniwang sinusukat ang nisab threshold bilang halaga ng 87.48 grams ng ginto o 612.36 grams ng pilak. Dahil mas mura ang pilak, mas mababa nang malaki ang silver nisab, at maraming iskolar ang nagpapayo na gamitin ito para mas maraming wealth ang malinis at mas marami ang umabot sa nangangailangan; ginagamit ng iba ang gold measure. Binabago ng pagpiling ito kung due ba ang zakat para sa mas maliliit na halaga, kaya sundin ang gabay na pinagkakatiwalaan mo.',
        'Pahalagahan ang ginto at pilak sa market rate ngayon sa zakat date mo. Para sa alahas, nagkakaiba ang practice sa pagitan ng schools of thought, lalo na para sa pirasong regular na personal na ginagamit.',
      ],
    },
    {
      heading: 'Halimbawang nalutas at tool',
      body: [
        'Halimbawa: cash at bank Rs 400,000, gintong nagkakahalaga ng Rs 600,000, trade goods Rs 200,000, utang na due Rs 100,000. Net = Rs 1,100,000. Kung mas mataas iyon sa nisab mo, zakat = 2.5% ng 1,100,000 = Rs 27,500.',
        'Ginagawa ng Zakat Calculator Pakistan sa ToolKoraHub ang arithmetic na ito para sa iyo sa browser mo. Calculator ito, hindi fatwa: para sa pensions, business stock valuation, o joint family wealth, kumpirmahin sa kwalipikadong iskolar.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Pagkakasunod muna, sukat pangalawa',
      body: [
        'Karaniwang humihingi ang portals ng isang PDF na naglalaman ng ilang documents. Ilagay ang mga ito sa pagkakasunod na inililista ng advertisement (karaniwang CNIC, photo page, education certificates, experience), pagsamahin ang mga ito, at saka lang i-compress. Ang pag-compress ng bawat file nang hiwalay muna ay nagsasayang ng quality at ginagawang hindi mahuhulaan ang huling sukat.',
        'Gamitin ang PDF Merger sa ToolKoraHub, pagkatapos buksan ang pinagsamang file at suriin na naroroon, tuwid at nababasa ang bawat page bago mo ito paliitin.',
      ],
    },
    {
      heading: 'Exact KB limits',
      body: [
        'Kung sabi ng portal mas mababa sa 500KB, targetin ang kaunti sa ilalim ng limit, hindi exact dito, dahil bahagyang magkaiba ang pagsukat ng portals ng kilobytes. Awtomatikong hinahanap ng exact-size tools (Compress PDF to 100KB, 200KB, 500KB, 1MB) ang quality. Mas kaunti ang compression ng scanned pages kaysa text PDFs; ang malabong scan na pinilit sa 100KB ay maaaring maging hindi nababasa at tanggihan ang application, kaya mag-rescan sa magandang ilaw sa halip na durugin ang masamang scan.',
        'Maaaring i-rasterise ng exact-size compression ang pages, na nag-aalis ng selectable text at digital-signature validity. Itago ang orihinal mong pinagsamang PDF; isumite lang ang compressed copy.',
      ],
    },
    {
      heading: 'Huling pagsusuri bago isumite',
      body: [
        'Buksan ang exact file na ia-upload mo. Suriin ang una at huling page, i-zoom sa 100% ang pinakamaliit na teksto, kumpirmahing simple ang file name (pangalan mo at document, walang special characters), at magtago ng kopya ng isinumite mo kasama ang petsa.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Ang nakapirming ugnayan',
      body: [
        'Hindi nagbabago ang ugnayan sa pagitan ng units: 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla, at 1 murabba (square) = 25 acres sa karamihan ng Punjab. Kaya ang 10 marla ay kalahating kanal, at ang 2 kanal ay quarter acre.',
      ],
    },
    {
      heading: 'Aling marla? 272.25 o 225 sq ft',
      body: [
        'Ang standard marla na ginagamit sa revenue records ay 272.25 square feet (30.25 square yards), kaya 1 kanal = 5,445 sq ft at 1 acre = 43,560 sq ft. Gumagamit ang ilang housing societies at mas lumang city plots ng 225 sq ft marla (25 square yards), kaya ang kanal nila ay 4,500 sq ft. Humigit-kumulang 17% ang pagkakaiba, sapat para baguhin ang price negotiation, kaya palaging itanong kung aling marla ang ginagamit ng nagbebenta at registry at kumpirmahin laban sa fard/registry document.',
      ],
    },
    {
      heading: 'Mga halimbawang nalutas',
      body: [
        'Ang 5 marla plot sa standard marla ay 5 x 272.25 = 1,361.25 sq ft. Ang 1 kanal plot ay 20 marla = 5,445 sq ft. Ang lupang 3 kanal 10 marla ay 70 marla, na 70/160 = 0.4375 acre.',
        'Agad ginagawa ng Marla Kanal Acre Converter sa ToolKoraHub ang arithmetic na ito. Kino-convert nito ang units; hindi nito bine-verify ang pagmamay-ari, boundaries o marla standard sa partikular na registry.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Naaangkop ang slabs sa taunang sahod',
      body: [
        'Kinakalkula ang salary tax sa kabuuang taunang taxable salary, hindi buwan-buwan. Bawat slab ay binubuwisan lang ang income sa loob nito: maaaring buwisan ang unang slab sa 0%, ang susunod sa maliit na porsyento, at mas mataas na slabs sa mas mataas na rates. Mas mababa tuloy ang effective rate mo kaysa top slab rate na naaangkop sa huling rupee mo.',
        'Tinatantiya ng employers ang taunang sahod mo, kinakalkula ang taunang buwis, at nagwi-withhold ng humigit-kumulang isang ikalabindalawa bawat buwan. Binabago ng bonus, arrears, mid-year raise o pagpasok/pag-alis sa kalagitnaan ng taon ang tantiya, kaya maaaring magpakita ang isang buwan ng mas malaking deduction na nag-aayos ng pagkakaiba.',
      ],
    },
    {
      heading: 'Ano ang binibilang, ano ang nagpapababa ng buwis',
      body: [
        'Taxable ang basic salary at karamihan ng cash allowances. May partikular na exemptions o reduced treatment ang ilang allowances at benefits sa ilalim ng Income Tax Ordinance, at maaaring pababain ng approved provident fund, pension at ilang investment/donation credits ang huling liability kapag wastong na-claim sa return. Pangunahing nakakaapekto ang filer versus non-filer status sa withholding rates sa maraming iba pang transactions; para sa sahod, ang slab calculation ang core.',
      ],
    },
    {
      heading: 'Tantiyahin, pagkatapos i-verify',
      body: [
        'Tinatantiya ng Pakistan Salary Tax Calculator sa ToolKoraHub ang buwanang withholding mula sa buwanang sahod mo gamit ang FY 2026-27 salaried slabs (Finance Act 2026, huling na-verify 2026-12-27). Binabago ang slabs sa budgets, kaya ituring ang result bilang planning estimate at i-verify laban sa payslip mo at FBR slab table para sa kaugnay na tax year. Pangkalahatang impormasyon ang gabay na ito, hindi tax advice para sa partikular mong kaso.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Ang limang bagay na kailangan ng bawat invoice',
      body: [
        'Naglalaman ang propesyonal na invoice ng: pangalan mo o business name at contact, pangalan ng client, unique invoice number, issue date at payment due date, at itemised list ng trabaho na may quantity, rate at amount para sa bawat line. Idagdag ang total, anumang tax o discount bilang sarili nitong line, at malinaw na payment instructions (bank, wallet o payment link). Ang kulang na payment instructions ang pinakakaraniwang dahilan kung bakit nahuhuli ang bayad sa natapos na trabaho.',
        'I-number ang invoices nang sunud-sunod (halimbawa INV-001, INV-002) at huwag kailanman muling gamitin ang numero, kahit para sa cancelled invoice. Ginagawang madaling i-audit ng sequential numbers ang records, tax filing at client follow-ups mo.',
      ],
    },
    {
      heading: 'Due dates, deposits at late payment',
      body: [
        'Sabihin ang due date bilang calendar date, hindi lang "Net 30", para walang argumento kung kailan nagsimula ang orasan. Para sa bagong clients, normal na practice para sa freelancers sa Pakistan ang 50% advance bago magsimula ang trabaho at pinoprotektahan nito ang magkabilang panig. Kung late ang bayad, magpadala ng magalang na paalala na muling naka-attach ang invoice; karamihan ng late payments ay pagkalimot, hindi pagtanggi.',
      ],
    },
    {
      heading: 'Gawin itong libre sa browser mo',
      body: [
        'Tinitipon ng Invoice Generator Hub sa ToolKoraHub ang invoice, receipt at quotation tools na tumatakbo sa browser mo na walang login at walang upload, kaya nananatili sa device mo ang pangalan ng clients at halaga. Suriin nang isang beses ang total, tax line at bank details bago ipadala, at magtago ng kopya ng bawat invoice na inilalabas mo. Pangkalahatang impormasyon ang gabay na ito, hindi tax o legal advice; kumpirmahin ang tax treatment para sa income mo sa FBR guidance o accountant.',
      ],
    },
  ],
};
