// Swahili body sections for the trust + guide pages (trustPages.ts).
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

export const TRUST_SECTIONS_SW: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'Toleo fupi',
      body: [
        'ToolKoraHub imejengwa na inaendeshwa na Zainab Fatima. Zana kwenye tovuti hii hufanya kazi kwenye kivinjari chako mwenyewe: unapounganisha PDF, kubanja picha au kuhesabu maneno, kazi hiyo hufanyika kwenye kifaa chako na faili au maandishi uliyoweka hayapakiwi kwenye seva yetu.',
        'Hiyo haimaanishi kivinjari chako hakifanyi maombi yoyote ya mtandao. Kupakia tovuti yoyote, ikiwa ni pamoja na hii, huwasiliana na seva. Sehemu zilizo chini hutaja kila upande wa tatu unaohusika ili uweze kuhukumu mwenyewe badala ya kuamini kaulimbiu.',
      ],
    },
    {
      heading: 'Tusichokusanya',
      body: [
        'Hakuna akaunti za watumiaji, kwa hivyo hatushiki majina, nywila au wasifu wa wageni. Hatupokei faili au maandishi unayochakata kwa zana, na hatuuzi data ya kibinafsi kwa mtu yeyote.',
      ],
    },
    {
      heading: 'Uchanganuzi (Google)',
      body: [
        'Tunatumia Google Analytics kupitia Google Tag Manager kuona matumizi ya jumla — kwa mfano watu wangapi walitembelea na zana zipi ni maarufu — ili tujue cha kuboresha. Google inaweza kuweka vidakuzi na kuchakata anwani yako ya IP na taarifa za kifaa chini ya sera yake ya faragha. Uchanganuzi haupokei kamwe yaliyomo kwenye faili zako au maandishi unayoandika kwenye zana.',
        'Unaweza kuzuia hili kwa mipangilio ya kivinjari chako, kizuia maudhui, au zana za kujiondoa za Google mwenyewe; kila zana huendelea kufanya kazi bila hiyo.',
      ],
    },
    {
      heading: 'Fonti (Google Fonts)',
      body: [
        'Fonti za ukurasa hupakiwa kutoka Google Fonts, ikimaanisha kivinjari chako huwasiliana na seva za fonti za Google na Google huona anwani yako ya IP kwa ombi hilo. Hakuna ingizo la zana linalotumwa pamoja na maombi ya fonti.',
      ],
    },
    {
      heading: 'Viwango vya sarafu',
      body: [
        'Zana za ugeuzaji sarafu huchukua viwango vya umma vya ubadilishaji kutoka open.er-api.com. Ombi la viwango pekee huondoka kwenye kifaa chako; kiasi unachogeuza hubaki kwenye kivinjari chako.',
      ],
    },
    {
      heading: 'Hifadhi kwenye kifaa chako',
      body: [
        'Tovuti huhifadhi mapendeleo madogo kwenye hifadhi ya ndani ya kivinjari chako: lugha yako, mandhari nyepesi/nyeusi, zana zilizohifadhiwa na zilizotumiwa hivi karibuni, na orodha ya zana iliyohifadhiwa ili kurasa zipakie haraka na ziweze kufanya kazi nje ya mtandao baada ya ziara ya kwanza. Hii hubaki kwenye kifaa chako, haitumwi kwetu, na unaweza kuifuta wakati wowote kwenye mipangilio ya data ya tovuti ya kivinjari chako.',
      ],
    },
    {
      heading: 'Ukaribishaji',
      body: [
        'Tovuti inakaribishwa kwenye Cloudflare Pages. Kama mkaribishaji yeyote, Cloudflare huchakata data ya msingi ya ombi (anwani ya IP, aina ya kivinjari, ukurasa ulioombwa) kuhudumia kurasa na kulinda dhidi ya matumizi mabaya, chini ya sera yake ya faragha.',
      ],
    },
    {
      heading: 'Watoto',
      body: [
        'ToolKoraHub ni tovuti ya huduma kwa hadhira ya jumla na haijaelekezwa kwa watoto. Hatukusanyi kwa kujua taarifa za kibinafsi kutoka kwa watoto; bila akaunti na bila upakiaji, hakuna cha mtoto kuwasilisha kwetu.',
      ],
    },
    {
      heading: 'Haki zako na mawasiliano',
      body: [
        `Zainab Fatima ndiye mtu anayehusika na tovuti hii. Kwa swali lolote la faragha, au kuuliza data gani ipo kukuhusu (kwa vitendo: uchanganuzi wa jumla pekee), tuma barua pepe kwa ${TRUST_CONTACT_EMAIL} au ujumbe kwa @buildwithzainab_ kwenye Instagram. Sera hii ikibadilika, toleo jipya litachapishwa kwenye ukurasa huu.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Nani anaijenga',
      body: [
        'ToolKoraHub imejengwa na inadumishwa na Zainab Fatima, msambazaji wa tovuti na mawakala wa AI. Unaweza kuona kazi yake na kumtumia ujumbe kwenye Instagram kwa @buildwithzainab_.',
      ],
    },
    {
      heading: 'Kwa nini ipo',
      body: [
        'Kazi za kila siku za faili — kupunguza picha kwa fomu ya mtandaoni, kuunganisha PDF, kutengeneza ankara, kuhesabu zakat — kwa kawaida humaanisha kupakia nyaraka za kibinafsi kwenye seva ya mgeni, kuunda akaunti, au kugonga ukuta wa malipo. ToolKoraHub hufanya kazi hizi ndani ya kivinjari chako badala yake: bure, bila kuingia, na faili zako hubaki kwenye kifaa chako.',
        'Ni Kiurdu kwanza, na usaidizi kamili wa kulia-kwenda-kushoto, pamoja na Kiingereza na lugha nyingine, na inajumuisha zana maalum za Pakistan kama ukubwa wa picha za fomu kwa NADRA, FPSC na PPSC, vikokotoo vya zakat na bili ya umeme, na uumbizaji wa CNIC.',
      ],
    },
    {
      heading: 'Mipaka ya uaminifu',
      body: [
        'Hii ni tovuti changa iliyojengwa kwa kujitegemea. Baadhi ya zana ni rahisi kuliko mbadala kubwa za kibiashara, baadhi ya matoleo ya lugha yametafsiriwa kwa mashine na bado yanaboreka, na matokeo kutoka vikokotoo ni makadirio — daima hakiki nambari muhimu na chanzo rasmi. Zana isipoweza kufanya jambo vizuri kwenye kivinjari, tungependa kuiacha kuliko kuighushi.',
      ],
    },
    {
      heading: 'Ufikivu',
      body: [
        'Tunalenga vidhibiti vinavyoweza kutumiwa kwa kibodi, utofautishaji unaosomeka katika mandhari nyepesi na nyeusi, na alama sahihi za lugha/mwelekeo kwa Kiurdu na lugha nyingine za kulia-kwenda-kushoto. Ikiwa jambo ni gumu kutumia na teknolojia saidizi, tuambie kwenye ukurasa wa mawasiliano na tutalichukulia kama hitilafu.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Bure kutumia',
      body: [
        'Zana za ToolKoraHub ni bure kwa kazi ya kibinafsi na kibiashara, bila akaunti. Faili na nyaraka unazounda kwa zana ni zako.',
      ],
    },
    {
      heading: 'Hutolewa kama zilivyo',
      body: [
        'Zana hutolewa "kama zilivyo", bila dhamana ya aina yoyote. Tunafanya kazi kuziweka sahihi na zinapatikana, lakini hatuwezi kuhakikisha kila tokeo halina hitilafu au tovuti itafikika daima. Weka nakala zako za faili muhimu za asili kabla ya kuzihariri.',
      ],
    },
    {
      heading: 'Vikokotoo na makadirio',
      body: [
        'Matokeo ya vikokotoo — ikiwa ni pamoja na vikokotoo vya kodi, zakat, bili ya umeme, mkopo, afya na jumla — ni makadirio yanayotegemea thamani unazoweka na sheria zilizojengwa ndani ya kila zana. Viwango na sheria rasmi hubadilika. Kwa maamuzi ya pesa, afya, kisheria au udahili, hakiki nambari na mamlaka rasmi au mtaalamu aliyehitimu kabla ya kuchukua hatua juu yake.',
      ],
    },
    {
      heading: 'Jukumu lako',
      body: [
        'Chakata faili na maudhui tu ambayo una haki ya kutumia. Usitumie zana kuvunja sheria, kukiuka haki za mtu mwingine, au kujaribu kuvuruga au kupata ufikivu usioidhinishwa kwa tovuti au eneo lake la usimamizi.',
      ],
    },
    {
      heading: 'Saini na nyaraka',
      body: [
        'Kuhariri PDF (kuunganisha, kugawanya, kuandika maelezo) kunaweza kubatilisha saini za kidijitali zilizopo na kunaweza kuondoa alamisho, sehemu za fomu au viambatisho. Angalia tokeo kabla ya kuwasilisha mahali popote rasmi.',
      ],
    },
    {
      heading: 'Mabadiliko',
      body: [
        'Zana na masharti haya yanaweza kubadilika tovuti inavyoboreka. Toleo la sasa kwenye ukurasa huu ndilo linalotumika.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Wasiliana nasi',
      body: [
        `ToolKoraHub inaendeshwa na Zainab Fatima. Barua pepe: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Ripoti za hitilafu zinafaa zaidi zikiwa na jina la zana, kifaa/kivinjari chako, na ulichotarajia dhidi ya kilichotokea. Tafadhali usitume kamwe nywila, OTP, nambari za CNIC au nyaraka za faragha kwa barua pepe — hatuzihitaji kamwe kurekebisha zana.',
      ],
    },
    {
      heading: 'Maombi ya zana',
      body: [
        'Ikiwa zana unayohitaji haipo, sema kazi inapaswa kufanya. Maombi yanayosaidia watu wengi, hasa kazi za Kiurdu na zinazohusiana na fomu za Pakistan, huenda mbele ya foleni.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Hakuna upakiaji wa watumiaji unaohifadhiwa',
      body: [
        'Zana za ToolKoraHub huchakata faili ndani ya kivinjari cha mgeni. Hatuhifadhi, hatuweki wala hatuchapishi faili zilizopakiwa na watumiaji, kwa hivyo hakuna maudhui ya watumiaji kwenye seva zetu ya kuondoa.',
      ],
    },
    {
      heading: 'Kuripoti wasiwasi',
      body: [
        `Ikiwa unaamini nyenzo kwenye tovuti hii yenyewe (maandishi, picha au msimbo) inakiuka hakimiliki yako, tuma barua pepe kwa ${TRUST_CONTACT_EMAIL} ukiwa na: jina na mawasiliano yako, utambulisho wa kazi, URL kamili ya ukurasa, na taarifa kwamba unaamini kwa nia njema matumizi hayajaidhinishwa. Tutakagua na kujibu, na kuondoa au kurekebisha nyenzo pale dai linapokuwa halali.`,
        'Jina, nembo na maudhui ya tovuti ya ToolKoraHub ni ya Zainab Fatima isipokuwa imeelezwa vinginevyo. Maktaba za chanzo huria zinazotumiwa na tovuti hubaki chini ya leseni zao wenyewe.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'Ukaguzi wa dakika 1',
      body: [
        'Fungua zana yoyote ya faili, kwa mfano Kiunganishi cha PDF au Kibanaji cha Picha. Bonyeza F12 (au bofya kulia, Inspect) na ufungue kichupo cha Network. Kisafishe, kisha chagua faili na uendeshe zana.',
        'Utaona maombi ya ukurasa, fonti na uchanganuzi yaliyopakia tovuti, lakini hakuna ombi linalobeba faili yako. Tokeo huundwa kwenye ukurasa na kupakuliwa kutoka kivinjari chako mwenyewe.',
        'Ukaguzi wenye nguvu zaidi: pakia zana mara moja, washa hali ya ndege, na uiendeshe tena. Zana zisizohitaji data hai huendelea kufanya kazi kwa sababu kazi ni ya ndani. Zana za sarafu ni ubaguzi: huchukua viwango vya umma vya ubadilishaji, kamwe kiasi chako.',
      ],
    },
    {
      heading: 'Kinachoondoka kwenye kifaa chako bado',
      body: [
        'Orodha ya uaminifu: Google Analytics (ziara za jumla), Google Fonts, maombi ya viwango vya ubadilishaji, na data ya kawaida ya ombi la ukaribishaji. Yote yametajwa kwenye Sera ya Faragha. Yaliyomo kwenye faili yako na maandishi ya zana si sehemu ya lolote kati ya hayo.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Mahitaji ya kawaida',
      body: [
        'Fomu za mtandaoni Pakistan kwa kawaida huomba picha ndogo ya JPG. Mipaka ya kawaida watu hukutana nayo: maombi ya PPSC chini ya takriban 25KB, FPSC chini ya takriban 30KB, picha za pasipoti/DGIP takriban 35x45mm na chini ya takriban 20KB, picha za kitambulisho za mtindo wa NADRA takriban pikseli 350x467, na saini takriban 10-20KB.',
        'Mipaka hii hubadilika na kila lango ndilo mamlaka ya mwisho. Daima soma ukubwa ulioandikwa kwenye fomu unayojaza, kisha tengeneza picha kwa KB hiyo kamili.',
      ],
    },
    {
      heading: 'Itengeneze kwa dakika moja',
      body: [
        'Fungua Kituo cha Picha za Fomu, chagua zana ya KB kamili kwa kikomo chako (20KB, 50KB, 100KB), chagua picha yako, na upakue tokeo. Picha huchakatwa kwenye kivinjari chako na haipakiwi, jambo linalojali kwa picha za CNIC na pasipoti.',
        'Vidokezo: tumia mandharinyuma tambarare, tazama kamera moja kwa moja, epuka vivuli na vichujio, na angalia ukubwa wa faili iliyopakuliwa kabla ya kuwasilisha. Lango likiikataa, jaribu ukubwa wa KB wa chini unaofuata.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Anza hapa',
      body: [
        'Kwa insha na kazi za shule, Kihesabu Maneno huhesabu maneno na herufi za Kiurdu unapoandika. Kigeuzi cha Roman Urdu kwenda Kiurdu hugeuza maandishi ya Roman Urdu kuwa hati ya Kiurdu. Ubao wa Kuandika Kiurdu hutoa kibodi ya Kiurdu kwenye skrini kifaa chako kikiwa hakina.',
        'Kwa fomu na hundi, Rupia kwa Maneno (Kiurdu) huandika kiasi kwa maneno ya Kiurdu. Kigeuzi cha Kalenda ya Hijri hubadilisha kati ya tarehe za Hijri na Gregori. Vikokotoo vya zakat, bili ya umeme na kodi ya simu ya PTA hushughulikia hesabu za kawaida za Pakistan.',
        'Kila kitu ni bure, hakihitaji kuingia, na maandishi yako hubaki kwenye kivinjari chako. Badilisha lugha ya tovuti kuwa Kiurdu kwa kiolesura kamili cha kulia-kwenda-kushoto.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Viwango: bei hupanda kwa hatua',
      body: [
        'Umeme wa makazi Pakistan hutozwa kwa viwango: kitalu cha kwanza cha vitengo (kwa mfano hadi 100) kina bei moja kwa kila kitengo, kitalu kinachofuata (101-200) bei ya juu zaidi, kisha 201-300, 301-400 na zaidi juu zaidi bado. Kwa sababu vitengo vya baadaye hugharimu zaidi, kuongeza vitengo vyako mara mbili huongeza zaidi ya mara mbili gharama ya nishati.',
        'Juu ya gharama ya nishati huja gharama zisizobadilika, marekebisho ya bei ya mafuta, marekebisho ya ushuru wa robo mwaka, ushuru wa umeme, GST na tozo nyingine. Hizi hubadilika kwa mwezi na kwa kampuni (LESCO, K-Electric, IESCO, MEPCO na nyingine), ndiyo sababu nyumba mbili zenye vitengo sawa zinaweza kupokea bili tofauti.',
      ],
    },
    {
      heading: 'Aliyelindwa dhidi ya asiyelindwa: mstari wa vitengo 200',
      body: [
        'Watumiaji wanaobaki kwenye au chini ya vitengo 200 kwa miezi kadhaa mfululizo huchukuliwa kama waliolindwa na hutozwa viwango vya chini. Vuka juu ya 200 na unaweza kupoteza hadhi hiyo, kwa hivyo bili inayofuata hutozwa kwa viwango visivyolindwa — huu ndio mruko watu huona vitengo 201 vinapogharimu zaidi sana kuliko 199.',
        'Uokoaji wa vitendo hufuata muundo: weka matumizi ya kila mwezi chini ya mpaka wa kiwango ulio karibu nao, hamisha mizigo mizito (pasi, pampu ya maji, AC) nje ya kipindi hicho hicho cha bili inapowezekana, na soma mita yako karibu na tarehe ya usomaji ili usomaji wa makadirio usikusukume juu ya mpaka.',
      ],
    },
    {
      heading: 'Kadiria kabla bili haijafika',
      body: [
        'Tumia Kikokotoo cha Bili ya Umeme Pakistan kwenye ToolKoraHub: weka vitengo vyako kuona kadirio linalotegemea viwango na kuelewa uko katika kiwango gani. Ni kadirio la kupanga — kikokotoo hutumia ushuru wa nyumbani wa S.R.O. 279(I)/2026 (12 Feb 2026, ilihakikiwa mwisho 2026-12-27), ushuru hurekebishwa na NEPRA na serikali, na kiasi kinacholipwa daima ni kilichochapishwa kwenye bili yako rasmi.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Maswali matatu',
      body: [
        'Uhesabuji wa zakat hujibu maswali matatu: (1) Mali yangu inayotozwa zakat ni ipi? (2) Inafikia nisab? (3) Mwaka wa mwezi umepita ikiwa inabaki kwenye au juu ya nisab? Ikiwa ndiyo kwa yote, zakat ni 2.5% ya kiasi halisi.',
        'Mali inayotozwa zakat kwa kawaida inajumuisha fedha taslimu, salio za benki, dhahabu, fedha, bidhaa za biashara/hisa zinazoshikiliwa kwa mauzo, na pesa unazodaiwa unazotarajia kurejesha. Nyumba, gari na mali yako ya kibinafsi hazijumuishwi. Madeni yanayodaiwa huondolewa.',
      ],
    },
    {
      heading: 'Nisab: kipimo cha dhahabu au fedha',
      body: [
        'Kizingiti cha nisab kwa kawaida hupimwa kama thamani ya gramu 87.48 za dhahabu au gramu 612.36 za fedha. Kwa sababu fedha ni nafuu, nisab ya fedha ni ya chini sana, na wasomi wengi hushauri kuitumia ili mali zaidi isafishwe na zaidi ifike kwa wahitaji; wengine hutumia kipimo cha dhahabu. Chaguo hili hubadilisha kama zakat inadaiwa kabisa kwa kiasi kidogo, kwa hivyo fuata mwongozo unaouamini.',
        'Thaminisha dhahabu na fedha kwa kiwango cha soko cha leo tarehe yako ya zakat. Kwa vito, utendaji hutofautiana kati ya shule za mawazo, hasa kwa vipande vinavyotumiwa kibinafsi mara kwa mara.',
      ],
    },
    {
      heading: 'Mfano uliofanyiwa kazi na zana',
      body: [
        'Mfano: fedha taslimu na benki Rs 400,000, dhahabu yenye thamani ya Rs 600,000, bidhaa za biashara Rs 200,000, madeni yanayodaiwa Rs 100,000. Halisi = Rs 1,100,000. Ikiwa hiyo iko juu ya nisab yako, zakat = 2.5% ya 1,100,000 = Rs 27,500.',
        'Kikokotoo cha Zakat Pakistan kwenye ToolKoraHub hufanya hesabu hii kwa ajili yako kwenye kivinjari chako. Ni kikokotoo, si fatwa: kwa pensheni, uthaminishaji wa hisa za biashara, au mali ya pamoja ya familia, hakiki na msomi aliyehitimu.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Mpangilio kwanza, ukubwa pili',
      body: [
        'Malango kwa kawaida huomba PDF moja yenye nyaraka kadhaa. Ziweke kwa mpangilio tangazo linaoorodhesha (kawaida CNIC, ukurasa wa picha, vyeti vya elimu, uzoefu), ziunganishe, na kisha tu zibanje. Kubanja kila faili kivyake kwanza hupoteza ubora na kufanya ukubwa wa mwisho usitabirike.',
        'Tumia Kiunganishi cha PDF kwenye ToolKoraHub, kisha fungua faili iliyounganishwa na uangalie kila ukurasa upo, umesimama na unasomeka kabla ya kuipunguza.',
      ],
    },
    {
      heading: 'Mipaka kamili ya KB',
      body: [
        'Lango likisema chini ya 500KB, lenga kidogo chini ya kikomo, si kamili juu yake, kwa sababu malango hupima kilobaiti kwa tofauti kidogo. Zana za ukubwa kamili (Banja PDF hadi 100KB, 200KB, 500KB, 1MB) hutafuta ubora kiotomatiki. Kurasa zilizochanganuliwa hubanjwa kidogo sana kuliko PDF za maandishi; uchanganuzi usio wazi uliolazimishwa hadi 100KB unaweza kuwa hausomeki na kusababisha ombi kukataliwa, kwa hivyo changanua tena kwa mwanga mzuri badala ya kuponda uchanganuzi mbaya.',
        'Ubanjaji wa ukubwa kamili unaweza kurasterisha kurasa, jambo linaloondoa maandishi yanayoweza kuchaguliwa na uhalali wa saini ya kidijitali. Weka PDF yako ya asili iliyounganishwa; wasilisha nakala iliyobanjwa pekee.',
      ],
    },
    {
      heading: 'Ukaguzi wa mwisho kabla ya kuwasilisha',
      body: [
        'Fungua faili kamili utakayopakia. Angalia ukurasa wa kwanza na wa mwisho, kuza hadi 100% kwenye maandishi madogo zaidi, hakiki jina la faili ni rahisi (jina lako na nyaraka, hakuna herufi maalum), na weka nakala ya ulichowasilisha pamoja na tarehe.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Mahusiano yasiyobadilika',
      body: [
        'Mahusiano kati ya vitengo hayabadiliki: kanal 1 = marla 20, ekari 1 = kanal 8 = marla 160, na murabba 1 (mraba) = ekari 25 katika Punjab nyingi. Kwa hivyo marla 10 ni nusu kanal, na kanal 2 ni robo ekari.',
      ],
    },
    {
      heading: 'Marla ipi? Futi za mraba 272.25 au 225',
      body: [
        'Marla ya kawaida inayotumiwa katika rekodi za mapato ni futi za mraba 272.25 (yadi za mraba 30.25), jambo linalofanya kanal 1 = futi za mraba 5,445 na ekari 1 = futi za mraba 43,560. Baadhi ya jumuiya za makazi na viwanja vya zamani vya jiji hutumia marla ya futi za mraba 225 (yadi za mraba 25), na kufanya kanal yao kuwa futi za mraba 4,500. Tofauti ni takriban 17%, ya kutosha kubadilisha majadiliano ya bei, kwa hivyo daima uliza marla ipi muuzaji na rejista wanatumia na hakiki dhidi ya nyaraka ya fard/rejista.',
      ],
    },
    {
      heading: 'Mifano iliyofanyiwa kazi',
      body: [
        'Kiwanja cha marla 5 kwa marla ya kawaida ni 5 x 272.25 = futi za mraba 1,361.25. Kiwanja cha kanal 1 ni marla 20 = futi za mraba 5,445. Ardhi ya kanal 3 marla 10 ni marla 70, ambayo ni 70/160 = ekari 0.4375.',
        'Kigeuzi cha Marla Kanal Ekari kwenye ToolKoraHub hufanya hesabu hii mara moja. Hugeuza vitengo; hakihakiki umiliki, mipaka au kiwango cha marla katika rejista maalum.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Viwango hutumika kwa mshahara wa mwaka',
      body: [
        'Kodi ya mshahara huhesabiwa kwa jumla ya mshahara wa mwaka unaotozwa kodi, si mwezi kwa mwezi. Kila kiwango hutoza kodi mapato yaliyo ndani yake pekee: kiwango cha kwanza kinaweza kutozwa 0%, kinachofuata asilimia ndogo, na viwango vya juu kwa viwango vya juu zaidi. Kiwango chako halisi kwa hivyo ni cha chini kuliko kiwango cha juu kinachotumika kwa rupia yako ya mwisho.',
        'Waajiri hukadiria mshahara wako wa mwaka, huhesabu kodi ya mwaka, na hukata takriban sehemu ya kumi na mbili kila mwezi. Bonasi, malimbikizo, nyongeza ya katikati ya mwaka au kujiunga/kuondoka katikati ya mwaka hubadilisha kadirio, kwa hivyo mwezi mmoja unaweza kuonyesha makato makubwa zaidi yanayotatua tofauti.',
      ],
    },
    {
      heading: 'Kinachohesabika, kinachopunguza kodi',
      body: [
        'Mshahara wa msingi na posho nyingi za fedha taslimu hutozwa kodi. Baadhi ya posho na faida zina misamaha maalum au matibabu yaliyopunguzwa chini ya Sheria ya Kodi ya Mapato, na mfuko wa akiba ulioidhinishwa, pensheni na mikopo fulani ya uwekezaji/mchango inaweza kupunguza dhima ya mwisho inapodaiwa vizuri kwenye marejesho. Hadhi ya mlipaji dhidi ya asiye mlipaji huathiri hasa viwango vya makato kwenye miamala mingine mingi; kwa mshahara, uhesabuji wa viwango ndio kiini.',
      ],
    },
    {
      heading: 'Kadiria, kisha hakiki',
      body: [
        'Kikokotoo cha Kodi ya Mshahara Pakistan kwenye ToolKoraHub hukadiria makato ya kila mwezi kutoka mshahara wako wa kila mwezi kwa kutumia viwango vya mishahara vya FY 2026-27 (Sheria ya Fedha 2026, ilihakikiwa mwisho 2026-12-27). Viwango hurekebishwa katika bajeti, kwa hivyo chukulia tokeo kama kadirio la kupanga na uhakiki dhidi ya hati yako ya malipo na jedwali la viwango la FBR kwa mwaka husika wa kodi. Mwongozo huu ni taarifa ya jumla, si ushauri wa kodi kwa kesi yako maalum.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Mambo matano kila ankara inahitaji',
      body: [
        'Ankara ya kitaalamu ina: jina lako au jina la biashara na mawasiliano, jina la mteja, nambari ya kipekee ya ankara, tarehe ya kutolewa na tarehe ya mwisho ya malipo, na orodha ya kina ya kazi yenye wingi, kiwango na kiasi kwa kila mstari. Ongeza jumla, kodi yoyote au punguzo kama mstari wake, na maelekezo wazi ya malipo (benki, pochi au kiungo cha malipo). Kukosekana kwa maelekezo ya malipo ndio sababu ya kawaida zaidi kazi iliyokamilika hulipwa kwa kuchelewa.',
        'Weka nambari za ankara kwa mfuatano (kwa mfano INV-001, INV-002) na usitumie tena nambari kamwe, hata kwa ankara iliyoghairiwa. Nambari za mfuatano hufanya rekodi zako, uwasilishaji wa kodi na ufuatiliaji wa wateja kuwa rahisi kukagua.',
      ],
    },
    {
      heading: 'Tarehe za mwisho, amana na malipo ya kuchelewa',
      body: [
        'Eleza tarehe ya mwisho kama tarehe ya kalenda, si "Net 30" pekee, ili kusiwe na mabishano saa ilianza lini. Kwa wateja wapya, malipo ya awali ya 50% kabla kazi haijaanza ni utendaji wa kawaida kwa freelancers Pakistan na hulinda pande zote mbili. Malipo yakichelewa, tuma kikumbusho cha upole ankara ikiambatishwa tena; malipo mengi ya kuchelewa ni kusahau, si kukataa.',
      ],
    },
    {
      heading: 'Itengeneze bure kwenye kivinjari chako',
      body: [
        'Kituo cha Kutengeneza Ankara kwenye ToolKoraHub hukusanya zana za ankara, risiti na nukuu za bei zinazofanya kazi kwenye kivinjari chako bila kuingia na bila kupakia, kwa hivyo majina ya wateja na kiasi hubaki kwenye kifaa chako. Angalia jumla, mstari wa kodi na maelezo ya benki mara moja kabla ya kutuma, na weka nakala ya kila ankara unayotoa. Mwongozo huu ni taarifa ya jumla, si ushauri wa kodi au kisheria; hakiki matibabu ya kodi kwa mapato yako na mwongozo wa FBR au mhasibu.',
      ],
    },
  ],
};
