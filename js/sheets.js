// Ayarlar ve alttan açılan pencereler
'use strict';
let wipe = false;
function sheet(h) {
  $('#sheet').innerHTML = '<div role="dialog" aria-modal="true">' + h + '</div>';
  $('#sheet').hidden = false;
  $('#sheet>div').scrollTop = 0;
  $('#sheet button')?.focus({ preventScroll: true });
}
const shut = () => {
  if (ac) hush();
  $('#sheet').hidden = true;
  $('#sheet').innerHTML = '';
  wipe = false;
};
const settings = () => {
  const c = S.set,
    g = (t, k, o) =>
      `<div><h3 style="margin-bottom:8px">${t}</h3><div class="chips">${o.map(([v, n]) => `<button class="chip" data-a="set" data-k="${k}" data-v="${v}" aria-pressed="${String(c[k]) === String(v)}">${n}</button>`).join('')}</div></div>`;
  sheet(
    `<h2>Ayarlar</h2>${g('Çalgı', 'snd', [
      ['gtr', 'Elektro gitar'],
      ['pno', 'Piyano'],
    ])}${g('Nota adları', 'names', [
      ['abc', 'C D E'],
      ['sol', 'Do Re Mi'],
    ])}${g('Melodi girişi', 'inp', [
      ['fb', 'Gitar sapı'],
      ['pn', 'Piyano'],
    ])}${g('Günlük hedef', 'goal', [
      [20, '20 XP, bir ders'],
      [40, '40 XP, iki ders'],
      [60, '60 XP, üç ders'],
    ])}<p class="small">Ses gelmiyorsa telefonun sessiz modunu kapat. Kulaklık, akorlardaki bas seslerini ayırt etmeyi kolaylaştırır.</p><p class="small">İlerlemen: ${sync}.</p><button class="btn" data-a="shut">Tamam</button><button class="chip" data-a="wipe">${wipe ? 'Emin misin? Tüm ilerleme silinecek, dokun ve sil' : 'İlerlemeyi sıfırla'}</button>`,
  );
};
