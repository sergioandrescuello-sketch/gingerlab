/* =========================================================
   QuimiMaster · Símbolo relámpago (60 s: nombre ↔ símbolo) y Reto del día (10 preguntas)
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  const TOTAL = 60000, PENALTY = 3000;
  const GOALS = { 1: [8, 14, 20], 2: [10, 16, 22], 3: [12, 18, 25] };

  // arma una pregunta: { kind, ask, big, opts: [{label, ok}], z }
  function makeQ(e, pool, rng, type) {
    const sim = GX.similar(e, pool, rng, 3);
    const mk = (list, f) => rng.shuffle([{ label: f(e), ok: true, z: e.z }, ...list.map((x) => ({ label: f(x), ok: false, z: x.z }))]);
    if (type === "n2s") return { kind: "¿Cuál es su símbolo?", big: e.name, opts: mk(sim, (x) => x.sym), sym: true, z: e.z };
    if (type === "s2n") return { kind: "¿Qué elemento es?", big: e.sym, bigSym: true, opts: mk(sim, (x) => x.name), z: e.z };
    if (type === "z2s") return { kind: `¿Cuál es el elemento número ${e.z}?`, big: `N.º ${e.z}`, opts: mk(sim, (x) => `${x.sym} · ${x.name}`), z: e.z };
    if (type === "fam") {
      const others = rng.sample(GX.FAMILY_ORDER.filter((f) => f !== e.fam && !(["lan", "act"].includes(f) && e.z <= 56)), 3);
      return { kind: `¿A qué familia pertenece?`, big: `${e.name} (${e.sym})`, opts: rng.shuffle([{ label: GX.FAMILIES[e.fam].name, ok: true }, ...others.map((f) => ({ label: GX.FAMILIES[f].name, ok: false }))]), z: e.z };
    }
    // protones
    const nums = new Set([e.z]);
    while (nums.size < 4) { const n = e.z + rng.int(-4, 4); if (n >= 1 && n <= 118) nums.add(n); }
    return { kind: "¿Cuántos protones tiene?", big: `${e.name} (${e.sym})`, opts: rng.shuffle([...nums].map((n) => ({ label: String(n), ok: n === e.z }))), z: e.z, nums: true };
  }

  GX.MOD.flash = {
    start(ctx) {
      const lv = ctx.level;
      const rng = ctx.rng;
      const daily = !!ctx.opts.daily;
      const pool = GX.pool(lv);
      const N_DAILY = 10;
      const g = { score: 0, n: 0, streak: 0, best: 0, missed: [], recent: [], left: TOTAL, last: 0, paused: true, raf: 0, busy: false, results: [] };

      ctx.body.innerHTML = `
        ${daily ? `<div class="progress">${Array.from({ length: N_DAILY }, (_, i) => `<i class="seg" data-i="${i}"></i>`).join("")}</div>` : `<div class="fl-time">${GX.timeBar()}</div>`}
        <div class="fl-q"><div class="fl-kind"></div><div class="fl-big"></div></div>
        <div class="options fl-opts"></div>`;
      const qEl = $(".fl-q", ctx.body);
      const optsEl = $(".fl-opts", ctx.body);

      const hud = () => ctx.hud(daily ? `<span class="hcount">${Math.min(g.n + 1, N_DAILY)}/${N_DAILY}</span><span class="hscore">✔ ${g.score}</span>`
        : `<span class="hclock">⏱ ${Math.ceil(g.left / 1000)} s</span><span class="hscore">⚡ ${g.score}</span>`);

      const pickEl = () => {
        const w = pool.filter((e) => !g.recent.includes(e.z)).map((e) => [e, lv >= 2 && GX.TRICKY.includes(e.z) ? 3 : 1]);
        const e = rng.weighted(w);
        g.recent.push(e.z);
        if (g.recent.length > Math.min(10, pool.length - 5)) g.recent.shift();
        return e;
      };
      const pickType = () => {
        if (daily) return rng.weighted([["n2s", 3], ["s2n", 3], ["fam", 2], ["pro", 2]]);
        if (lv === 1) return rng.weighted([["n2s", 65], ["s2n", 35]]);
        if (lv === 2) return rng.weighted([["n2s", 50], ["s2n", 50]]);
        return rng.weighted([["n2s", 40], ["s2n", 40], ["z2s", 20]]);
      };

      const ask = () => {
        const e = pickEl();
        const q = makeQ(e, pool, rng, pickType());
        g.q = q;
        ctx.run.answer = q.opts.findIndex((o) => o.ok); // para las pruebas automáticas
        $(".fl-kind", qEl).textContent = q.kind;
        const big = $(".fl-big", qEl);
        big.textContent = q.big;
        big.className = `fl-big ${q.bigSym ? "sym" : ""}`;
        big.setAttribute("style", q.bigSym ? GX.famStyle(e) : "");
        optsEl.className = `options fl-opts ${q.sym ? "syms" : ""}`;
        optsEl.innerHTML = q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="olabel">${esc(o.label)}</span></button>`).join("");
        $$(".opt", optsEl).forEach((b) => b.addEventListener("click", () => answer(+b.dataset.i, b)));
        if (daily) { const s = $(`.seg[data-i="${g.n}"]`, ctx.body); if (s) s.classList.add("now"); }
        hud();
      };

      const answer = (i, btn) => {
        if (g.busy || !ctx.alive()) return;
        resume();
        const q = g.q;
        const o = q.opts[i];
        g.busy = true;
        $$(".opt", optsEl).forEach((b, j) => { b.disabled = true; if (q.opts[j].ok) b.classList.add("correct"); else if (j !== i) b.classList.add("dim"); });
        if (o.ok) {
          g.score++;
          g.streak++;
          g.best = Math.max(g.best, g.streak);
          ctx.collect(q.z);
          GX.sfx("ok");
          GX.buzz(12);
          GX.floatAt(g.streak >= 5 ? `+1 🔥${g.streak}` : "+1", btn);
        } else {
          btn.classList.add("wrong");
          g.streak = 0;
          g.missed.push(q.z);
          GX.sfx("bad");
          GX.buzz([30, 40, 30]);
          if (!daily) { g.left -= PENALTY; GX.floatAt("−3 s", btn, "red"); }
        }
        if (daily) { const s = $(`.seg[data-i="${g.n}"]`, ctx.body); if (s) { s.classList.remove("now"); s.classList.add(o.ok ? "ok" : "bad"); } }
        g.n++;
        hud();
        ctx.later(() => {
          g.busy = false;
          if (daily && g.n >= N_DAILY) { end(); return; }
          if (!daily && g.left <= 0) { end(); return; }
          ask();
        }, o.ok ? 380 : 900);
      };

      // reloj general (solo en el modo de 60 s)
      const loop = () => {
        if (!ctx.alive() || g.paused) return;
        const now = performance.now();
        g.left -= now - g.last;
        g.last = now;
        GX.setBar(ctx.body, g.left / TOTAL);
        if (g.left <= 0) { g.left = 0; hud(); if (!g.busy) end(); return; }
        hud();
        g.raf = requestAnimationFrame(loop);
      };
      const resume = () => { if (daily || !g.paused || !ctx.alive()) return; g.paused = false; g.last = performance.now(); g.raf = requestAnimationFrame(loop); };
      const pause = () => { if (daily || g.paused) return; g.paused = true; cancelAnimationFrame(g.raf); };
      ctx.run.resume = resume;
      ctx.onHide(pause);
      const onVis = () => { if (!document.hidden && ctx.alive() && !GX.modalOpen()) resume(); };
      document.addEventListener("visibilitychange", onVis);
      ctx.onEnd(() => { cancelAnimationFrame(g.raf); document.removeEventListener("visibilitychange", onVis); });

      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        pause();
        if (daily) {
          const stars = g.score >= 10 ? 3 : g.score >= 8 ? 2 : g.score >= 5 ? 1 : 0;
          ctx.finish({
            score: g.score, stars, noBest: true,
            title: stars >= 3 ? "¡Reto perfecto!" : "¡Reto del día listo!",
            sub: "Vuelve mañana por un reto nuevo",
            stats: [{ v: `${g.score}/${N_DAILY}`, l: "correctas" }, { v: `${GX.nextStreak()} 🔥`, l: "días seguidos" }],
            review: [...new Set(g.missed)],
          });
          return;
        }
        const G = GOALS[lv];
        const stars = g.score >= G[2] ? 3 : g.score >= G[1] ? 2 : g.score >= G[0] ? 1 : 0;
        GX.state.stats.flashBest = Math.max(GX.state.stats.flashBest, g.score);
        ctx.finish({
          score: g.score, stars,
          title: g.score >= G[2] ? "¡Rapidísimo!" : "¡Se acabó el tiempo!",
          sub: `Meta para 3 estrellas: ${G[2]} aciertos`,
          stats: [{ v: String(g.score), l: "aciertos" }, { v: String(g.n - g.score), l: "errores" }, { v: String(g.best), l: "mejor racha" }],
          review: [...new Set(g.missed)],
        });
      };

      ask();
      if (daily) GX.explainOnce("daily", { emoji: "📅", title: "Reto del día", text: "10 preguntas nuevas cada día. ¡Juégalo seguido para mantener tu racha!" });
      else GX.explainOnce("flash", { emoji: "⚡", title: "Símbolo relámpago", text: "Tienes 60 segundos. Cada acierto suma un punto y cada error te quita 3 segundos." }).then(() => { if (ctx.alive()) resume(); });
    },
  };
})();
