// Olaylar ve başlangıç
'use strict';
const A = {
  tab(d) {
    vw = d.v;
    hush2();
    render();
    $('#main').scrollTop = 0;
    if (vw === 'path') toCur();
  },
  lesson(d) {
    const l = LS[+d.n],
      st = S.les[l.id],
      b = S.best[l.id];
    if (!st) return go.lesson(l.n);
    sheet(
      `<h2>${l.t}</h2><p>${st} / 3 yıldız${b ? ', sonsuz modda rekorun üst üste ' + b + ' doğru' : ''}</p><button class="btn" data-a="endless" data-n="${l.n}">Sonsuz mod</button><p class="small">Sen bitirene kadar soru gelir. Her ilk denemede doğru 1 XP.</p><button class="btn alt" data-a="redo" data-n="${l.n}">Kısa dersi tekrarla</button><button class="btn alt" data-a="read" data-n="${l.n}">Anlatımı oku</button>`,
    );
  },
  endless(d) {
    const n = +d.n;
    shut();
    hush2();
    go.endless(n);
  },
  redo(d) {
    const n = +d.n;
    shut();
    go.lesson(n);
  },
  test(d) {
    const u = +d.u;
    tst = u;
    sheet(
      `<h2>${u + 1}. üniteye atla</h2><p>Aradaki ünitelerden 12 soru gelir. %80 doğru yaparsan önceki dersler tamamlanmış sayılır.</p><button class="btn" data-a="dotest">Teste başla</button><button class="btn alt" data-a="shut">Vazgeç</button>`,
    );
  },
  dotest() {
    shut();
    go.test(tst);
  },
  review: () => go.review(),
  free: () => go.free(),
  fk(d) {
    F.k = d.v;
    keepS();
  },
  fi(d) {
    const o = F.on[F.k];
    o.has(d.v) ? o.delete(d.v) : o.add(d.v);
    F.on[F.k] = new Set(Object.keys(T[F.k]).filter((x) => o.has(x)));
    keepS();
  },
  fm(d) {
    F.m.has(d.v) ? F.m.size > 1 && F.m.delete(d.v) : F.m.add(d.v);
    keepS();
  },
  fn(d) {
    F.n = +d.v;
    keepS();
  },
  demo(d) {
    play(sound(d.k, d.i, demoRoot(d.k), { m: 'asc' }));
  },
  cmp2(d) {
    const g = { scale: 3.4, deg: 4.2, chord: 2.2, prog: 2.8 }[d.k] || 2.2,
      a = sound(d.k, d.i, demoRoot(d.k)),
      b = sound(d.k, d.j, demoRoot(d.k), { bare: d.k === 'deg' });
    play([...a, ...b.map((e) => ({ ...e, t: e.t + g }))]);
  },
  drill(d) {
    const its = Object.keys(T[d.k]).filter((x) => x === d.i || x === d.j);
    start({
      mode: 'free',
      title: 'İkili çalışma',
      queue: build([s(d.k, its.join(' '), d.k === 'int' ? { m: ['asc'] } : {})], 10),
    });
  },
  settings,
  shut,
  set(d) {
    S.set = { ...S.set, [d.k]: d.k === 'goal' ? +d.v : d.v, t: Date.now() };
    save();
    settings();
    if (d.k === 'snd') play(strum([48, 52, 55, 60, 64]));
    render();
  },
  wipe() {
    if (!wipe) {
      wipe = true;
      settings();
      return;
    }
    const e = S.epoch + 1,
      st = S.set;
    S = blank();
    S.epoch = Math.max(e, Date.now());
    S.set = st;
    save();
    shut();
    render();
  },
  begin() {
    S.seen['L' + L.l.id] = 1;
    save();
    hush();
    next();
  },
  strip(d, b) {
    playStrip(b, d);
  },
  help() {
    hush();
    sheet(`<div class="tch stk">${helpFor()}</div><button class="btn" data-a="shut">Soruya dön</button>`);
  },
  read(d) {
    sheet(`<div class="tch stk">${teach(LS[+d.n])}</div><button class="btn" data-a="shut">Kapat</button>`);
  },
  ask() {
    hush();
    if (L.mode === 'endless') return L.seenN ? endE() : quit();
    if (!L.i) return quit();
    sheet(
      '<h2>Dersten çıkılsın mı?</h2><p>Bu dersin XP’si sayılmaz; cevapların tekrar listesinde kalır.</p><button class="btn" data-a="shut">Derse devam et</button><button class="btn alt" data-a="leave">Çık</button>',
    );
  },
  leave() {
    shut();
    quit();
  },
  quit,
  again() {
    const n = L.l.n;
    quit();
    go.lesson(n);
  },
  nextl() {
    const n = L.l.n + 1;
    quit();
    go.lesson(n);
  },
  rep() {
    if (q?.ev) play(q.ev());
  },
  aux(d) {
    play(q.evx ? q.evx[d.v]() : q.ev(d.v));
  },
  opt(d) {
    if (q.done) {
      if (q.cmp) play(q.cmp(d.i));
      return;
    }
    q.pick = d.i;
    answer(d.i === (q.form === 'ab' ? q.right : q.key), d.i);
  },
  key(d) {
    const m = +d.m;
    play([ev(m, 0, 1)]);
    if (q.done || q.ans.length >= q.seq.length) return;
    q.ans.push(m);
    draw();
  },
  tile(d) {
    play(q.one(d.v));
    if (q.done || q.ans.length >= q.seq.length) return;
    q.ans.push(d.v);
    draw();
  },
  undo() {
    if (q.ans.length > 1) {
      q.ans.pop();
      draw();
    }
  },
  check() {
    answer(q.seq.every((x, i) => x === q.ans[i]));
  },
  inp() {
    S.set = { ...S.set, inp: S.set.inp === 'fb' ? 'pn' : 'fb', t: Date.now() };
    save();
    draw();
  },
  ps(d) {
    play(q.pe(d.i));
    if (q.done || q.ok[d.i]) return;
    q.sel = d.i;
    q.bad = null;
    draw();
  },
  pn(d) {
    if (q.done || !q.sel || q.ok[d.i]) return;
    const ok = q.sel === d.i;
    if (!L.miss[L.i + q.sel]) {
      L.miss[L.i + q.sel] = 1;
      note(q.k, q.sel, ok, d.i);
    }
    if (ok) {
      q.ok[d.i] = 1;
      q.sel = q.bad = null;
    } else {
      q.bad = d.i;
      q.err++;
    }
    if (Object.keys(q.ok).length === q.items.length) answer(q.err < 2);
    else draw();
  },
  cont() {
    hush();
    L.i++;
    next();
  },
};
const hush2 = () => {
    if (ac) hush();
  },
  keepS = () => {
    const y = $('#main').scrollTop;
    render();
    $('#main').scrollTop = y;
  };
