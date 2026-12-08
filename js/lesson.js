// Ders akışı: kısa ders, sonsuz mod, test, tekrar
'use strict';
let L = null,
  q = null,
  vw = 'path',
  tst = null;
function build(sp, n, forms = true) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const x = sp[i % sp.length],
      key = wpick(x.k, pool(x));
    let form = '';
    if (forms && ['int', 'chord', 'scale'].includes(x.k) && x.items.length > 1) {
      if (i === Math.floor(n / 2) && x.items.length > 3) form = 'pairs';
      else if (i % 4 === 2) form = 'ab';
    }
    out.push({ sp: x, key, form, tries: 0 });
  }
  if (
    sp.length === 1 &&
    pool(sp[0]).length < 4 &&
    n >= 6 &&
    pool(sp[0]).some((i) => !out.some((d) => d.key === i))
  )
    return build(sp, n, forms);
  return out;
}
function start(o) {
  boot();
  L = { ...o, i: 0, okN: 0, n: o.queue.length, done: 0, t0: Date.now(), miss: {} };
  q = null;
  L.intro = o.mode === 'lesson' && !S.seen['L' + o.l.id];
  $('#lesson').hidden = false;
  $('#app').inert = true;
  L.intro ? intro() : next();
}
const go = {
  lesson(n) {
    const l = LS[n],
      slow = l.sp.some((x) => x.k === 'mel' || x.k === 'prog');
    start({ mode: 'lesson', l, title: l.t, queue: build(l.sp, l.sp.length > 1 ? 10 : slow ? 4 : 6) });
  },
  endless(n) {
    const l = LS[n];
    start({ mode: 'endless', l, title: l.t, run: 0, top: 0, had: S.days[dk()] || 0, queue: build(l.sp, 8) });
  },
  test(u) {
    const pool = LS.filter((l) => l.u < u && !S.les[l.id]);
    const sp = shuf(pool)
      .slice(0, 12)
      .flatMap((l) => l.sp);
    start({ mode: 'test', u, title: 'Atlama testi', queue: shuf(build(sp, 12, false)) });
  },
  review() {
    const q = reviewQ();
    if (q.length) start({ mode: 'review', title: 'Günlük tekrar', queue: q });
  },
  free() {
    const f = F,
      items = [...f.on[f.k]];
    if (items.length < (f.k === 'mel' ? 1 : 2)) return;
    const o =
      f.k === 'int'
        ? { m: [...f.m] }
        : f.k === 'mel'
          ? { leap: 4 }
          : f.k === 'prog'
            ? { p: progPool(items) }
            : {};
    start({ mode: 'free', title: 'Serbest çalışma', queue: build([s(f.k, items.join(' '), o)], f.n) });
  },
};
const ALLP = [...MAJP, ...POP, ...II, ...MINP, ...III3],
  progPool = (it) => ALLP.filter((p) => p.split(' ').every((c) => it.includes(c)));
