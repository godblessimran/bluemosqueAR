// Blue Mosque AR Visitor Guide: WebAR prototype
// CBDE3103 Immersive Technology, Open University Malaysia (OUM)
// Image tracking: MindAR (brochure cover). 3D: three.js. Camera-free route: three.js OrbitControls.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const STUDENT = 'Alimran';

/* ------------------------------------------------------------------ */
/* Text (English and Bahasa Melayu)                                   */
/* ------------------------------------------------------------------ */
const TXT = {
  en: {
    appTitle: 'Blue Mosque AR Visitor Guide',
    official: 'Sultan Salahuddin Abdul Aziz Shah Mosque, Shah Alam, Selangor',
    langLabel: 'Language',
    etqTitle: 'Before you begin',
    etq1: 'Dress modestly and follow the signs at the entrance.',
    etq2: 'Keep your voice low. Narration is off until you turn it on.',
    etq3: 'Use the app only in visitor areas, and do not film worshippers.',
    startAR: 'Start AR',
    noCam: 'View without camera',
    camNote: 'The camera is used only to find the brochure cover. Nothing is recorded or uploaded.',
    visitorInfo: 'Visitor information',
    noBrochure: 'No brochure?',
    credit: `© 2026 ${STUDENT} · Open University Malaysia (OUM) · CBDE3103 Immersive Technology · Prototype`,
    back: 'Back',
    toggleSheet: 'Show or hide the panel',
    simulation: 'SIMULATION',
    scanTitle: 'Scan the brochure cover',
    scanSub: 'Point your camera at the cover',
    scan1: 'Place the brochure flat on a table.',
    scan2: 'Fit the whole cover inside the frame.',
    scan3: 'Hold the phone steady, about 30 cm away.',
    starting: 'Starting camera…',
    looking: 'Looking for the brochure cover…',
    found: 'Brochure found',
    trouble: 'Trouble scanning?',
    walkHint: 'Walk around the brochure to see every side',
    dragHint: 'Drag to rotate · pinch to zoom',
    chooseModule: 'Choose a module',
    selectSub: 'The mosque is on your brochure',
    viewerSub: 'Model viewer · no camera needed',
    viewerShort: 'Model viewer',
    modHall: 'Inside the Prayer Hall',
    modHallSub: 'See how worshippers pray together · about 3–5 min',
    modRukun: '13 Rukun Solat',
    modRukunSub: 'A step-by-step demonstration of the prayer',
    openViewer: 'Open model viewer',
    scenario: 'Scenario',
    scCong: 'Congregational prayer',
    scQuiet: 'Quiet worship',
    scCongDesc: 'Worshippers stand in straight rows (saf) behind the imam and follow his movements together.',
    scQuietDesc: 'Outside congregational prayer, people may read the Quran or pray alone. Visitors keep a respectful distance.',
    reveal: 'Reveal interior',
    pointsLabel: 'Points of interest',
    tapPoint: 'Select a numbered point, here or on the model, to learn about it.',
    play: 'Play', pause: 'Pause', replay: 'Replay', cc: 'Captions', sound: 'Narration',
    prev: 'Previous', next: 'Next',
    staged: 'Staged 3D demonstration, not a live view. Figures are simplified and details are approximate.',
    allTopics: 'All 13 topics',
    playFull: 'Play full sequence',
    topicOf: (n) => `Topic ${n} of 13`,
    r1: 'Rakaat 1 of 2', r2: 'Rakaat 2 of 2', finalR: 'Final sitting · Rakaat 2', whole: 'Whole prayer',
    seqLabel: 'Full sequence',
    kinds: { heart: 'In the heart', saying: 'Saying + movement', position: 'Position', recitation: 'Recitation', movement: 'Movement', principle: 'Principle' },
    paused: 'Paused',
    lostTitle: 'The brochure is out of view',
    lostBody: 'The demonstration is paused. Point the camera at the cover again, or keep watching without the camera.',
    rescan: 'Rescan brochure',
    continueViewer: 'Continue in model viewer',
    camFail: 'The camera could not start, so the model viewer has opened instead.',
    loadingAR: 'Loading AR…',
    infoBody: 'Opening hours and access to each area change with prayer times and mosque activities. Please ask the staff at the visitor counter for current information.',
    infoAccess: 'This guide shows a simulation. It does not give permission to enter areas that are closed to visitors.',
    source: 'Topic labels adapted from Tabung Haji (n.d., p. 45). Prayer content is pending review by a religious adviser.',
    close: 'Close',
    helpTitle: 'Scanning tips',
    tip1: 'Use good, even light and avoid glare on glossy paper.',
    tip2: 'Keep the whole cover in view; do not cover it with your fingers.',
    tip3: 'Move slowly. Hold the phone 20–40 cm from the cover.',
    tip4: 'If it still does not work, choose View without camera.',
    noBrochureBody: 'No brochure with you? Open the cover on a computer or tablet screen and scan it from there, or print it.',
    openCover: 'Open cover image',
    printBrochure: 'Print brochure',
    indexIntro: 'These 13 labels are learning topics, not 13 separate poses. Some are an intention or a recitation, and tertib (order) applies throughout.',
    prepNote: 'Preparation is separate: purification, prayer times and facing the qiblah are conditions of prayer, not part of these 13 topics.',
    nowViewing: 'Now viewing',
    qiblah: 'Qiblah',
  },
  ms: {
    appTitle: 'Panduan Pelawat AR Masjid Biru',
    official: 'Masjid Sultan Salahuddin Abdul Aziz Shah, Shah Alam, Selangor',
    langLabel: 'Bahasa',
    etqTitle: 'Sebelum bermula',
    etq1: 'Berpakaian sopan dan ikut papan tanda di pintu masuk.',
    etq2: 'Rendahkan suara. Narasi dimatikan sehingga anda menghidupkannya.',
    etq3: 'Gunakan aplikasi hanya di kawasan pelawat dan jangan rakam jemaah.',
    startAR: 'Mula AR',
    noCam: 'Lihat tanpa kamera',
    camNote: 'Kamera hanya digunakan untuk mengesan kulit risalah. Tiada apa-apa dirakam atau dimuat naik.',
    visitorInfo: 'Maklumat pelawat',
    noBrochure: 'Tiada risalah?',
    credit: `© 2026 ${STUDENT} · Open University Malaysia (OUM) · CBDE3103 Teknologi Imersif · Prototaip`,
    back: 'Kembali',
    toggleSheet: 'Tunjuk atau sembunyi panel',
    simulation: 'SIMULASI',
    scanTitle: 'Imbas kulit risalah',
    scanSub: 'Halakan kamera ke kulit risalah',
    scan1: 'Letakkan risalah rata di atas meja.',
    scan2: 'Muatkan seluruh kulit di dalam bingkai.',
    scan3: 'Pegang telefon dengan stabil, kira-kira 30 cm.',
    starting: 'Memulakan kamera…',
    looking: 'Mencari kulit risalah…',
    found: 'Risalah dikesan',
    trouble: 'Masalah mengimbas?',
    walkHint: 'Kelilingi risalah untuk melihat setiap sisi',
    dragHint: 'Seret untuk putar · cubit untuk zum',
    chooseModule: 'Pilih modul',
    selectSub: 'Masjid berada di atas risalah anda',
    viewerSub: 'Paparan model · tanpa kamera',
    viewerShort: 'Paparan model',
    modHall: 'Di Dalam Dewan Solat',
    modHallSub: 'Lihat cara jemaah bersolat bersama · kira-kira 3–5 min',
    modRukun: '13 Rukun Solat',
    modRukunSub: 'Demonstrasi solat langkah demi langkah',
    openViewer: 'Buka paparan model',
    scenario: 'Senario',
    scCong: 'Solat berjemaah',
    scQuiet: 'Ibadah sendirian',
    scCongDesc: 'Jemaah berdiri dalam saf yang lurus di belakang imam dan mengikut pergerakannya bersama-sama.',
    scQuietDesc: 'Di luar waktu solat berjemaah, orang mungkin membaca al-Quran atau solat bersendirian. Pelawat menjaga jarak dengan hormat.',
    reveal: 'Tunjuk bahagian dalam',
    pointsLabel: 'Titik menarik',
    tapPoint: 'Pilih titik bernombor, di sini atau pada model, untuk maklumat lanjut.',
    play: 'Main', pause: 'Jeda', replay: 'Ulang', cc: 'Kapsyen', sound: 'Narasi',
    prev: 'Sebelum', next: 'Seterusnya',
    staged: 'Demonstrasi 3D lakonan, bukan paparan langsung. Figura dipermudah dan butiran adalah anggaran.',
    allTopics: 'Semua 13 topik',
    playFull: 'Main urutan penuh',
    topicOf: (n) => `Topik ${n} daripada 13`,
    r1: 'Rakaat 1 daripada 2', r2: 'Rakaat 2 daripada 2', finalR: 'Duduk akhir · Rakaat 2', whole: 'Keseluruhan solat',
    seqLabel: 'Urutan penuh',
    kinds: { heart: 'Dalam hati', saying: 'Sebutan + pergerakan', position: 'Kedudukan', recitation: 'Bacaan', movement: 'Pergerakan', principle: 'Prinsip' },
    paused: 'Dijeda',
    lostTitle: 'Risalah tidak kelihatan',
    lostBody: 'Demonstrasi dijeda. Halakan kamera ke kulit risalah semula, atau teruskan tanpa kamera.',
    rescan: 'Imbas semula risalah',
    continueViewer: 'Teruskan dalam paparan model',
    camFail: 'Kamera tidak dapat dimulakan, jadi paparan model dibuka.',
    loadingAR: 'Memuatkan AR…',
    infoBody: 'Waktu lawatan dan akses ke setiap kawasan berubah mengikut waktu solat dan aktiviti masjid. Sila tanya kakitangan di kaunter pelawat untuk maklumat terkini.',
    infoAccess: 'Panduan ini menunjukkan simulasi. Ia tidak memberi kebenaran untuk memasuki kawasan yang ditutup kepada pelawat.',
    source: 'Label topik diadaptasi daripada Tabung Haji (t.t., m.s. 45). Kandungan solat menunggu semakan penasihat agama.',
    close: 'Tutup',
    helpTitle: 'Tip mengimbas',
    tip1: 'Gunakan cahaya yang baik dan elakkan silau pada kertas berkilat.',
    tip2: 'Pastikan seluruh kulit kelihatan; jangan tutup dengan jari.',
    tip3: 'Gerak perlahan. Pegang telefon 20–40 cm dari kulit risalah.',
    tip4: 'Jika masih tidak berjaya, pilih Lihat tanpa kamera.',
    noBrochureBody: 'Tiada risalah? Buka imej kulit pada skrin komputer atau tablet dan imbas dari situ, atau cetaknya.',
    openCover: 'Buka imej kulit',
    printBrochure: 'Cetak risalah',
    indexIntro: '13 label ini ialah topik pembelajaran, bukan 13 postur berasingan. Sebahagiannya ialah niat atau bacaan, dan tertib terpakai sepanjang solat.',
    prepNote: 'Persediaan adalah berasingan: bersuci, waktu solat dan menghadap kiblat ialah syarat solat, bukan sebahagian daripada 13 topik ini.',
    nowViewing: 'Sedang dilihat',
    qiblah: 'Kiblat',
  },
};

