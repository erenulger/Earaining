// Gitar ve piyano sentezi, çalma, bir sesin nota olaylarına çevrilmesi
'use strict';
let ac = null,
  bus = null,
  cur = null;
const cache = {};
function boot() {
  if (!ac) {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch (e) {}
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const c = ac.createDynamicsCompressor();
    c.threshold.value = -14;
    c.ratio.value = 4;
    c.connect(ac.destination);
    bus = ac.createGain();
    bus.gain.value = 0.8;
    bus.connect(c);
    const n = Math.floor(ac.sampleRate * 1.1),
      ir = ac.createBuffer(2, n, ac.sampleRate);
    for (let h = 0; h < 2; h++) {
      const x = ir.getChannelData(h);
      let y = 0;
      for (let i = 0; i < n; i++) {
        y += 0.35 * (Math.random() * 2 - 1 - y);
        x[i] = y * Math.exp((-5.5 * i) / n);
      }
    }
    const cv = ac.createConvolver(),
      wet = ac.createGain();
    cv.buffer = ir;
    wet.gain.value = 0.16;
    bus.connect(cv);
    cv.connect(wet);
    wet.connect(c);
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
}
function pluck(f, sr, len) {
  // clean electric: ideal pick pulse in a tuned string loop, magnetic pickup, amp speaker
  const P = sr / f,
    g = Math.pow(0.001, 1 / (f * (f < 200 ? 9 : f < 400 ? 7 : 5))),
    S0 = (1 - Math.sqrt(1 - 2 * Math.min(0.5, 90 / f))) / 2,
    w = (2 * Math.PI * f) / sr,
    lp = Math.atan2(S0 * Math.sin(w), 1 - S0 + S0 * Math.cos(w)) / w;
  const N = Math.floor(P - lp - 0.2),
    fr = P - lp - N,
    C = Math.sin(((1 - fr) * w) / 2) / Math.sin(((1 + fr) * w) / 2);
  const n = Math.floor(sr * len),
    o = new Float32Array(n),
    d = new Float32Array(N),
    pk = Math.max(2, Math.round(N * 0.16));
  let mean = 0,
    sd = (Math.round(f * 97) % 2147483646) + 1,
    z = 0;
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < N; i++) {
      sd = (sd * 16807) % 2147483647;
      z += 0.5 * ((i < pk ? 1 : 0) + 0.08 * (sd / 1073741823.5 - 1) - z);
      d[i] = z;
    }
  for (let i = 0; i < N; i++) mean += d[i] / N;
  for (let i = 0; i < N; i++) d[i] -= mean;
  let p = 0,
    x1 = 0,
    ax = 0,
    ay = 0;
  for (let i = 0; i < n; i++) {
    const x = d[p],
      l = g * ((1 - S0) * x + S0 * x1);
    x1 = x;
    const y = C * l + ax - C * ay;
    ax = l;
    ay = y;
    d[p] = y;
    p = (p + 1) % N;
    o[i] = x;
  }
  const pu = Math.round(P * 0.23);
  for (let i = n - 1; i >= pu; i--) o[i] -= 0.8 * o[i - pu];
  const bq = (fc, Q, hp) => {
    const k = (2 * Math.PI * fc) / sr,
      al = Math.sin(k) / (2 * Q),
      c = Math.cos(k),
      a0 = 1 + al,
      b1 = (hp ? -(1 + c) : 1 - c) / a0,
      b0 = Math.abs(b1) / 2,
      a1 = (-2 * c) / a0,
      a2 = (1 - al) / a0;
    let u1 = 0,
      u2 = 0,
      v1 = 0,
      v2 = 0;
    for (let i = 0; i < n; i++) {
      const u = o[i],
        v = b0 * u + b1 * u1 + b0 * u2 - a1 * v1 - a2 * v2;
      u2 = u1;
      u1 = u;
      v2 = v1;
      v1 = v;
      o[i] = v;
    }
  };
  bq(3400, 1.3);
  bq(5000, 0.7);
  bq(75, 0.7, 1);
  const nrm = (q) => {
    let m = 0;
    for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(o[i]));
    for (let i = 0; i < n; i++) o[i] *= q / m;
  };
  nrm(0.9);
  for (let i = 0; i < n; i++) o[i] = Math.tanh(1.3 * o[i]);
  nrm(0.62);
  for (let i = 0; i < n; i++) {
    if (i < 50) o[i] *= i / 50;
    if (i > n - 2000) o[i] *= (n - i) / 2000;
  }
  return o;
}
function keys(f, sr, len) {
  const n = Math.floor(sr * len),
    o = new Float32Array(n);
  for (let h = 1; h <= 9 && f * h < sr / 2.3; h++) {
    const a = [1, 0.55, 0.32, 0.2, 0.11, 0.08, 0.05, 0.03, 0.02][h - 1],
      dc = (1.1 + h * 0.55) * Math.sqrt(f / 220),
      w = (2 * Math.PI * f * h) / sr;
    for (let i = 0; i < n; i++) o[i] += a * Math.sin(w * i) * Math.exp((-dc * i) / sr);
  }
  for (let i = 0; i < n; i++) {
    o[i] *= 0.42 * Math.min(1, i / 130);
    if (i > n - 2000) o[i] *= (n - i) / 2000;
  }
  return o;
}
if (location.protocol === 'file:') window.__synth = { pluck, keys };
const buf = (m) => {
  const k = S.set.snd + m;
  if (!cache[k]) {
    const f = 440 * Math.pow(2, (m - 69) / 12),
      d = (S.set.snd === 'gtr' ? pluck : keys)(f, ac.sampleRate, 3);
    const b = ac.createBuffer(1, d.length, ac.sampleRate);
    b.copyToChannel(d, 0);
    cache[k] = b;
  }
  return cache[k];
};
const ev = (m, t, d = 1.4, v = 0.7) => ({ m, t, d, v });
function play(es, keep) {
  boot();
  const t0 = ac.currentTime + 0.06;
  if (cur && !keep) {
    const g = cur;
    g.gain.cancelScheduledValues(0);
    g.gain.setTargetAtTime(0, ac.currentTime, 0.02);
    setTimeout(() => g.disconnect(), 300);
  }
  const g = ac.createGain();
  g.connect(bus);
  if (!keep) cur = g;
  es.forEach((e) => {
    const s = ac.createBufferSource(),
      v = ac.createGain();
    s.buffer = buf(e.m);
    v.gain.setValueAtTime(e.v, t0 + e.t);
    v.gain.setTargetAtTime(0, t0 + e.t + e.d, 0.07);
    s.connect(v);
    v.connect(g);
    s.start(t0 + e.t);
    s.stop(t0 + e.t + e.d + 0.5);
  });
  buzz(es);
}
const hush = () => {
  if (cur) {
    cur.gain.setTargetAtTime(0, ac.currentTime, 0.03);
    cur = null;
  }
};
const seq = (ms, g = 0.6, t = 0, d) =>
  ms.map((m, i) => ev(m, t + i * g, d || (i === ms.length - 1 ? 1.5 : g * 0.98)));
