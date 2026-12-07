/* =========================================================
   BioMaster · motor de retos: reserva de retos por mundo y nivel, variantes de las fichas y rondas
   Sin DOM: se usa en el navegador y en las pruebas (Node).
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  GX.cap = cap;
  // «El diafragma: es un músculo…» (minúscula después de los dos puntos)
  const lower1 = (s) => (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
  const heavy = new Set(["order", "sort", "match"]);

  /* ---------- Variantes que se generan desde cada ficha ---------- */
  const variantsOf = (f, lv) => {
    const v = GX.isPred(f) ? [] : ["fn"]; // las fichas pred/risk no llevan «¿para qué sirve?»
    if (f.sc) v.push("tap", "name");
    if (lv >= 2) v.push("who");
    return f.vars ? v.filter((x) => f.vars.includes(x)) : v;
  };

  // reserva de «definiciones» de un mundo y nivel: retos escritos + variantes de fichas
  GX.poolFor = (w, lv) => {
    const out = [];
    for (const it of GX.ITEMS) if (it.w === w && it.lv === lv) out.push({ key: it.id, src: "item", k: it.k, item: it, d: it.d || (heavy.has(it.k) ? 2 : 1) });
    for (const f of GX.fichasOf(w, lv)) {
      for (const v of variantsOf(f, lv)) out.push({ key: `f:${f.id}:${v}`, src: "ficha", k: v === "fn" || v === "who" ? "mc" : v, v, f, d: v === "tap" ? 1 : v === "name" ? 1.4 : v === "fn" ? 1.5 : 2 });
    }
    return out;
  };
  GX.retoCount = (w, lv) => GX.poolFor(w, lv).length;

  /* ---------- Opciones ---------- */
  const mkOpts = (r, answer, wrong, count) => {
    const w = r.shuffle([...new Set(wrong)].filter((x) => x !== answer)).slice(0, count - 1);
    return r.shuffle([answer, ...w]).map((l) => ({ value: l, label: l }));
  };
  const nOpts = (lv) => (lv === 1 ? 3 : 4);

  // otras fichas «parecidas» para usar de distractores: mismo mundo y nivel primero; luego el mismo nivel de otros mundos
  const decoys = (r, f, lv, filter = () => true) => {
    const bad = new Set([f.id, ...(f.conf || [])]);
    const ok = (g) => !bad.has(g.id) && !(g.conf || []).includes(f.id) && g.fn !== f.fn && GX.grpOf(g) === GX.grpOf(f) && filter(g);
    const same = r.shuffle(Object.values(GX.FICHAS).filter((g) => ok(g) && g.w === f.w && g.lvs.includes(lv)));
    const lvl = r.shuffle(Object.values(GX.FICHAS).filter((g) => ok(g) && g.w !== f.w && g.lvs.includes(lv)));
    const any = r.shuffle(Object.values(GX.FICHAS).filter((g) => ok(g) && !same.includes(g) && !lvl.includes(g)));
    return [...same, ...lvl, ...any];
  };

  /* ---------- Realizar una definición en un reto listo para jugar ---------- */
  GX.realize = (def, r, lv) => {
    if (def.src === "ficha") return realizeFicha(def, r, lv);
    const it = def.item;
    const p = { key: def.key, id: it.id, k: it.k, w: it.w, lv: it.lv, oa: it.oa, fi: it.fi || [], prompt: it.q, em: it.em || "", expl: it.e || "", hint: it.h || "", d: def.d };
    switch (it.k) {
      case "mc": {
        p.options = mkOpts(r, it.a, it.x, nOpts(lv)); p.answer = it.a; p.answerLabel = it.a; break;
      }
      case "tf": {
        p.options = [{ value: true, label: "✔ Verdadero" }, { value: false, label: "✘ Falso" }];
        p.answer = !!it.a; p.answerLabel = it.a ? "Verdadero" : "Falso"; p.tf = true; break;
      }
      case "tap": {
        const sc = GX.SCENES[it.sc];
        p.sc = it.sc; p.t = it.t; p.answer = it.t; p.answerLabel = sc.parts[it.t].name;
        p.prompt = it.q || `Toca: ${p.answerLabel}`; break;
      }
      case "order": {
        p.steps = it.steps.slice();
        let chips;
        for (let i = 0; i < 20; i++) { chips = r.shuffle(it.steps.map((s, i2) => ({ i: i2, label: s }))); if (chips.some((c, i3) => c.i !== i3)) break; }
        p.chips = chips; p.answerLabel = "En ese orden"; break;
      }
      case "sort": {
        p.bins = it.bins.slice();
        p.cards = r.shuffle(it.items.map(([label, bin, em]) => ({ label, bin, em: em || "" })));
        p.answerLabel = "Cada cosa en su grupo"; break;
      }
      case "match": {
        const n = Math.min(it.n || 4, it.pairs.length);
        const pairs = n < it.pairs.length ? r.sample(it.pairs, n) : it.pairs.slice();
        const right = [];
        for (let i = 0; i < 20; i++) { const s = r.shuffle(pairs.map((pp, i2) => ({ i: i2, label: pp[1] }))); right.splice(0, right.length, ...s); if (right.some((c, i3) => c.i !== i3) || pairs.length < 2) break; }
        p.left = pairs.map((pp, i2) => ({ i: i2, label: pp[0] })); p.right = right; p.answerLabel = "Todas unidas"; break;
      }
      default: throw new Error("tipo de reto desconocido: " + it.k);
    }
    return p;
  };

  function realizeFicha(def, r, lv) {
    const f = def.f, v = def.v;
    const base = { key: def.key, id: def.key, w: f.w, lv, oa: f.oa, fi: [f.id], d: def.d, v, hint: f.risk ? "Piensa en cómo afecta a la salud." : GX.isPred(f) ? "Recuerda sus características." : GX.fichaLine(f), expl: `${cap(GX.fichaWith(f))}: ${lower1(f.more)}`, tip: f.tip || "" };
    const n = nOpts(lv);
    if (v === "fn") {
      const wrong = decoys(r, f, lv).slice(0, 6).map((g) => "Para " + g.fn);
      const a = "Para " + f.fn;
      return Object.assign(base, { k: "mc", prompt: `¿Para qué ${f.pl ? "sirven" : "sirve"} ${GX.fichaWith(f)}?`, options: mkOpts(r, a, wrong, n), answer: a, answerLabel: a, em: f.emoji || "" });
    }
    if (v === "who") {
      const a = cap(GX.fichaWith(f));
      const wrong = decoys(r, f, lv).slice(0, 6).map((g) => cap(GX.fichaWith(g)));
      return Object.assign(base, { k: "mc", prompt: f.who || `${f.pl ? "Sirven" : "Sirve"} para ${f.fn}. ${f.pl ? "¿Cuáles son?" : "¿Cuál es?"}`, options: mkOpts(r, a, wrong, n), answer: a, answerLabel: a, em: "", hint: "Piensa en lo que hace cada una." });
    }
    const [sc, part] = f.sc, S = GX.SCENES[sc];
    if (v === "tap") return Object.assign(base, { k: "tap", sc, t: part, answer: part, answerLabel: S.parts[part].name, prompt: `Toca ${GX.fichaWith(f)}`, expl: `${cap(GX.fichaWith(f))}: ${lower1(f.more)}` });
    if (v === "name") {
      const a = S.parts[part].name;
      const wrong = [...Object.keys(S.parts).filter((k) => k !== part).map((k) => S.parts[k].name), ...(S.decoys || [])];
      return Object.assign(base, { k: "name", sc, t: part, mark: part, answer: a, answerLabel: a, prompt: "¿Cómo se llama la parte que brilla?", options: mkOpts(r, a, wrong, n) });
    }
    throw new Error("variante desconocida " + v);
  }

  /* ---------- Rondas ---------- */
  // seen: ids recientes (se evitan mientras haya otros) · devuelve retos listos, de fácil a difícil
  GX.buildRound = ({ w, lv, n = 8, seed, seen = [] } = {}) => {
    const r = GX.rng(seed);
    const pool = GX.poolFor(w, lv);
    if (!pool.length) return [];
    const kinds = {}, usedF = new Set(), picked = [];
    const fresh = pool.filter((d) => !seen.includes(d.key));
    let heavyN = 0, guard = 0;
    while (picked.length < Math.min(n, pool.length) && guard++ < 400) {
      const src = fresh.length - picked.length >= Math.min(n, pool.length) - picked.length && guard < 200 ? fresh : pool;
      const cand = src.filter((d) => !picked.includes(d) && !(d.f && usedF.has(d.f.id)) && !(heavy.has(d.k) && heavyN >= 3));
      if (!cand.length) { if (src === pool) break; continue; }
      const d = r.weighted(cand.map((x) => [x, 1 / (1 + 1.4 * (kinds[x.k] || 0))]));
      picked.push(d); kinds[d.k] = (kinds[d.k] || 0) + 1;
      if (d.f) usedF.add(d.f.id);
      if (heavy.has(d.k)) heavyN++;
    }
    const retos = picked.map((d) => GX.realize(d, r, lv));
    return retos.map((p, i) => ({ p, k: p.d + r.float(0, 1.3) + i * 0.001 })).sort((a, b) => a.k - b.k).map((o) => o.p);
  };

  // Desafío del día: 10 retos iguales para todos (por fecha y nivel), de los mundos abiertos
  GX.buildDaily = ({ lv, date, premium = false, adult = false, n = 10 } = {}) => {
    const r = GX.rng("daily|" + date + "|" + lv);
    const worlds = GX.WORLDS.filter((x) => (premium || GX.freeAt(x.id, GX.nearLevel(x.id, lv))) && (!x.adult || (adult && lv >= 3))).map((x) => x.id);
    const out = [], keys = new Set(), usedF = new Set();
    let i = 0, guard = 0;
    while (out.length < n && guard++ < n * 40) {
      const w = worlds[i % worlds.length]; i++;
      const L = GX.nearLevel(w, lv);
      const pool = GX.poolFor(w, L).filter((d) => !keys.has(d.key) && !(d.f && usedF.has(d.f.id)));
      if (!pool.length) continue;
      const d = r.pick(pool);
      keys.add(d.key); if (d.f) usedF.add(d.f.id);
      out.push(GX.realize(d, r, L));
    }
    return out;
  };
})();