// The 13 rukun solat (labels adapted from Tabung Haji, n.d., p. 45)
const TOPICS = [
  { term: 'Niat', kind: 'heart', pose: 'stand', cyc: 'r1',
    en: ['Intention', 'Intention is made in the heart as the prayer begins. It is not a visible movement, so the figure stands still while this caption explains it.'],
    ms: ['Niat', 'Niat dibuat di dalam hati ketika solat bermula. Ia bukan pergerakan yang kelihatan, jadi figura berdiri tegak sementara kapsyen ini menerangkannya.'] },
  { term: 'Takbiratul ihram', kind: 'saying', pose: 'takbir', cyc: 'r1',
    en: ['Opening takbir', 'Both hands are raised while saying "Allahu akbar" to begin the prayer. The intention is made together with this takbir.'],
    ms: ['Takbir pembukaan', 'Kedua-dua tangan diangkat sambil menyebut "Allahu akbar" untuk memulakan solat. Niat disertakan bersama takbir ini.'] },
  { term: 'Berdiri bagi yang mampu', kind: 'position', pose: 'qiyam', cyc: 'r1',
    en: ['Standing, when able', 'Standing upright is required for those who are able. A person who cannot stand may pray sitting, or lying down.'],
    ms: ['Berdiri bagi yang mampu', 'Berdiri tegak diwajibkan bagi yang mampu. Sesiapa yang tidak mampu boleh solat secara duduk atau berbaring.'] },
  { term: 'Membaca al-Fatihah', kind: 'recitation', pose: 'qiyam', cyc: 'r1',
    en: ['Reciting al-Fatihah', 'Surah al-Fatihah is recited while standing, in every rakaat. The recitation is shown as reviewed text; the pose does not replace it.'],
    ms: ['Membaca al-Fatihah', 'Surah al-Fatihah dibaca ketika berdiri dalam setiap rakaat. Bacaan dipaparkan sebagai teks yang disemak; postur tidak menggantikannya.'] },
  { term: "Rukuk dengan tama'ninah", kind: 'movement', pose: 'rukuk', cyc: 'r1',
    en: ['Bowing, with stillness', "The worshipper bows with hands on the knees and back level, then pauses until still. This pause is the tama'ninah."],
    ms: ['Rukuk dengan tenang', "Membongkok dengan tangan di lutut dan belakang lurus, kemudian berhenti seketika sehingga tenang. Hentian ini ialah tama'ninah."] },
  { term: "I'tidal dengan tama'ninah", kind: 'movement', pose: 'stand', cyc: 'r1',
    en: ['Returning upright, with stillness', 'Rising from rukuk to stand straight again, pausing until still before going down to sujud.'],
    ms: ["I'tidal dengan tenang", 'Bangkit daripada rukuk dan berdiri tegak semula, berhenti seketika sebelum turun sujud.'] },
  { term: "Sujud dua kali dengan tama'ninah", kind: 'movement', pose: 'sujud', cyc: 'r1',
    en: ['Two prostrations, with stillness', 'Forehead, nose, palms, knees and toes touch the floor. Sujud is done twice in every rakaat, each with a still pause.'],
    ms: ['Sujud dua kali dengan tenang', 'Dahi, hidung, tapak tangan, lutut dan hujung jari kaki menyentuh lantai. Sujud dilakukan dua kali dalam setiap rakaat dengan tama\'ninah.'] },
  { term: "Duduk antara dua sujud dengan tama'ninah", kind: 'position', pose: 'sit', cyc: 'r1',
    en: ['Sitting between the prostrations', 'Between the two prostrations the worshipper sits up and pauses, then goes down for the second sujud.'],
    ms: ['Duduk antara dua sujud', 'Duduk seketika dengan tenang antara dua sujud, kemudian sujud kali kedua.'] },
  { term: 'Duduk tasyahhud akhir', kind: 'position', pose: 'finalSit', cyc: 'finalR',
    en: ['Sitting for the final testimony', 'In the last rakaat, the worshipper sits for the final tasyahhud.'],
    ms: ['Duduk tasyahhud akhir', 'Pada rakaat terakhir, duduk untuk tasyahhud akhir.'] },
  { term: 'Membaca tasyahhud akhir', kind: 'recitation', pose: 'finalSit', cyc: 'finalR',
    en: ['Reciting the final testimony', 'The testimony of faith is recited in this sitting. It is shown as reviewed text, not as a movement.'],
    ms: ['Membaca tasyahhud akhir', 'Tasyahhud dibaca dalam duduk ini. Ia dipaparkan sebagai teks yang disemak, bukan pergerakan.'] },
  { term: 'Selawat dalam tasyahhud akhir', kind: 'recitation', pose: 'finalSit', cyc: 'finalR',
    en: ['Blessings upon the Prophet', 'Blessings upon Prophet Muhammad are recited after the tasyahhud, still sitting.'],
    ms: ['Selawat ke atas Nabi', 'Selawat ke atas Nabi Muhammad dibaca selepas tasyahhud, masih dalam keadaan duduk.'] },
  { term: 'Memberi salam', kind: 'saying', pose: 'salamR', cyc: 'finalR',
    en: ['The closing salutation', 'The prayer ends by saying "Assalamu\'alaikum" while turning the head to the right. The first salam is the required one.'],
    ms: ['Memberi salam', 'Solat diakhiri dengan memberi salam sambil berpaling ke kanan. Salam pertama adalah wajib.'] },
  { term: 'Tertib', kind: 'principle', pose: 'stand', cyc: 'whole',
    en: ['Observing the order', 'Every rukun happens in this order. Tertib is a principle across the whole prayer, so press Play to watch the complete two-rakaat sequence.'],
    ms: ['Mengikut susunan', 'Setiap rukun berlaku mengikut susunan ini. Tertib ialah prinsip sepanjang solat, jadi tekan Main untuk melihat urutan dua rakaat penuh.'] },
];

