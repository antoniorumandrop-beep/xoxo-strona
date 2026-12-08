/* =========================================================================
   XOXO Beauty Lab — JEDYNY plik konfiguracyjny.
   Zmieniasz tu godziny, bufor, ceny i zabiegi — reszta systemu się dostosuje
   (i strona, i kalendarz, i maile). Nie ma tu żadnych haseł ani kluczy.
   ========================================================================= */

/* Dane firmy (NAP: nazwa, adres, telefon). JEDYNE miejsce, w którym są zapisane
   — korzysta z nich strona, dane strukturalne dla Google, maile i kalendarz.
   Zmiana tutaj przechodzi wszędzie naraz, więc nic się nie rozjedzie. */
export const STUDIO = {
  nazwa: 'XOXO Beauty Lab',
  ulica: 'ul. Cmentarna 28',
  kod: '59-500',
  miasto: 'Złotoryja',
  wojewodztwo: 'dolnośląskie',
  kraj: 'PL',
  /* telefony w formacie do klikania; pierwszy jest główny */
  telefony: ['+48697061471', '+48695369875'],
  /* kto odbiera dany numer — ta sama kolejność co w `telefony` */
  osobyTelefonow: ['Oliwia', 'Ilona'],
  email: 'xoxo.beautylabb@gmail.com',
  www: 'https://www.xoxobeautylab.pl',
  instagram: 'https://www.instagram.com/xoxo_beautylab',
  mapa: 'https://maps.google.com/?q=Cmentarna+28,+59-500+Z%C5%82otoryja',
  /* współrzędne budynku, potwierdzone w OpenStreetMap */
  geo: { szerokosc: 51.1314614, dlugosc: 15.9279347 },
  strefa: 'Europe/Warsaw',   // strefa czasowa studia — nie zmieniaj bez potrzeby
};

/* Dojazd samochodem z okolicznych miast (z rynku do studia). Źródło: trasy
   OpenStreetMap, sprawdzone 2026-12-08. Pokazywane w sekcji „Dojazd”. */
export const DOJAZD = [
  { miasto: 'Chojnów', zMiasta: 'Chojnowa', km: 17, minut: 20 },
  { miasto: 'Legnica', zMiasta: 'Legnicy',  km: 19, minut: 25 },
  { miasto: 'Jawor',   zMiasta: 'Jawora',   km: 23, minut: 30 },
];

