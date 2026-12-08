// Aralık, akor, dizi ve derece tabloları; nota adlandırma
'use strict';
// d: [scale-number, semitones]; spelling is derived from both
const INT = {
  m2: ['Küçük ikili', 2, 1, 'Sıkışık ve gergin. Jaws temasının ilk iki notası.'],
  M2: ['Büyük ikili', 2, 2, 'Rahat, düz bir adım. Frère Jacques’ın ilk iki notası.'],
  m3: ['Küçük üçlü', 3, 3, 'Koyu renkli; minör akorun başı. Smoke on the Water riffinin ilk iki notası.'],
  M3: [
    'Büyük üçlü',
    3,
    4,
    'Parlak renkli; majör akorun başı. When the Saints Go Marching In’in ilk iki notası.',
  ],
  P4: [
    'Tam dörtlü',
    4,
    5,
    'Sağlam, ileri çağıran bir ses. Amazing Grace’in ilk iki notası; gitarda kalın E telinden A teline geçiş.',
  ],
  TT: [
    'Triton',
    5,
    6,
    'Huzursuz, iki yana da çekilen bir ses. West Side Story’deki “Maria”nın ilk iki notası.',
  ],
  P5: ['Tam beşli', 5, 7, 'Açık, sağlam ve boş. Power akorun iki notası; Twinkle Twinkle’daki ilk sıçrama.'],
  m6: ['Küçük altılı', 6, 8, 'Dramatik, aşağı inmek ister. The Entertainer’daki ilk büyük sıçrama.'],
  M6: ['Büyük altılı', 6, 9, 'Sıcak ve şarkılı. My Way’in ilk iki notası.'],
  m7: ['Küçük yedili', 7, 10, 'Geniş ve blues tadında. West Side Story’deki “Somewhere”in ilk iki notası.'],
  M7: ['Büyük yedili', 7, 11, 'Keskin; oktava 1 perde kalmış. Take On Me nakaratının ilk iki notası.'],
  P8: ['Oktav', 8, 12, 'Aynı notanın daha tizi. Over the Rainbow’un ilk iki notası.'],
};
const CH = {
  maj: [
    'Majör',
    [
      [1, 0],
      [3, 4],
      [5, 7],
    ],
    'Parlak, yerleşik.',
    '',
  ],
  min: [
    'Minör',
    [
      [1, 0],
      [3, 3],
      [5, 7],
    ],
    'Koyu. Majörden tek farkı, üçlünün yarım ses pes olması.',
    'm',
  ],
  dim: [
    'Eksilmiş',
    [
      [1, 0],
      [3, 3],
      [5, 6],
    ],
    'Sıkışık, gergin. Minörün beşlisi de düşmüş.',
    'dim',
  ],
  aug: [
    'Artık',
    [
      [1, 0],
      [3, 4],
      [5, 8],
    ],
    'Havada, rüya gibi. Majörün beşlisi yükselmiş.',
    'aug',
  ],
  sus2: [
    'Sus2',
    [
      [1, 0],
      [2, 2],
      [5, 7],
    ],
    'Üçlü yok; açık ve ferah.',
    'sus2',
  ],
  sus4: [
    'Sus4',
    [
      [1, 0],
      [4, 5],
      [5, 7],
    ],
    'Üçlü yok; majöre çözülmek ister.',
    'sus4',
  ],
  d7: [
    'Dominant 7',
    [
      [1, 0],
      [3, 4],
      [5, 7],
      [7, 10],
    ],
    'Blues ve rock’un 7’lisi; çözülmek ister.',
    '7',
  ],
  maj7: [
    'Majör 7',
    [
      [1, 0],
      [3, 4],
      [5, 7],
      [7, 11],
    ],
    'Yumuşak, caz ve bossa rengi.',
    'maj7',
  ],
  m7: [
    'Minör 7',
    [
      [1, 0],
      [3, 3],
      [5, 7],
      [7, 10],
    ],
    'Minörün rahatlamış hali; funk, soul.',
    'm7',
  ],
  hd: [
    'Yarı eksilmiş',
    [
      [1, 0],
      [3, 3],
      [5, 6],
      [7, 10],
    ],
    'm7♭5. Karanlık ama yumuşak.',
    'm7♭5',
  ],
  d0: [
    'Eksilmiş 7',
    [
      [1, 0],
      [3, 3],
      [5, 6],
      [7, 9],
    ],
    'Üst üste küçük üçlüler. Gerilim filmi.',
    'dim7',
  ],
};
const sc = (s) =>
  s.split(' ').map((x) => {
    const n = +x.replace(/\D/g, ''),
      a = (x.match(/♭/g) || []).length,
      b = (x.match(/♯/g) || []).length;
    return [n, [0, 2, 4, 5, 7, 9, 11, 12][n - 1] - a + b];
  });
