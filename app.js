/* ==========================================================================
   NAOMI — Interactive Behavior, Calculator, Booking & PL/EN/UA Localization
   No icons, no emojis, no AI clichés. Pure typography and calm motion.
   ========================================================================== */

(function () {
  'use strict';

  // ---------- 0. Configuration ----------
  const SITE_CONFIG = {
    // Docelowa domena (bez końcowego ukośnika). Po wyborze domeny podmień ją jednym poleceniem:
    // node seo-tools/set-domain.mjs https://twoja-domena.pl
    // (aktualizuje canonical, hreflang, Open Graph, JSON-LD, sitemap.xml i robots.txt).
    siteUrl: 'https://mshseve.github.io/naomi-preview',
    // Po podaniu identyfikatora GA4 (np. 'G-XXXXXXXXXX') analityka zostanie
    // włączona automatycznie dopiero po kliknięciu „Akceptuję” w banerze cookies.
    ga4MeasurementId: '',
    phone: '+48533413149',
    mail: 'warszawa.naomi@gmail.com',
    telegramUrl: 'https://t.me/+48533413149'
  };

  const OG_LOCALES = { pl: 'pl_PL', en: 'en_GB', ua: 'uk_UA' };
  const SCHEMA_LANG = { pl: 'pl-PL', en: 'en-GB', ua: 'uk-UA' };
  const FAQ_COUNT = 10;

  function pageUrlFor(lang) {
    const base = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
    return base + '/' + (lang === 'pl' ? '' : '?lang=' + lang);
  }
  const STORAGE_KEYS = {
    lang: 'naomi_lang',
    consent: 'naomi_cookie_consent_v1'
  };

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      // Storage may be unavailable in private mode; the site still works.
    }
  }

  const prefersReducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  function scrollBehavior() {
    return prefersReducedMotion ? 'auto' : 'smooth';
  }

  // ---------- 1. Translations (PL / EN / UA) ----------
  const TRANSLATIONS = {
    pl: {
      'meta.title': 'Sufity napinane Warszawa — montaż pod klucz | Naomi',
      'meta.description': 'Sufity napinane w Warszawie — montaż pod klucz od 100 zł/m² brutto. Linie LED, szynoprzewody 48V, ukryte karnisze. 15 lat gwarancji. Bezpłatny pomiar.',

      'a11y.skip': 'Przejdź do treści',
      'a11y.menu': 'Otwórz lub zamknij menu',
      'a11y.decrease': 'Zmniejsz wartość',
      'a11y.increase': 'Zwiększ wartość',
      'a11y.closeModal': 'Zamknij okno',

      'lang.groupLabel': 'Wybór języka',
      'nav.groupLabel': 'Nawigacja główna',
      'nav.systems': 'Systemy',
      'nav.calculator': 'Kalkulator',
      'nav.architects': 'Dla architektów',
      'nav.process': 'Proces',
      'nav.zone': 'Strefa wyjazdu',
      'nav.faq': 'Pytania',
      'nav.cta': 'Pomiar',
      'mobile.cta': 'Bezpłatny pomiar →',

      'hero.imgAlt': 'Sufit napinany w Warszawie z linią LED i szynoprzewodem magnetycznym w nowoczesnym apartamencie',
      'hero.h1Kicker': 'Sufity napinane w Warszawie',
      'hero.kicker': 'WARSZAWA · MONTAŻ POD KLUCZ',
      'hero.priceTag': 'OD 100 ZŁ / M² BRUTTO',
      'hero.titleLine1': 'Architektura sufitu',
      'hero.titleLine2': 'i precyzyjne światło.',
      'hero.lead': 'Sufity napinane, wpuszczane linie LED, szynoprzewody magnetyczne oraz ukryte wnęki karniszowe dla apartamentów, biur i projektów wnętrzarskich w Warszawie.',
      'hero.ctaPrimary': 'Zamów bezpłatny pomiar →',
      'hero.ctaSecondary': 'Oblicz orientacyjny koszt',
      'hero.spec1': '15 lat gwarancji na powłokę',
      'hero.spec2': 'Powłoki MSD · Bauf · Teqtum',
      'hero.spec3': 'Bezpłatny pomiar z próbkami i 3D',
      'hero.spec4': 'Ceny od 100 zł/m² brutto',

      'statement.index': '01 / STANDARD',
      'statement.kicker': 'Sufity napinane pod klucz w Warszawie',
      'statement.heading': 'Czysta płaszczyzna bez pęknięć, widocznych uszczelek i kompromisów w oświetleniu.',
      'statement.text': 'Realizujemy wyłącznie kompleksowy montaż sufitów napinanych — od pomiaru laserowego i projektu rozkładu światła po czyste oddanie gotowego sufitu. Pracujemy bezpośrednio z właścicielami mieszkań i domów oraz z architektami, projektantami wnętrz i inwestorami komercyjnymi na terenie Warszawy.',
      'statement.materialsLabel': 'Systemy powłok:',

      'systems.index': '02 / ROZWIĄZANIA',
      'systems.title': 'Sufity napinane i systemy oświetlenia',
      'systems.note': 'Montaż sufitów napinanych pod klucz: powłoki matowe, satynowe i akustyczne, wpuszczane linie LED, szynoprzewody magnetyczne 48V, ukryte karnisze oraz profil cienia.',
      'systems.tabsLabel': 'Systemy sufitowe',
      'systems.imgAlt.s1': 'Sufit napinany w mieszkaniu z linią LED i szynoprzewodem magnetycznym',
      'systems.imgAlt.s2': 'Biuro z ciemnym sufitem, szynoprzewodem magnetycznym i podświetleniem obwodowym LED',
      'systems.imgAlt.s3': 'Detal ukrytej wnęki karniszowej z profilem cienia i ciepłym światłem LED',
      'systems.imgAlt.s4': 'Komercyjna przestrzeń z sufitowym szynoprzewodem magnetycznym i oświetleniem LED',
      'systems.s1.caption': 'Bezuszczelkowy profil cienia i gładki mat',
      'systems.s1.title': 'Sufity napinane pod klucz',
      'systems.s1.price': 'od 100 zł/m² brutto',
      'systems.s1.desc': 'Idealnie równa powierzchnia w wykończeniu matowym, satynowym lub akustycznym. Montaż na profilu cienia (shadow gap) z precyzyjną czarną szczeliną obwodową bez gumowej maskownicy.',
      'systems.s2.caption': 'Zlicowane linie LED i szyny magnetyczne 48V',
      'systems.s2.title': 'Linie LED i szynoprzewody magnetyczne',
      'systems.s2.price': 'Wycena indywidualna',
      'systems.s2.desc': 'Zlicowane z powierzchnią sufitu linie świetlne, podświetlenia obwodowe oraz niskonapięciowe szynoprzewody magnetyczne 48V z możliwością dowolnej konfiguracji opraw.',
      'systems.s3.caption': 'Wnęka karniszowa z ciepłym światłem liniowym',
      'systems.s3.title': 'Ukryte wnęki karniszowe',
      'systems.s3.price': 'Systemy z LED',
      'systems.s3.desc': 'Zintegrowane profile aluminiowe pod zasłony i firany z opcją ciepłego podświetlenia liniowego. Zasłony spływają bezpośrednio z płaszczyzny sufitu bez widocznych szyn.',
      'systems.s4.caption': 'Przestrzenie komercyjne i naprawa po zalaniu',
      'systems.s4.title': 'Obiekty komercyjne, demontaż i serwis',
      'systems.s4.price': 'B2C & B2B',
      'systems.s4.desc': 'Realizacje dla biur, hoteli, restauracji i butików. Ponadto wykonujemy bezpieczny demontaż starych sufitów, spuszczanie wody oraz pełną regenerację powłoki po zalaniu.',

      'calc.index': '03 / KALKULATOR KOSZTÓW',
      'calc.title': 'Kalkulator kosztów sufitu napinanego',
      'calc.subtitle': 'Wszystkie kwoty podajemy w złotych brutto (PLN). Ostateczny koszt potwierdzamy na miejscu po bezpłatnym pomiarze laserowym.',
      'calc.areaLabel': 'Powierzchnia pomieszczeń',
      'calc.areaAria': 'Powierzchnia w metrach kwadratowych',
      'calc.typeLabel': 'System i rodzaj powłoki',
      'calc.types.mat': 'Mat / Biały klasyczny',
      'calc.types.matPrice': 'od 100 zł/m² brutto',
      'calc.types.satin': 'Satyna / Połysk',
      'calc.types.otherPrice': 'wycena orientacyjna',
      'calc.types.shadow': 'Profil cienia (Shadow gap)',
      'calc.types.acoustic': 'Akustyczny / Tkanina',
      'calc.typesNote': 'Stawka wyjściowa to od 100 zł/m² brutto. Satynę, profil cienia i powłokę akustyczną wyceniamy indywidualnie — kalkulator pokazuje wyłącznie orientacyjny szacunek brutto.',
      'calc.extrasLabel': 'Oświetlenie architektoniczne i dodatki',
      'calc.extras.led': 'Wpuszczane linie LED (mb)',
      'calc.extras.ledRate': 'orientacyjnie 240 zł / mb brutto',
      'calc.extras.track': 'Szynoprzewód magnetyczny (mb)',
      'calc.extras.trackRate': 'orientacyjnie 320 zł / mb brutto',
      'calc.extras.curtain': 'Ukryty karnisz we wnęce (mb)',
      'calc.extras.curtainRate': 'orientacyjnie 220 zł / mb brutto',
      'calc.extras.spots': 'Punkty świetlne / oprawy (szt.)',
      'calc.extras.spotsRate': 'orientacyjnie 75 zł / szt. brutto',
      'calc.extras.demontage': 'Demontaż starego sufitu (m²)',
      'calc.extras.demontageRate': 'orientacyjnie 35 zł / m² brutto',
      'calc.summaryKicker': 'SZACUNEK BRUTTO',
      'calc.applyBtn': 'Przekaż wycenę do rezerwacji pomiaru →',
      'calc.disclaimer': 'Kalkulacja ma charakter poglądowy. Na bezpłatnym pomiarze dobierzemy profile i moc oświetlenia oraz przedstawimy wiążący kosztorys. Oferta jest ważna 1 miesiąc.',
      'calc.rangeLabel': 'Przedział orientacyjny',
      'calc.brutto': 'brutto',
      'calc.surfaceLine': 'Powłoka i montaż',
      'calc.unit.lm': 'mb',
      'calc.unit.pcs': 'szt.',
      'calc.brief.led': 'LED',
      'calc.brief.track': 'Szynoprzewód',
      'calc.brief.curtain': 'Karnisz',
      'calc.brief.spots': 'Punkty św.',
      'calc.brief.demontage': 'Demontaż',

      'arch.index': '04 / B2B & ARCHITEKCI',
      'arch.title': 'Partnerstwo dla projektantów i inwestorów komercyjnych',
      'arch.lead': 'Pracujemy zarówno z klientami indywidualnymi, jak i z pracowniami architektury wnętrz, deweloperami oraz właścicielami lokali użytkowych. Zapewniamy przewidywalny detal techniczny i sprawną koordynację prac na każdym etapie.',
      'arch.p1Key': 'Koordynacja techniczna',
      'arch.p1Val': 'Konsultacja rysunków sufitów podwieszanych, kolizji wentylacji, zasilaczy LED i wnęk przed wejściem ekipy.',
      'arch.p2Key': 'Detal architektoniczny',
      'arch.p2Val': 'Profile cienia, zlicowane szynoprzewody 48V, linie świetlne pod dowolnym kątem oraz bezramkowe karnisze.',
      'arch.p3Key': 'Rozliczenia B2B',
      'arch.p3Val': 'Faktura VAT, przejrzysty kosztorys materiałów i robocizny oraz dedykowany opiekun projektu w Warszawie.',
      'arch.cta': 'Umów konsultację projektową →',

      'process.index': '05 / PROCES REALIZACJI',
      'process.title': 'Montaż sufitu napinanego w czterech krokach',
      'process.s1Title': 'Bezpłatny pomiar lub wycena ze zdjęcia',
      'process.s1Desc': 'Przyjeżdżamy na miejsce w Warszawie z próbkami powłok MSD, Bauf i Teqtum albo przygotowujemy wstępną wycenę na podstawie Państwa rzutu lub zdjęć.',
      'process.s2Title': 'Kosztorys i wizualizacja 3D',
      'process.s2Desc': 'Ustalamy układ linii LED, szyn magnetycznych, wnęk karniszowych oraz moc oświetlenia. Otrzymują Państwo dokładną cenę przed startem prac.',
      'process.s3Title': 'Produkcja na wymiar',
      'process.s3Desc': 'Powłoka jest docinana i przygotowywana precyzyjnie pod geometrię Państwa pomieszczenia, co minimalizuje czas prac na obiekcie.',
      'process.s4Title': 'Czysty montaż i 15 lat gwarancji',
      'process.s4Desc': 'Montaż odbywa się bez uciążliwego pyłu gipsowego. Po zakończeniu prac odbierają Państwo gotowy sufit objęty 15-letnią gwarancją na powłokę.',

      'booking.index': '06 / REZERWACJA POMIARU',
      'booking.title': 'Bezpłatny pomiar z próbkami i wizualizacją 3D',
      'booking.lead': 'Przyjedziemy na miejsce z wzornikami powłok i profili, wykonamy pomiar laserowy i przygotujemy dokładną wycenę na miejscu. Bez zobowiązań i bez minimalnej powierzchni zamówienia.',
      'booking.c1Key': 'Dla kogo',
      'booking.c1Val': 'Klienci indywidualni oraz firmy (B2C i B2B)',
      'booking.c2Key': 'Zakres',
      'booking.c2Val': 'Pomiar, próbki, kosztorys, doradztwo LED i karniszy, opcja 3D',
      'booking.c3Key': 'Strefa wyjazdu',
      'booking.c3Val': 'Warszawa — wszystkie dzielnice',
      'booking.c5Key': 'Ważność oferty',
      'booking.c5Val': '1 miesiąc od pomiaru',
      'booking.c4Key': 'Dlaczego bezpłatnie',
      'booking.c4Val': 'Prawidłowy dobór profili i światła na etapie pomiaru gwarantuje bezbłędny efekt i uczciwą cenę końcową.',
      'booking.directLabel': 'Bezpośredni kontakt (odpowiedź w ciągu dnia):',

      'form.modeLabel': 'Wybierz formę kontaktu',
      'form.modeMeasure': 'Pomiar z próbkami + 3D',
      'form.modePlan': 'Wycena z rzutu / zdjęć',
      'form.dateLabel': 'Preferowana data',
      'form.districtLabel': 'Dzielnica Warszawy',
      'form.timeLabel': 'Przedział godzinowy',
      'form.nameLabel': 'Imię lub firma *',
      'form.namePlaceholder': 'Jan Kowalski',
      'form.phoneLabel': 'Telefon / WhatsApp *',
      'form.emailLabel': 'E-mail (opcjonalnie)',
      'form.notesLabel': 'Metraż, opis lub dane z kalkulatora',
      'form.notesPlaceholder': 'Np. salon 28 m², linia LED, ukryty karnisz 3 mb',
      'form.notesPlaceholderPlan': 'Np. rzut mieszkania 48 m² lub zdjęcia salonu z linią LED',
      'form.rodo': 'Wyrażam zgodę na przetwarzanie danych osobowych przez NAOMI sp. z o.o. w celu kontaktu i przygotowania wyceny zgodnie z RODO.',
      'form.submit': 'Wyślij zgłoszenie na bezpłatny pomiar →',
      'form.submitPlan': 'Poproś o wycenę z rzutu / zdjęć →',
      'form.errRequired': 'Proszę podać imię lub nazwę firmy, numer telefonu oraz zaznaczyć zgodę RODO.',
      'form.errPhone': 'Proszę podać poprawny numer telefonu (co najmniej 9 cyfr).',
      'form.errEmail': 'Proszę podać poprawny adres e-mail lub pozostawić pole puste.',
      'form.errDate': 'Proszę wybrać preferowaną datę pomiaru (nie wcześniejszą niż dziś).',
      'form.successKicker': 'ZGŁOSZENIE PRZYGOTOWANE',
      'form.successTitle': 'Dziękujemy! Podsumowanie Państwa zgłoszenia jest gotowe.',
      'form.successText': 'Aby przekazać szczegóły naszemu opiekunowi w Warszawie, mogą Państwo wysłać gotową wiadomość przez WhatsApp, Telegram lub E-mail:',
      'form.sendWa': 'Wyślij przez WhatsApp →',
      'form.sendTg': 'Wyślij przez Telegram',
      'form.sendMail': 'Wyślij przez E-mail',
      'form.copy': 'Kopiuj podsumowanie',
      'form.copied': 'Skopiowano podsumowanie — proszę wkleić je w oknie Telegrama lub w wiadomości e-mail.',
      'form.copyError': 'Nie udało się skopiować automatycznie. Proszę zaznaczyć tekst podsumowania i skopiować go ręcznie.',
      'form.editAgain': 'Edytuj dane',
      'form.sumTitle': 'NAOMI — zgłoszenie ze strony',
      'form.sumClient': 'Klient',
      'form.sumPhone': 'Tel / WhatsApp',
      'form.sumEmail': 'E-mail',
      'form.sumVisit': 'Wizyta',
      'form.sumDetails': 'Szczegóły',
      'form.sumCity': 'Warszawa',

      'zone.index': '07 / STREFA WYJAZDU',
      'zone.title': 'Sufity napinane w Warszawie — wszystkie 18 dzielnic',
      'zone.note': 'Bezpłatny pomiar i montaż realizujemy wyłącznie na terenie Warszawy. Proszę wybrać dzielnicę, aby uzupełnić formularz i przejść do rezerwacji terminu.',
      'zone.f1Key': 'Zasięg',
      'zone.f1Val': 'Wszystkie 18 dzielnic',
      'zone.f2Key': 'Poza Warszawą',
      'zone.f2Val': 'Nie przyjmujemy zleceń',
      'zone.f3Key': 'Siedziba',
      'zone.f3Val': 'Praga-Południe',
      'zone.hint': 'Proszę wybrać dzielnicę z listy — formularz uzupełni się automatycznie.',
      'zone.gridLabel': 'Dzielnice Warszawy',

      'faq.index': '08 / CZĘSTE PYTANIA',
      'faq.title': 'Sufity napinane — często zadawane pytania',
      'faq.q1': 'Co dokładnie zawiera cena «od 100 zł/m² brutto»?',
      'faq.a1': 'Stawka bazowa obejmuje powłokę producentów MSD, Bauf lub Teqtum w wykończeniu matowym, standardowy profil montażowy oraz robociznę. Rozwiązania architektoniczne — profil cienia, wpuszczane linie LED, szynoprzewody magnetyczne czy ukryte karnisze — wyceniamy przejrzyście podczas bezpłatnego pomiaru.',
      'faq.q2': 'Jak szybko realizowany jest montaż?',
      'faq.a2': 'Standardowy sufit w jednym pomieszczeniu montujemy zazwyczaj w ciągu jednego dnia roboczego, po wcześniejszym przygotowaniu powłoki na wymiar. Prace przebiegają czysto, bez szlifowania gipsu.',
      'faq.q3': 'Co dzieje się w przypadku zalania z góry?',
      'faq.a3': 'Elastyczna powłoka PVC zatrzymuje wodę i chroni wnętrze przed zniszczeniem. Nasza ekipa bezpiecznie spuszcza wodę, osusza przestrzeń nad sufitem i przywraca powłokę do pierwotnego napięcia.',
      'faq.q4': 'Czym różni się profil cienia od tradycyjnej listwy?',
      'faq.a4': 'W profilu cienia pomiędzy sufitem a ścianą pozostaje estetyczna, równa szczelina (ok. 6 mm) bez gumowej uszczelki maskującej. Daje to wrażenie zawieszonej w powietrzu, minimalistycznej płaszczyzny.',
      'faq.q5': 'Na co obowiązuje 15-letnia gwarancja?',
      'faq.a5': '15-letnia gwarancja obejmuje powłokę — jej trwałość koloru, brak pęknięć oraz szczelność zgrzewów i harpuna przy zachowaniu standardowych warunków użytkowania wnętrza.',
      'faq.q6': 'Czy można kupić samą powłokę, profile lub akcesoria?',
      'faq.a6': 'Nie. Działalność Naomi to wyłącznie kompleksowy montaż pod klucz. Nie sprzedajemy materiałów osobno, bez montażu.',
      'faq.q7': 'Ile kosztują sufity napinane w Warszawie?',
      'faq.a7': 'Stawka wyjściowa to od 100 zł/m² brutto za powłokę matową ze standardowym profilem i montażem. Na cenę wpływają przede wszystkim metraż, rodzaj powłoki (satyna, profil cienia, tkanina akustyczna) oraz dodatki: linie LED, szynoprzewody magnetyczne, ukryte karnisze, punkty świetlne i demontaż starego sufitu. Orientacyjny koszt brutto obliczą Państwo w kalkulatorze, a wiążący kosztorys przygotujemy po bezpłatnym pomiarze. Oferta jest ważna 1 miesiąc.',
      'faq.q8': 'Czy sufit napinany sprawdzi się w kuchni i łazience?',
      'faq.a8': 'Tak. Powłoka PVC jest odporna na wilgoć i dobrze znosi typowe warunki panujące w kuchni, łazience czy pralni. Przy bezpłatnym pomiarze dobierzemy odpowiedni rodzaj powłoki i profilu oraz wskażemy, gdzie warto zaplanować linię LED lub ukryty karnisz.',
      'faq.q9': 'Jak pielęgnować sufit napinany?',
      'faq.a9': 'Na co dzień wystarczy miękka, sucha lub lekko wilgotna ściereczka i łagodny środek czyszczący. Proszę unikać materiałów ściernych, druciaków oraz rozpuszczalników i agresywnych detergentów. Powłoki matowe czyścimy szczególnie delikatnie, bez mocnego pocierania.',
      'faq.q10': 'Czy Naomi realizuje zlecenia dla firm, architektów i deweloperów?',
      'faq.a10': 'Tak. Obsługujemy klientów indywidualnych, pracownie architektury i projektowania wnętrz, deweloperów oraz właścicieli obiektów komercyjnych — biur, hoteli, restauracji i sklepów. Dla firm przygotowujemy fakturę VAT, koordynujemy szczegóły techniczne z projektantem i prowadzimy jeden punkt kontaktu na czas realizacji.',

      'footer.tagline': 'Sufity napinane, linie LED, szynoprzewody magnetyczne i ukryte karnisze. Montaż na terenie Warszawy.',
      'footer.navTitle': 'Nawigacja',
      'footer.contactTitle': 'Kontakt',
      'footer.legalTitle': 'Dane rejestrowe',
      'footer.rights': 'Wszelkie prawa zastrzeżone.',
      'footer.privacy': 'Polityka prywatności i RODO',
      'footer.cookies': 'Ustawienia cookies',

      'privacy.title': 'Polityka prywatności i RODO',
      'privacy.h1': 'Administrator danych',
      'privacy.p1': 'Administratorem danych osobowych przekazanych za pośrednictwem formularza kontaktowego, poczty e-mail lub połączenia telefonicznego jest NAOMI sp. z o.o. z siedzibą w Warszawie (ul. Komorska 8/80, 04-161 Warszawa, NIP: 1133112684, REGON: 526719221, KRS: 0001064838).',
      'privacy.h2': 'Cele i podstawy prawne',
      'privacy.p2': 'Dane przetwarzamy wyłącznie w celu udzielenia odpowiedzi na zapytanie, umówienia bezpłatnego pomiaru oraz przygotowania wyceny — na podstawie art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy) oraz art. 6 ust. 1 lit. f RODO (uzasadniony interes: obsługa zapytań). Podanie danych jest dobrowolne, ale niezbędne do umówienia pomiaru.',
      'privacy.h3': 'Okres przechowywania',
      'privacy.p3': 'Dane przechowujemy przez czas niezbędny do obsługi zapytania i przygotowania wyceny, nie dłużej niż 12 miesięcy od ostatniego kontaktu. Jeśli dojdzie do zawarcia umowy, dane przechowujemy przez okres wymagany przepisami prawa (m.in. rachunkowość oraz rękojmia i gwarancja).',
      'privacy.h4': 'Odbiorcy danych',
      'privacy.p4': 'Odbiorcami danych mogą być wyłącznie podmioty wspierające obsługę zapytań: dostawca hostingu i poczty e-mail, dostawcy komunikatorów (WhatsApp, Telegram) oraz Google — w zakresie analityki po wyrażeniu zgody. Danych nie sprzedajemy ani nie udostępniamy w celach marketingowych.',
      'privacy.h5': 'Prawa osób, których dane dotyczą',
      'privacy.p5': 'Mają Państwo prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, wniesienia sprzeciwu oraz wycofania zgody w dowolnym momencie (bez wpływu na zgodność z prawem wcześniejszego przetwarzania). Przysługuje Państwu również skarga do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa.',
      'privacy.h6': 'Pliki cookies i Google Analytics 4',
      'privacy.p6': 'Strona korzysta z niezbędnych plików cookies oraz pamięci przeglądarki (zapamiętanie decyzji o zgodzie i wybranego języka). Analityczne pliki cookies Google Analytics 4 uruchamiamy wyłącznie po kliknięciu „Akceptuję”. Zgodę można w każdej chwili zmienić w sekcji „Ustawienia cookies”.',
      'privacy.h7': 'Kontakt',
      'privacy.p7': 'W sprawach dotyczących danych osobowych prosimy o kontakt: warszawa.naomi@gmail.com lub +48 533 413 149.',

      'cookie.text': 'Używamy niezbędnych plików cookies oraz — po wyrażeniu zgody — analityki Google Analytics 4. Szczegóły znajdują się w Polityce prywatności.',
      'cookie.necessary': 'Tylko niezbędne',
      'cookie.accept': 'Akceptuję',
      'schema.siteName': 'Naomi Warszawa — Sufity napinane',
      'schema.businessDescription': 'Sufity napinane w Warszawie — montaż pod klucz, wpuszczane linie LED, szynoprzewody magnetyczne 48V, ukryte wnęki karniszowe, profil cienia, demontaż starego sufitu i naprawa po zalaniu.',
    },

    en: {
      'meta.title': 'Stretch Ceilings Warsaw — Turnkey Installation | Naomi',
      'meta.description': 'Stretch ceilings in Warsaw — turnkey installation from 100 PLN/m² gross. Linear LED, 48V magnetic tracks, hidden curtain niches. 15-year warranty. Free survey.',

      'a11y.skip': 'Skip to content',
      'a11y.menu': 'Open or close menu',
      'a11y.decrease': 'Decrease value',
      'a11y.increase': 'Increase value',
      'a11y.closeModal': 'Close dialog',

      'lang.groupLabel': 'Language',
      'nav.groupLabel': 'Main navigation',
      'nav.systems': 'Systems',
      'nav.calculator': 'Calculator',
      'nav.architects': 'For Architects',
      'nav.process': 'Process',
      'nav.zone': 'Service Area',
      'nav.faq': 'FAQ',
      'nav.cta': 'Survey',
      'mobile.cta': 'Free survey →',

      'hero.imgAlt': 'Stretch ceiling in a Warsaw apartment with a linear LED line and a magnetic track',
      'hero.h1Kicker': 'Stretch ceilings in Warsaw',
      'hero.kicker': 'WARSAW · TURNKEY INSTALLATION',
      'hero.priceTag': 'FROM 100 PLN / M² GROSS',
      'hero.titleLine1': 'Ceiling architecture',
      'hero.titleLine2': 'and precision light.',
      'hero.lead': 'Bespoke stretch ceilings, recessed linear LEDs, 48V magnetic tracks and hidden curtain niches for apartments, offices and interior architecture projects in Warsaw.',
      'hero.ctaPrimary': 'Book a free survey →',
      'hero.ctaSecondary': 'Estimate project cost',
      'hero.spec1': '15-year membrane warranty',
      'hero.spec2': 'MSD · Bauf · Teqtum membranes',
      'hero.spec3': 'Free survey with samples & 3D',
      'hero.spec4': 'Prices from 100 PLN/m² gross',

      'statement.index': '01 / STANDARD',
      'statement.kicker': 'Turnkey stretch ceilings in Warsaw',
      'statement.heading': 'A monolithic plane free of cracks, rubber trims and lighting compromises.',
      'statement.text': 'We specialise exclusively in turnkey stretch ceiling installation — from laser site survey and lighting layout to a clean handover of the finished ceiling. We work directly with homeowners as well as architects, interior designers and commercial investors across Warsaw.',
      'statement.materialsLabel': 'Membrane systems:',

      'systems.index': '02 / SOLUTIONS',
      'systems.title': 'Stretch ceilings & lighting systems',
      'systems.note': 'Turnkey stretch ceiling installation: matte, satin and acoustic membranes, recessed linear LED channels, 48V magnetic tracks, hidden curtain niches and shadow-gap profiles.',
      'systems.tabsLabel': 'Ceiling systems',
      'systems.imgAlt.s1': 'Stretch ceiling in an apartment with a linear LED and a magnetic track',
      'systems.imgAlt.s2': 'Office with a dark ceiling, magnetic track and perimeter LED cove',
      'systems.imgAlt.s3': 'Close-up of a hidden curtain niche with shadow-gap profile and warm LED light',
      'systems.imgAlt.s4': 'Commercial interior with a ceiling-mounted magnetic track and LED lighting',
      'systems.s1.caption': 'Trimless shadow-gap profile & matte finish',
      'systems.s1.title': 'Turnkey stretch ceilings',
      'systems.s1.price': 'from 100 PLN/m² gross',
      'systems.s1.desc': 'Flawless matte, satin or acoustic surfaces installed on black shadow-gap perimeter profiles with a crisp architectural recess and zero rubber inserts.',
      'systems.s2.caption': 'Flush linear LEDs & 48V magnetic tracks',
      'systems.s2.title': 'Linear LED & magnetic track systems',
      'systems.s2.price': 'Custom quote',
      'systems.s2.desc': 'Flush-mounted linear light channels, perimeter ambient coves and low-voltage 48V magnetic tracks allowing flexible luminaire positioning.',
      'systems.s3.caption': 'Recessed curtain niche with warm linear backlight',
      'systems.s3.title': 'Hidden curtain niches',
      'systems.s3.price': 'LED-ready systems',
      'systems.s3.desc': 'Integrated structural aluminium profiles for curtains and sheers with optional warm indirect LED backlighting. Drapery falls directly from the ceiling plane.',
      'systems.s4.caption': 'Commercial interiors & water-damage recovery',
      'systems.s4.title': 'Commercial spaces, removal & recovery',
      'systems.s4.price': 'B2C & B2B',
      'systems.s4.desc': 'Execution for offices, hospitality, restaurants and retail. We also handle safe removal of old ceilings, water drainage and membrane restoration after leaks.',

      'calc.index': '03 / COST ESTIMATOR',
      'calc.title': 'Stretch ceiling cost calculator',
      'calc.subtitle': 'All amounts are shown in PLN gross. Final pricing is confirmed on-site after a complimentary laser survey.',
      'calc.areaLabel': 'Total ceiling area',
      'calc.areaAria': 'Area in square metres',
      'calc.typeLabel': 'System & membrane finish',
      'calc.types.mat': 'Matte / Classic white',
      'calc.types.matPrice': 'from 100 PLN/m² gross',
      'calc.types.satin': 'Satin / Gloss',
      'calc.types.otherPrice': 'indicative estimate',
      'calc.types.shadow': 'Shadow-gap profile',
      'calc.types.acoustic': 'Acoustic / Textile',
      'calc.typesNote': 'The starting rate is from 100 PLN/m² gross. Satin, shadow-gap and acoustic finishes are quoted individually — the calculator shows an indicative gross estimate only.',
      'calc.extrasLabel': 'Architectural lighting & options',
      'calc.extras.led': 'Recessed linear LED (linear m)',
      'calc.extras.ledRate': 'approx. 240 PLN / linear m gross',
      'calc.extras.track': 'Magnetic track (linear m)',
      'calc.extras.trackRate': 'approx. 320 PLN / linear m gross',
      'calc.extras.curtain': 'Hidden curtain niche (linear m)',
      'calc.extras.curtainRate': 'approx. 220 PLN / linear m gross',
      'calc.extras.spots': 'Spotlights / fixtures (pcs)',
      'calc.extras.spotsRate': 'approx. 75 PLN / pc gross',
      'calc.extras.demontage': 'Old ceiling removal (m²)',
      'calc.extras.demontageRate': 'approx. 35 PLN / m² gross',
      'calc.summaryKicker': 'GROSS ESTIMATE',
      'calc.applyBtn': 'Attach estimate to booking →',
      'calc.disclaimer': 'This estimate is indicative. During the free survey we confirm profiles and lighting output and provide a binding quote. The offer is valid for 1 month.',
      'calc.rangeLabel': 'Indicative range',
      'calc.brutto': 'gross',
      'calc.surfaceLine': 'Membrane & installation',
      'calc.unit.lm': 'lin. m',
      'calc.unit.pcs': 'pcs',
      'calc.brief.led': 'LED',
      'calc.brief.track': 'Track',
      'calc.brief.curtain': 'Curtain niche',
      'calc.brief.spots': 'Spots',
      'calc.brief.demontage': 'Removal',

      'arch.index': '04 / B2B & ARCHITECTS',
      'arch.title': 'A technical partner for interior studios & commercial investors',
      'arch.lead': 'We work with private homeowners as well as interior design studios, developers and commercial space owners. We deliver precise technical detailing and reliable coordination at every stage of the project.',
      'arch.p1Key': 'Technical coordination',
      'arch.p1Val': 'Drawing review for ceiling drops, HVAC clearances, LED driver placement and curtain niches prior to site mobilisation.',
      'arch.p2Key': 'Architectural detail',
      'arch.p2Val': 'Shadow-gap profiles, flush 48V magnetic tracks, custom-angled light lines and trimless curtain recesses.',
      'arch.p3Key': 'B2B invoicing',
      'arch.p3Val': 'VAT invoices, transparent material and labour schedules, and a dedicated project manager in Warsaw.',
      'arch.cta': 'Schedule a technical consultation →',

      'process.index': '05 / WORKFLOW',
      'process.title': 'Stretch ceiling installation in four steps',
      'process.s1Title': 'Free survey or photo quote',
      'process.s1Desc': 'We visit your property in Warsaw with MSD, Bauf and Teqtum samples, or prepare an initial estimate from your floor plan or photos.',
      'process.s2Title': 'Specification & 3D visualisation',
      'process.s2Desc': 'We finalise the layout of LED channels, magnetic tracks, curtain niches and light output, locking in the price before work begins.',
      'process.s3Title': 'Custom fabrication',
      'process.s3Desc': 'Each membrane is precision-cut to your exact room geometry off-site, minimising installation time inside your home or studio.',
      'process.s4Title': 'Clean install & 15-year warranty',
      'process.s4Desc': 'Installation is clean, without plaster sanding dust. Once work is complete, you receive a finished ceiling covered by a 15-year membrane warranty.',

      'booking.index': '06 / BOOK A SURVEY',
      'booking.title': 'Free on-site survey with samples & 3D',
      'booking.lead': 'We bring full membrane and profile swatches, take laser measurements and provide an accurate quote on the spot. No obligations and no minimum order area.',
      'booking.c1Key': 'Eligible',
      'booking.c1Val': 'Private homeowners and commercial clients (B2C & B2B)',
      'booking.c2Key': 'Included',
      'booking.c2Val': 'Laser survey, swatches, quote, lighting advice & optional 3D',
      'booking.c3Key': 'Coverage',
      'booking.c3Val': 'Warsaw — all districts',
      'booking.c5Key': 'Offer validity',
      'booking.c5Val': '1 month from the survey',
      'booking.c4Key': 'Why free',
      'booking.c4Val': 'Specifying profiles and lighting accurately on site ensures flawless execution and a transparent final price.',
      'booking.directLabel': 'Direct contact (same-day response):',

      'form.modeLabel': 'Select request type',
      'form.modeMeasure': 'On-site survey + samples & 3D',
      'form.modePlan': 'Estimate from plan / photos',
      'form.dateLabel': 'Preferred date',
      'form.districtLabel': 'Warsaw district',
      'form.timeLabel': 'Preferred time window',
      'form.nameLabel': 'Name or company *',
      'form.namePlaceholder': 'John Smith',
      'form.phoneLabel': 'Phone / WhatsApp *',
      'form.emailLabel': 'E-mail (optional)',
      'form.notesLabel': 'Area, notes or calculator summary',
      'form.notesPlaceholder': 'E.g. living room 28 m², linear LED, hidden curtain niche 3 linear m',
      'form.notesPlaceholderPlan': 'E.g. flat plan of 48 m² or photos of a living room with a linear LED',
      'form.rodo': 'I consent to the processing of my personal data by NAOMI sp. z o.o. for contact and quotation purposes in accordance with the GDPR.',
      'form.submit': 'Request a free survey →',
      'form.submitPlan': 'Request a plan / photo quote →',
      'form.errRequired': 'Please enter your name or company, your phone number and accept the GDPR consent.',
      'form.errPhone': 'Please enter a valid phone number (at least 9 digits).',
      'form.errEmail': 'Please enter a valid e-mail address or leave the field blank.',
      'form.errDate': 'Please choose your preferred survey date (today or later).',
      'form.successKicker': 'REQUEST READY',
      'form.successTitle': 'Thank you. Your request summary is ready to send.',
      'form.successText': 'To send your details directly to our Warsaw coordinator, choose WhatsApp, Telegram or E-mail:',
      'form.sendWa': 'Send via WhatsApp →',
      'form.sendTg': 'Send via Telegram',
      'form.sendMail': 'Send via E-mail',
      'form.copy': 'Copy summary',
      'form.copied': 'Summary copied — paste it into the Telegram chat or your e-mail message.',
      'form.copyError': 'Automatic copying failed. Please select the summary text and copy it manually.',
      'form.editAgain': 'Edit details',
      'form.sumTitle': 'NAOMI — website enquiry',
      'form.sumClient': 'Client',
      'form.sumPhone': 'Phone / WhatsApp',
      'form.sumEmail': 'E-mail',
      'form.sumVisit': 'Visit',
      'form.sumDetails': 'Details',
      'form.sumCity': 'Warsaw',

      'zone.index': '07 / SERVICE AREA',
      'zone.title': 'Stretch ceilings in Warsaw — all 18 districts',
      'zone.note': 'Free surveys and installations are carried out exclusively within Warsaw. Select your district to fill in the form and book a time slot.',
      'zone.f1Key': 'Coverage',
      'zone.f1Val': 'All 18 districts',
      'zone.f2Key': 'Outside Warsaw',
      'zone.f2Val': 'We do not take orders',
      'zone.f3Key': 'Registered office',
      'zone.f3Val': 'Praga-Południe',
      'zone.hint': 'Select a district from the list to pre-fill the form automatically.',
      'zone.gridLabel': 'Warsaw districts',

      'faq.index': '08 / FAQ',
      'faq.title': 'Stretch ceilings — frequently asked questions',
      'faq.q1': 'What does the «from 100 PLN/m² gross» base rate include?',
      'faq.a1': 'The starting rate covers a membrane from MSD, Bauf or Teqtum in a matte finish, a standard perimeter profile and installation labour. Architectural upgrades such as shadow-gap profiles, recessed LED lines, magnetic tracks and curtain niches are itemised transparently during the free survey.',
      'faq.q2': 'How long does installation take?',
      'faq.a2': 'A standard ceiling in a single room is typically installed within one working day once the custom membrane has been prepared. The work is clean, with no plaster sanding.',
      'faq.q3': 'What happens in case of a water leak from above?',
      'faq.a3': 'A flexible PVC membrane holds the water and protects your interior. Our team safely drains the water, dries the space above the ceiling and restores the membrane to its original tension.',
      'faq.q4': 'How does a shadow-gap profile differ from a standard trim?',
      'faq.a4': 'A shadow-gap profile creates a neat, uniform recess (approx. 6 mm) between the ceiling and the wall with no rubber masking strip, giving a minimalist floating-plane effect.',
      'faq.q5': 'What does the 15-year warranty cover?',
      'faq.a5': 'The 15-year warranty covers the membrane — colour stability, resistance to cracking, and weld and harpoon integrity under normal indoor conditions.',
      'faq.q6': 'Can I buy just the membrane, profiles or accessories?',
      'faq.a6': 'No. Naomi focuses exclusively on turnkey installation. We do not sell materials separately without installation.',
      'faq.q7': 'How much do stretch ceilings cost in Warsaw?',
      'faq.a7': 'The starting rate is from 100 PLN/m² gross for a matte membrane with a standard profile and installation. The final price depends mainly on the area, membrane finish (satin, shadow-gap, acoustic textile) and extras: LED lines, magnetic tracks, hidden curtain niches, spotlights and old ceiling removal. Use the calculator for an indicative gross estimate; we prepare a binding quote after the free survey. The offer is valid for 1 month.',
      'faq.q8': 'Are stretch ceilings suitable for kitchens and bathrooms?',
      'faq.a8': 'Yes. The PVC membrane is moisture-resistant and performs well in the typical conditions of kitchens, bathrooms and utility rooms. During the free survey we help choose the right membrane and profile and advise where a linear LED or hidden curtain niche makes sense.',
      'faq.q9': 'How do I care for a stretch ceiling?',
      'faq.a9': 'For everyday cleaning, a soft dry or slightly damp cloth and a mild cleaning agent are enough. Avoid abrasive pads, steel wool, solvents and harsh detergents. Clean matte finishes especially gently, without rubbing hard.',
      'faq.q10': 'Does Naomi work with companies, architects and developers?',
      'faq.a10': 'Yes. We serve private homeowners, interior design and architecture studios, developers and owners of commercial spaces such as offices, hotels, restaurants and retail units. For businesses we issue VAT invoices, coordinate technical details with the designer and provide a single point of contact throughout the project.',

      'footer.tagline': 'Stretch ceilings, linear LEDs, magnetic tracks and hidden curtain niches. Installation across Warsaw.',
      'footer.navTitle': 'Navigation',
      'footer.contactTitle': 'Contact',
      'footer.legalTitle': 'Company details',
      'footer.rights': 'All rights reserved.',
      'footer.privacy': 'Privacy Policy & GDPR',
      'footer.cookies': 'Cookie settings',

      'privacy.title': 'Privacy Policy & GDPR',
      'privacy.h1': 'Data controller',
      'privacy.p1': 'The controller of personal data submitted via the contact form, e-mail or telephone is NAOMI sp. z o.o., registered in Warsaw (ul. Komorska 8/80, 04-161 Warszawa, Poland; NIP: 1133112684, REGON: 526719221, KRS: 0001064838).',
      'privacy.h2': 'Purposes and legal bases',
      'privacy.p2': 'We process data solely to answer your enquiry, arrange a free survey and prepare a quote — based on Art. 6(1)(b) GDPR (steps prior to entering into a contract) and Art. 6(1)(f) GDPR (legitimate interest: handling enquiries). Providing data is voluntary but necessary to arrange a survey.',
      'privacy.h3': 'Retention period',
      'privacy.p3': 'Data is stored for as long as needed to handle the enquiry and prepare a quote, and no longer than 12 months from the last contact. If a contract is concluded, data is stored for the period required by law (e.g. accounting, warranty and guarantee claims).',
      'privacy.h4': 'Data recipients',
      'privacy.p4': 'Recipients may only include parties supporting enquiry handling: our hosting and e-mail provider, messaging platforms (WhatsApp, Telegram) and Google — for analytics only after consent. We never sell data or share it for marketing purposes.',
      'privacy.h5': 'Your rights',
      'privacy.p5': 'You have the right to access, rectify, erase or restrict processing of your data, to data portability, to object, and to withdraw consent at any time (without affecting the lawfulness of prior processing). You may also lodge a complaint with the President of the Personal Data Protection Office, ul. Stawki 2, 00-193 Warsaw, Poland.',
      'privacy.h6': 'Cookies and Google Analytics 4',
      'privacy.p6': 'The website uses essential cookies and browser storage (to remember your consent choice and language). Google Analytics 4 cookies are loaded only after you click “Accept”. You can change your consent at any time under “Cookie settings”.',
      'privacy.h7': 'Contact',
      'privacy.p7': 'For data protection matters, please contact us at warszawa.naomi@gmail.com or +48 533 413 149.',

      'cookie.text': 'We use essential cookies and — with your consent — Google Analytics 4. Details are available in the Privacy Policy.',
      'cookie.necessary': 'Essential only',
      'cookie.accept': 'Accept',
      'schema.siteName': 'Naomi Warsaw — Stretch Ceilings',
      'schema.businessDescription': 'Stretch ceilings in Warsaw — turnkey installation, recessed linear LED lighting, 48V magnetic tracks, hidden curtain niches, shadow-gap profiles, old ceiling removal and water-damage restoration.',
    },

    ua: {
      'meta.title': 'Натяжні стелі у Варшаві — монтаж під ключ | Naomi',
      'meta.description': 'Натяжні стелі у Варшаві — монтаж під ключ від 100 zł/m² брутто. LED-лінії, магнітні треки 48V, приховані карнизи. 15 років гарантії. Безкоштовний замір.',

      'a11y.skip': 'Перейти до вмісту',
      'a11y.menu': 'Відкрити або закрити меню',
      'a11y.decrease': 'Зменшити значення',
      'a11y.increase': 'Збільшити значення',
      'a11y.closeModal': 'Закрити вікно',

      'lang.groupLabel': 'Вибір мови',
      'nav.groupLabel': 'Головна навігація',
      'nav.systems': 'Системи',
      'nav.calculator': 'Калькулятор',
      'nav.architects': 'Для архітекторів',
      'nav.process': 'Процес',
      'nav.zone': 'Зона виїзду',
      'nav.faq': 'Питання',
      'nav.cta': 'Замір',
      'mobile.cta': 'Безкоштовний замір →',

      'hero.imgAlt': 'Натяжна стеля у варшавській квартирі з LED-лінією та магнітним треком',
      'hero.h1Kicker': 'Натяжні стелі у Варшаві',
      'hero.kicker': 'ВАРШАВА · МОНТАЖ ПІД КЛЮЧ',
      'hero.priceTag': 'ВІД 100 ZŁ / М² БРУТТО',
      'hero.titleLine1': 'Архітектура стелі',
      'hero.titleLine2': 'та точне світло.',
      'hero.lead': 'Натяжні стелі, вбудовані LED-лінії, магнітні трекові системи та приховані карнизні ніші для квартир, офісів і дизайнерських проєктів у Варшаві.',
      'hero.ctaPrimary': 'Замовити безкоштовний замір →',
      'hero.ctaSecondary': 'Розрахувати орієнтовну вартість',
      'hero.spec1': '15 років гарантії на полотно',
      'hero.spec2': 'Полотна MSD · Bauf · Teqtum',
      'hero.spec3': 'Безкоштовний замір зі зразками та 3D',
      'hero.spec4': 'Ціни від 100 zł/м² брутто',

      'statement.index': '01 / СТАНДАРТ',
      'statement.kicker': 'Натяжні стелі під ключ у Варшаві',
      'statement.heading': 'Бездоганна площина без тріщин, видимих вставок та компромісів у світлі.',
      'statement.text': 'Ми виконуємо виключно комплексний монтаж натяжних стель — від лазерного заміру та планування освітлення до чистої здачі готової стелі. Працюємо напряму з власниками квартир і будинків, а також з дизайнерами, архітекторами та комерційними замовниками у Варшаві.',
      'statement.materialsLabel': 'Системи полотен:',

      'systems.index': '02 / РІШЕННЯ',
      'systems.title': 'Натяжні стелі та системи освітлення',
      'systems.note': 'Монтаж натяжних стель під ключ: матові, сатинові та акустичні полотна, вбудовані LED-лінії, магнітні треки 48V, приховані карнизи й тіньовий профіль.',
      'systems.tabsLabel': 'Системи стель',
      'systems.imgAlt.s1': 'Натяжна стеля у квартирі з LED-лінією та магнітним треком',
      'systems.imgAlt.s2': 'Офіс із темною стелею, магнітним треком і контурним LED-підсвічуванням',
      'systems.imgAlt.s3': 'Деталь прихованої карнизної ніші з тіньовим профілем і теплим LED-світлом',
      'systems.imgAlt.s4': 'Комерційний інтер’єр зі стельовим магнітним треком і LED-освітленням',
      'systems.s1.caption': 'Тіньовий профіль без резинки та ідеальний мат',
      'systems.s1.title': 'Натяжні стелі під ключ',
      'systems.s1.price': 'від 100 zł/м² брутто',
      'systems.s1.desc': 'Бездоганно рівна поверхня у матовому, сатиновому чи акустичному виконанні. Монтаж на тіньовому профілі (shadow gap) з чітким чорним зазором по периметру без гумової заглушки.',
      'systems.s2.caption': 'Вбудовані LED-лінії та магнітні треки 48V',
      'systems.s2.title': 'LED-лінії та магнітні треки',
      'systems.s2.price': 'Індивідуальний розрахунок',
      'systems.s2.desc': 'Врівень зі стелею інтегровані світлові лінії, контурне підсвічування та низьковольтні магнітні шинопроводи 48V із вільним переміщенням світильників.',
      'systems.s3.caption': 'Прихована карнизна ніша з теплим підсвічуванням',
      'systems.s3.title': 'Приховані карнизні ніші',
      'systems.s3.price': 'Системи з LED',
      'systems.s3.desc': 'Вбудовані алюмінієві профілі під штори та тюль з опцією теплого лінійного підсвічування. Тканина спадає прямо з площини стелі без видимих шин.',
      'systems.s4.caption': 'Комерційні об’єкти та відновлення після затоплення',
      'systems.s4.title': 'Комерція, демонтаж і ремонт після затоплення',
      'systems.s4.price': 'B2C & B2B',
      'systems.s4.desc': 'Реалізації для офісів, готелів, ресторанів і салонів. Також виконуємо акуратний демонтаж старої стелі, злив води та відновлення полотна після затоплення.',

      'calc.index': '03 / КАЛЬКУЛЯТОР ВАРТОСТІ',
      'calc.title': 'Калькулятор вартості натяжної стелі',
      'calc.subtitle': 'Усі суми вказані у PLN брутто. Точний кошторис фіксуємо на об’єкті після безкоштовного лазерного заміру.',
      'calc.areaLabel': 'Площа приміщень',
      'calc.areaAria': 'Площа в квадратних метрах',
      'calc.typeLabel': 'Система та тип полотна',
      'calc.types.mat': 'Мат / Класичний білий',
      'calc.types.matPrice': 'від 100 zł/m² брутто',
      'calc.types.satin': 'Сатин / Глянець',
      'calc.types.otherPrice': 'орієнтовний розрахунок',
      'calc.types.shadow': 'Тіньовий профіль (Shadow gap)',
      'calc.types.acoustic': 'Акустичний / Тканина',
      'calc.typesNote': 'Базова ставка — від 100 zł/m² брутто. Сатин, тіньовий профіль і акустичне полотно розраховуємо індивідуально — калькулятор показує лише орієнтовний кошторис брутто.',
      'calc.extrasLabel': 'Архітектурне світло та додаткові опції',
      'calc.extras.led': 'Вбудовані LED-лінії (м.п.)',
      'calc.extras.ledRate': 'орієнтовно 240 zł / м.п. брутто',
      'calc.extras.track': 'Магнітний трек (м.п.)',
      'calc.extras.trackRate': 'орієнтовно 320 zł / м.п. брутто',
      'calc.extras.curtain': 'Прихований карниз у ніші (м.п.)',
      'calc.extras.curtainRate': 'орієнтовно 220 zł / м.п. брутто',
      'calc.extras.spots': 'Точкові світильники (шт.)',
      'calc.extras.spotsRate': 'орієнтовно 75 zł / шт. брутто',
      'calc.extras.demontage': 'Демонтаж старої стелі (м²)',
      'calc.extras.demontageRate': 'орієнтовно 35 zł / м² брутто',
      'calc.summaryKicker': 'ОРІЄНТОВНА ВАРТІСТЬ',
      'calc.applyBtn': 'Передати розрахунок у заявку на замір →',
      'calc.disclaimer': 'Розрахунок є орієнтовним. Під час безкоштовного заміру ми підберемо профілі й потужність світла та надамо точний кошторис. Пропозиція дійсна 1 місяць.',
      'calc.rangeLabel': 'Орієнтовний діапазон',
      'calc.brutto': 'брутто',
      'calc.surfaceLine': 'Полотно та монтаж',
      'calc.unit.lm': 'м.п.',
      'calc.unit.pcs': 'шт.',
      'calc.brief.led': 'LED',
      'calc.brief.track': 'Трек',
      'calc.brief.curtain': 'Карниз',
      'calc.brief.spots': 'Світильники',
      'calc.brief.demontage': 'Демонтаж',

      'arch.index': '04 / B2B & АРХІТЕКТОРИ',
      'arch.title': 'Партнерство для дизайнерів інтер’єру та бізнесу',
      'arch.lead': 'Працюємо як з приватними клієнтами, так і з дизайн-студіями, архітекторами, забудовниками та власниками комерційних приміщень. Забезпечуємо точний технічний вузол і чітку координацію робіт на кожному етапі.',
      'arch.p1Key': 'Технічна координація',
      'arch.p1Val': 'Узгодження креслень опускання стелі, вентиляції, блоків живлення LED та карнизних ніш ще до виходу бригади.',
      'arch.p2Key': 'Архітектурний вузол',
      'arch.p2Val': 'Тіньові профілі, вбудовані магнітні треки 48V, світлові лінії під будь-яким кутом і безрамкові карнизи.',
      'arch.p3Key': 'Робота з B2B',
      'arch.p3Val': 'Рахунок-фактура VAT, прозорий кошторис матеріалів і робіт, персональний менеджер у Варшаві.',
      'arch.cta': 'Замовити консультацію по проєкту →',

      'process.index': '05 / ЕТАПИ РОБОТИ',
      'process.title': 'Монтаж натяжної стелі у чотири кроки',
      'process.s1Title': 'Безкоштовний замір або розрахунок по фото',
      'process.s1Desc': 'Виїжджаємо на об’єкт у Варшаві зі зразками MSD, Bauf і Teqtum або робимо попередній розрахунок за вашим планом чи фото.',
      'process.s2Title': 'Кошторис і 3D-візуалізація',
      'process.s2Desc': 'Узгоджуємо схему LED-ліній, магнітних треків, карнизів і потужність освітлення. Ви знаєте фінальну ціну до початку монтажу.',
      'process.s3Title': 'Виготовлення під розмір',
      'process.s3Desc': 'Полотно розкроюється точно під геометрію вашого приміщення, що мінімізує час робіт безпосередньо у квартирі.',
      'process.s4Title': 'Чистий монтаж і 15 років гарантії',
      'process.s4Desc': 'Монтаж відбувається без пилу від шліфування гіпсу. Після завершення робіт ви отримуєте готову стелю з 15-річною гарантією на полотно.',

      'booking.index': '06 / ЗАПИС НА ЗАМІР',
      'booking.title': 'Безкоштовний замір зі зразками та 3D-візуалізацією',
      'booking.lead': 'Привеземо зразки полотен і профілів, зробимо лазерний замір і складемо точний кошторис на місці. Без зобов’язань та без мінімальної площі замовлення.',
      'booking.c1Key': 'Для кого',
      'booking.c1Val': 'Приватні клієнти та компанії (B2C і B2B)',
      'booking.c2Key': 'Що входить',
      'booking.c2Val': 'Замір, зразки, кошторис, консультація по LED і карнизах, опція 3D',
      'booking.c3Key': 'Географія',
      'booking.c3Val': 'Варшава — усі райони',
      'booking.c5Key': 'Термін дії пропозиції',
      'booking.c5Val': '1 місяць від заміру',
      'booking.c4Key': 'Чому безкоштовно',
      'booking.c4Val': 'Точний підбір профілів і світла на замірі гарантує бездоганний результат і прозору фінальну вартість.',
      'booking.directLabel': 'Прямий зв’язок (відповідь протягом дня):',

      'form.modeLabel': 'Оберіть формат звернення',
      'form.modeMeasure': 'Замір зі зразками + 3D',
      'form.modePlan': 'Розрахунок по плану / фото',
      'form.dateLabel': 'Бажана дата',
      'form.districtLabel': 'Район Варшави',
      'form.timeLabel': 'Зручний час',
      'form.nameLabel': 'Ім’я або компанія *',
      'form.namePlaceholder': 'Олександр Коваль',
      'form.phoneLabel': 'Телефон / WhatsApp *',
      'form.emailLabel': 'E-mail (необов’язково)',
      'form.notesLabel': 'Площа, опис або дані з калькулятора',
      'form.notesPlaceholder': 'Напр. вітальня 28 м², LED-лінія, прихований карниз 3 м.п.',
      'form.notesPlaceholderPlan': 'Напр. план квартири 48 м² або фото вітальні з LED-лінією',
      'form.rodo': 'Даю згоду на обробку персональних даних компанією NAOMI sp. z o.o. для зв’язку та підготовки розрахунку згідно з RODO.',
      'form.submit': 'Надіслати заявку на безкоштовний замір →',
      'form.submitPlan': 'Замовити розрахунок по плану / фото →',
      'form.errRequired': 'Будь ласка, вкажіть ім’я або назву компанії, номер телефону та погодьтеся з RODO.',
      'form.errPhone': 'Будь ласка, вкажіть коректний номер телефону (щонайменше 9 цифр).',
      'form.errEmail': 'Будь ласка, вкажіть коректну електронну пошту або залиште поле порожнім.',
      'form.errDate': 'Будь ласка, оберіть бажану дату заміру (не раніше сьогодні).',
      'form.successKicker': 'ЗАЯВКА СФОРМОВАНА',
      'form.successTitle': 'Дякуємо! Підсумок вашої заявки готовий до відправки.',
      'form.successText': 'Щоб передати деталі нашому менеджеру у Варшаві, надішліть готове повідомлення через WhatsApp, Telegram або E-mail:',
      'form.sendWa': 'Надіслати у WhatsApp →',
      'form.sendTg': 'Надіслати у Telegram',
      'form.sendMail': 'Надіслати на E-mail',
      'form.copy': 'Копіювати підсумок',
      'form.copied': 'Підсумок скопійовано — вставте його у вікні Telegram або в листі.',
      'form.copyError': 'Не вдалося скопіювати автоматично. Виділіть текст підсумку та скопіюйте його вручну.',
      'form.editAgain': 'Змінити дані',
      'form.sumTitle': 'NAOMI — заявка із сайту',
      'form.sumClient': 'Клієнт',
      'form.sumPhone': 'Тел / WhatsApp',
      'form.sumEmail': 'E-mail',
      'form.sumVisit': 'Візит',
      'form.sumDetails': 'Деталі',
      'form.sumCity': 'Варшава',

      'zone.index': '07 / ЗОНА ВИЇЗДУ',
      'zone.title': 'Натяжні стелі у Варшаві — усі 18 районів',
      'zone.note': 'Безкоштовний замір і монтаж виконуємо виключно у Варшаві. Оберіть район, щоб заповнити форму та перейти до запису.',
      'zone.f1Key': 'Покриття',
      'zone.f1Val': 'Усі 18 районів',
      'zone.f2Key': 'За межами Варшави',
      'zone.f2Val': 'Замовлення не приймаємо',
      'zone.f3Key': 'Офіс',
      'zone.f3Val': 'Praga-Południe',
      'zone.hint': 'Оберіть район зі списку — форма заповниться автоматично.',
      'zone.gridLabel': 'Райони Варшави',

      'faq.index': '08 / ЧАСТІ ПИТАННЯ',
      'faq.title': 'Натяжні стелі — часті запитання',
      'faq.q1': 'Що саме входить у ціну «від 100 zł/м² брутто»?',
      'faq.a1': 'Базова ставка включає полотно виробників MSD, Bauf або Teqtum у матовому виконанні, стандартний монтажний профіль та роботу майстрів. Архітектурні рішення — тіньовий профіль, вбудовані LED-лінії, магнітні треки та приховані карнизи — прозоро рахуються під час безкоштовного заміру.',
      'faq.q2': 'Скільки часу займає монтаж?',
      'faq.a2': 'Стандартну стелю в одній кімнаті зазвичай монтуємо за один робочий день після виготовлення полотна під точні розміри. Роботи проходять чисто, без пилу від шліфування.',
      'faq.q3': 'Що робити при затопленні зверху?',
      'faq.a3': 'Еластична ПВХ-плівка утримує воду та захищає ремонт. Наша бригада безпечно зливає воду, просушує простір над стелею та повертає полотно у первинний натяг.',
      'faq.q4': 'Чим тіньовий профіль відрізняється від звичайної вставки?',
      'faq.a4': 'У тіньовому профілі між стелею та стіною залишається рівний естетичний зазор близько 6 мм без гумової заглушки, що створює ефект стелі, яка «ширяє» у повітрі.',
      'faq.q5': 'На що діє 15-річна гарантія?',
      'faq.a5': '15-річна гарантія поширюється на полотно — збереження кольору, відсутність тріщин і герметичність швів та гарпуна при стандартній експлуатації приміщення.',
      'faq.q6': 'Чи можна купити лише полотно, профілі або аксесуари?',
      'faq.a6': 'Ні. Діяльність Naomi — це виключно комплексний монтаж під ключ. Ми не продаємо матеріали окремо, без монтажу.',
      'faq.q7': 'Скільки коштують натяжні стелі у Варшаві?',
      'faq.a7': 'Базова ставка — від 100 zł/m² брутто за матове полотно зі стандартним профілем і монтажем. На фінальну ціну впливають передусім площа, тип полотна (сатин, тіньовий профіль, акустична тканина) та додатки: LED-лінії, магнітні треки, приховані карнизи, точкові світильники й демонтаж старої стелі. Орієнтовну вартість брутто розрахує калькулятор, а точний кошторис ми підготуємо після безкоштовного заміру. Пропозиція дійсна 1 місяць.',
      'faq.q8': 'Чи підходить натяжна стеля для кухні та ванної кімнати?',
      'faq.a8': 'Так. ПВХ-полотно стійке до вологи й добре поводиться в типових умовах кухні, ванної кімнати чи пральні. Під час безкоштовного заміру ми підберемо відповідне полотно й профіль та підкажемо, де доречно закласти LED-лінію або прихований карниз.',
      'faq.q9': 'Як доглядати за натяжною стелею?',
      'faq.a9': 'Для щоденного догляду достатньо м’якої сухої або злегка вологої серветки та м’якого мийного засобу. Уникайте абразивних матеріалів, металевих губок, розчинників і агресивних мийних засобів. Матові полотна очищуйте особливо делікатно, без сильного тертя.',
      'faq.q10': 'Чи працює Naomi з компаніями, архітекторами та забудовниками?',
      'faq.a10': 'Так. Ми обслуговуємо приватних клієнтів, студії дизайну й архітектури, забудовників та власників комерційних об’єктів — офісів, готелів, ресторанів і магазинів. Для бізнесу виставляємо рахунки-фактури VAT, координуємо технічні деталі з дизайнером і забезпечуємо єдину точку контакту протягом проєкту.',

      'footer.tagline': 'Натяжні стелі, LED-лінії, магнітні треки та приховані карнизи. Монтаж у Варшаві.',
      'footer.navTitle': 'Навігація',
      'footer.contactTitle': 'Контакти',
      'footer.legalTitle': 'Реквізити',
      'footer.rights': 'Усі права захищено.',
      'footer.privacy': 'Політика конфіденційності та RODO',
      'footer.cookies': 'Налаштування cookies',

      'privacy.title': 'Політика конфіденційності та RODO',
      'privacy.h1': 'Володілець даних',
      'privacy.p1': 'Володільцем персональних даних, переданих через контактну форму, електронну пошту або телефон, є NAOMI sp. z o.o. (ul. Komorska 8/80, 04-161 Warszawa, NIP: 1133112684, REGON: 526719221, KRS: 0001064838).',
      'privacy.h2': 'Мета та правові підстави',
      'privacy.p2': 'Ми обробляємо дані виключно для відповіді на запит, узгодження безкоштовного заміру та підготовки кошторису — на підставі ст. 6 п. 1 літ. b RODO (дії до укладення договору) та ст. 6 п. 1 літ. f RODO (законний інтерес: обробка запитів). Надання даних є добровільним, але необхідним для узгодження заміру.',
      'privacy.h3': 'Строк зберігання',
      'privacy.p3': 'Дані зберігаємо протягом часу, необхідного для обробки запиту та підготовки кошторису, але не довше 12 місяців від останнього контакту. У разі укладення договору дані зберігаємо протягом строку, передбаченого законодавством (зокрема бухгалтерія, гарантія та претензії).',
      'privacy.h4': 'Отримувачі даних',
      'privacy.p4': 'Отримувачами даних можуть бути лише суб’єкти, що підтримують обробку запитів: постачальник хостингу та електронної пошти, месенджери (WhatsApp, Telegram) і Google — у частині аналітики після надання згоди. Ми не продаємо дані та не передаємо їх для маркетингу.',
      'privacy.h5': 'Права суб’єктів даних',
      'privacy.p5': 'Ви маєте право на доступ до даних, їх виправлення, видалення, обмеження обробки, перенесення, заперечення, а також відкликання згоди в будь-який момент (без впливу на правомірність попередньої обробки). Ви також маєте право подати скаргу до Голови Управління захисту персональних даних (UODO), ul. Stawki 2, 00-193 Warszawa.',
      'privacy.h6': 'Файли cookies і Google Analytics 4',
      'privacy.p6': 'Сайт використовує необхідні файли cookies та локальне сховище браузера (запам’ятовування рішення про згоду та вибраної мови). Аналітичні cookies Google Analytics 4 завантажуємо лише після натискання «Прийняти». Згоду можна змінити в будь-який момент у розділі «Налаштування cookies».',
      'privacy.h7': 'Контакти',
      'privacy.p7': 'З питань персональних даних звертайтеся: warszawa.naomi@gmail.com або +48 533 413 149.',

      'cookie.text': 'Ми використовуємо необхідні файли cookies, а також — за вашою згодою — аналітику Google Analytics 4. Деталі — у Політиці конфіденційності.',
      'cookie.necessary': 'Лише необхідні',
      'cookie.accept': 'Прийняти',
      'schema.siteName': 'Naomi Варшава — Натяжні стелі',
      'schema.businessDescription': 'Натяжні стелі у Варшаві — монтаж під ключ, вбудовані LED-лінії, магнітні треки 48V, приховані карнизні ніші, тіньовий профіль, демонтаж старої стелі та відновлення після затоплення.',
    }
  };

  let currentLang = 'pl';

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.pl;
    if (dict[key] !== undefined) return dict[key];
    if (TRANSLATIONS.pl[key] !== undefined) return TRANSLATIONS.pl[key];
    return key;
  }

  // ---------- 2. Language Switcher ----------
  const langButtons = $$('.lang-btn');
  const formSubmitBtn = $('#formSubmitBtn');
  const clientNotes = $('#clientNotes');

  // Keeps structured data (LocalBusiness description, WebSite/WebPage, FAQPage) in sync with the active language.
  function updateStructuredData(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.pl;
    const pageUrl = pageUrlFor(lang);
    const schemaLang = SCHEMA_LANG[lang] || 'pl-PL';

    const faqEl = document.getElementById('ld-faq');
    if (faqEl) {
      const items = [];
      for (let i = 1; i <= FAQ_COUNT; i++) {
        const q = dict['faq.q' + i];
        const a = dict['faq.a' + i];
        if (q && a) {
          items.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
        }
      }
      faqEl.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: schemaLang, mainEntity: items }, null, 2);
    }

    const bizEl = document.getElementById('ld-business');
    if (bizEl && dict['schema.businessDescription']) {
      try {
        const biz = JSON.parse(bizEl.textContent);
        biz.description = dict['schema.businessDescription'];
        bizEl.textContent = JSON.stringify(biz, null, 2);
      } catch (err) {
        // Keep the static JSON-LD if it cannot be parsed.
      }
    }

    const wsEl = document.getElementById('ld-website');
    if (wsEl) {
      try {
        const graph = JSON.parse(wsEl.textContent);
        const nodes = graph['@graph'] || [];
        const site = nodes.find((n) => n['@type'] === 'WebSite');
        const page = nodes.find((n) => n['@type'] === 'WebPage');
        if (site) {
          site.name = dict['schema.siteName'];
          site.description = dict['meta.description'];
          site.inLanguage = schemaLang;
        }
        if (page) {
          page.url = pageUrl;
          page['@id'] = pageUrl + '#webpage';
          page.name = dict['meta.title'];
          page.description = dict['meta.description'];
          page.inLanguage = schemaLang;
        }
        wsEl.textContent = JSON.stringify(graph, null, 2);
      } catch (err) {
        // Keep the static JSON-LD if it cannot be parsed.
      }
    }
  }

  function applyLanguage(lang, persist) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.lang = lang === 'ua' ? 'uk' : lang;
    document.documentElement.dataset.lang = lang;
    document.title = dict['meta.title'];

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    $$('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    $$('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    $$('[data-i18n-content]').forEach((el) => {
      const key = el.getAttribute('data-i18n-content');
      if (dict[key] !== undefined) el.setAttribute('content', dict[key]);
    });

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) {
      metaDesc.setAttribute('content', dict['meta.description']);
    }

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale && OG_LOCALES[lang]) {
      ogLocale.setAttribute('content', OG_LOCALES[lang]);
    }

    // Canonical + og:url follow the active language (?lang=en / ?lang=ua)
    const pageUrl = pageUrlFor(lang);
    const canonicalLink = document.getElementById('canonicalLink');
    if (canonicalLink) canonicalLink.setAttribute('href', pageUrl);
    const ogUrl = document.getElementById('ogUrl');
    if (ogUrl) ogUrl.setAttribute('content', pageUrl);

    langButtons.forEach((btn) => {
      const active = btn.dataset.setLang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (persist) {
      storageSet(STORAGE_KEYS.lang, lang);
      // Keep the shareable localized URL in sync without reloading the page
      try {
        const url = new URL(window.location.href);
        if (lang === 'pl') url.searchParams.delete('lang');
        else url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.href);
      } catch (err) {
        // History API may be unavailable in some local preview contexts.
      }
    }

    updateStructuredData(lang);

    // Clear validation messages so they never stay in the previous language
    const errEl = document.getElementById('formError');
    if (errEl) errEl.textContent = '';
    $$('.form-input.is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
      el.removeAttribute('aria-invalid');
    });
    $$('.rodo-check.is-invalid').forEach((el) => el.classList.remove('is-invalid'));

    // Dependable UI fragments that combine multiple translated keys
    syncSystemText();
    updateModeTexts();
    renderCalc();
    $('#copyStatus').textContent = '';
    window.requestAnimationFrame(refreshFaqHeights);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang, true));
  });

  // ---------- 3. Header Scroll, Progress Hairline & Mobile Menu ----------
  const header = $('#siteHeader');
  const scrollLine = $('#scrollLine');
  const menuToggle = $('#menuToggle');
  const mobileDrawer = $('#mobileDrawer');
  const privacyModal = $('#privacyModal');
  let menuOpen = false;
  let scrollTicking = false;

  function updateScrollUI() {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
    scrollLine.style.width = pct.toFixed(2) + '%';
    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  function syncScrollLock() {
    const modalOpen = !privacyModal.hidden;
    document.body.classList.toggle('no-scroll', menuOpen || modalOpen);
    refreshMobileCta();
  }

  function setMenu(open, restoreFocus) {
    menuOpen = open;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.classList.toggle('is-open', open);
    syncScrollLock();
    if (open) {
      const firstLink = mobileDrawer.querySelector('a');
      if (firstLink) firstLink.focus({ preventScroll: true });
    } else if (restoreFocus) {
      menuToggle.focus({ preventScroll: true });
    }
  }

  menuToggle.addEventListener('click', () => setMenu(!menuOpen, !menuOpen));

  $$('a', mobileDrawer).forEach((link) => {
    link.addEventListener('click', () => setMenu(false, false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080 && menuOpen) setMenu(false, false);
  });

  // ---------- 4. Scroll Reveal ----------
  const revealEls = $$('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Preload showcase images so switching between systems never flashes
  ['assets/hero-ceiling.webp', 'assets/commercial-track.webp', 'assets/detail-curtain-led.webp'].forEach((src) => {
    const preload = new Image();
    preload.src = src;
  });

  // ---------- 5. Interactive Systems Showcase ----------
  const systemItems = $$('.system-item');
  const systemPanel = $('#systemPanel');
  const systemSource = $('#systemVisualSource');
  const systemImg = $('#systemVisualImg');
  const systemCode = $('#systemCaptionCode');
  const systemTitle = $('#systemCaptionTitle');
  let activeSystemIdx = 0;
  let systemFadeTimer = null;

  function syncSystemText() {
    const idx = activeSystemIdx;
    systemCode.textContent = 'SYS — 0' + (idx + 1);
    systemTitle.textContent = t('systems.s' + (idx + 1) + '.caption');
    systemImg.setAttribute('alt', t('systems.imgAlt.s' + (idx + 1)));
  }

  function selectSystem(idx, moveFocus) {
    activeSystemIdx = idx;
    const item = systemItems[idx];

    systemItems.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    syncSystemText();

    const nextSrc = item.dataset.imgJpg;
    const nextWebp = item.dataset.imgWebp;
    if (nextSrc && systemImg.getAttribute('src') !== nextSrc) {
      if (systemFadeTimer) window.clearTimeout(systemFadeTimer);
      systemImg.classList.add('is-fading');
      systemFadeTimer = window.setTimeout(() => {
        if (systemSource && nextWebp) systemSource.setAttribute('srcset', nextWebp);
        systemImg.setAttribute('src', nextSrc);
        systemImg.classList.remove('is-fading');
        systemFadeTimer = null;
      }, prefersReducedMotion ? 0 : 200);
    }

    if (moveFocus) item.focus();
  }

  systemItems.forEach((item, idx) => {
    item.addEventListener('click', () => selectSystem(idx, false));
    item.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % systemItems.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + systemItems.length) % systemItems.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = systemItems.length - 1;
      if (next !== null) {
        e.preventDefault();
        selectSystem(next, true);
      }
    });
  });

  // ---------- 6. Cost Calculator ----------
  const calcState = {
    area: 32,
    rate: 100,
    typeKey: 'mat',
    led: 4,
    track: 0,
    curtain: 3,
    spots: 4,
    demontage: 0
  };

  const RATES = {
    led: 240,
    track: 320,
    curtain: 220,
    spots: 75,
    demontage: 35
  };

  const CALC_LIMITS = {
    led: [0, 100],
    track: [0, 100],
    curtain: [0, 100],
    spots: [0, 100],
    demontage: [0, 300]
  };

  const AREA_MIN = 5;
  const AREA_MAX = 300;

  const areaRange = $('#calcAreaRange');
  const areaInput = $('#calcAreaInput');
  const calcTotalEl = $('#calcTotal');
  const calcRangeEl = $('#calcRange');
  const calcBreakdownEl = $('#calcBreakdown');
  const calcTypeButtons = $$('#calcTypeGroup .segment-btn');
  const stepButtons = $$('.step-btn');

  function formatPLN(val) {
    // Group thousands with a regular space so 4-digit amounts also read as "5 120 zł"
    // (some ICU builds skip grouping for 4-digit numbers in pl-PL).
    const rounded = Math.round(val);
    return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' zł';
  }

  function calcTotals() {
    const baseCost = calcState.area * calcState.rate;
    const ledCost = calcState.led * RATES.led;
    const trackCost = calcState.track * RATES.track;
    const curtainCost = calcState.curtain * RATES.curtain;
    const spotsCost = calcState.spots * RATES.spots;
    const demontageCost = calcState.demontage * RATES.demontage;
    return {
      baseCost,
      ledCost,
      trackCost,
      curtainCost,
      spotsCost,
      demontageCost,
      total: baseCost + ledCost + trackCost + curtainCost + spotsCost + demontageCost
    };
  }

  function renderCalc() {
    const costs = calcTotals();
    const total = costs.total;
    const low = Math.round((total * 0.95) / 10) * 10;
    const high = Math.round((total * 1.1) / 10) * 10;

    calcTotalEl.textContent = formatPLN(total);
    calcRangeEl.textContent = t('calc.rangeLabel') + ': ' + formatPLN(low) + ' – ' + formatPLN(high) + ' ' + t('calc.brutto');

    const lines = [
      {
        label: t('calc.surfaceLine') + ' (' + calcState.area + ' m² × ' + calcState.rate + ' zł/m²)',
        amount: costs.baseCost
      }
    ];
    if (calcState.led > 0) lines.push({ label: t('calc.extras.led') + ' × ' + calcState.led, amount: costs.ledCost });
    if (calcState.track > 0) lines.push({ label: t('calc.extras.track') + ' × ' + calcState.track, amount: costs.trackCost });
    if (calcState.curtain > 0) lines.push({ label: t('calc.extras.curtain') + ' × ' + calcState.curtain, amount: costs.curtainCost });
    if (calcState.spots > 0) lines.push({ label: t('calc.extras.spots') + ' × ' + calcState.spots, amount: costs.spotsCost });
    if (calcState.demontage > 0) lines.push({ label: t('calc.extras.demontage') + ' × ' + calcState.demontage, amount: costs.demontageCost });

    const fragment = document.createDocumentFragment();
    lines.forEach((line) => {
      const row = document.createElement('div');
      row.className = 'breakdown-line';
      const name = document.createElement('span');
      name.textContent = line.label;
      const amount = document.createElement('strong');
      amount.textContent = formatPLN(line.amount);
      row.appendChild(name);
      row.appendChild(amount);
      fragment.appendChild(row);
    });
    calcBreakdownEl.textContent = '';
    calcBreakdownEl.appendChild(fragment);

    const pct = ((calcState.area - AREA_MIN) / (AREA_MAX - AREA_MIN)) * 100;
    areaRange.style.setProperty('--fill', Math.max(0, Math.min(100, pct)).toFixed(2) + '%');
  }

  function setArea(value, syncInput) {
    const v = Math.max(AREA_MIN, Math.min(AREA_MAX, Math.round(value)));
    calcState.area = v;
    areaRange.value = String(v);
    if (syncInput) areaInput.value = String(v);
    renderCalc();
  }

  areaRange.addEventListener('input', () => {
    setArea(Number(areaRange.value), true);
  });

  areaInput.addEventListener('input', () => {
    const raw = areaInput.value.trim();
    if (raw === '') return;
    const num = Number(raw);
    if (!Number.isFinite(num)) return;
    setArea(num, false);
  });

  function commitAreaInput() {
    const num = Number(areaInput.value);
    setArea(Number.isFinite(num) && areaInput.value.trim() !== '' ? num : AREA_MIN, true);
  }

  areaInput.addEventListener('blur', commitAreaInput);
  areaInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commitAreaInput();
      areaInput.blur();
    }
  });

  calcTypeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      calcTypeButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      calcState.rate = Number(btn.dataset.rate);
      calcState.typeKey = btn.dataset.key;
      renderCalc();
    });
  });

  stepButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      const delta = Number(btn.dataset.delta);
      const limits = CALC_LIMITS[target];
      if (!limits) return;
      const next = Math.max(limits[0], Math.min(limits[1], calcState[target] + delta));
      calcState[target] = next;
      const valEl = $('#val-' + target);
      if (valEl) valEl.textContent = String(next);
      renderCalc();
    });
  });

  const applyCalcBtn = $('#applyCalcBtn');
  applyCalcBtn.addEventListener('click', () => {
    const costs = calcTotals();
    const parts = [
      calcState.area + ' m² (' + t('calc.types.' + calcState.typeKey) + ')'
    ];
    if (calcState.led > 0) parts.push(t('calc.brief.led') + ': ' + calcState.led + ' ' + t('calc.unit.lm'));
    if (calcState.track > 0) parts.push(t('calc.brief.track') + ': ' + calcState.track + ' ' + t('calc.unit.lm'));
    if (calcState.curtain > 0) parts.push(t('calc.brief.curtain') + ': ' + calcState.curtain + ' ' + t('calc.unit.lm'));
    if (calcState.spots > 0) parts.push(t('calc.brief.spots') + ': ' + calcState.spots + ' ' + t('calc.unit.pcs'));
    if (calcState.demontage > 0) parts.push(t('calc.brief.demontage') + ': ' + calcState.demontage + ' m²');
    parts.push('~ ' + formatPLN(costs.total) + ' ' + t('calc.brutto'));

    clientNotes.value = parts.join(' · ');

    // Make sure the visitor lands on the on-site survey mode
    setMode('measurement');

    const bookingSection = $('#pomiar');
    bookingSection.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });

    clientNotes.classList.remove('is-prefilled');
    // Force style recalculation so the animation can be replayed on repeated clicks
    void clientNotes.offsetWidth;
    clientNotes.classList.add('is-prefilled');
    window.setTimeout(() => clientNotes.classList.remove('is-prefilled'), 1900);

    window.setTimeout(() => {
      clientNotes.focus({ preventScroll: true });
      const end = clientNotes.value.length;
      try {
        clientNotes.setSelectionRange(end, end);
      } catch (err) {
        // Some input types do not support selection ranges; safe to ignore.
      }
    }, prefersReducedMotion ? 0 : 420);
  });

  // ---------- 7. Booking Form ----------
  const offerModeBtns = $$('#offerModeGroup .mode-btn');
  const scheduleFields = $('#scheduleFields');
  const timeSlotWrap = $('#timeSlotGroupWrap');
  const timePills = $$('#timeSlots .time-pill');
  const bookDate = $('#bookDate');
  const bookDistrict = $('#bookDistrict');
  let selectedMode = 'measurement';
  let selectedTime = '09:00–12:00';

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  bookDate.min = toISODate(today);
  bookDate.value = toISODate(tomorrow);

  function updateModeTexts() {
    const isMeasurement = selectedMode === 'measurement';
    if (formSubmitBtn) formSubmitBtn.textContent = t(isMeasurement ? 'form.submit' : 'form.submitPlan');
    if (clientNotes) clientNotes.setAttribute('placeholder', t(isMeasurement ? 'form.notesPlaceholder' : 'form.notesPlaceholderPlan'));
  }

  function setMode(mode) {
    selectedMode = mode === 'plan' ? 'plan' : 'measurement';
    const isMeasurement = selectedMode === 'measurement';

    offerModeBtns.forEach((b) => {
      const active = b.dataset.mode === selectedMode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    scheduleFields.hidden = !isMeasurement;
    timeSlotWrap.hidden = !isMeasurement;
    updateModeTexts();
  }

  offerModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  timePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      timePills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });
      selectedTime = pill.dataset.time;
    });
  });

  // Sync highlights in the district list with the select value
  const zoneCells = $$('.zone-cell');

  function syncZoneSelection() {
    zoneCells.forEach((cell) => {
      cell.classList.toggle('is-selected', cell.dataset.district === bookDistrict.value);
    });
  }

  bookDistrict.addEventListener('change', syncZoneSelection);

  zoneCells.forEach((cell) => {
    cell.addEventListener('click', () => {
      bookDistrict.value = cell.dataset.district;
      syncZoneSelection();
      setMode('measurement');
      const bookingSection = $('#pomiar');
      bookingSection.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      window.setTimeout(() => {
        bookDistrict.focus({ preventScroll: true });
      }, prefersReducedMotion ? 0 : 420);
    });
  });

  const bookingForm = $('#bookingForm');
  const bookingSuccess = $('#bookingSuccess');
  const formError = $('#formError');
  const rodoConsent = $('#rodoConsent');
  const rodoLabel = rodoConsent.closest('.rodo-check');
  const clientName = $('#clientName');
  const clientPhone = $('#clientPhone');
  const clientEmail = $('#clientEmail');
  const sendWhatsappLink = $('#sendWhatsappLink');
  const sendMailLink = $('#sendMailLink');
  const copyStatus = $('#copyStatus');
  const bookingSummaryText = $('#bookingSummaryText');
  let lastSummaryText = '';

  function setInvalid(el, invalid) {
    if (!el) return;
    el.classList.toggle('is-invalid', invalid);
    if (invalid) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  }

  [clientName, clientPhone, clientEmail, bookDate].forEach((el) => {
    el.addEventListener('input', () => setInvalid(el, false));
    el.addEventListener('change', () => setInvalid(el, false));
  });
  rodoConsent.addEventListener('change', () => {
    if (rodoConsent.checked) rodoLabel.classList.remove('is-invalid');
  });

  function renderBookingSummary() {
    const name = clientName.value.trim();
    const phone = clientPhone.value.trim();
    const email = clientEmail.value.trim();
    const district = bookDistrict.value;
    const notes = clientNotes.value.trim();
    const modeLabel = t(selectedMode === 'measurement' ? 'form.modeMeasure' : 'form.modePlan');

    const lines = [
      'NAOMI — ' + modeLabel,
      t('form.sumClient') + ': ' + name,
      t('form.sumPhone') + ': ' + phone
    ];
    if (email) lines.push(t('form.sumEmail') + ': ' + email);
    if (selectedMode === 'measurement') {
      lines.push(t('form.sumVisit') + ': ' + t('form.sumCity') + ' (' + district + '), ' + (bookDate.value || '-') + ', ' + selectedTime);
    }
    if (notes) lines.push(t('form.sumDetails') + ': ' + notes);
    return lines.join('\n');
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = clientName.value.trim();
    const phone = clientPhone.value.trim();
    const email = clientEmail.value.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    const emailOk = email === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    const dateOk = selectedMode !== 'measurement' || (bookDate.value !== '' && bookDate.value >= bookDate.min);
    const rodoOk = rodoConsent.checked;

    const errors = [];
    let firstInvalid = null;

    const fail = (el, message) => {
      setInvalid(el, true);
      if (errors.indexOf(message) === -1) errors.push(message);
      if (!firstInvalid) firstInvalid = el;
    };

    if (!name) fail(clientName, t('form.errRequired'));
    if (!phone) fail(clientPhone, t('form.errRequired'));
    else if (phoneDigits.length < 9) fail(clientPhone, t('form.errPhone'));
    if (!emailOk) fail(clientEmail, t('form.errEmail'));
    if (!dateOk) fail(bookDate, t('form.errDate'));
    if (!rodoOk) {
      rodoLabel.classList.add('is-invalid');
      if (errors.indexOf(t('form.errRequired')) === -1) errors.push(t('form.errRequired'));
      if (!firstInvalid) firstInvalid = rodoConsent;
    }

    if (errors.length > 0) {
      formError.textContent = errors.join(' ');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    formError.textContent = '';
    setInvalid(clientName, false);
    setInvalid(clientPhone, false);
    setInvalid(clientEmail, false);
    setInvalid(bookDate, false);
    rodoLabel.classList.remove('is-invalid');

    const summary = renderBookingSummary();
    lastSummaryText = summary;
    bookingSummaryText.textContent = summary;

    const encoded = encodeURIComponent(summary);
    const subject = encodeURIComponent(t('form.sumTitle') + ' — ' + name);
    sendWhatsappLink.href = 'https://wa.me/' + SITE_CONFIG.phone.replace(/\D/g, '') + '?text=' + encoded;
    sendMailLink.href = 'mailto:' + SITE_CONFIG.mail + '?subject=' + subject + '&body=' + encoded;
    copyStatus.textContent = '';

    bookingForm.hidden = true;
    bookingSuccess.hidden = false;

    // GA4 lead event fires only if analytics was loaded after cookie consent
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', { method: selectedMode });
    }

    const successTitle = bookingSuccess.querySelector('.success-title');
    if (successTitle) {
      successTitle.setAttribute('tabindex', '-1');
      successTitle.focus({ preventScroll: true });
    }
  });

  $('#resetFormBtn').addEventListener('click', () => {
    bookingSuccess.hidden = true;
    bookingForm.hidden = false;
    copyStatus.textContent = '';
    clientName.focus({ preventScroll: true });
  });

  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  $('#copySummaryBtn').addEventListener('click', async () => {
    if (!lastSummaryText) return;
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(lastSummaryText);
        copied = true;
      } catch (err) {
        copied = false;
      }
    }
    if (!copied) copied = legacyCopy(lastSummaryText);

    copyStatus.textContent = copied ? t('form.copied') : t('form.copyError');
  });

  // ---------- 8. FAQ Accordion ----------
  const faqItems = $$('.faq-item');

  function refreshFaqHeights() {
    faqItems.forEach((item) => {
      if (!item.classList.contains('is-open')) return;
      const a = item.querySelector('.faq-a');
      if (a) {
        a.style.maxHeight = 'none';
        const h = a.scrollHeight;
        a.style.maxHeight = h + 'px';
      }
    });
  }

  faqItems.forEach((item) => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', String(open));
      a.style.maxHeight = open ? a.scrollHeight + 'px' : '0px';
    });
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(refreshFaqHeights, 150);
  });

  // ---------- 9. Mobile Sticky CTA ----------
  const mobileCta = $('#mobileCta');
  const mobileCtaHero = $('.hero');
  const mobileCtaBooking = $('#pomiar');
  const mobileCtaFooter = $('.site-footer');
  let mobileCtaShown = false;
  let mobileCtaTicking = false;

  function refreshMobileCta() {
    if (!mobileCta) return;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const heroBottom = mobileCtaHero ? mobileCtaHero.getBoundingClientRect().bottom : 0;
    const bookingRect = mobileCtaBooking ? mobileCtaBooking.getBoundingClientRect() : null;
    const footerRect = mobileCtaFooter ? mobileCtaFooter.getBoundingClientRect() : null;
    const bookingInView = bookingRect ? bookingRect.top < vh && bookingRect.bottom > 0 : false;
    const footerInView = footerRect ? footerRect.top < vh : false;
    const cookieEl = document.getElementById('cookieBar');
    const cookieOpen = cookieEl ? !cookieEl.hidden : false;

    const shouldShow =
      window.innerWidth <= 680 &&
      heroBottom < vh * 0.4 &&
      !bookingInView &&
      !footerInView &&
      !cookieOpen &&
      !menuOpen &&
      privacyModal.hidden;

    if (shouldShow === mobileCtaShown) return;
    mobileCtaShown = shouldShow;
    mobileCta.classList.toggle('is-visible', shouldShow);
    mobileCta.setAttribute('aria-hidden', String(!shouldShow));
    if ('inert' in mobileCta) mobileCta.inert = !shouldShow;
  }

  window.addEventListener('scroll', () => {
    if (mobileCtaTicking) return;
    mobileCtaTicking = true;
    window.requestAnimationFrame(() => {
      mobileCtaTicking = false;
      refreshMobileCta();
    });
  }, { passive: true });

  window.addEventListener('resize', refreshMobileCta);

  // ---------- 10. Privacy Modal, Cookies & GA4 (consent-gated) ----------
  const cookieBar = $('#cookieBar');
  const cookieAcceptBtn = $('#cookieAcceptBtn');
  const cookieNecessaryBtn = $('#cookieNecessaryBtn');
  const closePrivacyBtn = $('#closePrivacyBtn');
  let lastModalTrigger = null;

  function loadGA4() {
    const id = SITE_CONFIG.ga4MeasurementId;
    if (!id) return;
    window['ga-disable-' + id] = false;
    if (window.__naomiGaLoaded) return;
    window.__naomiGaLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);
  }

  function disableGA4() {
    const id = SITE_CONFIG.ga4MeasurementId;
    if (id) window['ga-disable-' + id] = true;
  }

  function openPrivacyModal(trigger) {
    lastModalTrigger = trigger || null;
    if (menuOpen) setMenu(false, false);
    privacyModal.hidden = false;
    syncScrollLock();
    closePrivacyBtn.focus({ preventScroll: true });
  }

  function closePrivacyModal() {
    if (privacyModal.hidden) return;
    privacyModal.hidden = true;
    syncScrollLock();
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus({ preventScroll: true });
    }
    lastModalTrigger = null;
  }

  $$('[data-open-privacy]').forEach((btn) => {
    btn.addEventListener('click', () => openPrivacyModal(btn));
  });
  closePrivacyBtn.addEventListener('click', closePrivacyModal);
  privacyModal.addEventListener('mousedown', (e) => {
    if (e.target === privacyModal) closePrivacyModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!privacyModal.hidden) {
        closePrivacyModal();
      } else if (menuOpen) {
        setMenu(false, true);
      }
    }
    if (e.key === 'Tab' && !privacyModal.hidden) {
      const focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', privacyModal)
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  const savedConsent = storageGet(STORAGE_KEYS.consent);
  if (!savedConsent) {
    cookieBar.hidden = false;
  } else if (savedConsent === 'all') {
    loadGA4();
  }
  refreshMobileCta();

  cookieAcceptBtn.addEventListener('click', () => {
    storageSet(STORAGE_KEYS.consent, 'all');
    cookieBar.hidden = true;
    refreshMobileCta();
    loadGA4();
  });

  cookieNecessaryBtn.addEventListener('click', () => {
    storageSet(STORAGE_KEYS.consent, 'necessary');
    cookieBar.hidden = true;
    refreshMobileCta();
    disableGA4();
  });

  $('#openCookieSettingsBtn').addEventListener('click', () => {
    cookieBar.hidden = false;
    refreshMobileCta();
    cookieNecessaryBtn.focus({ preventScroll: true });
  });

  // ---------- 11. Init ----------
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = storageGet(STORAGE_KEYS.lang);
  const initialLang = TRANSLATIONS[urlLang] ? urlLang : (TRANSLATIONS[savedLang] ? savedLang : 'pl');

  setMode('measurement');
  renderCalc();
  applyLanguage(initialLang, Boolean(TRANSLATIONS[urlLang]) || initialLang !== 'pl');
  syncZoneSelection();
})();
