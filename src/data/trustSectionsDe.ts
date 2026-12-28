// German body sections for the trust + guide pages (trustPages.ts).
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

export const TRUST_SECTIONS_DE: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'Die Kurzfassung',
      body: [
        'ToolKoraHub wird von Zainab Fatima gebaut und betrieben. Die Tools auf dieser Seite laufen in deinem eigenen Browser: Wenn du ein PDF zusammenführst, ein Foto komprimierst oder Wörter zählst, geschieht diese Arbeit auf deinem Gerät, und die Datei oder der Text, den du eingegeben hast, wird nicht auf unseren Server hochgeladen.',
        'Das heißt nicht, dass dein Browser überhaupt keine Netzwerkanfragen stellt. Jede Website, auch diese, kontaktiert beim Laden Server. Die Abschnitte unten nennen jeden beteiligten Dritten, damit du selbst urteilen kannst, statt einem Slogan zu vertrauen.',
      ],
    },
    {
      heading: 'Was wir nicht erheben',
      body: [
        'Es gibt keine Nutzerkonten, also besitzen wir keine Namen, Passwörter oder Profile von Besuchern. Wir erhalten die Dateien oder Texte nicht, die du mit den Tools verarbeitest, und wir verkaufen niemandem personenbezogene Daten.',
      ],
    },
    {
      heading: 'Analyse (Google)',
      body: [
        'Wir nutzen Google Analytics über den Google Tag Manager, um die Nutzung insgesamt zu sehen — zum Beispiel, wie viele Menschen die Seite besucht haben und welche Tools beliebt sind — damit wir wissen, was wir verbessern sollen. Google kann Cookies setzen und deine IP-Adresse sowie Geräteinformationen nach seiner eigenen Datenschutzerklärung verarbeiten. Die Analyse erhält niemals den Inhalt deiner Dateien oder den Text, den du in ein Tool eingibst.',
        'Du kannst das mit deinen Browsereinstellungen, einem Inhaltsblocker oder Googles eigenen Opt-out-Tools blockieren; jedes Tool funktioniert auch ohne sie weiter.',
      ],
    },
    {
      heading: 'Schriften (Google Fonts)',
      body: [
        'Die Schriften der Seite werden von Google Fonts geladen. Das heißt, dein Browser kontaktiert Googles Schriftserver, und Google sieht bei dieser Anfrage deine IP-Adresse. Mit Schriftanfragen werden keine Tool-Eingaben gesendet.',
      ],
    },
    {
      heading: 'Währungskurse',
      body: [
        'Währungsumrechner rufen öffentliche Wechselkurse von open.er-api.com ab. Nur die Anfrage nach den Kursen verlässt dein Gerät; die Beträge, die du umrechnest, bleiben in deinem Browser.',
      ],
    },
    {
      heading: 'Speicher auf deinem Gerät',
      body: [
        'Die Seite speichert kleine Einstellungen im lokalen Speicher deines Browsers: deine Sprache, das helle/dunkle Design, gespeicherte und zuletzt genutzte Tools sowie eine zwischengespeicherte Tool-Liste, damit Seiten schneller laden und nach dem ersten Besuch offline arbeiten können. Das bleibt auf deinem Gerät, wird nicht an uns gesendet, und du kannst es jederzeit in den Website-Daten-Einstellungen deines Browsers löschen.',
      ],
    },
    {
      heading: 'Hosting',
      body: [
        'Die Seite wird auf Cloudflare Pages gehostet. Wie jeder Hoster verarbeitet Cloudflare grundlegende Anfragedaten (IP-Adresse, Browsertyp, aufgerufene Seite), um Seiten auszuliefern und sich gegen Missbrauch zu schützen, nach seiner eigenen Datenschutzerklärung.',
      ],
    },
    {
      heading: 'Kinder',
      body: [
        'ToolKoraHub ist eine Utility-Seite für ein allgemeines Publikum und richtet sich nicht an Kinder. Wir erheben wissentlich keine personenbezogenen Informationen von Kindern; ohne Konten und ohne Uploads gibt es nichts, was ein Kind uns übermitteln könnte.',
      ],
    },
    {
      heading: 'Deine Rechte und Kontakt',
      body: [
        `Zainab Fatima ist die für diese Seite verantwortliche Person. Bei jeder Datenschutzfrage, oder um zu fragen, welche Daten es über dich gibt (in der Praxis: nur aggregierte Analyse), schreibe an ${TRUST_CONTACT_EMAIL} oder sende eine Nachricht an @buildwithzainab_ auf Instagram. Ändert sich diese Erklärung, wird die neue Version auf dieser Seite veröffentlicht.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Wer das baut',
      body: [
        'ToolKoraHub wird von Zainab Fatima gebaut und gepflegt, einer Entwicklerin für Websites und KI-Agenten. Du kannst ihre Arbeit sehen und ihr auf Instagram unter @buildwithzainab_ schreiben.',
      ],
    },
    {
      heading: 'Warum es existiert',
      body: [
        'Alltägliche Datei-Aufgaben — ein Foto für ein Online-Formular verkleinern, PDFs zusammenführen, eine Rechnung erstellen, Zakat berechnen — bedeuten sonst meist, persönliche Dokumente auf den Server eines Fremden hochzuladen, ein Konto anzulegen oder an eine Bezahlschranke zu stoßen. ToolKoraHub erledigt diese Arbeiten stattdessen in deinem Browser: kostenlos, ohne Anmeldung, und deine Dateien bleiben auf deinem Gerät.',
        'Urdu steht an erster Stelle, mit vollständiger Unterstützung für Rechts-nach-links-Schrift, neben Englisch und anderen Sprachen. Dazu kommen pakistan-spezifische Tools wie Formularfoto-Größen für NADRA, FPSC und PPSC, Zakat- und Stromrechnungs-Rechner sowie CNIC-Formatierung.',
      ],
    },
    {
      heading: 'Ehrliche Grenzen',
      body: [
        'Das ist eine junge, unabhängig gebaute Seite. Manche Tools sind einfacher als die großen kommerziellen Alternativen, manche Sprachversionen sind maschinell übersetzt und werden noch besser, und Ergebnisse von Rechnern sind Schätzungen — bestätige wichtige Zahlen immer bei der offiziellen Quelle. Wenn ein Tool etwas im Browser nicht richtig kann, lassen wir es lieber weg, als es vorzutäuschen.',
      ],
    },
    {
      heading: 'Barrierefreiheit',
      body: [
        'Wir streben per Tastatur bedienbare Steuerelemente an, gut lesbaren Kontrast in hellem und dunklem Design und korrekte Sprach-/Richtungsangaben für Urdu und andere Rechts-nach-links-Sprachen. Wenn etwas mit Hilfstechnologie schwer zu nutzen ist, sage es uns über die Kontaktseite, und wir behandeln es als Fehler.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Kostenlose Nutzung',
      body: [
        'Die Tools von ToolKoraHub sind für private und kommerzielle Arbeit kostenlos nutzbar, ohne Konto. Dateien und Dokumente, die du mit den Tools erstellst, gehören dir.',
      ],
    },
    {
      heading: 'Wie besehen bereitgestellt',
      body: [
        'Die Tools werden „wie besehen“ bereitgestellt, ohne Garantie irgendeiner Art. Wir arbeiten daran, sie korrekt und verfügbar zu halten, können aber nicht garantieren, dass jedes Ergebnis fehlerfrei ist oder die Seite immer erreichbar ist. Behalte deine eigenen Kopien wichtiger Originaldateien, bevor du sie bearbeitest.',
      ],
    },
    {
      heading: 'Rechner und Schätzungen',
      body: [
        'Rechnerergebnisse — darunter Steuer, Zakat, Stromrechnung, Kredit, Gesundheit und Zulassungsdurchschnitte — sind Schätzungen auf Basis der Werte, die du eingibst, und der Regeln, die in jedes Tool eingebaut sind. Sätze und offizielle Regeln ändern sich. Bestätige die Zahl bei Entscheidungen zu Geld, Gesundheit, Recht oder Zulassung bei der offiziellen Stelle oder einem qualifizierten Profi, bevor du danach handelst.',
      ],
    },
    {
      heading: 'Deine Verantwortung',
      body: [
        'Verarbeite nur Dateien und Inhalte, die du nutzen darfst. Nutze die Tools nicht, um das Gesetz zu brechen, die Rechte anderer zu verletzen oder zu versuchen, die Seite oder ihren Admin-Bereich zu stören oder unbefugt darauf zuzugreifen.',
      ],
    },
    {
      heading: 'Signaturen und Dokumente',
      body: [
        'Das Bearbeiten eines PDFs (Zusammenführen, Teilen, Anmerken) kann vorhandene digitale Signaturen ungültig machen und Lesezeichen, Formularfelder oder Anhänge entfernen. Prüfe das Ergebnis, bevor du es irgendwo Offiziellem einreichst.',
      ],
    },
    {
      heading: 'Änderungen',
      body: [
        'Tools und diese Bedingungen können sich ändern, während die Seite besser wird. Die aktuelle Version auf dieser Seite ist die geltende.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Kontakt aufnehmen',
      body: [
        `ToolKoraHub wird von Zainab Fatima betrieben. E-Mail: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Fehlerberichte sind am nützlichsten mit dem Namen des Tools, deinem Gerät/Browser und dem, was du erwartet hast, gegenüber dem, was passiert ist. Sende bitte niemals Passwörter, OTPs, CNIC-Nummern oder private Dokumente per E-Mail — wir brauchen sie nie, um ein Tool zu reparieren.',
      ],
    },
    {
      heading: 'Tool-Wünsche',
      body: [
        'Fehlt ein Tool, das du brauchst, sage, welche Arbeit es erledigen soll. Wünsche, die vielen Menschen helfen, besonders Urdu- und Pakistan-Formular-Aufgaben, kommen an den Anfang der Warteschlange.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Es werden keine Nutzer-Uploads gehostet',
      body: [
        'Die Tools von ToolKoraHub verarbeiten Dateien im Browser des Besuchers. Wir hosten, speichern oder veröffentlichen keine von Nutzern hochgeladenen Dateien; es gibt also keine Nutzerinhalte auf unseren Servern, die entfernt werden könnten.',
      ],
    },
    {
      heading: 'Ein Anliegen melden',
      body: [
        `Glaubst du, dass Material auf dieser Seite selbst (Text, Bilder oder Code) dein Urheberrecht verletzt, schreibe an ${TRUST_CONTACT_EMAIL} mit: deinem Namen und Kontakt, der Bezeichnung des Werks, der genauen Seiten-URL und einer Erklärung, dass du in gutem Glauben annimmst, die Nutzung sei nicht autorisiert. Wir prüfen und antworten und entfernen oder korrigieren Material, wo der Anspruch berechtigt ist.`,
        'Der Name ToolKoraHub, das Logo und die Seiteninhalte gehören Zainab Fatima, sofern nicht anders angegeben. Open-Source-Bibliotheken, die die Seite nutzt, bleiben unter ihren eigenen Lizenzen.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'Die 1-Minuten-Prüfung',
      body: [
        'Öffne ein beliebiges Datei-Tool, zum Beispiel den PDF-Merger oder den Bildkompressor. Drücke F12 (oder Rechtsklick, Untersuchen) und öffne den Tab Netzwerk. Leere ihn, wähle dann eine Datei und führe das Tool aus.',
        'Du siehst die Seite, Schriften und Analyseanfragen, die die Seite geladen haben, aber keine Anfrage, die deine Datei trägt. Das Ergebnis wird in der Seite erstellt und aus deinem eigenen Browser heruntergeladen.',
        'Stärkere Prüfung: Lade das Tool einmal, schalte den Flugmodus ein und führe es erneut aus. Tools, die keine Live-Daten brauchen, arbeiten weiter, weil die Arbeit lokal ist. Währungs-Tools sind die Ausnahme: Sie rufen öffentliche Wechselkurse ab, niemals deine Beträge.',
      ],
    },
    {
      heading: 'Was dein Gerät trotzdem verlässt',
      body: [
        'Ehrliche Liste: Google Analytics (aggregierte Besuche), Google Fonts, Wechselkursanfragen und normale Hosting-Anfragedaten. All das ist in der Datenschutzerklärung benannt. Der Inhalt deiner Dateien und dein Tool-Text sind kein Teil davon.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Übliche Anforderungen',
      body: [
        'Online-Formulare in Pakistan verlangen üblicherweise ein kleines JPG-Foto. Typische Grenzen, denen Menschen begegnen: PPSC-Bewerbungen unter etwa 25KB, FPSC unter etwa 30KB, Pass-/DGIP-Fotos um 35x45mm und unter etwa 20KB, Ausweisfotos im NADRA-Stil um 350x467 Pixel und Unterschriften um 10-20KB.',
        'Diese Grenzen ändern sich, und jedes Portal ist die letzte Instanz. Lies immer die Größe, die auf dem Formular steht, das du ausfüllst, und mache das Foto dann auf genau diese KB.',
      ],
    },
    {
      heading: 'In einer Minute gemacht',
      body: [
        'Öffne den Formularfoto-Hub, wähle das Exakt-KB-Tool für deine Grenze (20KB, 50KB, 100KB), wähle dein Foto und lade das Ergebnis herunter. Das Foto wird in deinem Browser verarbeitet und nicht hochgeladen, was bei CNIC- und Passbildern zählt.',
        'Tipps: Nutze einen schlichten Hintergrund, schaue gerade in die Kamera, vermeide Schatten und Filter und prüfe die Dateigröße des Downloads vor dem Absenden. Lehnt das Portal sie ab, versuche die nächstkleinere KB-Größe.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Hier beginnen',
      body: [
        'Für Aufsätze und Aufgaben zählt der Wortzähler Urdu-Wörter und Zeichen, während du tippst. Der Roman-Urdu-zu-Urdu-Konverter verwandelt Roman-Urdu-Text in Urdu-Schrift. Das Urdu-Tippfeld gibt dir eine Urdu-Tastatur auf dem Bildschirm, wenn dein Gerät keine hat.',
        'Für Formulare und Schecks schreibt Rupien in Worten (Urdu) einen Betrag in Urdu-Worten. Der Hidschra-Kalender-Konverter wechselt zwischen Hidschra- und gregorianischen Daten. Zakat-, Stromrechnungs- und PTA-Handy-Steuer-Rechner decken übliche Pakistan-Berechnungen ab.',
        'Alles ist kostenlos, braucht keine Anmeldung, und dein Text bleibt in deinem Browser. Stelle die Seitensprache auf Urdu für eine vollständige Rechts-nach-links-Oberfläche.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Stufen: Der Preis steigt in Schritten',
      body: [
        'Haushaltsstrom in Pakistan wird in Stufen berechnet: Der erste Block an Einheiten (zum Beispiel bis 100) hat einen Preis pro Einheit, der nächste Block (101-200) einen höheren, dann 201-300, 301-400 und darüber noch höher. Weil spätere Einheiten mehr kosten, verdoppelt eine Verdopplung deiner Einheiten die Energiekosten mehr als doppelt.',
        'Zu den Energiekosten kommen Fixkosten, Brennstoffpreisanpassung, vierteljährliche Tarifanpassung, Stromsteuer, GST und andere Abgaben. Diese ändern sich je nach Monat und Gesellschaft (LESCO, K-Electric, IESCO, MEPCO und andere), weshalb zwei Haushalte mit denselben Einheiten unterschiedliche Rechnungen erhalten können.',
      ],
    },
    {
      heading: 'Geschützt oder ungeschützt: Die 200-Einheiten-Linie',
      body: [
        'Verbraucher, die mehrere Monate hintereinander bei 200 Einheiten oder darunter bleiben, gelten als geschützt und zahlen niedrigere Sätze. Überschreitest du 200, kannst du diesen Status verlieren, sodass die nächste Rechnung zu ungeschützten Sätzen berechnet wird — das ist der Sprung, den Menschen bemerken, wenn 201 Einheiten weit mehr kosten als 199.',
        'Praktisches Sparen folgt aus der Struktur: Halte den monatlichen Verbrauch unter der Stufengrenze, in deren Nähe du bist, verlagere schwere Lasten (Bügeleisen, Wasserpumpe, Klimaanlage) wenn möglich aus demselben Abrechnungszeitraum und lies deinen Zähler nahe am Ablesedatum ab, damit eine geschätzte Ablesung dich nicht über eine Grenze drückt.',
      ],
    },
    {
      heading: 'Schätzen, bevor die Rechnung kommt',
      body: [
        'Nutze den Stromrechnungs-Rechner Pakistan auf ToolKoraHub: Gib deine Einheiten ein, um die stufenbasierte Schätzung zu sehen und zu verstehen, in welche Stufe du fällst. Es ist eine Schätzung für die Planung — der Rechner nutzt den Haushaltstarif S.R.O. 279(I)/2026 (12. Feb. 2026, zuletzt geprüft 2026-12-27), Tarife werden von NEPRA und der Regierung überarbeitet, und der zu zahlende Betrag ist immer der auf deiner offiziellen Rechnung gedruckte.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Die drei Fragen',
      body: [
        'Die Zakat-Berechnung beantwortet drei Fragen: (1) Was ist mein zakatpflichtiges Vermögen? (2) Erreicht es den Nisab? (3) Ist ein Mondjahr vergangen, während es am oder über dem Nisab blieb? Wenn alles mit Ja beantwortet wird, beträgt die Zakat 2,5 % des Nettobetrags.',
        'Zakatpflichtiges Vermögen umfasst normalerweise Bargeld, Bankguthaben, Gold, Silber, Handelswaren/Lager für den Verkauf und Geld, das dir geschuldet wird und das du voraussichtlich zurückerhältst. Dein Zuhause, Auto und persönliche Gegenstände sind nicht enthalten. Fällige Schulden werden abgezogen.',
      ],
    },
    {
      heading: 'Nisab: Gold- oder Silbermaß',
      body: [
        'Die Nisab-Schwelle wird üblicherweise als Wert von 87,48 Gramm Gold oder 612,36 Gramm Silber gemessen. Weil Silber günstiger ist, ist der Silber-Nisab viel niedriger, und viele Gelehrte raten, ihn zu nutzen, damit mehr Vermögen gereinigt wird und mehr bei Bedürftigen ankommt; andere nutzen das Goldmaß. Diese Wahl ändert, ob für kleinere Beträge überhaupt Zakat fällig ist; folge also der Anleitung, der du vertraust.',
        'Bewerte Gold und Silber zum heutigen Marktpreis an deinem Zakat-Datum. Bei Schmuck unterscheidet sich die Praxis zwischen Rechtsschulen, besonders bei Stücken in regelmäßigem persönlichem Gebrauch.',
      ],
    },
    {
      heading: 'Rechenbeispiel und Tool',
      body: [
        'Beispiel: Bargeld und Bank Rs 400.000, Gold im Wert von Rs 600.000, Handelswaren Rs 200.000, fällige Schulden Rs 100.000. Netto = Rs 1.100.000. Liegt das über deinem Nisab, ist Zakat = 2,5 % von 1.100.000 = Rs 27.500.',
        'Der Zakat-Rechner Pakistan auf ToolKoraHub erledigt diese Rechnung für dich in deinem Browser. Es ist ein Rechner, keine Fatwa: Bestätige bei Renten, Bewertung von Geschäftslager oder gemeinsamem Familienvermögen bei einem qualifizierten Gelehrten.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Zuerst die Reihenfolge, dann die Größe',
      body: [
        'Portale verlangen üblicherweise ein PDF mit mehreren Dokumenten. Bringe sie in die Reihenfolge, die die Anzeige auflistet (typischerweise CNIC, Fotoseite, Bildungszertifikate, Erfahrung), führe sie zusammen und komprimiere erst dann. Jede Datei zuerst einzeln zu komprimieren verschwendet Qualität und macht die Endgröße unvorhersehbar.',
        'Nutze den PDF-Merger auf ToolKoraHub, öffne dann die zusammengeführte Datei und prüfe, dass jede Seite vorhanden, aufrecht und lesbar ist, bevor du sie verkleinerst.',
      ],
    },
    {
      heading: 'Exakte KB-Grenzen',
      body: [
        'Sagt das Portal unter 500KB, ziele ein wenig unter die Grenze, nicht genau auf sie, weil Portale Kilobytes leicht unterschiedlich messen. Die Exakt-Größen-Tools (PDF auf 100KB, 200KB, 500KB, 1MB komprimieren) suchen die Qualität automatisch. Gescannte Seiten komprimieren weit weniger als Text-PDFs; ein unscharfer Scan, auf 100KB gezwungen, kann unlesbar werden und die Bewerbung ablehnen lassen; scanne also bei gutem Licht neu, statt einen schlechten Scan zu zerquetschen.',
        'Exakt-Größen-Kompression kann Seiten rastern, was auswählbaren Text und die Gültigkeit digitaler Signaturen entfernt. Behalte dein originales zusammengeführtes PDF; reiche nur die komprimierte Kopie ein.',
      ],
    },
    {
      heading: 'Letzte Prüfung vor dem Absenden',
      body: [
        'Öffne die genaue Datei, die du hochladen wirst. Prüfe die erste und letzte Seite, zoome bei kleinstem Text auf 100 %, bestätige, dass der Dateiname schlicht ist (dein Name und Dokument, keine Sonderzeichen), und behalte eine Kopie dessen, was du eingereicht hast, mit dem Datum.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Die festen Beziehungen',
      body: [
        'Die Beziehungen zwischen den Einheiten ändern sich nicht: 1 Kanal = 20 Marla, 1 Acre = 8 Kanal = 160 Marla und 1 Murabba (Quadrat) = 25 Acre in den meisten Teilen des Punjab. Also sind 10 Marla ein halber Kanal und 2 Kanal ein Viertel-Acre.',
      ],
    },
    {
      heading: 'Welcher Marla? 272,25 oder 225 Quadratfuß',
      body: [
        'Der Standard-Marla in Grundbuchunterlagen beträgt 272,25 Quadratfuß (30,25 Quadratyard), was 1 Kanal = 5.445 Quadratfuß und 1 Acre = 43.560 Quadratfuß ergibt. Manche Wohnungsbaugesellschaften und ältere Stadtgrundstücke nutzen einen Marla von 225 Quadratfuß (25 Quadratyard), was ihren Kanal zu 4.500 Quadratfuß macht. Der Unterschied beträgt etwa 17 %, genug, um eine Preisverhandlung zu ändern; frage also immer, welchen Marla Verkäufer und Register nutzen, und bestätige es gegen das Fard/Registerdokument.',
      ],
    },
    {
      heading: 'Rechenbeispiele',
      body: [
        'Ein Grundstück von 5 Marla mit dem Standard-Marla beträgt 5 x 272,25 = 1.361,25 Quadratfuß. Ein Grundstück von 1 Kanal beträgt 20 Marla = 5.445 Quadratfuß. Land von 3 Kanal 10 Marla beträgt 70 Marla, also 70/160 = 0,4375 Acre.',
        'Der Marla-Kanal-Acre-Konverter auf ToolKoraHub erledigt diese Rechnung sofort. Er konvertiert Einheiten; er prüft kein Eigentum, keine Grenzen und keinen Marla-Standard in einem bestimmten Register.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Stufen gelten für das Jahresgehalt',
      body: [
        'Die Gehaltsteuer wird auf das gesamte jährliche steuerpflichtige Gehalt berechnet, nicht Monat für Monat. Jede Stufe besteuert nur das Einkommen in ihr: Die erste Stufe kann mit 0 % besteuert werden, die nächste mit einem kleinen Prozentsatz und höhere Stufen mit höheren Sätzen. Dein effektiver Satz ist daher niedriger als der oberste Stufensatz, der für deine letzte Rupie gilt.',
        'Arbeitgeber schätzen dein Jahresgehalt, berechnen die Jahressteuer und behalten ungefähr ein Zwölftel jeden Monat ein. Ein Bonus, Nachzahlungen, eine Erhöhung mitten im Jahr oder Eintritt/Austritt mitten im Jahr ändert die Schätzung, sodass ein Monat einen größeren Abzug zeigen kann, der die Differenz ausgleicht.',
      ],
    },
    {
      heading: 'Was zählt, was die Steuer senkt',
      body: [
        'Grundgehalt und die meisten Barzulagen sind steuerpflichtig. Manche Zulagen und Leistungen haben spezifische Befreiungen oder reduzierte Behandlung nach der Einkommensteuerverordnung, und anerkannte Vorsorgekasse, Rente und bestimmte Investitions-/Spendengutschriften können die endgültige Pflicht senken, wenn sie in der Erklärung ordnungsgemäß geltend gemacht werden. Der Status als Einreicher oder Nicht-Einreicher betrifft hauptsächlich Einbehaltungssätze bei vielen anderen Transaktionen; für Gehalt ist die Stufenberechnung der Kern.',
      ],
    },
    {
      heading: 'Schätzen, dann prüfen',
      body: [
        'Der Pakistan-Gehaltsteuer-Rechner auf ToolKoraHub schätzt den monatlichen Einbehalt aus deinem Monatsgehalt mit den Gehaltstufen des Steuerjahrs 2026-27 (Finanzgesetz 2026, zuletzt geprüft 2026-12-27). Stufen werden in Budgets überarbeitet; behandle das Ergebnis also als Planungsschätzung und prüfe es gegen deine Gehaltsabrechnung und die FBR-Stufentabelle für das betreffende Steuerjahr. Dieser Leitfaden ist allgemeine Information, keine Steuerberatung für deinen konkreten Fall.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Die fünf Dinge, die jede Rechnung braucht',
      body: [
        'Eine professionelle Rechnung enthält: deinen Namen oder Firmennamen und Kontakt, den Kundennamen, eine eindeutige Rechnungsnummer, das Ausstellungsdatum und das Zahlungsfälligkeitsdatum und eine aufgeschlüsselte Liste der Arbeit mit Menge, Satz und Betrag für jede Zeile. Füge die Summe hinzu, jede Steuer oder jeden Rabatt als eigene Zeile und klare Zahlungsanweisungen (Bank, Wallet oder Zahlungslink). Fehlende Zahlungsanweisungen sind der häufigste Grund, warum eine fertige Arbeit spät bezahlt wird.',
        'Nummeriere Rechnungen der Reihe nach (zum Beispiel INV-001, INV-002) und nutze eine Nummer nie wieder, selbst für eine stornierte Rechnung. Fortlaufende Nummern machen deine Unterlagen, Steuererklärung und Kunden-Nachfragen leicht prüfbar.',
      ],
    },
    {
      heading: 'Fälligkeitsdaten, Anzahlungen und verspätete Zahlung',
      body: [
        'Nenne das Fälligkeitsdatum als Kalenderdatum, nicht nur „Net 30“, damit es keinen Streit darüber gibt, wann die Uhr zu laufen begann. Für neue Kunden ist eine Anzahlung von 50 % vor Arbeitsbeginn übliche Praxis für Freelancer in Pakistan und schützt beide Seiten. Ist die Zahlung verspätet, sende eine höfliche Erinnerung mit der Rechnung erneut angehängt; die meisten verspäteten Zahlungen sind Vergessen, nicht Ablehnung.',
      ],
    },
    {
      heading: 'Kostenlos in deinem Browser erstellen',
      body: [
        'Der Rechnungsgenerator-Hub auf ToolKoraHub sammelt Rechnungs-, Quittungs- und Angebotstools, die in deinem Browser ohne Anmeldung und ohne Upload laufen, sodass Kundennamen und Beträge auf deinem Gerät bleiben. Prüfe Summe, Steuerzeile und Bankdaten einmal vor dem Senden und behalte eine Kopie jeder Rechnung, die du ausstellst. Dieser Leitfaden ist allgemeine Information, keine Steuer- oder Rechtsberatung; bestätige die Steuerbehandlung deines Einkommens mit FBR-Anleitung oder einem Buchhalter.',
      ],
    },
  ],
};
