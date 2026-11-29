/* =========================================================
   GeoMétrica · geometría básica y azar con semilla
   Sin DOM: se usa igual en el navegador y en las pruebas (Node).
   Convención: ejes matemáticos (y hacia arriba), ángulos en grados, contrarreloj (antihorario).
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});
  const R = Math.PI / 180;

  const G = {
    R,
    rad: (d) => d * R,
    deg: (r) => r / R,
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, k) => [a[0] * k, a[1] * k],
    len: (a) => Math.hypot(a[0], a[1]),
    dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]),
    lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
    mid: (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1],
    cross: (a, b) => a[0] * b[1] - a[1] * b[0],
    norm: (a) => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; },
    rot: (v, deg) => { const c = Math.cos(deg * R), s = Math.sin(deg * R); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; },
    polar: (o, deg, r) => [o[0] + r * Math.cos(deg * R), o[1] + r * Math.sin(deg * R)],
    // dirección (0..360) de a hacia b
    dirDeg: (a, b) => { const d = Math.atan2(b[1] - a[1], b[0] - a[0]) / R; return ((d % 360) + 360) % 360; },
    // ángulo sin signo (0..180) entre las semirrectas v→p y v→q
    angleAt: (v, p, q) => {
      const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]];
      const c = (a[0] * b[0] + a[1] * b[1]) / ((Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1])) || 1);
      return Math.acos(Math.max(-1, Math.min(1, c))) / R;
    },
    // diferencia mínima entre dos direcciones módulo m (360 = semirrecta, 180 = recta)
    angDiff: (a, b, m = 360) => { const d = (((a - b) % m) + m) % m; return Math.min(d, m - d); },
    // pie de la perpendicular desde p a la recta ab
    foot: (p, a, b) => {
      const d = [b[0] - a[0], b[1] - a[1]];
      const t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
      return [a[0] + d[0] * t, a[1] + d[1] * t];
    },
    // intersección de las rectas ab y cd (null si son paralelas)
    intersect: (a, b, c, d) => {
      const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]];
      const den = r[0] * s[1] - r[1] * s[0];
      if (Math.abs(den) < 1e-12) return null;
      const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den;
      return [a[0] + r[0] * t, a[1] + r[1] * t];
    },
    // área de un polígono (fórmula del topógrafo)
    area: (pts) => {
      let s = 0;
      for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; s += p[0] * q[1] - q[0] * p[1]; }
      return Math.abs(s) / 2;
    },
    perimeter: (pts) => pts.reduce((s, p, i) => s + Math.hypot(p[0] - pts[(i + 1) % pts.length][0], p[1] - pts[(i + 1) % pts.length][1]), 0),
    centroid: (pts) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length],
    // punto C de un triángulo con base AB (A a la izquierda) y ángulos a en A y b en B
    triFromAngles: (A, B, a, b) => {
      const c = 180 - a - b;
      const AB = G.dist(A, B);
      const AC = (AB * Math.sin(b * R)) / Math.sin(c * R);
      const base = G.dirDeg(A, B);
      return G.polar(A, base + a, AC);
    },
    // ¿es entero (con tolerancia)?
    isInt: (v) => Math.abs(v - Math.round(v)) < 1e-9,
  };
  GX.G = G;

  /* ---------- Azar con semilla (mulberry32) ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  GX.hash = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  // seed: número, texto o undefined (azar real)
  GX.rng = (seed) => {
    const next = seed === undefined ? Math.random : mulberry32(typeof seed === "string" ? GX.hash(seed) : seed >>> 0);
    const r = {
      next,
      float: (a = 0, b = 1) => a + next() * (b - a),
      int: (a, b) => a + Math.floor(next() * (b - a + 1)), // entero en [a, b]
      // entero en [a, b] que sea múltiplo de step
      step: (a, b, step) => { const lo = Math.ceil(a / step), hi = Math.floor(b / step); return step * (lo + Math.floor(next() * (hi - lo + 1))); },
      chance: (p) => next() < p,
      sign: () => (next() < 0.5 ? -1 : 1),
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      shuffle: (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
      sample: (arr, n) => r.shuffle(arr).slice(0, n),
      // elige según pesos [[valor, peso], ...]
      weighted: (pairs) => { let t = 0; for (const p of pairs) t += p[1]; let x = next() * t; for (const p of pairs) { x -= p[1]; if (x <= 0) return p[0]; } return pairs[pairs.length - 1][0]; },
    };
    return r;
  };
})();
