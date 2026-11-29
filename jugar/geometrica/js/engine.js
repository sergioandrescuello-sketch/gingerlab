/* =========================================================
   GeoMétrica · motor de problemas: niveles, mundos, familias, opciones y rondas
   Sin DOM: se usa en el navegador y en las pruebas (Node).
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  /* ---------- Niveles (por edad) ---------- */
  GX.LEVELS = {
    1: { id: 1, key: "easy", name: "Exploradores", age: "7+", emoji: "🐣", sub: "Ángulos y figuras sencillas", bg: "#dff7e8", color: "#22a559" },
    2: { id: 2, key: "medium", name: "Aventureros", age: "11+", emoji: "🧭", sub: "Triángulos, áreas y Pitágoras", bg: "#dcefff", color: "#2a8ee0" },
    3: { id: 3, key: "hard", name: "Maestros", age: "16+", emoji: "🎓", sub: "Teoremas y trazos ingeniosos", bg: "#efe2ff", color: "#8a4fe0" },
  };
  GX.LEVEL_ORDER = [1, 2, 3];

  /* ---------- Mundos ---------- */
  GX.WORLDS = [
    { id: 1, key: "angulos", name: "Ángulos", emoji: "📐", c1: "#38c8ff", c2: "#2b6fe6", cd: "#1c4aa8", free: true },
    { id: 2, key: "triangulos", name: "Triángulos", emoji: "🔺", c1: "#3ddc97", c2: "#12a07a", cd: "#0a735a", free: true },
    { id: 3, key: "poligonos", name: "Polígonos", emoji: "🔷", c1: "#b78bff", c2: "#7a4be8", cd: "#4f2fb0", free: false },
    { id: 4, key: "areas", name: "Áreas", emoji: "🟧", c1: "#ffb44d", c2: "#ff6f5b", cd: "#c24630", free: false },
    { id: 5, key: "pitagoras", name: "Pitágoras", emoji: "📏", c1: "#ffe066", c2: "#f0a91c", cd: "#a8700a", free: false },
    { id: 6, key: "circulos", name: "Círculos", emoji: "⭕", c1: "#ff8fb1", c2: "#e0457a", cd: "#a02a56", free: false },
  ];
  GX.worldById = Object.fromEntries(GX.WORLDS.map((w) => [w.id, w]));

  /* ---------- Registro de familias y teoremas ---------- */
  GX.families = [];
  GX.THEOREMS = {};
  GX.defFamily = (def) => { def.levels = def.levels || [1, 2, 3]; def.weight = def.weight || 1; def.diff = def.diff || 1; GX.families.push(def); return def; };
  GX.defTheorem = (key, t) => { GX.THEOREMS[key] = Object.assign({ key }, t); };
  GX.familyById = (id) => GX.families.find((f) => f.id === id);

  /* ---------- Formatos ---------- */
  GX.num = (n) => String(n).replace(".", ",");
  GX.F = {
    deg: (v) => v + "°",
    cm: (v) => GX.num(v) + " cm",
    cm2: (v) => GX.num(v) + " cm²",
    m: (v) => GX.num(v) + " m",
    m2: (v) => GX.num(v) + " m²",
    pi: (v) => (v === 1 ? "π" : v + "π"),
    pi2: (v) => (v === 1 ? "π cm²" : v + "π cm²"),
    pic: (v) => (v === 1 ? "π cm" : v + "π cm"),
    n: (v) => GX.num(v),
    x: (v) => "x = " + GX.num(v),
  };

  /* ---------- Opciones de respuesta ---------- */
  // extras: errores típicos (números); step: separación de los "vecinos"; se devuelven 4 opciones distintas
  GX.makeOptions = (r, answer, { extras = [], step = 5, min = 1, max = Infinity, fmt = GX.F.n, count = 4 } = {}) => {
    const ok = (v) => Number.isFinite(v) && v >= min && v <= max && v !== answer && Number.isInteger(v);
    const pool = [];
    const addV = (v) => { if (ok(v) && !pool.includes(v)) pool.push(v); };
    const want = count - 1;
    const ex = r.shuffle([...new Set(extras)].filter(ok));
    ex.slice(0, Math.min(2, want)).forEach(addV);
    for (let k = 1; k < 60 && pool.length < want; k++) {
      for (const sg of r.shuffle([1, -1])) { if (pool.length < want) addV(answer + sg * step * k); }
    }
    for (const v of ex) if (pool.length < want) addV(v);
    for (let k = 1; k < 200 && pool.length < want; k++) { addV(answer + k); addV(answer - k); }
    const all = r.shuffle([answer, ...pool.slice(0, want)]);
    return all.map((v) => ({ value: v, label: fmt(v) }));
  };
  // opciones de texto (p. ej. «Agudo», «Recto»…): se muestran en el orden dado (o barajadas)
  GX.makeChoices = (r, answer, labels, { shuffle = true } = {}) => {
    const arr = shuffle ? r.shuffle(labels) : labels;
    return arr.map((l) => ({ value: l, label: l }));
  };

  /* ---------- Finalizar un problema creado por una familia ---------- */
  GX.finish = (def, p, r, lv) => {
    p.fam = def.id; p.world = def.world; p.lv = lv;
    p.theorem = p.theorem || def.theorem;
    p.diff = p.diff || def.diff;
    if (!p.options) {
      p.options = GX.makeOptions(r, p.answer, { extras: p.extras || [], step: p.step || 5, min: p.min === undefined ? 1 : p.min, max: p.max === undefined ? Infinity : p.max, fmt: p.fmt || GX.F.n });
    }
    p.answerLabel = (p.options.find((o) => o.value === p.answer) || {}).label;
    p.aux = p.aux ? [].concat(p.aux) : null; // trazos que el jugador puede dibujar (ver construct.js)
    p.steps = p.steps || [];
    p.key = def.id + "|" + (p.key || p.answer);
    return p;
  };

  // genera un problema de una familia (reintenta si la familia lanza "no_valido")
  GX.make = (def, r, lv) => {
    for (let i = 0; i < 40; i++) {
      try {
        const p = def.gen(r, lv);
        if (p) return GX.finish(def, p, r, lv);
      } catch (e) { if (e !== "no_valido") throw e; }
    }
    throw new Error("la familia " + def.id + " no produjo un problema válido");
  };

  // como make(), pero devuelve null en vez de lanzar (una ronda nunca debe romperse por un problema)
  const safeMake = (def, r, lv) => { try { return GX.make(def, r, lv); } catch (e) { return null; } };

  /* ---------- Rondas ---------- */
  GX.familiesFor = (world, lv) => GX.families.filter((f) => f.world === world && f.levels.includes(lv));

  // seen: arreglo de claves recientes (se actualiza); devuelve la lista de problemas ordenada de fácil a difícil
  GX.buildRound = ({ world, lv, n = 8, seed, seen = [], worlds = null } = {}) => {
    const r = GX.rng(seed);
    const pool = worlds ? worlds.flatMap((w) => GX.familiesFor(w, lv)) : GX.familiesFor(world, lv);
    if (!pool.length) return [];
    const counts = {}, keys = new Set(), out = [];
    let guard = 0;
    while (out.length < n && guard++ < n * 60) {
      const f = r.weighted(pool.map((d) => [d, d.weight / (1 + 2.2 * (counts[d.id] || 0))]));
      const p = safeMake(f, r, lv);
      if (!p || keys.has(p.key) || (guard < n * 40 && seen.includes(p.key))) continue;
      keys.add(p.key); counts[f.id] = (counts[f.id] || 0) + 1;
      out.push(p);
    }
    // fáciles primero, con un poco de desorden
    const order = out.map((p, i) => ({ p, k: p.diff + r.float(0, 1.4) + i * 0.001 })).sort((a, b) => a.k - b.k).map((o) => o.p);
    return order;
  };

  // Desafío del día: 10 problemas iguales para todos (por fecha y nivel), un poco de cada mundo
  GX.buildDaily = ({ lv, date, premium = false, n = 10 } = {}) => {
    const r = GX.rng("daily|" + date + "|" + lv);
    const worlds = GX.WORLDS.filter((w) => premium || w.free).map((w) => w.id);
    const out = [], keys = new Set();
    let i = 0, guard = 0;
    while (out.length < n && guard++ < n * 40) {
      const w = worlds[i % worlds.length]; i++;
      const pool = GX.familiesFor(w, lv);
      if (!pool.length) continue;
      const f = r.pick(pool);
      const p = safeMake(f, r, lv);
      if (!p) { i--; continue; }
      if (keys.has(p.key)) { i--; continue; }
      keys.add(p.key); out.push(p);
    }
    return out;
  };

  /* ---------- Ayudas para las familias ---------- */
  // ángulo "bonito": múltiplo de step según el nivel (1 y 2: de 5 en 5; 3: cualquier entero)
  GX.pickAngle = (r, lv, lo, hi, avoid = []) => {
    for (let i = 0; i < 80; i++) {
      const v = lv >= 3 && r.chance(0.7) ? r.int(lo, hi) : r.step(lo, hi, lv === 1 ? 10 : 5);
      if (!avoid.includes(v)) return v;
    }
    return lo;
  };
  GX.invalid = () => { throw "no_valido"; };
})();
