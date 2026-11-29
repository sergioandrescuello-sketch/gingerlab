/* =========================================================
   GeoMaster · Rompecabezas de países (solo nivel 🐣, 7+)
   Arrastra cada silueta a su lugar en un mapa plano con los límites políticos dibujados.
   No cuenta para el pasaporte: da estrellas y medallas generales.
   ========================================================= */
(function () {
  "use strict";
  const GM = window.GM;
  const { $, $$, h, esc } = GM;
  const NS = "http://www.w3.org/2000/svg";

  /* ---------- Regiones ----------
     pieces: países que se arrastran · extra: territorios grises de relleno (data-puzzle.js)
     bbox: solo se dibujan los polígonos del país cuyo centro cae aquí (así se descartan islas lejanas)
     tol: tolerancia mínima del imán, en píxeles */
  const REGIONS = [
    { id: "na", name: "Norteamérica", emoji: "🍁", hint: "3 piezas · ¡para empezar!", pieces: ["ca", "us", "mx"], extra: ["gl"], bbox: [-142, 14, -50, 72], tol: 60,
      proj: () => d3.geoConicEqualArea().rotate([100, 0]).parallels([20, 60]) },
    { id: "ca", name: "México y Centroamérica", emoji: "🌴", pieces: ["mx", "gt", "bz", "hn", "sv", "ni", "cr", "pa"], bbox: [-120, 6, -76, 34], tol: 34,
      proj: () => d3.geoMercator() },
    { id: "sa", name: "Sudamérica", emoji: "🌎", pieces: ["co", "ve", "gy", "sr", "ec", "pe", "br", "bo", "py", "cl", "ar", "uy"], extra: ["gf"], bbox: [-85, -57, -33, 14], tol: 40,
      proj: () => d3.geoMercator() },
    { id: "eu", name: "Europa", emoji: "🏰", pieces: ["pt", "es", "fr", "ie", "gb", "nl", "be", "de", "ch", "at", "it", "pl"], extra: ["xk"], bbox: [-12, 35, 25, 56], tol: 34,
      proj: () => d3.geoConicConformal().rotate([-10, 0]).parallels([40, 60]) },
    { id: "af1", name: "África del norte y oeste", emoji: "🐪", pieces: ["ma", "dz", "tn", "ly", "eg", "mr", "ml", "ne", "ng", "td", "sd"], extra: ["eh"], bbox: [-18, 3, 40, 38], tol: 40,
      proj: () => d3.geoMercator() },
    { id: "af2", name: "África del sur y este", emoji: "🦁", pieces: ["cd", "ao", "zm", "zw", "tz", "ke", "et", "mz", "mg", "na", "bw", "za"], bbox: [-20, -36, 52, 15], tol: 38,
      proj: () => d3.geoMercator() },
    { id: "as1", name: "Asia oriental y Sudeste", emoji: "🐼", pieces: ["cn", "mn", "kp", "kr", "jp", "vn", "la", "kh", "th", "mm", "my", "ph", "id"], bbox: [90, -12, 148, 55], tol: 34,
      proj: () => d3.geoMercator() },
  ];
  const REG = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
  // Una región es gratis si todas sus piezas son de América
  REGIONS.forEach((r) => { r.free = r.pieces.every((id) => GM.FREE_CONT.includes(GM.byId[id].cont)); });
  const isOpen = (r) => r.free || GM.isPremium();

  const PALETTE = ["#ff8a80", "#ffca5f", "#f4e04d", "#8fd36b", "#4cc9d9", "#7f8cff", "#c57cf0", "#ff94c2"];

  /* ---------- Geometría ---------- */
  const polysOf = (f) => (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates);
  function clipFeature(f, bbox) {
    const keep = polysOf(f).filter((p) => {
      const [lo, la] = d3.geoCentroid({ type: "Polygon", coordinates: p });
      return lo >= bbox[0] && lo <= bbox[2] && la >= bbox[1] && la <= bbox[3];
    });
    return keep.length ? { type: "Feature", id: f.id, properties: {}, geometry: { type: "MultiPolygon", coordinates: keep } } : null;
  }

  function build(R) {
    if (R._b) return R._b;
    const S = GM.shapes || {};
    const feats = R.pieces.map((id) => ({ id, f: S[id] && clipFeature(S[id], R.bbox) })).filter((x) => x.f);
    const coll = { type: "FeatureCollection", features: feats.map((x) => x.f) };
    const proj = R.proj();
    const PAD = 18;
    proj.fitExtent([[PAD, PAD], [340 - PAD, 400 - PAD]], coll);
    const gen = d3.geoPath(proj).digits(2);
    const genC = d3.geoPath(proj).digits(1);
    const b = gen.bounds(coll);
    const vb = { x: b[0][0] - PAD, y: b[0][1] - PAD, w: b[1][0] - b[0][0] + PAD * 2, h: b[1][1] - b[0][1] + PAD * 2 };
    const hit = (bb, m) => !(bb[1][0] < vb.x - m || bb[0][0] > vb.x + vb.w + m || bb[1][1] < vb.y - m || bb[0][1] > vb.y + vb.h + m);

    // colores: ningún país vecino repite color
    const color = {};
    feats.forEach(({ id }, i) => {
      const used = new Set(GM.byId[id].nb.map((n) => color[n]).filter(Boolean));
      color[id] = PALETTE.find((c) => !used.has(c)) || PALETTE[i % PALETTE.length];
    });

    const pieces = feats.map(({ id, f }) => {
      const pb = gen.bounds(f);
      const w = pb[1][0] - pb[0][0], hh = pb[1][1] - pb[0][1];
      return { id, c: GM.byId[id], d: gen(f), color: color[id], cx: (pb[0][0] + pb[1][0]) / 2, cy: (pb[0][1] + pb[1][1]) / 2, w, h: hh, bb: pb, lbl: gen.centroid(f) };
    });

    // relleno gris: países vecinos (y territorios extra) que asoman en el mapa
    const ctx = [];
    const addCtx = (id, f) => {
      const keep = polysOf(f).filter((p) => hit(gen.bounds({ type: "Polygon", coordinates: p }), 6));
      if (keep.length) ctx.push(genC({ type: "MultiPolygon", coordinates: keep }));
    };
    for (const c of GM.C) if (!R.pieces.includes(c.id) && S[c.id]) addCtx(c.id, S[c.id]);
    for (const id of R.extra || []) if (window.PUZZLE_EXTRA && window.PUZZLE_EXTRA[id]) addCtx(id, window.PUZZLE_EXTRA[id]);

    return (R._b = { vb, pieces, ctx });
  }

  const svgOpen = (vb) => `viewBox="${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}"`;

  /* ---------- Menú de regiones ---------- */
  GM.openPuzzleMenu = async () => {
    await GM.loadShapes();
    const cards = REGIONS.slice().sort((a, b) => (isOpen(b) - isOpen(a))).map((r) => {
      const B = build(r);
      const open = isOpen(r);
      const stars = GM.state.puzzles[r.id] || 0;
      return `<button class="pz-region ${open ? "" : "lock"}" data-id="${r.id}">
        <svg class="pz-thumb" ${svgOpen(B.vb)} aria-hidden="true">
          <g class="ctx">${B.ctx.map((d) => `<path d="${d}"/>`).join("")}</g>
          <g>${B.pieces.map((p) => `<path d="${p.d}" style="fill:${open ? p.color : "#aab3d4"}"/>`).join("")}</g>
        </svg>
        <b>${r.emoji} ${esc(r.name)}</b>
        <small>${B.pieces.length} piezas${r.hint ? "" : ""}</small>
        <span class="rs">${open ? [0, 1, 2].map((i) => `<i class="${i < stars ? "on" : ""}">★</i>`).join("") : ""}</span>
        ${open ? "" : `<em class="rlock">🔒</em>`}
      </button>`;
    }).join("");
    const el = GM.sheet.open(`<div class="sheet-title">🧩 Rompecabezas</div>
      <div class="pz-sub">Arma el mapa: arrastra cada país a su lugar</div>
      <div class="pz-regions">${cards}</div>`);
    $$(".pz-region", el).forEach((b) => b.addEventListener("click", () => {
      GM.sfx("tap");
      const r = REG[b.dataset.id];
      if (!isOpen(r)) { GM.openPaywall({ from: "puzzle" }); return; }
      GM.sheet.close();
      GM.startPuzzle(r.id);
    }));
  };

  /* ---------- Partida ---------- */
  const P = (GM.puzzle = { active: false });
  const OFF_TOUCH = 46; // el dedo levanta la pieza para no taparla
  const screen = $("#screen-puzzle");

  GM.startPuzzle = async (id) => {
    const R = REG[id];
    if (!R || !isOpen(R)) return;
    await GM.loadShapes();
    const B = build(R);
    stopDrag();
    Object.assign(P, { active: true, R, B, placed: new Set(), errors: 0, hints: 0, sel: null, drag: null, press: null, tries: {}, t0: performance.now() });
    render();
    GM.show("puzzle");
  };

  const CARD_W = 76, CARD_H = 102, GAP = 8;

  function cardHTML(p) {
    const pad = Math.max(p.w, p.h) * 0.08 + 1;
    const long = p.c.name.length > 16; // p. ej. «República Democrática del Congo»: sin bandera para que quepa
    return `<div class="pz-card${long ? " long" : ""}" role="button" tabindex="0" data-id="${p.id}" style="--pc:${p.color}">
      <svg viewBox="${(p.bb[0][0] - pad).toFixed(1)} ${(p.bb[0][1] - pad).toFixed(1)} ${(p.w + pad * 2).toFixed(1)} ${(p.h + pad * 2).toFixed(1)}" aria-hidden="true"><path d="${p.d}"/></svg>
      <span class="pz-name">${long ? "" : `<img src="${p.c.flag}" alt="">`}${esc(p.c.name)}</span>
    </div>`;
  }

  function render() {
    const { R, B } = P;
    P.queue = GM.shuffle(B.pieces).map((p) => p.id);
    const vbAspect = B.vb.w / B.vb.h;
    screen.innerHTML = `<div class="wrap pz-wrap">
      <div class="pz-top">
        <button class="icon-btn" id="pz-quit" aria-label="Salir">✕</button>
        <div class="pz-title">${R.emoji} ${esc(R.name)}</div>
        <div class="pz-count" id="pz-count">0/${B.pieces.length}</div>
        <button class="round-btn" id="pz-hint" aria-label="Pista">💡</button>
      </div>
      <div class="pz-msg" id="pz-msg"><span>Arrastra cada país a su lugar en el mapa</span></div>
      <div class="pz-board">
        <svg class="pz-map" id="pz-map" ${svgOpen(B.vb)} style="width:min(100%, ${(44 * vbAspect).toFixed(2)}vh);aspect-ratio:${B.vb.w.toFixed(2)}/${B.vb.h.toFixed(2)}">
          <g class="pz-ctx">${B.ctx.map((d) => `<path d="${d}"/>`).join("")}</g>
          <g class="pz-slots">${B.pieces.map((p) => `<path class="slot" data-id="${p.id}" d="${p.d}"/>`).join("")}</g>
          <g class="pz-labels"></g>
        </svg>
      </div>
      <div class="pz-tray" id="pz-tray"></div>
    </div>`;
    $("#pz-quit").onclick = () => { GM.sfx("tap"); GM.askQuitPuzzle(); };
    $("#pz-hint").onclick = hint;
    layout();
    topUp();
  }

  /* El mapa usa el alto que sobra y la bandeja muestra solo las piezas que caben
     (cada vez que colocas una, entra la siguiente): así nunca hay que desplazar la pantalla. */
  function layout() {
    const wrap = $(".pz-wrap", screen), svg = mapEl(), tray = $("#pz-tray");
    if (!wrap || !svg || !tray) return;
    const gap = 10;
    const used = $(".pz-top", wrap).offsetHeight + $(".pz-msg", wrap).offsetHeight + gap * 3;
    const avail = wrap.clientHeight - used;
    const trayMin = 2 * CARD_H + GAP + 8;
    const maxH = Math.max(200, avail - trayMin - gap);
    svg.style.width = `min(100%, ${Math.floor(maxH * (P.B.vb.w / P.B.vb.h))}px)`;
    const cols = Math.max(1, Math.floor((tray.clientWidth + GAP) / (CARD_W + GAP)));
    const rows = Math.max(1, Math.floor((tray.clientHeight - 8 + GAP) / (CARD_H + GAP)));
    P.cap = Math.min(P.B.pieces.length, cols * rows);
  }
  function topUp() {
    const tray = $("#pz-tray");
    if (!tray) return;
    const shown = new Set($$(".pz-card:not(.gone)", tray).map((c) => c.dataset.id));
    let n = shown.size;
    for (const id of P.queue) {
      if (n >= P.cap) break;
      if (P.placed.has(id) || shown.has(id)) continue;
      const tmp = document.createElement("div");
      tmp.innerHTML = cardHTML(pieceOf(id));
      const card = tmp.firstElementChild;
      card.addEventListener("pointerdown", (e) => onDown(e, card));
      tray.appendChild(card);
      n++;
    }
  }
  const visibleIds = () => $$(".pz-card:not(.gone)", screen).map((c) => c.dataset.id);
  window.addEventListener("resize", () => { if (P.active && GM.current === "puzzle") { layout(); topUp(); } });

  const pieceOf = (id) => P.B.pieces.find((p) => p.id === id);
  const mapEl = () => $("#pz-map");
  const msg = (t) => { const m = $("#pz-msg"); if (m) m.innerHTML = `<span>${t}</span>`; };

  /* ---------- Arrastre ---------- */
  function onDown(e, card) {
    if (!P.active || P.press || P.drag || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    try { card.setPointerCapture(e.pointerId); } catch (err) { /* nada */ }
    P.press = { card, id: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false, type: e.pointerType };
    const move = (ev) => {
      if (!P.press || ev.pointerId !== P.press.id) return;
      if (!P.press.moved && Math.hypot(ev.clientX - P.press.x0, ev.clientY - P.press.y0) > 7) { P.press.moved = true; startDrag(ev); }
      if (P.drag) { P.drag.px = ev.clientX; P.drag.py = ev.clientY; }
    };
    const up = (ev) => {
      if (!P.press || ev.pointerId !== P.press.id) return;
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerup", up);
      card.removeEventListener("pointercancel", up);
      const wasMoved = P.press.moved;
      P.press = null;
      if (!wasMoved) tapCard(card.dataset.id);
      else if (P.drag) endDrag(ev.type === "pointercancel", ev);
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerup", up);
    card.addEventListener("pointercancel", up);
  }

  function select(id) {
    P.sel = id;
    $$(".pz-card", screen).forEach((c) => c.classList.toggle("sel", c.dataset.id === id));
    const p = pieceOf(id);
    if (p) msg(`Tocaste <b>${esc(p.c.name)}</b>. ¡Arrástralo al mapa!`);
  }
  function tapCard(id) {
    GM.sfx("pop");
    select(id);
  }

  function startDrag(e) {
    const card = P.press.card;
    const id = card.dataset.id;
    const p = pieceOf(id);
    const svg = mapEl();
    const m = svg.getScreenCTM();
    const k = m.a;
    const csvg = $("svg", card);
    const r = csvg.getBoundingClientRect();
    const vbc = csvg.viewBox.baseVal;
    const cardS = Math.min(r.width / vbc.width, r.height / vbc.height);
    const fl = document.createElementNS(NS, "svg");
    fl.setAttribute("class", "pz-float");
    fl.innerHTML = `<g><path d="${p.d}" style="fill:${p.color}"/></g>`;
    $("#app").appendChild(fl);
    card.classList.add("lifted");
    select(id);
    GM.sfx("pop");
    GM.buzz(8);
    P.drag = {
      id, p, fl, g: fl.firstChild, k, cardS, card, off: P.press.type === "mouse" ? 0 : OFF_TOUCH,
      c0: [r.left + r.width / 2, r.top + r.height / 2], px: e.clientX, py: e.clientY, t0: performance.now(), raf: 0,
    };
    const frame = () => {
      const d = P.drag;
      if (!d) return;
      const t = Math.min(1, (performance.now() - d.t0) / 140);
      const ease = 1 - Math.pow(1 - t, 3);
      const tx = d.px, ty = d.py - d.off;
      const x = d.c0[0] + (tx - d.c0[0]) * ease, y = d.c0[1] + (ty - d.c0[1]) * ease;
      const s = d.cardS + (d.k - d.cardS) * ease;
      d.g.setAttribute("transform", `translate(${(x - s * d.p.cx).toFixed(1)} ${(y - s * d.p.cy).toFixed(1)}) scale(${s.toFixed(4)})`);
      d.raf = requestAnimationFrame(frame);
    };
    P.drag.raf = requestAnimationFrame(frame);
  }

  function tween(g, from, to, ms, done) {
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - t, 3);
      const x = from.x + (to.x - from.x) * e, y = from.y + (to.y - from.y) * e, s = from.s + (to.s - from.s) * e;
      g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`);
      if (t < 1) requestAnimationFrame(step); else if (done) done();
    };
    requestAnimationFrame(step);
  }
  const curXform = (g) => {
    const m = /translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/.exec(g.getAttribute("transform") || "");
    return m ? { x: +m[1], y: +m[2], s: +m[3] } : { x: 0, y: 0, s: 1 };
  };

  function endDrag(cancelled, e) {
    const d = P.drag;
    if (!d) return;
    cancelAnimationFrame(d.raf);
    const svg = mapEl();
    const m = svg.getScreenCTM();
    const k = m.a;
    const cur = curXform(d.g);
    // centro de la pieza en pantalla, y dónde debería estar
    const cxs = cur.x + cur.s * d.p.cx, cys = cur.y + cur.s * d.p.cy;
    const tcx = m.e + k * d.p.cx, tcy = m.f + k * d.p.cy;
    const dist = Math.hypot(cxs - tcx, cys - tcy);
    const tol = Math.max(P.R.tol || 36, 0.28 * Math.min(d.p.w * k, d.p.h * k));
    const rect = svg.getBoundingClientRect();
    const inBoard = cxs > rect.left && cxs < rect.right && cys > rect.top && cys < rect.bottom;
    P.drag = null;

    if (!cancelled && dist <= tol) {
      tween(d.g, cur, { x: m.e, y: m.f, s: k }, 150, () => { d.fl.remove(); place(d, m, k); });
      return;
    }
    // no encaja: vuelve a la bandeja sin castigo (si cayó dentro del mapa cuenta como intento)
    if (!cancelled && inBoard) {
      P.errors++;
      P.tries[d.id] = (P.tries[d.id] || 0) + 1;
      GM.sfx("tap");
      msg(`Casi… <b>${esc(d.p.c.name)}</b> va en otro lugar. ¡Prueba otra vez!`);
      if (P.tries[d.id] >= 2) setTimeout(() => blink(d.id), 400); // ayuda amable tras dos intentos
    }
    const cr = d.card.getBoundingClientRect();
    const sx = cr.left + cr.width / 2, sy = cr.top + cr.height / 2;
    tween(d.g, cur, { x: sx - d.cardS * d.p.cx, y: sy - d.cardS * d.p.cy, s: d.cardS }, 260, () => { d.fl.remove(); d.card.classList.remove("lifted"); });
  }

  function stopDrag() {
    const d = P.drag;
    if (d) { cancelAnimationFrame(d.raf); d.fl.remove(); }
    P.drag = null; P.press = null;
    $$(".pz-float").forEach((n) => n.remove());
  }

  /* ---------- Colocar, pista y final ---------- */
  function place(d, m, k) {
    const { p, card } = d;
    P.placed.add(p.id);
    const slot = $(`.slot[data-id="${p.id}"]`, screen);
    slot.classList.add("filled");
    slot.style.setProperty("--pc", p.color);
    // etiqueta con el nombre si la silueta es lo bastante grande
    const fs = Math.min(15, (p.w * 0.9) / (p.c.name.length * 0.52), p.h * 0.55);
    if (fs >= 6.5) {
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", p.lbl[0].toFixed(1)); t.setAttribute("y", p.lbl[1].toFixed(1));
      t.setAttribute("class", "pz-lbl"); t.setAttribute("font-size", fs.toFixed(1));
      t.textContent = p.c.name;
      $(".pz-labels", screen).appendChild(t);
    }
    card.classList.add("gone");
    setTimeout(() => card.remove(), 260);
    topUp();
    const sx = m.e + k * p.cx, sy = m.f + k * p.cy;
    GM.sfx("ok");
    GM.buzz(12);
    GM.confetti({ x: sx, y: sy, count: 18, power: 0.7, spread: 0.7 });
    GM.floatText(p.c.name, sx, sy - 18);
    $("#pz-count").textContent = `${P.placed.size}/${P.B.pieces.length}`;
    if (P.sel === p.id) P.sel = null;
    msg(`¡Muy bien! <b>${esc(p.c.name)}</b> ✓`);
    if (P.placed.size === P.B.pieces.length) setTimeout(finish, 900);
  }

  function blink(id) {
    const slot = $(`.slot[data-id="${id}"]`, screen);
    if (!slot || slot.classList.contains("filled")) return;
    slot.classList.remove("blink");
    void slot.getBoundingClientRect();
    slot.classList.add("blink");
    setTimeout(() => slot.classList.remove("blink"), 2200);
  }
  function hint() {
    if (!P.active) return;
    const vis = visibleIds();
    if (!vis.length) return;
    const id = P.sel && vis.includes(P.sel) ? P.sel : GM.pick(vis);
    GM.sfx("hint");
    P.hints++;
    select(id);
    msg(`💡 Mira cómo parpadea el lugar de <b>${esc(pieceOf(id).c.name)}</b>`);
    blink(id);
  }

  function finish() {
    if (!P.active) return;
    P.active = false;
    stopDrag();
    const st = GM.state;
    const { R, B } = P;
    const pen = P.errors + P.hints * 0.5;
    const stars = pen <= 1 ? 3 : pen <= 4 ? 2 : 1;
    const prev = st.puzzles[R.id] || 0;
    const record = stars > prev && prev > 0;
    st.puzzles[R.id] = Math.max(prev, stars);
    st.stats.puzzles++;
    st.stats.rounds++;
    if (P.errors === 0 && P.hints === 0) st.stats.perfect++;
    st.played.puzzle = true;
    GM.save();

    const title = stars === 3 ? "¡Mapa perfecto!" : stars === 2 ? "¡Mapa armado!" : "¡Lo lograste!";
    const el = $("#screen-results");
    el.innerHTML = `<div class="wrap results">
      <div class="res-mascot">${GM.mascot(stars >= 2 ? "star" : "happy")}</div>
      <div class="res-title">${title}</div>
      <div class="res-sub">🧩 ${esc(R.name)} · ${GM.LEVELS.easy.emoji} ${GM.LEVELS.easy.name}</div>
      <div class="res-stars">${[0, 1, 2].map(() => `<span class="s">⭐</span>`).join("")}</div>
      ${record ? `<div class="record">🏆 ¡Mejor resultado!</div>` : ""}
      <div class="res-stats">
        <div class="res-stat"><b>${B.pieces.length}/${B.pieces.length}</b><span>países</span></div>
        <div class="res-stat"><b>${P.errors}</b><span>intentos fallidos</span></div>
        <div class="res-stat"><b>${P.hints}</b><span>pistas 💡</span></div>
      </div>
      <div class="res-actions">
        <button class="btn ghost-dark" id="res-home">🏠 Menú</button>
        <button class="btn green" id="res-again">🧩 Otro mapa</button>
      </div>
    </div>`;
    GM.show("results", { push: false });
    $("#res-home", el).onclick = () => { GM.sfx("tap"); GM.show("home"); };
    $("#res-again", el).onclick = () => { GM.sfx("tap"); GM.show("home"); setTimeout(GM.openPuzzleMenu, 200); };
    $$(".res-stars .s", el).forEach((s, i) => { if (i < stars) setTimeout(() => { s.classList.add("on"); GM.sfx("star", i); }, 500 + i * 380); });
    setTimeout(() => { if (stars >= 2) { GM.sfx("win"); GM.celebrate(); } GM.checkMedals(); }, 500 + stars * 380 + 100);
  }

  /* ---------- Salir ---------- */
  GM.askQuitPuzzle = async () => {
    if (!P.active) return GM.show("home");
    const ok = await GM.modal({ emoji: "🚪", title: "¿Salir del rompecabezas?", text: "Perderás lo que armaste.", buttons: [{ label: "Seguir armando", cls: "green", value: false }, { label: "Salir", cls: "ghost", value: true }] });
    if (ok) { stopDrag(); P.active = false; GM.show("home"); }
  };

  // Acceso para pruebas y capturas
  GM.puzzleAPI = {
    regions: REGIONS, build,
    // centro de la pieza (donde debe soltarse) en coordenadas de pantalla
    target(id) { const m = mapEl().getScreenCTM(); const p = pieceOf(id); return [m.e + m.a * p.cx, m.f + m.a * p.cy]; },
    cardCenter(id) { const r = $(`.pz-card[data-id="${id}"]`, screen).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; },
    visible: () => visibleIds(),
    cap: () => P.cap,
  };
})();
