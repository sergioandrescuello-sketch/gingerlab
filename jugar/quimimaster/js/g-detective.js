/* =========================================================
   QuimiMaster · Detective de elementos: con las pistas (periodo/capas y grupo/valencia/
   familia) hay que encontrar al «sospechoso» en la tabla: primero el periodo, luego la casilla.
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;
  const CASES = 6;

  // pistas que juntas siempre señalan un único elemento (periodo + grupo)
  function cluesFor(e, lv, rng) {
    const out = [];
    if (lv >= 2 && rng.chance(0.55)) out.push(e.p === 1 ? "Mis electrones ocupan una sola capa." : `Mis electrones ocupan ${e.p} capas.`);
    else out.push(`Estoy en el periodo ${e.p}.`);
    const famName = { alc: "Soy un metal alcalino.", alt: "Soy un metal alcalinotérreo.", hal: "Soy un halógeno.", gn: "Soy un gas noble." }[e.fam];
    const opts = [`Estoy en el grupo ${e.g}.`];
    if (lv >= 2) {
      if (e.valence) opts.push(e.valence === 1 ? "Tengo 1 electrón de valencia." : `Tengo ${e.valence} electrones de valencia.`);
      if (famName && e.z !== 1) opts.push(famName);
    }
    out.push(lv === 1 ? opts[0] : rng.pick(opts.length > 1 ? opts.slice(1) : opts));
    const st = { s: "sólido", l: "líquido", g: "gas", d: "de estado desconocido" }[e.state];
    out.push(`Soy ${e.metal === "metal" ? "un metal" : e.metal === "metaloide" ? "un metaloide" : "un no metal"} y ${e.state === "g" ? "soy un gas" : `soy ${st}`} a temperatura ambiente.`);
    return out;
  }

  GX.MOD.det = {
    start(ctx) {
      const lv = ctx.level;
      const rng = ctx.rng;
      const pool = GX.pool(lv).filter((e) => e.g !== null);
      const cases = rng.sample(pool, CASES);
      const maxP = lv === 1 ? 4 : 7;
      const g = { i: 0, err: 0, errTotal: 0, score: 0, busy: false, missed: [], p: null };

      ctx.body.innerHTML = `
        <div class="progress">${cases.map((_, i) => `<i class="seg" data-i="${i}"></i>`).join("")}</div>
        <div class="det-file"><div class="det-stamp">CASO <b class="det-n"></b></div><div class="det-h">🔎 Busca al sospechoso</div><ul class="det-clues"></ul></div>
        <div class="det-msg" aria-live="polite"></div>
        <div class="det-pick"></div>`;
      const pick = $(".det-pick", ctx.body);
      const msg = $(".det-msg", ctx.body);
      const hud = () => ctx.hud(`<span class="hcount">${Math.min(g.i + 1, CASES)}/${CASES}</span><span class="hscore">🔎 ${g.score}</span>`);

      const ask = () => {
        const e = cases[g.i];
        ctx.run.answer = e.z; // para las pruebas automáticas
        g.err = 0;
        g.busy = false;
        g.p = null;
        $(".det-n", ctx.body).textContent = String(g.i + 1);
        $(".det-clues", ctx.body).innerHTML = cluesFor(e, lv, rng).map((c, i) => `<li class="${i < 2 ? "kc" : ""}">${esc(c)}</li>`).join("");
        msg.textContent = "Primero elige el periodo (la fila).";
        msg.className = "det-msg";
        const seg = $(`.seg[data-i="${g.i}"]`, ctx.body);
        if (seg) seg.classList.add("now");
        periods();
        hud();
      };

      // paso 1: filas de la tabla
      const periods = () => {
        pick.innerHTML = `<div class="det-rows">${GX.PERIODS.filter((P) => P.p <= maxP).map((P) => {
          const row = GX.ELEMENTS.filter((x) => x.p === P.p && x.g !== null);
          return `<button class="det-row" data-p="${P.p}"><b>${P.p}</b><span class="strip">${Array.from({ length: 18 }, (_, k) => { const x = row.find((y) => y.g === k + 1); return `<i style="${x ? GX.famStyle(x) : ""}" class="${x ? "" : "gap"}"></i>`; }).join("")}</span></button>`;
        }).join("")}</div>`;
        $$(".det-row", pick).forEach((b) => b.addEventListener("click", () => { GX.sfx("tap"); g.p = +b.dataset.p; cellsOf(g.p); }));
      };

      // paso 2: las casillas del periodo, en orden de grupo
      const cellsOf = (p) => {
        const row = GX.ELEMENTS.filter((x) => x.p === p && x.g !== null);
        pick.innerHTML = `<div class="det-back"><button class="btn ghost-dark sm" data-back>‹ Periodos</button><span>Periodo ${p}</span></div>
          <div class="det-cells">${row.map((x) => `<button class="det-cell" data-z="${x.z}" style="${GX.famStyle(x)}"><span class="dg">G${x.g}</span><b>${esc(x.sym)}</b>${lv === 1 ? `<small>${esc(x.name)}</small>` : ""}</button>`).join("")}</div>`;
        msg.textContent = "Ahora toca al sospechoso.";
        msg.className = "det-msg";
        $("[data-back]", pick).onclick = () => { GX.sfx("tap"); periods(); msg.textContent = "Elige el periodo (la fila)."; };
        $$(".det-cell", pick).forEach((b) => b.addEventListener("click", () => choose(+b.dataset.z, b)));
      };

      const choose = (z, btn) => {
        if (g.busy || !ctx.alive()) return;
        const e = cases[g.i];
        const x = GX.EL[z];
        if (z === e.z) {
          const pts = Math.max(1, 10 - g.err * 3);
          g.score += pts;
          ctx.collect(e.z);
          btn.classList.add("got");
          GX.sfx("ok");
          GX.buzz(12);
          GX.floatAt(`+${pts}`, btn);
          msg.innerHTML = `✔ ¡Atrapado! Es <b>${esc(e.name)}</b> (${esc(e.sym)}): periodo ${e.p}, grupo ${e.g}.`;
          msg.className = "det-msg ok";
          return done(true);
        }
        g.err++;
        g.errTotal++;
        btn.classList.add("nope");
        btn.disabled = true;
        GX.sfx("bad");
        GX.buzz(30);
        const why = [];
        if (x.p !== e.p) why.push(`está en el periodo ${x.p}`);
        if (x.g !== e.g) why.push(`está en el grupo ${x.g}${x.valence ? ` (tiene ${x.valence} ${x.valence === 1 ? "electrón" : "electrones"} de valencia)` : ""}`);
        msg.innerHTML = `✗ ${esc(x.sym)} ${esc(why.join(" y "))}. Revisa las pistas.`;
        msg.className = "det-msg bad";
        if (g.err >= 3) {
          g.missed.push(e.z);
          const right = $(`.det-cell[data-z="${e.z}"]`, pick);
          if (right) right.classList.add("got");
          msg.innerHTML = `Era <b>${esc(e.name)}</b> (${esc(e.sym)}): periodo ${e.p}, grupo ${e.g}.`;
          return done(false);
        }
      };

      const done = (ok) => {
        g.busy = true;
        const seg = $(`.seg[data-i="${g.i}"]`, ctx.body);
        if (seg) { seg.classList.remove("now"); seg.classList.add(ok && g.err === 0 ? "ok" : ok ? "meh" : "bad"); }
        hud();
        ctx.later(() => { g.i++; if (g.i >= CASES) end(); else ask(); }, ok ? 1500 : 2400);
      };

      const end = () => {
        const stars = g.errTotal === 0 ? 3 : g.errTotal <= 2 ? 2 : g.errTotal <= 5 ? 1 : 0;
        if (g.errTotal === 0) GX.state.stats.detClean++;
        ctx.finish({
          score: g.score, stars,
          title: g.errTotal === 0 ? "¡Detective estrella!" : "¡Casos cerrados!",
          sub: `${CASES - g.missed.length} de ${CASES} sospechosos atrapados`,
          stats: [{ v: String(g.score), l: "puntos" }, { v: String(g.errTotal), l: g.errTotal === 1 ? "error" : "errores" }],
          review: g.missed,
        });
      };

      ask();
      GX.explainOnce("det", { emoji: "🔎", title: "Detective de elementos", text: "Las pistas dicen en qué fila (periodo) y en qué columna (grupo) se esconde el elemento. Elige la fila y luego la casilla." });
    },
  };
})();
