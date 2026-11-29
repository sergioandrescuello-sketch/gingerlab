/* =========================================================
   QuimiMaster · azar con semilla (mulberry32)
   Sin DOM: se usa igual en el navegador y en las pruebas (Node).
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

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
