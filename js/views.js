// Yol, Çalış ve İlerleme ekranları
'use strict';
const $ = (x) => document.querySelector(x),
  sv = (p, z = 24, f) =>
    `<svg width="${z}" height="${z}" viewBox="0 0 24 24" aria-hidden="true" ${f ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'}>${p}</svg>`;
const I = {
  play: (z) =>
    sv(
      '<path d="M8 5.2v13.6c0 .9 1 1.4 1.7.9l9.6-6.8c.6-.4.6-1.4 0-1.8L9.7 4.3C9 3.800 8 4.300 8 5.200z"/>',
      z,
      1,
    ),
  lock: (z) =>
    sv('<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', z),
  star: (z) =>
    sv(
      '<path d="M12 2.500l2.900 6.100 6.600.9-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.9z"/>',
      z,
      1,
    ),
  chk: (z) => sv('<path d="M5 12.500l4.500 4.500L19 7.500"/>', z),
  x: (z) => sv('<path d="M6 6l12 12M18 6L6 18"/>', z),
  fire: (z) =>
    sv(
      '<path d="M12.500 2c.6 3.500 5.500 6 5.500 11.500A6 6 0 0 1 6 14c0-2.500 1.300-4 2.300-5 .2 1.600.9 2.500 1.900 2.800C9.800 8.500 10.500 4.500 12.500 2z"/>',
      z,
      1,
    ),
  path: (z) => sv('<path d="M8 3v18M16 3v18M5 8h14M5 16h14"/>', z),
  ear: (z) =>
    sv(
      '<path d="M7 9.500a5.500 5.500 0 0 1 11 0c0 4-4 4.500-4 8a3.200 3.200 0 0 1-5.800 1.800M10 10a2.500 2.500 0 0 1 5 0c0 1.500-1.500 2-1.500 3"/>',
      z,
    ),
  bars: (z) => sv('<path d="M5 20v-6M12 20V5M19 20v-10"/>', z),
};
function render() {
  const n = streak();
  $('#tStreak').innerHTML = I.fire(22) + '<span>' + n + ' gün</span>';
  $('#nav').innerHTML = [
    ['path', 'Yol', I.path],
    ['prac', 'Çalış', I.ear],
    ['prog', 'İlerleme', I.bars],
  ]
    .map(
      ([v, t, i]) =>
        `<button data-a="tab" data-v="${v}" ${v === vw ? 'aria-current="page"' : ''}>${i(24)}${t}</button>`,
    )
    .join('');
  $('#main').innerHTML = { path: vPath, prac: vPrac, prog: vProg }[vw]();
}
function vPath() {
  const td = S.days[dk()] || 0,
    wd = (new Date().getDay() + 6) % 7,
    c = LS.find((l) => !S.les[l.id]),
    d = due();
  let h = `<div class="head"><h1>${c ? (c.n ? 'Sıradaki: ' + c.t : 'İlk perdeden başla') : 'Bütün sap senin'}</h1><div class="posts">${[
    'Pt',
    'Sa',
    'Ça',
    'Pe',
    'Cu',
    'Ct',
    'Pz',
  ]
    .map((x, i) => {
      const on = S.days[dk(i - wd)];
      return `<div><span class="post ${on ? 'on' : ''} ${i === wd ? 'now' : ''}" ${on ? 'aria-label="çalışıldı"' : ''}>${on ? I.chk(18) : ''}</span>${x}</div>`;
    })
    .join(
      '',
    )}</div><div><div class="meter"><i style="width:${Math.min(100, (td / S.set.goal) * 100)}%"></i></div><p class="small" style="margin-top:4px">Bugün ${td} / ${S.set.goal} XP</p></div>${d >= 4 ? `<button class="btn" data-a="review">Günlük tekrar: ${d} ses seni bekliyor</button>` : ''}</div><div class="nut"></div><div class="neck">${[0, 1, 2, 3, 4, 5].map((i) => `<span class="str" style="left:${8 + i * 16.8}%;width:${5 - i * 0.7}px"></span>`).join('')}`;
  U.forEach(([t, sb, ls], u) => {
    const ll = LS.filter((l) => l.u === u),
      open = !u || LS.filter((l) => l.u < u).every((l) => S.les[l.id]);
    h += `<div class="capo"><div><h2>${u + 1}. ${t}</h2><p class="small">${sb}</p></div>${open ? `<b>${ll.filter((l) => S.les[l.id]).length}/${ll.length}</b>` : `<button data-a="test" data-u="${u}">Testle atla</button>`}</div>`;
    ll.forEach((l, i) => {
      const st = S.les[l.id] || 0,
        isC = c === l,
        lk = !st && !isC;
      h += `<button class="fret ${i % 2 ? 'r' : ''} ${st ? 'done' : isC ? 'cur' : ''}" data-a="lesson" data-n="${l.n}" ${lk ? 'disabled' : ''} ${isC ? 'id="cur"' : ''}><span class="inl">${st ? I.chk(30) : isC ? I.play(36) : I.lock(24)}</span><span class="lab"><b>${l.t}</b><span>${st ? st + ' / 3 yıldız' : isC ? 'Başla' : 'Kilitli'}</span></span></button>`;
    });
  });
  return h + '</div>';
}
const F = {
  k: 'int',
  n: 10,
  m: new Set(['asc']),
  on: {
    int: new Set(['m3', 'M3', 'P4', 'P5']),
    chord: new Set(['maj', 'min', 'dim', 'aug']),
    scale: new Set(['maj', 'min', 'pmin']),
    deg: new Set('1 2 3 4 5'.split(' ')),
    prog: new Set('I IV V vi'.split(' ')),
    mel: new Set(['3']),
  },
};
const chip = (a, v, t, on) =>
  `<button class="chip" data-a="${a}" data-v="${v}" aria-pressed="${!!on}">${t}</button>`;