// Full two-rakaat sequence: pose, topic index, cycle, seconds
const SEQ = [
  ['stand', 0, 'r1', 3.5], ['takbir', 1, 'r1', 3], ['qiyam', 2, 'r1', 2.5], ['qiyam', 3, 'r1', 3.5],
  ['rukuk', 4, 'r1', 3.5], ['stand', 5, 'r1', 3], ['sujud', 6, 'r1', 3.5], ['sit', 7, 'r1', 3], ['sujud', 6, 'r1', 3.5],
  ['qiyam', 2, 'r2', 3], ['qiyam', 3, 'r2', 3], ['rukuk', 4, 'r2', 3.5], ['stand', 5, 'r2', 3], ['sujud', 6, 'r2', 3.5],
  ['sit', 7, 'r2', 3], ['sujud', 6, 'r2', 3.5], ['finalSit', 8, 'finalR', 3], ['finalSit', 9, 'finalR', 3.5],
  ['finalSit', 10, 'finalR', 3.5], ['salamR', 11, 'finalR', 3], ['salamL', 11, 'finalR', 3],
].map(([pose, t, cyc, d]) => ({ pose, t, cyc, d }));

// Congregation loop in the prayer hall
const HALL_STEPS = [
  { pose: 'qiyam', d: 4, en: 'Standing and reciting (qiyam)', ms: 'Berdiri dan membaca (qiyam)' },
  { pose: 'rukuk', d: 3.5, en: 'Bowing together (rukuk)', ms: 'Rukuk bersama-sama' },
  { pose: 'stand', d: 3, en: "Standing up again (i'tidal)", ms: "Bangkit berdiri (i'tidal)" },
  { pose: 'sujud', d: 3.5, en: 'Prostration (sujud)', ms: 'Sujud' },
  { pose: 'sit', d: 3, en: 'Sitting between the prostrations', ms: 'Duduk antara dua sujud' },
  { pose: 'sujud', d: 3.5, en: 'Second prostration', ms: 'Sujud kedua' },
];
const HALL_TOTAL = HALL_STEPS.reduce((a, s) => a + s.d, 0);

const POINTS = {
  mihrab: { pos: [0.455, 0.36, 0], en: ['Mihrab', 'The arched niche in the qiblah wall shows the direction of the Kaabah in Makkah. Everyone in the hall faces this way.'], ms: ['Mihrab', 'Ceruk berbentuk gerbang di dinding kiblat menunjukkan arah Kaabah di Makkah. Semua orang di dalam dewan menghadap ke arah ini.'] },
  imam: { pos: [0.33, 0.29, 0], en: ['Imam', 'The imam stands alone at the front and leads the prayer. Everyone behind follows his movements and never moves ahead of him.'], ms: ['Imam', 'Imam berdiri di hadapan dan mengetuai solat. Makmum di belakang mengikut pergerakannya dan tidak mendahuluinya.'] },
  saf: { pos: [0.1, 0.29, 0.3], en: ['Rows (saf)', 'Worshippers fill the front rows first and stand shoulder to shoulder. Lines on the carpet help keep each row straight.'], ms: ['Saf', 'Jemaah memenuhi saf hadapan dahulu dan berdiri bahu ke bahu. Garisan pada permaidani membantu meluruskan saf.'] },
  reader: { pos: [-0.2, 0.2, -0.28], en: ['Reading quietly', 'Someone reading the Quran or making du\'a alone. Visitors watch from a distance and do not photograph worshippers.'], ms: ['Membaca dengan tenang', 'Seseorang membaca al-Quran atau berdoa bersendirian. Pelawat melihat dari jauh dan tidak mengambil gambar jemaah.'] },
  alone: { pos: [0.12, 0.29, 0.18], en: ['Praying alone', 'People may also pray individually outside congregational times. Avoid walking directly in front of someone who is praying.'], ms: ['Solat bersendirian', 'Orang juga boleh solat bersendirian di luar waktu berjemaah. Elakkan melintas betul-betul di hadapan orang yang sedang solat.'] },
};
const SCN_POINTS = { cong: ['mihrab', 'imam', 'saf'], quiet: ['mihrab', 'alone', 'reader'] };

/* ------------------------------------------------------------------ */
/* State                                                              */
/* ------------------------------------------------------------------ */
const S = {
  lang: 'en',
  stage: null,          // 'ar' | 'viewer' | null (welcome)
  mode: 'scan',         // 'scan' | 'select' | 'hall' | 'rukun'
  found: false, lost: false,
  cc: true, sound: false, sheetCollapsed: false,
  hall: { scn: 'cong', reveal: true, point: null, playing: true, t: 0 },
  rk: { i: 4, playing: false, seq: -1, t: 0 },
};
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const t = (k) => TXT[S.lang][k];

/* ------------------------------------------------------------------ */
/* 3D: figure rig                                                     */
/* ------------------------------------------------------------------ */
const POSES = {
  stand:    { torso: 0,     ua: 0.06, fa: 0.12, th: 0,    sh: 0,     hy: 0 },
  takbir:   { torso: 0,     ua: 0.35, fa: 2.5,  th: 0,    sh: 0,     hy: 0 },
  qiyam:    { torso: 0,     ua: 0.25, fa: 1.45, th: 0,    sh: 0,     hy: 0 },
  rukuk:    { torso: -1.5,  ua: 1.0,  fa: 0.05, th: 0,    sh: 0,     hy: 0 },
  sujud:    { torso: -2.2,  ua: 0.6,  fa: 2.76, th: 0.25, sh: -1.82, hy: 0 },
  sit:      { torso: -0.05, ua: 0.55, fa: 0.3,  th: 1.5,  sh: -3.0,  hy: 0 },
  finalSit: { torso: -0.05, ua: 0.5,  fa: 0.4,  th: 1.5,  sh: -3.0,  hy: 0 },
  salamR:   { torso: -0.05, ua: 0.55, fa: 0.3,  th: 1.5,  sh: -3.0,  hy: -1.1 },
  salamL:   { torso: -0.05, ua: 0.55, fa: 0.3,  th: 1.5,  sh: -3.0,  hy: 1.1 },
  read:     { torso: -0.2,  ua: 0.45, fa: 1.75, th: 1.5,  sh: -3.0,  hy: 0 },
};
const KEYS = ['torso', 'ua', 'fa', 'th', 'sh', 'hy'];

const matCache = new Map();
function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, ...opts }));
  return matCache.get(key);
}
const GEO = {
  torso: new THREE.CylinderGeometry(0.14, 0.17, 0.58, 12),
  head: new THREE.SphereGeometry(0.105, 16, 12),
  cap: new THREE.SphereGeometry(0.108, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.4),
  nose: new THREE.ConeGeometry(0.02, 0.05, 6),
  upper: new THREE.CylinderGeometry(0.05, 0.045, 0.3, 8),
  fore: new THREE.CylinderGeometry(0.043, 0.038, 0.28, 8),
  hand: new THREE.SphereGeometry(0.042, 8, 6),
  thigh: new THREE.CylinderGeometry(0.085, 0.075, 0.45, 10),
  shin: new THREE.CylinderGeometry(0.075, 0.06, 0.45, 10),
  foot: new THREE.BoxGeometry(0.2, 0.06, 0.09),
};

