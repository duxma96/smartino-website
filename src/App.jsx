import { useEffect, useRef, useState } from 'react'
import logo from './assets/logo.png'
import kamera1 from './assets/kamera-1.webp'
import kamera2 from './assets/kamera-2.webp'
import kamera3 from './assets/kamera-3.webp'
import kamera4 from './assets/kamera-4.webp'
import kamera5 from './assets/kamera-5.webp'
import kamera6 from './assets/kamera-6.webp'
import apartmentTop from './assets/apartment-top.png'
import uiEnergija from './assets/ui-energija.webp'
import uiSoba from './assets/ui-soba.webp'
import uiUredjaji from './assets/ui-uredjaji.webp'
import uiNalog from './assets/ui-nalog.webp'
import {
  IconBulb, IconDrop, IconShield, IconCamera, IconThermo, IconKey,
  IconArrowRight, IconMail, IconInstagram, IconBolt, IconPanel, IconFan, IconUsers, IconMusic,
} from './icons.jsx'
import Simulator from './simulator/PhotoSimulator.jsx'
import './App.css'
import './automation.css'

const PACKAGES = [
  {
    id: 'lite',
    icon: IconBulb,
    name: 'Lite',
    tagline: 'Osnovni komfor',
    forWho: 'Idealan za korisnike koji žele osnovu pametnog doma i jednostavno upravljanje svakodnevnim funkcijama.',
    includes: [
      'Automatizacija rasvete (uključivanje/isključivanje preko aplikacije)',
      'Upravljanje roletnama i zavesama (gde postoji mogućnost)',
      'Mobilna aplikacija za Android/iOS',
      'Daljinska kontrola van doma, preko interneta',
    ],
    devices: ['Pametni HUB', 'Pametni prekidači', 'Pametni dimeri', 'Kontroleri scena', 'Kontroleri roletni', 'Mali ekrani (paneli) za upravljanje'],
  },
  {
    id: 'safe',
    icon: IconDrop,
    name: 'Safe',
    tagline: 'Osnovna zaštita',
    forWho: 'Za korisnike koji žele dodatni nivo sigurnosti od nepredviđenih situacija — curenja vode i požara.',
    includes: [
      'Senzori za detekciju poplave/vlage (kupatilo, kuhinja, terasa, ostava...)',
      'Senzori dima',
    ],
    devices: ['Pametni HUB', 'Senzori detekcije vode', 'Senzori detekcije dima', 'Senzori detekcije CO2'],
  },
  {
    id: 'security1',
    icon: IconShield,
    name: 'Security 1',
    tagline: 'Pametna bezbednost',
    forWho: 'Osnovna zaštita od provale i nadzor kretanja unutar doma, uz automatsko paljenje/gašenje svetla po prisutnosti.',
    includes: [
      'Senzori za vrata i prozore — obaveštenje o neočekivanom otvaranju',
      'Senzori pokreta u odsustvu iz stana',
    ],
    devices: ['Pametni HUB', 'Senzori otvorenih vrata/prozora', 'Senzori pokreta', 'Senzori ljudskog prisustva'],
  },
  {
    id: 'security2',
    icon: IconCamera,
    name: 'Security 2',
    tagline: 'Video nadzor i sigurnost',
    forWho: 'Za one koji žele kompletno rešenje za nadzor i uvid u dešavanja u i oko doma, u svakom trenutku.',
    includes: [
      'Sve iz Security 1 paketa',
      'IP kamere',
      'Pristup kamerama u realnom vremenu, van doma',
    ],
    devices: ['Pametni HUB', 'Senzori otvorenih vrata/prozora', 'Senzori pokreta', 'Pametne IP kamere', 'Pametan displej za kontrolu sistema'],
  },
  {
    id: 'klima',
    icon: IconThermo,
    name: 'Klima',
    tagline: 'Pametno grejanje i hlađenje',
    forWho: 'Za korisnike koji žele efikasnije upravljanje temperaturom i niže račune kroz automatizaciju grejanja i hlađenja.',
    includes: [
      'Zamena klasičnih ventila pametnim termostatskim glavama',
      'Upravljanje klimom univerzalnim IR daljincem',
      'Kontrola kotlova i drugih sistema grejanja',
    ],
    devices: ['Pametni HUB', 'Termostatske glave', 'Univerzalni IR daljinci', 'Senzori temperature', 'Pametni releji'],
  },
  {
    id: 'access',
    icon: IconKey,
    name: 'Access',
    tagline: 'Pametna kontrola ulaza',
    forWho: 'Maksimalna kontrola pristupa domu, bez ključeva — odličan izbor i za stanove koji se izdaju.',
    includes: [
      'Pametna brava',
      'Ulazak PIN kodom',
      'Ulazak otiskom prsta',
    ],
    devices: ['Pametni HUB', 'Pametna brava'],
  },
]

// Dodatni paketi iz kataloga 2027 (04_Smartino/01_Ponude i Cenovnik/katalog2027.pdf)
const EXTRA_PACKAGES = [
  {
    id: 'energija', icon: IconBolt, name: 'Energija', tagline: 'Pametna potrošnja',
    text: 'Pratite koliko struje troši kuća, uživo i po danima, i koji uređaj troši najviše. Sistem računa procenu računa u dinarima po EPS tarifama, pokazuje kada važi jeftinija struja i upozorava vas pre nego što pređete u skuplju zonu potrošnje.',
    devices: 'Pametne utičnice sa merenjem potrošnje · Merač potrošnje u razvodnoj tabli',
  },
  {
    id: 'panel', icon: IconPanel, name: 'Panel', tagline: 'Ceo dom na jednom ekranu',
    text: 'Svetla, roletne, klima, alarm i kamere na jednom ekranu, raspoređeni po prostorijama. Zidni ekran u dnevnoj sobi ili pored ulaza zamenjuje gomilu aplikacija, a isti pregled imate i na telefonu, kod kuće ili van nje.',
    devices: 'Pametni zidni displej · Mali panel kod ulaza',
  },
  {
    id: 'aparati', icon: IconFan, name: 'Aparati', tagline: 'Kućni aparati pod kontrolom',
    text: 'Veš mašina, sušilica, usisivač, prečišćivač vazduha, bojler i klime rade kao jedan sistem. Na telefon stiže poruka kada je veš gotov, usisivač pokrećete jednim dodirom ili po rasporedu, a pegla ili sušilica se same isključe ako ih zaboravite.',
    devices: 'Pametne utičnice · Povezivanje postojećih aparata, koji ne moraju da budu pametni',
  },
  {
    id: 'porodica', icon: IconUsers, name: 'Porodica', tagline: 'Organizovan dom',
    text: 'Zajednički kalendar, lista za kupovinu i kućni poslovi sa podsetnicima stoje na istom ekranu kao i ostatak kuće. Vidite ko je kod kuće, a važna obaveštenja (curenje vode, alarm, prazna baterija u senzoru) stižu svim ukućanima na telefon.',
    devices: 'Nisu potrebni novi uređaji, dovoljni su telefoni ukućana',
  },
  {
    id: 'ambijent', icon: IconMusic, name: 'Ambijent', tagline: 'Atmosfera i zabava',
    text: 'RGB rasveta, svetlosna traka iza televizora i pametni zvučnici povezuju se u scene kao što su „Film“, „Večera“ i „Laku noć“, koje jednim dodirom podese svetlo, muziku i roletne. Sistem može da prati i događaje, pa svetlo iza televizora zasvetli kad igra vaš omiljeni tim.',
    devices: 'RGB sijalice i trake · Pametni zvučnici · Kontroleri scena',
  },
]

