/* Treści podstron zabiegów na skórę.
   Ceny, czasy i nazwy zabiegów NIE są tu wpisane — biorą się z src/config.js
   (pole `kategoria` wskazuje kategorię). Tu są tylko opisy: te same fakty,
   które są na stronie głównej, rozpisane pod jeden zabieg.
   `adres` trafia w link: /<adres>. Zmiana adresu po wdrożeniu = utrata pozycji w Google. */

export const PODSTRONY = [
  {
    adres: 'zamykanie-naczynek-zlotoryja',
    kategoria: 'naczynka',
    h1: 'Zamykanie naczynek w Złotoryi',
    tytul: 'Zamykanie naczynek Złotoryja — E-Light',
    wstep: 'Rozszerzone naczynka i rumień na twarzy, nosie i dekolcie zamykamy punktowo światłem E-Light. Krótki zabieg, maska łagodząca w cenie przy większych obszarach i plan dobrany na bezpłatnej konsultacji.',
    opis: [
      { naglowek: 'Na czym polega', tekst: 'Technologia E-Light (światło + fala RF) jest pochłaniana przez hemoglobinę w naczynku — podgrzewa je i obkurcza, a organizm stopniowo je wchłania.' },
      { naglowek: 'Jak przebiega', tekst: 'Zabieg punktowy, trwa od kilkunastu do kilkudziesięciu minut. Po zabiegu nakładamy łagodzącą maskę (w cenie, tam gdzie oznaczono).' },
      { naglowek: 'Efekty', tekst: 'Redukcja widocznych naczynek i rumienia, wyrównany koloryt. Zwykle wystarczą 1–3 zabiegi w odstępach ok. 4 tygodni.' },
    ],
    ileZabiegow: 'Zwykle wystarczą 1–3 zabiegi w odstępach około 4 tygodni. Dokładny plan ustalamy na bezpłatnej konsultacji, po obejrzeniu skóry.',
  },
  {
    adres: 'usuwanie-przebarwien-zlotoryja',
    kategoria: 'przebarwienia',
    h1: 'Usuwanie przebarwień w Złotoryi',
    tytul: 'Usuwanie przebarwień Złotoryja — E-Light',
    wstep: 'Plamy posłoneczne, przebarwienia po lecie i z wiekiem rozjaśniamy światłem E-Light — dla równego, świeżego kolorytu skóry twarzy, dłoni i dekoltu.',
    opis: [
      { naglowek: 'Na czym polega', tekst: 'Impuls E-Light rozbija skupiska melaniny odpowiedzialne za ciemne plamy. Przebarwienie chwilowo ciemnieje, a następnie naturalnie się złuszcza.' },
      { naglowek: 'Jak przebiega', tekst: 'Krótki zabieg punktowy. Przez kilka dni miejsce wygląda jak przyciemniona plamka — potem schodzi, odsłaniając jaśniejszą skórę.' },
      { naglowek: 'Efekty', tekst: 'Wyrównany, świeży koloryt skóry. Zwykle 1–3 zabiegi; najlepszy okres to jesień i zima, gdy słońce nie operuje mocno.' },
    ],
    ileZabiegow: 'Zwykle 1–3 zabiegi. Najlepszy okres to jesień i zima, gdy słońce nie operuje mocno — plan ustalamy na bezpłatnej konsultacji.',
  },
  {
    adres: 'fotoodmladzanie-zlotoryja',
    kategoria: 'fotoodmladzanie',
    h1: 'Fotoodmładzanie w Złotoryi',
    tytul: 'Fotoodmładzanie Złotoryja — światło SSR',
    wstep: 'Fotoodmładzanie światłem szerokopasmowym SSR — dla skóry z nierównym kolorytem, drobnymi zmarszczkami i mniejszą jędrnością. Najlepsze efekty budujemy w serii, dlatego twarz, szyję i dekolt można wykupić w pakiecie.',
    opis: [
      { naglowek: 'Dla kogo', tekst: 'Fotoodmładzanie SSR to zabieg dla osób, które zauważają nierówny koloryt, drobne zmarszczki, utratę jędrności lub mniej wyraźny owal twarzy.' },
      { naglowek: 'Cel zabiegu', tekst: 'Jego celem jest stopniowa poprawa wyglądu skóry, jej napięcia i elastyczności.' },
      { naglowek: 'Jak przebiega', tekst: 'Podczas wizyty dobieramy obszar i plan zabiegowy do potrzeb Twojej skóry. Najlepsze efekty budujemy w serii; liczbę wizyt ustalamy indywidualnie.' },
    ],
    ileZabiegow: 'Fotoodmładzanie zalecamy w seriach — liczbę wizyt ustalamy indywidualnie. Na twarz, szyję i dekolt są pakiety: seria 3 zabiegów albo 4 + 1 gratis.',
  },
  {
    adres: 'tradzik-zlotoryja',
    kategoria: 'tradzik',
    h1: 'Terapia skóry trądzikowej w Złotoryi',
    tytul: 'Terapia skóry trądzikowej Złotoryja — E-Light',
    wstep: 'Indywidualnie dobrana terapia światłem E-Light na twarz i plecy — redukcja zmian trądzikowych, wyciszenie stanów zapalnych i lepsza kondycja skóry. Wizyta obejmuje ocenę skóry, oczyszczenie, zabieg i maskę łagodzącą.',
    opis: [
      { naglowek: 'Na czym polega', tekst: 'Technologia E-Light łączy intensywne światło pulsacyjne (IPL) z radiofrekwencją (RF). Wspomaga redukcję zmian zapalnych i poprawia wygląd skóry problematycznej. Terapia obejmuje też przygotowanie skóry i pielęgnację pozabiegową.' },
      { naglowek: 'Wskazania', lista: [
        'Trądzik pospolity, grudki i krostki',
        'Zmiany zapalne na twarzy i plecach',
        'Nadmierne wydzielanie sebum',
        'Zaczerwienienia towarzyszące zmianom trądzikowym',
        'Nawracające niedoskonałości skóry',
      ] },
      { naglowek: 'Efekty', lista: [
        'Stopniowe zmniejszenie liczby zmian zapalnych',
        'Redukcja zaczerwienień i wyciszenie skóry',
        'Lepszy wygląd i ogólna kondycja skóry',
      ] },
    ],
    przebieg: [
      'Konsultacja kosmetologiczna i ocena kondycji skóry.',
      'Oczyszczenie i przygotowanie skóry do zabiegu.',
      'Zabieg E-Light z indywidualnie dobranymi parametrami.',
      'Maska łagodząca, dostosowana do aktualnych potrzeb skóry.',
      'Zalecenia pozabiegowe i wskazówki do pielęgnacji domowej.',
    ],
    uwagaCennik: 'Cena obejmuje przygotowanie skóry, zabieg E-Light oraz maskę pielęgnacyjną.',
    ileZabiegow: 'Liczbę zabiegów i odstępy między wizytami dobieramy indywidualnie — zależnie od rodzaju i nasilenia zmian oraz reakcji skóry na terapię. Kluczowe są systematyczność, dobrze dobrana pielęgnacja domowa, a w razie potrzeby także leczenie dermatologiczne.',
  },
];

export const znajdzPodstrone = (kategoria) => PODSTRONY.find((p) => p.kategoria === kategoria);