function reviewQ() {
  const now = Date.now();
  let ks = Object.keys(S.it)
    .filter((x) => !x.startsWith('dir'))
    .map((x) => ({ x, k: x.split(':')[0], i: x.split(':')[1], o: S.it[x] }));
  if (ks.length < 2) return [];
  ks.sort((a, b) => (b.o.d < now) - (a.o.d < now) || (acc(a.o) ?? 0) - (acc(b.o) ?? 0) || a.o.d - b.o.d);
  ks = ks.slice(0, 12);
  const out = [];
  for (let j = 0; out.length < 12; j++) {
    const { k, i } = j < ks.length ? ks[j] : R(ks);
    let items = Object.keys(S.it)
      .filter((x) => x.startsWith(k + ':'))
      .map((x) => x.split(':')[1]);
    const order = Object.keys(T[k]);
    items.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    if (k !== 'mel' && k !== 'prog' && items.length < 2)
      items = order
        .slice(0, 2)
        .concat(i)
        .filter((x, n, a) => a.indexOf(x) === n);
    const o = {};
    if (k === 'int') {
      o.m = ['asc'];
      if (S.les['6-3']) o.m.push('desc');
      if (S.les['6-4']) o.m.push('harm');
    }
    if (k === 'mel') o.leap = S.les['3-1'] ? 4 : 2;
    if (k === 'prog') {
      o.p = ALLP.filter(
        (p) => p.split(' ').slice(1).includes(i) && p.split(' ').every((c) => items.includes(c)),
      );
      if (!o.p.length) o.p = /^(iv|v|VI|VII|III|i)$/.test(i) ? MINP : MAJP;
      items = [
        ...new Set([
          ...items.filter((c) => o.p.some((p) => p.split(' ').includes(c))),
          ...o.p.flatMap((p) => p.split(' ')),
        ]),
      ];
    }
    out.push({
      sp: s(k, items.join(' '), o),
      key: i,
      form: j % 4 === 2 && ['int', 'chord', 'scale'].includes(k) && items.length > 1 ? 'ab' : '',
      tries: 0,
    });
  }
  return shuf(out);
}
const due = () => Object.entries(S.it).filter(([k, o]) => !k.startsWith('dir') && o.d < Date.now()).length;
function next() {
  if (L.mode === 'endless' && L.i >= L.queue.length - 1) L.queue.push(...build(L.l.sp, 8));
  if (L.i >= L.queue.length) return finish();
  q = make(L.queue[L.i]);
  q.t = Date.now();
  draw();
  const me = q;
  if (me.ev)
    setTimeout(() => {
      if (q === me && !me.done && L) play(me.ev());
    }, 260);
}
function answer(ok, pick) {
  q.done = true;
  q.good = ok;
  const D = q.D,
    first = !D.tries;
  if (first && q.form !== 'pairs') {
    if (q.form === 'seq') {
      q.seq.forEach((c, i) => {
        if (i) note('prog', c, q.ans[i] === c, q.ans[i]);
      });
    } else note(q.k, q.key, ok, q.form === 'ab' ? q.other : pick);
  }
  if (first && ok) L.okN++;
  if (first) L.seenN = (L.seenN || 0) + 1;
  if (L.mode === 'endless') {
    if (first && ok) S.days[dk()] = (S.days[dk()] || 0) + 1;
    L.run = ok ? L.run + 1 : 0;
    L.top = Math.max(L.top, L.run);
    if (L.top > (S.best[L.l.id] || 0)) S.best[L.l.id] = L.top;
  }
  if (!ok && L.mode !== 'test' && D.tries < 2) {
    const again = {
      ...D,
      key: pool(D.sp).length < 4 ? wpick(D.sp.k, pool(D.sp)) : D.key,
      form: D.form === 'pairs' ? '' : D.form,
      tries: D.tries + 1,
    };
    L.mode === 'endless'
      ? L.queue.splice(L.i + 2 + Math.floor(Math.random() * 4), 0, again)
      : L.queue.push(again);
  } else L.done++;
  if (!ok) {
    try {
      navigator.vibrate && navigator.vibrate(60);
    } catch (e) {}
  }
  save();
  draw();
  if (q.k === 'deg') play(resolve(q.r, +q.key, q.oct));
  else if (!ok && q.form === 'ab') play(q.cmp(q.right));
  else if (!ok && q.ev) play(q.ev());
}
function endE() {
  hush();
  const a = L.okN / L.seenN,
    now = S.days[dk()] || 0;
  q = null;
  $('#lesson').innerHTML =
    `<div class="les"><div></div><div class="lb"><div class="end"><div><h1>${L.seenN} soru çözdün</h1><p style="margin-top:8px">${L.had < S.set.goal && now >= S.set.goal ? 'Günlük hedefini tamamladın.' : 'Bugün ' + now + ' / ' + S.set.goal + ' XP'}</p></div><div class="card figs"><div><b>%${Math.round(a * 100)}</b>doğru</div><div><b>+${L.okN}</b>XP</div><div><b>${L.top}</b>üst üste</div></div><p>Bu derste rekorun: üst üste ${S.best[L.l.id] || 0} doğru</p></div></div><div class="ft"><button class="btn" data-a="endless" data-n="${L.l.n}">Yeniden başla</button><button class="btn alt" data-a="quit">Yola dön</button></div></div>`;
}
function finish() {
  hush();
  const a = L.okN / L.n,
    m = L.mode;
  let g = m === 'free' ? L.okN : L.okN + 10 + (a === 1 ? 5 : 0);
  const had = S.days[dk()] || 0;
  L.star = a >= 0.95 ? 3 : a >= 0.8 ? 2 : a >= 0.6 ? 1 : 0;
  L.gain = g;
  L.acc = a;
  if (m === 'lesson' && L.star) S.les[L.l.id] = Math.max(S.les[L.l.id] || 0, L.star);
  if (m === 'test') {
    L.pass = a >= 0.8;
    if (L.pass)
      LS.forEach((l) => {
        if (l.u < L.u && !S.les[l.id]) S.les[l.id] = 1;
      });
  }
  if (g) S.days[dk()] = had + g;
  L.hit = had < S.set.goal && had + g >= S.set.goal;
  save();
  q = null;
  const t =
    m === 'test'
      ? L.pass
        ? 'Ünite ' + (L.u + 1) + ' açıldı'
        : 'Bu sefer olmadı'
      : m === 'lesson' && !L.star
        ? 'Biraz daha dinlemek gerek'
        : a === 1
          ? 'Hatasız'
          : a >= 0.8
            ? 'Kulağın açılıyor'
            : 'Tamamlandı';
  const sub =
    m === 'test'
      ? L.pass
        ? 'Önceki dersler tamamlandı sayıldı; istediğin zaman dönebilirsin.'
        : 'Geçmek için %80 gerekiyor. Yoldaki derslerle hazırlanıp yeniden dene.'
      : m === 'lesson' && !L.star
        ? 'Sonraki ders %60 doğrulukla açılıyor. Yanlışların tekrar listesine eklendi.'
        : L.hit
          ? 'Günlük hedefini tamamladın.'
          : 'Bugün ' + (had + g) + ' / ' + S.set.goal + ' XP';
  $('#lesson').innerHTML =
    `<div class="les"><div></div><div class="lb"><div class="end">${m === 'lesson' ? `<div class="stars" role="img" aria-label="${L.star} yıldız">${[1, 2, 3].map((i) => `<span class="${i <= L.star ? 'on' : ''}">${I.star(i === 2 ? 76 : 60)}</span>`).join('')}</div>` : ''}<div><h1>${t}</h1><p style="margin-top:8px">${sub}</p></div><div class="card figs"><div><b>%${Math.round(a * 100)}</b>ilk denemede</div><div><b>+${g}</b>XP</div><div><b>${streak()}</b>gün seri</div></div></div></div><div class="ft">${m === 'lesson' && L.star && LS[L.l.n + 1] ? `<button class="btn" data-a="nextl">Sonraki ders: ${LS[L.l.n + 1].t}</button><button class="btn alt" data-a="endless" data-n="${L.l.n}">Sonsuz modda devam et</button><button class="btn alt" data-a="quit">Yola dön</button>` : m === 'lesson' ? `<button class="btn" data-a="again">Dersi tekrarla</button><button class="btn alt" data-a="endless" data-n="${L.l.n}">Sonsuz modda çalış</button><button class="btn alt" data-a="quit">Yola dön</button>` : `<button class="btn" data-a="quit">Bitir</button>`}</div></div>`;
}
function quit() {
  hush();
  L = q = null;
  $('#lesson').hidden = true;
  $('#lesson').innerHTML = '';
  $('#app').inert = false;
  render();
}
