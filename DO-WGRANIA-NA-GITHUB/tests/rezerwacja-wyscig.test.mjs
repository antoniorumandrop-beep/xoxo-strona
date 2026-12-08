// Test ochrony przed podwójną rezerwacją — symulowany Google Calendar, nic nie idzie do sieci.
// Uruchom: npm test
import { generateKeyPairSync } from 'node:crypto';
import assert from 'node:assert/strict';

const SRC = new URL('../src', import.meta.url).href;
const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
process.env.GOOGLE_SERVICE_ACCOUNT_JSON = JSON.stringify({
  client_email: 'test@test.iam.gserviceaccount.com',
  private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }),
});
process.env.GOOGLE_CALENDAR_ID = 'test-kalendarz';
process.env.RESEND_API_KEY = 'test';

// ---- fałszywy kalendarz ----
let kal = [], licznik = 0, opoznienie = 0, psujListe = false, psujUsuwanie = false, maile = 0;
const czekaj = (ms) => new Promise((r) => setTimeout(r, ms));
globalThis.fetch = async (url, opt = {}) => {
  const u = new URL(url);
  const odp = (body, status = 200) => new Response(body == null ? null : JSON.stringify(body), { status });
  if (u.host === 'oauth2.googleapis.com') return odp({ access_token: 'x', expires_in: 3600 });
  if (u.host === 'api.resend.com') { maile++; return odp({ id: 'm' }); }
  await czekaj(opoznienie);
  const m = /\/calendars\/[^/]+\/events(?:\/([^/?]+))?/.exec(u.pathname);
  if (!opt.method || opt.method === 'GET') {
    if (psujListe && kal.length) return odp({ error: { message: 'awaria' } }, 500);
    const min = new Date(u.searchParams.get('timeMin')), max = new Date(u.searchParams.get('timeMax'));
    return odp({ items: kal.filter((e) => new Date(e.start.dateTime) < max && new Date(e.end.dateTime) > min) });
  }
  if (opt.method === 'POST') {
    const b = JSON.parse(opt.body);
    const e = { id: 'ev' + (++licznik), created: new Date(Date.now() + licznik).toISOString(), status: 'confirmed', ...b };
    kal.push(e);
    return odp(e);
  }
  if (opt.method === 'DELETE') {
    if (psujUsuwanie) return odp({ error: { message: 'nie' } }, 500);
    kal = kal.filter((e) => e.id !== m[1]);
    return odp(null, 204);
  }
};

const { POST } = await import(`${SRC}/pages/api/rezerwuj.js`);
const { dzisISO, dodajDni, dzienTygodnia } = await import(`${SRC}/lib/czas.js`);

// najbliższa sobota za co najmniej 2 dni
let data = dodajDni(dzisISO(), 2);
while (dzienTygodnia(data) !== 6) data = dodajDni(data, 1);

let ip = 0;
const rezerwuj = (godzina = '10:00', imie = 'Anna Testowa') => POST({
  request: new Request('https://x/api/rezerwuj', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.0.0.${++ip}` },
    body: JSON.stringify({ data, godzina, zabiegi: ['dep-pachy'], imie, telefon: '600100200', email: 'a@example.com', wypelnianieSekund: 30 }),
  }),
}).then(async (r) => ({ status: r.status, ...(await r.json()) }));
const reset = () => { kal = []; licznik = 0; opoznienie = 0; psujListe = false; psujUsuwanie = false; maile = 0; };

// 1. zwykła rezerwacja
reset();
let r = await rezerwuj();
assert.equal(r.status, 200); assert.equal(kal.length, 1); assert.equal(maile, 2);
console.log('✓ 1. pojedyncza rezerwacja: zapisana, 2 maile');

// 2. dwie osoby w tej samej chwili, ten sam termin
reset(); opoznienie = 30;
const [a, b] = await Promise.all([rezerwuj('10:00', 'Anna Pierwsza'), rezerwuj('10:00', 'Beata Druga')]);
const statusy = [a.status, b.status].sort();
assert.deepEqual(statusy, [200, 409], JSON.stringify([a, b]));
assert.equal(kal.length, 1, 'w kalendarzu ma zostać jedno wydarzenie');
assert.equal(maile, 2, 'maile tylko dla zwycięzcy');
const przegrana = a.status === 409 ? a : b;
assert.equal(przegrana.blad, 'ZAJETY');
console.log(`✓ 2. równoczesne zapisy: zostaje 1 wydarzenie (${kal[0].summary.split(' —')[0]}), druga osoba dostaje 409 ZAJETY`);

// 3. nakładające się, ale różne godziny (10:00 i 10:15, wizyta 25 + 10 min) w tej samej chwili
reset(); opoznienie = 30;
const [c, d] = await Promise.all([rezerwuj('10:00'), rezerwuj('10:15')]);
assert.deepEqual([c.status, d.status].sort(), [200, 409]); assert.equal(kal.length, 1);
console.log('✓ 3. równoczesne, nachodzące na siebie godziny: zostaje 1');

// 4. równoczesne, ale NIE nachodzące (10:00 i 11:00) — obie zostają
reset(); opoznienie = 30;
const [e, f] = await Promise.all([rezerwuj('10:00'), rezerwuj('11:00')]);
assert.deepEqual([e.status, f.status], [200, 200]); assert.equal(kal.length, 2);
console.log('✓ 4. równoczesne, różne terminy: obie zapisane');

// 5. termin zajęty wcześniej — odrzucony od razu, jak dotąd
reset();
await rezerwuj('10:00');
r = await rezerwuj('10:00');
assert.equal(r.status, 409); assert.equal(kal.length, 1);
console.log('✓ 5. termin zajęty wcześniej: 409 jak dotąd');

// 6. awaria odczytu po zapisie — rezerwacja zostaje (zachowanie sprzed zmiany)
reset();
psujListe = true;   // pierwszy odczyt (kalendarz pusty) przechodzi, odczyt po zapisie pada
r = await rezerwuj('10:00');
assert.equal(r.status, 200); assert.equal(kal.length, 1);
console.log('✓ 6. awaria odczytu po zapisie: rezerwacja zostaje, błąd w logach');

// 7. przegrana, ale usunięcie się nie udaje — obie zostają, klientka dostaje potwierdzenie, ślad w logach
reset(); opoznienie = 30; psujUsuwanie = true;
const [g, h] = await Promise.all([rezerwuj('10:00'), rezerwuj('10:00')]);
assert.deepEqual([g.status, h.status], [200, 200]); assert.equal(kal.length, 2);
console.log('✓ 7. nieudane wycofanie: rezerwacja zostaje, w logach „KOLIZJA”');

console.log('\nWszystkie testy przeszły.');
