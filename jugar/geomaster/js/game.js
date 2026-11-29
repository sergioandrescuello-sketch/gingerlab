/* =========================================================
   GeoMaster · partida: preguntas, respuestas, resultado y medallas
   ========================================================= */
(function () {
  "use strict";
  const GM = window.GM;
  const { $, $$, h, esc } = GM;
  const COLORS = GM.GLOBE_COLORS;

  const G = (GM.game = { active: false });
  const stageEl = $("#stage");
  const promptEl = $("#prompt");
  const optsEl = $("#options");
  const hintBtn = $("#btn-hint");

  const OK_MSG = ["¡Correcto!", "¡Muy bien!", "¡Excelente!", "¡Genial!", "¡Así se hace!", "¡Bravo!"];
  const BAD_MSG = ["¡Casi!", "¡Uy, no era!", "¡Sigue intentando!", "¡Ups!"];

  /* ---------- Medallas ---------- */
  GM.MEDALS = [
    { id: "first", emoji: "🎒", name: "Primer viaje", desc: "Completa tu primera ronda", prog: (s) => [s.stats.rounds, 1] },
    { id: "streak5", emoji: "🔥", name: "En racha", desc: "5 aciertos seguidos", prog: (s) => [s.stats.bestStreak, 5] },
    { id: "streak15", emoji: "☄️", name: "Imparable", desc: "15 aciertos seguidos", prog: (s) => [s.stats.bestStreak, 15] },
    { id: "perfect", emoji: "💯", name: "Perfecto", desc: "Una ronda sin errores", prog: (s) => [s.stats.perfect, 1] },
    { id: "stamps10", emoji: "🧳", name: "Viajero", desc: "10 sellos en tu pasaporte", prog: () => [GM.learnedCount(), 10] },
    { id: "stamps40", prem: true, emoji: "🗺️", name: "Trotamundos", desc: "40 sellos en tu pasaporte", prog: () => [GM.learnedCount(), 40] },
    { id: "stamps100", prem: true, emoji: "🌍", name: "Dueño del mundo", desc: "100 sellos en tu pasaporte", prog: () => [GM.learnedCount(), 100] },
    { id: "notes25", prem: true, emoji: "💵", name: "Numismático", desc: "Acierta billetes de 25 países", prog: (s) => [Object.keys(s.stats.notes).length, 25] },
    { id: "eagle", emoji: "🦅", name: "Ojo de águila", desc: "Encuentra 10 países al primer toque", prog: (s) => [s.stats.firstTap, 10] },
    { id: "shapes20", emoji: "🗾", name: "Maestro de formas", desc: "20 siluetas correctas", prog: (s) => [s.stats.shapes, 20] },
    { id: "puzzle3", emoji: "🧩", name: "Armamapas", desc: "Completa 3 rompecabezas (nivel 🐣)", prog: (s) => [s.stats.puzzles, 3] },
    { id: "daily7", emoji: "📅", name: "Constancia", desc: "Desafío diario 7 días seguidos", prog: (s) => [s.daily.best, 7] },
    { id: "expert", emoji: "🏆", name: "Experto", desc: "3 estrellas en el nivel Expertos", prog: (s) => [Object.entries(s.best).some(([k, v]) => k.endsWith(":hard") && v.stars >= 3) ? 1 : 0, 1] },
    { id: "allmodes", emoji: "🌈", name: "Todoterreno", desc: `Juega los ${GM.MODES.length} modos`, prog: (s) => [GM.MODES.filter((m) => s.played[m.id]).length, GM.MODES.length] },
    { id: "stars30", emoji: "⭐", name: "Constelación", desc: "Junta 30 estrellas", prog: () => [GM.totalStars(), 30] },
  ];
  GM.checkMedals = () => {
    for (const m of GM.MEDALS) {
      if (GM.state.medals[m.id]) continue;
      const [v, goal] = m.prog(GM.state);
      if (v >= goal) {
        GM.state.medals[m.id] = GM.today();
        GM.save();
        setTimeout(() => GM.sfx("medal"), 200);
        GM.toast({ icon: m.emoji, title: `¡Medalla: ${m.name}!`, sub: m.desc, ms: 2800 });
      }
    }
  };

  /* ---------- Inicio de partida ---------- */
  GM.startGame = async (mode, { daily = false } = {}) => {
    const level = GM.state.level || "easy";
    if (mode === "shapes" || daily) await GM.loadShapes();
    const qs = daily ? GM.buildDaily(level) : GM.buildRound(mode, level);
    if (!qs.length) return;
    Object.assign(G, {
      active: true, mode, level, daily, qs, i: 0, score: 0, correct: 0, streak: 0, maxStreak: 0,
      results: [], newStamps: [], newTests: 0, answered: false,
    });
    $("#progress").innerHTML = qs.map(() => `<span class="seg"></span>`).join("");
    GM.show("game");
    renderQ();
  };

  const cur = () => G.qs[G.i];

  function updateTop() {
    $$("#progress .seg").forEach((s, i) => {
      const r = G.results[i];
      s.className = "seg" + (r ? (r.ok ? " ok" : " bad") : i === G.i ? " now" : "");
    });
    $("#score").textContent = `💎 ${G.score}`;
    $("#streak").innerHTML = G.streak >= 2 ? `<span class="flame">🔥 ${G.streak}</span>` : "";
  }

  function destroyGlobe() {
    if (G.globe) { G.globe.destroy(); G.globe = null; }
  }

  /* ---------- Pregunta ---------- */
  function renderQ() {
    const q = cur();
    G.answered = false;
    G.attempts = 0;
    G.lastTapped = null;
    G.t0 = performance.now();
    destroyGlobe();
    GM.sheet.close();
    updateTop();

    stageEl.className = "stage" + (q.stage.type === "find" ? " tall" : "");
    void stageEl.offsetWidth;
    stageEl.classList.add("stage-anim");
    stageEl.innerHTML = "";
    renderStage(q);

    promptEl.innerHTML = q.prompt;
    hintBtn.hidden = !(G.level === "easy" && q.options && q.options.length > 2);
    renderOptions(q);
  }

  function renderStage(q) {
    const t = q.target;
    switch (q.stage.type) {
      case "globe": {
        stageEl.innerHTML = `<canvas class="globe"></canvas>
          <div class="globe-ctrls"><button data-g="in" aria-label="Acercar">+</button><button data-g="out" aria-label="Alejar">−</button><button data-g="home" aria-label="Centrar">◎</button></div>`;
        const g = makeGlobe({ borders: q.stage.borders });
        g.fills.set(t.f, COLORS.target);
        g.pulse = t.f;
        if (t.rad < 0.03) g.markers.push({ lon: t.lon, lat: t.lat, kind: "ring" });
        const zmax = G.level === "hard" ? 3.4 : 6;
        g.rot = [-(t.lon + 70 + GM.rand() * 60), -10, 0];
        g.rotateTo([t.lon, t.lat], g.zoomFor(t, zmax), 1200);
        bindGlobeCtrls(g, () => g.rotateTo([t.lon, t.lat], g.zoomFor(t, zmax), 700));
        break;
      }
      case "find": {
        stageEl.innerHTML = `<canvas class="globe"></canvas><div class="tries"><i></i><i></i><i></i></div>
          <div class="globe-ctrls"><button data-g="in" aria-label="Acercar">+</button><button data-g="out" aria-label="Alejar">−</button></div>`;
        const g = makeGlobe({ borders: G.level !== "hard", onTap: onFindTap, onDrag: () => clearHint() });
        const off = G.level === "easy" ? 50 + GM.rand() * 50 : 90 + GM.rand() * 150;
        g.rot = [-(t.lon + off), -(GM.rand() * 40 - 10), 0];
        g.dirty = true;
        bindGlobeCtrls(g);
        break;
      }
      case "flag":
        stageEl.innerHTML = `<img class="big-flag" src="${t.flag}" alt="Bandera misteriosa">`;
        break;
      case "country-globe":
        stageEl.innerHTML = `<div class="country-card">${t.f ? `<canvas data-mini="${t.id}"></canvas>` : `<span class="stage-emoji">${GM.CONT[t.cont].emoji}</span>`}<div class="stage-name">${esc(t.name)}</div></div>`;
        GM.mountMinis(stageEl);
        break;
      case "capital":
        stageEl.innerHTML = `<div class="cap-card"><span class="stage-emoji">🏛️</span><span class="stage-sub">Capital</span><span class="cap-name">${esc(t.capital)}</span></div>`;
        break;
      case "country":
        stageEl.innerHTML = `<div class="country-card"><img class="mid-flag" src="${t.flag}" alt=""><div class="stage-name">${esc(t.name)}</div></div>`;
        break;
      case "shape": {
        stageEl.innerHTML = `<canvas class="shape"></canvas>`;
        GM.drawShape($("canvas", stageEl), GM.shapeOf(t));
        break;
      }
      case "note": {
        const n = q.note;
        stageEl.innerHTML = `<div class="note-wrap"><img class="note-img" src="${n.img}" alt="Billete misterioso"></div>
          <div class="note-tools"><button data-zoom>🔍 Ampliar</button>${n.back ? `<button data-flip>↻ Reverso</button>` : ""}</div>`;
        const img = $(".note-img", stageEl);
        img.addEventListener("click", () => GM.viewer.open([n.img, n.back]));
        $("[data-zoom]", stageEl).onclick = () => { GM.sfx("tap"); GM.viewer.open([n.img, n.back]); };
        const flip = $("[data-flip]", stageEl);
        if (flip) {
          let front = true;
          flip.onclick = () => {
            front = !front;
            GM.sfx("pop");
            img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
            img.src = front ? n.img : n.back;
            flip.textContent = front ? "↻ Reverso" : "↻ Anverso";
          };
        }
        break;
      }
      case "vs": {
        const { a, b } = q.stage;
        stageEl.innerHTML = `<div class="vs">
          <div class="vs-side"><img src="${a.flag}" alt="">${esc(a.name)}</div>
          <div class="vs-badge">VS</div>
          <div class="vs-side"><img src="${b.flag}" alt="">${esc(b.name)}</div></div>`;
        break;
      }
      case "icon":
        stageEl.innerHTML = `<div class="cap-card"><span class="stage-emoji" style="position:relative">${q.stage.emoji}${q.stage.strike ? `<span style="position:absolute;inset:0;display:grid;place-items:center;font-size:.9em">🚫</span>` : ""}</span><span class="stage-sub">${esc(q.stage.sub || "")}</span></div>`;
        break;
    }
  }

  function fitGlobeCanvas(cv) {
    const r = stageEl.getBoundingClientRect();
    const s = Math.floor(Math.max(160, Math.min(r.width - 24, r.height - 24)));
    cv.style.width = cv.style.height = s + "px";
  }
  GM.refitGameGlobe = () => {
    if (!G.globe) return;
    fitGlobeCanvas(G.globe.cv);
    G.globe.resize();
  };
  function makeGlobe(opts) {
    const cv = $("canvas.globe", stageEl);
    fitGlobeCanvas(cv);
    const g = new GM.Globe(cv, Object.assign({ pad: 6 }, opts));
    G.globe = g;
    g.start();
    return g;
  }
  function bindGlobeCtrls(g, home) {
    $$("[data-g]", stageEl).forEach((b) => b.addEventListener("click", () => {
      GM.sfx("tap");
      if (b.dataset.g === "in") g.setZoom(g.zoom * 1.6);
      else if (b.dataset.g === "out") g.setZoom(g.zoom / 1.6);
      else if (home) home();
    }));
  }

  function renderOptions(q) {
    optsEl.innerHTML = "";
    if (!q.options) { optsEl.className = "options"; return; }
    let cls = "options";
    if (q.flagOptions) cls += q.options.length === 3 ? " three-col" : "";
    else if (!q.twoOptions && q.options.length === 3) cls += " one-col";
    optsEl.className = cls;
    q.options.forEach((o) => {
      const inner = q.flagOptions
        ? `<img src="${o.img}" alt="${esc(o.label)}">`
        : `${o.flag ? `<img class="oflag" src="${o.flag}" alt="">` : ""}${o.emoji ? `<span class="oemoji">${o.emoji}</span>` : ""}<span class="olabel">${esc(o.label)}</span>`;
      const b = h(`<button class="opt ${q.flagOptions ? "flag-only" : ""}" data-id="${o.id}">${inner}</button>`);
      b.addEventListener("click", () => answer(b, o));
      optsEl.appendChild(b);
    });
  }

  hintBtn.addEventListener("click", () => {
    if (G.answered) return;
    const q = cur();
    const wrong = $$(".opt", optsEl).filter((b) => b.dataset.id !== q.answer && !b.classList.contains("gone"));
    if (wrong.length < 2) return;
    GM.sfx("hint");
    GM.pick(wrong).classList.add("gone");
    hintBtn.hidden = true;
  });

  /* ---------- Respuesta ---------- */
  function answer(btn, o) {
    if (G.answered) return;
    G.answered = true;
    const q = cur();
    const ok = o.id === q.answer;
    const buttons = $$(".opt", optsEl);
    buttons.forEach((b) => (b.disabled = true));
    btn.classList.add(ok ? "correct" : "wrong");
    btn.appendChild(h(`<span class="tick">${ok ? "✓" : "✗"}</span>`));
    if (!ok) {
      const right = buttons.find((b) => b.dataset.id === q.answer);
      setTimeout(() => right && right.classList.add("correct"), 280);
    }
    buttons.forEach((b) => { if (b !== btn && b.dataset.id !== q.answer) b.classList.add("dim"); });
    const r = btn.getBoundingClientRect();
    register(ok, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
    if (q.stage.type === "globe" && G.globe && !ok) G.globe.pulse = q.target.f;
    setTimeout(() => feedback(ok), ok ? 750 : 1150);
  }

  // Anota la prueba del pasaporte que corresponde a la pregunta (capital, globo, bandera o moneda)
  function earn(q) {
    const r = q.credit ? GM.credit(q.target, q.credit) : false;
    if (r === "stamp") G.newStamps.push(q.target);
    else if (r === "test") G.newTests++;
    return r;
  }

  function register(ok, { x, y, points, silent = false } = {}) {
    const q = cur();
    const st = GM.state.stats;
    let pts = 0, fast = false, credit = false;
    if (ok) {
      pts = points ?? 10;
      if (G.level === "hard" && q.mode !== "find" && performance.now() - G.t0 < 6000) { pts += 5; fast = true; }
      G.score += pts;
      G.correct++;
      G.streak++;
      G.maxStreak = Math.max(G.maxStreak, G.streak);
      st.correct++;
      st.bestStreak = Math.max(st.bestStreak, G.streak);
      if (q.mode === "shapes") st.shapes++;
      if (q.mode === "notes") st.notes[q.target.id] = 1;
      credit = earn(q);
      GM.sfx("ok");
      GM.buzz(12);
      if (x != null) {
        GM.confetti({ x, y, count: 26, power: 0.9, spread: 0.9 });
        GM.floatText(`+${pts}${fast ? " ⚡" : ""}`, x, y - 30);
      }
      if (credit === "stamp") {
        setTimeout(() => {
          GM.sfx("medal");
          GM.confetti({ x: window.innerWidth / 2, y: window.innerHeight * 0.3, count: 70, power: 1.3, spread: 1.6 });
        }, 350);
        GM.toast({ icon: "🛂", title: "¡Nuevo sello!", sub: `${q.target.name} ya está en tu pasaporte`, ms: 2800 });
      }
      if (G.streak >= 5 && G.streak % 5 === 0) setTimeout(() => { GM.sfx("streak"); GM.toast({ icon: "🔥", title: `¡Racha de ${G.streak}!`, ms: 1500 }); }, 500);
    } else {
      G.streak = 0;
      if (!silent) { GM.sfx("bad"); GM.buzz([25, 40, 25]); }
    }
    st.answered++;
    if (!G.daily) GM.state.played[q.mode] = true; // el desafío del día no cuenta para "Todoterreno"
    if (!G.daily) GM.markSeen(G.mode, G.level, q.target.id, GM.poolFor(G.mode, G.level).length);
    G.results.push({ q, ok, pts, fast, credit });
    updateTop();
    GM.checkMedals();
    GM.save();
  }

  /* ---------- Modo ¿Dónde está? ---------- */
  function distToFeature(ll, f) {
    if (d3.geoContains(f, ll)) return 0;
    let best = Infinity;
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const poly of polys) for (const p of poly[0]) best = Math.min(best, d3.geoDistance(ll, p));
    return best * 6371;
  }
  let hintTimer = 0;
  function showHint(text, ms = 2600) {
    clearHint();
    const el = h(`<div class="stage-hint">${text}</div>`);
    stageEl.appendChild(el);
    hintTimer = setTimeout(() => el.remove(), ms);
  }
  function clearHint() {
    clearTimeout(hintTimer);
    $$(".stage-hint", stageEl).forEach((e) => e.remove());
  }

  function onFindTap(ll, pt) {
    if (G.answered || !ll) return;
    const q = cur();
    const t = q.target;
    const g = G.globe;
    const f = g.featureAt(ll);
    const tp = g.project([t.lon, t.lat]);
    const near = tp && Math.hypot(tp[0] - pt[0], tp[1] - pt[1]) < (t.rad < 0.03 ? 28 : 18);
    const hit = (f && f.id === t.num) || near;
    G.attempts++;
    g.markers = [{ lon: ll[0], lat: ll[1], color: hit ? COLORS.ok : COLORS.bad }];
    g.dirty = true;
    const dots = $$(".tries i", stageEl);
    dots.forEach((d, i) => d.classList.toggle("used", i < G.attempts));
    const rect = g.cv.getBoundingClientRect();
    const sx = rect.left + (pt[0] / g.size) * rect.width, sy = rect.top + (pt[1] / g.size) * rect.height;

    if (hit) {
      G.answered = true;
      g.fills.clear();
      g.fills.set(t.f, COLORS.ok);
      g.pulse = t.f;
      if (G.attempts === 1) GM.state.stats.firstTap++;
      register(true, { x: sx, y: sy, points: [10, 6, 3][G.attempts - 1] || 3 });
      showHint(`🎯 ¡Ahí está ${esc(t.name)}!`, 2000);
      setTimeout(() => feedback(true, { tries: G.attempts }), 1100);
      return;
    }
    GM.sfx("bad");
    GM.buzz(30);
    if (f) {
      g.fills.set(f, "rgba(255, 93, 115, 0.9)");
      setTimeout(() => { if (G.globe === g && !G.answered) { g.fills.delete(f); g.dirty = true; } }, 1300);
    }
    const km = distToFeature(ll, t.f);
    const temp = km < 700 ? "🔥 ¡Caliente!" : km < 2200 ? "🌤️ Tibio" : "❄️ Frío";
    const where = f ? `Eso es ${esc(GM.featName(f))}` : "Eso es el mar 🌊";
    G.lastTapped = f;

    if (G.attempts >= 3) {
      G.answered = true;
      g.rotateTo([t.lon, t.lat], g.zoomFor(t), 1000);
      g.fills.set(t.f, COLORS.target);
      g.pulse = t.f;
      if (t.rad < 0.03) g.markers.push({ lon: t.lon, lat: t.lat, kind: "ring" });
      showHint(`📍 ${esc(t.name)} estaba aquí`, 3000);
      register(false, { silent: true });
      setTimeout(() => feedback(false, { tries: 3 }), 1700);
      return;
    }
    let extra = "";
    if (G.attempts === 1 && G.level === "easy") extra = `<br>Pista: está en ${GM.CONT[t.cont].emoji} ${GM.CONT[t.cont].name}`;
    if (G.attempts === 2 && G.level !== "hard") {
      extra = `<br>👀 ¡Te acerco el globo!`;
      g.rotateTo([t.lon + (GM.rand() * 24 - 12), t.lat + (GM.rand() * 16 - 8)], GM.clamp(g.zoomFor(t) * 0.55, 1.2, 3.5), 900);
    }
    showHint(`${where} · ${temp}${extra}`, 3200);
  }

  /* ---------- Retroalimentación ---------- */
  function feedback(ok, { tries } = {}) {
    if (!G.active) return;
    const q = cur();
    const t = q.target;
    const res = G.results[G.results.length - 1];
    let sub = "";
    if (!ok) {
      switch (q.kind || q.mode) {
        case "capital": sub = `La capital de ${esc(t.name)} es ${esc(t.capital)}`; break;
        case "continent": sub = `${esc(t.name)} está en ${GM.CONT[t.cont].name}`; break;
        case "currency": sub = `Se usa el ${esc(GM.noteById[t.id].currency.toLowerCase())}`; break;
        case "bigger": sub = `${esc(t.name)} es más grande`; break;
        case "neighbor": sub = `${esc(GM.byId[q.answer].name)} limita con ${esc(t.name)}`; break;
        case "landlocked": sub = `${esc(t.name)} no tiene costa`; break;
        case "dir": sub = `Era ${esc(t.name)}`; break;
        case "capitals": sub = q.stage.type === "country" ? `La capital es ${esc(t.capital)}` : `Es la capital de ${esc(t.name)}`; break;
        default: sub = `Era ${esc(t.name)}`;
      }
    } else if (q.mode === "find") {
      sub = tries === 1 ? "¡Al primer toque! 🎯" : `Lo encontraste en ${tries} intentos`;
    }
    // pasaporte: ¿esta respuesta aprobó una prueba o completó el sello?
    let pp = "";
    if (ok && q.credit && GM.reqTests(t).includes(q.credit)) {
      const test = GM.TESTS.find((x) => x.k === q.credit);
      if (res.credit === "stamp") sub = `🌟 ¡Nuevo sello en tu pasaporte!${sub ? `<br>${sub}` : ""}`;
      else if (res.credit === "test") sub = `${test.emoji} ¡Casilla de ${esc(test.name.toLowerCase())}! · ${GM.testsDone(t).length} de ${GM.reqTests(t).length}${sub ? `<br>${sub}` : ""}`;
      pp = GM.ppStrip(t, { just: res.credit ? q.credit : null, stamped: res.credit === "stamp" });
    }

    let extra = "";
    if (q.mode === "notes" && q.note) {
      const n = q.note;
      extra += `<div class="note-info"><div class="ni-top"><span class="ni-den">💵 ${esc(n.den)}</span><span class="ni-cur">${esc(n.cur)}</span></div><div class="ni-iss">${esc(n.issuer)}</div></div>`;
      if (n.fact) extra += `<div class="funfact">${esc(n.fact)}</div>`;
    }
    if (q.kind === "bigger") {
      const ratio = Math.max(t.area, q.other.area) / Math.min(t.area, q.other.area);
      extra += `<div class="shapes-cmp"><canvas></canvas><div class="cap">A la misma escala: ${esc(t.name)} es ≈ ${ratio >= 10 ? Math.round(ratio) : ratio.toFixed(1).replace(".", ",")} veces más grande</div></div>`;
    }
    if (q.kind === "currency" && GM.noteById[t.id]) {
      extra += `<div class="funfact">${esc(GM.noteById[t.id].funFact)}</div>`;
    }
    if (q.mode === "find" && !ok && G.lastTapped) extra += `<div class="tapped-note">Tu último toque fue en ${esc(GM.featName(G.lastTapped))}.</div>`;

    const last = G.i === G.qs.length - 1;
    const el = GM.sheet.open(`
      <div class="fb-head">
        <div class="fb-mascot">${GM.mascot(ok ? (G.streak >= 3 ? "star" : "happy") : "sad")}</div>
        <div><div class="fb-title ${ok ? "ok" : "bad"}">${ok ? GM.pick(OK_MSG) : GM.pick(BAD_MSG)}</div><div class="fb-sub">${sub}</div></div>
        ${ok ? `<div class="fb-pts">+${res.pts}${res.fast ? " ⚡" : ""}</div>` : ""}
      </div>
      ${pp}
      ${GM.countryCard(t, { facts: G.level !== "easy" })}
      ${extra}
      <div class="sheet-actions"><button class="btn ${ok ? "green" : ""} block" id="btn-next">${last ? "Ver resultado 🏁" : "Continuar ➜"}</button></div>`, { dismissable: false });
    GM.mountMinis(el);
    if (q.kind === "bigger") {
      const cv = $(".shapes-cmp canvas", el);
      requestAnimationFrame(() => GM.drawShapesToScale(cv, [
        { f: GM.shapeOf(t), label: t.name, colors: ["#ff8cc6", "#9b6bff"] },
        { f: GM.shapeOf(q.other), label: q.other.name, colors: ["#7cc4ff", "#4c7dff"] },
      ]));
    }
    $("#btn-next", el).onclick = () => { GM.sfx("tap"); next(); };
  }

  function next() {
    GM.sheet.close();
    G.i++;
    if (G.i >= G.qs.length) finish();
    else renderQ();
  }

  /* ---------- Resultado ---------- */
  function finish() {
    destroyGlobe();
    G.active = false;
    const st = GM.state;
    const total = G.qs.length;
    const pct = G.correct / total;
    const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0;
    let record = false;
    if (G.daily) {
      const today = GM.today();
      if (!st.daily.done[today]) {
        st.daily.streak = st.daily.last === GM.dayOffset(today, -1) ? st.daily.streak + 1 : 1;
        st.daily.last = today;
        st.daily.best = Math.max(st.daily.best || 0, st.daily.streak);
      }
      const prev = st.daily.done[today];
      if (!prev || G.score > prev.score) st.daily.done[today] = { score: G.score, stars, level: G.level };
    } else {
      const key = `${G.mode}:${G.level}`;
      const prev = st.best[key];
      record = !!prev && G.score > prev.score;
      if (!prev || G.score > prev.score) st.best[key] = { score: G.score, stars: Math.max(stars, prev ? prev.stars : 0) };
      else if (stars > prev.stars) prev.stars = stars;
    }
    st.stats.rounds++;
    if (G.correct === total) st.stats.perfect++;
    GM.save();

    const L = GM.LEVELS[G.level];
    const title = stars === 3 ? "¡Increíble!" : stars === 2 ? "¡Muy bien!" : stars === 1 ? "¡Buen intento!" : "¡A practicar!";
    const missed = [...new Map(G.results.filter((r) => !r.ok).map((r) => [r.q.target.id, r.q.target])).values()];
    const modeName = G.daily ? "Desafío del día" : GM.modeById[G.mode].name;
    const el = $("#screen-results");
    el.innerHTML = `<div class="wrap results">
      <div class="res-mascot">${GM.mascot(stars >= 2 ? "star" : stars === 1 ? "happy" : "wow")}</div>
      <div class="res-title">${title}</div>
      <div class="res-sub">${esc(modeName)} · ${L.emoji} ${L.name}</div>
      <div class="res-stars">${[0, 1, 2].map(() => `<span class="s">⭐</span>`).join("")}</div>
      ${record ? `<div class="record">🏆 ¡Nuevo récord!</div>` : ""}
      <div class="res-stats">
        <div class="res-stat"><b>${G.correct}/${total}</b><span>aciertos</span></div>
        <div class="res-stat"><b>💎 ${G.score}</b><span>puntos</span></div>
        <div class="res-stat"><b>🔥 ${G.maxStreak}</b><span>mejor racha</span></div>
      </div>
      ${G.newStamps.length ? `<div class="chip chip-glass">${GM.ICONS.passport} +${G.newStamps.length} ${G.newStamps.length === 1 ? "sello nuevo" : "sellos nuevos"} en tu pasaporte</div>` : ""}
      ${!G.newStamps.length && G.newTests ? `<div class="chip chip-glass">${GM.ICONS.passport} +${G.newTests} ${G.newTests === 1 ? "casilla" : "casillas"} en tu pasaporte</div>` : ""}
      ${missed.length ? `<div class="review"><h3>Para repasar</h3><div class="review-list">${missed.map((c) => `<button class="fact btnlike" data-id="${c.id}"><img src="${c.flag}" alt="">${esc(c.name)}</button>`).join("")}</div></div>` : ""}
      <div class="res-actions">
        <button class="btn ghost-dark" id="res-home">🏠 Menú</button>
        ${G.daily ? "" : `<button class="btn green" id="res-again">🔁 Otra vez</button>`}
      </div>
    </div>`;
    GM.show("results", { push: false });
    $$(".review-list [data-id]", el).forEach((b) => b.addEventListener("click", () => { GM.sfx("tap"); GM.openCountry(GM.byId[b.dataset.id]); }));
    $("#res-home", el).onclick = () => { GM.sfx("tap"); GM.show("home"); };
    const again = $("#res-again", el);
    if (again) again.onclick = () => { GM.sfx("tap"); GM.startGame(G.mode); };

    const starEls = $$(".res-stars .s", el);
    starEls.forEach((s, i) => {
      if (i < stars) setTimeout(() => { s.classList.add("on"); GM.sfx("star", i); }, 500 + i * 380);
    });
    setTimeout(() => {
      if (stars >= 2) { GM.sfx("win"); GM.celebrate(); }
      GM.checkMedals();
    }, 500 + stars * 380 + 100);
  }

  // Acceso para pruebas y capturas: cargar una ronda armada a mano
  GM.playCustom = (qs, level, mode = "custom") => {
    Object.assign(G, { active: true, mode, level, daily: false, qs, i: 0, score: 0, correct: 0, streak: 0, maxStreak: 0, results: [], newStamps: [], newTests: 0, answered: false });
    $("#progress").innerHTML = qs.map(() => `<span class="seg"></span>`).join("");
    GM.show("game");
    renderQ();
  };

  /* ---------- Salir ---------- */
  GM.askQuit = async () => {
    if (!G.active) return GM.show("home");
    const ok = await GM.modal({ emoji: "🚪", title: "¿Salir de la ronda?", text: "Perderás el avance de esta ronda.", buttons: [{ label: "Seguir jugando", cls: "green", value: false }, { label: "Salir", cls: "ghost", value: true }] });
    if (ok) {
      destroyGlobe();
      GM.sheet.close();
      G.active = false;
      GM.show("home");
    }
  };
  $("#btn-quit").addEventListener("click", () => { GM.sfx("tap"); GM.askQuit(); });
})();
