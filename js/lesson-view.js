// Soru ekranı, gitar sapı, piyano ve titreşen teller
'use strict';
const helpB = () =>
  `<button class="icb" data-a="help" aria-label="Anlatım">${sv('<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.600 2.300c-.8.400-1.100.9-1.100 1.700M12 16.800v.1"/>', 28)}</button>`;
const lt = () =>
  L.mode === 'endless'
    ? `<div class="lt"><span class="cnt"><b>${L.okN} doğru</b><span>Üst üste ${L.run}, rekor ${S.best[L.l.id] || 0}</span></span>${q ? helpB() : ''}<button class="chip" data-a="ask">Bitir</button></div>`
    : `<div class="lt"><button class="icb" data-a="ask" aria-label="Dersten çık">${I.x(26)}</button><div class="meter" role="progressbar" aria-label="İlerleme" aria-valuemin="0" aria-valuemax="${L.n}" aria-valuenow="${L.done}"><i style="width:${(L.done / L.n) * 100}%"></i></div>${q && L.mode !== 'test' ? helpB() : ''}</div>`;
function intro() {
  $('#lesson').innerHTML =
    `<div class="les">${lt()}<div class="lb tch">${teach(L.l)}</div><div class="ft"><button class="btn" data-a="begin">Sorulara geç</button></div></div>`;
}
const hole = () =>
  `<button class="hole" data-a="rep" aria-label="Tekrar dinle"><svg class="s" aria-hidden="true"></svg><span class="pi">${I.play(34)}</span></button>`;
