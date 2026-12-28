// Dutch body sections for the trust + guide pages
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

export const TRUST_SECTIONS_NL: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'De korte versie',
      body: [
        'ToolKoraHub is gebouwd en wordt beheerd door Zainab Fatima. De tools op deze site werken in je eigen browser: wanneer je een PDF samenvoegt, een afbeelding comprimeert of woorden telt, gebeurt dat werk op je apparaat en wordt het bestand of de tekst die je invoert niet naar onze server geüpload.',
        'Dit betekent niet dat je browser geen netwerkverzoeken doet. Elke website laden, ook deze, neemt contact op met servers. De delen hieronder noemen elke betrokken derde partij, zodat je zelf kunt oordelen in plaats van een slogan te vertrouwen.',
      ],
    },
    {
      heading: 'Wat we niet verzamelen',
      body: [
        'Er zijn geen gebruikersaccounts, dus we bewaren geen namen, wachtwoorden of profielen van bezoekers. We ontvangen de bestanden of tekst die je met de tools verwerkt niet, en we verkopen persoonlijke gegevens aan niemand.',
      ],
    },
    {
      heading: 'Analytics (Google)',
      body: [
        'We gebruiken Google Analytics via Google Tag Manager om het totale gebruik te zien — bijvoorbeeld hoeveel mensen bezoeken en welke tools populair zijn — zodat we weten wat we moeten verbeteren. Google kan cookies plaatsen en je IP-adres en apparaatgegevens verwerken onder zijn eigen privacybeleid. Analytics ontvangt nooit de inhoud van je bestanden of de tekst die je in een tool typt.',
        'Je kunt het blokkeren met je browserinstellingen, een contentblocker of Googles eigen opt-out-tools; elke tool blijft er zonder werken.',
      ],
    },
    {
      heading: 'Lettertypen (Google Fonts)',
      body: [
        'Paginalettertypen worden geladen vanaf Google Fonts, wat betekent dat je browser contact opneemt met Googles lettertypeservers en Google je IP-adres voor dat verzoek ziet. Er wordt geen toolinvoer met lettertypeverzoeken meegestuurd.',
      ],
    },
    {
      heading: 'Valutakoersen',
      body: [
        'Valuta-omzettingstools halen openbare wisselkoersen op van open.er-api.com. Alleen het koersverzoek verlaat je apparaat; de bedragen die je omzet blijven in je browser.',
      ],
    },
    {
      heading: 'Opslag op je apparaat',
      body: [
        'De site bewaart kleine voorkeuren in de lokale opslag van je browser: je taal, licht/donker thema, opgeslagen en recent gebruikte tools, en een gecachete toollijst zodat pagina’s sneller laden en na het eerste bezoek offline kunnen werken. Het blijft op je apparaat, wordt niet naar ons gestuurd, en je kunt het op elk moment verwijderen in de sitegegevensinstellingen van je browser.',
      ],
    },
    {
      heading: 'Hosting',
      body: [
        'De site wordt gehost op Cloudflare Pages. Zoals elke host verwerkt Cloudflare basisverzoekgegevens (IP-adres, browsertype, opgevraagde pagina) om pagina’s te leveren en tegen misbruik te beschermen, onder zijn eigen privacybeleid.',
      ],
    },
    {
      heading: 'Kinderen',
      body: [
        'ToolKoraHub is een utiliteitssite voor een algemeen publiek en is niet gericht op kinderen. We verzamelen niet bewust persoonlijke informatie van kinderen; er zijn geen accounts en geen uploads, dus er is niets dat een kind ons kan sturen.',
      ],
    },
    {
      heading: 'Je rechten en contact',
      body: [
        `Zainab Fatima is de persoon die verantwoordelijk is voor deze site. Voor elke privacyvraag, of om te vragen welke gegevens er over je bestaan (in de praktijk: alleen totale analytics), mail ${TRUST_CONTACT_EMAIL} of stuur een bericht naar @buildwithzainab_ op Instagram. Als dit beleid verandert, wordt de nieuwe versie op deze pagina gepubliceerd.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Wie het bouwt',
      body: [
        'ToolKoraHub is gebouwd en wordt onderhouden door Zainab Fatima, website- en AI-agentontwikkelaar. Je kunt haar werk zien en haar een bericht sturen op Instagram via @buildwithzainab_.',
      ],
    },
    {
      heading: 'Waarom het bestaat',
      body: [
        'Dagelijkse bestandstaken — een foto verkleinen voor een online formulier, PDF’s samenvoegen, een factuur maken, zakat berekenen — betekenen meestal persoonlijke documenten uploaden naar de server van een vreemde, een account maken of tegen een betaalmuur aanlopen. ToolKoraHub doet deze klussen in plaats daarvan in je browser: gratis, zonder inloggen, en je bestanden blijven op je apparaat.',
        'Het zet Urdu eerst, met volledige ondersteuning van rechts naar links, naast Engels en andere talen, en bevat Pakistan-specifieke tools zoals formulierfotoformaten voor NADRA, FPSC en PPSC, zakat- en elektriciteitsrekeningrekenmachines, en CNIC-opmaak.',
      ],
    },
    {
      heading: 'Eerlijke grenzen',
      body: [
        'Dit is een jonge, onafhankelijk gebouwde site. Sommige tools zijn eenvoudiger dan grote commerciële alternatieven, sommige taalversies zijn machinevertaald en worden nog beter, en rekenmachine-resultaten zijn schattingen — bevestig belangrijke cijfers altijd met een officiële bron. Wanneer een tool iets niet goed in de browser kan doen, laten we het liever weg dan het te faken.',
      ],
    },
    {
      heading: 'Toegankelijkheid',
      body: [
        'We streven naar met het toetsenbord bruikbare bediening, leesbaar contrast in lichte en donkere thema’s, en correcte taal/richting-markup voor Urdu en andere talen van rechts naar links. Als iets moeilijk te gebruiken is met ondersteunende technologie, vertel het ons via de contactpagina en we behandelen het als een bug.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Gratis te gebruiken',
      body: [
        'ToolKoraHub-tools zijn gratis voor persoonlijk en commercieel werk, zonder account. De bestanden en documenten die je met de tools maakt zijn van jou.',
      ],
    },
    {
      heading: 'Geleverd zoals het is',
      body: [
        'Tools worden geleverd "zoals ze zijn", zonder garantie van welke aard dan ook. We werken eraan ze nauwkeurig en beschikbaar te houden, maar we kunnen niet garanderen dat elk resultaat foutloos is of dat de site altijd bereikbaar is. Bewaar je eigen kopie van belangrijke originele bestanden voordat je ze bewerkt.',
      ],
    },
    {
      heading: 'Rekenmachines en schattingen',
      body: [
        'Rekenmachine-resultaten — inclusief belasting-, zakat-, elektriciteitsrekening-, lening-, gezondheids- en aggregaat-rekenmachines — zijn schattingen op basis van de waarden die je invoert en de regels die in elke tool zijn ingebouwd. Tarieven en officiële regels veranderen. Bevestig voor een beslissing over geld, gezondheid, recht of toelating het cijfer bij de officiële autoriteit of een gekwalificeerde professional voordat je erop handelt.',
      ],
    },
    {
      heading: 'Jouw verantwoordelijkheid',
      body: [
        'Verwerk alleen bestanden en inhoud die je het recht hebt te gebruiken. Gebruik de tools niet om de wet te overtreden, rechten van anderen te schenden, of te proberen de site te verstoren of ongeautoriseerde toegang tot de site of het beheergedeelte te krijgen.',
      ],
    },
    {
      heading: 'Handtekeningen en documenten',
      body: [
        'Een PDF bewerken (samenvoegen, splitsen, annoteren) kan bestaande digitale handtekeningen ongeldig maken en kan bladwijzers, formuliervelden of bijlagen verwijderen. Controleer de uitkomst voordat je haar ergens officieel indient.',
      ],
    },
    {
      heading: 'Wijzigingen',
      body: [
        'Tools en deze voorwaarden kunnen veranderen naarmate de site beter wordt. De huidige versie op deze pagina geldt.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Neem contact op',
      body: [
        `Zainab Fatima beheert ToolKoraHub. E-mail: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Bugrapporten zijn het nuttigst wanneer ze de tool noemen, je apparaat/browser, en wat je verwachtte tegenover wat er gebeurde. Mail nooit wachtwoorden, OTP’s, CNIC-nummers of privédocumenten — we hebben ze niet nodig om een tool te repareren.',
      ],
    },
    {
      heading: 'Toolverzoeken',
      body: [
        'Als een tool die je nodig hebt ontbreekt, vertel ons welke klus hij moet doen. Verzoeken die veel mensen helpen, vooral Urdu- en Pakistan-formuliergerelateerde taken, gaan vooraan in de rij.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Geen gebruikersuploads gehost',
      body: [
        'ToolKoraHub-tools verwerken bestanden in de browser van de bezoeker. We hosten, bewaren of publiceren geen bestanden die gebruikers uploaden, dus er is geen gebruikersinhoud op onze servers om te verwijderen.',
      ],
    },
    {
      heading: 'Een kwestie melden',
      body: [
        `Als je gelooft dat materiaal op deze site zelf (tekst, afbeeldingen of code) je auteursrecht schendt, mail ${TRUST_CONTACT_EMAIL} met: je naam en contact, identificatie van het werk, de exacte pagina-URL, en een verklaring dat je te goeder trouw gelooft dat het gebruik ongeautoriseerd is. We zullen het bekijken en antwoorden, en materiaal verwijderen of corrigeren waar de claim terecht is.`,
        'De naam, het logo en de site-inhoud van ToolKoraHub behoren toe aan Zainab Fatima tenzij anders vermeld. Opensource-bibliotheken die de site gebruikt blijven onder hun eigen licenties.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'De controle van 1 minuut',
      body: [
        'Open een bestandstool, bijvoorbeeld PDF’s samenvoegen of Afbeelding comprimeren. Druk op F12 (of rechtsklik, Inspecteren) en open het tabblad Netwerk. Maak het leeg, kies dan een bestand en voer de tool uit.',
        'Je ziet de pagina-, lettertype- en analyticsverzoeken die de site laadden, maar geen verzoek dat je bestand draagt. Het resultaat wordt in de pagina gemaakt en vanuit je eigen browser gedownload.',
        'Sterkere controle: laad de tool één keer, zet de vliegtuigmodus aan en voer haar opnieuw uit. Tools die geen live gegevens nodig hebben blijven werken omdat het werk lokaal is. Valutatools zijn de uitzondering: ze halen openbare wisselkoersen op, nooit je bedrag.',
      ],
    },
    {
      heading: 'Wat er nog meer je apparaat verlaat',
      body: [
        'De eerlijke lijst: Google Analytics (totale bezoeken), Google Fonts, wisselkoersverzoeken en normale hostingverzoekgegevens. Ze worden allemaal genoemd in het Privacybeleid. Je bestandsinhoud en tooltekst maken geen deel uit van een ervan.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Veelvoorkomende eisen',
      body: [
        'Online formulieren in Pakistan vragen meestal een kleine JPG-foto. Veelvoorkomende limieten die mensen tegenkomen: PPSC-aanvragen onder ongeveer 25KB, FPSC onder ongeveer 30KB, paspoort/DGIP-foto’s ongeveer 35x45mm en onder ongeveer 20KB, NADRA-stijl ID-foto’s ongeveer 350x467 pixels, en handtekeningen ongeveer 10-20KB.',
        'Deze limieten veranderen en elk portaal is de eindautoriteit. Lees altijd het formaat dat op het formulier staat dat je invult, en maak de foto dan op exact die KB.',
      ],
    },
    {
      heading: 'Doe het in een minuut',
      body: [
        'Open de Formulierfoto-hub, kies de exacte-KB-tool voor je limiet (20KB, 50KB, 100KB), kies je foto en download het resultaat. De foto wordt in je browser verwerkt en niet geüpload, wat telt voor CNIC- en paspoortafbeeldingen.',
        'Tips: gebruik een eenvoudige achtergrond, kijk recht in de camera, vermijd schaduwen en filters, en controleer het gedownloade bestandsformaat voordat je indient. Als het portaal het afwijst, probeer dan het volgende lagere KB-formaat.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Begin hier',
      body: [
        'Voor essays en opdrachten telt de Woordenteller Urdu-woorden en -tekens terwijl je typt. De omzetter van Roman Urdu naar Urdu verandert Roman Urdu-tekst in Urdu-schrift. Het Urdu-typbord geeft een Urdu-toetsenbord op het scherm wanneer je apparaat er geen heeft.',
        'Voor formulieren en cheques schrijft Roepies in woorden (Urdu) een bedrag in Urdu-woorden. De Hijri-kalenderomzetter zet Hijri- en Gregoriaanse datums om. De zakat-, elektriciteitsrekening- en PTA-mobiele belastingrekenmachines dekken veelvoorkomende Pakistan-berekeningen.',
        'Alles is gratis, zonder inloggen, en je tekst blijft in je browser. Zet de sitetaal op Urdu voor een volledige interface van rechts naar links.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Schijven: de prijs stijgt in stappen',
      body: [
        'Residentiële elektriciteit in Pakistan wordt in schijven gerekend: het eerste blok eenheden (bijvoorbeeld tot 100) heeft één prijs per eenheid, het volgende blok (101-200) is hoger, dan zijn 201-300, 301-400 en hoger nog hoger. Omdat de laatste eenheden meer kosten, verdubbelt het verdubbelen van je eenheden de energiekosten meer dan.',
        'Bovenop de energiekosten komen vaste kosten, aanpassing van de brandstofprijs, kwartaaltariefaanpassing, elektriciteitsheffing, GST en andere heffingen. Deze veranderen per maand en bedrijf (LESCO, K-Electric, IESCO, MEPCO en andere), dus twee huizen met dezelfde eenheden kunnen verschillende rekeningen krijgen.',
      ],
    },
    {
      heading: 'Beschermd vs onbeschermd: de lijn van 200 eenheden',
      body: [
        'Consumenten die meerdere opeenvolgende maanden op of onder 200 eenheden blijven, worden als beschermd behandeld en tegen lagere tarieven gerekend. Ga boven 200 en je kunt die status verliezen, zodat de volgende rekening tegen onbeschermde tarieven wordt gerekend — dit is de sprong die mensen opmerken wanneer 201 eenheden veel meer kosten dan 199.',
        'Praktische besparing volgt de structuur: houd het maandelijkse verbruik onder de schijfgrens waar je dichtbij zit, verplaats zware lasten (strijkijzer, waterpomp, airconditioning) uit dezelfde factureringsperiode als je kunt, en lees je meter dicht bij de opnamedatum zodat een geschatte opname je niet over een grens duwt.',
      ],
    },
    {
      heading: 'Schatten voordat de rekening komt',
      body: [
        'Gebruik de Elektriciteitsrekeningrekenmachine Pakistan op ToolKoraHub: voer je eenheden in om een op schijven gebaseerde schatting te zien en te begrijpen in welke schijf je zit. Het is een schatting om te plannen — de rekenmachine gebruikt het huishoudtarief S.R.O. 279(I)/2026 (12 feb 2026, laatst geverifieerd 2026-12-27), NEPRA en de overheid veranderen tarieven, en het te betalen bedrag is altijd wat op je officiële rekening staat.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'De drie vragen',
      body: [
        'Een zakatberekening beantwoordt drie vragen: (1) Wat is mijn zakatplichtige vermogen? (2) Bereikt het de nisab? (3) Is er een maanjaar verstreken terwijl het op of boven de nisab bleef? Als ja op alles, is zakat 2,5% van het nettobedrag.',
        'Zakatplichtig vermogen omvat meestal contant geld, banksaldi, goud, zilver, handelswaar/voorraad aangehouden voor verkoop, en geld dat je verschuldigd is en waarvan je verwacht het terug te krijgen. Je huis, auto en persoonlijke bezittingen zijn niet inbegrepen. Vervallen schulden worden afgetrokken.',
      ],
    },
    {
      heading: 'Nisab: de goud- of zilvermaat',
      body: [
        'De nisab-drempel wordt meestal gemeten als de waarde van 87,48 gram goud of 612,36 gram zilver. Omdat zilver goedkoper is, is de zilver-nisab veel lager, en veel geleerden adviseren die te gebruiken zodat meer vermogen wordt gezuiverd en meer behoeftigen worden bereikt; anderen gebruiken de goudmaat. Deze keuze verandert of zakat verschuldigd is voor kleinere bedragen, dus volg de leiding die je vertrouwt.',
        'Waardeer goud en zilver tegen de marktkoers van vandaag op je zakatdatum. Voor sieraden verschilt de praktijk tussen rechtsscholen, vooral voor stukken die regelmatig persoonlijk worden gedragen.',
      ],
    },
    {
      heading: 'Uitgewerkt voorbeeld en tool',
      body: [
        'Voorbeeld: contant en bank Rs 400.000, goud ter waarde van Rs 600.000, handelswaar Rs 200.000, vervallen schulden Rs 100.000. Netto = Rs 1.100.000. Als dat boven je nisab is, zakat = 2,5% van 1.100.000 = Rs 27.500.',
        'De Zakat-rekenmachine Pakistan op ToolKoraHub doet deze rekenkunde voor je in je browser. Het is een rekenmachine, geen fatwa: bevestig voor pensioenen, waardering van bedrijfsvoorraad of gezamenlijk familievermogen met een gekwalificeerde geleerde.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Eerst volgorde, dan formaat',
      body: [
        'Portalen vragen meestal één PDF met meerdere documenten. Zet ze in de volgorde die de advertentie noemt (meestal CNIC, fotopagina, onderwijscertificaten, ervaring), voeg ze samen, en comprimeer pas daarna. Eerst elk bestand apart comprimeren verspilt kwaliteit en maakt het eindformaat onvoorspelbaar.',
        'Gebruik PDF’s samenvoegen op ToolKoraHub, open dan het samengevoegde bestand en controleer dat elke pagina aanwezig, recht en leesbaar is voordat je het verkleint.',
      ],
    },
    {
      heading: 'Exacte KB-limieten',
      body: [
        'Als het portaal onder 500KB zegt, mik dan een beetje onder de limiet, niet exact erop, omdat portalen kilobytes iets anders meten. Exacte-formaattools (PDF comprimeren tot 100KB, 200KB, 500KB, 1MB) zoeken automatisch naar kwaliteit. Gescande pagina’s comprimeren minder dan tekst-PDF’s; een wazige scan die tot 100KB wordt geforceerd kan onleesbaar worden en de aanvraag laten afwijzen, dus scan opnieuw in goed licht in plaats van een slechte scan te pletten.',
        'Exacte-formaatcompressie kan pagina’s rasteriseren, wat selecteerbare tekst en geldigheid van digitale handtekeningen verwijdert. Bewaar je originele samengevoegde PDF; dien alleen de gecomprimeerde kopie in.',
      ],
    },
    {
      heading: 'Laatste controle voor indienen',
      body: [
        'Open het exacte bestand dat je gaat uploaden. Controleer de eerste en laatste pagina, zoom de kleinste tekst op 100%, bevestig dat de bestandsnaam eenvoudig is (je naam en het document, geen speciale tekens), en bewaar een kopie van wat je indiende met de datum.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'De vaste verhouding',
      body: [
        'De verhouding tussen de eenheden verandert niet: 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla, en 1 murabba (vierkant) = 25 acre in het grootste deel van Punjab. Dus 10 marla is een halve kanal, en 2 kanal is een kwart acre.',
      ],
    },
    {
      heading: 'Welke marla? 272,25 of 225 vierkante voet',
      body: [
        'De standaard-marla die in inkomstenregisters wordt gebruikt is 272,25 vierkante voet (30,25 vierkante yard), dus 1 kanal = 5.445 vierkante voet en 1 acre = 43.560 vierkante voet. Sommige woningbouwregelingen en oudere stadspercelen gebruiken een marla van 225 vierkante voet (25 vierkante yard), dus hun kanal is 4.500 vierkante voet. Het verschil is ongeveer 17%, genoeg om een prijsonderhandeling te veranderen, dus vraag altijd welke marla verkoper en registratie gebruiken en bevestig met het fard/registratiedocument.',
      ],
    },
    {
      heading: 'Uitgewerkte voorbeelden',
      body: [
        'Een perceel van 5 marla tegen de standaard-marla is 5 x 272,25 = 1.361,25 vierkante voet. Een perceel van 1 kanal is 20 marla = 5.445 vierkante voet. Land van 3 kanal 10 marla is 70 marla, wat 70/160 = 0,4375 acre is.',
        'De Marla Kanal Acre-omzetter op ToolKoraHub doet deze rekenkunde direct. Hij zet eenheden om; hij verifieert geen eigendom, grenzen of de marla-standaard op een bepaalde registratie.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Schijven gelden voor het jaarsalaris',
      body: [
        'Salarisbelasting wordt berekend over het totale belastbare jaarsalaris, niet maand voor maand. Elke schijf belast alleen het inkomen erin: de eerste schijf kan tegen 0% worden belast, de volgende tegen een klein percentage, en hogere schijven tegen hogere tarieven. Je effectieve tarief is daarom lager dan het tarief van de hoogste schijf dat op je laatste roepie geldt.',
        'Werkgevers schatten je jaarsalaris, berekenen de jaarbelasting en houden ongeveer een twaalfde per maand in. Een bonus, achterstallig loon, een verhoging halverwege het jaar of halverwege het jaar beginnen/stoppen verandert de schatting, dus één maand kan een grotere inhouding tonen die het verschil corrigeert.',
      ],
    },
    {
      heading: 'Wat telt, wat belasting verlaagt',
      body: [
        'Basissalaris en de meeste contante toeslagen zijn belastbaar. Sommige toeslagen en voordelen hebben specifieke vrijstellingen of verlaagde behandeling onder de Inkomstenbelastingverordening, en goedgekeurd voorzorgsfonds, pensioen en sommige investerings-/donatiekredieten kunnen de eindverplichting verlagen wanneer correct geclaimd in de aangifte. Filer- versus non-filerstatus beïnvloedt vooral inhoudingspercentages bij veel andere transacties; voor salaris is de schijfberekening de kern.',
      ],
    },
    {
      heading: 'Schatten, dan verifiëren',
      body: [
        'De Salarisbelastingrekenmachine Pakistan op ToolKoraHub schat de maandelijkse inhouding uit je maandsalaris met de salarisschijven FY 2026-27 (Financiële Wet 2026, laatst geverifieerd 2026-12-27). Schijven veranderen in begrotingen, dus behandel het resultaat als planningsschatting en verifieer met je loonstrook en de FBR-schijventabel voor het relevante belastingjaar. Deze gids is algemene informatie, geen belastingadvies voor je specifieke geval.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'De vijf dingen die elke factuur nodig heeft',
      body: [
        'Een professionele factuur bevat: je naam of bedrijfsnaam en contact, de naam van de klant, een uniek factuurnummer, de uitgiftedatum en betaalvervaldatum, en een gespecificeerde lijst van werk met hoeveelheid, tarief en bedrag voor elke regel. Voeg het totaal toe, elke belasting of korting als eigen regel, en duidelijke betaalinstructies (bank, wallet of betaallink). Ontbrekende betaalinstructies zijn de meest voorkomende reden dat betaling voor afgerond werk laat is.',
        'Nummer facturen opeenvolgend (bijvoorbeeld INV-001, INV-002) en hergebruik nooit een nummer, zelfs niet voor een geannuleerde factuur. Opeenvolgende nummers maken je administratie, belastingaangifte en klantopvolging makkelijk te controleren.',
      ],
    },
    {
      heading: 'Vervaldata, aanbetalingen en late betaling',
      body: [
        'Vermeld de vervaldatum als kalenderdatum, niet alleen "Net 30", zodat er geen discussie is over wanneer de klok begon. Voor nieuwe klanten is 50% vooruitbetaling voordat het werk begint normale praktijk voor freelancers in Pakistan en beschermt beide partijen. Als betaling laat is, stuur een beleefde herinnering met de factuur opnieuw bijgevoegd; de meeste late betalingen zijn vergeten, niet geweigerd.',
      ],
    },
    {
      heading: 'Maak haar gratis in je browser',
      body: [
        'De Factuurgenerator-hub op ToolKoraHub verzamelt factuur-, bon- en offertetools die in je browser werken zonder inloggen en zonder uploads, zodat klantnamen en bedragen op je apparaat blijven. Controleer totaal, belastingregel en bankgegevens één keer voor verzending, en bewaar een kopie van elke factuur die je uitgeeft. Deze gids is algemene informatie, geen belasting- of juridisch advies; bevestig de belastingbehandeling voor je inkomen met FBR-leiding of een accountant.',
      ],
    },
  ],
};
