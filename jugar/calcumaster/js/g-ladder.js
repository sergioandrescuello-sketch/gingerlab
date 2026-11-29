/* =========================================================
   CalcuMaster · La Escalera
   · Ronda 1: 2 números; cada acierto suma un número más a la siguiente ronda.
   · Los números aparecen de a uno, 1,5 s cada uno: verde = suma, rojo = resta.
   · Rondas 1–5 del 1 al 5, 6–10 del 5 al 10, 11–15 del 10 al 15… El total nunca es negativo.
   · Se responde con teclado numérico. Al primer error se termina.
   · 10 puntos por cada número calculado. Sin bonificación por tiempo.
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;
  const SHOW = 1500, GAP = 250, INTRO = 1300;
  const T = (ms) => ms * (GX.TEST_SPEED || 1); // solo las pruebas automáticas aceleran el reloj

  GX.MOD.ladder = {
    start(ctx) {
      const rng = ctx.rng;
      const B = ctx.body;
      const g = { r: 1, score: 0, round: null, typed: "", phase: "intro", gen: 0, replay: false, prevBest: GX.state.ladder.round };
      const limit = GX.isPremium() ? Infinity : GX.FREE_LADDER;

      B.innerHTML = `
        <div class="ld-stage"><div class="ld-inner"></div></div>
        <div class="ld-answer" hidden>
          <div class="ld-ask">¿Cuánto da?</div>
          <div class="ld-display"><span class="ld-typed"></span><i class="caret"></i></div>
          <div class="keypad">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "OK"].map((k) => `<button class="kp ${k === "OK" ? "kp-ok" : k === "⌫" ? "kp-del" : ""}" data-k="${k}" aria-label="${k === "⌫" ? "Borrar" : k}">${k}</button>`).join("")}</div>
        </div>`;
      const stage = $(".ld-stage", B), inner = $(".ld-inner", B), ansEl = $(".ld-answer", B), typedEl = $(".ld-typed", B);
      const hud = () => ctx.hud(`<span class="hcount">Ronda ${g.r}</span><span class="hscore">${GX.fmtPts(g.score)}</span>`);

      const stageAs = (cls, html) => { stage.className = `ld-stage ${cls}`; inner.innerHTML = html; };
      const intro = () => {
        g.phase = "intro";
        const R = g.round;
        const [lo, hi] = GX.ladderRange(g.r);
        ansEl.hidden = true;
        stage.hidden = false;
        stageAs("intro", `<div class="ld-calcu">${GX.mascot("think")}</div><div class="ld-round">Ronda ${g.r}</div><div class="ld-n">${R.n} números · del ${lo} al ${hi}</div>${g.replay ? `<div class="ld-note">Otra vez desde el principio</div>` : ""}`);
        g.replay = false;
        hud();
        const my = ++g.gen;
        ctx.later(() => { if (g.gen === my) flash(0, my); }, T(INTRO));
      };

      const flash = (k, my) => {
        if (g.gen !== my) return;
        g.phase = "flash";
        const v = g.round.nums[k];
        const plus = v >= 0;
        stageAs(plus ? "plus" : "minus", `<div class="ld-num">${k === 0 ? v : `${plus ? "+" : "−"}${Math.abs(v)}`}</div><div class="ld-sub">${plus ? "suma" : "resta"} · ${k + 1} de ${g.round.n}</div>`);
        GX.sfx(plus ? "plus" : "minus");
        ctx.later(() => {
          if (g.gen !== my) return;
          stageAs("blank", "");
          ctx.later(() => { if (g.gen !== my) return; if (k + 1 < g.round.n) flash(k + 1, my); else ask(); }, T(GAP));
        }, T(SHOW));
      };

      const ask = () => {
        g.phase = "answer";
        g.typed = "";
        draw();
        stage.hidden = true;
        ansEl.hidden = false;
      };
      const draw = () => { typedEl.textContent = g.typed; ansEl.classList.toggle("empty", !g.typed); };

      const press = (k) => {
        if (g.phase !== "answer") return;
        if (k === "⌫") { g.typed = g.typed.slice(0, -1); GX.sfx("key"); draw(); return; }
        if (k === "OK") { if (g.typed) check(); return; }
        if (g.typed.length >= 4 || (g.typed === "0")) return;
        g.typed += k;
        GX.sfx("key");
        draw();
      };
      $$(".kp", B).forEach((b) => b.addEventListener("pointerdown", (ev) => { ev.preventDefault(); b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 110); press(b.dataset.k); }));
      const onKey = (ev) => {
        if (GX.current !== "game" || GX.modalOpen()) return;
        if (/^[0-9]$/.test(ev.key)) press(ev.key);
        else if (ev.key === "Backspace") press("⌫");
        else if (ev.key === "Enter") { const b = $(".ld-go", B); if (b) b.click(); else press("OK"); }
      };
      document.addEventListener("keydown", onKey);

      // si la app se va a segundo plano mientras pasan los números, la ronda se repite al volver
      const onHide = () => { if (g.phase === "intro" || g.phase === "flash") { g.gen++; g.replay = true; g.phase = "paused"; } };
      ctx.onHide(onHide);
      const onVis = () => { if (!document.hidden && ctx.alive() && g.phase === "paused" && !GX.modalOpen()) intro(); };
      document.addEventListener("visibilitychange", onVis);
      ctx.run.resume = () => { if (g.phase === "paused") intro(); };
      ctx.onEnd(() => { document.removeEventListener("keydown", onKey); document.removeEventListener("visibilitychange", onVis); });

      const check = () => {
        const R = g.round;
        const val = Number(g.typed);
        g.phase = "check";
        ansEl.hidden = true;
        stage.hidden = false;
        const steps = `${GX.ladderSteps(R.nums)} = ${R.total}`;
        if (val === R.total) {
          g.score += R.points;
          GX.sfx("step");
          GX.buzz(14);
          stageAs("result good", `<div class="ld-calcu">${GX.mascot("ok")}</div><div class="ld-big">${R.total}</div><div class="ld-pts">+${R.points} puntos</div><div class="steps"><span>${esc(steps)}</span></div>`);
          hud();
          const done = g.r;
          if (done > GX.state.ladder.round) { GX.state.ladder.round = done; GX.save(); }
          if (done >= limit) { ctx.later(() => end("free"), T(1500)); return; }
          ctx.later(() => { g.r++; g.round = GX.ladderRound(rng, g.r); ctx.run.answer = g.round.total; intro(); }, T(1500));
        } else {
          GX.sfx("bad");
          GX.buzz([30, 40, 30]);
          stageAs("result bad", `<div class="ld-calcu">${GX.mascot("error")}</div>
            <div class="ld-cmp"><span>Escribiste <b class="x">${esc(g.typed)}</b></span><span>Era <b class="v">${R.total}</b></span></div>
            <div class="steps"><span>${esc(steps)}</span></div>
            <button class="btn cyan block ld-go">Ver resultado ›</button>`);
          $(".ld-go", B).onclick = () => { GX.sfx("tap"); end("error"); };
        }
      };

      const end = (why) => {
        const done = why === "free" ? g.r : g.r - 1;
        const stars = done >= 15 ? 3 : done >= 10 ? 2 : done >= 5 ? 1 : 0;
        const record = done > g.prevBest && g.prevBest > 0 ? `🏆 ¡Nuevo récord: ronda ${done}!` : "";
        ctx.finish({
          score: g.score, stars, record,
          title: why === "free" ? `¡Llegaste a la ronda ${done}!` : done ? `Superaste ${done} ${done === 1 ? "ronda" : "rondas"}` : "¡Inténtalo otra vez!",
          sub: why === "free" ? "La versión gratis llega hasta la ronda 10. Con CalcuMaster Completo sigues subiendo." : done ? `Tu última ronda correcta tuvo ${done + 1} números` : "Mira cada número y ve sumando de a uno",
          stats: [{ v: String(done), l: done === 1 ? "ronda" : "rondas" }, { v: String(done ? done + 1 : 0), l: "números máx." }, { v: GX.fmtPts(g.score), l: "puntos" }],
          upsell: why === "free",
        });
      };

      g.round = GX.ladderRound(rng, 1);
      ctx.run.answer = g.round.total; // para las pruebas automáticas
      hud();
      g.phase = "paused";
      GX.explainOnce("ladder", {
        emoji: "🪜", title: "La Escalera",
        text: "Aparecen números de a uno. Verde: se suma. Rojo: se resta. Al final escribe el total. Cada ronda trae un número más. Al primer error se termina.",
      }).then(() => { if (ctx.alive()) intro(); });
    },
  };
})();