function board() {
  const g = q.seq[0],
    lst = q.ans[q.ans.length - 1];
  if (S.set.inp === 'fb') {
    const op = [64, 59, 55, 50, 45, 40];
    return `<div class="ins"><div class="fb">${op
      .map((o, si) =>
        [0, 1, 2, 3, 4, 5]
          .map((f) => {
            const m = o + f;
            return `<button data-a="key" data-m="${m}" style="--h:${1 + si * 0.5}px" class="${m === g ? 'g' : ''} ${m === lst && q.ans.length > 1 ? 'p' : ''}" aria-label="${6 - (5 - si)}. tel ${f}. perde"><i></i></button>`;
          })
          .join(''),
      )
      .join(
        '',
      )}</div><div class="fn">${[0, 1, 2, 3, 4, 5].map((f) => `<span>${f || 'Boş'}</span>`).join('')}</div></div>`;
  }
  let lo = q.lo - 1,
    hi = q.hi + 1;
  while (!NAT.includes(lo % 12)) lo--;
  while (!NAT.includes(hi % 12)) hi++;
  if (hi - lo < 14) {
    hi = lo + 14;
    while (!NAT.includes(hi % 12)) hi++;
  }
  const w = [],
    b = [];
  for (let m = lo; m <= hi; m++)
    if (NAT.includes(m % 12)) w.push(m);
    else b.push([m, w.length]);
  const c = (m) => (m === g ? ' g' : '') + (m === lst && q.ans.length > 1 ? ' p' : '');
  return `<div class="ins"><div class="pn">${w.map((m) => `<button class="w${c(m)}" data-a="key" data-m="${m}" aria-label="${plain(m)}"></button>`).join('')}${b.map(([m, i]) => `<button class="b${c(m)}" data-a="key" data-m="${m}" aria-label="${plain(m)}" style="left:${((i - 0.32) / w.length) * 100}%;width:${64 / w.length}%"></button>`).join('')}</div></div>`;
}
function draw() {
  const D = q.done;
  let b = '',
    f = '';
  const aux = q.aux
    ? `<div class="aux">${q.aux.map(([v, t]) => `<button data-a="aux" data-v="${v}">${t}</button>`).join('')}${q.form === 'mel' ? `<button data-a="inp">${S.set.inp === 'fb' ? 'Piyanoya geç' : 'Gitar sapına geç'}</button>` : ''}</div>`
    : '';
  if (q.form === 'pairs') {
    b = `<h2>${q.p}</h2><p class="small">Bir sese dokun, dinle; sonra adına dokun.</p><div class="pairs">${q.items.map((i, n) => `<button class="opt ${q.ok[i] ? 'y' : q.sel === i ? 'sel' : ''}" data-a="ps" data-i="${i}" aria-label="${n + 1}. ses">${I.play(26)}</button><button class="opt ${q.ok[q.names[n]] ? 'y' : q.bad === q.names[n] ? 'n' : ''}" data-a="pn" data-i="${q.names[n]}">${name(q.k, q.names[n])}</button>`).join('')}</div>`;
  } else if (q.form === 'seq' || q.form === 'mel') {
    const mel = q.form === 'mel',
      lab = (x) => (mel ? plain(x, q.fl) : x);
    b = `<h2>${q.p}</h2>${hole()}${aux}<div class="slots" aria-live="polite">${q.seq
      .map((x, i) => {
        const a = q.ans[i];
        return `<span class="slot ${!i ? 'g' : D ? (a === x ? 'y' : 'n') : a !== undefined ? 'f' : ''}">${D ? lab(x) : a !== undefined ? lab(a) : ''}</span>`;
      })
      .join(
        '',
      )}</div>${mel ? board() : `<div class="tiles">${q.tiles.map((x) => `<button class="tile" data-a="tile" data-v="${x}">${x}</button>`).join('')}</div>`}`;
    if (!D)
      f = `<div class="two"><button class="btn alt" data-a="undo" ${q.ans.length < 2 ? 'disabled' : ''}>Geri al</button><button class="btn" data-a="check" ${q.ans.length < q.seq.length ? 'disabled' : ''}>Kontrol et</button></div>`;
  } else {
    const rt = q.form === 'ab' ? q.right : q.key;
    b = `<h2>${q.p}</h2>${hole()}${aux}<div ${q.k === 'deg' && !q.form && q.opts.length < 6 ? `style="grid-template-columns:repeat(${q.opts.length},1fr)"` : ''} class="opts ${q.k === 'deg' ? 'deg' : ''} ${q.opts.length === 3 && q.k !== 'deg' ? 'one' : ''}">${q.opts.map(([i, t]) => `<button class="opt ${D ? (i === rt ? 'y' : i === q.pick ? 'n' : '') : ''}" data-a="opt" data-i="${i}">${t}</button>`).join('')}</div>`;
  }
  let cl = '';
  if (D) {
    cl = q.good ? 'y' : 'n';
    const rn = q.form
      ? q.form === 'ab'
        ? q.right === '0'
          ? 'birinci'
          : 'ikinci'
        : ''
      : q.k === 'dir'
        ? DIR[q.key][0].toLocaleLowerCase('tr')
        : name(q.k, q.key).toLocaleLowerCase('tr');
    const df =
      !q.good && !q.form && q.pick
        ? q.k === 'int'
          ? ` Senin seçtiğin ${name('int', q.pick).toLocaleLowerCase('tr')} ${INT[q.pick][2]} perde, doğrusu ${INT[q.key][2]} perde.`
          : q.k === 'chord' || q.k === 'scale'
            ? ` Senin seçtiğin: ${formula(T[q.k][q.pick][1])}. Doğrusu: ${formula(T[q.k][q.key][1])}.`
            : ''
        : '';
    const my =
      q.form === 'seq' || q.form === 'mel'
        ? q.ans.map((x) => (q.form === 'mel' ? plain(x, q.fl) : x)).join(' ')
        : '';
    f = `<div role="status"><h2>${q.good ? 'Doğru' : rn ? 'Doğrusu: ' + rn : 'Olmadı'}</h2><p>${q.exp ? q.exp() : q.err ? q.err + ' yanlış eşleştirme. Bu sesler yeniden gelecek.' : 'Dördünü de ilk seferde buldun.'}${!q.good && my ? ' Senin cevabın: ' + my + '.' : ''}${df}</p>${q.cmp && !q.form ? '<p class="small">Karşılaştırmak için şıklara dokun.</p>' : ''}</div><button class="btn" data-a="cont">Devam</button>`;
  }
  const st = $('.lb')?.scrollTop || 0;
  $('#lesson').innerHTML =
    `<div class="les">${lt()}<div class="lb ${q.form === 'mel' ? 'tight' : ''}">${b}</div><div class="ft ${cl}">${f}</div></div>`;
  if (D || q.ans?.length > 1) $('.lb').scrollTop = st;
  still();
  if (D) $('[data-a=cont]').focus({ preventScroll: true });
}
/* strings over the pickups, drawn at real size, moving only while something sounds */
let vib = [],
  raf = 0;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