const strum = (ms, t = 0, d = 1.8, gap = 0.018) => ms.map((m, i) => ev(m, t + i * gap, d, 0.42));
// events for an item on a root
function sound(k, i, r, o = {}) {
  const z = o.slow ? 1.7 : 1;
  if (k === 'int') {
    const b = r + INT[i][2];
    return o.m === 'harm' && !o.slow
      ? strum([r, b], 0, 2, 0)
      : seq(o.m === 'desc' ? [b, r] : [r, b], 0.65 * z);
  }
  if (k === 'chord') {
    const ms = CH[i][1].map((x) => r + x[1]);
    return o.slow ? [...seq(ms, 0.45), ...strum(ms, ms.length * 0.45 + 0.3)] : strum(ms, 0, 2.2);
  }
  if (k === 'scale')
    return seq(
      SC[i][1].map((x) => r + x[1]),
      0.3 * z,
    );
  if (k === 'deg') {
    const c = [
        [0, 4, 7],
        [0, 5, 9],
        [-1, 2, 7],
        [0, 4, 7],
      ],
      b = [-12, -7, -5, -12],
      cad = o.bare
        ? []
        : c.flatMap((x, j) => strum([r + b[j], ...x.map((y) => r + y)], j * 0.5 * z, j === 3 ? 0.8 : 0.48));
    return [...cad, ev(r + DEG[i][1] + (o.oct || 0), o.bare ? 0 : 2.25 * z, 1.6, 0.85)];
  }
  if (k === 'prog') {
    const mi = ['i', 'iv', 'v', 'VI', 'VII', 'III'].includes(i),
      h = mi ? 'i' : 'I';
    return chordsOf(i === h ? [h] : [h, i], mi ? r - 3 : r).flatMap((c, j) =>
      strum(c, j * 1, j ? 1.6 : 0.97),
    );
  }
  return [];
}
function chordsOf(ns, r) {
  let c = 62;
  return ns.map((n) => {
    const [, st, q] = PR[n];
    let b = r + st;
    while (b > 52) b -= 12;
    while (b < 41) b += 12;
    const pcs = CH[q][1].map((x) => (r + st + x[1]) % 12);
    let best = null,
      bd = 1e9;
    for (let lo = 53; lo <= 64; lo++) {
      const t = [];
      for (let m = lo; m < lo + 12; m++) if (pcs.includes(m % 12)) t.push(m);
      const dd = Math.abs((t[0] + t[1] + t[2]) / 3 - c);
      if (pcs.includes(lo % 12) && dd < bd) {
        bd = dd;
        best = t;
      }
    }
    c = (c + (best[0] + best[1] + best[2]) / 3) / 2;
    return [b, ...best];
  });
}
const demoRoot = (k) => (k === 'deg' || k === 'int' ? 60 : 48);
