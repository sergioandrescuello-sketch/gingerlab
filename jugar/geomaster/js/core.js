/* =========================================================
   GeoMaster · núcleo: utilidades, azar, guardado, sonido y datos
   ========================================================= */
(function () {
  "use strict";
  const GM = (window.GM = {});

  /* ---------- Utilidades ---------- */
  GM.$ = (s, r = document) => r.querySelector(s);
  GM.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  GM.h = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  GM.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  GM.norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  GM.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  GM.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  GM.today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  GM.dayOffset = (dateStr, n) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d + n);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  };

  /* ---------- Azar (con semilla para el desafío diario) ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  let rnd = Math.random;
  GM.rand = () => rnd();
  GM.hash = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  GM.withSeed = (seed, fn) => {
    const prev = rnd;
    rnd = mulberry32(seed);
    try { return fn(); } finally { rnd = prev; }
  };
  GM.shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  GM.pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  GM.sample = (arr, n) => GM.shuffle(arr).slice(0, n);

  /* ---------- Guardado ---------- */
  // v3: el sello del pasaporte ahora exige varias pruebas. Se descarta el guardado anterior (v2),
  // que era solo de la vista previa.
  const KEY = "geomaster_v3";
  const OLD_KEYS = ["geomaster_v2"];
  const DEFAULTS = () => ({
    v: 3,
    level: null,
    premium: false, // "GeoMaster Completo" (compra única)
    settings: { sound: true, haptics: true, big: false },
    best: {},      // "modo:nivel" -> { score, stars }
    learned: {},   // id país -> fecha del sello (se concede al aprobar todas sus pruebas)
    tests: {},     // id país -> { c: capital, g: globo, f: bandera, m: moneda }
    seen: {},      // "modo:nivel" -> [ids]
    medals: {},    // id medalla -> fecha
    played: {},    // modo -> true
    puzzles: {},   // región del rompecabezas -> mejores estrellas
    stats: { rounds: 0, answered: 0, correct: 0, bestStreak: 0, perfect: 0, firstTap: 0, shapes: 0, puzzles: 0, notes: {} },
    daily: { last: null, streak: 0, best: 0, done: {} },
  });
  function merge(base, extra) {
    if (!extra || typeof extra !== "object") return base;
    for (const k of Object.keys(base)) {
      if (!(k in extra)) continue;
      if (base[k] && typeof base[k] === "object" && !Array.isArray(base[k]) && Object.keys(base[k]).length) base[k] = merge(base[k], extra[k]);
      else base[k] = extra[k];
    }
    return base;
  }
  function load() {
    try {
      for (const k of OLD_KEYS) localStorage.removeItem(k);
      const raw = localStorage.getItem(KEY);
      return raw ? merge(DEFAULTS(), JSON.parse(raw)) : DEFAULTS();
    } catch (e) {
      return DEFAULTS();
    }
  }
  GM.state = load();
  let saveTimer = 0;
  GM.save = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(GM.state)); } catch (e) { /* sin almacenamiento */ }
    }, 120);
  };
  GM.resetProgress = () => {
    // La compra no es "progreso": se conserva siempre.
    const keep = { level: GM.state.level, settings: GM.state.settings, premium: GM.state.premium };
    GM.state = Object.assign(DEFAULTS(), keep);
    GM.save();
  };

  /* ---------- Sonido (sintetizado, sin archivos) ---------- */
  let actx = null;
  function audio() {
    try {
      if (!actx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        actx = new C();
      }
      if (actx.state === "suspended") actx.resume().catch(() => {});
      return actx;
    } catch (e) {
      return null;
    }
  }
  function tone(freq, start, dur, opt = {}) {
    const c = audio();
    if (!c) return;
    const { type = "sine", vol = 0.14, slide = 0 } = opt;
    const t0 = c.currentTime + start;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }
  const SFX = {
    tap: () => tone(700, 0, 0.06, { type: "triangle", vol: 0.07 }),
    ok: () => { tone(784, 0, 0.12, { type: "triangle" }); tone(1047, 0.09, 0.12, { type: "triangle" }); tone(1568, 0.18, 0.28, { type: "triangle", vol: 0.11 }); },
    bad: () => { tone(300, 0, 0.16, { type: "triangle", vol: 0.12, slide: 0.75 }); tone(220, 0.14, 0.24, { type: "sine", vol: 0.12, slide: 0.8 }); },
    star: (i = 0) => { const f = 880 * Math.pow(1.26, i); tone(f, 0, 0.2, { vol: 0.13 }); tone(f * 2, 0.03, 0.22, { vol: 0.05 }); },
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.24, { type: "triangle", vol: 0.12 })); tone(1568, 0.48, 0.6, { vol: 0.08 }); },
    medal: () => { [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, i * 0.07, 0.32, { vol: 0.08 })); },
    pop: () => tone(480, 0, 0.09, { vol: 0.1, slide: 1.9 }),
    streak: () => { [988, 1319, 1760].forEach((f, i) => tone(f, i * 0.06, 0.16, { type: "square", vol: 0.04 })); },
    hint: () => { tone(1200, 0, 0.1, { vol: 0.07 }); tone(1500, 0.08, 0.14, { vol: 0.06 }); },
  };
  GM.sfx = (name, arg) => {
    if (!GM.state.settings.sound) return;
    try { SFX[name] && SFX[name](arg); } catch (e) { /* audio no disponible */ }
  };
  GM.unlockAudio = () => audio();

  /* ---------- Vibración ---------- */
  GM.buzz = (pattern) => {
    if (!GM.state.settings.haptics) return;
    try { navigator.vibrate && navigator.vibrate(pattern); } catch (e) { /* sin vibración */ }
  };

  /* ---------- Plugins nativos (Capacitor) ---------- */
  // Dentro de la app de Android los plugins de Capacitor se piden por nombre (esta app no usa empaquetador):
  // `npx cap sync` trae el código nativo y aquí solo se registra el acceso desde JavaScript.
  // En el navegador devuelve null.
  const plugCache = {};
  GM.nativePlugin = (name) => {
    try {
      const C = window.Capacitor;
      if (!C || !C.isNativePlatform || !C.isNativePlatform()) return null;
      if (plugCache[name]) return plugCache[name];
      let P = C.Plugins && C.Plugins[name];
      if (!P && C.registerPlugin && (!C.isPluginAvailable || C.isPluginAvailable(name))) P = C.registerPlugin(name);
      return (plugCache[name] = P || null);
    } catch (e) { return null; }
  };

  /* ---------- Datos ---------- */
  GM.CONT = {
    am: { name: "América", emoji: "🌎" },
    eu: { name: "Europa", emoji: "🏰" },
    af: { name: "África", emoji: "🦁" },
    as: { name: "Asia", emoji: "🐼" },
    oc: { name: "Oceanía", emoji: "🦘" },
  };
  GM.C = window.COUNTRIES.map((c) => Object.assign({}, c, { flag: window.FLAGS[c.id] }));
  GM.byId = Object.fromEntries(GM.C.map((c) => [c.id, c]));
  GM.byNum = Object.fromEntries(GM.C.map((c) => [c.num, c]));

  const W = window.WORLD110;
  const obj = W.objects.countries;
  const features = topojson.feature(W, obj).features;
  GM.geo = {
    features,
    land: topojson.merge(W, obj.geometries),
    borders: topojson.mesh(W, obj, (a, b) => a !== b),
    graticule: d3.geoGraticule10(),
    byNum: Object.fromEntries(features.map((f) => [f.id, f])),
  };
  GM.C.forEach((c) => (c.f = GM.geo.byNum[c.num] || null));
  GM.featName = (f) => (GM.byNum[f.id] ? GM.byNum[f.id].name : (f.properties && f.properties.n) || "una zona sin nombre");

  // Siluetas detalladas (1:50m): se cargan en segundo plano
  GM.shapes = null;
  let shapesPromise = null;
  GM.loadShapes = () => {
    if (GM.shapes) return Promise.resolve(GM.shapes);
    if (shapesPromise) return shapesPromise;
    shapesPromise = new Promise((resolve) => {
      const done = () => {
        try {
          const t = window.WORLD50;
          GM.shapes = Object.fromEntries(topojson.feature(t, t.objects.countries).features.map((f) => [f.id, f]));
        } catch (e) { GM.shapes = {}; }
        resolve(GM.shapes);
      };
      if (window.WORLD50) return done();
      const s = document.createElement("script");
      s.src = "js/data-world50.js";
      s.onload = done;
      s.onerror = () => { GM.shapes = {}; resolve(GM.shapes); };
      document.head.appendChild(s);
    });
    return shapesPromise;
  };
  GM.shapeOf = (c) => (GM.shapes && GM.shapes[c.id]) || c.f;

  // Billetes (solo países soberanos que existen en la lista)
  // data-banknotes.js declara "const BANKNOTES_DATA" (no queda en window)
  const NOTES = typeof BANKNOTES_DATA !== "undefined" ? BANKNOTES_DATA : window.BANKNOTES_DATA || [];
  GM.N = NOTES
    .filter((b) => b.sovereign !== false && GM.byId[b.countryCode])
    .map((b) => Object.assign({}, b, { c: GM.byId[b.countryCode] }));
  GM.noteById = Object.fromEntries(GM.N.map((n) => [n.countryCode, n]));

  // Distancia entre países (km, por sus centros)
  GM.km = (a, b) => d3.geoDistance([a.lon, a.lat], [b.lon, b.lat]) * 6371;
  GM.capInName = (c) => GM.norm(c.capital).includes(GM.norm(c.name)) || GM.norm(c.name).includes(GM.norm(c.capital));

  /* ---------- Acceso: gratis = toda América · "GeoMaster Completo" = todo el mundo ---------- */
  GM.FREE_CONT = ["am"];
  GM.isPremium = () => !!GM.state.premium;
  GM.access = (c) => GM.isPremium() || GM.FREE_CONT.includes(c.cont);
  GM.setPremium = (on) => { GM.state.premium = !!on; GM.save(); };

  /* ---------- Pasaporte: un país se sella al aprobar TODAS sus pruebas ---------- */
  // 🏛️ capital (modo Capitales) · 📍 globo (Globo y ¿Dónde está?) · 🚩 bandera (Banderas) · 💵 moneda (Billetes)
  GM.TESTS = [
    { k: "c", emoji: "🏛️", name: "Capital", how: "Capitales" },
    { k: "g", emoji: "📍", name: "Ubicación", how: "Globo o ¿Dónde está?" },
    { k: "f", emoji: "🚩", name: "Bandera", how: "Banderas" },
    { k: "m", emoji: "💵", name: "Moneda", how: "Billetes" },
  ];
  // Pruebas que exige cada país: la moneda solo si tiene billete en el juego; el globo solo si aparece en el mapa 1:110m
  GM.reqTests = (c) => GM.TESTS.map((t) => t.k).filter((k) => (k === "g" ? !!c.geo : k === "m" ? !!GM.noteById[c.id] : true));
  GM.testsOf = (c) => GM.state.tests[c.id] || {};
  GM.testsDone = (c) => GM.reqTests(c).filter((k) => GM.testsOf(c)[k]);
  GM.isStamped = (c) => !!GM.state.learned[c.id];
  // Anota una prueba superada. Devuelve "stamp" (sello nuevo), "test" (casilla nueva) o false (ya la tenía)
  GM.credit = (c, k) => {
    if (!c || !k || !GM.reqTests(c).includes(k)) return false;
    const st = GM.state;
    const t = st.tests[c.id] || (st.tests[c.id] = {});
    if (t[k]) return false;
    t[k] = 1;
    if (!st.learned[c.id] && GM.reqTests(c).every((x) => t[x])) {
      st.learned[c.id] = new Date().toISOString();
      return "stamp";
    }
    return "test";
  };
})();