// Snimci ekrana iz kataloga, isečeni tako da na njima nema ličnih podataka.
const SCREENS = [
  { src: uiEnergija, w: 1576, h: 562, title: 'Energija', text: 'Potrošnja uživo, po danima i procena računa.', wide: true },
  { src: uiSoba, w: 977, h: 473, title: 'Soba', text: 'Svetla, roletne i klima jedne prostorije na istom mestu.' },
  { src: uiUredjaji, w: 447, h: 397, title: 'Uređaji', text: 'Bojler, veš mašina, usisivač i vlaga u vazduhu.' },
]

const ACCOUNT = [
  { title: 'Vaš projekat', text: 'Sve o vašem pametnom domu na jednom mestu.' },
  { title: 'Ponude', text: 'Aktuelne ponude, uvek u poslednjoj verziji.' },
  { title: 'Termini', text: 'Kada naša ekipa dolazi kod vas, sa datumom i vremenom.' },
  { title: 'Razgovor sa ekipom', text: 'Pitate direktno ljude koji rade na vašem domu, a razgovor ostaje sačuvan.' },
  { title: 'Uputstva i dokumenta', text: 'Kako se sistem koristi i dokumenta za vaš objekat.' },
  { title: 'Katalog uređaja', text: 'Uređaji sa preliminarnim cenama.' },
  { title: 'Servis i garancija', text: 'Stanje intervencija i garancije na ugrađenu opremu.' },
]

const CAMERA_FEATURES = [
  { title: 'Slika uživo', text: 'Kamere gledate u realnom vremenu sa telefona, i kada niste tu.' },
  { title: 'Unutra i napolju', text: 'Biramo kameru i mesto prema prostoru: ulaz, dvorište, hodnik, lokal ili magacin.' },
  { title: 'Povezano sa senzorima', text: 'Uz kamere idu senzori pokreta i senzori na vratima i prozorima, pa odmah znate šta se desilo.' },
  { title: 'Na istom ekranu', text: 'Kamere su u istoj aplikaciji kao svetla, klima i ulaz, a mogu i na pametnom displeju na zidu.' },
]

const CAMERA_PHOTOS = [
  { src: kamera1, alt: 'Spoljna kamera na fasadi' },
  { src: kamera2, alt: 'Kamera na plafonu u enterijeru' },
  { src: kamera3, alt: 'Spoljna kamera pored ulaza' },
  { src: kamera4, alt: 'Kamera na plafonu hodnika' },
  { src: kamera5, alt: 'Spoljna kamera na uglu objekta' },
  { src: kamera6, alt: 'Kamera na plafonu pored rasvete' },
]

const PAIN = [
  { title: 'Ručno prepisivanje', text: 'Isti podaci iz mejla u Excel, iz Excela u ponudu, iz ponude u račun.' },
  { title: 'Zaboravljeni rokovi', text: 'Garancije, javljanje klijentima, ponude koje niko nije pratio.' },
  { title: 'Poruke svuda', text: 'Viber, mejl, papirići. Niko ne zna šta je tačno dogovoreno.' },
  { title: 'Nema pregleda', text: 'Koliko smo sati potrošili, šta je naplaćeno, gde smo stali.' },
]

const EXAMPLES = [
  {
    id: 'servis', label: 'Servisi i izvođači',
    items: [
      { tag: 'Ponude', title: 'Ponuda za 5 minuta', text: 'Stavke iz vašeg cenovnika, popust, PDF u vašem izgledu. Klijent ništa ne vidi dok vi ne odobrite.', gain: 'Ušteda: sati nedeljno' },
      { tag: 'Teren', title: 'Plan ekipe i zadaci', text: 'Ko je gde ove nedelje, fotografije sa terena i sati uz svaki posao, sve sa telefona.', gain: 'Ušteda: manje poziva i pitanja' },
      { tag: 'Posle prodaje', title: 'Garancije i servis', text: 'Sistem sam pamti kad garancija ističe i podseti vas i klijenta na vreme.', gain: 'Ušteda: nijedan propušten rok' },
    ],
  },
  {
    id: 'kancelarija', label: 'Kancelarija i administracija',
    items: [
      { tag: 'Dokumenta', title: 'Dokumenta se sama popunjavaju', text: 'Ugovori, zapisnici i potvrde iz jednog šablona, sa podacima koji već postoje u sistemu.', gain: 'Ušteda: nema prepisivanja' },
      { tag: 'Evidencije', title: 'Iz tabele u aplikaciju', text: 'Excel koji niko ne sme da dira postaje jednostavna aplikacija sa ulogama: ko šta sme da vidi.', gain: 'Ušteda: manje grešaka' },
      { tag: 'Podsetnici', title: 'Obaveštenja koja stižu sama', text: 'Rokovi, uplate, isteci ugovora: poruka stiže pravoj osobi, a ne ostaje u nečijoj glavi.', gain: 'Ušteda: mir u glavi' },
    ],
  },
  {
    id: 'prodaja', label: 'Prodaja i trgovina',
    items: [
      { tag: 'Upiti', title: 'Svaki upit ima svoje mesto', text: 'Sa sajta, mejla ili telefona upit upada u jednu tablu sa fazama. Vidi se ko ga vodi i šta je sledeće.', gain: 'Ušteda: nijedan izgubljen upit' },
      { tag: 'Narudžbine', title: 'Nabavka po porudžbini', text: 'Lista za poručivanje po dobavljaču se pravi iz prihvaćene ponude, uz status poručeno / stiglo.', gain: 'Ušteda: manje ručnog spiska' },
      { tag: 'Izveštaji', title: 'Pregled bez računanja', text: 'Šta je prodato, šta je naplaćeno i šta čeka, na jednoj stranici umesto u tri fajla.', gain: 'Ušteda: odluke na osnovu brojki' },
    ],
  },
]

