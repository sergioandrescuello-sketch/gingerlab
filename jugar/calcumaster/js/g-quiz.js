/* =========================================================
   CalcuMaster · juegos de 4 opciones: Reto del 1 %, Contrarreloj, Completa el número,
   Tablas difíciles y Reto del día.
   · 100 puntos por acierto y +50 si se responde en los primeros 5 segundos.
   · La dificultad sube durante la partida.
   · Al responder se muestra el paso a paso.
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;
  const N = 10;
  const CONTRA_MS = 60000, PENALTY = 3000;

  const CFG = {
    order: { gen: (r, i) => GX.qOrder(r, Math.floor(i / 2)), tut: ["🎯", "Reto del 1 %", "Operaciones con trampa: primero lo que está entre paréntesis, después multiplicaciones y divisiones, y al final sumas y restas. Responde en menos de 5 segundos y ganas +50."] },
    missing: { gen: (r, i) => GX.qMissing(r, Math.floor(i / 2)), tut: ["🧩", "Completa el número", "Encuentra el número que falta en el cuadro. Responde en menos de 5 segundos y ganas +50."] },
    table: { gen: (r, i) => GX.qTable(r, Math.floor(i / 2)), tut: ["✖️", "Tablas difíciles", "Multiplicaciones del 6 al 19. Truco: 13 × 7 = 10 × 7 + 3 × 7. Responde en menos de 5 segundos y ganas +50."] },
    contra: { gen: (r, i) => GX.qQuick(r, Math.min(4, Math.floor(i / 4))), timed: true, tut: ["⏱️", "Contrarreloj", "Tienes 60 segundos. Cada error te quita 3 segundos. Las operaciones se ponen más difíciles mientras aciertas."] },
    daily: { gen: (r, i) => [GX.qOrder, GX.qMissing, GX.qTable, GX.qQuick][i % 4](r, 1 + Math.floor(i / 4)), tut: ["📅", "Reto del día", "10 operaciones nuevas cada día, iguales para todos. Juégalo seguido para mantener tu racha."] },
  };

  GX.MOD.quiz = {
    start(ctx) {
      const kind = ctx.opts.daily ? "daily" : ctx.id;
      const C = CFG[kind];
      const rng = ctx.rng;
      const timed = !!C.timed;
      const g = { i: 0, score: 0, correct: 0, fast: 0, streak: 0, best: 0, missed: [], busy: false, paused: true, qStart: 0, pausedAt: 0, left: CONTRA_MS, last: 0, raf: 0, q: null };

      ctx.body.innerHTML = `
        ${timed ? `<div class="tbar big"><i></i></div>` : `<div class="progress">${Array.from({ length: N }, (_, i) => `<i class="seg" data-i="${i}"></i>`).join("")}</div>`}
        <div class="q-card">
          <div class="q-top"><span class="q-bonus" title="Bonificación por rapidez"><b>⚡ +50</b><span class="bb"><i></i></span></span><span class="q-calcu"></span></div>
          <div class="q-expr"></div>
          <div class="q-eq">= <b>?</b></div>
          <div class="steps q-steps"></div>
        </div>
        <div class="q-msg" aria-live="polite"></div>
        <div class="options"></div>
        <button class="btn cyan block q-next" hidden>Seguir ›</button>`;
      const B = ctx.body;
      const card = $(".q-card", B), exprEl = $(".q-expr", B), eqEl = $(".q-eq b", B), stepsEl = $(".q-steps", B);
      const msg = $(".q-msg", B), optsEl = $(".options", B), nextBtn = $(".q-next", B);
      const bonusEl = $(".q-bonus", B), bonusBar = $(".q-bonus .bb i", B);
      let face = "";
      const mascot = (e) => { if (face !== e) { face = e; $(".q-calcu", B).innerHTML = GX.mascot(e); } };

      const hud = () => ctx.hud(timed
        ? `<span class="hclock">⏱ ${Math.ceil(Math.max(0, g.left) / 1000)} s</span><span class="hscore">${GX.fmtPts(g.score)}</span>`
        : `<span class="hcount">${Math.min(g.i + 1, N)}/${N}</span><span class="hscore">${GX.fmtPts(g.score)}</span>`);

      /* ---- tiempo: bonificación (5 s) y, en Contrarreloj, el reloj de 60 s ---- */
      const loop = () => {
        if (!ctx.alive() || g.paused) return;
        const now = performance.now();
        if (timed) {
          g.left -= now - g.last;
          g.last = now;
          GX.setBar($(".tbar", B), g.left / CONTRA_MS);
          if (g.left <= 0) { g.left = 0; hud(); if (!g.busy) end(); return; }
        }
        if (!g.busy) {
          const used = now - g.qStart;
          const f = 1 - used / GX.FAST_MS;
          bonusBar.style.transform = `scaleX(${GX.clamp(f, 0, 1)})`;
          bonusEl.classList.toggle("off", f <= 0);
        }
        hud();
        g.raf = requestAnimationFrame(loop);
      };
      const resume = () => {
        if (!g.paused || !ctx.alive()) return;
        const now = performance.now();
        if (g.pausedAt) g.qStart += now - g.pausedAt; // el tiempo en pausa no cuenta para la bonificación
        g.paused = false;
        g.last = now;
        g.raf = requestAnimationFrame(loop);
      };
      const pause = () => { if (g.paused) return; g.paused = true; g.pausedAt = performance.now(); cancelAnimationFrame(g.raf); };
      ctx.run.resume = resume;
      ctx.onHide(pause);
      const onVis = () => { if (!document.hidden && ctx.alive() && !GX.modalOpen()) resume(); };
      document.addEventListener("visibilitychange", onVis);
      const onKey = (ev) => {
        if (GX.current !== "game" || GX.modalOpen()) return;
        if (/^[1-4]$/.test(ev.key)) { const b = $(`.opt[data-i="${+ev.key - 1}"]`, optsEl); if (b) b.click(); }
        else if (ev.key === "Enter" && !nextBtn.hidden) nextBtn.click();
      };
      document.addEventListener("keydown", onKey);
      ctx.onEnd(() => { cancelAnimationFrame(g.raf); document.removeEventListener("visibilitychange", onVis); document.removeEventListener("keydown", onKey); });

      const ask = () => {
        const q = C.gen(rng, g.i);
        g.q = q;
        ctx.run.answer = q.idx; // para las pruebas automáticas
        exprEl.textContent = q.expr;
        exprEl.classList.toggle("long", q.expr.length > 16);
        eqEl.textContent = "?";
        eqEl.className = "";
        stepsEl.innerHTML = "";
        msg.textContent = "";
        msg.className = "q-msg";
        nextBtn.hidden = true;
        card.classList.remove("good", "bad");
        optsEl.innerHTML = q.opts.map((v, i) => `<button class="opt" data-i="${i}"><span>${esc(GX.fmtN(v))}</span></button>`).join("");
        $$(".opt", optsEl).forEach((b) => b.addEventListener("click", () => answer(+b.dataset.i, b)));
        if (!timed) { const s = $(`.seg[data-i="${g.i}"]`, B); if (s) s.classList.add("now"); }
        bonusEl.classList.remove("off", "won");
        bonusBar.style.transform = "scaleX(1)";
        mascot("think");
        g.busy = false;
        g.qStart = performance.now();
        g.pausedAt = 0;
        hud();
      };

      const answer = (i, btn) => {
        if (g.busy || !ctx.alive() || g.paused) return;
        g.busy = true;
        const q = g.q;
        const ok = i === q.idx;
        const fast = ok && performance.now() - g.qStart <= GX.FAST_MS;
        $$(".opt", optsEl).forEach((b, j) => { b.disabled = true; if (j === q.idx) b.classList.add("correct"); else if (j !== i) b.classList.add("dim"); });
        eqEl.textContent = GX.fmtN(q.answer);
        eqEl.className = ok ? "ok" : "bad";
        stepsEl.innerHTML = q.steps.map((s, k) => `<span style="animation-delay:${k * 0.12}s">${esc(s)}</span>`).join("");
        card.classList.add(ok ? "good" : "bad");
        if (ok) {
          const pts = GX.PTS + (fast ? GX.FAST_PTS : 0);
          g.score += pts;
          g.correct++;
          g.streak++;
          g.best = Math.max(g.best, g.streak);
          if (fast) { g.fast++; bonusEl.classList.add("won"); GX.sfx("fast"); } else GX.sfx("ok");
          GX.buzz(12);
          GX.floatAt(fast ? `+${pts} ⚡` : `+${pts}`, btn, fast ? "gold" : "");
          mascot(fast ? "fast" : "ok");
          msg.textContent = fast ? "¡Correcto y rápido!" : "¡Correcto!";
          msg.className = "q-msg ok";
        } else {
          btn.classList.add("wrong");
          g.streak = 0;
          g.missed.push({ expr: q.expr, answer: q.answer, steps: q.steps, picked: q.opts[i] });
          GX.sfx("bad");
          GX.buzz([30, 40, 30]);
          mascot("error");
          msg.textContent = timed ? "−3 s" : `Era ${GX.fmtN(q.answer)}. Mira el paso a paso.`;
          msg.className = "q-msg bad";
          if (timed) { g.left -= PENALTY; GX.floatAt("−3 s", btn, "red"); }
        }
        if (!timed) { const s = $(`.seg[data-i="${g.i}"]`, B); if (s) { s.classList.remove("now"); s.classList.add(ok ? (fast ? "fast" : "ok") : "bad"); } }
        g.i++;
        hud();
        const go = () => {
          if (!timed && g.i >= N) return end();
          if (timed && g.left <= 0) return end();
          ask();
        };
        if (ok) ctx.later(go, timed ? 650 : 1300);
        else if (timed) ctx.later(go, 1400);
        else { nextBtn.hidden = false; nextBtn.textContent = g.i >= N ? "Ver resultado ›" : "Seguir ›"; nextBtn.onclick = () => { GX.sfx("tap"); go(); }; }
      };

      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        pause();
        const st = GX.state.stats;
        st.correct += g.correct;
        st.fast += g.fast;
        st.bestFast = Math.max(st.bestFast, g.fast);
        let stars;
        if (timed) {
          stars = g.correct >= 22 ? 3 : g.correct >= 15 ? 2 : g.correct >= 8 ? 1 : 0;
          st.contraBest = Math.max(st.contraBest, g.correct);
        } else {
          stars = g.correct >= 9 ? 3 : g.correct >= 7 ? 2 : g.correct >= 5 ? 1 : 0;
          if (g.correct === N && kind !== "daily") st.perfect[kind] = true;
        }
        const stats = [
          { v: timed ? String(g.correct) : `${g.correct}/${N}`, l: "correctas" },
          { v: String(g.fast), l: "⚡ rápidas" },
          { v: String(g.best), l: "mejor racha" },
        ];
        if (kind === "daily") stats.push({ v: `${GX.nextStreak()} 🔥`, l: "días seguidos" });
        ctx.finish({
          score: g.score, stars,
          title: timed ? (stars >= 3 ? "¡Imparable!" : "¡Se acabó el tiempo!") : g.correct === N ? "¡Perfecto!" : stars >= 2 ? "¡Muy bien!" : "¡Sigue entrenando!",
          sub: timed ? "Meta para 3 estrellas: 22 correctas" : kind === "daily" ? "Vuelve mañana por un reto nuevo" : "Meta para 3 estrellas: 9 de 10",
          stats,
          review: g.missed,
          noBest: kind === "daily",
        });
      };

      ask();
      pause();
      const [emoji, title, text] = C.tut;
      GX.explainOnce(kind, { emoji, title, text }).then(() => { if (ctx.alive()) resume(); });
    },
  };
  ["order", "contra", "missing", "table", "daily"].forEach((k) => (GX.MOD[k] = GX.MOD.quiz));
})();