function makeFigure({ robe = '#F6F8FB', cap = '#FFFFFF', skin = '#C89B7B', scale = 1 } = {}) {
  const root = new THREE.Group();
  root.scale.setScalar(scale);
  const pelvis = new THREE.Group(); root.add(pelvis);
  const torso = new THREE.Group(); pelvis.add(torso);
  const tm = new THREE.Mesh(GEO.torso, mat(robe)); tm.position.y = 0.29; torso.add(tm);
  const headPivot = new THREE.Group(); headPivot.position.y = 0.6; torso.add(headPivot);
  const head = new THREE.Mesh(GEO.head, mat(skin)); head.position.y = 0.11; headPivot.add(head);
  const capM = new THREE.Mesh(GEO.cap, mat(cap)); capM.position.y = 0.115; headPivot.add(capM);
  const nose = new THREE.Mesh(GEO.nose, mat(skin)); nose.rotation.z = -Math.PI / 2; nose.position.set(0.11, 0.1, 0); headPivot.add(nose);
  const markers = [];
  const mark = (parent, x, y, r, tag) => { const o = new THREE.Object3D(); o.position.set(x, y, 0); o.userData = { r, tag }; parent.add(o); markers.push(o); return o; };
  mark(head, 0, 0, 0.105, 'head');

  const arms = [], legs = [];
  for (const z of [-0.19, 0.19]) {
    const sh = new THREE.Group(); sh.position.set(0, 0.54, z); torso.add(sh);
    const up = new THREE.Mesh(GEO.upper, mat(robe)); up.position.y = -0.15; sh.add(up);
    const el = new THREE.Group(); el.position.y = -0.3; sh.add(el);
    const fo = new THREE.Mesh(GEO.fore, mat(robe)); fo.position.y = -0.14; el.add(fo);
    const ha = new THREE.Mesh(GEO.hand, mat(skin)); ha.position.y = -0.29; el.add(ha);
    mark(el, 0, -0.29, 0.042, 'hand');
    arms.push({ sh, el });

    const hip = new THREE.Group(); hip.position.set(0, 0, z * 0.5); pelvis.add(hip);
    const thM = new THREE.Mesh(GEO.thigh, mat(robe)); thM.position.y = -0.225; hip.add(thM);
    const knee = new THREE.Group(); knee.position.y = -0.45; hip.add(knee);
    const shM = new THREE.Mesh(GEO.shin, mat(robe)); shM.position.y = -0.225; knee.add(shM);
    const ft = new THREE.Mesh(GEO.foot, mat(skin)); ft.position.set(0.05, -0.47, 0); knee.add(ft);
    mark(knee, 0, 0, 0.075, 'knee');
    mark(knee, 0.15, -0.5, 0, 'toe');
    mark(knee, -0.05, -0.5, 0, 'heel');
    legs.push({ hip, knee });
  }
  // The toes stay anchored to the same spot between poses, and the lowest point rests on the floor
  const cur = { ...POSES.stand }, target = { ...POSES.stand };
  const v = new THREE.Vector3();

  function apply() {
    torso.rotation.z = cur.torso;
    headPivot.rotation.y = cur.hy;
    for (const a of arms) { a.sh.rotation.z = cur.ua; a.el.rotation.z = cur.fa; }
    for (const l of legs) { l.hip.rotation.z = cur.th; l.knee.rotation.z = cur.sh; }
    pelvis.position.set(0, 0, 0);
    root.updateMatrixWorld(true);
    let minY = Infinity, toeX = 0;
    for (const m of markers) {
      m.getWorldPosition(v); root.worldToLocal(v);
      minY = Math.min(minY, v.y - m.userData.r);
      if (m.userData.tag === 'toe') toeX = v.x;
    }
    pelvis.position.set(-toeX, -minY, 0);
  }
  apply();
  return {
    root,
    setPose(name, instant = false) { Object.assign(target, POSES[name]); if (instant) { Object.assign(cur, target); apply(); } },
    update(dt) {
      const k = 1 - Math.exp(-dt * 3.6);
      let moving = false;
      for (const key of KEYS) { const d = target[key] - cur[key]; if (Math.abs(d) > 1e-4) { cur[key] += d * k; moving = true; } }
      if (moving) apply();
    },
  };
}

/* ------------------------------------------------------------------ */
/* 3D: mosque, hall and prayer mat                                    */
/* ------------------------------------------------------------------ */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}
function labelSprite(text, { bg = '#163A63', fg = '#FFFFFF', h = 0.07 } = {}) {
  const tex = canvasTex(512, 128, (g, w, hh) => {
    g.font = '700 64px "Plus Jakarta Sans", system-ui, sans-serif';
    const tw = g.measureText(text).width + 64;
    g.fillStyle = bg; g.beginPath(); g.roundRect((w - tw) / 2, 8, tw, hh - 16, 28); g.fill();
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, hh / 2 + 2);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  s.scale.set(h * 4, h, 1); s.renderOrder = 10;
  return s;
}
const pointTexCache = new Map();
function pointTex(n, selected) {
  const key = n + (selected ? 's' : '');
  if (!pointTexCache.has(key)) pointTexCache.set(key, drawPointTex(n, selected));
  return pointTexCache.get(key);
}
function drawPointTex(n, selected) {
  return canvasTex(128, 128, (g) => {
    g.beginPath(); g.arc(64, 64, 54, 0, Math.PI * 2);
    g.fillStyle = selected ? '#FFFFFF' : '#163A63'; g.fill();
    g.lineWidth = 10; g.strokeStyle = '#A9853C'; g.stroke();
    g.fillStyle = selected ? '#163A63' : '#FFFFFF';
    g.font = '800 64px "Plus Jakarta Sans", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(n), 64, 68);
  });
}

// Diamond lattice used on the dome and the upper minaret bands: blue diamonds outlined in white
function latticeTex(cols, rows, line = 7) {
  const tex = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#1F4F8F'; c.fillRect(0, 0, w, h);
    const cw = w / cols, rh = h / rows;
    c.strokeStyle = '#F2F6FB'; c.lineWidth = line;
    c.beginPath();
    for (let i = -rows; i <= cols + rows; i++) {
      c.moveTo(i * cw, 0); c.lineTo((i + rows) * cw, h);
      c.moveTo(i * cw, 0); c.lineTo((i - rows) * cw, h);
    }
    c.stroke();
    // a lighter dot at each diamond centre gives the enamel panels some depth
    c.fillStyle = '#3F78BF';
    for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) { c.beginPath(); c.arc((x + 0.5) * cw + ((y % 2) ? cw / 2 : 0), (y + 0.5) * rh, cw * 0.12, 0, Math.PI * 2); c.fill(); }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
// Row of small dark arches on a white band (minaret balconies, dome drum)
function archBandTex(n, bg = '#F4F6F9', fg = '#5D6B7C') {
  const tex = canvasTex(512, 128, (c, w, h) => {
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    const cw = w / n; c.fillStyle = fg;
    for (let i = 0; i < n; i++) {
      const x = i * cw + cw * 0.28, aw = cw * 0.44;
      c.beginPath(); c.moveTo(x, h * 0.85); c.lineTo(x, h * 0.45); c.arc(x + aw / 2, h * 0.45, aw / 2, Math.PI, 0); c.lineTo(x + aw, h * 0.85); c.closePath(); c.fill();
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function buildMinaret() {
  const m = new THREE.Group();
  const white = mat('#F4F6F9'), blue = mat('#1F4F8F', { roughness: 0.35, metalness: 0.2 }), gold = mat('#A9853C', { roughness: 0.4, metalness: 0.5 });
  const band = new THREE.MeshStandardMaterial({ map: archBandTex(8), roughness: 0.7 });
  const lattice = latticeTex(6, 10, 10);
  // tapering white shaft, broken by three arched balconies
  const segs = [[0, 0.66, 0.03, 0.026], [0.70, 0.80, 0.026, 0.024], [0.84, 0.92, 0.024, 0.023]];
  for (const [y0, y1, r0, r1] of segs) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, y1 - y0, 16), white); s.position.y = (y0 + y1) / 2; m.add(s);
  }
  for (const y of [0.66, 0.80, 0.92]) {
    const ledge = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.032, 0.012, 20), white); ledge.position.y = y; m.add(ledge);
    const gal = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.04, 20, 1, true), band); gal.position.y = y + 0.026; m.add(gal);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.04, 0.008, 20), white); cap.position.y = y + 0.05; m.add(cap);
  }
  const pat = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.023, 0.11, 20), new THREE.MeshStandardMaterial({ map: lattice, roughness: 0.4 }));
  pat.position.y = 0.97 + 0.055; m.add(pat);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.023, 0.17, 20), blue); spire.position.y = 1.08 + 0.085; m.add(spire);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 6), gold); fin.position.y = 1.26; m.add(fin);
  return m;
}