const MODULES = [
  { title: 'Kontakti', text: 'Kupci, firme, saradnici, istorija.' },
  { title: 'Ponude', text: 'Cenovnik, PDF, verzije, deljenje.' },
  { title: 'Prodaja', text: 'Tabla sa fazama i podsetnici.' },
  { title: 'Projekti', text: 'Zadaci, sati, fotografije, dokumenta.' },
  { title: 'Kalendar i tim', text: 'Planer ekipe, odmori, statistika.' },
  { title: 'Servis i garancija', text: 'Zahtevi, termini, istek garancije.' },
  { title: 'Razgovori', text: 'Chat i brza glasanja u timu.' },
  { title: 'Uloge', text: 'Svako vidi samo ono što sme.' },
]

// Aplikacija je uvek na poddomenu app. adrese na kojoj je sajt otvoren, pa se pri promeni domena ovde ništa ne menja.
function getPortalUrl() {
  const host = window.location.hostname.replace(/^www\./, '')
  const isLocal = host === 'localhost' || /^[\d.]+$/.test(host)
  return isLocal ? 'https://app.smartino.rs' : `${window.location.protocol}//app.${host}`
}

const PORTAL_URL = getPortalUrl()

// Svaka strana ima svoj index.html (data-page, data-root). Putanje su relativne, pa sajt radi i u podfolderu.
const { page: PAGE = 'home', root: ROOT = './' } = document.documentElement.dataset

// Četiri izbora. Na početnoj se sadržaj ispod vrha menja po izboru, a svaki ima i svoju adresu (za Google i oglase).
const PRODUCTS = [
  { id: 'pametna-kuca', label: 'Pametna kuća', tone: 'navy' },
  { id: 'pametni-biznis', label: 'Pametni biznis', tone: 'navy' },
  { id: 'kamere', label: 'Kamere', tone: 'navy' },
  { id: 'platforma', label: 'Platforma', tone: 'green' },
]

// Sekcije koje postoje samo uz određen izbor. Ostale (kako-radimo, ostalo, kontakt) su uvek tu.
const PRODUCT_SECTIONS = {
  'pametna-kuca': ['paketi', 'dodatni-paketi', 'interfejs', 'simulator'],
  'pametni-biznis': ['primeri', 'poznato', 'racunica'],
  kamere: ['mogucnosti', 'paketi-kamere', 'sa-terena'],
  platforma: ['moduli', 'nalog', 'pitanja'],
}

// Stare adrese sekcija (do 2.2.0) koje su možda negde podeljene.
const OLD_HASHES = { 'pametni-dom': 'pametna-kuca' }

// Iz adrese (#...) izvodi koji je izbor aktivan i na koji deo strane treba skočiti.
function readHash(current) {
  const raw = decodeURIComponent(window.location.hash.slice(1))
  const hash = OLD_HASHES[raw] ?? raw
  if (PAGE !== 'home') return { product: PAGE, target: hash }
  if (PRODUCTS.some((p) => p.id === hash)) return { product: hash, target: 'izbor' }
  const owner = Object.keys(PRODUCT_SECTIONS).find((id) => PRODUCT_SECTIONS[id].includes(hash))
  return { product: owner ?? current, target: hash }
}

function sectionHref(id) {
  const elsewhere = PAGE !== 'home' && !PRODUCT_SECTIONS[PAGE].includes(id)
  return elsewhere ? `${ROOT}#${id}` : `#${id}`
}

const productHref = (id) => `${ROOT}${id}/`