const toCur = () => {
  const c = LS.find((l) => !S.les[l.id]);
  if (c && c.n > 2) $('#cur')?.scrollIntoView({ block: 'center' });
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (b && !b.disabled) A[b.dataset.a]?.(b.dataset, b);
  else if (e.target.id === 'sheet') shut();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#sheet').hidden) return shut();
  if (!q || !$('#sheet').hidden) return;
  if (e.key === ' ' && !q.done) {
    e.preventDefault();
    A.rep();
  }
  const n = +e.key;
  if (n && !q.done && q.opts && q.opts[n - 1]) A.opt({ i: q.opts[n - 1][0] });
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hush2();
  else if (ac) ac.resume().catch(() => {});
  if (!document.hidden && !L) render();
});
if (location.protocol === 'file:')
  window.__t = {
    get q() {
      return q;
    },
    get L() {
      return L;
    },
    get S() {
      return S;
    },
    make,
    LS,
    build,
    go,
  };

// Claude artifact'i olarak açıldığında ilerlemeyi hesaba da kaydeder; başka yerde sessizce atlanır
(async () => {
  try {
    if (!window.claude?.use) return;
    const [db, us] = await Promise.all([claude.use('db'), claude.use('user')]);
    const id = await us?.id();
    if (!db || !id) return;
    const r = db.doc('data/users/' + id + '/progress');
    const d = await r.get();
    if (d.exists) S = merge(S, JSON.parse(JSON.stringify(d.data())));
    ref = r;
    save();
    if (!L) render();
  } catch (e) {}
})();
render();
toCur();
