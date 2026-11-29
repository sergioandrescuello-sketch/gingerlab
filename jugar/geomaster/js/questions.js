/* =========================================================
   GeoMaster · niveles, modos y generador de preguntas
   ========================================================= */
(function () {
  "use strict";
  const GM = window.GM;
  const esc = GM.esc;

  GM.LEVELS = {
    easy: { id: "easy", emoji: "🐣", name: "Peques", age: "7+", sub: "Países famosos y mucha ayuda", opts: 3, len: 10, tiers: ["easy"], mix: 1, color: "#ffc93c", bg: "#fff3cc" },
    medium: { id: "medium", emoji: "🧭", name: "Viajeros", age: "12+", sub: "Para quienes ya conocen el mapa", opts: 4, len: 15, tiers: ["medium", "easy"], mix: 0.7, color: "#38b6ff", bg: "#dff2ff" },
    hard: { id: "hard", emoji: "🏆", name: "Expertos", age: "40+", sub: "Países difíciles y trampas", opts: 4, len: 20, tiers: ["hard", "medium"], mix: 0.75, color: "#b46cf5", bg: "#f1e5ff" },
  };
  GM.LEVEL_ORDER = ["easy", "medium", "hard"];

  // Los 6 modos de preguntas
  GM.MODES = [
    { id: "globe", name: "Globo", c1: "#2f6bff", c2: "#2ec5ff", cd: "#1d4ccc" },
    { id: "find", name: "¿Dónde está?", c1: "#0fb37b", c2: "#3ddc97", cd: "#0a8a5e" },
    { id: "flags", name: "Banderas", c1: "#ff4d5e", c2: "#ff8a7a", cd: "#c92f40" },
    { id: "capitals", name: "Capitales", c1: "#8b5cf6", c2: "#6d6bff", cd: "#5d3dc9" },
    { id: "shapes", name: "Siluetas", c1: "#f0459b", c2: "#ff85c3", cd: "#b82a72" },
    { id: "notes", name: "Billetes", c1: "#f6a313", c2: "#ffcd3c", cd: "#b97806" },
  ];
  // Rompecabezas: solo para el nivel 🐣 (7+), no cuenta para el pasaporte
  GM.PUZZLE_MODE = { id: "puzzle", name: "Rompecabezas", c1: "#00a8c6", c2: "#38d6e8", cd: "#007f96", wide: true };
  GM.modesFor = (level) => (level === "easy" ? GM.MODES.concat([GM.PUZZLE_MODE]) : GM.MODES);
  GM.modeById = Object.fromEntries(GM.MODES.concat([GM.PUZZLE_MODE]).map((m) => [m.id, m]));

  // Billetes de países conocidos para los más chicos
  const EASY_NOTES = ["us", "mx", "gb", "ru", "eg", "pe", "uy", "ec", "tr", "ng", "cr", "gt", "hn", "ni", "ht"];

  /* ---------- Utilidades ---------- */
  const countryOpt = (c, withFlag = true) => ({ id: c.id, label: c.name, flag: withFlag ? c.flag : null });
  const byDistance = (t, list) => list.slice().sort((a, b) => GM.km(t, a) - GM.km(t, b));

  function lookalikes(t) {
    const out = [];
    for (const g of window.FLAG_LOOKALIKES || []) if (g.includes(t.id)) for (const id of g) if (id !== t.id && GM.byId[id] && !out.includes(GM.byId[id])) out.push(GM.byId[id]);
    return GM.shuffle(out);
  }

  // Opciones incorrectas según el nivel
  function distractors(t, k, level, { pool = GM.C, filter = null, avoid = [] } = {}) {
    let cands = pool.filter((c) => c.id !== t.id && !avoid.includes(c) && (!filter || filter(c)));
    if (level === "easy") {
      const easy = cands.filter((c) => c.tier === "easy");
      return GM.sample(easy.length >= k ? easy : cands, k);
    }
    if (level === "medium") {
      const friendly = cands.filter((c) => c.tier !== "hard" || c.cont === t.cont);
      const near = byDistance(t, friendly.length >= k ? friendly : cands).slice(0, 12);
      const picked = GM.sample(near, Math.max(1, k - 1));
      const rest = (friendly.length ? friendly : cands).filter((c) => !picked.includes(c));
      return picked.concat(GM.sample(rest, k - picked.length));
    }
    return GM.sample(byDistance(t, cands).slice(0, 7), k);
  }

  /* ---------- Generadores por modo ---------- */
  const Q = {};

  Q.globe = (t, level) => {
    const L = GM.LEVELS[level];
    const ds = distractors(t, L.opts - 1, level);
    return {
      mode: "globe", credit: "g", target: t, stage: { type: "globe", borders: level !== "hard" },
      prompt: "¿Qué país está marcado?",
      options: GM.shuffle([t, ...ds]).map((c) => countryOpt(c)), answer: t.id,
    };
  };

  Q.find = (t) => ({
    mode: "find", credit: "g", target: t, stage: { type: "find" },
    prompt: `Toca <img class="pflag" src="${t.flag}" alt=""><span class="hl">${esc(t.name)}</span>`,
    options: null, answer: t.id,
  });

  Q.flags = (t, level) => {
    const L = GM.LEVELS[level];
    let ds = [];
    if (level === "hard") ds = lookalikes(t).slice(0, L.opts - 1);
    if (ds.length < L.opts - 1) ds = ds.concat(distractors(t, L.opts - 1 - ds.length, level, { avoid: ds }));
    const pickFlag = GM.rand() < (level === "hard" ? 0.5 : 0.4);
    if (pickFlag) {
      return {
        mode: "flags", credit: "f", target: t, stage: { type: "country-globe" }, flagOptions: true,
        prompt: `¿Cuál es la bandera de <span class="hl">${esc(t.name)}</span>?`,
        options: GM.shuffle([t, ...ds]).map((c) => ({ id: c.id, img: c.flag, label: c.name })), answer: t.id,
      };
    }
    return {
      mode: "flags", credit: "f", target: t, stage: { type: "flag" },
      prompt: "¿De qué país es esta bandera?",
      options: GM.shuffle([t, ...ds]).map((c) => countryOpt(c, false)), answer: t.id,
    };
  };

  Q.capitals = (t, level, forceCountryToCapital) => {
    const L = GM.LEVELS[level];
    const ds = distractors(t, L.opts - 1, level, { filter: (c) => level === "easy" || !GM.capInName(c) });
    const capToCountry = !forceCountryToCapital && GM.rand() < 0.5;
    if (capToCountry) {
      return {
        mode: "capitals", credit: "c", target: t, stage: { type: "capital" },
        prompt: "¿De qué país es esta capital?",
        options: GM.shuffle([t, ...ds]).map((c) => countryOpt(c)), answer: t.id,
      };
    }
    return {
      mode: "capitals", credit: "c", target: t, stage: { type: "country" },
      prompt: `¿Cuál es la capital de <span class="hl">${esc(t.name)}</span>?`,
      options: GM.shuffle([t, ...ds]).map((c) => ({ id: c.id, label: c.capital, emoji: "🏛️" })), answer: t.id,
    };
  };

  Q.shapes = (t, level) => {
    const L = GM.LEVELS[level];
    const ds = distractors(t, L.opts - 1, level, { filter: (c) => c.area >= 2000 });
    return {
      mode: "shapes", target: t, stage: { type: "shape" },
      prompt: "¿Qué país tiene esta forma?",
      options: GM.shuffle([t, ...ds]).map((c) => countryOpt(c, level !== "hard")), answer: t.id,
    };
  };

  Q.notes = (t, level) => {
    const L = GM.LEVELS[level];
    const n = GM.noteById[t.id];
    let note = { img: n.imagePath, back: n.imagePathBack, den: n.denomination, cur: n.currency, fact: n.funFact, issuer: n.issuer };
    if (level === "hard" && n.imagePathHard) {
      note.img = n.imagePathHard;
      note.back = null; // el reverso podría mostrar el nombre del país
    } else if (n.alternates && n.alternates.length && GM.rand() < 0.4) {
      const a = GM.pick(n.alternates);
      note = { img: a.imagePath, back: a.imagePathBack, den: a.denomination, cur: a.currency, fact: a.funFact, issuer: a.issuer };
    }
    const pool = GM.N.map((x) => x.c);
    const ds = distractors(t, L.opts - 1, level, { pool });
    return {
      mode: "notes", credit: "m", target: t, note, stage: { type: "note" },
      prompt: "¿De qué país es este billete?",
      options: GM.shuffle([t, ...ds]).map((c) => countryOpt(c, level !== "hard")), answer: t.id,
    };
  };

  /* ---------- Trivia ---------- */
  const T = {};
  const TRIVIA_OK = {
    continent: (c) => !c.contAlt,
    bigger: (c) => c.area >= 20000,
    neighbor: (c) => c.nb.length > 0,
    landlocked: (c) => c.landlocked === 1,
    currency: (c) => !!GM.noteById[c.id],
    dir: () => true,
    capital: (c) => !GM.capInName(c),
  };
  const TRIVIA_W = {
    easy: [["continent", 0.6], ["bigger", 0.4]],
    medium: [["continent", 0.22], ["bigger", 0.2], ["neighbor", 0.24], ["dir", 0.16], ["capital", 0.18]],
    hard: [["neighbor", 0.28], ["landlocked", 0.18], ["currency", 0.16], ["bigger", 0.16], ["dir", 0.22]],
  };

  T.continent = (t, level) => {
    const k = GM.LEVELS[level].opts - 1;
    const others = GM.sample(Object.keys(GM.CONT).filter((x) => x !== t.cont), k);
    return {
      kind: "continent", target: t, stage: { type: "country" },
      prompt: `¿En qué continente está <span class="hl">${esc(t.name)}</span>?`,
      options: GM.shuffle([t.cont, ...others]).map((x) => ({ id: x, label: GM.CONT[x].name, emoji: GM.CONT[x].emoji })), answer: t.cont,
    };
  };

  T.bigger = (t, level, pool) => {
    const [lo, hi] = level === "hard" ? [1.3, 3] : level === "medium" ? [1.6, 8] : [2, 40];
    const cands = pool.filter((c) => {
      if (c.id === t.id || c.area < 20000) return false;
      const r = Math.max(c.area, t.area) / Math.min(c.area, t.area);
      return r >= lo && r <= hi;
    });
    if (!cands.length) return null;
    const same = cands.filter((c) => c.cont === t.cont);
    const o = GM.pick(same.length ? same : cands);
    const big = t.area > o.area ? t : o;
    return {
      kind: "bigger", target: big, other: big === t ? o : t, stage: { type: "vs", a: t, b: o }, twoOptions: true,
      prompt: "¿Cuál es más grande?",
      options: [t, o].map((c) => countryOpt(c)), answer: big.id,
    };
  };

  T.neighbor = (t, level) => {
    const nbs = t.nb.map((id) => GM.byId[id]).filter(Boolean);
    if (!nbs.length) return null;
    const correct = GM.pick(nbs);
    const excl = new Set([t.id, ...t.nb, ...t.near]);
    let cands = GM.C.filter((c) => !excl.has(c.id));
    if (level !== "hard") cands = cands.filter((c) => c.tier !== "hard" || c.cont === t.cont);
    const ds = GM.sample(byDistance(t, cands).slice(0, level === "hard" ? 6 : 12), GM.LEVELS[level].opts - 1);
    return {
      kind: "neighbor", target: t, stage: { type: "country-globe" },
      prompt: `¿Cuál de estos países limita con <span class="hl">${esc(t.name)}</span>?`,
      options: GM.shuffle([correct, ...ds]).map((c) => countryOpt(c)), answer: correct.id,
    };
  };

  T.landlocked = (t, level) => {
    if (t.landlocked !== 1) return null;
    const coastal = GM.C.filter((c) => c.landlocked === undefined && c.geo);
    const ds = GM.sample(byDistance(t, coastal).slice(0, level === "hard" ? 6 : 10), GM.LEVELS[level].opts - 1);
    return {
      kind: "landlocked", target: t, stage: { type: "icon", emoji: "🏖️", strike: true, sub: "Sin costa" },
      prompt: "¿Cuál de estos países no tiene costa?",
      options: GM.shuffle([t, ...ds]).map((c) => countryOpt(c)), answer: t.id,
    };
  };

  T.currency = (t, level) => {
    const n = GM.noteById[t.id];
    if (!n) return null;
    const others = GM.N.filter((x) => x.c.id !== t.id && x.currency !== n.currency).sort((a, b) => GM.km(t, a.c) - GM.km(t, b.c));
    const uniq = [];
    for (const x of others) if (!uniq.some((u) => u.currency === x.currency)) uniq.push(x);
    const ds = GM.sample(uniq.slice(0, 7), GM.LEVELS[level].opts - 1);
    return {
      kind: "currency", target: t, stage: { type: "country" },
      prompt: `¿Cuál es la moneda de <span class="hl">${esc(t.name)}</span>?`,
      options: GM.shuffle([n, ...ds]).map((x) => ({ id: x.c.id, label: x.currency, emoji: "💰" })), answer: t.id,
    };
  };

  T.dir = (t, level, pool) => {
    const k = GM.LEVELS[level].opts - 1;
    const south = GM.rand() < 0.5;
    const cands = pool.filter((c) => c.id !== t.id && (south ? c.latMin > t.latMax + 1 : c.latMax < t.latMin - 1));
    if (cands.length < k) return null;
    const ds = GM.sample(byDistance(t, cands).slice(0, level === "hard" ? 6 : 12), k);
    const word = south ? "sur" : "norte";
    return {
      kind: "dir", target: t, stage: { type: "icon", emoji: "🧭", sub: south ? "⬇ Sur" : "⬆ Norte" },
      prompt: `¿Cuál está más al <span class="hl">${word}</span>?`,
      options: GM.shuffle([t, ...ds]).map((c) => countryOpt(c)), answer: t.id,
    };
  };

  T.capital = (t, level) => {
    const q = Q.capitals(t, level, true);
    q.kind = "capital";
    q.credit = null; // la capital del pasaporte solo se gana en el modo Capitales
    return q;
  };

  function weighted(list) {
    const total = list.reduce((s, [, w]) => s + w, 0);
    let r = GM.rand() * total;
    for (const [k, w] of list) { if ((r -= w) <= 0) return k; }
    return list[list.length - 1][0];
  }

  function triviaOne(level, pool, used, seen) {
    for (let tries = 0; tries < 12; tries++) {
      const type = weighted(TRIVIA_W[level]);
      let cands = pool.filter((c) => !used.has(c.id) && TRIVIA_OK[type](c));
      if (type === "landlocked" || type === "currency") cands = GM.C.filter((c) => GM.access(c) && !used.has(c.id) && TRIVIA_OK[type](c) && GM.LEVELS[level].tiers.concat(level === "hard" ? ["easy"] : []).includes(c.tier));
      const fresh = GM.shuffle(cands.filter((c) => !seen.has(c.id)));
      const order = fresh.concat(GM.shuffle(cands.filter((c) => seen.has(c.id))));
      for (const c of order.slice(0, 8)) {
        const q = T[type](c, level, pool);
        if (q) { q.mode = "trivia"; q.kind = q.kind || type; return q; }
      }
    }
    return null;
  }

  // Acceso para pruebas y capturas
  GM.Q = Q;
  GM.T = T;

  /* ---------- Rondas ---------- */
  const seenKey = (mode, level) => `${mode}:${level}`;
  GM.markSeen = (mode, level, id, poolSize) => {
    const k = seenKey(mode, level);
    const list = GM.state.seen[k] || (GM.state.seen[k] = []);
    if (!list.includes(id)) list.push(id);
    if (poolSize && list.length >= poolSize) GM.state.seen[k] = [];
  };

  GM.poolFor = (mode, level) => {
    const L = GM.LEVELS[level];
    let pool = GM.C.filter((c) => L.tiers.includes(c.tier));
    if (mode === "globe" || mode === "find") pool = pool.filter((c) => c.geo);
    if (mode === "shapes") pool = pool.filter((c) => c.area >= 2000);
    if (mode === "capitals" && level !== "easy") pool = pool.filter((c) => !GM.capInName(c));
    if (mode === "notes") {
      pool = GM.N.map((n) => n.c);
      if (level === "easy") pool = pool.filter((c) => EASY_NOTES.includes(c.id));
    }
    // Versión gratis: solo se pregunta por países de América (las opciones incorrectas pueden ser de cualquier lugar)
    return pool.filter(GM.access);
  };

  function pickTargets(pool, n, mode, level) {
    const L = GM.LEVELS[level];
    const seen = new Set(GM.state.seen[seenKey(mode, level)] || []);
    const order = (list) => GM.shuffle(list.filter((c) => !seen.has(c.id))).concat(GM.shuffle(list.filter((c) => seen.has(c.id))));
    const prim = pool.filter((c) => c.tier === L.tiers[0]);
    const sec = pool.filter((c) => c.tier !== L.tiers[0]);
    const nPrim = sec.length && prim.length ? Math.round(n * L.mix) : n;
    let out = order(prim.length ? prim : pool).slice(0, nPrim);
    out = out.concat(order(sec.filter((c) => !out.includes(c))).slice(0, n - out.length));
    if (out.length < n) out = out.concat(order(pool.filter((c) => !out.includes(c))).slice(0, n - out.length));
    return GM.shuffle(out);
  }

  GM.buildRound = (mode, level) => {
    const L = GM.LEVELS[level];
    const pool = GM.poolFor(mode, level);
    return pickTargets(pool, Math.min(L.len, pool.length), mode, level).map((t) => Q[mode](t, level));
  };

  // Desafío del día: 10 preguntas, iguales para todos ese día y nivel.
  // Trae los 6 modos al menos una vez y, además, 1 o 2 preguntas de trivia (según el día).
  GM.buildDaily = (level, date = GM.today()) =>
    GM.withSeed(GM.hash(`geomaster:${date}:${level}`), () => {
      const nTrivia = GM.rand() < 0.5 ? 1 : 2;
      const core = GM.MODES.map((m) => m.id);
      const extras = GM.sample(["globe", "flags", "capitals", "find", "flags", "notes", "globe", "shapes"], 10 - nTrivia - core.length);
      const plan = GM.shuffle([...core, ...extras, ...Array(nTrivia).fill("trivia")]);
      const used = new Set();
      const out = [];
      const addMode = (mode) => {
        const pool = GM.poolFor(mode, level).filter((c) => !used.has(c.id));
        const t = GM.pick(pool);
        if (!t) return false;
        used.add(t.id);
        out.push(Q[mode](t, level));
        return true;
      };
      let missing = 0;
      for (const mode of plan) {
        if (mode === "trivia") {
          const q = triviaOne(level, GM.poolFor("trivia", level), used, new Set());
          if (q) { used.add(q.target.id); if (q.other) used.add(q.other.id); out.push(q); } else missing++;
          continue;
        }
        if (!addMode(mode)) missing++;
      }
      // si alguna pregunta no se pudo armar, se completa con modos comunes
      for (let i = 0; missing > 0 && i < 20; i++) if (addMode(GM.pick(["globe", "flags", "capitals", "find"]))) missing--;
      return out;
    });
})();