// Link vodi na pravu stranu (Google, novi tab), a običan klik na početnoj samo menja sadržaj ispod.
function pickProduct(e, id) {
  if (PAGE !== 'home' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  if (window.location.hash === `#${id}`) document.getElementById('izbor').scrollIntoView()
  else window.location.hash = id
}

const HOME_HREF = PAGE === 'home' ? '#top' : ROOT

const NAV_LINKS = [
  { href: '#kako-radimo', label: 'Kako radimo' },
  ...PRODUCTS.map((p) => ({ href: productHref(p.id), label: p.label, product: p.id, tone: p.tone })),
  { href: sectionHref('simulator'), label: 'Uživo' },
  { href: '#kontakt', label: 'Kontakt', tone: 'green' },
]

const QUOTE_FLOW = {
  title: 'Primer: od upita do ponude',
  steps: [
    { n: '1', text: 'Klijent popuni upit na sajtu', small: 'do sada: poruka na Viberu' },
    { auto: true, text: 'Upit sam ulazi u listu kontakata', small: 'automatski' },
    { auto: true, text: 'Pravi se nacrt ponude iz cenovnika', small: 'automatski' },
    { n: '2', text: 'Vi pregledate i odobrite', small: 'jedan klik' },
    { auto: true, text: 'PDF stiže klijentu, podsetnik za javljanje za 3 dana', small: 'automatski' },
  ],
}

const PROJECT_FLOW = {
  title: 'Primer: od ponude do garancije',
  steps: [
    { n: '1', text: 'Kupac prihvati ponudu', small: 'otvara je preko linka, bez prijave' },
    { auto: true, text: 'Iz ponude se pravi lista za poručivanje', small: 'automatski' },
    { n: '2', text: 'Ekipa upisuje sate i fotografije', small: 'sa telefona, uz svaki posao' },
    { auto: true, text: 'Kupac na svom nalogu vidi dokle se stiglo', small: 'automatski' },
    { auto: true, text: 'Podsetnik stiže pre isteka garancije', small: 'automatski' },
  ],
}

const OFFICE_FLOW = {
  title: 'Primer: jedan dan u poslovnom prostoru',
  steps: [
    { n: '1', text: 'Prvi zaposleni ulazi', small: 'PIN kod ili otisak prsta, bez ključa' },
    { auto: true, text: 'Svetlo se pali tamo gde ima ljudi', small: 'automatski' },
    { auto: true, text: 'Klima prelazi na radnu temperaturu', small: 'automatski' },
    { n: '2', text: 'Poslednji zaposleni izlazi', small: 'kraj radnog dana' },
    { auto: true, text: 'Svetlo i klima se gase, vrata se zaključavaju', small: 'automatski' },
  ],
}

// Opisi i koraci na podstranama su predlog teksta (u dokumentu su bili prazni).
const LANDINGS = {
  'pametna-kuca': {
    eyebrow: 'Pametna kuća',
    title: 'Vaš dom,',
    accent: 'prilagođen vašem načinu života.',
    lead: 'Svetlo, klima, roletne, bezbednost i ulaz rade kao jedan sistem. Vi birate šta se dešava samo, a sve ostalo držite pod kontrolom sa telefona, i kada niste kod kuće.',
    more: { href: '#paketi', label: 'Pogledajte pakete' },
    processTitle: 'Manje brige o domu. Više vremena za život.',
    processSub: 'Od prvog razgovora do završenog projekta prolazimo kroz četiri koraka, pa u svakom trenutku znate šta je sledeće.',
    steps: [
      { n: '01', title: 'Razgovor', text: 'Pričamo o vašem domu i navikama: šta vam smeta, šta želite da radi samo i u kojoj je fazi objekat.' },
      { n: '02', title: 'Predlog i ponuda', text: 'Dobijate jasan spisak: šta ugrađujemo, u kojim prostorijama i koliko to košta.' },
      { n: '03', title: 'Ugradnja i podešavanje', text: 'Postavljamo uređaje, povezujemo ih u jednu aplikaciju i podešavamo prema vašem danu.' },
      { n: '04', title: 'Predaja i podrška', text: 'Prolazimo kroz sistem zajedno sa vama. Posle toga smo tu za pitanja, izmene i proširenja.' },
    ],
  },
  'pametni-biznis': {
    eyebrow: 'Pametni biznis',
    title: 'Automatizacija prostora.',
    accent: 'Inteligencija u svakom detalju.',
    lead: 'Rasveta, klima, pristup i nadzor u vašem poslovnom prostoru rade zajedno, a administracija koja se ponavlja ide automatski. Vaš tim zato ima više vremena za posao.',
    more: { href: '#primeri', label: 'Pogledajte primere' },
    processTitle: 'Manje operativnih zadataka. Više vremena za poslovanje.',
    processSub: 'Od prvog razgovora do završenog projekta idemo korak po korak, tako da posao ne mora da stane dok uvodimo novi sistem.',
    steps: [
      { n: '01', title: 'Razgovor', text: 'Pitamo kako prostor i tim rade danas i gde se gube vreme i energija.' },
      { n: '02', title: 'Predlog i ponuda', text: 'Jasno napišemo šta automatizujemo prvo, šta može kasnije i koliko to košta.' },
      { n: '03', title: 'Uvođenje', text: 'Ugrađujemo i podešavamo deo po deo. Svaki deo probamo sa vama pre nego što krenemo na sledeći.' },
      { n: '04', title: 'Predaja i podrška', text: 'Pokažemo timu kako se sistem koristi i ostajemo uz vas za izmene i nove potrebe.' },
    ],
  },
  kamere: {
    eyebrow: 'Kamere i video nadzor',
    title: 'Vidite šta se dešava,',
    accent: 'i kada niste tu.',
    lead: 'Postavljamo kamere u kućama, stanovima i poslovnim prostorima i povezujemo ih sa ostatkom sistema. Sliku uživo gledate sa telefona, gde god da ste.',
    more: { href: '#sa-terena', label: 'Pogledajte fotografije' },
    processTitle: 'Od obilaska prostora do slike na telefonu.',
    processSub: 'Četiri koraka, od prvog razgovora do sistema koji radi.',
    steps: [
      { n: '01', title: 'Razgovor', text: 'Pitamo šta želite da pokrijete: ulaz, dvorište, hodnik, lokal ili ceo objekat.' },
      { n: '02', title: 'Raspored i ponuda', text: 'Predlažemo koliko kamera treba i gde idu, sa jasnom cenom.' },
      { n: '03', title: 'Ugradnja', text: 'Postavljamo kamere, povezujemo ih i podešavamo uglove zajedno sa vama.' },
      { n: '04', title: 'Predaja i podrška', text: 'Podešavamo pristup na vašim telefonima i ostajemo tu za pitanja i proširenja.' },
    ],
  },
  platforma: {
    eyebrow: 'Smartino platforma',
    title: 'Ceo posao, od ponude do garancije,',
    accent: 'u jednoj aplikaciji.',
    lead: 'Kontakti, ponude, projekti, kalendar i servis su povezani, pa se podaci upisuju jednom. Uključujete samo module koji vam trebaju, a svako vidi samo ono što sme.',
    more: { href: PORTAL_URL, label: 'Prijava u aplikaciju' },
    processTitle: 'Sve što vam je potrebno. Dostupno na jednom mestu.',
    processSub: 'Od prvog razgovora do svakodnevnog rada u platformi vode četiri koraka.',
    steps: [
      { n: '01', title: 'Razgovor i prezentacija', text: 'Pokažemo vam platformu i pitamo kako danas vodite posao.' },
      { n: '02', title: 'Izbor modula', text: 'Zajedno biramo šta vam treba odmah, a šta može da sačeka.' },
      { n: '03', title: 'Podešavanje', text: 'Unosimo osnovne podatke, pravimo naloge i određujemo ko šta vidi.' },
      { n: '04', title: 'Početak rada i podrška', text: 'Prolazimo kroz platformu sa vašim timom i ostajemo tu za pitanja.' },
    ],
  },
}

const FAQ = [
  { q: 'Šta je Smartino platforma?', a: 'To je aplikacija u kojoj vodimo Vaš posao od prvog upita do garancije: ponudu, termine, radove, fotografije i servis. Vi preko svog naloga vidite samo ono što se tiče Vašeg projekta.' },
  { q: 'Kako da dobijem pristup svom projektu?', a: 'Pošaljemo Vam pozivnicu i dodamo Vas na projekat. Nalog ne morate sami da pravite, a pristup traje dok traje garancija i još mesec dana posle nje.' },
  { q: 'Šta vidim kad se prijavim?', a: 'Vidite svoje projekte i dokle se stiglo, ponude koje smo Vam podelili, zakazane termine, servisne zahteve i uputstva za Vaš sistem.' },
  { q: 'Da li mogu da pogledam ponudu bez naloga?', a: 'Možete. Ponudu Vam šaljemo kao poseban link koji se otvara bez prijave, pa je možete pogledati i sa telefona.' },
  { q: 'Da li aplikacija radi na telefonu?', a: 'Radi. Otvara se u pregledaču, a možete je dodati i na početni ekran telefona, pa se otvara kao obična aplikacija.' },
  { q: 'Kako da prijavim kvar ili problem?', a: 'Javite nam se telefonom ili mejlom, ili nam pišite u razgovoru sa nama u aplikaciji. Zahtev upisujemo u servis, a Vi na svom nalogu vidite otvorene zahteve i termin dolaska.' },
  { q: 'Da li su moji podaci bezbedni?', a: 'Podaci se svakodnevno kopiraju, a prijava je moguća samo uz pozivnicu. Svaki kupac vidi isključivo svoje projekte i ponude.' },
]

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

function Header({ product }) {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-row">
        <a href={HOME_HREF} className="brand">
          <img src={logo} alt="Smartino" className="brand-mark" />
          <span className="brand-name">Smartino</span>
        </a>

        <nav className={`main-nav ${open ? 'is-open' : ''}`}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={l.tone && `nav-pill nav-pill-${l.tone}`}
              aria-current={l.product && l.product === product ? 'true' : undefined}
              onClick={(e) => {
                setOpen(false)
                if (l.product) pickProduct(e, l.product)
              }}
            >
              {l.label}
            </a>
          ))}
          <a href={PORTAL_URL} className="btn btn-ghost nav-cta nav-login">
            Prijava
          </a>
          <a href="#kontakt" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Zakažite konsultaciju
          </a>
        </nav>

        <button
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          aria-label="Meni"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function ConsultationActions({ more }) {
  return (
    <>
      <div className="hero-actions">
        <a href="#kontakt" className="btn btn-primary">
          Zakažite konsultaciju <IconArrowRight width={18} height={18} />
        </a>
        <a href={more.href} className="btn btn-ghost">{more.label}</a>
      </div>
      <p className="hero-note">Prva konsultacija je besplatna i bez obaveze.</p>
    </>
  )
}

