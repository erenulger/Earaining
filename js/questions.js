// Soru üretimi
'use strict';
const rootFor = (k) =>
  k === 'int' ? natBetween(48, 62) : k === 'chord' ? natBetween(48, 60) : natBetween(48, 57);
function make(D) {
  const { k, items } = D.sp,
    o = D.sp,
    key = D.key;
  const q = { D, k, key, o, done: false };
  if (k === 'dir') {
    const a = natBetween(52, 67);
    let d;
    if (key === 'same') d = 0;
    else if (key === 'step') d = R([1, 2, -1, -2]);
    else if (key === 'leap') d = R([4, 5, 7, 9, -4, -5, -7]);
    else {
      d = o.g[0] + Math.floor(Math.random() * (o.g[1] - o.g[0] + 1));
      if (key === 'down') d = -d;
    }
    q.p = key === 'step' || key === 'leap' ? 'Adım mı, atlama mı?' : 'İkinci ses ne yaptı?';
    q.opts = items.map((i) => [i, DIR[i][0]]);
    q.ev = (z) => seq([a, a + d], z === 'slow' ? 1.1 : 0.65);
    q.exp = () => plain(a) + ' – ' + plain(a + d) + '. ' + DIR[key][2];
    q.aux = [['slow', 'Yavaş']];
    return q;
  }
  if (k === 'prog') {
    const pl = o.p.filter((p) => p.split(' ').includes(key)),
      pr = R(pl.length ? pl : o.p).split(' ');
    const minor = (/^i/.test(pr[0]) && pr[0] !== 'ii' && pr[0] !== 'iii') || pr.includes('i');
    const r = R(minor ? [45, 40, 50, 47] : [48, 43, 45, 50, 52, 41]);
    q.seq = pr;
    q.ans = [pr[0]];
    q.form = 'seq';
    q.tiles = items;
    q.p = 'Akorları sırayla diz';
    const cs = chordsOf(pr, r);
    q.ev = (z) =>
      cs.flatMap((c, i) =>
        z === 'bass'
          ? [ev(c[0], i * 0.9, 0.88, 0.9)]
          : strum(c, i * (z === 'slow' ? 1.7 : 1), z === 'slow' ? 1.65 : 0.97),
      );
    q.one = (n) => strum(chordsOf([n], r)[0]);
    const keyS = pr.map((n) => {
      const [num, st, qq] = PR[n];
      return spell(r, [num, st]) + CH[qq][3];
    });
    q.exp = () =>
      nm(NAT.indexOf(r % 12)) + (minor ? ' minör' : ' majör') + ' tonunda: ' + keyS.join(', ') + '.';
    q.aux = [
      ['slow', 'Yavaş'],
      ['bass', 'Sadece bas'],
    ];
    return q;
  }
  if (k === 'mel') {
    const n = +key,
      r = natBetween(48, 55),
      sc = [0, 2, 4, 5, 7, 9, 11, 12];
    let i = R([0, 0, 2, 4]),
      ms = [r + sc[i]];
    while (ms.length < n) {
      let j;
      do {
        const st = 1 + Math.floor(Math.random() * o.leap);
        j = i + (Math.random() < 0.5 ? -st : st);
      } while (j < 0 || j > 7);
      i = j;
      ms.push(r + sc[i]);
    }
    q.seq = ms;
    q.ans = [ms[0]];
    q.form = 'mel';
    q.fl = r % 12 === 5;
    q.p = n === 2 ? 'İkinci notayı bul' : 'Melodiyi bul';
    q.ev = (z) => seq(ms, z === 'slow' ? 1 : 0.55);
    q.exp = () =>
      nm(NAT.indexOf(r % 12)) +
      ' majör: ' +
      ms
        .map((m) => {
          const x = sc.indexOf(m - r);
          return spell(r, [x + 1, sc[x]]);
        })
        .join(' ') +
      '. Dereceler: ' +
      ms
        .map((m) => {
          const x = sc.indexOf(m - r);
          return x === 7 ? 1 : x + 1;
        })
        .join(' ') +
      '.';
    q.lo = Math.min(...ms);
    q.hi = Math.max(...ms);
    q.aux = [['slow', 'Yavaş']];
    return q;
  }
  const m = o.m ? R(o.m) : 'asc';
  const r = k === 'deg' ? tonic() : rootFor(k);
  q.r = r;
  q.m = m;
  if (D.form === 'pairs') {
    q.form = 'pairs';
    q.items = shuf(
      shuf(items.filter((i) => i !== key))
        .slice(0, 3)
        .concat(key),
    );
    q.names = shuf(q.items);
    q.ok = {};
    q.err = 0;
    q.p = 'Sesleri adlarıyla eşleştir';
    q.pe = (i) => sound(k, i, r, { m });
    return q;
  }
  let ch = items;
  const cap = k === 'deg' ? 7 : 6;
  if (items.length > cap) {
    const oth = shuf(items.filter((i) => i !== key))
      .sort((a, b) => (S.cf[k + ':' + key + '>' + b] || 0) - (S.cf[k + ':' + key + '>' + a] || 0))
      .slice(0, cap - 1);
    ch = items.filter((i) => i === key || oth.includes(i));
  }
  if (D.form === 'ab') {
    const w = wrongFor(k, key, items),
      ord = Math.random() < 0.5 ? [key, w] : [w, key];
    q.form = 'ab';
    q.p = 'Hangisi: ' + name(k, key) + '?';
    q.opts = [
      ['0', 'Birinci'],
      ['1', 'İkinci'],
    ];
    q.right = String(ord.indexOf(key));
    q.other = w;
    const A = sound(k, ord[0], r, { m }),
      gap = k === 'scale' ? 3.4 : k === 'chord' ? 2.2 : 2.1;
    q.ev = () => [
      ...A.map((e) => ({ ...e, d: Math.min(e.d, gap - e.t - 0.1) })).filter((e) => e.d > 0),
      ...sound(k, ord[1], r, { m }).map((e) => ({ ...e, t: e.t + gap })),
    ];
    q.cmp = (x) => sound(k, ord[+x], r, { m });
    q.exp = () => 'Diğeri ' + name(k, w).toLocaleLowerCase('tr') + ' idi.';
    q.aux = [
      ['a', 'Birinci'],
      ['b', 'İkinci'],
    ];
    q.evx = { a: () => q.cmp(0), b: () => q.cmp(1) };
    return q;
  }
  q.p =
    k === 'int'
      ? m === 'harm'
        ? 'İki ses arasındaki aralık?'
        : m === 'desc'
          ? 'İnen aralık hangisi?'
          : 'Çıkan aralık hangisi?'
      : k === 'chord'
        ? 'Bu akor hangisi?'
        : k === 'scale'
          ? 'Bu dizi hangisi?'
          : 'Son nota kaçıncı derece?';
  q.opts = ch.map((i) => [i, k === 'deg' ? i : name(k, i)]);
  q.oct = k === 'deg' && key === '1' && Math.random() < 0.4 ? 12 : 0;
  q.ev = (z) => sound(k, key, r, { m, slow: z === 'slow', bare: z === 'bare', oct: q.oct });
  q.cmp = (x) => sound(k, x, r, { m, bare: k === 'deg' });
  q.aux =
    k === 'chord'
      ? [['slow', 'Tek tek']]
      : k === 'deg'
        ? [
            ['bare', 'Sadece nota'],
            ['slow', 'Yavaş'],
          ]
        : [['slow', m === 'harm' ? 'Tek tek' : 'Yavaş']];
  q.exp = () =>
    k === 'int'
      ? (m === 'desc'
          ? [INT[key], [0, 1, 0]].map((x, j) => spell(r, [x[1], x[2]]))
          : [[0, 1, 0], INT[key]].map((x) => spell(r, [x[1], x[2]]))
        ).join(' – ') +
        '. ' +
        INT[key][3].split('. ')[0] +
        '.'
      : k === 'deg'
        ? nm(NAT.indexOf(r % 12)) + ' majörde ' + spell(r, [+key, DEG[key][1]]) + '. ' + DEG[key][2]
        : T[k][key][1].map((x) => spell(r, x)).join(' ') + '. ' + T[k][key][2];
  return q;
}
const wrongFor = (k, key, items) =>
  shuf(items.filter((i) => i !== key)).sort(
    (a, b) => (S.cf[k + ':' + key + '>' + b] || 0) - (S.cf[k + ':' + key + '>' + a] || 0),
  )[0];
const tonic = () => {
  if (!L.ton || L.tn++ >= 4) {
    L.ton = R([60, 62, 55, 57, 59 - 2, 65 - 12].filter((x) => x !== L.ton));
    L.tn = 1;
  }
  return L.ton;
};
// resolve a scale degree to its nearest tonic: the pull you are meant to hear
const resolve = (r, key, oct) => {
  const a = [[0], [2, 0], [4, 2, 0], [5, 4, 2, 0], [7, 9, 11, 12], [9, 11, 12], [11, 12]][key - 1];
  return seq(
    a.map((x) => r + x + (oct || 0)),
    0.38,
  );
};