function vPrac() {
  const d = due(),
    can = Object.keys(S.it).filter((x) => !x.startsWith('dir')).length > 1,
    on = F.on[F.k],
    okk = F.k === 'prog' ? progPool([...on]).length > 0 : F.k === 'mel' ? on.size > 0 : on.size > 1;
  return `<h1>Çalış</h1><div class="sec"><div class="card"><h2>Günlük tekrar</h2><p>${can ? (d ? d + ' sesin tekrar zamanı geldi. ' : 'Zamanı gelen yok; en zayıf seslerinle çalışabilirsin. ') + '12 soru, yaklaşık 3 dakika.' : 'İlk akor ve aralık derslerinden sonra zorlandığın sesler burada birikir.'}</p><button class="btn" data-a="review" ${can ? '' : 'disabled'}>Tekrara başla</button></div></div>
<div class="sec"><h2>Serbest çalışma</h2><p>Sesleri tek tek dinle, çalışmak istediklerini işaretle.</p><div class="chips">${['int', 'chord', 'scale', 'deg', 'prog', 'mel'].map((k) => chip('fk', k, SK[k], F.k === k)).join('')}</div>
<div class="card" style="gap:0">${Object.keys(T[F.k])
    .map(
      (i) =>
        `<div class="row">${F.k === 'mel' ? '' : `<button class="ply" data-a="demo" data-k="${F.k}" data-i="${i}" aria-label="${name(F.k, i)} dinle">${I.play(22)}</button>`}<div class="t"><b>${name(F.k, i)}</b><span class="small">${desc(F.k, i)}</span></div><button class="chk" role="checkbox" aria-checked="${on.has(i)}" aria-label="${name(F.k, i)}" data-a="fi" data-v="${i}"><i>${I.chk(18)}</i></button></div>`,
    )
    .join('')}</div>
${
  F.k === 'int'
    ? `<h3>Çalınış</h3><div class="chips">${[
        ['asc', 'Çıkan'],
        ['desc', 'İnen'],
        ['harm', 'Aynı anda'],
      ]
        .map(([v, t]) => chip('fm', v, t, F.m.has(v)))
        .join('')}</div>`
    : ''
}<h3>Soru sayısı</h3><div class="chips">${[10, 20, 40].map((n) => chip('fn', n, n, F.n === n)).join('')}</div><button class="btn" data-a="free" ${okk ? '' : 'disabled'}>${okk ? 'Çalışmaya başla' : F.k === 'prog' ? 'Bu akorlarla yürüyüş yok, ev akorunu (I ya da i) ekle' : 'En az ' + (F.k === 'mel' ? 'bir' : 'iki') + ' seçim yap'}</button></div>`;
}
function vProg() {
  const sk = Object.keys(SK).map((k) => {
    const r = Object.entries(S.it)
      .filter(([x]) => x.startsWith(k + ':'))
      .flatMap(([, o]) => o.r);
    return [k, r.length ? r.reduce((a, b) => a + b, 0) / r.length : null];
  });
  const cf = Object.entries(S.cf)
    .filter(([c]) => !c.startsWith('dir'))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
  const wd = (new Date().getDay() + 6) % 7,
    done = LS.filter((l) => S.les[l.id]).length;
  return `<h1>İlerleme</h1><div class="sec"><div class="card figs"><div><b>${streak()}</b>gün seri</div><div><b>${xp()}</b>toplam XP</div><div><b>${done}</b>/ ${LS.length} ders</div></div><div class="card"><h2>Son dört hafta</h2><div class="cal" role="img" aria-label="Son dört haftada ${Array.from({ length: 28 }, (_, i) => S.days[dk(i - 21 - wd)]).filter(Boolean).length} gün çalışıldı">${Array.from(
    { length: 28 },
    (_, i) => {
      const o = i - 21 - wd,
        x = S.days[dk(o)] || 0;
      return `<i class="${o > 0 ? 'f' : x >= S.set.goal ? 'b' : x ? 'a' : ''} ${o === 0 ? 'now' : ''}"></i>`;
    },
  ).join('')}</div><p class="small">Koyu sarı: günlük hedef tamam. Açık sarı: çalışıldı.</p></div>
<div class="card"><h2>Beceriler</h2>${sk.map(([k, a]) => `<div class="bar"><span>${SK[k]}</span><div class="meter"><i style="width:${a === null ? 0 : Math.max(3, a * 100)}%"></i></div><span>${a === null ? '–' : '%' + Math.round(a * 100)}</span></div>`).join('')}<p class="small">Her sesin son 12 cevabındaki doğruluk.</p></div>
<div class="card"><h2>En çok karıştırdıkların</h2>${
    cf.length
      ? cf
          .map(([c, n]) => {
            const [k, x] = c.split(':'),
              [a, b] = x.split('>');
            return `<div class="row"><button class="ply" data-a="cmp2" data-k="${k}" data-i="${a}" data-j="${b}" aria-label="İkisini art arda dinle">${I.play(22)}</button><div class="t"><b>${name(k, a)}</b><span class="small">${name(k, b)} sandın, ${n} kez</span></div>${k === 'prog' ? '' : `<button class="chip" data-a="drill" data-k="${k}" data-i="${a}" data-j="${b}">Çalış</button>`}</div>`;
          })
          .join('')
      : '<p>Yanlış yaptıkça hangi iki sesi karıştırdığın burada görünür; art arda dinleyip yalnızca o ikiliyi çalışabilirsin.</p>'
  }</div></div>`;
}