function FlowCard({ flow }) {
  return (
    <div className="flow-card" aria-label={flow.title}>
      <h3>{flow.title}</h3>
      {flow.steps.map((f) => (
        <div key={f.text} className={`flow-step ${f.auto ? 'is-auto' : ''}`}>
          <b>{f.auto ? '✓' : f.n}</b>
          <div>{f.text}<small>{f.small}</small></div>
        </div>
      ))}
    </div>
  )
}

function Hero({ product }) {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Automatizacija za firme i domove</span>
          <h1>
            Vaš prostor. Jedan pametan sistem.{' '}
            <span className="text-lime">Potpuna kontrola.</span>
          </h1>
          <p className="hero-lead">
            Upravljanje domom i poslovnim prostorom ne mora da podrazumeva gomilu uređaja, aplikacija
            i svakodnevnih podešavanja. Uz Smart Home, Smart Business i Smartino platformu,
            automatizujemo procese, povezujemo sisteme i omogućavamo da sve funkcioniše kao jedna celina.
          </p>
          <ConsultationActions more={{ href: sectionHref('primeri'), label: 'Pogledajte primere' }} />
          <nav className="hero-products" aria-label="Naša rešenja">
            {PRODUCTS.map((p) => (
              <a
                key={p.id}
                href={productHref(p.id)}
                className="btn btn-product"
                aria-current={p.id === product ? 'true' : undefined}
                onClick={(e) => pickProduct(e, p.id)}
              >
                {p.label}
              </a>
            ))}
          </nav>
        </div>
        <FlowCard flow={QUOTE_FLOW} />
      </div>
    </section>
  )
}

// Uvod izabranog proizvoda: na svojoj adresi je vrh strane (h1), a na početnoj prva sekcija ispod vrha (h2).
function ProductIntro({ data, children }) {
  const top = PAGE !== 'home'
  const Title = top ? 'h1' : 'h2'
  return (
    <section id={top ? 'top' : undefined} className={top ? 'hero' : 'product-intro'}>
      {top && <div className="hero-glow" aria-hidden="true" />}
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{data.eyebrow}</span>
          <Title>{data.title} <span className="text-lime">{data.accent}</span></Title>
          <p className="hero-lead">{data.lead}</p>
          <ConsultationActions more={data.more} />
        </div>
        {children}
      </div>
    </section>
  )
}

