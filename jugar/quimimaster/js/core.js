/* =========================================================
   QuimiMaster · núcleo: utilidades, guardado, sonido, vibración, acceso y cartas
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  /* ---------- Utilidades ---------- */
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
  const KEY = "quimimaster_v1";
  const DEFAULTS = () => ({
    v: 1,
    level: null,                 // 1 Aprendiz · 2 Explorador · 3 Maestro
    premium: false,              // «QuimiMaster Completo» (compra única)
    settings: { sound: true, haptics: true, big: false },
    cards: {},                   // Z -> { n: aciertos, first: fecha }
    best: {},                    // "juego:nivel" -> { score, stars }
    chain: {},                   // nivel -> { reach: hasta dónde llegó desde el 1, time: ms de la tabla completa, done }
    medals: {},                  // id -> fecha
    stats: { games: 0, correct: 0, flashBest: 0, memoGood: 0, gapPerfect: 0, detClean: 0, blankClean: 0 },
    tricky: {},                  // Z de símbolos «traicioneros» acertados en la Gran Cadena
    daily: { last: null, streak: 0, best: 0, done: {} },
    tut: {},                     // explicaciones que ya se mostraron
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
      const raw = globalThis.localStorage && localStorage.getItem(KEY);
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
    // la compra no es «progreso»: se conserva siempre
    const keep = { level: GX.state.level, settings: GX.state.settings, premium: GX.state.premium };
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
    key: () => tone(900, 0, 0.04, { type: "triangle", vol: 0.05 }),
    ok: () => { tone(784, 0, 0.12, { type: "triangle" }); tone(1047, 0.09, 0.12, { type: "triangle" }); tone(1568, 0.18, 0.28, { type: "triangle", vol: 0.11 }); },
    tick: () => { tone(1175, 0, 0.07, { type: "triangle", vol: 0.09 }); tone(1568, 0.05, 0.1, { type: "triangle", vol: 0.07 }); },
    bad: () => { tone(300, 0, 0.16, { type: "triangle", vol: 0.12, slide: 0.75 }); tone(220, 0.14, 0.24, { type: "sine", vol: 0.12, slide: 0.8 }); },
    star: (i = 0) => { const f = 880 * Math.pow(1.26, i); tone(f, 0, 0.2, { vol: 0.13 }); tone(f * 2, 0.03, 0.22, { vol: 0.05 }); },
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.24, { type: "triangle", vol: 0.12 })); tone(1568, 0.48, 0.6, { vol: 0.08 }); },
    medal: () => { [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, i * 0.07, 0.32, { vol: 0.08 })); },
    pop: () => tone(480, 0, 0.09, { vol: 0.1, slide: 1.9 }),
    hint: () => { tone(1200, 0, 0.1, { vol: 0.07 }); tone(1500, 0.08, 0.14, { vol: 0.06 }); },
    snap: () => { tone(660, 0, 0.07, { type: "triangle", vol: 0.1 }); tone(990, 0.06, 0.16, { type: "triangle", vol: 0.1 }); },
    miss: () => tone(260, 0, 0.14, { type: "sine", vol: 0.08, slide: 0.8 }),
    period: () => { [659, 784, 988, 1319].forEach((f, i) => tone(f, i * 0.08, 0.2, { type: "triangle", vol: 0.1 })); },
    tricky: () => { [1319, 1760, 2349].forEach((f, i) => tone(f, i * 0.05, 0.18, { type: "square", vol: 0.04 })); },
    hurry: () => tone(520, 0, 0.05, { type: "square", vol: 0.04 }),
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

  /* ---------- Acceso: gratis = nivel Aprendiz y la Gran Cadena hasta el 18 ---------- */
  GX.FREE_CHAIN = 18;
  GX.isPremium = () => !!GX.state.premium;
  GX.setPremium = (on) => { GX.state.premium = !!on; GX.save(); };
  GX.levelOpen = (lv) => GX.isPremium() || !!(GX.LEVELS[lv] && GX.LEVELS[lv].free);
  GX.level = () => GX.state.level || 1;

  /* ---------- Cartas coleccionables (una por elemento) ---------- */
  GX.CARD_TIERS = [{ n: 1, name: "Bronce", c: "#e0a36b" }, { n: 5, name: "Plata", c: "#dfe7ee" }, { n: 15, name: "Oro", c: "#ffd43b" }];
  GX.cardTier = (z) => {
    const c = GX.state.cards[z];
    if (!c) return -1;
    let t = 0;
    GX.CARD_TIERS.forEach((x, i) => { if (c.n >= x.n) t = i; });
    return t;
  };
  // Suma un acierto a la carta. Devuelve "new" la primera vez, "up" si sube de categoría
  GX.collect = (z) => {
    if (!GX.EL[z]) return false;
    const st = GX.state.cards;
    const before = GX.cardTier(z);
    if (st[z]) st[z].n++;
    else st[z] = { n: 1, first: GX.today() };
    const after = GX.cardTier(z);
    return before < 0 ? "new" : after > before ? "up" : "again";
  };
  GX.cardCount = () => Object.keys(GX.state.cards).filter((k) => GX.EL[k]).length;

  /* ---------- Estrellas ---------- */
  GX.totalStars = () => Object.values(GX.state.best).reduce((s, v) => s + (v.stars || 0), 0);
  GX.starsFor = (game, lv) => (GX.state.best[`${game}:${lv}`] || {}).stars || 0;
})();