const SC = {
  maj: ['Majör', sc('1 2 3 4 5 6 7 8'), 'Do-re-mi. Parlak, evde.'],
  min: ['Doğal minör', sc('1 2 ♭3 4 5 ♭6 ♭7 8'), 'Koyu ve düz. 3, 6 ve 7 düşük.'],
  pmaj: ['Majör pentatonik', sc('1 2 3 5 6 8'), 'Yarım ses yok; country, açık hava.'],
  pmin: ['Minör pentatonik', sc('1 ♭3 4 5 ♭7 8'), 'Rock solosunun ana dizisi. Beş ses, geniş adımlar.'],
  blu: ['Blues', sc('1 ♭3 4 ♭5 5 ♭7 8'), 'Minör pentatonik + ♭5. Ortadaki yapışık üç sesi yakala.'],
  hmin: [
    'Armonik minör',
    sc('1 2 ♭3 4 5 ♭6 7 8'),
    'Sona doğru büyük bir boşluk (♭6–7), sonra yarım sesle çözülüş.',
  ],
  dor: ['Doryen', sc('1 2 ♭3 4 5 6 ♭7 8'), 'Minör ama 6’sı parlak. So What, Oye Como Va.'],
  mix: ['Miksolidyen', sc('1 2 3 4 5 6 ♭7 8'), 'Majör ama 7’si düşük. Norwegian Wood.'],
  lyd: ['Lidyen', sc('1 2 3 ♯4 5 6 7 8'), 'Majör ama 4’ü yüksek; yüzen, sinematik.'],
  phr: ['Frigyen', sc('1 ♭2 ♭3 4 5 ♭6 ♭7 8'), 'Minör ama 2’si düşük. Daha ilk adımda karanlık.'],
  hic: [
    'Hicaz (Frigyen dominant)',
    sc('1 ♭2 3 4 5 ♭6 ♭7 8'),
    '♭2 ile 3 arasındaki büyük boşluk. Perdeli çalgıdaki karşılığıdır; makamın koma farkları burada yoktur.',
  ],
};
const DEG = {
  1: ['1', 0, 'Ev. Her şey burada dinlenir.'],
  2: ['2', 2, '1’e inmek ya da 3’e çıkmak ister.'],
  3: ['3', 4, 'Majörün rengi; sakin.'],
  4: ['4', 5, '3’e doğru aşağı çeker.'],
  5: ['5', 7, 'Sağlam, açık; evin karşı kıyısı.'],
  6: ['6', 9, 'Yumuşak, 5’e iner.'],
  7: ['7', 11, 'Çok gergin; yukarıdaki 1’e yapışmak ister.'],
};
const PR = {
  I: [1, 0, 'maj', 'Ev akoru.'],
  ii: [2, 2, 'min', 'Yumuşak hazırlık; çoğu zaman V’e gider.'],
  iii: [3, 4, 'min', 'I’e benzer ama koyu ve kırılgan.'],
  IV: [4, 5, 'maj', 'Evden uzaklaşma, genişleme.'],
  V: [5, 7, 'maj', 'Gerilim; I’e dönmek ister.'],
  vi: [6, 9, 'min', 'I’in hüzünlü akrabası.'],
  i: [1, 0, 'min', 'Minör ev akoru.'],
  iv: [5 - 1, 5, 'min', 'Minörün dördüncüsü; ağır, içe dönük.'],
  v: [5, 7, 'min', 'Minörde yumuşak beşinci.'],
  VI: [6, 8, 'maj', 'Minörde genişleme, epik.'],
  VII: [7, 10, 'maj', 'Minörde i’ye tam sesle döner; rock klasiği.'],
  III: [3, 3, 'maj', 'Minörün içindeki majör ışığı.'],
};
const LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
  SOL = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'],
  NAT = [0, 2, 4, 5, 7, 9, 11];
const nm = (l) => (S.set.names === 'sol' ? SOL : LET)[l];
const spell = (root, [n, s]) => {
  const l0 = NAT.indexOf(root % 12),
    l = (l0 + n - 1) % 7,
    a = (((((root % 12) + s - NAT[l]) % 12) + 18) % 12) - 6;
  return nm(l) + (a > 0 ? '♯'.repeat(a) : '♭'.repeat(-a));
};
const plain = (m, fl) => {
  const p = m % 12,
    i = NAT.indexOf(p);
  return i >= 0 ? nm(i) : fl ? nm(NAT.indexOf(p + 1)) + '♭' : nm(NAT.indexOf(p - 1)) + '♯';
};
const formula = (d) =>
  d
    .map(([n, s]) => {
      const b = NAT[(n - 1) % 7] + (n > 7 ? 12 : 0),
        a = s - b;
      return (a < 0 ? '♭'.repeat(-a) : '♯'.repeat(a)) + n;
    })
    .join(' ');
const R = (a) => a[Math.floor(Math.random() * a.length)],
  shuf = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
const natBetween = (a, b) => {
  const o = [];
  for (let m = a; m <= b; m++) if (NAT.includes(m % 12)) o.push(m);
  return R(o);
};
const SK = {
  dir: 'Yön',
  int: 'Aralık',
  deg: 'Derece',
  chord: 'Akor',
  scale: 'Dizi',
  prog: 'Yürüyüş',
  mel: 'Melodi',
};
const DIR = {
  up: ['Tizleşti', 0, 'İkinci ses daha yüksek.'],
  down: ['Pesleşti', 0, 'İkinci ses daha alçak.'],
  same: ['Aynı', 0, 'İki ses aynı.'],
  step: ['Adım', 0, 'Komşu nota: yarım ya da tam ses.'],
  leap: ['Atlama', 0, 'Arada nota bırakan geçiş.'],
};
const MEL = {
  2: ['Tek nota bul', 0, 'İlk notayı biliyorsun, ikinciyi bul.'],
  3: ['3 notalık melodi', 0, ''],
  4: ['4 notalık melodi', 0, ''],
  5: ['5 notalık melodi', 0, ''],
  6: ['6 notalık melodi', 0, ''],
};
const T = { dir: DIR, int: INT, deg: DEG, chord: CH, scale: SC, prog: PR, mel: MEL };
const name = (k, i) => (k === 'prog' ? i : k === 'deg' ? i + '. derece' : T[k][i][0]);
const desc = (k, i) =>
  k === 'prog'
    ? PR[i][3]
    : k === 'chord' || k === 'scale'
      ? formula(T[k][i][1]) + '. ' + T[k][i][2]
      : k === 'int'
        ? INT[i][2] + ' perde. ' + INT[i][3]
        : T[k][i][2];
