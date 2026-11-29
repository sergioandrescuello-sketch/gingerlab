/* =========================================================
   CalcuMaster · Duelo: dos jugadores en el mismo teléfono, cara a cara.
   La misma operación para los dos; el primero que acierta gana el punto.
   Si alguien se equivoca, queda bloqueado hasta la siguiente. 10 operaciones.
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;
  const ROUNDS = 10;

  GX.MOD.duel = {
    start(ctx) {
      const rng = ctx.rng;
      const B = ctx.body;
      const g = { i: 0, pts: [0, 0], locked: [false, false], busy: false, q: null };
      const half = (p) => `<div class="du-half p${p}" data-p="${p}">
          <div class="du-head"><span class="du-name">Jugador ${p + 1}</span><b class="du-pts">0</b></div>
          <div class="du-expr"></div>
          <div class="du-msg"></div>
          <div class="du-opts"></div></div>`;
      B.innerHTML = `${half(1)}<div class="du-mid"><span class="du-round"></span></div>${half(0)}`;
      const H = [$(".du-half.p0", B), $(".du-half.p1", B)];
      const hud = () => ctx.hud(`<span class="hcount">${Math.min(g.i + 1, ROUNDS)}/${ROUNDS}</span>`);

      const ask = () => {
        const q = GX.qQuick(rng, Math.min(4, Math.floor(g.i / 2)));
        g.q = q;
        g.locked = [false, false];
        g.busy = false;
        ctx.run.answer = q.idx; // para las pruebas automáticas
        $(".du-round", B).textContent = `Operación ${g.i + 1} de ${ROUNDS}`;
        H.forEach((h, p) => {
          h.classList.remove("win", "lock");
          $(".du-expr", h).textContent = q.expr + " = ?";
          $(".du-msg", h).textContent = "";
          $(".du-opts", h).innerHTML = q.opts.map((v, i) => `<button class="opt" data-i="${i}">${esc(GX.fmtN(v))}</button>`).join("");
          $$(".opt", h).forEach((b) => b.addEventListener("click", () => tap(p, +b.dataset.i, b)));
        });
        hud();
      };

      const tap = (p, i, btn) => {
        if (g.busy || g.locked[p] || !ctx.alive()) return;
        const q = g.q;
        if (i === q.idx) {
          g.busy = true;
          g.pts[p]++;
          btn.classList.add("correct");
          H[p].classList.add("win");
          $(".du-pts", H[p]).textContent = String(g.pts[p]);
          $(".du-msg", H[p]).textContent = "¡Punto!";
          $(".du-msg", H[1 - p]).textContent = `Era ${GX.fmtN(q.answer)}`;
          GX.sfx("ok");
          GX.buzz(14);
          return next();
        }
        g.locked[p] = true;
        btn.classList.add("wrong");
        H[p].classList.add("lock");
        $(".du-msg", H[p]).textContent = "Bloqueado";
        GX.sfx("bad");
        GX.buzz(30);
        if (g.locked[0] && g.locked[1]) {
          g.busy = true;
          H.forEach((h) => { $(".du-msg", h).textContent = `Era ${GX.fmtN(q.answer)}`; $$(".opt", h)[q.idx].classList.add("correct"); });
          next();
        }
      };
      const next = () => { g.i++; ctx.later(() => (g.i >= ROUNDS ? end() : ask()), 1300); };

      const end = () => {
        GX.state.stats.duels++;
        const [a, b] = g.pts;
        ctx.finish({
          score: 0, stars: 0, hideStars: true, hideScore: true, noBest: true,
          title: a === b ? "¡Empate!" : `¡Gana el Jugador ${a > b ? 1 : 2}!`,
          sub: `${a} a ${b}`,
          stats: [{ v: String(a), l: "Jugador 1" }, { v: String(b), l: "Jugador 2" }],
        });
      };

      ask();
      GX.explainOnce("duel", { emoji: "⚔️", title: "Duelo", text: "Pongan el teléfono sobre la mesa, cada uno de un lado. El primero que toca la respuesta correcta gana el punto. Si te equivocas, quedas bloqueado hasta la siguiente." });
    },
  };
})();