function Pain() {
  return (
    <section id="poznato" className="pain">
      <div className="container">
        <span className="eyebrow">Poznato?</span>
        <h2>Koliko vremena odlazi na isto, iznova</h2>
        <p className="section-sub">
          U većini malih firmi ista četiri problema pojedu najviše sati. Dobra vest: baš to je
          najlakše automatizovati.
        </p>
        <div className="pain-grid">
          {PAIN.map((p) => (
            <div className="pain-card" key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Examples() {
  const [tab, setTab] = useState(EXAMPLES[0].id)
  const active = EXAMPLES.find((e) => e.id === tab)
  return (
    <section id="primeri" className="examples">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Šta automatizujemo</span>
          <h2>Primeri po vrsti posla</h2>
          <p className="section-sub">
            Ovo nisu gotovi paketi, nego pravac. Svaku firmu prvo saslušamo, pa složimo samo ono što joj treba.
          </p>
        </div>
        <div className="tabs" role="tablist">
          {EXAMPLES.map((e) => (
            <button key={e.id} role="tab" aria-selected={tab === e.id} className={`tab ${tab === e.id ? 'is-on' : ''}`} onClick={() => setTab(e.id)}>
              {e.label}
            </button>
          ))}
        </div>
        <div className="example-grid">
          {active.items.map((it) => (
            <article className="example-card" key={it.title}>
              <span className="example-tag">{it.tag}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <div className="example-gain">{it.gain}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Calculator() {
  const [people, setPeople] = useState(3)
  const [hours, setHours] = useState(2)
  const [pct, setPct] = useState(40)
  const month = Math.round(people * hours * 21 * (pct / 100))
  const days = Math.round((month * 12) / 8)
  return (
    <section id="racunica" className="calc-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Okvirna računica</span>
          <h2>Koliko bi vam se vratilo sati?</h2>
          <p className="section-sub">
            Pomerite klizače. Ovo je grubo, samo da vidite red veličine. Prave brojke dobijamo kad pogledamo vaš posao.
          </p>
        </div>
        <div className="calc">
          <div className="calc-box">
            <label className="calc-row">
              <span>Ljudi koji rade administraciju <output>{people}</output></span>
              <input type="range" min="1" max="20" value={people} onChange={(e) => setPeople(+e.target.value)} />
            </label>
            <label className="calc-row">
              <span>Sati dnevno na ponavljajuće poslove (po osobi) <output>{hours}</output></span>
              <input type="range" min="0.5" max="6" step="0.5" value={hours} onChange={(e) => setHours(+e.target.value)} />
            </label>
            <label className="calc-row">
              <span>Koliko od toga može da se automatizuje <output>{pct}%</output></span>
              <input type="range" min="10" max="80" step="5" value={pct} onChange={(e) => setPct(+e.target.value)} />
            </label>
          </div>
          <div className="calc-box calc-result">
            <div className="calc-big">{month} h</div>
            <p>sati mesečno koji se vraćaju timu</p>
            <hr />
            <div className="calc-big calc-big-sm">{days} radnih dana</div>
            <p>godišnje, za posao koji donosi novac</p>
            <small>Računica pretpostavlja 21 radni dan mesečno. To je ilustracija, ne obećanje.</small>
          </div>
        </div>
      </div>
    </section>
  )
}

function Platform() {
  return (
    <section id="moduli" className="platform">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Smartino platforma</span>
          <h2>Alat koji koristimo i mi, i vi možete</h2>
          <p className="section-sub">
            Aplikacija koju smo napravili za sopstvenu firmu: od ponude do garancije na jednom mestu.
            Uključujete samo module koji vam trebaju.
          </p>
        </div>
        <div className="module-grid">
          {MODULES.map((m) => (
            <div className="module" key={m.title}>
              <b>{m.title}</b>
              <span>{m.text}</span>
            </div>
          ))}
        </div>
        <div className="hero-actions">
          <a href={PORTAL_URL} className="btn btn-ghost">Prijava u aplikaciju</a>
        </div>
      </div>
    </section>
  )
}

// Stan odozgo (isti kao u simulatoru): dnevna soba + trpezarija "svetle", ostalo je zatamnjeno,
// a staklene oznake pokazuju šta Smartino tu radi. Koordinate su u pikselima slike (831x679).
const HERO_CHIPS = [
  { icon: IconBulb, title: 'Svetlo', text: 'Dnevna soba · uključeno', x: -4, y: 52, delay: 0 },
  { icon: IconThermo, title: '21°C', text: 'Spavaća · klima hladi', x: 66, y: 6, delay: 0.8 },
  { icon: IconCamera, title: 'Kamera', text: 'Ulaz · uživo', x: 58, y: 88, delay: 1.6, live: true },
  { icon: IconKey, title: 'Vrata', text: 'Zaključana', x: 80, y: 46, delay: 2.4 },
]

function HeroApartment() {
  return (
    <div className="hero-plan">
      <div className="hero-plan-card">
        <img src={apartmentTop} alt="" draggable="false" />
        <svg viewBox="0 0 831 679" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="hero-warm">
              <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.9" />
              <stop offset="0.55" stopColor="#ffcb6b" stopOpacity="0.45" />
              <stop offset="1" stopColor="#ffcb6b" stopOpacity="0" />
            </radialGradient>
            <filter id="hero-soft"><feGaussianBlur stdDeviation="9" /></filter>
            <mask id="hero-night">
              <rect width="831" height="679" fill="white" />
              <g filter="url(#hero-soft)" fill="black">
                <rect x="228" y="420" width="360" height="190" />
                <rect x="385" y="462" width="200" height="148" />
              </g>
            </mask>
            <clipPath id="hero-living">
              <rect x="228" y="420" width="360" height="190" />
            </clipPath>
          </defs>
          <rect width="831" height="679" fill="#050a1c" opacity="0.6" mask="url(#hero-night)" />
          <g clipPath="url(#hero-living)">
            <ellipse className="hero-glow-pulse" cx="400" cy="520" rx="260" ry="150" fill="url(#hero-warm)" />
          </g>
        </svg>
      </div>

      {HERO_CHIPS.map((c) => (
        <div key={c.title} className="hero-chip" style={{ left: `${c.x}%`, top: `${c.y}%`, animationDelay: `${c.delay}s` }}>
          <span className="hero-chip-icon"><c.icon width={16} height={16} /></span>
          <span className="hero-chip-text">
            <b>{c.title}{c.live && <i className="hero-chip-live" />}</b>
            <small>{c.text}</small>
          </span>
        </div>
      ))}
    </div>
  )
}

function PackageCard({ pkg }) {
  return (
    <article className="package-card">
      <div className="package-icon"><pkg.icon width={24} height={24} /></div>
      <h3>{pkg.name}</h3>
      <p className="package-tagline">{pkg.tagline}</p>
      <p className="package-forwho">{pkg.forWho}</p>
      <ul className="package-includes">
        {pkg.includes.map((line) => <li key={line}>{line}</li>)}
      </ul>
      <div className="package-devices">
        <span>Uređaji</span>
        <p>{pkg.devices.join(' · ')}</p>
      </div>
    </article>
  )
}

function Packages() {
  return (
    <section id="paketi" className="packages">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Pametni dom · ponuda</span>
          <h2>Šest osnovnih paketa, jedan sistem</h2>
          <p className="section-sub">
            Za novogradnju i za već useljene stanove i kuće. Počnite od bilo kog paketa, kombinujte ih
            po želji i dodajte nove kasnije. Za sve je dovoljan jedan HUB po stanu ili kući.
          </p>
        </div>

        <div className="package-grid">
          {PACKAGES.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}
        </div>
      </div>
    </section>
  )
}

function ExtraPackages() {
  return (
    <section id="dodatni-paketi" className="extra-packages">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Novo za 2027.</span>
          <h2>Dodatni paketi</h2>
          <p className="section-sub">
            Osnovni paketi pokrivaju svetla, sigurnost, grejanje i ulaz. Dodatni povezuju i struju,
            kućne aparate i porodični raspored. Rade preko HUB-a koji već imate, pa vam treba samo
            nekoliko novih uređaja i podešavanje.
          </p>
        </div>
        <div className="package-grid">
          {EXTRA_PACKAGES.map((pkg) => (
            <article className="package-card" key={pkg.id}>
              <div className="package-icon"><pkg.icon width={24} height={24} /></div>
              <h3>{pkg.name}</h3>
              <p className="package-tagline">{pkg.tagline}</p>
              <p className="package-forwho">{pkg.text}</p>
              <div className="package-devices">
                <span>Uređaji</span>
                <p>{pkg.devices}</p>
              </div>
            </article>
          ))}
          <div className="package-card package-note">
            <h3>Birate samo ono što vam treba</h3>
            <p>
              Svaki dodatni paket može uz bilo koji osnovni i prikazuje se u istoj aplikaciji. Ne
              morate da uzmete sve uređaje iz paketa.
            </p>
            <a href="#kontakt" className="btn btn-primary">Zakažite konsultaciju</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Screens() {
  return (
    <section id="interfejs" className="screens">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Primeri interfejsa</span>
          <h2>Ovako izgleda kad je sve na jednom mestu</h2>
          <p className="section-sub">Isti pregled otvarate na telefonu, tabletu ili zidnom ekranu.</p>
        </div>
        <div className="screen-grid">
          {SCREENS.map((s) => (
            <figure key={s.title} className={s.wide ? 'is-wide' : undefined}>
              <img src={s.src} width={s.w} height={s.h} alt={`Smartino aplikacija: ${s.title}`} loading="lazy" />
              <figcaption><b>{s.title}</b> {s.text}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function CustomerAccount() {
  return (
    <section id="nalog" className="account">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Za Smartino kupce</span>
          <h2>Svaki kupac dobija svoj nalog</h2>
          <p className="section-sub">
            Sve o vašem pametnom domu, od prve ponude do servisa posle ugradnje, pa ne morate da
            tražite stare mejlove i poruke.
          </p>
        </div>
        <img className="account-screen" src={uiNalog} width={1390} height={361} alt="Nalog kupca na Smartino platformi" loading="lazy" />
        <div className="module-grid">
          {ACCOUNT.map((m) => (
            <div className="module" key={m.title}>
              <b>{m.title}</b>
              <span>{m.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowWeWork({ title, sub, steps }) {
  return (
    <section id="kako-radimo" className="how">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Kako radimo</span>
          <h2>{title}</h2>
          <p className="section-sub">{sub}</p>
        </div>
        <div className="how-grid">
          {steps.map((s) => (
            <div className="how-step" key={s.n}>
              <span className="how-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="pitanja" className="faq">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Česta pitanja</span>
          <h2>Šta treba da znate o našoj platformi</h2>
        </div>
        <div className="faq-list">
          {FAQ.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function CameraFeatures() {
  return (
    <section id="mogucnosti">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Šta dobijate</span>
          <h2>Nadzor koji je deo istog sistema</h2>
        </div>
        <div className="module-grid">
          {CAMERA_FEATURES.map((f) => (
            <div className="module" key={f.title}>
              <b>{f.title}</b>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CameraPackages() {
  return (
    <section id="paketi-kamere" className="extra-packages">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Paketi za bezbednost</span>
          <h2>Počnite od senzora ili odmah od kamera</h2>
          <p className="section-sub">Broj kamera i senzora prilagođavamo vašem prostoru.</p>
        </div>
        <div className="package-grid package-grid-two">
          {PACKAGES.filter((p) => p.id.startsWith('security')).map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}
        </div>
      </div>
    </section>
  )
}

function CameraPhotos() {
  return (
    <section id="sa-terena">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Sa terena</span>
          <h2>Kamere koje smo postavili</h2>
        </div>
        <div className="camera-grid">
          {CAMERA_PHOTOS.map((p) => <img key={p.src} src={p.src} alt={p.alt} width={1200} height={676} loading="lazy" />)}
        </div>
      </div>
    </section>
  )
}

function Other() {
  return (
    <section id="ostalo" className="cta-banner">
      <div className="container cta-banner-inner">
        <h2>Želite da automatizujete nešto što nije na spisku?</h2>
        <p>
          Ovo nisu jedine stvari koje radimo. Javite nam se sa bilo kakvim zahtevom za automatizaciju
          i naći ćemo rešenje za vas.
        </p>
        <a href="#kontakt" className="btn btn-primary">
          Opišite nam svoju ideju <IconArrowRight width={18} height={18} />
        </a>
      </div>
    </section>
  )
}

const CONTACT_FORMS = [
  { id: 'prostor', label: 'Kuća, biznis i kamere' },
  { id: 'platforma', label: 'Platforma' },
]

// Spisak u dokumentu nije dovršen, pa je ovo predlog; "Drugo" pokriva ostalo.
const OBJECT_TYPES = {
  Privatni: ['Kuća', 'Stan', 'Vikendica', 'Drugo'],
  Poslovni: ['Kancelarija', 'Lokal', 'Ugostiteljski objekat', 'Hotel ili apartmani', 'Magacin ili hala', 'Drugo'],
}

const PLATFORM_TOPICS = [
  'Želim da zakažem prezentaciju platforme',
  'Već koristim platformu i potrebna mi je podrška',
  'Zanima me partnerska saradnja',
  'Imam drugo pitanje',
]

function MailForm({ form, product, children }) {
  const [state, setState] = useState('idle') // idle | sending | sent
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const { website, ...fields } = Object.fromEntries(new FormData(e.currentTarget))
    setState('sending')
    setError('')
    try {
      const res = await fetch(`${ROOT}api/kontakt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form, website, fields: { ...fields, 'Izabrano na sajtu': PRODUCTS.find((p) => p.id === product).label } }),
      })
      // Bez JSON potvrde upit nije poslat, makar odgovor bio 200.
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.ok !== true) throw new Error(data.error)
      setState('sent')
    } catch (err) {
      setState('idle')
      setError(err instanceof TypeError || !err.message ? 'Poruka trenutno ne može da se pošalje.' : err.message)
    }
  }

  if (state === 'sent') {
    return (
      <div className="contact-form form-sent" role="status">
        <h3>Hvala, vaš upit je poslat.</h3>
        <p>Odgovorićemo na email adresu koju ste ostavili.</p>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      {children}
      <input className="form-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && (
        <p className="form-error" role="alert">
          {error} Možete nam pisati i direktno na <a href="mailto:office@smartino.rs">office@smartino.rs</a>.
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
        {state === 'sending' ? 'Šaljemo...' : 'Pošaljite upit'} <IconArrowRight width={18} height={18} />
      </button>
    </form>
  )
}

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <div className="choice-options">
        {options.map((o) => (
          <label key={o}>
            <input
              type="radio"
              name={name}
              value={o}
              required
              {...(onChange && { checked: value === o, onChange: () => onChange(o) })}
            />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function PersonFields() {
  return (
    <>
      <label>
        Ime i prezime
        <input type="text" name="Ime i prezime" autoComplete="name" required />
      </label>
      <label>
        Email
        <input type="email" name="Email" autoComplete="email" required />
      </label>
    </>
  )
}

function SpaceForm({ product }) {
  const [picked, setKind] = useState(null)
  const kind = picked ?? { 'pametna-kuca': 'Privatni', 'pametni-biznis': 'Poslovni' }[product] ?? ''
  return (
    <MailForm form="prostor" product={product}>
      <PersonFields />
      <Choice legend="Kakav objekat želite da automatizujete?" name="Objekat" options={Object.keys(OBJECT_TYPES)} value={kind} onChange={setKind} />
      {kind && (
        <label>
          Tip objekta
          <select key={kind} name="Tip objekta" defaultValue="" required>
            <option value="" disabled>Izaberite tip objekta</option>
            {OBJECT_TYPES[kind].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      )}
      <label>
        Recite nam nešto više o projektu
        <textarea name="Projekat" rows={5} placeholder="Opišite nam svoj projekat – površinu objekta, šta želite da automatizujete, trenutnu fazu izgradnje ili sve dodatne informacije koje smatrate važnim." required />
      </label>
    </MailForm>
  )
}

function PlatformForm({ product }) {
  return (
    <MailForm form="platforma" product={product}>
      <label>
        Šta vas konkretno zanima u vezi sa našom platformom?
        <select name="Tema" defaultValue="" required>
          <option value="" disabled>Izaberite temu</option>
          {PLATFORM_TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <Choice legend="Ko će da koristi platformu?" name="Korisnik" options={['Privatni korisnik', 'Kompanija / poslovni korisnik']} />
      <h3>Vaši podaci</h3>
      <PersonFields />
      <label>
        Recite nam nešto više
        <textarea name="Poruka" rows={5} placeholder="Opišite nam šta želite da saznate ili postignete korišćenjem naše platforme. Podelite sa nama eventualna pitanja, zahteve ili specifične potrebe." required />
      </label>
    </MailForm>
  )
}

function Contact({ product }) {
  // Dok posetilac sam ne izabere formu, ona prati izbor na strani.
  const [picked, setForm] = useState(null)
  const form = picked ?? (product === 'platforma' ? 'platforma' : 'prostor')
  return (
    <section id="kontakt" className="contact">
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">Kontakt</span>
          <h2>Hajde da razgovaramo o vašem projektu</h2>
          <p className="section-sub">
            Izaberite šta vas zanima i napišite nam osnovno o projektu. Odgovaramo sa predlogom i
            orijentacionom cenom.
          </p>

          <div className="contact-links">
            <a className="contact-link" href="mailto:office@smartino.rs">
              <IconMail width={20} height={20} />
              office@smartino.rs
            </a>
            <a className="contact-link" href="https://instagram.com/smartino.rs" target="_blank" rel="noreferrer">
              <IconInstagram width={20} height={20} />
              @smartino.rs
            </a>
          </div>
        </div>

        <div className="contact-panel">
          <div className="tabs" role="group" aria-label="Tema upita">
            {CONTACT_FORMS.map((f) => (
              <button key={f.id} type="button" aria-pressed={form === f.id} className={`tab ${form === f.id ? 'is-on' : ''}`} onClick={() => setForm(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          {form === 'prostor' ? <SpaceForm product={product} /> : <PlatformForm product={product} />}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <a href={HOME_HREF} className="brand">
          <img src={logo} alt="Smartino" className="brand-mark" />
          <span className="brand-name">Smartino</span>
        </a>
        <nav className="footer-nav">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={(e) => l.product && pickProduct(e, l.product)}>{l.label}</a>
          ))}
        </nav>
        <p className="footer-copy">© {new Date().getFullYear()} Smartino. Sva prava zadržana.</p>
      </div>
    </footer>
  )
}

function ProductContent({ product }) {
  const data = LANDINGS[product]
  const process = <HowWeWork title={data.processTitle} sub={data.processSub} steps={data.steps} />

  if (product === 'pametni-biznis') {
    return (
      <>
        <ProductIntro data={data}><FlowCard flow={OFFICE_FLOW} /></ProductIntro>
        {process}
        <Examples />
        <Pain />
        <Calculator />
      </>
    )
  }
  if (product === 'kamere') {
    return (
      <>
        <ProductIntro data={data}>
          <img className="intro-photo" src={kamera1} alt="Spoljna kamera koju smo postavili" width={1200} height={676} />
        </ProductIntro>
        {process}
        <CameraFeatures />
        <CameraPackages />
        <CameraPhotos />
      </>
    )
  }
  if (product === 'platforma') {
    return (
      <>
        <ProductIntro data={data}><FlowCard flow={PROJECT_FLOW} /></ProductIntro>
        {process}
        <Platform />
        <CustomerAccount />
        <Faq />
      </>
    )
  }
  return (
    <>
      <ProductIntro data={data}>
        <div className="hero-visual" aria-hidden="true"><HeroApartment /></div>
      </ProductIntro>
      {process}
      <Packages />
      <ExtraPackages />
      <Screens />
      <Simulator />
    </>
  )
}

export default function App() {
  const [view, setView] = useState(() => readHash(PRODUCTS[0].id))
  const first = useRef(true)

  useEffect(() => {
    const onHash = () => setView((v) => readHash(v.product))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Tražena sekcija postoji tek pošto se sadržaj nacrta, pa se na nju skače odavde, a ne iz pregledača.
  useEffect(() => {
    if (view.target) document.getElementById(view.target)?.scrollIntoView({ behavior: first.current ? 'instant' : 'smooth' })
    first.current = false
  }, [view])

  return (
    <>
      <Header product={view.product} />
      <main>
        {PAGE === 'home' && <Hero product={view.product} />}
        <div id="izbor" className="product-content">
          <ProductContent key={view.product} product={view.product} />
        </div>
        <Other />
        <Contact product={view.product} />
      </main>
      <Footer />
    </>
  )
}
