// Polish body sections for the trust + guide pages (trustPages.ts).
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

export const TRUST_SECTIONS_PL: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'Krótka wersja',
      body: [
        'ToolKoraHub został stworzony i jest prowadzony przez Zainab Fatima. Narzędzia na tej stronie działają w Twojej własnej przeglądarce: gdy łączysz PDF, kompresujesz zdjęcie lub liczysz słowa, ta praca odbywa się na Twoim urządzeniu, a plik lub tekst, który wprowadziłeś, nie jest wysyłany na nasz serwer.',
        'Nie oznacza to, że Twoja przeglądarka w ogóle nie wykonuje zapytań sieciowych. Ładowanie każdej strony internetowej, w tym tej, kontaktuje się z serwerami. Poniższe sekcje nazywają każdą zaangażowaną stronę trzecią, abyś mógł ocenić sam, zamiast wierzyć sloganowi.',
      ],
    },
    {
      heading: 'Czego nie zbieramy',
      body: [
        'Nie ma kont użytkowników, więc nie przechowujemy nazw, haseł ani profili odwiedzających. Nie otrzymujemy plików ani tekstu, które przetwarzasz narzędziami, i nie sprzedajemy danych osobowych nikomu.',
      ],
    },
    {
      heading: 'Analityka (Google)',
      body: [
        'Używamy Google Analytics przez Google Tag Manager, aby widzieć łączne użycie — na przykład ile osób odwiedziło stronę i które narzędzia są popularne — aby wiedzieć, co poprawić. Google może ustawiać pliki cookie i przetwarzać Twój adres IP oraz informacje o urządzeniu zgodnie z własną polityką prywatności. Analityka nigdy nie otrzymuje zawartości Twoich plików ani tekstu, który wpisujesz do narzędzia.',
        'Możesz zablokować ją ustawieniami przeglądarki, blokerem treści lub własnymi narzędziami rezygnacji Google; wszystkie narzędzia działają dalej bez niej.',
      ],
    },
    {
      heading: 'Czcionki (Google Fonts)',
      body: [
        'Czcionki strony są ładowane z Google Fonts, co oznacza, że Twoja przeglądarka kontaktuje się z serwerami czcionek Google, a Google widzi Twój adres IP w tym zapytaniu. Żadne dane wprowadzone do narzędzi nie są wysyłane z zapytaniami o czcionki.',
      ],
    },
    {
      heading: 'Kursy walut',
      body: [
        'Narzędzia konwersji walut pobierają publiczne kursy wymiany z open.er-api.com. Z Twojego urządzenia wychodzi tylko zapytanie o kursy; kwoty, które przeliczasz, zostają w Twojej przeglądarce.',
      ],
    },
    {
      heading: 'Pamięć na Twoim urządzeniu',
      body: [
        'Strona zapisuje małe preferencje w pamięci lokalnej Twojej przeglądarki: Twój język, jasny/ciemny motyw, zapisane i ostatnio używane narzędzia oraz buforowaną listę narzędzi, aby strony ładowały się szybciej i mogły działać offline po pierwszej wizycie. Zostaje to na Twoim urządzeniu, nie jest wysyłane do nas i możesz wyczyścić to w każdej chwili w ustawieniach danych stron w przeglądarce.',
      ],
    },
    {
      heading: 'Hosting',
      body: [
        'Strona jest hostowana na Cloudflare Pages. Jak każdy host, Cloudflare przetwarza podstawowe dane zapytania (adres IP, typ przeglądarki, żądaną stronę), aby dostarczać strony i chronić przed nadużyciami, zgodnie z własną polityką prywatności.',
      ],
    },
    {
      heading: 'Dzieci',
      body: [
        'ToolKoraHub jest stroną narzędziową dla szerokiej publiczności i nie jest skierowana do dzieci. Świadomie nie zbieramy danych osobowych dzieci; bez kont i bez wysyłania plików dziecko nie ma nam nic do przekazania.',
      ],
    },
    {
      heading: 'Twoje prawa i kontakt',
      body: [
        `Zainab Fatima jest osobą odpowiedzialną za tę stronę. W każdej sprawie dotyczącej prywatności lub aby zapytać, jakie dane o Tobie istnieją (w praktyce: tylko łączna analityka), napisz na ${TRUST_CONTACT_EMAIL} lub wyślij wiadomość do @buildwithzainab_ na Instagramie. Jeśli ta polityka się zmieni, nowa wersja zostanie opublikowana na tej stronie.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Kto to tworzy',
      body: [
        'ToolKoraHub został stworzony i jest utrzymywany przez Zainab Fatima, programistkę stron internetowych i agentów AI. Możesz zobaczyć jej pracę i napisać do niej na Instagramie: @buildwithzainab_.',
      ],
    },
    {
      heading: 'Dlaczego istnieje',
      body: [
        'Codzienne zadania z plikami — zmniejszenie zdjęcia do formularza online, łączenie PDF, wystawienie faktury, obliczenie zakatu — zwykle oznaczają wysyłanie osobistych dokumentów na serwer nieznajomego, zakładanie konta lub napotkanie paywalla. ToolKoraHub wykonuje te prace w Twojej przeglądarce: za darmo, bez logowania, a Twoje pliki zostają na Twoim urządzeniu.',
        'Stawia urdu na pierwszym miejscu, z pełną obsługą pisma od prawej do lewej, obok angielskiego i innych języków, i zawiera narzędzia specyficzne dla Pakistanu, takie jak rozmiary zdjęć do formularzy NADRA, FPSC i PPSC, kalkulatory zakatu i rachunku za prąd oraz formatowanie CNIC.',
      ],
    },
    {
      heading: 'Uczciwe ograniczenia',
      body: [
        'To młoda strona stworzona niezależnie. Niektóre narzędzia są prostsze niż duże komercyjne alternatywy, niektóre wersje językowe są tłumaczone maszynowo i nadal się poprawiają, a wyniki kalkulatorów są szacunkowe — zawsze potwierdzaj ważne liczby w oficjalnym źródle. Gdy narzędzie nie może czegoś dobrze zrobić w przeglądarce, wolimy je pominąć, niż udawać.',
      ],
    },
    {
      heading: 'Dostępność',
      body: [
        'Dążymy do elementów sterujących obsługiwanych klawiaturą, czytelnego kontrastu w jasnym i ciemnym motywie oraz poprawnego oznaczania języka i kierunku dla urdu i innych języków pisanych od prawej do lewej. Jeśli coś jest trudne w użyciu z technologiami wspomagającymi, powiedz nam na stronie kontaktowej, a potraktujemy to jak błąd.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Darmowe korzystanie',
      body: [
        'Narzędzia ToolKoraHub są darmowe do użytku osobistego i komercyjnego, bez konta. Pliki i dokumenty, które tworzysz narzędziami, należą do Ciebie.',
      ],
    },
    {
      heading: 'Udostępniane w stanie, w jakim są',
      body: [
        'Narzędzia są udostępniane „w stanie, w jakim są”, bez jakiejkolwiek gwarancji. Pracujemy nad tym, aby były dokładne i dostępne, ale nie możemy zagwarantować, że każdy wynik jest bezbłędny lub że strona będzie zawsze osiągalna. Zachowaj własne kopie ważnych oryginalnych plików przed ich edycją.',
      ],
    },
    {
      heading: 'Kalkulatory i szacunki',
      body: [
        'Wyniki kalkulatorów — w tym podatków, zakatu, rachunku za prąd, kredytów, zdrowia i średnich przyjęcia — są szacunkami opartymi na wartościach, które wprowadzasz, i zasadach wbudowanych w każde narzędzie. Stawki i oficjalne zasady się zmieniają. W decyzjach o pieniądzach, zdrowiu, sprawach prawnych lub przyjęciu potwierdź liczbę w oficjalnym urzędzie lub u wykwalifikowanego specjalisty, zanim na jej podstawie zadziałasz.',
      ],
    },
    {
      heading: 'Twoja odpowiedzialność',
      body: [
        'Przetwarzaj tylko pliki i treści, do których masz prawo. Nie używaj narzędzi do łamania prawa, naruszania praw innych osób ani prób zakłócania lub uzyskiwania nieautoryzowanego dostępu do strony lub jej obszaru administracyjnego.',
      ],
    },
    {
      heading: 'Podpisy i dokumenty',
      body: [
        'Edycja PDF (łączenie, dzielenie, dodawanie notatek) może unieważnić istniejące podpisy cyfrowe i może usunąć zakładki, pola formularza lub załączniki. Sprawdź wynik przed wysłaniem go w oficjalne miejsce.',
      ],
    },
    {
      heading: 'Zmiany',
      body: [
        'Narzędzia i te warunki mogą się zmieniać w miarę ulepszania strony. Obowiązuje aktualna wersja na tej stronie.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Skontaktuj się',
      body: [
        `ToolKoraHub jest prowadzony przez Zainab Fatima. E-mail: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Zgłoszenia błędów są najprzydatniejsze z nazwą narzędzia, Twoim urządzeniem/przeglądarką oraz tym, czego oczekiwałeś, a co się stało. Nigdy nie wysyłaj e-mailem haseł, kodów OTP, numerów CNIC ani prywatnych dokumentów — nigdy ich nie potrzebujemy, aby naprawić narzędzie.',
      ],
    },
    {
      heading: 'Prośby o narzędzia',
      body: [
        'Jeśli brakuje narzędzia, którego potrzebujesz, powiedz, jaką pracę ma wykonywać. Prośby, które pomagają wielu osobom, zwłaszcza zadania związane z urdu i pakistańskimi formularzami, trafiają na początek kolejki.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Pliki użytkowników nie są przechowywane',
      body: [
        'Narzędzia ToolKoraHub przetwarzają pliki w przeglądarce odwiedzającego. Nie przechowujemy, nie magazynujemy ani nie publikujemy plików wysyłanych przez użytkowników, więc na naszych serwerach nie ma treści użytkowników do usunięcia.',
      ],
    },
    {
      heading: 'Zgłoszenie problemu',
      body: [
        `Jeśli uważasz, że materiał na tej stronie (tekst, obrazy lub kod) narusza Twoje prawa autorskie, napisz na ${TRUST_CONTACT_EMAIL} podając: swoje imię i kontakt, identyfikację utworu, dokładny adres URL strony oraz oświadczenie, że w dobrej wierze uważasz, iż użycie nie jest autoryzowane. Przejrzymy zgłoszenie, odpowiemy i usuniemy lub poprawimy materiał, gdy roszczenie będzie zasadne.`,
        'Nazwa ToolKoraHub, logo i treść strony należą do Zainab Fatima, chyba że zaznaczono inaczej. Biblioteki open source używane przez stronę pozostają na własnych licencjach.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'Sprawdzenie w 1 minutę',
      body: [
        'Otwórz dowolne narzędzie plikowe, na przykład Łączenie PDF lub Kompresor obrazów. Naciśnij F12 (lub kliknij prawym przyciskiem, Zbadaj) i otwórz kartę Sieć. Wyczyść ją, potem wybierz plik i uruchom narzędzie.',
        'Zobaczysz zapytania o stronę, czcionki i analitykę, które załadowały stronę, ale żadnego zapytania niosącego Twój plik. Wynik powstaje na stronie i jest pobierany z Twojej własnej przeglądarki.',
        'Silniejsze sprawdzenie: załaduj narzędzie raz, włącz tryb samolotowy i uruchom je ponownie. Narzędzia, które nie potrzebują danych na żywo, działają dalej, ponieważ praca jest lokalna. Wyjątkiem są narzędzia walutowe: pobierają publiczne kursy wymiany, nigdy Twoje kwoty.',
      ],
    },
    {
      heading: 'Co nadal opuszcza Twoje urządzenie',
      body: [
        'Uczciwa lista: Google Analytics (łączne wizyty), Google Fonts, zapytania o kursy wymiany i zwykłe dane zapytań hostingu. Wszystko to jest nazwane w Polityce prywatności. Zawartość Twoich plików i tekst narzędzi nie są częścią żadnego z nich.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Typowe wymagania',
      body: [
        'Formularze online w Pakistanie zwykle proszą o małe zdjęcie JPG. Typowe limity, które ludzie spotykają: wnioski PPSC poniżej około 25KB, FPSC poniżej około 30KB, zdjęcia paszportowe/DGIP około 35x45mm i poniżej około 20KB, zdjęcia ID w stylu NADRA około 350x467 pikseli, a podpisy około 10-20KB.',
        'Te limity się zmieniają, a każdy portal jest ostatecznym autorytetem. Zawsze przeczytaj rozmiar napisany na formularzu, który wypełniasz, potem zrób zdjęcie o dokładnie tych KB.',
      ],
    },
    {
      heading: 'Zrób to w minutę',
      body: [
        'Otwórz Centrum zdjęć do formularzy, wybierz narzędzie dokładnych KB dla swojego limitu (20KB, 50KB, 100KB), wybierz zdjęcie i pobierz wynik. Zdjęcie jest przetwarzane w Twojej przeglądarce i nie jest wysyłane, co ma znaczenie dla zdjęć CNIC i paszportowych.',
        'Wskazówki: użyj gładkiego tła, patrz prosto w aparat, unikaj cieni i filtrów oraz sprawdź rozmiar pobranego pliku przed wysłaniem. Jeśli portal je odrzuci, spróbuj następnego niższego rozmiaru KB.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Zacznij tutaj',
      body: [
        'Do esejów i zadań Licznik słów liczy słowa i znaki urdu podczas pisania. Konwerter urdu romanizowanego na urdu zamienia tekst romanizowany na pismo urdu. Panel pisania urdu daje klawiaturę urdu na ekranie, gdy Twoje urządzenie jej nie ma.',
        'Do formularzy i czeków Rupie słownie (urdu) zapisują kwotę słowami urdu. Konwerter kalendarza hidżry przełącza między datami hidżry a gregoriańskimi. Kalkulatory zakatu, rachunku za prąd i podatku PTA od telefonów komórkowych obejmują typowe pakistańskie obliczenia.',
        'Wszystko jest darmowe, nie wymaga logowania, a Twój tekst zostaje w przeglądarce. Przełącz język strony na urdu, aby uzyskać pełny interfejs od prawej do lewej.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Progi: cena rośnie krokami',
      body: [
        'Energia elektryczna dla gospodarstw domowych w Pakistanie jest naliczana w progach: pierwszy blok jednostek (na przykład do 100) ma jedną cenę za jednostkę, następny blok (101-200) wyższą, potem 201-300, 301-400 i powyżej jeszcze wyższą. Ponieważ późniejsze jednostki kosztują więcej, podwojenie jednostek więcej niż podwaja opłatę za energię.',
        'Na opłatę za energię nakładają się opłaty stałe, korekta cen paliwa, kwartalna korekta taryfy, akcyza na energię elektryczną, GST i inne daniny. Zmieniają się one co miesiąc i w zależności od firmy (LESCO, K-Electric, IESCO, MEPCO i inne), dlatego dwa domy o tej samej liczbie jednostek mogą otrzymać różne rachunki.',
      ],
    },
    {
      heading: 'Chroniony i niechroniony: linia 200 jednostek',
      body: [
        'Odbiorcy, którzy przez kilka kolejnych miesięcy pozostają na poziomie 200 jednostek lub poniżej, są traktowani jako chronieni i płacą niższe stawki. Przekrocz 200, a możesz stracić ten status, więc następny rachunek jest naliczany według stawek niechronionych — to jest skok, który ludzie zauważają, gdy 201 jednostek kosztuje znacznie więcej niż 199.',
        'Praktyczna oszczędność wynika ze struktury: trzymaj miesięczne zużycie poniżej progu, do którego jesteś blisko, przesuwaj ciężkie obciążenia (żelazko, pompa wody, klimatyzacja) poza ten sam okres rozliczeniowy, gdy to możliwe, i odczytuj licznik blisko daty odczytu, aby szacunkowy odczyt nie wypchnął Cię poza próg.',
      ],
    },
    {
      heading: 'Oszacuj przed przyjściem rachunku',
      body: [
        'Użyj Kalkulatora rachunku za prąd w Pakistanie w ToolKoraHub: wprowadź jednostki, aby zobaczyć szacunek oparty na progach i zrozumieć, w który próg wpadasz. To szacunek do planowania — kalkulator używa taryfy domowej S.R.O. 279(I)/2026 (12 lutego 2026, ostatnio zweryfikowana 2026-12-27), taryfy są rewidowane przez NEPRA i rząd, a kwota do zapłaty jest zawsze tą wydrukowaną na Twoim oficjalnym rachunku.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Trzy pytania',
      body: [
        'Obliczanie zakatu odpowiada na trzy pytania: (1) Jaki jest mój majątek objęty zakatem? (2) Czy osiąga nisab? (3) Czy minął rok księżycowy, podczas gdy pozostawał na poziomie nisab lub powyżej? Jeśli tak na wszystkie, zakat wynosi 2,5% kwoty netto.',
        'Majątek objęty zakatem zwykle obejmuje gotówkę, salda bankowe, złoto, srebro, towary handlowe/zapasy trzymane na sprzedaż oraz pieniądze należne Ci, które spodziewasz się odzyskać. Twój dom, samochód i rzeczy osobiste nie są wliczane. Długi wymagalne są odejmowane.',
      ],
    },
    {
      heading: 'Nisab: miara złota lub srebra',
      body: [
        'Próg nisab jest zwykle mierzony jako wartość 87,48 gramów złota lub 612,36 gramów srebra. Ponieważ srebro jest tańsze, nisab srebrny jest znacznie niższy i wielu uczonych radzi go używać, aby więcej majątku zostało oczyszczonego i więcej trafiło do potrzebujących; inni używają miary złotej. Ten wybór zmienia, czy zakat jest w ogóle należny przy mniejszych kwotach, więc postępuj zgodnie ze wskazówkami, którym ufasz.',
        'Wyceniaj złoto i srebro według dzisiejszej ceny rynkowej w dniu zakatu. W przypadku biżuterii praktyka różni się między szkołami myślenia, zwłaszcza dla przedmiotów w regularnym użytku osobistym.',
      ],
    },
    {
      heading: 'Rozwiązany przykład i narzędzie',
      body: [
        'Przykład: gotówka i bank Rs 400,000, złoto warte Rs 600,000, towary handlowe Rs 200,000, długi wymagalne Rs 100,000. Netto = Rs 1,100,000. Jeśli to jest powyżej Twojego nisab, zakat = 2,5% z 1,100,000 = Rs 27,500.',
        'Kalkulator zakatu w Pakistanie w ToolKoraHub wykonuje tę arytmetykę za Ciebie w przeglądarce. To kalkulator, nie fatwa: w sprawach emerytur, wyceny zapasów firmy lub wspólnego majątku rodzinnego potwierdź u wykwalifikowanego uczonego.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Najpierw kolejność, potem rozmiar',
      body: [
        'Portale zwykle proszą o jeden PDF zawierający kilka dokumentów. Ułóż je w kolejności, którą wymienia ogłoszenie (zwykle CNIC, strona ze zdjęciem, świadectwa edukacyjne, doświadczenie), połącz je i dopiero potem kompresuj. Kompresowanie każdego pliku osobno najpierw marnuje jakość i czyni końcowy rozmiar nieprzewidywalnym.',
        'Użyj Łączenia PDF w ToolKoraHub, potem otwórz połączony plik i sprawdź, czy każda strona jest obecna, prosta i czytelna, zanim go zmniejszysz.',
      ],
    },
    {
      heading: 'Dokładne limity KB',
      body: [
        'Jeśli portal mówi poniżej 500KB, celuj trochę poniżej limitu, nie dokładnie na nim, ponieważ portale mierzą kilobajty nieco inaczej. Narzędzia dokładnego rozmiaru (Kompresuj PDF do 100KB, 200KB, 500KB, 1MB) automatycznie szukają jakości. Zeskanowane strony kompresują się znacznie mniej niż PDF tekstowe; rozmyty skan zmuszony do 100KB może stać się nieczytelny i spowodować odrzucenie wniosku, więc zeskanuj ponownie w dobrym świetle zamiast miażdżyć zły skan.',
        'Kompresja do dokładnego rozmiaru może rasteryzować strony, co usuwa zaznaczalny tekst i ważność podpisu cyfrowego. Zachowaj oryginalny połączony PDF; wyślij tylko skompresowaną kopię.',
      ],
    },
    {
      heading: 'Końcowe sprawdzenie przed wysłaniem',
      body: [
        'Otwórz dokładnie ten plik, który wyślesz. Sprawdź pierwszą i ostatnią stronę, powiększ do 100% najmniejszy tekst, potwierdź, że nazwa pliku jest prosta (Twoje imię i dokument, bez znaków specjalnych) i zachowaj kopię tego, co wysłałeś, z datą.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Stałe relacje',
      body: [
        'Relacje między jednostkami się nie zmieniają: 1 kanal = 20 marla, 1 akr = 8 kanal = 160 marla, a 1 murabba (kwadrat) = 25 akrów w większości Pendżabu. Zatem 10 marla to pół kanala, a 2 kanal to ćwierć akra.',
      ],
    },
    {
      heading: 'Która marla? 272,25 czy 225 stóp kwadratowych',
      body: [
        'Standardowa marla używana w rejestrach gruntowych to 272,25 stóp kwadratowych (30,25 jardów kwadratowych), co daje 1 kanal = 5,445 stóp kwadratowych i 1 akr = 43,560 stóp kwadratowych. Niektóre osiedla mieszkaniowe i starsze działki miejskie używają marli 225 stóp kwadratowych (25 jardów kwadratowych), co czyni ich kanal 4,500 stóp kwadratowych. Różnica wynosi około 17%, wystarczająco, aby zmienić negocjacje cenowe, więc zawsze pytaj, której marli używają sprzedawca i rejestr, i potwierdź w dokumencie fard/rejestru.',
      ],
    },
    {
      heading: 'Rozwiązane przykłady',
      body: [
        'Działka 5 marla przy standardowej marli to 5 x 272,25 = 1,361,25 stóp kwadratowych. Działka 1 kanal to 20 marla = 5,445 stóp kwadratowych. Ziemia 3 kanal 10 marla to 70 marla, co jest 70/160 = 0,4375 akra.',
        'Konwerter Marla Kanal Akr w ToolKoraHub wykonuje tę arytmetykę natychmiast. Przelicza jednostki; nie weryfikuje własności, granic ani standardu marli w konkretnym rejestrze.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Progi dotyczą rocznego wynagrodzenia',
      body: [
        'Podatek od wynagrodzeń jest obliczany od całkowitego rocznego wynagrodzenia podlegającego opodatkowaniu, nie miesiąc po miesiącu. Każdy próg opodatkowuje tylko dochód w nim zawarty: pierwszy próg może być opodatkowany 0%, następny małym procentem, a wyższe progi wyższymi stawkami. Twoja efektywna stawka jest więc niższa niż najwyższa stawka progu, która dotyczy Twojej ostatniej rupii.',
        'Pracodawcy szacują Twoje roczne wynagrodzenie, obliczają roczny podatek i potrącają około jedną dwunastą co miesiąc. Premia, zaległości, podwyżka w połowie roku lub rozpoczęcie/zakończenie pracy w połowie roku zmieniają szacunek, więc jeden miesiąc może pokazać większe potrącenie, które wyrównuje różnicę.',
      ],
    },
    {
      heading: 'Co się liczy, co obniża podatek',
      body: [
        'Wynagrodzenie podstawowe i większość dodatków gotówkowych podlega opodatkowaniu. Niektóre dodatki i świadczenia mają określone zwolnienia lub obniżone traktowanie według Rozporządzenia o podatku dochodowym, a zatwierdzone ulgi na fundusz emerytalny, emeryturę i niektóre inwestycje/darowizny mogą obniżyć końcowe zobowiązanie, gdy zostaną prawidłowo zgłoszone w zeznaniu. Status składającego/nieskładającego zeznanie wpływa głównie na stawki potrącenia przy wielu innych transakcjach; dla wynagrodzenia rdzeniem jest obliczenie według progów.',
      ],
    },
    {
      heading: 'Oszacuj, potem zweryfikuj',
      body: [
        'Kalkulator podatku od wynagrodzeń w Pakistanie w ToolKoraHub szacuje miesięczne potrącenie na podstawie Twojego miesięcznego wynagrodzenia, używając progów dla pracowników na rok podatkowy 2026-27 (Ustawa finansowa 2026, ostatnio zweryfikowana 2026-12-27). Progi są rewidowane w budżetach, więc traktuj wynik jako szacunek do planowania i zweryfikuj go na pasku wynagrodzeń oraz w tabeli progów FBR dla właściwego roku podatkowego. Ten przewodnik jest informacją ogólną, nie poradą podatkową dla Twojej konkretnej sprawy.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Pięć rzeczy, których potrzebuje każda faktura',
      body: [
        'Profesjonalna faktura zawiera: Twoje imię lub nazwę firmy i kontakt, nazwę klienta, unikalny numer faktury, datę wystawienia i termin płatności oraz wyszczególnioną listę prac z ilością, stawką i kwotą dla każdej pozycji. Dodaj sumę, każdy podatek lub rabat jako własną pozycję oraz jasne instrukcje płatności (bank, portfel lub link płatności). Brakujące instrukcje płatności są najczęstszym powodem, dla którego ukończona praca jest opłacana późno.',
        'Numeruj faktury kolejno (na przykład INV-001, INV-002) i nigdy nie używaj ponownie numeru, nawet dla anulowanej faktury. Kolejne numery sprawiają, że Twoje zapisy, rozliczenie podatkowe i kontakty z klientami są proste do audytu.',
      ],
    },
    {
      heading: 'Terminy płatności, zaliczki i opóźnienie',
      body: [
        'Podaj termin płatności jako datę kalendarzową, nie tylko „Net 30”, aby nie było sporu o to, kiedy zaczął się zegar. Dla nowych klientów 50% zaliczki przed rozpoczęciem pracy jest normalną praktyką freelancerów w Pakistanie i chroni obie strony. Jeśli płatność się opóźnia, wyślij uprzejme przypomnienie z ponownie załączoną fakturą; większość opóźnionych płatności to zapomnienie, nie odmowa.',
      ],
    },
    {
      heading: 'Zrób to za darmo w przeglądarce',
      body: [
        'Centrum generatora faktur w ToolKoraHub zbiera narzędzia faktur, paragonów i ofert, które działają w Twojej przeglądarce bez logowania i bez wysyłania, więc nazwy klientów i kwoty zostają na Twoim urządzeniu. Sprawdź sumę, pozycję podatku i dane bankowe raz przed wysłaniem i zachowaj kopię każdej wystawionej faktury. Ten przewodnik jest informacją ogólną, nie poradą podatkową ani prawną; potwierdź traktowanie podatkowe swojego dochodu wskazówkami FBR lub u księgowego.',
      ],
    },
  ],
};