function buildExterior() {
  const g = new THREE.Group();
  const white = mat('#F4F6F9'), silver = mat('#C9D3DE', { roughness: 0.4, metalness: 0.35 }), deep = mat('#163A63'), gold = mat('#A9853C', { roughness: 0.4, metalness: 0.5 }), pale = mat('#DCE7F1');
  const roofMat = new THREE.MeshStandardMaterial({ color: '#F7F9FC', roughness: 0.6, flatShading: true });
  // landscaped platform
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 1.4), pale); plinth.position.y = 0.02; g.add(plinth);
  // prayer hall: low white walls with blue stained-glass arches
  const hall = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.13, 0.86), white); hall.position.y = 0.04 + 0.065; g.add(hall);
  const arch = new THREE.Shape(); arch.moveTo(-0.03, 0); arch.lineTo(-0.03, 0.06); arch.absarc(0, 0.06, 0.03, Math.PI, 0, true); arch.lineTo(0.03, 0); arch.lineTo(-0.03, 0);
  const archGeo = new THREE.ShapeGeometry(arch);
  for (let side = 0; side < 4; side++) {
    for (const x of [-0.32, -0.24, -0.16, -0.08, 0, 0.08, 0.16, 0.24, 0.32]) {
      const w = new THREE.Mesh(archGeo, x === 0 ? deep : mat('#4C83C0'));
      const a = side * Math.PI / 2;
      w.position.set(Math.sin(a) * 0.431 + Math.cos(a) * x, 0.055, Math.cos(a) * 0.431 - Math.sin(a) * x);
      w.rotation.y = a; g.add(w);
    }
  }
  const eave = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.018, 0.92), white); eave.position.y = 0.178; g.add(eave);
  // sloping white roof skirt (square at the eaves, round under the drum), with eight ribs
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.63, 0.17, 4, 1), roofMat);
  skirt.rotation.y = Math.PI / 4; skirt.position.y = 0.187 + 0.085; g.add(skirt);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.02, 0.36), white);
    const holder = new THREE.Group(); holder.rotation.y = a; holder.position.y = 0.27;
    rib.position.z = 0.3; rib.rotation.x = 0.56; holder.add(rib); g.add(holder);
  }
  // silver drum with a row of arched grilles
  const drumY = 0.357;
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.215, 0.07, 48), [new THREE.MeshStandardMaterial({ map: (() => { const t = archBandTex(24, '#D6DEE7', '#6F7E90'); t.repeat.x = 1; return t; })(), roughness: 0.5, metalness: 0.2 }), silver, silver]);
  drum.position.y = drumY + 0.035; g.add(drum);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.218, 0.218, 0.012, 48), white); ring.position.y = drumY + 0.074; g.add(ring);
  // the blue onion dome with its white diamond lattice
  const prof = [[0.205, 0], [0.217, 0.04], [0.222, 0.08], [0.218, 0.12], [0.204, 0.16], [0.18, 0.2], [0.145, 0.24], [0.104, 0.28], [0.066, 0.31], [0.034, 0.333], [0.012, 0.347], [0.0, 0.352]]
    .map(([r, y]) => new THREE.Vector2(r, y));
  const domeTex = latticeTex(28, 9, 6);
  const dome = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), new THREE.MeshStandardMaterial({ map: domeTex, roughness: 0.3, metalness: 0.15 }));
  dome.position.y = drumY + 0.08; g.add(dome);
  const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.008, 0.06, 8), gold); fin.position.y = drumY + 0.08 + 0.38; g.add(fin);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 8), gold); ball.position.y = drumY + 0.08 + 0.36; g.add(ball);
  // four very tall minarets standing apart at the corners
  for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) {
    const mn = buildMinaret(); mn.position.set(x, 0.04, z); g.add(mn);
  }
  return g;
}

function buildHall() {
  const g = new THREE.Group();
  const white = mat('#F7F9FC'), deep = mat('#163A63'), gold = mat('#A9853C', { roughness: 0.4, metalness: 0.5 });
  // carpet with row lines (perpendicular to the qiblah, which is +X)
  const carpet = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#2F5E8E'; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 48) { c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(x, 0, 24, h); }
    c.fillStyle = '#C9A55A';
    for (const x of [380, 300, 222, 144, 66]) c.fillRect(x, 0, 5, h);
  });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, 1), [mat('#E4ECF4'), mat('#E4ECF4'), new THREE.MeshStandardMaterial({ map: carpet, roughness: 0.9 }), mat('#E4ECF4'), mat('#E4ECF4'), mat('#E4ECF4')]);
  floor.position.y = 0.015; g.add(floor);
  const wallH = 0.42;
  const qWall = new THREE.Mesh(new THREE.BoxGeometry(0.04, wallH, 1), white); qWall.position.set(0.52, wallH / 2, 0); g.add(qWall);
  const sWall = new THREE.Mesh(new THREE.BoxGeometry(1.04, wallH, 0.04), white); sWall.position.set(0, wallH / 2, -0.52); g.add(sWall);
  for (const w of [qWall, sWall]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w.geometry.parameters.width + 0.004, 0.035, w.geometry.parameters.depth + 0.004), deep); b.position.copy(w.position); b.position.y = wallH - 0.0175; g.add(b); }
  // mihrab: an arched niche framed in gold on the qiblah wall
  const sh = new THREE.Shape(); sh.moveTo(-0.07, 0); sh.lineTo(-0.07, 0.17); sh.absarc(0, 0.17, 0.07, Math.PI, 0, true); sh.lineTo(0.07, 0); sh.lineTo(-0.07, 0);
  const frame = new THREE.Mesh(new THREE.ShapeGeometry(sh), gold); frame.scale.setScalar(1.25); frame.rotation.y = -Math.PI / 2; frame.position.set(0.498, 0.03, 0); g.add(frame);
  const niche = new THREE.Mesh(new THREE.ShapeGeometry(sh), deep); niche.rotation.y = -Math.PI / 2; niche.position.set(0.497, 0.045, 0); g.add(niche);
  // windows on the side wall
  const win = new THREE.Shape(); win.moveTo(-0.035, 0); win.lineTo(-0.035, 0.12); win.absarc(0, 0.12, 0.035, Math.PI, 0, true); win.lineTo(0.035, 0); win.lineTo(-0.035, 0);
  for (const x of [-0.36, -0.18, 0, 0.18, 0.36]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(win), mat('#5B8FC4')); m.position.set(x, 0.15, -0.499); g.add(m); }

  // people
  const people = { imam: null, rows: [], reader: null, alone: null };
  people.imam = makeFigure({ robe: '#FFFFFF', cap: '#FFFFFF', scale: 0.12 });
  people.imam.root.position.set(0.31, 0.03, 0); g.add(people.imam.root);
  const robes = ['#F6F8FB', '#E3ECF5', '#F1EEE7', '#DCE6EF'];
  let k = 0;
  for (const x of [0.15, -0.02]) {
    for (let i = 0; i < 6; i++) {
      const f = makeFigure({ robe: robes[k % 4], cap: k % 3 ? '#FFFFFF' : '#2B2B2B', skin: ['#C89B7B', '#A97C5C', '#D9B293'][k % 3], scale: 0.12 });
      f.root.position.set(x, 0.03, -0.32 + i * 0.128); g.add(f.root); people.rows.push(f); k++;
    }
  }
  people.reader = makeFigure({ robe: '#E3ECF5', scale: 0.12 });
  people.reader.root.position.set(-0.24, 0.03, -0.3); people.reader.setPose('read', true); g.add(people.reader.root);
  const book = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.005, 0.045), mat('#1D6B4F')); book.position.set(-0.17, 0.115, -0.3); book.rotation.z = 0.5; g.add(book);
  people.book = book;
  people.alone = makeFigure({ robe: '#F1EEE7', scale: 0.12 });
  people.alone.root.position.set(0.12, 0.03, 0.18); g.add(people.alone.root);
  return { group: g, people };
}

