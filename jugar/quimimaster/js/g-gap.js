/* =========================================================
   QuimiMaster · ¿Qué falta?: un trozo de la cadena con un hueco; hay que elegir el que falta.
   · Aprendiz: 5 casillas del 1 al 20, con su número · Explorador: 5 casillas hasta el 56, sin número
   · Maestro: 6 casillas de toda la tabla, sin número. 10 preguntas por partida.
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;
  const ROUNDS = 10;
  const SET = { 1: { len: 5, max: 20, num: true }, 2: { len: 5, max: 56, num: false }, 3: { len: 6, max: 118, num: false } };

  GX.MOD.gap = {
    start(ctx) {
      const lv = ctx.level;
      const rng = ctx.rng;
      const S = SET[lv];
      const pool = GX.ELEMENTS.filter((e) => e.z <= S.max);
      const g = { i: 0, score: 0, streak: 0, best: 0, busy: false, missed: [] };
      // preguntas: tramo de la cadena + qué casilla falta (sin repetir el elemento escondido)
      const used = new Set();
      const qs = [];
      while (qs.length < ROUNDS) {
        const start = rng.int(1, S.max - S.len + 1);
        const hole = rng.int(0, S.len - 1);
        const z = start + hole;
        if (used.has(z) && used.size < S.max - 2) continue;
        used.add(z);
        qs.push({ start, hole, z });
      }

      ctx.body.innerHTML = `
        <div class="progress">${qs.map((_, i) => `<i class="seg" data-i="${i}"></i>`).join("")}</div>
        <div class="gap-card"><div class="gap-ask">¿Qué elemento falta?</div><div class="gap-row" style="--gl:${S.len}"></div><div class="gap-note" aria-live="polite"></div></div>
        <div class="options syms gap-opts"></div>`;
      const row = $(".gap-row", ctx.body);
      const optsEl = $(".gap-opts", ctx.body);
      const note = $(".gap-note", ctx.body);
      const hud = () => ctx.hud(`<span class="hcount">${Math.min(g.i + 1, ROUNDS)}/${ROUNDS}</span><span class="hscore">✔ ${g.score}</span>`);

      const ask = () => {
        const q = qs[g.i];
        const e = GX.EL[q.z];
        row.innerHTML = Array.from({ length: S.len }, (_, k) => {
          const x = GX.EL[q.start + k];
          if (k === q.hole) return `<div class="gcell hole" data-z="${x.z}">${S.num ? `<span class="gz">${x.z}</span>` : ""}<b>?</b></div>`;
          return `<div class="gcell" style="${GX.famStyle(x)}">${S.num ? `<span class="gz">${x.z}</span>` : ""}<b>${esc(x.sym)}</b></div>`;
        }).join("");
        // opciones: el correcto, sus vecinos de la cadena (si no están a la vista) y símbolos parecidos
        const shown = new Set(Array.from({ length: S.len }, (_, k) => q.start + k));
        const near = [q.start - 1, q.start + S.len, q.z + 2, q.z - 2].map((z) => GX.EL[z]).filter((x) => x && !shown.has(x.z));
        const sim = GX.similar(e, pool, rng, 6).filter((x) => !shown.has(x.z));
        const opts = [];
        for (const x of [...rng.shuffle(near).slice(0, 1), ...sim]) if (opts.length < 3 && !opts.some((y) => y.z === x.z) && x.z !== e.z) opts.push(x);
        const list = rng.shuffle([e, ...opts]);
        ctx.run.answer = list.findIndex((x) => x.z === e.z); // para las pruebas automáticas
        g.list = list;
        optsEl.innerHTML = list.map((x, i) => `<button class="opt" data-i="${i}"><span class="olabel">${esc(x.sym)}</span></button>`).join("");
        $$(".opt", optsEl).forEach((b) => b.addEventListener("click", () => answer(+b.dataset.i, b)));
        note.textContent = "";
        const seg = $(`.seg[data-i="${g.i}"]`, ctx.body);
        if (seg) seg.classList.add("now");
        g.busy = false;
        hud();
      };

      const answer = (i, btn) => {
        if (g.busy || !ctx.alive()) return;
        g.busy = true;
        const q = qs[g.i];
        const e = GX.EL[q.z];
        const ok = g.list[i].z === e.z;
        $$(".opt", optsEl).forEach((b, j) => { b.disabled = true; if (g.list[j].z === e.z) b.classList.add("correct"); else if (j !== i) b.classList.add("dim"); });
        const hole = $(".gcell.hole", row);
        hole.classList.remove("hole");
        hole.classList.add(ok ? "fill" : "fix");
        hole.setAttribute("style", GX.famStyle(e));
        hole.innerHTML = `${S.num ? `<span class="gz">${e.z}</span>` : ""}<b>${esc(e.sym)}</b>`;
        if (ok) {
          g.score++;
          g.streak++;
          g.best = Math.max(g.best, g.streak);
          ctx.collect(e.z);
          GX.sfx("ok");
          GX.buzz(12);
          GX.floatAt(g.streak >= 3 ? `🔥 ${g.streak}` : "+1", btn);
          note.innerHTML = `✔ ${esc(e.name)}, número ${e.z}`;
        } else {
          btn.classList.add("wrong");
          g.streak = 0;
          g.missed.push(e.z);
          GX.sfx("bad");
          GX.buzz([30, 40, 30]);
          note.innerHTML = `Faltaba <b>${esc(e.sym)}</b> (${esc(e.name)}, número ${e.z})`;
        }
        const seg = $(`.seg[data-i="${g.i}"]`, ctx.body);
        if (seg) { seg.classList.remove("now"); seg.classList.add(ok ? "ok" : "bad"); }
        hud();
        ctx.later(() => { g.i++; if (g.i >= ROUNDS) end(); else ask(); }, ok ? 900 : 2000);
      };

      const end = () => {
        const stars = g.score >= 10 ? 3 : g.score >= 8 ? 2 : g.score >= 5 ? 1 : 0;
        if (g.score >= ROUNDS) GX.state.stats.gapPerfect++;
        ctx.finish({
          score: g.score, stars,
          title: g.score >= ROUNDS ? "¡Cadena sin huecos!" : "¡Bien hecho!",
          sub: `${g.score} de ${ROUNDS} huecos llenados`,
          stats: [{ v: `${g.score}/${ROUNDS}`, l: "correctas" }, { v: String(g.best), l: "mejor racha" }],
          review: g.missed,
        });
      };

      ask();
      GX.explainOnce("gap", { emoji: "🔍", title: "¿Qué falta?", text: "Mira el trozo de la tabla, en orden, y elige el elemento que falta en el hueco. ¡Es el mejor entrenamiento para La Gran Cadena!" });
    },
  };
})();
