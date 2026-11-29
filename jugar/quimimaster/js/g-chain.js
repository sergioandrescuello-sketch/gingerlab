/* =========================================================
   QuimiMaster · La Gran Cadena: escribir de memoria los símbolos en orden (H, He, Li…)
   · Se valida solo: cada letra se compara con el símbolo que toca.
   · Barra de tiempo por elemento (Aprendiz 12 s · Explorador 8 s · Maestro 5 s) y
     cada acierto seguido suma un poco de tiempo extra.
   · A mitad del tiempo aparece la primera letra (menos en Maestro).
   · 3 electrones (vidas). Al fallar se muestra la ficha del elemento y se sigue.
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  const BASE = { 1: 12000, 2: 8000, 3: 5000 };
  const BONUS_STEP = 250, BONUS_MAX = 3000;
  const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  const PERIOD_END = [2, 10, 18, 36, 54, 86, 118];
  const norm = (s) => (s ? s[0].toUpperCase() + s.slice(1).toLowerCase() : "");

  /* ---------- Menú de la Gran Cadena ---------- */
  GX.openChainMenu = () => {
    const lv = GX.level();
    const L = GX.LEVELS[lv];
    const prem = GX.isPremium();
    const rec = GX.state.chain[lv] || {};
    const help = { 1: "Ves el nombre y el número de cada elemento.", 2: "Solo ves el número del elemento.", 3: "Sin ayudas: solo tu memoria." }[lv];
    const el = GX.sheet.open(`
      <div class="shop-head"><div class="ch-menu-m">${GX.mascot("happy")}</div><div class="shop-title">La Gran Cadena</div>
      <div class="shop-sub">Escribe los símbolos en orden: H, He, Li, Be…</div></div>
      <div class="ch-rules">
        <span>⏱️ ${BASE[lv] / 1000} s por elemento</span><span>⚛️ 3 electrones de vida</span><span>${L.emoji} ${esc(L.name)}: ${esc(help)}</span>
      </div>
      <div class="ch-rec">${rec.reach ? `🏆 Tu récord en ${esc(L.name)}: hasta el <b>${rec.reach}</b> (${esc(GX.EL[rec.reach].sym)})${rec.done && rec.time ? ` · tabla completa en <b>${GX.fmtTime(rec.time)}</b>` : ""}` : "Aún no tienes récord en este nivel. ¡Empieza!"}</div>
      <button class="btn green block" data-full>▶ Desafío completo · 1 → ${prem ? 118 : GX.FREE_CHAIN}</button>
      ${prem ? "" : `<div class="ch-free">Gratis llegas hasta el ${GX.FREE_CHAIN} (Argón). Con QuimiMaster Completo sigues hasta el 118.</div>`}
      <div class="ch-sub">Entrenar un periodo</div>
      <div class="ch-periods">${GX.PERIODS.map((P) => {
        const lock = !prem && P.to > GX.FREE_CHAIN;
        return `<button class="per-btn ${lock ? "locked" : ""}" data-p="${P.p}"><b>Periodo ${P.p}</b><span>${GX.EL[P.from].sym}–${GX.EL[P.to].sym} · ${P.to - P.from + 1} elementos</span>${lock ? "<i>🔒</i>" : ""}</button>`;
      }).join("")}</div>
      <div class="sheet-actions"><button class="btn ghost block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
    $("[data-full]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); GX.play("chain", { mode: "full" }); };
    $$("[data-p]", el).forEach((b) => (b.onclick = () => {
      GX.sfx("tap");
      if (b.classList.contains("locked")) { GX.openPaywall({ from: "chain" }); return; }
      GX.sheet.close();
      GX.play("chain", { mode: "period", period: +b.dataset.p });
    }));
  };

  /* ---------- Diploma ---------- */
  GX.openDiploma = (d) => {
    d = d || {};
    const L = GX.LEVELS[d.level || 1];
    const date = d.date ? GX.dateEs(d.date) : GX.dateEs(GX.today());
    const el = GX.sheet.open(`
      <div class="diploma">
        <div class="dip-top">QuimiMaster certifica que</div>
        <div class="dip-line"></div>
        <div class="dip-mid">escribió de memoria los <b>118 símbolos</b> de la tabla periódica, en orden, del hidrógeno al oganesón</div>
        <div class="dip-m">${GX.mascot("star", { still: true })}</div>
        <div class="dip-title">Memorizador de la Tabla Periódica</div>
        <div class="dip-meta">Nivel ${esc(L.name)} ${L.emoji}${d.time ? ` · ${GX.fmtTime(d.time)}` : ""} · ${esc(date)}</div>
        <div class="dip-gl"><img src="img/ginger-lab.png" alt="Ginger Lab" width="788" height="612" /></div>
      </div>
      <p class="sheet-note">Escribe tu nombre en la línea y saca una captura de pantalla para guardarlo.</p>
      <div class="sheet-actions"><button class="btn block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
  };
  GX.dateEs = (iso) => {
    const M = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} de ${M[m - 1]} de ${y}`;
  };

  /* ---------- Juego ---------- */
  GX.MOD.chain = {
    start(ctx) {
      const lv = ctx.level;
      const opts = ctx.opts;
      const prem = GX.isPremium();
      const full = opts.mode !== "period";
      const P = full ? null : GX.PERIODS[(opts.period || 1) - 1];
      const from = full ? 1 : P.from;
      const to = full ? (prem ? 118 : GX.FREE_CHAIN) : P.to;
      const g = { z: from, typed: "", lives: 3, correct: 0, streak: 0, errors: [], elapsed: 0, limit: 0, used: 0, last: 0, hinted: false, paused: true, busy: false, raf: 0, expr: "" };
      const body = ctx.body;

      const states = {};
      GX.ELEMENTS.forEach((e) => { if (e.z < from || e.z > to) states[e.z] = "off"; });
      body.innerHTML = `
        <div class="ch-mini">${GX.miniTable(states, { showSym: false })}</div>
        <div class="ch-card">
          <div class="ch-mascot" aria-hidden="true"></div>
          <div class="ch-ask"></div>
          <div class="ch-inrow"><div class="ch-input" aria-live="polite"><span class="ch-typed"></span><span class="ch-ghost"></span><i class="caret"></i></div><div class="ch-right" hidden></div></div>
          ${GX.timeBar()}
          <div class="ch-note"></div>
        </div>
        <div class="kbd" role="group" aria-label="Teclado">${ROWS.map((r) => `<div class="krow">${[...r].map((k) => `<button class="key" data-k="${k}">${k}</button>`).join("")}</div>`).join("")}</div>
        <div class="ch-fail" hidden></div>`;
      const mini = $(".ch-mini", body);
      const card = $(".ch-card", body);
      const failEl = $(".ch-fail", body);

      const setMascot = (expr) => {
        if (g.expr === expr) return;
        g.expr = expr;
        $(".ch-mascot", body).innerHTML = GX.mascot(expr);
      };
      const hud = () => ctx.hud(`<span class="lives" aria-label="${g.lives} vidas">${[0, 1, 2].map((i) => `<i class="${i < g.lives ? "on" : ""}"></i>`).join("")}</span>
        <span class="hclock">⏱ ${GX.fmtTime(g.elapsed + (g.paused ? 0 : performance.now() - g.last))}</span><span class="hcount">${g.z - from}/${to - from + 1}</span>`);

      const ask = () => {
        const e = GX.EL[g.z];
        const askEl = $(".ch-ask", body);
        if (lv === 1) askEl.innerHTML = `<span class="ch-num">N.º ${e.z}</span><span class="ch-name">${esc(e.name)}</span>`;
        else if (lv === 2) askEl.innerHTML = `<span class="ch-num">N.º</span><span class="ch-name big">${e.z}</span>`;
        else askEl.innerHTML = `<span class="ch-num">Elemento siguiente</span><span class="ch-name big">?</span>`;
        g.typed = "";
        g.hinted = false;
        g.used = 0;
        g.limit = BASE[lv] + Math.min(g.streak * BONUS_STEP, BONUS_MAX);
        drawInput();
        $(".ch-note", body).textContent = g.streak >= 4 ? `🔥 Racha de ${g.streak}: +${GX.fmt(Math.min(g.streak * BONUS_STEP, BONUS_MAX) / 1000, 1)} s` : "";
        GX.miniSet(mini, g.z, "now");
        $(".ch-right", body).hidden = true;
        $(".ch-input", body).classList.remove("bad", "frozen");
        setMascot("think");
        resume();
      };
      const drawInput = (bad = false) => {
        const e = GX.EL[g.z];
        $(".ch-typed", body).textContent = g.typed;
        $(".ch-input", body).classList.toggle("bad", bad);
        $(".ch-ghost", body).textContent = g.hinted && !g.typed ? e.sym[0] : "";
      };

      const loop = () => {
        if (!ctx.alive() || g.paused) return;
        const now = performance.now();
        const used = g.used + (now - g.last);
        const frac = 1 - used / g.limit;
        GX.setBar(card, frac);
        if (!g.hinted && lv < 3 && frac <= 0.5) { g.hinted = true; drawInput(); GX.sfx("hint"); }
        if (frac < 0.3) setMascot("scared");
        if (used >= g.limit) { fail("time"); return; }
        hud();
        g.raf = requestAnimationFrame(loop);
      };
      const pause = () => {
        if (g.paused) return;
        const now = performance.now();
        g.used += now - g.last;
        g.elapsed += now - g.last;
        g.paused = true;
        cancelAnimationFrame(g.raf);
      };
      const resume = () => {
        if (!g.paused || g.busy || !ctx.alive()) return;
        g.paused = false;
        g.last = performance.now();
        g.raf = requestAnimationFrame(loop);
      };
      ctx.run.resume = () => { if (!g.busy) resume(); };
      ctx.onHide(pause);
      const onVis = () => { if (!document.hidden && ctx.alive() && !GX.modalOpen() && !g.busy) resume(); };
      document.addEventListener("visibilitychange", onVis);
      ctx.onEnd(() => { document.removeEventListener("visibilitychange", onVis); document.removeEventListener("keydown", onKeyDown); cancelAnimationFrame(g.raf); });

      const press = (k) => {
        if (g.paused || g.busy) return;
        const e = GX.EL[g.z];
        const t = norm(g.typed + k);
        GX.sfx("key");
        if (e.sym.toLowerCase().startsWith(t.toLowerCase())) {
          g.typed = t;
          drawInput();
          if (t === e.sym) ok();
        } else {
          g.typed = t;
          drawInput(true);
          fail("wrong");
        }
      };
      $$(".key", body).forEach((b) => b.addEventListener("pointerdown", (ev) => { ev.preventDefault(); b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 120); press(b.dataset.k); }));
      const onKeyDown = (ev) => {
        if (GX.current !== "game" || GX.modalOpen()) return;
        if (/^[a-zA-Z]$/.test(ev.key)) { ev.preventDefault(); press(ev.key.toUpperCase()); }
        else if (ev.key === "Enter" && !failEl.hidden) { const b = $("[data-go]", failEl); if (b) b.click(); }
      };
      document.addEventListener("keydown", onKeyDown);

      const ok = () => {
        pause();
        const e = GX.EL[g.z];
        g.correct++;
        g.streak++;
        ctx.collect(e.z);
        GX.miniSet(mini, e.z, "ok");
        GX.sfx("tick");
        GX.buzz(12);
        $(".ch-input", body).classList.add("good");
        if (GX.TRICKY.includes(e.z) && full) {
          if (!GX.state.tricky[e.z]) GX.state.tricky[e.z] = true;
          GX.sfx("tricky");
          GX.floatAt("¡Traicionero!", $(".ch-input", body), "violet");
          setMascot("star");
        }
        const endP = PERIOD_END.indexOf(e.z);
        if (endP >= 0 && e.z < to) {
          GX.sfx("period");
          GX.toast({ icon: "🎉", title: `¡Periodo ${endP + 1} completo!`, sub: `Del ${GX.EL[GX.PERIODS[endP].from].sym} al ${e.sym}`, ms: 1300 });
          setMascot("star");
        }
        // se avanza al tiro (sin bloquear el teclado) y el destello verde se apaga solo
        const inp = $(".ch-input", body);
        ctx.later(() => inp.classList.remove("good"), 160);
        next();
      };

      // al fallar: 1,5 s congelado mostrando lo escrito (la letra mala en rojo) y el símbolo correcto en verde;
      // después aparece la tarjeta con la comparación y la ficha del elemento
      const FREEZE = 1500;
      const fail = (why) => {
        pause();
        const e = GX.EL[g.z];
        g.lives--;
        g.streak = 0;
        g.errors.push(e.z);
        GX.miniSet(mini, e.z, "bad");
        GX.sfx("bad");
        GX.buzz([30, 40, 30]);
        setMascot("sad");
        hud();
        g.busy = true;
        const typed = g.typed;
        let k = 0;
        while (k < typed.length && k < e.sym.length && typed[k].toLowerCase() === e.sym[k].toLowerCase()) k++;
        const inp = $(".ch-input", body);
        inp.classList.add("frozen");
        $(".ch-typed", body).innerHTML = why === "time" ? "" : `${esc(typed.slice(0, k))}<span class="x">${esc(typed.slice(k))}</span>`;
        $(".ch-ghost", body).textContent = why === "time" ? "⏰" : "";
        const right = $(".ch-right", body);
        right.innerHTML = `<span>era</span><b>${esc(e.sym)}</b>`;
        right.hidden = false;
        ctx.later(() => showCard(e, why, typed, k), FREEZE);
      };

      const showCard = (e, why, typed, k) => {
        const F = GX.FAMILIES[e.fam];
        const last = g.lives <= 0;
        failEl.innerHTML = `<div class="fail-box">
          <div class="fail-why">${why === "time" ? "⏰ ¡Se acabó el tiempo!" : "✋ ¡Esa no era!"}</div>
          <div class="fail-cmp">${why === "time" ? `<span>No alcanzaste a escribirlo</span>` : `<span>Escribiste <b class="x">${esc(typed.slice(0, k))}<u>${esc(typed.slice(k))}</u></b></span>`}<span>Era <b class="v">${esc(e.sym)}</b></span></div>
          <div class="fail-card" style="${GX.famStyle(e)}"><span class="fz">${e.z}</span><b>${esc(e.sym)}</b><span>${esc(e.name)}</span></div>
          <div class="fail-fam">${esc(F.label)} · periodo ${e.p}${GX.TRICKY.includes(e.z) ? " · <b>¡símbolo traicionero!</b>" : ""}</div>
          <div class="fail-fact">💡 ${esc(e.fact)}</div>
          <div class="fail-lives">${last ? "Se acabaron tus electrones" : `Te ${g.lives === 1 ? "queda 1 electrón" : `quedan ${g.lives} electrones`}`}</div>
          <button class="btn ${last ? "gold" : "green"} block" data-go>${last ? "Ver resultado" : "Seguir ›"}</button></div>`;
        failEl.hidden = false;
        $("[data-go]", failEl).onclick = () => {
          GX.sfx("tap");
          failEl.hidden = true;
          g.busy = false;
          if (last) end(false); else next();
        };
      };

      const next = () => {
        if (g.z >= to) { end(true); return; }
        g.z++;
        ask();
      };

      const end = (complete) => {
        pause();
        const reach = complete ? to : g.z - 1;
        const rec = GX.state.chain[lv] || (GX.state.chain[lv] = { reach: 0, time: 0, done: false });
        let record = "";
        let diploma = null;
        const errs = g.errors.length;
        let stars;
        if (full) {
          if (reach > rec.reach) { if (rec.reach > 0) record = `🏆 ¡Nuevo récord: hasta el ${GX.EL[reach].sym}!`; rec.reach = reach; }
          if (complete && to === 118) {
            rec.done = true;
            if (!rec.time || g.elapsed < rec.time) { if (rec.time) record = `🏆 ¡Nuevo récord de tiempo: ${GX.fmtTime(g.elapsed)}!`; rec.time = g.elapsed; }
            diploma = { level: lv, time: g.elapsed, date: GX.today() };
          }
          stars = to === 118 ? (reach >= 118 ? 3 : reach >= 54 ? 2 : reach >= 20 ? 1 : 0) : (reach >= 18 ? 3 : reach >= 12 ? 2 : reach >= 6 ? 1 : 0);
        } else stars = complete ? 3 - errs : 0;
        GX.save();
        const e = reach >= 1 ? GX.EL[reach] : null;
        const freeEnd = full && complete && to < 118;
        ctx.finish({
          score: g.correct * 10,
          stars,
          title: complete ? (to === 118 && full ? "¡Tabla completa!" : freeEnd ? `¡Llegaste al ${to}!` : `¡Periodo ${P ? P.p : ""} listo!`) : "Se acabaron los electrones",
          sub: full ? (e ? `Llegaste hasta el ${e.sym} (${e.name}), el número ${e.z}` : "¡Inténtalo otra vez!") : `Periodo ${P.p}: ${GX.EL[from].sym} → ${GX.EL[to].sym}`,
          record,
          stats: [{ v: String(g.correct), l: "aciertos" }, { v: String(errs), l: errs === 1 ? "error" : "errores" }, { v: GX.fmtTime(g.elapsed), l: "tiempo" }],
          review: g.errors,
          diploma,
          upsell: freeEnd,
          noBest: !full,
        });
      };

      hud();
      GX.explainOnce("chain", {
        emoji: "⛓️", title: "La Gran Cadena",
        text: "Escribe el símbolo de cada elemento, en orden: H, He, Li… Se revisa solo, letra por letra. Si te equivocas o se acaba el tiempo, pierdes un electrón. ¡Tienes 3!",
      }).then(() => { if (ctx.alive()) ask(); });
    },
  };
})();
