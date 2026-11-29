/* =========================================================
   CalcuMaster · núcleo: utilidades, guardado, sonido, vibración y acceso
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  /* ---------- Utilidades ---------- */
  GX.$ = (s, r = document) => r.querySelector(s);
  GX.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  GX.h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  GX.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  GX.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  GX.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  GX.today = () => ymd(new Date());
  GX.dayOffset = (s, n) => { const [y, m, d] = s.split("-").map(Number); return ymd(new Date(y, m - 1, d + n)); };
  GX.fmtPts = (n) => Math.round(n).toLocaleString("es-CL");
  GX.fmtTime = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

  /* ---------- Guardado (solo en el dispositivo) ---------- */
  const KEY = "calcumaster_v1";
  const DEFAULTS = () => ({
    v: 1,
    premium: false,
    settings: { sound: true, haptics: true, big: false },
    best: {},                     // juego -> { score, stars, correct }
    ladder: { round: 0, score: 0 },
    medals: {},                   // id -> fecha
    stats: { games: 0, points: 0, correct: 0, fast: 0, bestFast: 0, contraBest: 0, perfect: {}, duels: 0 },
    daily: { last: null, streak: 0, best: 0, done: {} },
    tut: {},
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
    try { const raw = globalThis.localStorage && localStorage.getItem(KEY); return raw ? merge(DEFAULTS(), JSON.parse(raw)) : DEFAULTS(); }
    catch (e) { return DEFAULTS(); }
  }
  GX.state = load();
  let saveTimer = 0;
  GX.save = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(GX.state)); } catch (e) { /* sin almacenamiento */ } }, 120);
  };
  GX.resetProgress = () => {
    const keep = { settings: GX.state.settings, premium: GX.state.premium };
    GX.state = Object.assign(DEFAULTS(), keep);
    GX.save();
  };

  /* ---------- Sonido (sintetizado, sin archivos) ---------- */
  let actx = null;
  function audio() {
    try {
      if (!actx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; actx = new C(); }
      if (actx.state === "suspended") actx.resume().catch(() => {});
      return actx;
    } catch (e) { return null; }
  }
  function tone(freq, start, dur, opt = {}) {
    const c = audio();
    if (!c) return;
    const { type = "sine", vol = 0.12, slide = 0 } = opt;
    const t0 = c.currentTime + start;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }
  const SFX = {
    tap: () => tone(820, 0, 0.05, { type: "triangle", vol: 0.06 }),
    key: () => tone(1000, 0, 0.035, { type: "square", vol: 0.03 }),
    ok: () => { tone(880, 0, 0.1, { type: "triangle" }); tone(1320, 0.08, 0.18, { type: "triangle", vol: 0.1 }); },
    fast: () => { [1320, 1760, 2349].forEach((f, i) => tone(f, i * 0.045, 0.14, { type: "square", vol: 0.035 })); },
    bad: () => { tone(260, 0, 0.18, { type: "sawtooth", vol: 0.06, slide: 0.7 }); },
    plus: () => tone(740, 0, 0.09, { type: "sine", vol: 0.09 }),
    minus: () => tone(440, 0, 0.09, { type: "sine", vol: 0.09 }),
    step: () => { tone(660, 0, 0.08, { type: "triangle", vol: 0.08 }); tone(990, 0.07, 0.12, { type: "triangle", vol: 0.08 }); },
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22, { type: "triangle", vol: 0.1 })); },
    medal: () => { [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, i * 0.07, 0.3, { vol: 0.07 })); },
    tick: () => tone(1500, 0, 0.03, { type: "square", vol: 0.025 }),
  };
  GX.sfx = (name, arg) => { if (!GX.state.settings.sound) return; try { SFX[name] && SFX[name](arg); } catch (e) { /* sin audio */ } };
  GX.unlockAudio = () => audio();
  GX.buzz = (p) => { if (!GX.state.settings.haptics) return; try { navigator.vibrate && navigator.vibrate(p); } catch (e) { /* sin vibración */ } };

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

  /* ---------- Acceso: gratis La Escalera hasta la ronda 10, Reto del 1 %, Contrarreloj y Reto del día ---------- */
  GX.FREE_LADDER = 10;
  GX.isPremium = () => !!GX.state.premium;
  GX.setPremium = (on) => { GX.state.premium = !!on; GX.save(); };

  /* ---------- Puntaje ---------- */
  GX.PTS = 100;          // respuesta correcta
  GX.FAST_PTS = 50;      // bonificación por responder en los primeros 5 segundos
  GX.FAST_MS = 5000;
  GX.LADDER_PTS = 10;    // La Escalera: por cada número calculado
})();