function buildRukun() {
  const g = new THREE.Group();
  const matTex = canvasTex(1024, 512, (c, w, h) => {
    c.fillStyle = '#163A63'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#C9A55A'; c.lineWidth = 14; c.strokeRect(24, 24, w - 48, h - 48);
    c.lineWidth = 4; c.strokeRect(52, 52, w - 104, h - 104);
    // arch motif at the qiblah end (right)
    c.fillStyle = '#2D6BA8'; c.beginPath(); c.moveTo(w - 70, 150); c.lineTo(w - 230, 150); c.lineTo(w - 230, 362); c.lineTo(w - 70, 362); c.lineTo(w - 70, 330);
    c.closePath(); c.fill();
    c.beginPath(); c.moveTo(w - 70, 150); c.lineTo(w - 190, 150); c.arc(w - 190, 256, 106, -Math.PI / 2, Math.PI / 2, true); c.lineTo(w - 70, 362); c.closePath(); c.fillStyle = '#163A63'; c.fill();
    c.strokeStyle = '#C9A55A'; c.lineWidth = 6; c.beginPath(); c.arc(w - 190, 256, 106, -Math.PI / 2, Math.PI / 2, true); c.stroke();
    // eight-point stars along the mat
    c.fillStyle = 'rgba(201,165,90,0.55)';
    for (let i = 0; i < 6; i++) { const cx = 120 + i * 110, cy = 256; c.save(); c.translate(cx, cy); for (let r = 0; r < 2; r++) { c.rotate(Math.PI / 4); c.fillRect(-18, -18, 36, 36); } c.restore(); }
  });
  const rug = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.012, 0.6), [mat('#163A63'), mat('#163A63'), new THREE.MeshStandardMaterial({ map: matTex, roughness: 0.95 }), mat('#163A63'), mat('#163A63'), mat('#163A63')]);
  rug.position.y = 0.006; g.add(rug);
  const fig = makeFigure({ robe: '#F6F8FB', cap: '#FFFFFF', scale: 0.42 });
  fig.root.position.set(-0.32, 0.012, 0); g.add(fig.root);
  const qLabel = labelSprite('Qiblah →', { h: 0.075 }); qLabel.position.set(0.5, 0.12, 0); g.add(qLabel);
  return { group: g, fig, qLabel };
}

function buildWorld() {
  const root = new THREE.Group();
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.85, 48), new THREE.MeshBasicMaterial({ color: 0x0b1a2c, transparent: true, opacity: 0.18, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.001; root.add(shadow);
  const exterior = buildExterior(); root.add(exterior);
  const hall = buildHall(); root.add(hall.group);
  const rukun = buildRukun(); root.add(rukun.group);
  const points = {};
  Object.entries(POINTS).forEach(([id, p]) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: pointTex(1, false), depthTest: false, transparent: true }));
    sp.position.fromArray(p.pos); sp.scale.setScalar(0.075); sp.renderOrder = 20; sp.userData.point = id;
    hall.group.add(sp); points[id] = sp;
  });
  return { root, shadow, exterior, hall, rukun, points };
}

/* ------------------------------------------------------------------ */
/* Scenes: AR (MindAR) and camera-free viewer                         */
/* ------------------------------------------------------------------ */
const W = buildWorld();
const lights = () => {
  const g = new THREE.Group();
  g.add(new THREE.HemisphereLight(0xffffff, 0x9fb3c8, 1.5));
  const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(1.5, 3, 2); g.add(d);
  return g;
};
let mindar = null, anchor = null, viewer = null;
const clock = new THREE.Clock();
const ray = new THREE.Raycaster();

function placeForAR() {
  W.root.position.set(0, 0, 0);
  W.root.rotation.set(Math.PI / 2, 0, 0);   // stand up out of the brochure
  W.root.scale.setScalar(0.62);
  W.shadow.visible = true;
}
function placeForViewer() {
  W.root.position.set(0, 0, 0);
  W.root.rotation.set(0, 0, 0);
  W.root.scale.setScalar(1);
  W.shadow.visible = true;
}

function ensureViewer() {
  if (viewer) return viewer;
  const el = $('#viewer');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.add(lights());
  const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 50);
  camera.position.set(0.35, 1.0, 2.5);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0.32, 0); controls.enableDamping = true; controls.minDistance = 0.8; controls.maxDistance = 9;
  controls.maxPolarAngle = Math.PI * 0.49; controls.enablePan = false;
  const resize = () => {
    const w = el.clientWidth, h = el.clientHeight;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
    camera.aspect = w / h;
    // shift the model upwards so the bottom sheet does not cover it
    const sheetH = $('#sheet').offsetHeight || 0;
    camera.setViewOffset(w, h, 0, Math.min(sheetH * 0.4, h * 0.22), w, h);
    camera.updateProjectionMatrix();
    if (!viewer.fitted) fitView();
  };
  addEventListener('resize', resize);
  viewer = { el, renderer, scene, camera, controls, resize, fitted: false };
  return viewer;
}
// Place the camera so the whole model fits the screen width, keeping the current viewing direction
function fitView() {
  if (!viewer) return;
  const { camera, controls } = viewer;
  const width = S.mode === 'rukun' ? 1.45 : S.mode === 'hall' ? 1.3 : 1.75;
  const vfov = THREE.MathUtils.degToRad(camera.fov);
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
  const height = S.mode === 'scan' || S.mode === 'select' ? 1.45 : 0.9;
  controls.target.y = S.mode === 'scan' || S.mode === 'select' ? 0.5 : 0.25;
  const dist = Math.max(width / 2 / Math.tan(hfov / 2), height / 2 / Math.tan(vfov / 2)) * 1.1;
  const dir = camera.position.clone().sub(controls.target).normalize();
  camera.position.copy(controls.target).addScaledVector(dir, dist);
  controls.update();
  viewer.fitted = true;
}

function frame() {
  const dt = Math.min(clock.getDelta(), 0.1);
  tick(dt);
}
function startViewer() {
  stopAR();
  const v = ensureViewer();
  $('#viewer').hidden = false; $('#ar').hidden = true;
  placeForViewer(); v.scene.add(W.root);
  S.stage = 'viewer'; S.lost = false;
  if (S.mode === 'scan') S.mode = 'select';
  showHUD();
  requestAnimationFrame(() => v.resize());
  clock.getDelta();
  v.renderer.setAnimationLoop(() => { frame(); v.controls.update(); v.renderer.render(v.scene, v.camera); });
}
function stopViewer() {
  if (!viewer) return;
  viewer.renderer.setAnimationLoop(null);
  $('#viewer').hidden = true;
}

async function startAR() {
  stopViewer();
  S.stage = 'ar'; S.mode = 'scan'; S.found = false; S.lost = false;
  $('#ar').hidden = false;
  showHUD();
  toast(t('loadingAR'));
  try {
    const { MindARThree } = await import('mindar-image-three');
    // MindAR keeps its window resize listener after stopping; ignore resizes once an instance is stopped
    if (!MindARThree.prototype._guarded) {
      const resize = MindARThree.prototype.resize;
      MindARThree.prototype.resize = function () { if (!this._stopped && this.controller) resize.call(this); };
      MindARThree.prototype._guarded = true;
    }
    mindar = new MindARThree({
      container: $('#ar'), imageTargetSrc: './assets/targets.mind', maxTrack: 1,
      uiLoading: 'no', uiScanning: 'no', uiError: 'no', filterMinCF: 0.0001, filterBeta: 0.001,
    });
    const { renderer, scene, camera } = mindar;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    scene.add(lights());
    anchor = mindar.addAnchor(0);
    placeForAR(); anchor.group.add(W.root);
    anchor.onTargetFound = () => {
      S.found = true; S.lost = false;
      if (S.mode === 'scan') S.mode = 'select';
      render();
    };
    anchor.onTargetLost = () => {
      if (S.mode !== 'scan') S.lost = true;
      render();
    };
    $('#pillText').textContent = t('starting');
    await mindar.start();
    toast(null);
    clock.getDelta();
    renderer.setAnimationLoop(() => { frame(); renderer.render(scene, camera); });
    render();
  } catch (err) {
    console.warn('AR could not start:', err);
    toast(null);
    stopAR();
    S.mode = 'select';
    startViewer();
    flash(t('camFail'));
  }
}
function stopAR() {
  if (!mindar) { $('#ar').hidden = true; return; }
  mindar._stopped = true;
  try { mindar.renderer.setAnimationLoop(null); mindar.stop(); } catch (e) { /* already stopped */ }
  if (anchor) anchor.group.remove(W.root);
  try { mindar.renderer.dispose(); } catch (e) { /* ignore */ }
  $('#ar').innerHTML = '';
  $('#ar').hidden = true;
  mindar = null; anchor = null;
}

function goWelcome() {
  stopAR(); stopViewer();
  S.stage = null; S.mode = 'scan'; S.lost = false;
  speak(null);
  $('#hud').hidden = true; $('#welcome').hidden = false;
  render();
}
function showHUD() { $('#welcome').hidden = true; $('#hud').hidden = false; render(); }