/* Gotowe formy do wyświetlania — składane z powyższych pól, nigdy wpisywane ręcznie. */
STUDIO.adres = `${STUDIO.ulica}, ${STUDIO.kod} ${STUDIO.miasto}`;
STUDIO.telefon = STUDIO.telefony[0].replace(/^(\+48)(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4');
STUDIO.domena = STUDIO.www.replace(/^https?:\/\//, '');

/* --- GODZINY PRACY ---------------------------------------------------------
   Klucz = dzień tygodnia: 0 = niedziela, 1 = poniedziałek ... 6 = sobota.
   [od, do] w pełnych godzinach.  null = ZAMKNIĘTE.
   Wizyta musi zmieścić się w całości (razem z buforem) przed godziną zamknięcia.
--------------------------------------------------------------------------- */
export const GODZINY_PRACY = {
  0: [10, 15],   // niedziela  10–15
  1: null,       // poniedziałek — zamknięte
  2: null,       // wtorek — zamknięte
  3: null,       // środa — zamknięte
  4: null,       // czwartek — zamknięte
  5: [9, 20],    // piątek     9–20
  6: [9, 20],    // sobota     9–20
};

/* --- ZASADY REZERWACJI --------------------------------------------------- */
export const REZERWACJE = {
  bufor: 10,             // min — przerwa między klientkami, doliczana do długości wizyty
  konsultacja: 10,       // min — pierwsza wizyta, GRATIS
  minGodzin: 12,         // najwcześniej tyle godzin od teraz
  odwolanieGodzin: 12,   // do ilu godzin przed wizytą można odwołać (tylko treść maila)
  krokSlotu: 15,         // co ile minut proponujemy start wizyty
  maxDniNaprzod: 21,     // ile dni do przodu pokazujemy w kalendarzu
  maxZabiegow: 10,       // zabezpieczenie: więcej zabiegów w jednej rezerwacji = błąd
  maxMinutWizyty: 480,   // zabezpieczenie: dłuższa wizyta = błąd
};

/* --- OCHRONA PRZED BOTAMI --------------------------------------------------
   Trzy proste zabezpieczenia, żadne nie przeszkadza prawdziwej klientce.
   Gdyby kiedyś okazały się za ostre, wystarczy poluzować liczby tutaj
   albo ustawić `wlaczona: false`.
--------------------------------------------------------------------------- */
export const OCHRONA = {
  wlaczona: true,
  /* Najkrótszy realny czas wypełniania formularza. Człowiek musi wybrać
     zabieg, dzień, poczekać na godziny i wpisać trzy pola — to minimum
     kilkanaście sekund. Bot wysyła natychmiast. */
  minSekundNaFormularz: 8,
  /* Ile rezerwacji z jednego łącza w danym oknie czasu. Rodzina z jednego
     wi-fi spokojnie się mieści; bot zapychający kalendarz — nie. */
  maxRezerwacjiZLacza: 5,
  oknoMinut: 15,
};

/* --- DNI WOLNE / URLOP -----------------------------------------------------
   Szybki sposób na zamknięcie studia w konkretne dni: 'YYYY-MM-DD'.
   (Można też po prostu wstawić całodniowe wydarzenie w Google Calendar —
   ono zablokuje termin tak samo.)
--------------------------------------------------------------------------- */
export const DNI_ZAMKNIETE = [
  // '2026-12-24',
];

/* --- CENNIK / ZABIEGI ------------------------------------------------------
   id  — nie zmieniaj po uruchomieniu (trafia w linki i w wysyłkę formularza)
   czas — minuty samego zabiegu, BEZ bufora
   pelnaNazwa — (opcjonalnie) nazwa do kalendarza i maili, gdy sama `nazwa`
           byłaby niejednoznaczna poza swoją kategorią.
   seria — (opcjonalnie) cena pakietu: x3 = seria 3 zabiegów, x5 = 4 + 1 gratis.
           Pakiet pokazujemy tylko w cenniku na stronie; rezerwacja online
           zawsze zapisuje pojedynczą wizytę w cenie `cena`.
--------------------------------------------------------------------------- */
export const KATEGORIE = [
  {
    id: 'depilacja',
    nazwa: 'Depilacja laserowa',
    technologia: 'SHR + IPL + RF',
    skrotTechnologii: 'SHR',     // krótka wersja — tak zabieg opisujemy w kalendarzu
    otwarta: true,               // ta kategoria jest rozwinięta od razu
    zabiegi: [
      { id: 'dep-wasik',        nazwa: 'Wąsik',                            cena: 119, czas: 15 },
      { id: 'dep-broda',        nazwa: 'Broda',                            cena: 119, czas: 15 },
      { id: 'dep-baczki',       nazwa: 'Baczki',                           cena: 119, czas: 15 },
      { id: 'dep-kark',         nazwa: 'Kark',                             cena: 119, czas: 25 },
      { id: 'dep-pachy',        nazwa: 'Pachy',                            cena: 199, czas: 25 },
      { id: 'dep-bikini',       nazwa: 'Bikini',                           cena: 199, czas: 30 },
      { id: 'dep-bikini-gleb',  nazwa: 'Bikini głębokie',                  cena: 299, czas: 35 },
      { id: 'dep-brzuch',       nazwa: 'Brzuch cały',                      cena: 299, czas: 25 },
      { id: 'dep-klatka',       nazwa: 'Klatka piersiowa',                 cena: 299, czas: 25 },
      { id: 'dep-lydki',        nazwa: 'Łydki',                            cena: 249, czas: 35 },
      { id: 'dep-plecy',        nazwa: 'Plecy (całe)',                     cena: 299, czas: 45 },
      { id: 'dep-posladki',     nazwa: 'Pośladki',                         cena: 199, czas: 20 },
      { id: 'dep-przedramiona', nazwa: 'Przedramiona + łokcie + dłonie',   cena: 249, czas: 45 },
      { id: 'dep-ramiona',      nazwa: 'Ramiona',                          cena: 199, czas: 25 },
      { id: 'dep-uda',          nazwa: 'Uda',                              cena: 299, czas: 25 },
    ],
  },
  {
    id: 'naczynka',
    nazwa: 'Zamykanie naczynek',
    technologia: 'E-Light',
    zabiegi: [
      { id: 'nacz-pojedyncze',  nazwa: 'Pojedyncze naczynko',              cena: 119, czas: 15 },
      { id: 'nacz-nos',         nazwa: 'Nos',                              cena: 169, czas: 30 },
      { id: 'nacz-czolo',       nazwa: 'Czoło',                            cena: 169, czas: 20 },
      { id: 'nacz-broda',       nazwa: 'Broda',                            cena: 169, czas: 15 },
      { id: 'nacz-dlonie',      nazwa: 'Dłonie',                           cena: 199, czas: 20 },
      { id: 'nacz-policzki',    nazwa: 'Policzki + maska',                 cena: 209, czas: 30 },
      { id: 'nacz-szyja',       nazwa: 'Szyja + maska',                    cena: 209, czas: 35 },
      { id: 'nacz-dekolt',      nazwa: 'Dekolt + maska',                   cena: 279, czas: 35 },
      { id: 'nacz-twarz',       nazwa: 'Twarz + maska',                    cena: 309, czas: 60 },
      { id: 'nacz-plecy',       nazwa: 'Plecy',                            cena: 319, czas: 60 },
      { id: 'nacz-tw-dek',      nazwa: 'Twarz + dekolt + maska',           cena: 389, czas: 60 },
      { id: 'nacz-tw-sz-dek',   nazwa: 'Twarz + szyja + dekolt + maska',   cena: 479, czas: 60 },
    ],
  },
  {
    id: 'przebarwienia',
    nazwa: 'Usuwanie przebarwień',
    technologia: 'E-Light',
    zabiegi: [
      { id: 'prz-pojedyncze',   nazwa: 'Pojedyncze przebarwienie',         cena: 89,  czas: 20 },
      { id: 'prz-nos',          nazwa: 'Nos',                              cena: 99,  czas: 20 },
      { id: 'prz-broda',        nazwa: 'Broda',                            cena: 149, czas: 20 },
      { id: 'prz-czolo',        nazwa: 'Czoło',                            cena: 149, czas: 20 },
      { id: 'prz-dlonie',       nazwa: 'Dłonie',                           cena: 169, czas: 30 },
      { id: 'prz-policzki',     nazwa: 'Policzki',                         cena: 169, czas: 45 },
      { id: 'prz-dekolt',       nazwa: 'Dekolt',                           cena: 249, czas: 45 },
      { id: 'prz-twarz',        nazwa: 'Cała twarz',                       cena: 299, czas: 60 },
    ],
  },
  {
    id: 'tradzik',
    nazwa: 'Terapia skóry trądzikowej',
    technologia: 'E-Light',
    nowosc: true,                // pokazuje znaczek „Nowość” na stronie głównej
    zabiegi: [
      // pelnaNazwa — trafia do kalendarza i maili, żeby „Twarz”/„Plecy”
      // nie myliły się z tymi samymi obszarami w innych zabiegach
      { id: 'trad-twarz',       nazwa: 'Twarz',  pelnaNazwa: 'Terapia trądzikowa — twarz', cena: 349, czas: 60 },
      { id: 'trad-plecy',       nazwa: 'Plecy',  pelnaNazwa: 'Terapia trądzikowa — plecy', cena: 299, czas: 60 },
    ],
  },
  {
    id: 'fotoodmladzanie',
    nazwa: 'Fotoodmładzanie',
    technologia: 'SSR',
    zabiegi: [
      { id: 'foto-dlonie',      nazwa: 'Dłonie',                           cena: 249, czas: 30 },
      { id: 'foto-brzuch',      nazwa: 'Brzuch',                           cena: 329, czas: 30 },
      { id: 'foto-przedramiona',nazwa: 'Przedramiona',                     cena: 329, czas: 35 },
      { id: 'foto-ramiona',     nazwa: 'Ramiona',                          cena: 329, czas: 35 },
      { id: 'foto-twarz',       nazwa: 'Twarz',                            cena: 399, czas: 60, seria: { x3: 1049, x5: 1599 } },
      { id: 'foto-szyja-dek',   nazwa: 'Szyja + dekolt',                   cena: 399, czas: 60, seria: { x3: 1049, x5: 1599 } },
      { id: 'foto-tw-sz',       nazwa: 'Twarz + szyja lub dekolt',         cena: 499, czas: 90, seria: { x3: 1349, x5: 1999 } },
      { id: 'foto-tw-sz-dek',   nazwa: 'Twarz + szyja + dekolt',           cena: 599, czas: 90, seria: { x3: 1549, x5: 2399 } },
    ],
  },
];

/* --- PAKIETY DEPILACJI -----------------------------------------------------
   Pokazywane tylko w cenniku na stronie głównej (rezerwacja online zapisuje
   pojedyncze zabiegi). Nazwa pakietu i kwota „oszczędzasz” liczą się same
   z cen pojedynczych zabiegów powyżej — wpisujesz tylko id zabiegów i cenę.
--------------------------------------------------------------------------- */
export const PAKIETY = [
  { zabiegi: ['dep-uda', 'dep-lydki'],                    cena: 500 },
  { zabiegi: ['dep-pachy', 'dep-bikini-gleb', 'dep-lydki'], cena: 699 },
];

/* Wyszukiwarka zabiegu po id — używana przez API, żeby ceny i czasy
   zawsze brały się z serwera, a nie z tego, co przyśle przeglądarka. */
const INDEKS = new Map();
for (const kat of KATEGORIE) {
  for (const z of kat.zabiegi) {
    INDEKS.set(z.id, {
      ...z,
      kategoria: kat.nazwa,
      technologia: kat.technologia,
      technologiaKrotka: kat.skrotTechnologii || kat.technologia,
    });
  }
}

export function znajdzZabieg(id) {
  return INDEKS.get(id) || null;
}
