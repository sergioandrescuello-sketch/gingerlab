/* =========================================================
   BioMaster · partida: retos, respuestas, explicación, resultado y medallas
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, h, esc } = GX;

  const G = (GX.game = { active: false });
  const stage = $("#stage");
  const promptEl = $("#prompt");
  const optsEl = $("#options");
  const fbEl = $("#feedback");
  const hintBtn = $("#btn-hint");
  const noteEl = $("#board-note");
  const screenEl = $("#screen-game");

  const OK_MSG = ["¡Correcto!", "¡Muy bien!", "¡Excelente!", "¡Genial!", "¡Así se hace!", "¡Bravo!"];
  const BAD_MSG = ["¡Casi!", "¡Uy, no era!", "¡Sigue intentando!", "¡Ups!"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  /* ---------- Medallas ---------- */
  const worldFichas = (w) => Object.values(GX.FICHAS).filter((f) => f.w === w);
  const worldDone = (w) => { const L = worldFichas(w); return [L.filter((f) => GX.collected(f.id)).length, L.length]; };
  const mastered = () => Object.entries(GX.state.oa).filter(([, v]) => v.t >= 5 && v.r / v.t >= 0.8).length;
  GX.MEDALS = [
    { id: "first", emoji: "🎒", name: "Primer paso", desc: "Completa tu primera ronda", prog: (s) => [s.stats.rounds, 1] },
    { id: "streak5", emoji: "🔥", name: "En racha", desc: "5 aciertos seguidos", prog: (s) => [s.stats.bestStreak, 5] },
    { id: "streak15", emoji: "☄️", name: "Imparable", desc: "15 aciertos seguidos", prog: (s) => [s.stats.bestStreak, 15] },
    { id: "perfect", emoji: "💯", name: "Perfecto", desc: "Una ronda sin errores", prog: (s) => [s.stats.perfect, 1] },
    { id: "nohint", emoji: "🧠", name: "Sin ayuda", desc: "3 rondas perfectas sin usar pistas", prog: (s) => [s.stats.nohint, 3] },
    { id: "fichas10", emoji: "📒", name: "Cuaderno al día", desc: "10 fichas guardadas", prog: () => [GX.fichaCount(), 10] },
    { id: "fichas40", prem: true, emoji: "📚", name: "Biblioteca", desc: "40 fichas guardadas", prog: () => [GX.fichaCount(), 40] },
    { id: "fichasAll", prem: true, emoji: "🎓", name: "Enciclopedia", desc: "Guarda todas las fichas (sin contar el mundo para adultos)", prog: () => { const L = Object.values(GX.FICHAS).filter((f) => !GX.worldById[f.w].adult); return [L.filter((f) => GX.collected(f.id)).length, L.length]; } },
    { id: "senses", emoji: "👀", name: "Cinco sentidos", desc: "Guarda las fichas del mundo Sentidos y cerebro", prog: () => worldDone(1) },
    { id: "bones", emoji: "🦴", name: "Huesos duros", desc: "Guarda las fichas del mundo Huesos y músculos", prog: () => worldDone(2) },
    { id: "stars12", emoji: "⭐", name: "Constelación", desc: "Junta 12 estrellas", prog: () => [GX.totalStars(), 12] },
    { id: "stars45", prem: true, emoji: "🌌", name: "Galaxia", desc: "Junta 45 estrellas", prog: () => [GX.totalStars(), 45] },
    { id: "daily7", emoji: "📅", name: "Constancia", desc: "Desafío diario 7 días seguidos", prog: (s) => [s.daily.best, 7] },
    { id: "oa5", emoji: "🎯", name: "Puntería", desc: "Domina 5 objetivos de aprendizaje (80 % o más, con 5 intentos)", prog: () => [mastered(), 5] },
    { id: "allworlds", prem: true, emoji: "🌈", name: "Todoterreno", desc: "Juega los 7 mundos para todas las edades", prog: (s) => [GX.WORLDS.filter((w) => !w.adult && s.played[w.id]).length, GX.WORLDS.filter((w) => !w.adult).length] },
  ];
  GX.checkMedals = () => {
    for (const m of GX.MEDALS) {
      if (GX.state.medals[m.id]) continue;
      const [v, goal] = m.prog(GX.state);
      if (v >= goal) {
        GX.state.medals[m.id] = GX.today();
        GX.save();
        setTimeout(() => GX.sfx("medal"), 200);
        GX.toast({ icon: m.emoji, title: `¡Medalla: ${m.name}!`, sub: m.desc, ms: 2800 });
      }
    }
  };

  /* ---------- Inicio de partida ---------- */
  function begin(ctx) {
    const qs = ctx.qs;
    if (!qs.length) return;
    Object.assign(G, ctx, {
      active: true, i: 0, score: 0, correct: 0, streak: 0, maxStreak: 0, results: [], newF: [], hintsTotal: 0, answered: false,
    });
    $("#progress").innerHTML = qs.map(() => `<span class="seg"></span>`).join("");
    GX.show("game");
    renderQ();
  }
  GX.startWorld = (world, { sample = false, lv } = {}) => {
    lv = lv || GX.nearLevel(world, GX.state.level || 1);
    const seen = GX.state.seen[`${world}:${lv}`] || [];
    const n = sample ? GX.SAMPLE_N || 3 : 8;
    const seed = (Math.floor(Math.random() * 1e9) ^ (world * 7919)) >>> 0;
    if (sample) { GX.state.sampled[world] = true; GX.save(); }
    begin({ qs: GX.buildRound({ w: world, lv, n, seed, seen }), world, lv, daily: false, sample });
  };
  GX.startDaily = () => {
    const lv = GX.state.level || 1;
    begin({ qs: GX.buildDaily({ lv, date: GX.today(), premium: GX.isPremium(), adult: GX.state.adult7 }), world: 0, lv, daily: true, sample: false });
  };
  // para pruebas y capturas: una ronda armada a mano
  GX.playCustom = (qs, lv = 1, world = 1) => begin({ qs, world, lv, daily: false, sample: false });

  const cur = () => G.qs[G.i];

  function updateTop() {
    $$("#progress .seg").forEach((s, i) => {
      const r = G.results[i];
      s.className = "seg" + (r ? (r.ok ? " ok" : " bad") : i === G.i ? " now" : "");
    });
    $("#score").textContent = `💎 ${G.score}`;
    $("#streak").innerHTML = G.streak >= 2 ? `<span class="flame">🔥 ${G.streak}</span>` : "";
  }

  /* ---------- Avisos sobre el tablero ---------- */
  let noteTimer = 0;
  function showNote(html, kind = "hint", ms = 4200) {
    clearTimeout(noteTimer);
    noteEl.className = "board-note show " + kind + (kind === "hint" || kind === "warn" ? " bottom" : "");
    noteEl.innerHTML = html;
    if (ms) noteTimer = setTimeout(hideNote, ms);
  }
  function hideNote() { clearTimeout(noteTimer); noteEl.className = "board-note"; }

  const api = {
    done: (r) => finishReto(r),
    note: showNote,
    hints: () => G.hintsUsed,
    tip: (key, html) => {
      if (GX.state.tut[key]) return;
      GX.state.tut[key] = true; GX.save();
      const p = cur();
      setTimeout(() => { if (G.active && cur() === p && !G.answered) showNote(html, "hint", 6500); }, 600);
    },
  };

  /* ---------- Reto ---------- */
  function renderQ() {
    const p = cur();
    G.answered = false;
    screenEl.classList.remove("answered");
    G.hintsUsed = 0;
    G.t0 = performance.now();
    updateTop();
    hideNote();
    fbEl.hidden = true; fbEl.innerHTML = "";
    promptEl.innerHTML = (p.tf ? `<span class="tf-tag">Verdadero o falso</span>` : "") + esc(p.prompt);
    screenEl.dataset.k = p.k;
    hintBtn.hidden = false;
    hintBtn.classList.remove("used");
    stage.parentElement.classList.remove("anim"); void stage.offsetWidth; stage.parentElement.classList.add("anim");
    G.act = GX.acts[p.k]({ p, stage, optsEl, api, lv: G.lv });
  }

  hintBtn.addEventListener("click", () => {
    if (G.answered || !G.act) return;
    if (G.hintsUsed >= 2) return;
    G.hintsUsed++; G.hintsTotal++;
    GX.sfx("hint");
    G.act.hint();
    if (G.hintsUsed >= 2) hintBtn.classList.add("used");
  });

  function finishReto({ ok, errors = 0, tries = 1, at }) {
    if (G.answered) return;
    G.answered = true;
    screenEl.classList.add("answered");
    hintBtn.hidden = true;
    hideNote();
    const res = register(ok, { errors, tries, at });
    setTimeout(() => feedback(ok, res), ok ? 650 : 950);
  }

  function register(ok, { errors, tries, at } = {}) {
    const p = cur();
    const st = GX.state.stats;
    let pts = 0;
    const newF = [];
    if (ok) {
      pts = Math.max(4, 10 - 3 * G.hintsUsed - 2 * Math.min(errors, 2));
      G.score += pts; G.correct++; G.streak++;
      G.maxStreak = Math.max(G.maxStreak, G.streak);
      st.correct++;
      st.bestStreak = Math.max(st.bestStreak, G.streak);
      for (const id of p.fi || []) { if (GX.collect(id) === "new") { newF.push(GX.FICHAS[id]); G.newF.push(GX.FICHAS[id]); } }
      GX.sfx("ok"); GX.buzz(12);
      if (at) { GX.confetti({ x: at.x, y: at.y, count: 26, power: 0.9, spread: 0.9 }); GX.floatText(`+${pts}`, at.x, at.y - 30); }
      if (newF.length) setTimeout(() => { GX.sfx("stamp"); GX.confetti({ x: window.innerWidth / 2, y: window.innerHeight * 0.3, count: 60, power: 1.2, spread: 1.5 }); }, 380);
      if (G.streak >= 5 && G.streak % 5 === 0) setTimeout(() => { GX.sfx("streak"); GX.toast({ icon: "🔥", title: `¡Racha de ${G.streak}!`, ms: 1500 }); }, 600);
    } else {
      G.streak = 0;
      GX.sfx("bad"); GX.buzz([25, 40, 25]);
    }
    st.answered++;
    GX.noteOA(p.oa, ok);
    GX.state.played[p.w || G.world] = true;
    if (!G.daily) {
      const key = `${G.world}:${G.lv}`;
      const seen = GX.state.seen[key] || (GX.state.seen[key] = []);
      seen.push(p.key); if (seen.length > 70) seen.splice(0, seen.length - 70);
    }
    const res = { p, ok, pts, newF, hints: G.hintsUsed, errors };
    G.results.push(res);
    updateTop();
    GX.checkMedals();
    GX.save();
    return res;
  }

  /* ---------- Explicación ---------- */
  function feedback(ok, res) {
    if (!G.active) return;
    const p = cur();
    const last = G.i === G.qs.length - 1;
    const fichas = (p.fi || []).map((id) => GX.FICHAS[id]).filter(Boolean).slice(0, 2);
    const stampRow = ok
      ? res.newF.map((f) => `<div class="fb-stamp new pop"><span class="fs-ico">${GX.fichaIcon(f)}</span><span><b>¡Ficha nueva!</b><small>${esc(f.name)} · ya está en tu cuaderno</small></span></div>`).join("")
      : fichas.slice(0, 1).map((f) => `<div class="fb-stamp"><span class="fs-ico">${GX.fichaIcon(f)}</span><span><b>Repasa:</b> ${esc(GX.fichaReview(f))}</span></div>`).join("");
    const showAns = ["mc", "tf", "tap", "name"].includes(p.k);
    const sub = showAns ? `${ok ? "" : "Era "}<b>${esc(p.answerLabel)}</b>` : ok ? "" : "Repasa este tema";
    optsEl.hidden = true;
    fbEl.hidden = false;
    fbEl.innerHTML = `
      <div class="fb-head">
        <div class="fb-mascot">${GX.mascot(ok ? (G.streak >= 3 ? "star" : "happy") : "sad")}</div>
        <div class="fb-main"><div class="fb-title ${ok ? "ok" : "bad"}">${ok ? pick(OK_MSG) : pick(BAD_MSG)}</div>
          <div class="fb-sub">${sub}</div></div>
        ${ok ? `<div class="fb-pts">+${res.pts}</div>` : ""}
      </div>
      <div class="fb-scroll">
        ${p.expl ? `<p class="fb-expl">${esc(p.expl)}</p>` : ""}
        ${p.tip ? `<p class="fb-tip">💡 <b>Dato:</b> ${esc(p.tip)}</p>` : ""}
        ${stampRow}
        <div class="fb-oa">📘 ${esc(GX.oaName(p.oa))} · ${esc(GX.oaTitle(p.oa))}</div>
      </div>
      <button class="btn ${ok ? "green" : ""} block" id="btn-next">${last ? "Ver resultado 🏁" : "Continuar ➜"}</button>`;
    $("#btn-next", fbEl).onclick = () => { GX.sfx("tap"); next(); };
    const sc = $(".fb-scroll", fbEl);
    const more = () => sc.classList.toggle("more", sc.scrollTop + sc.clientHeight < sc.scrollHeight - 3);
    sc.addEventListener("scroll", more, { passive: true });
    setTimeout(more, res.newF.length ? 1050 : 520);
  }

  function next() {
    G.i++;
    if (G.i >= G.qs.length) finish(); else renderQ();
  }

  /* ---------- Resultado ---------- */
  function finish() {
    G.active = false;
    const st = GX.state;
    const total = G.qs.length;
    const pct = G.correct / total;
    const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0;
    let record = false;
    if (G.daily) {
      const today = GX.today();
      if (!st.daily.done[today]) {
        st.daily.streak = st.daily.last === GX.dayOffset(today, -1) ? st.daily.streak + 1 : 1;
        st.daily.last = today;
        st.daily.best = Math.max(st.daily.best || 0, st.daily.streak);
      }
      const prev = st.daily.done[today];
      if (!prev || G.score > prev.score) st.daily.done[today] = { score: G.score, stars, level: G.lv };
    } else if (!G.sample) {
      const key = `${G.world}:${G.lv}`;
      const prev = st.best[key];
      record = !!prev && G.score > prev.score;
      if (!prev || G.score > prev.score) st.best[key] = { score: G.score, stars: Math.max(stars, prev ? prev.stars : 0) };
      else if (stars > prev.stars) prev.stars = stars;
    }
    st.stats.rounds++;
    if (G.correct === total) { st.stats.perfect++; if (!G.hintsTotal) st.stats.nohint++; }
    GX.save();

    const L = GX.LEVELS[G.lv];
    const title = stars === 3 ? "¡Increíble!" : stars === 2 ? "¡Muy bien!" : stars === 1 ? "¡Buen intento!" : "¡A practicar!";
    const W = G.daily ? null : GX.worldById[G.world];
    const missed = [...new Map(G.results.filter((r) => !r.ok).flatMap((r) => (r.p.fi || []).map((id) => [id, GX.FICHAS[id]]))).values()].filter(Boolean).slice(0, 8);
    const el = $("#screen-results");
    el.innerHTML = `<div class="wrap results">
      <div class="res-mascot">${GX.mascot(stars >= 2 ? "star" : stars === 1 ? "happy" : "wow")}</div>
      <div class="res-title">${title}</div>
      <div class="res-sub">${G.daily ? "🎯 Desafío del día" : `${W.emoji} ${esc(W.name)}`} · ${L.emoji} ${esc(L.short)} básico</div>
      <div class="res-stars">${[0, 1, 2].map(() => `<span class="s">⭐</span>`).join("")}</div>
      ${record ? `<div class="record">🏆 ¡Nuevo récord!</div>` : ""}
      <div class="res-stats">
        <div class="res-stat"><b>${G.correct}/${total}</b><span>aciertos</span></div>
        <div class="res-stat"><b>💎 ${G.score}</b><span>puntos</span></div>
        <div class="res-stat"><b>🔥 ${G.maxStreak}</b><span>mejor racha</span></div>
      </div>
      ${G.newF.length ? `<div class="chip chip-glass">${GX.ICONS.book} +${G.newF.length} ${G.newF.length === 1 ? "ficha nueva" : "fichas nuevas"} en tu cuaderno</div>` : ""}
      ${missed.length ? `<div class="review"><h3>Para repasar</h3><div class="review-list">${missed.map((f) => `<button class="fact btnlike" data-k="${f.id}"><span class="fi-mini">${GX.fichaIcon(f)}</span> ${esc(f.name)}</button>`).join("")}</div></div>` : ""}
      ${G.sample ? `<button class="chip chip-gold" id="res-unlock">🌟 ¿Te gustó? Ver BioMaster Completo</button>` : ""}
      <div class="res-actions">
        <button class="btn ghost-dark" id="res-home">🏠 Menú</button>
        ${G.daily || (G.sample && !GX.isPremium()) ? "" : `<button class="btn green" id="res-again">🔁 Otra vez</button>`}
      </div>
    </div>`;
    GX.show("results", { push: false });
    $$(".review-list [data-k]", el).forEach((b) => b.addEventListener("click", () => { GX.sfx("tap"); GX.openFicha(b.dataset.k); }));
    $("#res-home", el).onclick = () => { GX.sfx("tap"); GX.show("home"); };
    const again = $("#res-again", el);
    if (again) again.onclick = () => { GX.sfx("tap"); GX.startWorld(G.world, { lv: G.lv }); };
    const un = $("#res-unlock", el);
    if (un) un.onclick = () => { GX.sfx("tap"); GX.openPaywall({ from: "sample" }); };

    $$(".res-stars .s", el).forEach((s, i) => {
      if (i < stars) setTimeout(() => { s.classList.add("on"); GX.sfx("star", i); }, 500 + i * 380);
    });
    setTimeout(() => {
      if (stars >= 2) { GX.sfx("win"); GX.celebrate(); }
      GX.checkMedals();
    }, 500 + stars * 380 + 100);
  }

  /* ---------- Salir ---------- */
  GX.askQuit = async () => {
    if (!G.active) return GX.show("home");
    const ok = await GX.modal({ emoji: "🚪", title: "¿Salir de la ronda?", text: "Perderás el avance de esta ronda.", buttons: [{ label: "Seguir jugando", cls: "green", value: false }, { label: "Salir", cls: "ghost", value: true }] });
    if (ok) {
      GX.sheet.close();
      G.active = false;
      GX.show("home");
    }
  };
  $("#btn-quit").addEventListener("click", () => { GX.sfx("tap"); GX.askQuit(); });
})();
