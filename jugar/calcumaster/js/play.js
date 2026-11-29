/* =========================================================
   CalcuMaster · marco común de los juegos: lista, arranque, salida, resultado,
   medallas y reto del día. Cada juego se registra en GX.MOD[id].
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  GX.GAMES = [
    { id: "ladder", name: "La Escalera", desc: "Números de a uno: verde suma, rojo resta. Cada ronda, uno más", c: "#2de2ff", wide: true },
    { id: "order", name: "Reto del 1 %", desc: "Respeta el orden de las operaciones", c: "#ff3b8b" },
    { id: "contra", name: "Contrarreloj", desc: "¿Cuántas resuelves en 60 segundos?", c: "#ffb020" },
    { id: "missing", name: "Completa el número", desc: "8 × □ = 56", c: "#8a7dff", prem: true },
    { id: "table", name: "Tablas difíciles", desc: "Del 6 al 19, sin calculadora", c: "#2dff9a", prem: true },
    { id: "duel", name: "Duelo", desc: "Dos jugadores, un teléfono", c: "#ff5c5c", prem: true },
  ];
  GX.GAME = {};
  GX.GAMES.forEach((g) => (GX.GAME[g.id] = g));
  GX.MOD = GX.MOD || {};
  GX.locked = (id) => !!(GX.GAME[id] && GX.GAME[id].prem) && !GX.isPremium();

  /* ---------- Dibujos de los mosaicos (línea neón) ---------- */
  const W = (body) => `<svg viewBox="0 0 80 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const T = (x, y, t, size = 14) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="${size}" fill="currentColor" stroke="none">${t}</text>`;
  GX.GAME_ART = {
    ladder: W(`<path d="M6 56 h14 v-12 h14 v-12 h14 v-12 h14 v-12 h12"/><rect x="50" y="34" width="20" height="18" rx="4" fill="rgba(45,255,154,.18)" stroke="#2dff9a"/>${T(60, 47, "+7", 11)}<rect x="22" y="12" width="20" height="18" rx="4" fill="rgba(255,59,92,.18)" stroke="#ff3b5c"/>${T(32, 25, "−3", 11)}`),
    order: W(`${T(40, 30, "(8−5)×4", 15)}<path d="M14 42 h52"/>${T(40, 58, "= ?", 14)}`),
    contra: W(`<circle cx="40" cy="36" r="20"/><path d="M40 36 V24 M40 36 l8 6 M34 10 h12 M40 10 v6"/>`),
    missing: W(`${T(26, 38, "8×", 16)}<rect x="40" y="24" width="18" height="20" rx="4" stroke-dasharray="4 3"/>${T(70, 38, "=56", 10)}`),
    table: W(`<path d="M8 10 h64 v44 h-64z M8 25 h64 M8 40 h64 M30 10 v44 M52 10 v44"/>${T(41, 36, "91", 11)}`),
    duel: W(`<circle cx="20" cy="22" r="7"/><path d="M8 50 c0 -10 6 -16 12 -16 s12 6 12 16"/><circle cx="60" cy="22" r="7"/><path d="M48 50 c0 -10 6 -16 12 -16 s12 6 12 16"/>${T(40, 30, "VS", 11)}`),
  };

  /* ---------- Partida en curso ---------- */
  let run = null;
  GX.run = () => run;

  GX.play = (id, opts = {}) => {
    if (!opts.daily && GX.locked(id)) { GX.openPaywall({ from: id }); return; }
    endRun();
    const G = GX.GAME[id];
    if (!G && !opts.daily) return;
    const me = { id, opts, alive: true, timers: new Set(), cleanups: [], hide: [], t0: Date.now() };
    run = me;
    const screen = $("#screen-game");
    $("#game-title").textContent = opts.daily ? "Reto del día" : G.name;
    $("#hud").innerHTML = "";
    const body = $("#gbody");
    body.innerHTML = "";
    body.className = `gbody gb-${opts.daily ? "daily" : id}`;
    GX.show("game");
    screen.className = `screen screen-game active g-${opts.daily ? "daily" : id}`;
    screen.style.setProperty("--gc", opts.daily ? "#2de2ff" : G.c);
    const ctx = {
      id, opts, body, run: me,
      rng: GX.rng(opts.seed),
      alive: () => run === me && me.alive,
      hud: (html) => { if (run === me) $("#hud").innerHTML = html; },
      later: (fn, ms) => {
        const t = setTimeout(() => { me.timers.delete(t); if (run === me && me.alive) fn(); }, ms);
        me.timers.add(t);
        return t;
      },
      onEnd: (fn) => me.cleanups.push(fn),
      onHide: (fn) => me.hide.push(fn),
      finish: (res) => finish(me, res),
    };
    (GX.MOD[id] || GX.MOD.quiz).start(ctx);
  };

  function endRun() {
    if (!run) return;
    const r = run;
    r.alive = false;
    r.timers.forEach((t) => clearTimeout(t));
    r.cleanups.forEach((fn) => { try { fn(); } catch (e) { /* nada */ } });
    run = null;
  }
  GX.endRun = endRun;

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && run) run.hide.forEach((fn) => { try { fn(); } catch (e) { /* nada */ } });
  });

  GX.askQuit = async () => {
    if (!run) { GX.show("home", { push: false }); return; }
    const me = run;
    me.hide.forEach((fn) => { try { fn(); } catch (e) { /* nada */ } });
    const ok = await GX.modal({ emoji: "🚪", title: "¿Salir del juego?", text: "Esta partida no se guardará.", buttons: [{ label: "Seguir jugando", cls: "ghost", value: false }, { label: "Salir", cls: "red", value: true }] });
    if (ok && run === me) { endRun(); GX.show("home", { push: false }); }
    else if (run === me && me.resume) me.resume();
  };

  /* ---------- Resultado ---------- */
  function finish(me, res) {
    if (run !== me || !me.alive) return;
    const st = GX.state;
    const stars = GX.clamp(res.stars || 0, 0, 3);
    let record = res.record || "";
    const score = res.score || 0;
    if (!res.noBest && !me.opts.daily) {
      const prev = st.best[me.id] || { score: 0, stars: 0 };
      if (score > prev.score && prev.score > 0 && !record) record = "🏆 ¡Nuevo récord!";
      st.best[me.id] = { score: Math.max(prev.score, score), stars: Math.max(prev.stars, stars) };
    }
    st.stats.games++;
    st.stats.points += score;
    if (me.opts.daily) markDaily();
    const fresh = checkMedals();
    GX.save();
    endRun();
    renderResults(me, res, stars, record);
    if (stars >= 3) { GX.sfx("win"); setTimeout(() => GX.celebrate(), 400); } else if (stars > 0) GX.sfx("win");
    fresh.forEach((m, i) => setTimeout(() => { GX.sfx("medal"); GX.toast({ icon: m.e, title: `Medalla: ${m.name}`, sub: m.desc, ms: 2800 }); }, 900 + i * 400));
  }

  function renderResults(me, res, stars, record) {
    const el = $("#screen-results");
    const expr = stars >= 3 ? "star" : stars >= 1 ? "ok" : "error";
    const review = (res.review || []).slice(0, 8);
    el.innerHTML = `<div class="wrap results">
      <div class="res-mascot">${GX.mascot(expr)}</div>
      <div class="res-title">${esc(res.title || "Partida terminada")}</div>
      ${res.sub ? `<div class="res-sub">${esc(res.sub)}</div>` : ""}
      ${res.hideScore ? "" : `<div class="res-score"><span>Puntaje</span><b>${GX.fmtPts(res.score || 0)}</b></div>`}
      ${res.hideStars ? "" : `<div class="res-stars">${[0, 1, 2].map((i) => `<span class="s ${i < stars ? "on" : ""}">★</span>`).join("")}</div>`}
      ${record ? `<div class="record">${esc(record)}</div>` : ""}
      <div class="res-stats">${(res.stats || []).map((s) => `<div class="res-stat"><b>${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join("")}</div>
      ${review.length ? `<div class="review"><h3>Para repasar</h3>${review.map((q) => `<div class="rev"><div class="rev-q">${esc(q.expr)} = <b>${esc(GX.fmtN(q.answer))}</b>${q.picked !== undefined && q.picked !== null ? `<span class="rev-x">tu respuesta: ${esc(GX.fmtN(q.picked))}</span>` : ""}</div><div class="steps">${q.steps.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>`).join("")}</div>` : ""}
      ${res.upsell && !GX.isPremium() ? `<button class="btn gold block" data-act="upsell">Seguir con CalcuMaster Completo</button>` : ""}
      <div class="res-actions">
        <button class="btn ghost" data-act="menu">Menú</button>
        ${me.opts.daily ? "" : `<button class="btn cyan" data-act="again">Otra vez</button>`}
      </div></div>`;
    GX.show("results");
    $("[data-act=menu]", el).onclick = () => { GX.sfx("tap"); GX.show("home", { push: false }); };
    const ag = $("[data-act=again]", el);
    if (ag) ag.onclick = () => { GX.sfx("tap"); GX.play(me.id, Object.assign({}, me.opts, { seed: undefined })); };
    const up = $("[data-act=upsell]", el);
    if (up) up.onclick = () => { GX.sfx("tap"); GX.openPaywall({ from: "results" }); };
  }

  /* ---------- Reto del día ---------- */
  GX.startDaily = () => GX.play("daily", { daily: true, seed: "calcu-" + GX.today() });
  GX.streakAlive = () => { const d = GX.state.daily; return d.streak > 0 && (d.last === GX.today() || d.last === GX.dayOffset(GX.today(), -1)); };
  GX.nextStreak = () => { const d = GX.state.daily, t = GX.today(); if (d.done[t]) return d.streak; return d.last === GX.dayOffset(t, -1) ? d.streak + 1 : 1; };
  function markDaily() {
    const d = GX.state.daily, t = GX.today();
    if (d.done[t]) return;
    d.done[t] = true;
    d.streak = d.last === GX.dayOffset(t, -1) ? d.streak + 1 : 1;
    d.last = t;
    d.best = Math.max(d.best, d.streak);
    const keys = Object.keys(d.done).sort();
    while (keys.length > 40) delete d.done[keys.shift()];
  }

  /* ---------- Medallas ---------- */
  const S = () => GX.state.stats;
  const L = () => GX.state.ladder.round;
  const per = (id) => (S().perfect[id] ? 1 : 0);
  GX.MEDALS = [
    { id: "first", e: "🧮", name: "Primer cálculo", desc: "Termina tu primera partida", prog: () => [Math.min(S().games, 1), 1] },
    { id: "lad5", e: "🪜", name: "Primeros peldaños", desc: "Supera la ronda 5 de La Escalera", prog: () => [L(), 5] },
    { id: "lad10", e: "🧗", name: "Media escalera", desc: "Supera la ronda 10 de La Escalera", prog: () => [L(), 10] },
    { id: "lad15", e: "🏔️", name: "Cumbre", desc: "Supera la ronda 15 de La Escalera", prog: () => [L(), 15], prem: true },
    { id: "lad20", e: "🚀", name: "Memoria de acero", desc: "Supera la ronda 20 de La Escalera", prog: () => [L(), 20], prem: true },
    { id: "order10", e: "🎯", name: "Del 1 %", desc: "10 de 10 en el Reto del 1 %", prog: () => [per("order"), 1] },
    { id: "fast10", e: "⚡", name: "Rayo", desc: "10 bonificaciones rápidas en una partida", prog: () => [S().bestFast, 10] },
    { id: "contra25", e: "⏱️", name: "Contra el reloj", desc: "25 aciertos en un Contrarreloj", prog: () => [S().contraBest, 25] },
    { id: "missing10", e: "🧩", name: "Sin huecos", desc: "10 de 10 en Completa el número", prog: () => [per("missing"), 1], prem: true },
    { id: "table10", e: "✖️", name: "Tablas de acero", desc: "10 de 10 en Tablas difíciles", prog: () => [per("table"), 1], prem: true },
    { id: "duel1", e: "⚔️", name: "Retador", desc: "Juega un Duelo", prog: () => [S().duels, 1], prem: true },
    { id: "streak3", e: "🔥", name: "Racha de 3", desc: "Juega el reto del día 3 días seguidos", prog: () => [GX.state.daily.best, 3] },
    { id: "streak7", e: "🌋", name: "Racha de 7", desc: "Juega el reto del día 7 días seguidos", prog: () => [GX.state.daily.best, 7] },
    { id: "pts10k", e: "💎", name: "10.000 puntos", desc: "Junta 10.000 puntos en total", prog: () => [S().points, 10000] },
    { id: "pts50k", e: "👑", name: "50.000 puntos", desc: "Junta 50.000 puntos en total", prog: () => [S().points, 50000] },
  ];
  function checkMedals() {
    const fresh = [];
    GX.MEDALS.forEach((m) => {
      if (GX.state.medals[m.id]) return;
      const [a, b] = m.prog();
      if (a >= b) { GX.state.medals[m.id] = GX.today(); fresh.push(m); }
    });
    return fresh;
  }
  GX.checkMedals = checkMedals;

  /* ---------- Barra de tiempo ---------- */
  GX.setBar = (bar, frac) => {
    if (!bar) return;
    const i = bar.querySelector("i");
    i.style.transform = `scaleX(${GX.clamp(frac, 0, 1)})`;
    bar.classList.toggle("low", frac < 0.25);
  };
})();