/* ------------------------------------------------------------------ */
/* Animation                                                          */
/* ------------------------------------------------------------------ */
function stepAt(steps, total, time) {
  let x = ((time % total) + total) % total;
  for (let i = 0; i < steps.length; i++) { if (x < steps[i].d) return i; x -= steps[i].d; }
  return steps.length - 1;
}
let lastHallStep = -1, lastSeqStep = -1;
function tick(dt) {
  const paused = S.lost;
  const H = W.hall.people;
  if (S.mode === 'hall') {
    if (S.hall.playing && !paused) S.hall.t += dt;
    const iStep = stepAt(HALL_STEPS, HALL_TOTAL, S.hall.t);
    if (S.hall.scn === 'cong') {
      H.imam.setPose(HALL_STEPS[iStep].pose);
      const mStep = stepAt(HALL_STEPS, HALL_TOTAL, S.hall.t - 0.8);
      for (const f of H.rows) f.setPose(HALL_STEPS[mStep].pose);
    } else {
      H.alone.setPose(HALL_STEPS[iStep].pose);
    }
    if (iStep !== lastHallStep) { lastHallStep = iStep; renderCaption(); }
    if (!paused) { H.imam.update(dt); H.rows.forEach((f) => f.update(dt)); H.alone.update(dt); }
    // gently pulse the selected point
    const pulse = 1 + Math.sin(performance.now() / 300) * 0.08;
    for (const [id, sp] of Object.entries(W.points)) sp.scale.setScalar(id === S.hall.point ? 0.085 * pulse : 0.07);
  }
  if (S.mode === 'rukun') {
    const rk = S.rk;
    if (rk.seq >= 0 && rk.playing && !paused) {
      rk.t += dt;
      if (rk.t >= SEQ[rk.seq].d) {
        rk.t = 0;
        if (rk.seq < SEQ.length - 1) rk.seq++; else { rk.playing = false; }
      }
    }
    const pose = rk.seq >= 0 ? SEQ[rk.seq].pose : TOPICS[rk.i].pose;
    W.rukun.fig.setPose(pose);
    if (rk.seq >= 0 && rk.seq !== lastSeqStep) { lastSeqStep = rk.seq; rk.i = SEQ[rk.seq].t; renderRukun(true); }
    if (rk.seq >= 0 && !rk.playing && rk.seq === SEQ.length - 1 && rk.t === 0 && $('#rkPlay').dataset.state !== 'done') renderRukun();
    if (!paused) W.rukun.fig.update(dt);
  }
}

/* ------------------------------------------------------------------ */
/* Narration (optional, off by default)                               */
/* ------------------------------------------------------------------ */
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  if (!text || !S.sound) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = S.lang === 'ms' ? 'ms-MY' : 'en-GB'; u.rate = 0.95;
  speechSynthesis.speak(u);
}

/* ------------------------------------------------------------------ */
/* Rendering the interface                                            */
/* ------------------------------------------------------------------ */
const ICON = {
  play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  pause: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
  replay: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg>',
  cc: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3"/></svg>',
  soundOn: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
  soundOff: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6"/></svg>',
  prev: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
  next: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A9853C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
};
const ctl = (el, icon, label) => { el.innerHTML = icon + `<span>${label}</span>`; };