function still() {
  const e = $('.hole svg.s');
  if (!e) return;
  const W = e.clientWidth,
    H = e.clientHeight;
  const pw = Math.min(34, W * 0.09),
    pu = (x) =>
      `<rect x="${x - pw / 2}" y="${H * 0.07}" width="${pw}" height="${H * 0.86}" rx="${pw / 2}" fill="#0b0f11"/><rect x="${x - pw / 2 + 2}" y="${H * 0.07}" width="${pw - 4}" height="${H * 0.84}" rx="${pw / 2 - 2}" fill="#f4ecd8"/>` +
      [0, 1, 2, 3, 4, 5]
        .map((i) => `<circle cx="${x}" cy="${yy(i, H)}" r="${Math.min(5, H * 0.04)}" fill="#8d979a"/>`)
        .join('');
  e.innerHTML =
    `<path d="M${W * 0.07} 0H${W * 0.95}Q${W * 0.9} ${H * 0.5} ${W * 0.97} ${H}H${W * 0.12}Q${W * 0.02} ${H * 0.55} ${W * 0.07} 0Z" fill="#232b2e" stroke="#f4ecd8" stroke-width="3"/>` +
    pu(W * 0.2) +
    pu(W * 0.8) +
    [0, 1, 2, 3, 4, 5]
      .map(
        (i) =>
          `<path fill="none" stroke="#1c0f0b55" stroke-width="${3.2 - i * 0.4}" d="M0 ${yy(i, H) + 3}H${W}"/><path class="v" fill="none" stroke="${i < 3 ? '#b9c0c2' : '#eef1f1'}" stroke-width="${3.2 - i * 0.4}" d="M0 ${yy(i, H)}H${W}"/>`,
      )
      .join('');
}
const yy = (i, H) => H * (0.17 + i * 0.132);
function buzz(es) {
  if (calm.matches) return;
  const t = performance.now() + 60,
    by = {};
  es.forEach((e) => {
    const k = Math.round(e.t * 8);
    (by[k] = by[k] || []).push(e);
  });
  vib = Object.values(by).map((g) => ({
    t: t + g[0].t * 1e3,
    d: Math.max(...g.map((e) => e.d)) * 1e3,
    all: g.length > 1,
  }));
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(tick);
}
function tick() {
  const e = $('.hole svg.s');
  if (!e) {
    vib = [];
    return;
  }
  const now = performance.now(),
    W = e.clientWidth,
    H = e.clientHeight,
    a = [0, 0, 0, 0, 0, 0];
  vib = vib.filter((v) => now < v.t + v.d + 500);
  vib.forEach((v) => {
    const x = now - v.t;
    if (x < 0) return;
    const am = 7 * Math.exp(-x / 550) * (x > v.d ? Math.exp(-(x - v.d) / 80) : 1);
    (v.all ? [0, 1, 2, 3, 4, 5] : [3]).forEach((i) => (a[i] = Math.max(a[i], am * (v.all ? 0.7 : 1.2))));
  });
  e.querySelectorAll('.v').forEach((p, i) => {
    const y = yy(i, H),
      o = a[i] * Math.cos(now / (11 + i));
    p.setAttribute('d', a[i] < 0.1 ? `M0 ${y}H${W}` : `M0 ${y}Q${W / 2} ${y + o * 2} ${W} ${y}`);
  });
  if (vib.length) raf = requestAnimationFrame(tick);
}
const ro = new ResizeObserver(still);
ro.observe($('#lesson'));
