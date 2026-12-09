// İlerleme kaydı, seri, tekrar zamanlaması ve ağırlıklar
'use strict';
const KEY = 'kulak-teli', // eski ad; değişirse kayıtlı ilerleme kaybolur
  blank = () => ({
    v: 1,
    epoch: 0,
    days: {},
    les: {},
    it: {},
    cf: {},
    best: {},
    seen: {},
    set: { snd: 'gtr', names: 'abc', goal: 40, inp: 'fb', t: 0 },
  });
const merge = (a, b) => {
  if (!b || !b.v) return a;
  b = { ...blank(), ...b };
  if (a.epoch !== b.epoch) return a.epoch > b.epoch ? a : b;
  const mx = (x, y) => {
    const o = { ...x };
    for (const k in y) o[k] = Math.max(o[k] || 0, +y[k] || 0);
    return o;
  };
  const it = { ...a.it };
  for (const k in b.it) if (!it[k] || b.it[k].n > it[k].n) it[k] = b.it[k];
  return {
    v: 1,
    epoch: a.epoch,
    days: mx(a.days, b.days),
    les: mx(a.les, b.les),
    cf: mx(a.cf, b.cf),
    best: mx(a.best || {}, b.best),
    seen: { ...a.seen, ...b.seen },
    it,
    set: (b.set.t || 0) > (a.set.t || 0) ? { ...a.set, ...b.set } : a.set,
  };
};
let S = blank();
try {
  S = merge(S, JSON.parse(localStorage.getItem(KEY)));
} catch (e) {}
try {
  const r = JSON.parse(localStorage.getItem(KEY));
  if (r && r.epoch === S.epoch && r.set) S.set = { ...S.set, ...r.set };
} catch (e) {}
let ref = null,
  busy = false,
  dirty = false,
  sync = 'Bu cihazda saklanıyor';
async function push() {
  if (!ref) return;
  if (busy) {
    dirty = true;
    return;
  }
  busy = true;
  do {
    dirty = false;
    try {
      await ref.set(JSON.parse(JSON.stringify(S)));
      sync = 'Hesabına kaydedildi, diğer cihazlarında da açılır';
    } catch (e) {
      sync = 'Hesaba kaydedilemedi, bu cihazda saklanıyor';
      break;
    }
  } while (dirty);
  busy = false;
}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
  push();
};
const dk = (o = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + o);
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  );
};
const streak = () => {
  let n = 0,
    o = S.days[dk()] ? 0 : -1;
  while (S.days[dk(o)]) {
    n++;
    o--;
  }
  return n;
};
const xp = () => Object.values(S.days).reduce((a, b) => a + b, 0);
const DAY = 864e5,
  GAP = [0, 1, 2, 4, 8, 16];
function note(k, i, ok, pick) {
  const id = k + ':' + i,
    o = S.it[id] || { n: 0, c: 0, b: 0, r: [], d: 0 };
  const r = [...(o.r || []), ok ? 1 : 0].slice(-12);
  const b = ok ? Math.min(5, o.b + 1) : Math.max(0, o.b - 2);
  S.it[id] = { n: o.n + 1, c: o.c + (ok ? 1 : 0), b, r, d: Date.now() + GAP[b] * DAY - DAY / 4 };
  if (!ok && pick && pick !== i) {
    const c = k + ':' + i + '>' + pick;
    S.cf[c] = (S.cf[c] || 0) + 1;
  }
}
const acc = (o) => (o && o.r.length ? o.r.reduce((a, b) => a + b, 0) / o.r.length : null);
const weight = (k, i) => {
  const a = acc(S.it[k + ':' + i]);
  return a === null ? 1.3 : 1 + 2.2 * (1 - a);
};
// every draw is independent of the previous answer, so order never gives the answer away
const wpick = (k, p) => {
  const w = p.map((i) => (p.length < 4 ? Math.sqrt(weight(k, i)) : weight(k, i)));
  let r = Math.random() * w.reduce((a, b) => a + b, 0),
    j = 0;
  while ((r -= w[j]) > 0 && j < p.length - 1) j++;
  return p[j];
};
const pool = (x) =>
  x.k === 'prog' ? x.items.filter((y) => x.p.some((p) => p.split(' ').slice(1).includes(y))) : x.items;
