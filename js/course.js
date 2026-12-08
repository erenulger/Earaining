// Üniteler ve dersler
'use strict';
const s = (k, items, o = {}) => ({ k, items: String(items).split(' '), ...o });
const ALLI = 'm2 M2 m3 M3 P4 TT P5 m6 M6 m7 M7 P8',
  MAJP = ['I IV V I', 'I V IV I', 'I IV I V', 'I V I IV'],
  POP = ['I V vi IV', 'I vi IV V', 'vi IV I V', 'I IV vi V'],
  II = ['I ii V I', 'I vi ii V', 'I IV ii V'],
  MINP = ['i VI VII i', 'i VII VI VII', 'i iv VII i', 'i iv v i', 'i VI III VII'],
  III3 = ['I iii IV V', 'I iii vi IV', 'I V vi iii'];
const U = [
  [
    'Isınma',
    'Yön ve mesafe duy',
    [
      ['Tiz mi, pes mi?', s('dir', 'up down', { g: [4, 12] })],
      ['Yakın sesler', s('dir', 'up down same', { g: [1, 2] })],
      ['Adım mı, atlama mı?', s('dir', 'step leap')],
      ['İlk renkler: majör, minör', s('chord', 'maj min')],
    ],
  ],
  [
    'İlk aralıklar',
    'İki nota arasını adlandır',
    [
      ['Beşli ve oktav', s('int', 'P5 P8')],
      ['Üçlüler', s('int', 'm3 M3')],
      ['Dörtlü mü, beşli mi?', s('int', 'P4 P5')],
      ['Beş aralık bir arada', s('int', 'm3 M3 P4 P5 P8')],
    ],
  ],
  [
    'Tonun içinde',
    'Notanın eve uzaklığını duy',
    [
      ['1, 3 ve 5', s('deg', '1 3 5')],
      ['1’den 3’e', s('deg', '1 2 3')],
      ['İlk beş derece', s('deg', '1 2 3 4 5')],
      ['6 ve 7', s('deg', '1 5 6 7')],
      ['Yedi derece', s('deg', '1 2 3 4 5 6 7')],
    ],
  ],
  [
    'Kulaktan melodi',
    'Duyduğunu sapta bul',
    [
      ['Tek nota bul', s('mel', '2', { leap: 2 })],
      ['Daha uzağa', s('mel', '2', { leap: 5 })],
      ['Üç nota', s('mel', '3', { leap: 2 })],
      ['Dört nota', s('mel', '4', { leap: 2 })],
    ],
  ],
  [
    'Akor renkleri',
    'Üç sesli akorları ayır',
    [
      ['Eksilmiş ve artık', s('chord', 'dim aug')],
      ['Dört temel akor', s('chord', 'maj min dim aug')],
      ['Sus2 ve sus4', s('chord', 'maj sus2 sus4')],
      ['Hepsi bir arada', s('chord', 'maj min dim aug sus2 sus4')],
    ],
  ],
  [
    'Akor yürüyüşleri',
    'Şarkıların iskeletini duy',
    [
      ['I, IV, V', s('prog', 'I IV V', { p: MAJP })],
      ['Dört akorlu pop', s('prog', 'I IV V vi', { p: POP })],
      ['ii geliyor', s('prog', 'I ii IV V vi', { p: [...II, ...POP] })],
      ['Minör yürüyüşler', s('prog', 'i iv v VI VII III', { p: MINP })],
    ],
  ],
  [
    'Tüm aralıklar',
    'Her yönde, her mesafede',
    [
      ['İkililer', s('int', 'm2 M2')],
      ['Altılılar', s('int', 'm6 M6 P5')],
      ['Triton ve yediler', s('int', 'TT m7 M7')],
      ['İnen aralıklar', s('int', 'M2 m3 M3 P4 P5 P8', { m: ['desc'] })],
      ['Aynı anda', s('int', 'm3 M3 P4 P5 P8', { m: ['harm'] })],
      ['On iki aralık', s('int', ALLI, { m: ['asc', 'desc'] })],
    ],
  ],
  [
    'Diziler',
    'Scale’in karakterini tanı',
    [
      ['Majör mü, minör mü?', s('scale', 'maj min')],
      ['Pentatonikler', s('scale', 'pmaj pmin')],
      ['Blues notası', s('scale', 'pmin blu')],
      ['Armonik minör', s('scale', 'min hmin')],
      ['Altı dizi', s('scale', 'maj min pmaj pmin blu hmin')],
    ],
  ],
  [
    'Yedili akorlar',
    'Dördüncü sesi duy',
    [
      ['7 mi, maj7 mi?', s('chord', 'd7 maj7')],
      ['Minör 7', s('chord', 'm7 d7 maj7')],
      ['Eksilmiş aile', s('chord', 'hd d0')],
      ['Beş yedili', s('chord', 'd7 maj7 m7 hd d0')],
    ],
  ],
  [
    'Modlar ve Hicaz',
    'Tek nota farkını yakala',
    [
      ['Doryen', s('scale', 'min dor')],
      ['Miksolidyen', s('scale', 'maj mix')],
      ['Lidyen', s('scale', 'maj lyd')],
      ['Frigyen ve Hicaz', s('scale', 'phr hic')],
      ['Bütün modlar', s('scale', 'maj dor phr lyd mix min hic')],
    ],
  ],
  [
    'Usta kulak',
    'Her şeyi birleştir',
    [
      ['iii geliyor', s('prog', 'I ii iii IV V vi', { p: [...III3, ...POP, ...II] })],
      ['Beş nota, atlamalı', s('mel', '5', { leap: 4 })],
      ['Altı nota', s('mel', '6', { leap: 4 })],
      ['On iki aralık, her biçimde', s('int', ALLI, { m: ['asc', 'desc', 'harm'] })],
      [
        'Final',
        s('int', ALLI, { m: ['asc', 'desc', 'harm'] }),
        s('chord', 'maj min dim aug sus2 sus4 d7 maj7 m7 hd'),
        s('scale', 'maj dor phr lyd mix min hic blu hmin'),
        s('deg', '1 2 3 4 5 6 7'),
        s('prog', 'I ii IV V vi', { p: [...POP, ...II] }),
        s('mel', '4', { leap: 4 }),
      ],
    ],
  ],
];
const LS = [];
U.forEach(([, , ls], u) =>
  ls.forEach(([t, ...sp], i) => LS.push({ id: u + '-' + i, u, t, sp, n: LS.length })),
);
