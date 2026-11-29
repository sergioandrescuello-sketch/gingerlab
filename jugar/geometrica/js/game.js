/* =========================================================
   GeoMétrica · partida: problemas, trazos, respuestas, explicación, resultado y medallas
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, h, esc } = GX;

  const G = (GX.game = { active: false });
  const boardBox = $("#board");
  const promptEl = $("#prompt");
  const optsEl = $("#options");
  const fbEl = $("#feedback");
  const hintBtn = $("#btn-hint");
  const noteEl = $("#board-note");
  const chipEl = $("#aux-chip");
  const screenEl = $("#screen-game");
  let board = null;

  const OK_MSG = ["¡Correcto!", "¡Muy bien!", "¡Excelente!", "¡Genial!", "¡Así se hace!", "¡Bravo!"];
  const BAD_MSG = ["¡Casi!", "¡Uy, no era!", "¡Sigue intentando!", "¡Ups!"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  /* ---------- Medallas ---------- */
  const bestStars3 = (s, suffix) => (Object.entries(s.best).some(([k, v]) => k.endsWith(suffix) && v.stars >= 3) ? 1 : 0);
  GX.MEDALS = [
    { id: "first", emoji: "🎒", name: "Primer paso", desc: "Completa tu primera ronda", prog: (s) => [s.stats.rounds, 1] },
    { id: "aux1", emoji: "✏️", name: "Primer trazo", desc: "Dibuja tu primera línea auxiliar", prog: (s) => [s.stats.aux, 1] },
    { id: "aux10", emoji: "📐", name: "Arquitecto", desc: "Dibuja 10 líneas auxiliares", prog: (s) => [s.stats.aux, 10] },
    { id: "streak5", emoji: "🔥", name: "En racha", desc: "5 aciertos seguidos", prog: (s) => [s.stats.bestStreak, 5] },
    { id: "streak15", emoji: "☄️", name: "Imparable", desc: "15 aciertos seguidos", prog: (s) => [s.stats.bestStreak, 15] },
    { id: "perfect", emoji: "💯", name: "Perfecto", desc: "Una ronda sin errores", prog: (s) => [s.stats.perfect, 1] },
    { id: "nohint", emoji: "🧠", name: "Sin ayuda", desc: "3 rondas perfectas sin usar pistas", prog: (s) => [s.stats.nohint, 3] },
    { id: "book10", emoji: "📒", name: "Cuaderno al día", desc: "10 fichas selladas", prog: () => [GX.stampCount(), 10] },
    { id: "book25", prem: true, emoji: "📚", name: "Biblioteca", desc: "25 fichas selladas", prog: () => [GX.stampCount(), 25] },
    { id: "book55", prem: true, emoji: "🎓", name: "Enciclopedia", desc: "Todas las fichas selladas", prog: () => [GX.stampCount(), Object.keys(GX.THEOREMS).length] },
    { id: "stars15", emoji: "⭐", name: "Constelación", desc: "Junta 15 estrellas", prog: () => [GX.totalStars(), 15] },
    { id: "stars40", prem: true, emoji: "🌌", name: "Galaxia", desc: "Junta 40 estrellas", prog: () => [GX.totalStars(), 40] },
    { id: "daily7", emoji: "📅", name: "Constancia", desc: "Desafío diario 7 días seguidos", prog: (s) => [s.daily.best, 7] },
    { id: "master", emoji: "🏆", name: "Maestro", desc: "3 estrellas en el nivel Maestros", prog: (s) => [bestStars3(s, ":3"), 1] },
    { id: "allworlds", prem: true, emoji: "🌈", name: "Todoterreno", desc: "Juega los 6 mundos", prog: (s) => [GX.WORLDS.filter((w) => s.played[w.id]).length, GX.WORLDS.length] },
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
      active: true, i: 0, score: 0, correct: 0, streak: 0, maxStreak: 0, results: [], newStamps: [], hintsTotal: 0, answered: false,
    });
    $("#progress").innerHTML = qs.map(() => `<span class="seg"></span>`).join("");
    GX.show("game");
    if (!board) board = GX.Board ? new GX.Board($("#board-cv"), { onAux, onNodeTap }) : null;
    renderQ();
  }
  GX.startWorld = (world, { sample = false } = {}) => {
    const lv = GX.state.level || 1;
    const seen = GX.state.seen[`${world}:${lv}`] || [];
    const n = sample ? GX.SAMPLE_N || 3 : 8;
    const seed = (Math.floor(Math.random() * 1e9) ^ (world * 7919)) >>> 0;
    if (sample) { GX.state.sampled[world] = true; GX.save(); }
    begin({ qs: GX.buildRound({ world, lv, n, seed, seen }), world, lv, daily: false, sample });
  };
  GX.startDaily = () => {
    const lv = GX.state.level || 1;
    begin({ qs: GX.buildDaily({ lv, date: GX.today(), premium: GX.isPremium() }), world: 0, lv, daily: true, sample: false });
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
  // elige la franja del tablero (arriba o abajo) con menos figura, para no tapar puntos ni etiquetas
  function noteSide() {
    const lay = board && board.lay;
    if (!lay) return "";
    const H = board.H;
    const near = (y0, y1) => {
      let c = 0;
      for (const p of Object.values(lay.px)) if (p[1] >= y0 && p[1] <= y1) c += 1;
      for (const l of lay.labels || []) { const y = l.y !== undefined ? l.y : l.pos && l.pos[1]; if (y !== undefined && y >= y0 && y <= y1) c += 0.5; }
      for (const n of board.nodes()) if (n.pos[1] >= y0 - 10 && n.pos[1] <= y1 + 10) c += 6;
      return c;
    };
    return near(0, 84) <= near(H - 130, H - 40) ? "" : " bottom";
  }
  function showNote(html, kind = "hint", ms = 4200) {
    clearTimeout(noteTimer);
    noteEl.className = "board-note show " + kind + noteSide();
    noteEl.innerHTML = html;
    if (ms) noteTimer = setTimeout(hideNote, ms);
  }
  function hideNote() { clearTimeout(noteTimer); noteEl.className = "board-note"; }

  function setChip(state) { // "todo" | "done" | ""
    chipEl.className = "aux-chip" + (state ? " show " + state : "");
    chipEl.innerHTML = state === "done" ? "✅ Trazo hecho" : state === "todo" ? "✏️ Hay un trazo" : "";
  }

  function demoFinger(aux) {
    if (!board || !board.lay) return;
    const px = board.lay.px;
    let from, to;
    if (aux.kind === "link") { from = px[aux.a]; to = px[aux.b]; }
    else {
      from = px[aux.from];
      const r0 = px[aux.ref[0]], r1 = px[aux.ref[1]];
      let w = [r1[0] - r0[0], r1[1] - r0[1]];
      if (aux.rel === "perp") w = [-w[1], w[0]];
      const L = Math.hypot(w[0], w[1]) || 1;
      to = [from[0] + (w[0] / L) * 90, from[1] + (w[1] / L) * 90];
    }
    if (!from || !to) return;
    $$(".finger", boardBox).forEach((e) => e.remove());
    const f = h(`<div class="finger" aria-hidden="true">👆</div>`);
    boardBox.appendChild(f);
    const at = (p, o) => ({ transform: `translate(${p[0] - 14}px, ${p[1] - 4}px)`, opacity: o });
    const a = f.animate([at(from, 0), Object.assign(at(from, 1), { offset: 0.15 }), Object.assign(at(to, 1), { offset: 0.78 }), at(to, 0)], { duration: 1900, iterations: 3 });
    a.onfinish = () => f.remove();
    a.oncancel = () => f.remove();
  }
  boardBox.addEventListener("pointerdown", () => $$(".finger", boardBox).forEach((e) => e.remove()), true);

  /* ---------- Pregunta ---------- */
  function renderQ() {
    const p = cur();
    G.answered = false;
    screenEl.classList.remove("answered");
    G.tries = 0;
    G.hintsUsed = 0;
    G.auxFails = 0;
    G.t0 = performance.now();
    updateTop();
    hideNote();
    fbEl.hidden = true; fbEl.innerHTML = "";
    optsEl.hidden = false;
    promptEl.textContent = p.prompt;
    hintBtn.hidden = false;
    hintBtn.classList.remove("used");
    $$(".finger", boardBox).forEach((e) => e.remove());
    boardBox.classList.remove("anim"); void boardBox.offsetWidth; boardBox.classList.add("anim");
    const showNodes = G.lv < 3;
    if (board) board.load(p, { nodes: showNodes });
    setChip(p.aux && showNodes ? "todo" : "");
    renderOptions(p);
    if (p.aux && showNodes && !GX.state.tut.aux) {
      setTimeout(() => {
        if (!G.active || cur() !== p || G.answered) return;
        showNote("✏️ <b>¡Truco!</b> Arrastra desde el punto verde que brilla para dibujar una línea.", "hint", 6500);
        demoFinger(p.aux[0]);
      }, 700);
    }
  }

  function renderOptions(p) {
    const n = p.options.length;
    optsEl.className = "options" + (p.kind === "choice" ? " choice" : "") + (n === 3 ? " three" : n === 5 ? " five" : "");
    optsEl.innerHTML = "";
    p.options.forEach((o, i) => {
      const b = h(`<button class="opt" data-i="${i}"><span class="olabel">${esc(o.label)}</span></button>`);
      b.addEventListener("click", () => answer(b, o));
      optsEl.appendChild(b);
    });
  }

  /* ---------- Trazos ---------- */
  function onAux(aux, info) {
    if (!G.active || G.answered) return;
    if (info.ok) {
      GX.sfx("snap"); GX.buzz(14);
      GX.state.stats.aux++;
      GX.state.tut.aux = true;
      G.auxDone = (G.auxDone || 0) + 1;
      setChip("done");
      showNote("✏️ <b>¡Trazo hecho!</b> Mira lo que apareció.", "ok", 3200);
      GX.checkMedals();
      GX.save();
    } else if (info.fail) {
      GX.sfx("miss");
      G.auxFails++;
      const msg = !aux ? "Prueba otra vez."
        : aux.kind === "link" ? "Esa línea no une los puntos que buscamos. Prueba otra vez."
        : aux.rel === "perp" ? "Esa línea no es perpendicular. Gira un poquito."
        : "Esa línea no es paralela. Gira un poquito.";
      showNote(msg + (G.auxFails >= 2 && aux ? `<br>✏️ ${esc(aux.text)}` : ""), "warn", 4200);
    }
  }
  function onNodeTap(aux) {
    if (!G.active || G.answered) return;
    GX.sfx("hint");
    showNote(`✏️ ${esc(aux.text)}`, "hint", 4800);
  }
  chipEl.addEventListener("click", () => {
    if (!G.active || G.answered || !board) return;
    const a = board.pending()[0];
    GX.sfx("hint");
    if (a) { showNote(`✏️ ${esc(a.text)}`, "hint", 5000); demoFinger(a); }
    else showNote("✅ Ya hiciste el trazo. ¡Mira los ángulos iguales!", "ok", 3000);
  });

  /* ---------- Pistas ---------- */
  hintBtn.addEventListener("click", () => {
    if (G.answered) return;
    const p = cur();
    if (G.hintsUsed >= 2) return;
    G.hintsUsed++; G.hintsTotal++;
    GX.sfx("hint");
    if (G.hintsUsed === 1) {
      showNote(`💡 ${esc(p.hint || "Mira bien la figura.")}`, "hint", 7000);
    } else {
      const pend = board ? board.pending() : [];
      if (pend.length) {
        board.revealNodes();
        showNote(`✏️ ${esc(pend[0].text)}`, "hint", 7000);
        demoFinger(pend[0]);
        chipEl.className = "aux-chip show todo";
      } else {
        const wrong = $$(".opt", optsEl).filter((b) => p.options[+b.dataset.i].value !== p.answer && !b.classList.contains("gone") && !b.disabled);
        if (wrong.length > 1) { wrong[Math.floor(Math.random() * wrong.length)].classList.add("gone"); showNote("💡 Quité una opción que no era.", "hint", 2500); }
      }
    }
    if (G.hintsUsed >= 2) hintBtn.classList.add("used");
  });

  /* ---------- Respuesta ---------- */
  function answer(btn, o) {
    if (G.answered) return;
    const p = cur();
    const ok = o.value === p.answer;
    G.tries++;
    // nivel 1: dos oportunidades
    if (!ok && G.lv === 1 && G.tries < 2 && p.options.length > 2) {
      btn.classList.add("wrong"); btn.disabled = true;
      setTimeout(() => btn.classList.add("dim"), 450);
      GX.sfx("bad"); GX.buzz([25, 40, 25]);
      showNote(`${pick(BAD_MSG)} Prueba otra vez 💪<br>💡 ${esc(p.hint || "")}`, "warn", 6000);
      return;
    }
    G.answered = true;
    screenEl.classList.add("answered");
    hintBtn.hidden = true;
    const buttons = $$(".opt", optsEl);
    buttons.forEach((b) => (b.disabled = true));
    btn.classList.add(ok ? "correct" : "wrong");
    btn.appendChild(h(`<span class="tick">${ok ? "✓" : "✗"}</span>`));
    if (!ok) {
      const right = buttons.find((b) => p.options[+b.dataset.i].value === p.answer);
      setTimeout(() => right && right.classList.add("correct"), 280);
    }
    buttons.forEach((b) => { if (b !== btn && p.options[+b.dataset.i].value !== p.answer) b.classList.add("dim"); });
    hideNote();
    $$(".finger", boardBox).forEach((e) => e.remove());
    setChip("");
    const r = btn.getBoundingClientRect();
    const res = register(ok, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
    if (board) board.setSolved(true);
    setTimeout(() => feedback(ok, res), ok ? 650 : 950);
  }

  function register(ok, { x, y } = {}) {
    const p = cur();
    const st = GX.state.stats;
    let pts = 0, bonus = 0, stamp = false;
    if (ok) {
      pts = Math.max(4, 10 - 3 * G.hintsUsed - (G.tries > 1 ? 3 : 0));
      if (board && board.auxDrawn() > 0) { bonus = 3; pts += bonus; }
      G.score += pts; G.correct++; G.streak++;
      G.maxStreak = Math.max(G.maxStreak, G.streak);
      st.correct++;
      st.bestStreak = Math.max(st.bestStreak, G.streak);
      stamp = GX.stamp(p.theorem);
      if (stamp === "new") G.newStamps.push(GX.THEOREMS[p.theorem]);
      GX.sfx("ok"); GX.buzz(12);
      if (x != null) {
        GX.confetti({ x, y, count: 26, power: 0.9, spread: 0.9 });
        GX.floatText(`+${pts}${bonus ? " ✏️" : ""}`, x, y - 30);
      }
      if (stamp === "new") {
        setTimeout(() => { GX.sfx("stamp"); GX.confetti({ x: window.innerWidth / 2, y: window.innerHeight * 0.3, count: 60, power: 1.2, spread: 1.5 }); }, 380);
      }
      if (G.streak >= 5 && G.streak % 5 === 0) setTimeout(() => { GX.sfx("streak"); GX.toast({ icon: "🔥", title: `¡Racha de ${G.streak}!`, ms: 1500 }); }, 600);
    } else {
      G.streak = 0;
      GX.sfx("bad"); GX.buzz([25, 40, 25]);
    }
    st.answered++;
    GX.state.played[G.world || p.world] = true;
    if (!G.daily) {
      const key = `${G.world}:${G.lv}`;
      const seen = GX.state.seen[key] || (GX.state.seen[key] = []);
      seen.push(p.key); if (seen.length > 70) seen.splice(0, seen.length - 70);
    }
    const res = { p, ok, pts, bonus, stamp, hints: G.hintsUsed, tries: G.tries };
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
    const th = GX.THEOREMS[p.theorem];
    const last = G.i === G.qs.length - 1;
    const steps = (p.steps || []).map((s) => `<li>${esc(s)}</li>`).join("");
    const stampRow = ok && th
      ? res.stamp === "new"
        ? `<div class="fb-stamp new"><span class="fs-ico">${th.emoji}</span><span><b>¡Ficha nueva!</b><small>${esc(th.name)} · ya está en tu cuaderno</small></span></div>`
        : `<div class="fb-stamp"><span class="fs-ico">${th.emoji}</span><span>${esc(th.name)}</span></div>`
      : !ok && th ? `<div class="fb-stamp"><span class="fs-ico">${th.emoji}</span><span><b>Repasa:</b> ${esc(th.rule)}</span></div>` : "";
    optsEl.hidden = true;
    fbEl.hidden = false;
    fbEl.innerHTML = `
      <div class="fb-head">
        <div class="fb-mascot">${GX.mascot(ok ? (G.streak >= 3 ? "star" : "happy") : "sad")}</div>
        <div class="fb-main"><div class="fb-title ${ok ? "ok" : "bad"}">${ok ? pick(OK_MSG) : pick(BAD_MSG)}</div>
          <div class="fb-sub">${ok ? "" : "Era "}<b>${esc(p.answerLabel)}</b></div></div>
        ${ok ? `<div class="fb-pts">+${res.pts}${res.bonus ? " ✏️" : ""}</div>` : ""}
      </div>
      <div class="fb-scroll">${steps ? `<ol class="fb-steps">${steps}</ol>` : ""}${stampRow}</div>
      <button class="btn ${ok ? "green" : ""} block" id="btn-next">${last ? "Ver resultado 🏁" : "Continuar ➜"}</button>`;
    $("#btn-next", fbEl).onclick = () => { GX.sfx("tap"); next(); };
    if (res.stamp === "new") $(".fb-stamp", fbEl).classList.add("pop");
    // aviso de que se puede deslizar (se mide cuando terminó la animación del sello, que agranda la ficha un momento)
    const sc = $(".fb-scroll", fbEl);
    const more = () => sc.classList.toggle("more", sc.scrollTop + sc.clientHeight < sc.scrollHeight - 3);
    sc.addEventListener("scroll", more, { passive: true });
    setTimeout(more, res.stamp === "new" ? 1050 : 520);
  }

  function next() {
    G.i++;
    if (G.i >= G.qs.length) finish(); else renderQ();
  }

  /* ---------- Resultado ---------- */
  function finish() {
    G.active = false;
    if (board) board.stop();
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
    } else {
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
    const missed = [...new Map(G.results.filter((r) => !r.ok).map((r) => [r.p.theorem, GX.THEOREMS[r.p.theorem]])).values()].filter(Boolean);
    const el = $("#screen-results");
    el.innerHTML = `<div class="wrap results">
      <div class="res-mascot">${GX.mascot(stars >= 2 ? "star" : stars === 1 ? "happy" : "wow")}</div>
      <div class="res-title">${title}</div>
      <div class="res-sub">${G.daily ? "🎯 Desafío del día" : `${W.emoji} ${esc(W.name)}`} · ${L.emoji} ${L.name}</div>
      <div class="res-stars">${[0, 1, 2].map(() => `<span class="s">⭐</span>`).join("")}</div>
      ${record ? `<div class="record">🏆 ¡Nuevo récord!</div>` : ""}
      <div class="res-stats">
        <div class="res-stat"><b>${G.correct}/${total}</b><span>aciertos</span></div>
        <div class="res-stat"><b>💎 ${G.score}</b><span>puntos</span></div>
        <div class="res-stat"><b>🔥 ${G.maxStreak}</b><span>mejor racha</span></div>
      </div>
      ${G.newStamps.length ? `<div class="chip chip-glass">${GX.ICONS.book} +${G.newStamps.length} ${G.newStamps.length === 1 ? "ficha nueva" : "fichas nuevas"} en tu cuaderno</div>` : ""}
      ${missed.length ? `<div class="review"><h3>Para repasar</h3><div class="review-list">${missed.map((t) => `<button class="fact btnlike" data-k="${t.key}">${t.emoji} ${esc(t.name)}</button>`).join("")}</div></div>` : ""}
      ${G.sample ? `<button class="chip chip-gold" id="res-unlock">🌟 ¿Te gustó? Ver GeoMétrica Completo</button>` : ""}
      <div class="res-actions">
        <button class="btn ghost-dark" id="res-home">🏠 Menú</button>
        ${G.daily || (G.sample && !GX.isPremium()) ? "" : `<button class="btn green" id="res-again">🔁 Otra vez</button>`}
      </div>
    </div>`;
    GX.show("results", { push: false });
    $$(".review-list [data-k]", el).forEach((b) => b.addEventListener("click", () => { GX.sfx("tap"); GX.openTheorem(b.dataset.k); }));
    $("#res-home", el).onclick = () => { GX.sfx("tap"); GX.show("home"); };
    const again = $("#res-again", el);
    if (again) again.onclick = () => { GX.sfx("tap"); GX.startWorld(G.world); };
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
      if (board) board.stop();
      GX.show("home");
    }
  };
  $("#btn-quit").addEventListener("click", () => { GX.sfx("tap"); GX.askQuit(); });

  // acceso para pruebas
  GX._board = () => board;
})();
