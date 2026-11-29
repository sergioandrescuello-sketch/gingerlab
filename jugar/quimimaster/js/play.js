/* =========================================================
   QuimiMaster · marco común de los juegos: arranque, marcador, salida, resultado,
   medallas y reto diario. Cada juego (g-*.js) se registra en GX.MOD[id].
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  GX.GAMES = [
    { id: "chain", name: "La Gran Cadena", desc: "Escribe de memoria los 118 símbolos en orden", c1: "#ff9a4d", c2: "#e8463a", cd: "#9c2b1f", wide: true },
    { id: "blank", name: "Tabla en blanco", desc: "Arrastra cada elemento a su casilla", c1: "#20c997", c2: "#0b7f6a", cd: "#075c4c" },
    { id: "flash", name: "Símbolo relámpago", desc: "Nombre y símbolo contra el reloj", c1: "#fcc419", c2: "#f08c00", cd: "#a35f00" },
    { id: "gap", name: "¿Qué falta?", desc: "Completa el hueco de la cadena", c1: "#ff8787", c2: "#d6336c", cd: "#8f1f49" },
    { id: "memo", name: "Memotest", desc: "Junta cada símbolo con su nombre", c1: "#9775fa", c2: "#5f3dc4", cd: "#3b2584" },
    { id: "det", name: "Detective de elementos", desc: "Encuentra al sospechoso en la tabla", c1: "#4dabf7", c2: "#1864ab", cd: "#0f3f6e" },
  ];
  GX.GAME = {};
  GX.GAMES.forEach((g) => (GX.GAME[g.id] = g));
  GX.MOD = GX.MOD || {};

  /* ---------- Dibujos de los juegos (mosaicos del menú) ---------- */
  const W = (body) => `<svg viewBox="0 0 80 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  const T = (x, y, s, t, size = 15) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${size}" fill="${s}">${t}</text>`;
  GX.GAME_ART = {
    chain: W(`<g fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="3"><rect x="3" y="20" width="24" height="24" rx="7"/><rect x="28" y="20" width="24" height="24" rx="7"/><rect x="53" y="20" width="24" height="24" rx="7"/></g>${T(15, 38, "#fff", "H")}${T(40, 38, "#fff", "He", 13)}${T(65, 38, "#fff", "Li", 13)}<path d="M8 52 H72" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"/>`),
    blank: W(`<g fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="4 3"><rect x="6" y="8" width="18" height="18" rx="4"/><rect x="31" y="32" width="18" height="18" rx="4"/><rect x="56" y="8" width="18" height="18" rx="4"/></g><rect x="6" y="32" width="18" height="18" rx="4" fill="#fff"/><rect x="31" y="8" width="18" height="18" rx="4" fill="rgba(255,255,255,.45)"/><g transform="rotate(-10 64 44)"><rect x="54" y="34" width="22" height="22" rx="5" fill="#fff" stroke="#0b7f6a" stroke-width="2"/>${T(65, 51, "#0b7f6a", "C", 14)}</g>`),
    flash: W(`<path d="M44 2 L18 36 H36 L30 62 L60 24 H42 Z" fill="#fff" stroke="rgba(0,0,0,.15)" stroke-width="2" stroke-linejoin="round"/>${T(64, 58, "#fff", "Na", 14)}`),
    gap: W(`<g fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="2.6"><rect x="2" y="20" width="18" height="22" rx="5"/><rect x="22" y="20" width="18" height="22" rx="5"/><rect x="62" y="20" width="16" height="22" rx="5"/></g><rect x="42" y="18" width="18" height="26" rx="5" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 3"/>${T(11, 36, "#fff", "C", 13)}${T(31, 36, "#fff", "N", 13)}${T(51, 37, "#fff", "?", 17)}${T(70, 36, "#fff", "F", 13)}`),
    memo: W(`<g transform="rotate(-10 24 32)"><rect x="8" y="10" width="30" height="42" rx="7" fill="#fff"/>${T(23, 38, "#5f3dc4", "Fe", 15)}</g><g transform="rotate(10 56 32)"><rect x="42" y="10" width="30" height="42" rx="7" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="3"/>${T(57, 36, "#fff", "?", 18)}</g>`),
    det: W(`<circle cx="32" cy="28" r="18" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="5"/><path d="M45 41 L64 58" stroke="#fff" stroke-width="8" stroke-linecap="round"/>${T(32, 34, "#fff", "Fe", 16)}`),
  };

  /* ---------- Partida en curso ---------- */
  let run = null;
  GX.run = () => run;

  GX.play = (id, opts = {}) => {
    const lv = opts.level || GX.level();
    if (!opts.daily && !GX.levelOpen(lv)) { GX.openPaywall({ from: "level" }); return; }
    endRun();
    const G = GX.GAME[id];
    const mod = GX.MOD[id];
    if (!G || !mod) return;
    const me = { id, lv, opts, alive: true, timers: new Set(), cleanups: [], hide: [], newCards: 0, upCards: 0, t0: Date.now() };
    run = me;
    const screen = $("#screen-game");
    screen.className = `screen screen-game active g-${id}`;
    $("#game-title").innerHTML = opts.daily ? "📅 Reto del día" : `${esc(G.name)}`;
    $("#hud").innerHTML = "";
    const body = $("#gbody");
    body.innerHTML = "";
    body.className = `gbody gb-${id}`;
    GX.show("game");
    screen.className = `screen screen-game active g-${id}`;
    const ctx = {
      id, level: lv, opts, body, run: me,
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
      // suma un acierto a la carta del elemento (el resumen se muestra al final)
      collect: (z) => {
        const r = GX.collect(z);
        if (r === "new") me.newCards++;
        if (r === "up") me.upCards++;
        GX.save();
        return r;
      },
      finish: (res) => finish(me, res),
    };
    mod.start(ctx);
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
    const ok = await GX.modal({ emoji: "🚪", title: "¿Salir del juego?", text: "Las cartas que ganaste se guardan, pero esta partida no cuenta.", buttons: [{ label: "Seguir jugando", cls: "ghost", value: false }, { label: "Salir", cls: "red", value: true }] });
    if (ok && run === me) { endRun(); GX.show("home", { push: false }); }
    else if (run === me && me.resume) me.resume();
  };

  /* ---------- Resultado ---------- */
  function finish(me, res) {
    if (run !== me || !me.alive) return;
    const st = GX.state;
    const stars = GX.clamp(res.stars || 0, 0, 3);
    let record = res.record || "";
    if (!res.noBest && !me.opts.daily) {
      const key = `${me.id}:${me.lv}`;
      const prev = st.best[key] || { score: 0, stars: 0 };
      if ((res.score || 0) > prev.score && prev.score > 0 && !record) record = "🏆 ¡Nuevo récord!";
      st.best[key] = { score: Math.max(prev.score, res.score || 0), stars: Math.max(prev.stars, stars) };
    }
    st.stats.games++;
    if (me.opts.daily) markDaily();
    const fresh = checkMedals();
    GX.save();
    const newCards = me.newCards, upCards = me.upCards;
    endRun();
    renderResults(me, res, stars, record, newCards, upCards);
    if (stars >= 3) { GX.sfx("win"); setTimeout(() => GX.celebrate(), 450); } else if (stars > 0) GX.sfx("win");
    fresh.forEach((m, i) => setTimeout(() => { GX.sfx("medal"); GX.toast({ icon: m.e, title: `¡Medalla: ${m.name}!`, sub: m.desc, ms: 2800 }); }, 900 + i * 400));
  }

  function renderResults(me, res, stars, record, newCards, upCards) {
    const el = $("#screen-results");
    const expr = stars >= 3 ? "star" : stars >= 1 ? "happy" : "sad";
    const cardsLine = newCards || upCards ? `<div class="res-cards">🃏 ${newCards ? `${newCards} ${newCards === 1 ? "carta nueva" : "cartas nuevas"}` : ""}${newCards && upCards ? " · " : ""}${upCards ? `${upCards} ${upCards === 1 ? "carta subió" : "cartas subieron"} de nivel` : ""}</div>` : "";
    const review = (res.review || []).filter((z) => GX.EL[z]);
    el.innerHTML = `<div class="wrap results">
      <div class="res-mascot">${GX.mascot(expr)}</div>
      <div class="res-title">${esc(res.title || (stars >= 3 ? "¡Excelente!" : stars >= 1 ? "¡Bien hecho!" : "¡Sigue practicando!"))}</div>
      ${res.sub ? `<div class="res-sub">${esc(res.sub)}</div>` : ""}
      ${res.hideStars ? "" : `<div class="res-stars">${[0, 1, 2].map((i) => `<span class="s ${i < stars ? "on" : ""}">⭐</span>`).join("")}</div>`}
      ${record ? `<div class="record">${esc(record)}</div>` : ""}
      <div class="res-stats">${(res.stats || []).map((s) => `<div class="res-stat"><b>${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join("")}</div>
      ${cardsLine}
      ${review.length ? `<div class="review"><h3>Para repasar</h3><div class="review-list">${review.slice(0, 12).map((z) => `<button class="rchip" data-z="${z}" style="${GX.famStyle(GX.EL[z])}"><b>${esc(GX.EL[z].sym)}</b> ${esc(GX.EL[z].name)}</button>`).join("")}</div></div>` : ""}
      ${res.diploma ? `<button class="btn gold block" data-act="diploma">📜 Ver mi diploma</button>` : ""}
      ${res.upsell && !GX.isPremium() ? `<button class="btn gold block" data-act="upsell">🌟 Seguir con QuimiMaster Completo</button>` : ""}
      <div class="res-actions">
        <button class="btn ghost-dark" data-act="menu">Menú</button>
        ${me.opts.daily ? "" : `<button class="btn green" data-act="again">Otra vez</button>`}
      </div></div>`;
    GX.show("results");
    $$(".rchip", el).forEach((b) => (b.onclick = () => { GX.sfx("tap"); GX.openElement(+b.dataset.z); }));
    $("[data-act=menu]", el).onclick = () => { GX.sfx("tap"); GX.show("home", { push: false }); };
    const ag = $("[data-act=again]", el);
    if (ag) ag.onclick = () => { GX.sfx("tap"); GX.play(me.id, Object.assign({}, me.opts, { seed: undefined })); };
    const dp = $("[data-act=diploma]", el);
    if (dp) dp.onclick = () => { GX.sfx("tap"); GX.openDiploma(res.diploma); };
    const up = $("[data-act=upsell]", el);
    if (up) up.onclick = () => { GX.sfx("tap"); GX.openPaywall({ from: "results" }); };
  }

  /* ---------- Reto diario ---------- */
  GX.dailyLevel = () => (GX.levelOpen(GX.level()) ? GX.level() : 1);
  GX.startDaily = () => GX.play("flash", { daily: true, seed: "quimi-" + GX.today(), level: GX.dailyLevel() });
  GX.streakAlive = () => {
    const d = GX.state.daily;
    return d.streak > 0 && (d.last === GX.today() || d.last === GX.dayOffset(GX.today(), -1));
  };
  // la racha que quedará al terminar el reto de hoy
  GX.nextStreak = () => {
    const d = GX.state.daily, t = GX.today();
    if (d.done[t]) return d.streak;
    return d.last === GX.dayOffset(t, -1) ? d.streak + 1 : 1;
  };
  function markDaily() {
    const d = GX.state.daily;
    const t = GX.today();
    if (d.done[t]) return;
    d.done[t] = true;
    d.streak = d.last === GX.dayOffset(t, -1) ? d.streak + 1 : 1;
    d.last = t;
    d.best = Math.max(d.best, d.streak);
    const keys = Object.keys(d.done).sort();
    while (keys.length > 40) delete d.done[keys.shift()];
  }

  /* ---------- Medallas ---------- */
  GX.chainMax = () => Math.max(0, ...Object.values(GX.state.chain).map((c) => c.reach || 0));
  const S = () => GX.state.stats;
  GX.MEDALS = [
    { id: "first", e: "🧪", name: "Primer experimento", desc: "Termina tu primera partida", prog: () => [Math.min(S().games, 1), 1] },
    { id: "cards10", e: "🃏", name: "Coleccionista", desc: "Consigue 10 cartas", prog: () => [GX.cardCount(), 10] },
    { id: "cards50", e: "🗂️", name: "Gran coleccionista", desc: "Consigue 50 cartas", prog: () => [GX.cardCount(), 50], prem: true },
    { id: "cards118", e: "👑", name: "Tabla completa", desc: "Consigue las 118 cartas", prog: () => [GX.cardCount(), 118], prem: true },
    { id: "chain20", e: "🥉", name: "Cadena de bronce", desc: "Llega al elemento 20 en la Gran Cadena", prog: () => [GX.chainMax(), 20], prem: true },
    { id: "chain54", e: "🥈", name: "Cadena de plata", desc: "Llega al elemento 54 en la Gran Cadena", prog: () => [GX.chainMax(), 54], prem: true },
    { id: "chain118", e: "🥇", name: "Cadena de oro", desc: "Escribe los 118 símbolos en orden", prog: () => [GX.chainMax(), 118], prem: true },
    { id: "master", e: "🧠", name: "Memoria de maestro", desc: "Completa la Gran Cadena en nivel Maestro", prog: () => [GX.state.chain[3] && GX.state.chain[3].done ? 1 : 0, 1], prem: true },
    { id: "tricky", e: "🦊", name: "Caza traicioneros", desc: "Acierta en la Gran Cadena los 12 símbolos que no se parecen a su nombre (Na, K, Fe…)", prog: () => [GX.TRICKY.filter((z) => GX.state.tricky[z]).length, 12], prem: true },
    { id: "flash20", e: "⚡", name: "Rayo veloz", desc: "20 aciertos en un Símbolo relámpago", prog: () => [S().flashBest, 20] },
    { id: "gap10", e: "🔍", name: "Sin huecos", desc: "Acierta las 10 preguntas de un ¿Qué falta?", prog: () => [S().gapPerfect, 1] },
    { id: "det3", e: "🔎", name: "Detective estrella", desc: "Resuelve 3 rondas de casos sin errores", prog: () => [S().detClean, 3] },
    { id: "memo3", e: "🐘", name: "Memoria de elefante", desc: "Gana 3 estrellas en el Memotest", prog: () => [S().memoGood, 1] },
    { id: "blank1", e: "🧩", name: "Tabla perfecta", desc: "Completa una Tabla en blanco sin errores", prog: () => [S().blankClean, 1] },
    { id: "streak3", e: "🔥", name: "Racha de 3", desc: "Juega el reto del día 3 días seguidos", prog: () => [GX.state.daily.best, 3] },
    { id: "streak7", e: "🌋", name: "Racha de 7", desc: "Juega el reto del día 7 días seguidos", prog: () => [GX.state.daily.best, 7] },
    { id: "stars30", e: "⭐", name: "Lluvia de estrellas", desc: "Junta 30 estrellas", prog: () => [GX.totalStars(), 30] },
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

  /* ---------- Ayudas para los juegos ---------- */
  // opciones parecidas: mismo comienzo de símbolo, misma familia o números cercanos
  GX.similar = (e, pool, rng, n = 3) => {
    const others = pool.filter((x) => x.z !== e.z);
    const score = (x) => (x.sym[0] === e.sym[0] ? 3 : 0) + (x.fam === e.fam ? 2 : 0) + (Math.abs(x.z - e.z) <= 4 ? 1 : 0) + rng.next();
    return others.sort((a, b) => score(b) - score(a)).slice(0, Math.max(n * 2, 6)).sort(() => rng.next() - 0.5).slice(0, n);
  };
  // barra de tiempo reutilizable
  GX.timeBar = () => `<div class="tbar"><i></i></div>`;
  GX.setBar = (root, frac) => {
    const i = root && root.querySelector(".tbar i");
    if (!i) return;
    i.style.transform = `scaleX(${GX.clamp(frac, 0, 1)})`;
    i.parentElement.classList.toggle("low", frac < 0.3);
  };
  GX.explainOnce = (key, data) => {
    if (GX.state.tut[key]) return Promise.resolve();
    GX.state.tut[key] = true;
    GX.save();
    return GX.modal(Object.assign({ buttons: [{ label: "¡Vamos!", cls: "green", value: true }] }, data));
  };
})();
