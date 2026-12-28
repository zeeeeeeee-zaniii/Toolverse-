// Italian body sections for the trust + guide pages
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

export const TRUST_SECTIONS_IT: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'La versione breve',
      body: [
        'ToolKoraHub è creato e gestito da Zainab Fatima. Gli strumenti di questo sito funzionano nel tuo browser: quando unisci un PDF, comprimi un’immagine o conti le parole, quel lavoro avviene sul tuo dispositivo e il file o il testo che inserisci non viene caricato sui nostri server.',
        'Questo non significa che il browser non faccia richieste di rete. Caricare qualsiasi sito web, incluso questo, contatta dei server. Le sezioni seguenti nominano ogni terza parte coinvolta, così puoi giudicare da solo invece di fidarti di uno slogan.',
      ],
    },
    {
      heading: 'Che cosa non raccogliamo',
      body: [
        'Non ci sono account utente, quindi non deteniamo nomi, password o profili dei visitatori. Non riceviamo i file o i testi che elabori con gli strumenti, e non vendiamo dati personali a nessuno.',
      ],
    },
    {
      heading: 'Analytics (Google)',
      body: [
        'Usiamo Google Analytics tramite Google Tag Manager per vedere l’uso complessivo — per esempio quante persone visitano e quali strumenti sono popolari — così sappiamo che cosa migliorare. Google può impostare cookie ed elaborare il tuo indirizzo IP e le informazioni sul dispositivo secondo la propria informativa sulla privacy. Gli analytics non ricevono mai il contenuto dei tuoi file né il testo che digiti in uno strumento.',
        'Puoi bloccarli con le impostazioni del browser, un blocco contenuti o gli strumenti di opt-out di Google; ogni strumento continua a funzionare senza di essi.',
      ],
    },
    {
      heading: 'Font (Google Fonts)',
      body: [
        'I font delle pagine sono caricati da Google Fonts, il che significa che il browser contatta i server dei font di Google e Google vede il tuo indirizzo IP per quella richiesta. Nessun input degli strumenti viene inviato con le richieste dei font.',
      ],
    },
    {
      heading: 'Tassi di cambio',
      body: [
        'Gli strumenti di conversione valuta recuperano tassi di cambio pubblici da open.er-api.com. Solo la richiesta dei tassi lascia il tuo dispositivo; gli importi che converti restano nel browser.',
      ],
    },
    {
      heading: 'Archiviazione sul tuo dispositivo',
      body: [
        'Il sito salva piccole preferenze nell’archiviazione locale del browser: la lingua, il tema chiaro/scuro, gli strumenti salvati e usati di recente, e un elenco di strumenti in cache così le pagine si caricano più in fretta e possono funzionare offline dopo la prima visita. Resta sul tuo dispositivo, non ci viene inviato, e puoi cancellarlo in qualsiasi momento nelle impostazioni dei dati del sito del browser.',
      ],
    },
    {
      heading: 'Hosting',
      body: [
        'Il sito è ospitato su Cloudflare Pages. Come qualsiasi host, Cloudflare elabora i dati di base delle richieste (indirizzo IP, tipo di browser, pagina richiesta) per servire le pagine e proteggere dagli abusi, secondo la propria informativa sulla privacy.',
      ],
    },
    {
      heading: 'Bambini',
      body: [
        'ToolKoraHub è un sito di utilità per un pubblico generale e non è rivolto ai bambini. Non raccogliamo consapevolmente informazioni personali dai bambini; non ci sono account e non ci sono caricamenti, quindi non c’è nulla che un bambino possa inviarci.',
      ],
    },
    {
      heading: 'I tuoi diritti e come contattarci',
      body: [
        `Zainab Fatima è la persona responsabile di questo sito. Per qualsiasi domanda sulla privacy, o per chiedere quali dati esistono su di te (in pratica: solo analytics complessivi), scrivi a ${TRUST_CONTACT_EMAIL} o invia un messaggio a @buildwithzainab_ su Instagram. Se questa informativa cambia, la nuova versione sarà pubblicata su questa pagina.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Chi lo crea',
      body: [
        'ToolKoraHub è creato e mantenuto da Zainab Fatima, sviluppatrice di siti web e agenti AI. Puoi vedere il suo lavoro e scriverle su Instagram a @buildwithzainab_.',
      ],
    },
    {
      heading: 'Perché esiste',
      body: [
        'Le attività quotidiane sui file — ridurre una foto per un modulo online, unire PDF, creare una fattura, calcolare la zakat — di solito significano caricare documenti personali sul server di uno sconosciuto, creare un account o sbattere contro un paywall. ToolKoraHub fa invece questi lavori dentro il tuo browser: gratis, senza accesso, e i file restano sul tuo dispositivo.',
        'Mette l’urdu prima, con pieno supporto da destra a sinistra, insieme a inglese e altre lingue, e include strumenti specifici per il Pakistan come le dimensioni foto per moduli NADRA, FPSC e PPSC, i calcolatori di zakat e bolletta elettrica, e la formattazione CNIC.',
      ],
    },
    {
      heading: 'Limiti onesti',
      body: [
        'È un sito giovane, creato in modo indipendente. Alcuni strumenti sono più semplici delle grandi alternative commerciali, alcune versioni linguistiche sono tradotte a macchina e stanno ancora migliorando, e i risultati dei calcolatori sono stime — conferma sempre i numeri importanti con una fonte ufficiale. Quando uno strumento non può fare bene qualcosa nel browser, preferiamo lasciarlo fuori piuttosto che fingere.',
      ],
    },
    {
      heading: 'Accessibilità',
      body: [
        'Puntiamo a controlli utilizzabili da tastiera, contrasto leggibile nei temi chiaro e scuro, e markup corretto di lingua/direzione per l’urdu e le altre lingue da destra a sinistra. Se qualcosa è difficile da usare con tecnologia assistiva, diccelo tramite la pagina dei contatti e lo tratteremo come un bug.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Gratis da usare',
      body: [
        'Gli strumenti di ToolKoraHub sono gratuiti per lavoro personale e commerciale, senza account. I file e i documenti che crei con gli strumenti sono tuoi.',
      ],
    },
    {
      heading: 'Fornito così com’è',
      body: [
        'Gli strumenti sono forniti "così come sono", senza garanzia di alcun tipo. Lavoriamo per mantenerli accurati e disponibili, ma non possiamo garantire che ogni risultato sia privo di errori o che il sito sia sempre raggiungibile. Conserva una tua copia dei file originali importanti prima di modificarli.',
      ],
    },
    {
      heading: 'Calcolatori e stime',
      body: [
        'I risultati dei calcolatori — inclusi calcolatori di tasse, zakat, bolletta elettrica, prestiti, salute e aggregati — sono stime basate sui valori che inserisci e sulle regole integrate in ogni strumento. Tassi e regole ufficiali cambiano. Per una decisione su denaro, salute, legge o ammissioni, conferma il numero con l’autorità ufficiale o un professionista qualificato prima di agire.',
      ],
    },
    {
      heading: 'La tua responsabilità',
      body: [
        'Elabora solo file e contenuti che hai il diritto di usare. Non usare gli strumenti per infrangere la legge, violare i diritti altrui, o cercare di disturbare il sito o ottenere accesso non autorizzato al sito o alla sua area di amministrazione.',
      ],
    },
    {
      heading: 'Firme e documenti',
      body: [
        'Modificare un PDF (unire, dividere, annotare) può invalidare firme digitali esistenti e può rimuovere segnalibri, campi modulo o allegati. Controlla il risultato prima di inviarlo in un luogo ufficiale.',
      ],
    },
    {
      heading: 'Modifiche',
      body: [
        'Gli strumenti e questi termini possono cambiare man mano che il sito migliora. Si applica la versione attuale su questa pagina.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Contattaci',
      body: [
        `Zainab Fatima gestisce ToolKoraHub. Email: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Le segnalazioni di bug sono più utili quando nominano lo strumento, il tuo dispositivo/browser, e che cosa ti aspettavi rispetto a che cosa è successo. Non inviare mai per email password, OTP, numeri CNIC o documenti privati — non ci servono per riparare uno strumento.',
      ],
    },
    {
      heading: 'Richieste di strumenti',
      body: [
        'Se manca uno strumento di cui hai bisogno, dicci quale lavoro dovrebbe fare. Le richieste che aiutano molte persone, soprattutto attività in urdu e legate ai moduli del Pakistan, vanno in testa alla fila.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Nessun caricamento utente ospitato',
      body: [
        'Gli strumenti di ToolKoraHub elaborano i file dentro il browser del visitatore. Non ospitiamo, conserviamo né pubblichiamo file caricati dagli utenti, quindi non c’è contenuto utente sui nostri server da rimuovere.',
      ],
    },
    {
      heading: 'Segnalare un problema',
      body: [
        `Se credi che materiale su questo sito stesso (testo, immagini o codice) violi il tuo copyright, scrivi a ${TRUST_CONTACT_EMAIL} con: il tuo nome e contatto, l’identificazione dell’opera, l’URL esatto della pagina, e una dichiarazione che credi in buona fede che l’uso non sia autorizzato. Esamineremo e risponderemo, e rimuoveremo o correggeremo il materiale dove la rivendicazione è valida.`,
        'Il nome, il logo e il contenuto del sito ToolKoraHub appartengono a Zainab Fatima salvo diversa indicazione. Le librerie open source usate dal sito restano sotto le proprie licenze.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'Il controllo di 1 minuto',
      body: [
        'Apri qualsiasi strumento per file, per esempio Unisci PDF o Comprimi immagini. Premi F12 (o clic destro, Ispeziona) e apri la scheda Rete. Svuotala, poi scegli un file ed esegui lo strumento.',
        'Vedrai le richieste di pagina, font e analytics che hanno caricato il sito, ma nessuna richiesta che trasporta il tuo file. Il risultato è creato nella pagina e scaricato dal tuo browser.',
        'Controllo più forte: carica lo strumento una volta, attiva la modalità aereo ed eseguilo di nuovo. Gli strumenti che non hanno bisogno di dati in tempo reale continuano a funzionare perché il lavoro è locale. Gli strumenti valuta sono l’eccezione: recuperano tassi di cambio pubblici, mai il tuo importo.',
      ],
    },
    {
      heading: 'Che cos’altro lascia il tuo dispositivo',
      body: [
        'L’elenco onesto: Google Analytics (visite complessive), Google Fonts, richieste di tassi di cambio e normali dati di richiesta di hosting. Tutti sono nominati nell’Informativa sulla Privacy. Il contenuto dei tuoi file e il testo degli strumenti non fanno parte di nessuno di essi.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Requisiti comuni',
      body: [
        'I moduli online in Pakistan di solito chiedono una piccola foto JPG. Limiti comuni che le persone incontrano: domande PPSC sotto circa 25KB, FPSC sotto circa 30KB, foto passaporto/DGIP circa 35x45mm e sotto circa 20KB, foto ID stile NADRA circa 350x467 pixel, e firme circa 10-20KB.',
        'Questi limiti cambiano e ogni portale è l’autorità finale. Leggi sempre la dimensione scritta sul modulo che stai compilando, poi crea la foto esattamente a quei KB.',
      ],
    },
    {
      heading: 'Fallo in un minuto',
      body: [
        'Apri il Centro Foto per Moduli, scegli lo strumento KB esatti per il tuo limite (20KB, 50KB, 100KB), scegli la foto e scarica il risultato. La foto è elaborata nel browser e non viene caricata, il che conta per le immagini CNIC e passaporto.',
        'Consigli: usa uno sfondo semplice, guarda dritto nella fotocamera, evita ombre e filtri, e controlla la dimensione del file scaricato prima di inviare. Se il portale lo rifiuta, prova la dimensione KB inferiore successiva.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Inizia qui',
      body: [
        'Per saggi e compiti, il Conta parole conta parole e caratteri urdu mentre scrivi. Il convertitore da urdu romanizzato a urdu trasforma il testo in urdu romanizzato in scrittura urdu. La tastiera urdu fornisce una tastiera urdu su schermo quando il tuo dispositivo non ne ha una.',
        'Per moduli e assegni, Rupie in parole (urdu) scrive un importo in parole urdu. Il convertitore del calendario Hijri converte date Hijri e gregoriane. I calcolatori di zakat, bolletta elettrica e tassa mobile PTA coprono i calcoli comuni del Pakistan.',
        'Tutto è gratuito, senza accesso, e il tuo testo resta nel browser. Cambia la lingua del sito in urdu per un’interfaccia completa da destra a sinistra.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Scaglioni: il prezzo sale a gradini',
      body: [
        'L’elettricità residenziale in Pakistan è addebitata a scaglioni: il primo blocco di unità (per esempio fino a 100) ha un prezzo per unità, il blocco successivo (101-200) è più alto, poi 201-300, 301-400 e oltre sono ancora più alti. Poiché le ultime unità costano di più, raddoppiare le unità più che raddoppia il costo dell’energia.',
        'Sopra il costo dell’energia arrivano costi fissi, adeguamento del prezzo del carburante, adeguamento tariffario trimestrale, imposta sull’elettricità, GST e altri prelievi. Cambiano per mese e compagnia (LESCO, K-Electric, IESCO, MEPCO e altre), quindi due case con le stesse unità possono ricevere bollette diverse.',
      ],
    },
    {
      heading: 'Protetto vs non protetto: la linea delle 200 unità',
      body: [
        'I consumatori che restano a 200 unità o sotto per diversi mesi consecutivi sono trattati come protetti e addebitati a tariffe più basse. Supera 200 e puoi perdere quello status, così la bolletta successiva è addebitata a tariffe non protette — questo è il salto che le persone notano quando 201 unità costano molto più di 199.',
        'Il risparmio pratico segue la struttura: mantieni l’uso mensile sotto il confine di scaglione a cui sei vicino, sposta i carichi pesanti (ferro da stiro, pompa dell’acqua, aria condizionata) fuori dallo stesso periodo di fatturazione se puoi, e leggi il contatore vicino alla data di lettura così una lettura stimata non ti spinge oltre un confine.',
      ],
    },
    {
      heading: 'Stima prima che arrivi la bolletta',
      body: [
        'Usa il Calcolatore Bolletta Elettrica Pakistan su ToolKoraHub: inserisci le tue unità per vedere una stima basata sugli scaglioni e capire in quale scaglione sei. È una stima per pianificare — il calcolatore usa la tariffa domestica S.R.O. 279(I)/2026 (12 feb 2026, ultima verifica 2026-12-27), NEPRA e il governo cambiano le tariffe, e l’importo da pagare è sempre quello stampato sulla bolletta ufficiale.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Le tre domande',
      body: [
        'Un calcolo della zakat risponde a tre domande: (1) Qual è la mia ricchezza soggetta a zakat? (2) Raggiunge il nisab? (3) È passato un anno lunare mentre restava al nisab o sopra? Se sì a tutte, la zakat è il 2,5% dell’importo netto.',
        'La ricchezza soggetta a zakat di solito include contanti, saldi bancari, oro, argento, merci di commercio/scorte detenute per la vendita, e denaro che ti è dovuto e che ti aspetti di recuperare. La tua casa, auto ed effetti personali non sono inclusi. I debiti scaduti si sottraggono.',
      ],
    },
    {
      heading: 'Nisab: la misura dell’oro o dell’argento',
      body: [
        'La soglia nisab è di solito misurata come il valore di 87,48 grammi d’oro o 612,36 grammi d’argento. Poiché l’argento è più economico, il nisab d’argento è molto più basso, e molti studiosi consigliano di usarlo così più ricchezza è purificata e più persone bisognose sono raggiunte; altri usano la misura dell’oro. Questa scelta cambia se la zakat è dovuta per importi più piccoli, quindi segui la guida di cui ti fidi.',
        'Valuta oro e argento al tasso di mercato di oggi alla tua data di zakat. Per i gioielli, la pratica differisce tra scuole di pensiero, soprattutto per pezzi indossati personalmente in modo regolare.',
      ],
    },
    {
      heading: 'Esempio risolto e strumento',
      body: [
        'Esempio: contanti e banca Rs 400.000, oro del valore di Rs 600.000, merci di commercio Rs 200.000, debiti scaduti Rs 100.000. Netto = Rs 1.100.000. Se è sopra il tuo nisab, zakat = 2,5% di 1.100.000 = Rs 27.500.',
        'Il Calcolatore Zakat Pakistan su ToolKoraHub fa questa aritmetica per te nel browser. È un calcolatore, non una fatwa: per pensioni, valutazione delle scorte aziendali o ricchezza familiare congiunta, conferma con uno studioso qualificato.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Prima l’ordine, poi la dimensione',
      body: [
        'I portali di solito chiedono un unico PDF contenente diversi documenti. Mettili nell’ordine elencato dall’annuncio (di solito CNIC, pagina foto, certificati di istruzione, esperienza), uniscili, e solo poi comprimi. Comprimere prima ogni file separatamente spreca qualità e rende imprevedibile la dimensione finale.',
        'Usa Unisci PDF su ToolKoraHub, poi apri il file unito e controlla che ogni pagina ci sia, sia dritta e leggibile prima di ridurlo.',
      ],
    },
    {
      heading: 'Limiti KB esatti',
      body: [
        'Se il portale dice sotto 500KB, punta un po’ sotto il limite, non esattamente su di esso, perché i portali misurano i kilobyte in modo leggermente diverso. Gli strumenti di dimensione esatta (Comprimi PDF a 100KB, 200KB, 500KB, 1MB) cercano automaticamente la qualità. Le pagine scansionate si comprimono meno dei PDF di testo; una scansione sfocata forzata a 100KB può diventare illeggibile e far rifiutare la domanda, quindi riscansiona in buona luce invece di schiacciare una scansione cattiva.',
        'La compressione a dimensione esatta può rasterizzare le pagine, il che rimuove il testo selezionabile e la validità della firma digitale. Conserva il PDF unito originale; invia solo la copia compressa.',
      ],
    },
    {
      heading: 'Controllo finale prima di inviare',
      body: [
        'Apri il file esatto che caricherai. Controlla la prima e l’ultima pagina, ingrandisci il testo più piccolo al 100%, conferma che il nome del file è semplice (il tuo nome e il documento, senza caratteri speciali), e conserva una copia di ciò che hai inviato con la data.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'La relazione fissa',
      body: [
        'La relazione tra le unità non cambia: 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla, e 1 murabba (quadrato) = 25 acre nella maggior parte del Punjab. Quindi 10 marla sono mezzo kanal, e 2 kanal sono un quarto di acre.',
      ],
    },
    {
      heading: 'Quale marla? 272,25 o 225 piedi quadrati',
      body: [
        'La marla standard usata nei registri delle entrate è 272,25 piedi quadrati (30,25 iarde quadrate), quindi 1 kanal = 5.445 piedi quadrati e 1 acre = 43.560 piedi quadrati. Alcuni schemi abitativi e lotti cittadini più vecchi usano una marla da 225 piedi quadrati (25 iarde quadrate), quindi il loro kanal è 4.500 piedi quadrati. La differenza è circa il 17%, abbastanza per cambiare una negoziazione sul prezzo, quindi chiedi sempre quale marla usano venditore e registro e conferma con il documento fard/registro.',
      ],
    },
    {
      heading: 'Esempi risolti',
      body: [
        'Un lotto di 5 marla alla marla standard è 5 x 272,25 = 1.361,25 piedi quadrati. Un lotto di 1 kanal è 20 marla = 5.445 piedi quadrati. Un terreno di 3 kanal 10 marla è 70 marla, cioè 70/160 = 0,4375 acre.',
        'Il Convertitore Marla Kanal Acre su ToolKoraHub fa questa aritmetica all’istante. Converte le unità; non verifica proprietà, confini o lo standard marla su un registro particolare.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Gli scaglioni si applicano allo stipendio annuale',
      body: [
        'L’imposta sullo stipendio è calcolata sullo stipendio annuale imponibile totale, non mese per mese. Ogni scaglione tassa solo il reddito al suo interno: il primo scaglione può essere tassato allo 0%, il successivo a una piccola percentuale, e gli scaglioni più alti a aliquote più alte. La tua aliquota effettiva è quindi più bassa dell’aliquota dello scaglione superiore che si applica alla tua ultima rupia.',
        'I datori di lavoro stimano il tuo stipendio annuale, calcolano l’imposta annuale e trattengono circa un dodicesimo ogni mese. Un bonus, arretrati, un aumento a metà anno o entrare/uscire a metà anno cambia la stima, quindi un mese può mostrare una detrazione più grande che corregge la differenza.',
      ],
    },
    {
      heading: 'Che cosa conta, che cosa riduce l’imposta',
      body: [
        'Lo stipendio base e la maggior parte delle indennità in contanti sono imponibili. Alcune indennità e benefici hanno esenzioni specifiche o trattamento ridotto secondo l’Ordinanza sull’Imposta sul Reddito, e fondo di previdenza approvato, pensione e alcuni crediti per investimenti/donazioni possono ridurre la responsabilità finale quando correttamente rivendicati nella dichiarazione. Lo status di dichiarante rispetto a non dichiarante influisce soprattutto sulle aliquote di trattenuta in molte altre transazioni; per lo stipendio, il calcolo a scaglioni è il nucleo.',
      ],
    },
    {
      heading: 'Stima, poi verifica',
      body: [
        'Il Calcolatore Tasse sullo Stipendio Pakistan su ToolKoraHub stima la trattenuta mensile dal tuo stipendio mensile usando gli scaglioni salariali FY 2026-27 (Legge Finanziaria 2026, ultima verifica 2026-12-27). Gli scaglioni cambiano nei bilanci, quindi tratta il risultato come una stima di pianificazione e verifica con la busta paga e la tabella degli scaglioni FBR per l’anno fiscale pertinente. Questa guida è informazione generale, non consulenza fiscale per il tuo caso particolare.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Le cinque cose che ogni fattura richiede',
      body: [
        'Una fattura professionale contiene: il tuo nome o nome dell’attività e contatto, il nome del cliente, un numero di fattura unico, la data di emissione e la data di scadenza del pagamento, e un elenco dettagliato del lavoro con quantità, tariffa e importo per ogni riga. Aggiungi il totale, qualsiasi tassa o sconto come riga propria, e istruzioni di pagamento chiare (banca, portafoglio o link di pagamento). Le istruzioni di pagamento mancanti sono il motivo più comune per cui il pagamento per lavoro finito è in ritardo.',
        'Numera le fatture in sequenza (per esempio INV-001, INV-002) e non riutilizzare mai un numero, nemmeno per una fattura annullata. I numeri sequenziali rendono facili da controllare registri, dichiarazione fiscale e solleciti ai clienti.',
      ],
    },
    {
      heading: 'Scadenze, acconti e pagamento in ritardo',
      body: [
        'Indica la scadenza come data di calendario, non solo "Net 30", così non c’è discussione su quando è iniziato l’orologio. Per i nuovi clienti, un anticipo del 50% prima che il lavoro inizi è pratica normale per i freelancer in Pakistan e protegge entrambe le parti. Se il pagamento è in ritardo, invia un promemoria cortese con la fattura riallegata; la maggior parte dei pagamenti in ritardo è dimenticanza, non rifiuto.',
      ],
    },
    {
      heading: 'Creala gratis nel browser',
      body: [
        'Il Centro Generatore di Fatture su ToolKoraHub raccoglie strumenti per fatture, ricevute e preventivi che funzionano nel browser senza accesso e senza caricamenti, così nomi dei clienti e importi restano sul tuo dispositivo. Controlla una volta totale, riga delle tasse e dati bancari prima di inviare, e conserva una copia di ogni fattura che emetti. Questa guida è informazione generale, non consulenza fiscale o legale; conferma il trattamento fiscale del tuo reddito con la guida FBR o un commercialista.',
      ],
    },
  ],
};
