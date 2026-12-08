// Telefon boyutunda gerçek tarayıcı testi: akort, bütün dersler, tekrar, sonsuz mod, cevap sırası.
// Kullanım: npm test            (kaynak dosyalar)
//           npm test -- dist/index.html   (tek dosyalık sürüm)
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const page_ = new URL('../' + (process.argv[2] ?? 'index.html'), import.meta.url).href;
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 375, height: 667 }, hasTouch: true });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(page_);
const click = (sel) => page.evaluate((s) => document.querySelector(s).click(), sel);

// 1. Her nota en fazla 1 sent sapabilir
const cents = await page.evaluate(() => {
  const sr = 44100;
  const out = [];
  for (const kind of ['pluck', 'keys'])
    for (let m = 40; m <= 76; m += 3) {
      const f = 440 * 2 ** ((m - 69) / 12);
      const d = __synth[kind](f, sr, 2);
      const corr = (lag) => {
        let s = 0;
        for (let i = 8000; i < 24000; i++) s += d[i] * d[i + lag];
        return s;
      };
      const period = sr / f;
      const mid = Math.round(period * 8);
      const span = Math.ceil(period * 0.4);
      let best = -Infinity;
      let lag = mid;
      for (let l = mid - span; l <= mid + span; l++) {
        const v = corr(l);
        if (v > best) [best, lag] = [v, l];
      }
      const [a, b, c] = [corr(lag - 1), corr(lag), corr(lag + 1)];
      const exact = lag + (a - c) / (2 * (a - 2 * b + c));
      out.push([kind + m, 1200 * Math.log2((8 * sr) / exact / f)]);
    }
  return out;
});
for (const [n, c] of cents) assert.ok(Math.abs(c) < 1, `${n} akortsuz: ${c.toFixed(2)} sent`);
console.log('akort: tamam');

// Soruları cevaplayan bot; wrongEvery > 0 ise her n. soruyu yanlış yapar
const play = (wrongEvery = 0, max = 90) =>
  page.evaluate(
    async ([every, max]) => {
      const tap = (s) => document.querySelector('#lesson ' + s)?.click();
      let n = 0;
      tap('[data-a=begin]');
      while (__t.q && n < max) {
        const q = __t.q;
        const bad = every && ++n % every === 0;
        if (!every) n++;
        if (q.form === 'pairs') {
          for (const i of q.items) {
            tap(`[data-a=ps][data-i="${i}"]`);
            tap(`[data-a=pn][data-i="${i}"]`);
          }
        } else if (q.form === 'seq' || q.form === 'mel') {
          for (let j = 1; j < q.seq.length; j++) {
            const v = bad ? q.seq[0] : q.seq[j];
            tap(q.form === 'mel' ? `[data-m="${v}"]` : `[data-a=tile][data-v="${v}"]`);
          }
          tap('[data-a=check]');
        } else {
          const right = q.form === 'ab' ? q.right : q.key;
          tap(`[data-a=opt][data-i="${bad ? q.opts.find((o) => o[0] !== right)[0] : right}"]`);
        }
        if (!q.done) return 'takıldı: ' + JSON.stringify([q.k, q.key, q.form]);
        const text = document.querySelector('#lesson').innerText;
        if (/undefined|NaN|null/.test(text)) return 'bozuk metin: ' + text;
        tap('[data-a=cont]');
        await new Promise((r) => setTimeout(r, 2));
      }
      return '';
    },
    [wrongEvery, max],
  );

// 2. Bütün dersler, anlatımlarıyla
const count = await page.evaluate(() => __t.LS.length);
for (let i = 0; i < count; i++) {
  await page.evaluate((i) => __t.go.lesson(i), i);
  const intro = await page.evaluate(() => {
    const b = document.querySelector('.lb');
    document.querySelectorAll('.strp').forEach((s) => s.click());
    return { wide: b.scrollWidth > b.clientWidth, broken: /undefined|NaN|\{/.test(b.innerText) };
  });
  assert.deepEqual(intro, { wide: false, broken: false }, `ders ${i} anlatımı`);
  assert.equal(await play(i % 2 ? 5 : 0), '', `ders ${i}`);
  await click('[data-a=quit]');
}
console.log(`dersler: ${count} tamam`);

// 3. Günlük tekrar
for (let i = 0; i < 10; i++) {
  await page.evaluate(() => __t.go.review());
  assert.equal(await play(4), '', 'tekrar');
  await click('[data-a=quit]');
}
console.log('tekrar: tamam');

// 4. Sonsuz mod
for (const i of [0, 5, 12, 14, 22, count - 1]) {
  await page.evaluate((i) => __t.go.endless(i), i);
  assert.equal(await play(6, 40), '', `sonsuz ${i}`);
  assert.ok(await page.evaluate(() => !!__t.q), 'sonsuz mod kendiliğinden bitti');
  await click('[data-a=ask]');
  await click('[data-a=quit]');
}
console.log('sonsuz mod: tamam');

// 5. İki seçenekli derste sıra cevabı ele vermemeli (değişim oranı yaklaşık %50)
const change = await page.evaluate(() => {
  let diff = 0;
  let all = 0;
  for (let j = 0; j < 4000; j++)
    __t.build(__t.LS[5].sp, 6).forEach((d, i, q) => {
      if (i) {
        all++;
        diff += d.key !== q[i - 1].key;
      }
    });
  return diff / all;
});
assert.ok(change > 0.4 && change < 0.6, `cevap sırası tahmin edilebilir: ${change}`);
console.log('cevap sırası: tamam');

assert.deepEqual(errors, []);
await browser.close();
