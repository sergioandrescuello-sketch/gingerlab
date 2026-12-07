/* =========================================================
   BioMaster · núcleo de la app: utilidades, guardado, sonido, vibración y acceso
   (el motor de retos está en engine.js y el contenido en data-*.js)
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  /* ---------- Utilidades de DOM ---------- */
  GX.$ = (s, r = document) => r.querySelector(s);
  GX.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  GX.h = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  GX.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  GX.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  GX.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  GX.today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  GX.dayOffset = (dateStr, n) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d + n);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  };

  /* ---------- Guardado (solo en el dispositivo) ---------- */
  const KEY = "biomaster_v1";
  const DEFAULTS = () => ({
    v: 1,
    level: null,                // 1 · 2 · 3 · 4  (1°–2° · 3°–4° · 5°–6° · 7°–8° básico)
    course: null,               // 1..8 (curso elegido)
    premium: false,             // «BioMaster Completo» (compra única)
    adult7: false,              // un adulto activó el mundo «Crecer y cambiar»
    settings: { sound: true, haptics: true, big: false },
    best: {},                   // "mundo:nivel" -> { score, stars }
    fichas: {},                 // id de ficha -> { n: aciertos, first: fecha }
    oa: {},                     // "5-OA2" -> { r: aciertos, t: intentos }
    medals: {},                 // id medalla -> fecha
    played: {},                 // mundo -> true
    sampled: {},                // mundo de pago -> true (ya usó la prueba gratis)
    seen: {},                   // "mundo:nivel" -> [ids recientes]
    stats: { rounds: 0, answered: 0, correct: 0, bestStreak: 0, perfect: 0, nohint: 0 },
    daily: { last: null, streak: 0, best: 0, done: {} },
    tut: { tap: false, order: false, sort: false, match: false }, // explicaciones que ya se mostraron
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
      const raw = localStorage.getItem(KEY);
      return raw ? merge(DEFAULTS(), JSON.parse(raw)) : DEFAULTS();
    } catch (e) {
      return DEFAULTS();
    }
  }
  GX.state = load();
  let saveTimer = 0;
  GX.save = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(GX.state)); } catch (e) { /* sin almacenamiento */ }
    }, 120);
  };
  GX.resetProgress = () => {
    // La compra no es "progreso": se conserva siempre.
    const keep = { level: GX.state.level, course: GX.state.course, settings: GX.state.settings, premium: GX.state.premium, adult7: GX.state.adult7 };
    GX.state = Object.assign(DEFAULTS(), keep);
    GX.save();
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
    // trazo bien hecho: un «clic» brillante
    snap: () => { tone(660, 0, 0.07, { type: "triangle", vol: 0.1 }); tone(990, 0.06, 0.16, { type: "triangle", vol: 0.1 }); },
    // trazo fallido: suave, sin regaño
    miss: () => tone(260, 0, 0.14, { type: "sine", vol: 0.08, slide: 0.8 }),
    stamp: () => { tone(140, 0, 0.12, { type: "square", vol: 0.09, slide: 0.6 }); tone(1175, 0.1, 0.3, { type: "triangle", vol: 0.09 }); },
  };
  GX.sfx = (name, arg) => {
    if (!GX.state.settings.sound) return;
    try { SFX[name] && SFX[name](arg); } catch (e) { /* audio no disponible */ }
  };
  GX.unlockAudio = () => audio();

  /* ---------- Vibración ---------- */
  GX.buzz = (pattern) => {
    if (!GX.state.settings.haptics) return;
    try { navigator.vibrate && navigator.vibrate(pattern); } catch (e) { /* sin vibración */ }
  };

  /* ---------- Plugins nativos (Capacitor) ---------- */
  // Dentro de la app de Android los plugins de Capacitor se piden por nombre (esta app no usa empaquetador):
  // `npx cap sync` trae el código nativo y aquí solo se registra el acceso desde JavaScript.
  // En el navegador devuelve null.
  const plugCache = {};
  GX.nativePlugin = (name) => {
    try {
      const C = window.Capacitor;
      if (!C || !C.isNativePlatform || !C.isNativePlatform()) return null;
      if (plugCache[name]) return plugCache[name];
      let P = C.Plugins && C.Plugins[name];
      if (!P && C.registerPlugin && (!C.isPluginAvailable || C.isPluginAvailable(name))) P = C.registerPlugin(name);
      return (plugCache[name] = P || null);
    } catch (e) { return null; }
  };

  /* ---------- Acceso: gratis = mundos 1 y 2 y, desde 5°, un mundo del curso · «BioMaster Completo» = todos ---------- */
  GX.isPremium = () => !!GX.state.premium;
  GX.setPremium = (on) => { GX.state.premium = !!on; GX.save(); };
  // lv: nivel del jugador (por defecto el de su curso); se usa el nivel más cercano que tenga el mundo
  GX.worldOpen = (w, lv) => GX.isPremium() || (!!GX.worldById[w] && GX.freeAt(w, GX.nearLevel(w, lv || GX.state.level || 1)));
  // una ficha está abierta si su mundo es gratis en todos los cursos, o si es del nivel gratis del jugador
  GX.fichaOpen = (f) => {
    if (GX.isPremium() || GX.worldById[f.w].free) return true;
    const L = GX.nearLevel(f.w, GX.state.level || 1);
    return GX.freeAt(f.w, L) && f.lvs.includes(L);
  };
  // el mundo «Crecer y cambiar» además necesita que una persona adulta lo active en Ajustes
  GX.worldGated = (w) => !!(GX.worldById[w] && GX.worldById[w].adult && !GX.state.adult7);
  GX.setAdult7 = (on) => { GX.state.adult7 = !!on; GX.save(); };

  /* ---------- Cuaderno de fichas ---------- */
  GX.collected = (id) => !!GX.state.fichas[id];
  GX.fichaCount = () => Object.keys(GX.state.fichas).filter((k) => GX.FICHAS[k]).length;
  // fichas a las que se puede llegar con lo que hay abierto (para el avance del cuaderno)
  // cuántas de las fichas abiertas ya se guardaron (la misma cuenta que el total de arriba)
  GX.fichaGot = () => Object.values(GX.FICHAS).filter((f) => GX.fichaOpen(f) && !GX.worldGated(f.w) && GX.collected(f.id)).length;
  GX.fichaTotal = (openOnly = true) => Object.values(GX.FICHAS).filter((f) => !openOnly || (GX.fichaOpen(f) && !GX.worldGated(f.w))).length;
  // Guarda una ficha. Devuelve "new" la primera vez y "again" las siguientes
  GX.collect = (id) => {
    if (!GX.FICHAS[id]) return false;
    const st = GX.state.fichas;
    if (st[id]) { st[id].n++; return "again"; }
    st[id] = { n: 1, first: GX.today() };
    return "new";
  };
  // avance por objetivo de aprendizaje
  GX.noteOA = (code, ok) => {
    if (!code) return;
    const o = GX.state.oa[code] || (GX.state.oa[code] = { r: 0, t: 0 });
    o.t++; if (ok) o.r++;
  };

  /* ---------- Estrellas ---------- */
  GX.totalStars = () => Object.values(GX.state.best).reduce((s, v) => s + (v.stars || 0), 0);
  GX.starsFor = (world, lv) => (GX.state.best[`${world}:${lv}`] || {}).stars || 0;
})();
