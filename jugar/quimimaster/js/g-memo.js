/* =========================================================
   QuimiMaster · Memotest: cartas boca abajo; se juntan pares símbolo ↔ nombre
   · Aprendiz: 6 pares y un vistazo de 2 s al empezar · Explorador: 8 pares · Maestro: 10 pares y
     cartas del mismo color (el color de la familia ya no ayuda).
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;
  const PAIRS = { 1: 6, 2: 8, 3: 10 };
  const COLS = { 1: 3, 2: 4, 3: 4 };

  GX.MOD.memo = {
    start(ctx) {
      const lv = ctx.level;
      const rng = ctx.rng;
      const n = PAIRS[lv];
      const els = rng.sample(GX.pool(lv), n);
      const cards = rng.shuffle(els.flatMap((e) => [{ z: e.z, kind: "s" }, { z: e.z, kind: "n" }]));
      ctx.run.answer = cards.map((c) => c.z); // para las pruebas automáticas
      const g = { open: [], found: 0, moves: 0, busy: true, t0: 0, elapsed: 0, paused: true };

      ctx.body.innerHTML = `
        <div class="memo-msg" aria-live="polite">${lv === 1 ? "Mira bien dónde está cada carta…" : "Junta cada símbolo con su nombre"}</div>
        <div class="memo-grid ${lv === 3 ? "plain" : ""}" style="--mc:${COLS[lv]}">${cards.map((c, i) => {
          const e = GX.EL[c.z];
          return `<button class="mcard" data-i="${i}" aria-label="Carta ${i + 1}"><span class="mback">${GX.mascot("happy", { still: true })}</span>
            <span class="mface ${c.kind}" style="${lv === 3 ? "" : GX.famStyle(e)}">${c.kind === "s" ? `<b>${esc(e.sym)}</b>` : `<span>${esc(e.name)}</span>`}</span></button>`;
        }).join("")}</div>`;
      const btns = $$(".mcard", ctx.body);
      const msg = $(".memo-msg", ctx.body);

      const hud = () => ctx.hud(`<span class="hclock">⏱ ${GX.fmtTime(g.elapsed + (g.paused ? 0 : Date.now() - g.t0))}</span><span class="hcount">${g.found}/${n}</span><span class="hscore">👆 ${g.moves}</span>`);
      const resume = () => { if (!g.paused || !ctx.alive()) return; g.paused = false; g.t0 = Date.now(); };
      const pause = () => { if (g.paused) return; g.elapsed += Date.now() - g.t0; g.paused = true; };
      ctx.run.resume = resume;
      ctx.onHide(pause);
      const iv = setInterval(() => { if (ctx.alive()) hud(); }, 500);
      ctx.onEnd(() => clearInterval(iv));

      const begin = () => {
        btns.forEach((b) => b.classList.remove("up"));
        g.busy = false;
        msg.textContent = "Junta cada símbolo con su nombre";
        resume();
        hud();
      };

      btns.forEach((b) => b.addEventListener("click", () => {
        if (g.busy || !ctx.alive()) return;
        if (b.classList.contains("up") || b.classList.contains("done")) return;
        GX.sfx("pop");
        b.classList.add("up");
        g.open.push(+b.dataset.i);
        if (g.open.length < 2) return;
        g.moves++;
        const [a, c] = g.open.map((i) => cards[i]);
        const [ba, bc] = g.open.map((i) => btns[i]);
        g.open = [];
        if (a.z === c.z && a.kind !== c.kind) {
          const e = GX.EL[a.z];
          g.found++;
          ctx.collect(e.z);
          GX.sfx("ok");
          GX.buzz(12);
          ba.classList.add("done");
          bc.classList.add("done");
          msg.innerHTML = `✔ <b>${esc(e.sym)}</b> es ${esc(e.name)}`;
          hud();
          if (g.found >= n) end();
          return;
        }
        g.busy = true;
        GX.sfx("miss");
        ba.classList.add("nope");
        bc.classList.add("nope");
        ctx.later(() => {
          ba.classList.remove("up", "nope");
          bc.classList.remove("up", "nope");
          g.busy = false;
        }, 950);
        hud();
      }));

      const end = () => {
        pause();
        const stars = g.moves <= Math.ceil(n * 1.5) ? 3 : g.moves <= Math.ceil(n * 2.2) ? 2 : 1;
        if (stars === 3) GX.state.stats.memoGood++;
        const score = Math.max(10, n * 20 - (g.moves - n) * 4);
        ctx.later(() => ctx.finish({
          score, stars,
          title: stars === 3 ? "¡Memoria de elefante!" : "¡Todos los pares!",
          sub: `${n} pares en ${g.moves} intentos · para 3 estrellas: ${Math.ceil(n * 1.5)} o menos`,
          stats: [{ v: String(g.moves), l: "intentos" }, { v: GX.fmtTime(g.elapsed), l: "tiempo" }],
        }), 700);
      };

      hud();
      GX.explainOnce("memo", { emoji: "🃏", title: "Memotest", text: "Da vuelta dos cartas: si son un símbolo y su nombre, quedan a la vista. ¡Júntalos todos con la menor cantidad de intentos!" }).then(() => {
        if (!ctx.alive()) return;
        if (lv === 1) {
          // vistazo inicial: todas las cartas a la vista por 2 segundos
          btns.forEach((b) => b.classList.add("up"));
          ctx.later(begin, 2000);
        } else begin();
      });
    },
  };
})();