function render() {
  document.documentElement.lang = S.lang === 'ms' ? 'ms' : 'en';
  document.title = t('appTitle');
  $$('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
  $$('[data-t-label]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.tLabel)));
  $$('[data-lang]').forEach((b) => {
    const on = b.dataset.lang === S.lang;
    b.setAttribute('aria-pressed', String(on));
    b.innerHTML = (on ? ICON.check : '') + (b.dataset.lang === 'en' ? 'English' : 'Bahasa Melayu');
  });
  $('#btnLang').textContent = S.lang === 'en' ? 'EN' : 'BM';
  $$('[data-toggle]').forEach((b) => {
    const k = b.dataset.toggle; b.setAttribute('aria-pressed', String(S[k]));
    ctl(b, k === 'cc' ? ICON.cc : (S.sound ? ICON.soundOn : ICON.soundOff), t(k));
  });

  const inStage = !!S.stage;
  document.body.classList.toggle('on-viewer', S.stage === 'viewer');
  $('#hud').classList.toggle('on-viewer', S.stage === 'viewer');
  if (!inStage) return;

  const m = S.mode;
  const module = m === 'hall' || m === 'rukun';
  // which 3D content is visible
  W.exterior.visible = m === 'scan' || m === 'select' || (m === 'hall' && !S.hall.reveal);
  W.hall.group.visible = m === 'hall' && S.hall.reveal;
  W.rukun.group.visible = m === 'rukun';
  W.shadow.visible = !module || (m === 'hall' && !S.hall.reveal);
  const P = W.hall.people;
  const cong = S.hall.scn === 'cong';
  P.imam.root.visible = cong; P.rows.forEach((f) => (f.root.visible = cong));
  P.reader.root.visible = !cong; P.book.visible = !cong; P.alone.root.visible = !cong;
  Object.entries(W.points).forEach(([id, sp]) => {
    const list = SCN_POINTS[S.hall.scn]; const n = list.indexOf(id);
    sp.visible = n >= 0;
    if (n >= 0) { sp.material.map = pointTex(n + 1, id === S.hall.point); sp.material.needsUpdate = true; }
  });
  if (W.rukun.qLabel.userData.lang !== S.lang) {
    W.rukun.group.remove(W.rukun.qLabel);
    W.rukun.qLabel = labelSprite(t('qiblah') + ' →', { h: 0.075 }); W.rukun.qLabel.userData.lang = S.lang;
    W.rukun.qLabel.position.set(0.5, 0.12, 0); W.rukun.group.add(W.rukun.qLabel);
  }

  // top bar
  const titles = {
    scan: [t('scanTitle'), t('scanSub')],
    select: [t('appTitle'), S.stage === 'ar' ? t('selectSub') : t('viewerSub')],
    hall: [t('modHall'), S.stage === 'ar' ? t('found') : t('viewerShort')],
    rukun: [t('modRukun'), S.stage === 'ar' ? t('found') : t('viewerShort')],
  };
  $('#tbTitle').textContent = titles[m][0];
  $('#tbSub').textContent = titles[m][1];
  $('#simBadge').hidden = !module;

  $('#scanFrame').hidden = !(S.stage === 'ar' && m === 'scan');
  $('#pill').hidden = !(S.stage === 'ar' && (m === 'scan' || m === 'select'));
  $('#pill').classList.toggle('ok', S.found);
  $('#pillText').textContent = S.found ? t('found') : (mindar ? t('looking') : t('starting'));
  $('#hint').hidden = m !== 'select' || (S.stage === 'ar' && !S.found);
  $('#hintText').textContent = S.stage === 'ar' ? t('walkHint') : t('dragHint');

  // sheet panels
  $('#pScan').hidden = m !== 'scan';
  $('#pSelect').hidden = m !== 'select';
  $('#pHall').hidden = m !== 'hall';
  $('#pRukun').hidden = m !== 'rukun';
  $('#btnToViewer').hidden = S.stage === 'viewer';
  $('#sheet').classList.toggle('collapsed', S.sheetCollapsed);
  $('#lost').hidden = !(S.stage === 'ar' && S.lost && m !== 'scan');

  if (m === 'hall') renderHall();
  if (m === 'rukun') renderRukun();
  renderCaption();
  requestAnimationFrame(() => {
    document.documentElement.style.setProperty('--sheet-h', $('#sheet').offsetHeight + 'px');
    if (S.stage === 'viewer' && viewer) viewer.resize();
  });
}

function renderHall() {
  const h = S.hall;
  $$('[data-scn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scn === h.scn)));
  $('#scnDesc').textContent = h.scn === 'cong' ? t('scCongDesc') : t('scQuietDesc');
  $('#chkReveal').checked = h.reveal;
  const list = SCN_POINTS[h.scn];
  $('#points').innerHTML = list.map((id, n) => `<button type="button" data-point="${id}" aria-pressed="${id === h.point}"><b>${n + 1}</b>${POINTS[id][S.lang][0]}</button>`).join('');
  $('#pointInfo').innerHTML = h.point ? `<strong>${POINTS[h.point][S.lang][0]}</strong>${POINTS[h.point][S.lang][1]}` : t('tapPoint');
  ctl($('#hallPlay'), h.playing ? ICON.pause : ICON.play, h.playing ? t('pause') : t('play'));
  ctl($('#hallReplay'), ICON.replay, t('replay'));
}

function renderCaption() {
  const c = $('#caption');
  let text = '';
  if (S.cc && S.mode === 'hall' && S.hall.reveal && !S.lost) {
    const step = HALL_STEPS[stepAt(HALL_STEPS, HALL_TOTAL, S.hall.t)];
    text = S.hall.scn === 'cong' ? step[S.lang] : (S.lang === 'en' ? 'Quiet worship · ' : 'Ibadah sendirian · ') + step[S.lang];
  }
  c.hidden = !text; c.textContent = text;
}

function renderRukun(fromSequence = false) {
  const rk = S.rk, tp = TOPICS[rk.i], L = tp[S.lang];
  const inSeq = rk.seq >= 0;
  $('#topicTag').textContent = (inSeq ? t('seqLabel') + ' · ' : '') + t('topicOf')(rk.i + 1) + ' · ' + t('kinds')[tp.kind];
  $('#cycle').textContent = t(inSeq ? SEQ[rk.seq].cyc : tp.cyc);
  $('#term').textContent = `${rk.i + 1}. ${tp.term}`;
  $('#termEn').textContent = L[0];
  $('#topicInfo').textContent = L[1];
  const prog = $('#progress');
  prog.innerHTML = TOPICS.map((_, n) => `<span class="${n < rk.i ? 'done' : n === rk.i ? 'now' : ''}"></span>`).join('');
  prog.setAttribute('aria-valuenow', rk.i + 1);
  prog.setAttribute('aria-label', t('topicOf')(rk.i + 1));
  const playing = inSeq && rk.playing;
  const done = inSeq && !rk.playing && rk.seq === SEQ.length - 1;
  $('#rkPlay').dataset.state = done ? 'done' : '';
  ctl($('#rkPlay'), playing ? ICON.pause : (done ? ICON.replay : ICON.play), playing ? t('pause') : (done ? t('replay') : t('play')));
  ctl($('#rkPrev'), ICON.prev, t('prev'));
  ctl($('#rkNext'), ICON.next, t('next'));
  $('#rkPrev').disabled = rk.i === 0 && !inSeq;
  $('#rkNext').disabled = rk.i === 12 && !inSeq;
  $('#topicList').innerHTML = TOPICS.map((tt, n) => `<li><button type="button" data-topic="${n}" aria-current="${n === rk.i}"><b>${n + 1}</b><span><strong>${tt.term}</strong><span>${tt[S.lang][0]} · ${t('kinds')[tt.kind]}${n === rk.i ? ' · ' + t('nowViewing') : ''}</span></span></button></li>`).join('');
  if (fromSequence) speak(`${tp.term}. ${L[0]}.`);
}

/* ------------------------------------------------------------------ */
/* Actions                                                            */
/* ------------------------------------------------------------------ */
function setMode(m) {
  S.mode = m;
  if (m === 'hall') { S.hall.t = 0; S.hall.playing = true; lastHallStep = -1; W.hall.people.imam.setPose('qiyam', true); W.hall.people.rows.forEach((f) => f.setPose('qiyam', true)); W.hall.people.alone.setPose('qiyam', true); }
  if (m === 'rukun') { S.rk.seq = -1; S.rk.playing = false; W.rukun.fig.setPose(TOPICS[S.rk.i].pose, true); }
  S.sheetCollapsed = false;
  speak(null);
  if (viewer) viewer.fitted = false;
  render();
}
function selectTopic(i) {
  S.rk.i = Math.max(0, Math.min(12, i)); S.rk.seq = -1; S.rk.playing = false;
  render();
  const tp = TOPICS[S.rk.i]; speak(`${tp.term}. ${tp[S.lang][0]}. ${tp[S.lang][1]}`);
}
function playSequence(fromTopic) {
  const start = Math.max(0, SEQ.findIndex((s) => s.t === fromTopic));
  S.rk.seq = fromTopic === 12 ? 0 : start; S.rk.t = 0; S.rk.playing = true; lastSeqStep = -1;
  render();
}

let toastTimer = null;
function toast(text) {
  $('#toast').hidden = !text; if (text) $('#toastText').textContent = text;
  $('#toast .spinner').hidden = false;
}
function flash(text) {
  toast(text); $('#toast .spinner').hidden = true;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast(null), 3200);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button, a');
  if (!b) return;
  if (b.dataset.lang) { S.lang = b.dataset.lang; render(); return; }
  if (b.dataset.open) { const d = document.getElementById(b.dataset.open); if (b.dataset.open === 'dIndex') renderRukun(); d.showModal(); return; }
  if (b.dataset.module) { setMode(b.dataset.module); return; }
  if (b.dataset.scn) { S.hall.scn = b.dataset.scn; S.hall.point = null; S.hall.t = 0; lastHallStep = -1; render(); return; }
  if (b.dataset.point) { S.hall.point = S.hall.point === b.dataset.point ? null : b.dataset.point; render(); if (S.hall.point) speak(POINTS[S.hall.point][S.lang].join('. ')); return; }
  if (b.dataset.toggle) { S[b.dataset.toggle] = !S[b.dataset.toggle]; if (b.dataset.toggle === 'sound' && !S.sound) speak(null); render(); return; }
  if (b.dataset.topic) { $('#dIndex').close(); selectTopic(+b.dataset.topic); return; }
  switch (b.id) {
    case 'btnStart': startAR(); break;
    case 'btnNoCam': S.mode = 'select'; startViewer(); break;
    case 'btnScanNoCam': case 'btnToViewer': S.mode = S.mode === 'scan' ? 'select' : S.mode; startViewer(); break;
    case 'btnContinue': S.lost = false; startViewer(); break;
    case 'btnRescan': S.lost = false; S.found = false; render(); break;
    case 'btnBack':
      if (S.mode === 'hall' || S.mode === 'rukun') setMode('select'); else goWelcome();
      break;
    case 'btnLang': S.lang = S.lang === 'en' ? 'ms' : 'en'; render(); break;
    case 'grab': S.sheetCollapsed = !S.sheetCollapsed; render(); break;
    case 'hallPlay': S.hall.playing = !S.hall.playing; render(); break;
    case 'hallReplay': S.hall.t = 0; S.hall.playing = true; lastHallStep = -1; render(); break;
    case 'rkPrev': selectTopic(S.rk.i - 1); break;
    case 'rkNext': selectTopic(S.rk.i + 1); break;
    case 'rkPlay': {
      const rk = S.rk;
      if (rk.seq >= 0 && !rk.playing && rk.seq === SEQ.length - 1) playSequence(0);
      else if (rk.seq >= 0) { rk.playing = !rk.playing; render(); }
      else playSequence(rk.i);
      break;
    }
    case 'rkFull': playSequence(0); break;
  }
});
$('#chkReveal').addEventListener('change', (e) => { S.hall.reveal = e.target.checked; render(); });

// Tap the numbered points on the 3D model
let downAt = null;
addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
addEventListener('pointerup', (e) => {
  if (!downAt || S.mode !== 'hall' || !S.hall.reveal) return;
  const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]); downAt = null;
  if (moved > 8 || e.target.closest('.sheet, .topbar, .overlay, dialog')) return;
  const cam = S.stage === 'ar' ? mindar?.camera : viewer?.camera;
  const canvas = S.stage === 'ar' ? mindar?.renderer.domElement : viewer?.renderer.domElement;
  if (!cam || !canvas) return;
  const r = canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam);
  const hits = ray.intersectObjects(Object.values(W.points).filter((s) => s.visible), false);
  if (hits.length) { S.hall.point = hits[0].object.userData.point; render(); speak(POINTS[S.hall.point][S.lang].join('. ')); }
});

addEventListener('keydown', (e) => {
  if (S.mode !== 'rukun' || e.target.closest('input, dialog')) return;
  if (e.key === 'ArrowRight') selectTopic(S.rk.i + 1);
  if (e.key === 'ArrowLeft') selectTopic(S.rk.i - 1);
});

// Deep links for the demonstration video: ?view=viewer&mode=hall
const qs = new URLSearchParams(location.search);
if (qs.get('lang') === 'ms') S.lang = 'ms';
render();
if (qs.get('view') === 'viewer') { S.mode = 'select'; startViewer(); if (['hall', 'rukun'].includes(qs.get('mode'))) setMode(qs.get('mode')); }
document.fonts?.ready.then(() => render());

// Exposed for the developer export tool (tools/export-glb.html)
window.BMAR = { THREE, W };
