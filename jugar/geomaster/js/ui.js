/* =========================================================
   GeoMaster · interfaz: mascota, capas, pantallas
   ========================================================= */
(function () {
  "use strict";
  const GM = window.GM;
  const { $, $$, h, esc } = GM;

  /* ---------- Mascota "Geo" ---------- */
  let mid = 0;
  GM.mascot = (expr = "happy") => {
    const id = "m" + ++mid;
    const eyes = {
      happy: `<path d="M51 92 Q62 79 73 92" class="ln"/><path d="M87 92 Q98 79 109 92" class="ln"/>`,
      star: `<path d="M62 78 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z" fill="#ffd23c" stroke="#b37a00" stroke-width="1.5"/><path d="M98 78 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z" fill="#ffd23c" stroke="#b37a00" stroke-width="1.5"/>`,
      sad: `<ellipse cx="62" cy="92" rx="11" ry="12.5" fill="#fff"/><ellipse cx="98" cy="92" rx="11" ry="12.5" fill="#fff"/><circle cx="63" cy="96" r="6" fill="#1b2250"/><circle cx="99" cy="96" r="6" fill="#1b2250"/><circle cx="65" cy="93" r="2.2" fill="#fff"/><circle cx="101" cy="93" r="2.2" fill="#fff"/><path d="M50 79 L72 74" class="ln" stroke-width="4"/><path d="M110 79 L88 74" class="ln" stroke-width="4"/>`,
      wow: `<ellipse cx="62" cy="90" rx="12" ry="14" fill="#fff"/><ellipse cx="98" cy="90" rx="12" ry="14" fill="#fff"/><circle cx="62" cy="91" r="7.5" fill="#1b2250"/><circle cx="98" cy="91" r="7.5" fill="#1b2250"/><circle cx="65" cy="87" r="2.6" fill="#fff"/><circle cx="101" cy="87" r="2.6" fill="#fff"/>`,
      wave: `<ellipse cx="62" cy="90" rx="11" ry="13" fill="#fff"/><ellipse cx="98" cy="90" rx="11" ry="13" fill="#fff"/><circle cx="64" cy="93" r="6.5" fill="#1b2250"/><circle cx="100" cy="93" r="6.5" fill="#1b2250"/><circle cx="66" cy="90" r="2.4" fill="#fff"/><circle cx="102" cy="90" r="2.4" fill="#fff"/>`,
    };
    const mouth = {
      happy: `<path d="M64 108 Q80 132 96 108 Z" fill="#1b2250"/><path d="M71 118 Q80 127 89 118 Q80 113 71 118" fill="#ff7a9c"/>`,
      star: `<path d="M62 106 Q80 136 98 106 Z" fill="#1b2250"/><path d="M70 118 Q80 129 90 118 Q80 112 70 118" fill="#ff7a9c"/>`,
      sad: `<path d="M68 121 Q80 111 92 121" class="ln"/>`,
      wow: `<ellipse cx="80" cy="117" rx="8" ry="10" fill="#1b2250"/>`,
      wave: `<path d="M66 110 Q80 124 94 110" class="ln"/>`,
    };
    const arm = expr === "wave"
      ? `<g class="wave-arm"><path d="M131 92 Q142 74 140 60" stroke="#2f62e0" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="140" cy="56" r="9" fill="#5f97ff" stroke="#2f62e0" stroke-width="3"/></g>`
      : `<circle cx="136" cy="104" r="8" fill="#5f97ff" stroke="#2f62e0" stroke-width="3"/>`;
    return `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${id}b" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#7fb2ff"/><stop offset="0.55" stop-color="#3f7bff"/><stop offset="1" stop-color="#2149c9"/></radialGradient>
        <clipPath id="${id}c"><circle cx="80" cy="92" r="54"/></clipPath>
        <style>.ln{fill:none;stroke:#1b2250;stroke-width:5;stroke-linecap:round}.wave-arm{transform-origin:131px 92px;animation:geo-wave 1.2s ease-in-out infinite}@keyframes geo-wave{50%{transform:rotate(18deg)}}</style>
      </defs>
      <ellipse cx="80" cy="152" rx="40" ry="6" fill="rgba(0,0,0,.25)"/>
      <circle cx="24" cy="104" r="8" fill="#5f97ff" stroke="#2f62e0" stroke-width="3"/>
      ${arm}
      <circle cx="80" cy="92" r="54" fill="url(#${id}b)"/>
      <g clip-path="url(#${id}c)" fill="#4fd98f">
        <path d="M24 84 q10 -18 28 -12 q8 10 -3 18 q-12 4 -9 18 q-11 -6 -16 -24z"/>
        <path d="M96 52 q20 -2 30 16 q-8 6 -16 0 q-8 10 -18 4 q-2 -12 4 -20z"/>
        <path d="M100 124 q14 -6 22 4 q-4 12 -18 16 q-8 -10 -4 -20z"/>
        <path d="M40 132 q10 -4 16 4 q-6 8 -14 6z"/>
      </g>
      <ellipse cx="80" cy="92" rx="54" ry="54" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
      <ellipse cx="48" cy="108" rx="8" ry="5" fill="#ff8fb1" opacity=".6"/>
      <ellipse cx="112" cy="108" rx="8" ry="5" fill="#ff8fb1" opacity=".6"/>
      ${eyes[expr] || eyes.happy}
      ${mouth[expr] || mouth.happy}
      <ellipse cx="80" cy="42" rx="47" ry="10" fill="#c27a2c"/>
      <path d="M50 42 C50 12 110 12 110 42 Z" fill="#eaa955"/>
      <path d="M51 36 C62 31 98 31 109 36 L110 42 C98 37 62 37 50 42 Z" fill="#7a4818"/>
      <path d="M64 27 C71 22 84 21 92 24" stroke="rgba(255,255,255,.45)" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`;
  };

  /* ---------- Íconos ---------- */
  GM.ICONS = {
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M10 8.3v7.4l6-3.7z" fill="currentColor"/></svg>`,
    passport: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="2.5" width="15" height="19" rx="2.8"/><circle cx="12" cy="10.5" r="3.8"/><path d="M8.2 10.5h7.6M12 6.7c1.6 2.2 1.6 5.4 0 7.6M12 6.7c-1.6 2.2-1.6 5.4 0 7.6M9 17.5h6"/></svg>`,
    medal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5l4 7 4-7"/><circle cx="12" cy="15" r="6"/><path d="M12 11.8l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="currentColor" stroke-width="1"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.2a7.7 7.7 0 0 0 0-2.4l2-1.5-2-3.5-2.4.9a7.6 7.6 0 0 0-2-1.2L14.6 3h-4l-.4 2.5a7.6 7.6 0 0 0-2 1.2l-2.4-.9-2 3.5 2 1.5a7.7 7.7 0 0 0 0 2.4l-2 1.5 2 3.5 2.4-.9a7.6 7.6 0 0 0 2 1.2l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 2-1.2l2.4.9 2-3.5z"/></svg>`,
  };

  /* ---------- Capas: hoja inferior, modal, avisos ---------- */
  const backdrop = $("#backdrop");
  const sheetEl = $("#sheet");
  let sheetOnClose = null;
  GM.sheet = {
    dismissable: true,
    isOpen: () => sheetEl.classList.contains("open"),
    open(html, { dismissable = true, onClose = null } = {}) {
      sheetEl.innerHTML = `<div class="sheet-grab"></div>` + html;
      sheetEl.scrollTop = 0;
      this.dismissable = dismissable;
      sheetOnClose = onClose;
      backdrop.classList.add("show");
      requestAnimationFrame(() => sheetEl.classList.add("open"));
      return sheetEl;
    },
    close() {
      if (!this.isOpen()) return;
      sheetEl.classList.remove("open");
      backdrop.classList.remove("show");
      const cb = sheetOnClose;
      sheetOnClose = null;
      if (cb) cb();
    },
  };
  backdrop.addEventListener("click", () => { if (GM.sheet.dismissable) GM.sheet.close(); });

  const modalEl = $("#modal");
  let modalResolve = null;
  GM.modal = ({ emoji = "", title = "", text = "", buttons = [{ label: "OK", cls: "", value: true }] }) =>
    new Promise((resolve) => {
      modalResolve = resolve;
      modalEl.innerHTML = `<div class="modal">${emoji ? `<div class="m-emoji">${emoji}</div>` : ""}<h2>${esc(title)}</h2><p>${esc(text)}</p>
        <div class="m-actions">${buttons.map((b, i) => `<button class="btn ${b.cls || ""}" data-i="${i}">${esc(b.label)}</button>`).join("")}</div></div>`;
      modalEl.classList.add("open");
      $$("button[data-i]", modalEl).forEach((b) => b.addEventListener("click", () => {
        GM.sfx("tap");
        GM.closeModal(buttons[+b.dataset.i].value);
      }));
    });
  GM.modalOpen = () => modalEl.classList.contains("open");
  GM.closeModal = (value = null) => {
    modalEl.classList.remove("open");
    const r = modalResolve;
    modalResolve = null;
    if (r) r(value);
  };

  const toastsEl = $("#toasts");
  let toastQueue = Promise.resolve();
  GM.toast = ({ icon = "🏅", title = "", sub = "", ms = 2600 }) => {
    toastQueue = toastQueue.then(() => new Promise((done) => {
      const t = h(`<div class="toast"><div class="t-ico">${icon}</div><div>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>`);
      toastsEl.appendChild(t);
      setTimeout(() => { t.classList.add("out"); setTimeout(() => { t.remove(); done(); }, 350); }, ms);
    }));
  };

  GM.floatText = (text, x, y) => {
    const el = h(`<div class="float-pts" style="left:${x}px;top:${y}px">${esc(text)}</div>`);
    document.getElementById("app").appendChild(el);
    setTimeout(() => el.remove(), 1100);
  };

  /* ---------- Confeti ---------- */
  const cf = { cv: $("#confetti"), parts: [], running: false };
  cf.ctx = cf.cv.getContext("2d");
  const CF_COLORS = ["#ffc93c", "#ff5d73", "#4c7dff", "#22c55e", "#c084fc", "#38d6e8", "#ff9f43"];
  function cfResize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cf.w = window.innerWidth; cf.h = window.innerHeight;
    cf.cv.width = cf.w * dpr; cf.cv.height = cf.h * dpr;
    cf.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  GM.confetti = ({ x = window.innerWidth / 2, y = window.innerHeight / 2, count = 36, power = 1, spread = 1 } = {}) => {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!cf.w || cf.w !== window.innerWidth) cfResize();
    for (let i = 0; i < count; i++) {
      cf.parts.push({
        x, y, vx: (Math.random() - 0.5) * 9 * spread, vy: -(3 + Math.random() * 8) * power,
        r: 4 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.35,
        c: CF_COLORS[(Math.random() * CF_COLORS.length) | 0], s: Math.random() < 0.6 ? 0 : 1, life: 0,
      });
    }
    if (!cf.running) { cf.running = true; requestAnimationFrame(cfLoop); }
  };
  GM.celebrate = () => {
    GM.confetti({ x: 0, y: window.innerHeight * 0.7, count: 60, power: 1.6, spread: 1.4 });
    GM.confetti({ x: window.innerWidth, y: window.innerHeight * 0.7, count: 60, power: 1.6, spread: 1.4 });
  };
  function cfLoop() {
    const { ctx } = cf;
    ctx.clearRect(0, 0, cf.w, cf.h);
    cf.parts = cf.parts.filter((p) => p.y < cf.h + 30 && p.life < 220);
    for (const p of cf.parts) {
      p.life++; p.vy += 0.22; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
      if (p.s === 0) ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
      else { ctx.beginPath(); ctx.arc(0, 0, p.r * 0.6, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    if (cf.parts.length) requestAnimationFrame(cfLoop);
    else { cf.running = false; ctx.clearRect(0, 0, cf.w, cf.h); }
  }
  window.addEventListener("resize", () => { if (cf.w) cfResize(); });

  /* ---------- Visor de billetes (zoom y giro) ---------- */
  const viewerEl = $("#viewer");
  const vw = { srcs: [], i: 0, s: 1, x: 0, y: 0 };
  GM.viewer = {
    isOpen: () => viewerEl.classList.contains("open"),
    open(srcs, i = 0) {
      vw.srcs = srcs.filter(Boolean); vw.i = i; vw.s = 1; vw.x = 0; vw.y = 0;
      viewerEl.innerHTML = `<img alt="Billete ampliado"><button class="v-close" aria-label="Cerrar">✕</button>
        <div class="v-tools"><button data-z="out" aria-label="Alejar">−</button><button data-z="in" aria-label="Acercar">+</button>${vw.srcs.length > 1 ? `<button data-flip aria-label="Dar vuelta">↻ Dar vuelta</button>` : ""}</div>`;
      viewerEl.classList.add("open");
      vw.img = $("img", viewerEl);
      vw.img.src = vw.srcs[vw.i];
      apply();
      $(".v-close", viewerEl).onclick = () => GM.viewer.close();
      $$("[data-z]", viewerEl).forEach((b) => (b.onclick = () => { vw.s = GM.clamp(vw.s * (b.dataset.z === "in" ? 1.5 : 1 / 1.5), 1, 6); if (vw.s === 1) vw.x = vw.y = 0; apply(true); }));
      const flip = $("[data-flip]", viewerEl);
      if (flip) flip.onclick = () => { vw.i = (vw.i + 1) % vw.srcs.length; vw.img.src = vw.srcs[vw.i]; vw.s = 1; vw.x = vw.y = 0; apply(true); GM.sfx("pop"); };
    },
    close() { viewerEl.classList.remove("open"); viewerEl.innerHTML = ""; },
  };
  function apply(animate) {
    if (!vw.img) return;
    vw.img.style.transition = animate ? "transform .2s ease" : "none";
    vw.img.style.transform = `translate(calc(-50% + ${vw.x}px), calc(-50% + ${vw.y}px)) scale(${vw.s})`;
  }
  (function bindViewer() {
    const pts = new Map();
    let base = null, lastTap = 0;
    viewerEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      try { viewerEl.setPointerCapture(e.pointerId); } catch (err) { /* nada */ }
      const arr = [...pts.values()];
      base = { s: vw.s, x: vw.x, y: vw.y, p: arr.map((p) => p.slice()), d: arr.length > 1 ? Math.hypot(arr[0][0] - arr[1][0], arr[0][1] - arr[1][1]) : 0 };
      const now = Date.now();
      if (arr.length === 1 && now - lastTap < 300) { vw.s = vw.s > 1 ? 1 : 2.5; if (vw.s === 1) vw.x = vw.y = 0; apply(true); }
      lastTap = now;
    });
    viewerEl.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId) || !base) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      const arr = [...pts.values()];
      if (arr.length > 1 && base.d) {
        const d = Math.hypot(arr[0][0] - arr[1][0], arr[0][1] - arr[1][1]);
        vw.s = GM.clamp(base.s * (d / base.d), 1, 6);
      } else if (vw.s > 1) {
        vw.x = base.x + (arr[0][0] - base.p[0][0]);
        vw.y = base.y + (arr[0][1] - base.p[0][1]);
      }
      apply();
    });
    const end = (e) => {
      pts.delete(e.pointerId);
      const arr = [...pts.values()];
      base = arr.length ? { s: vw.s, x: vw.x, y: vw.y, p: arr.map((p) => p.slice()), d: 0 } : null;
      if (vw.s <= 1.02) { vw.s = 1; vw.x = vw.y = 0; apply(true); }
    };
    viewerEl.addEventListener("pointerup", end);
    viewerEl.addEventListener("pointercancel", end);
  })();

  /* ---------- Navegación ---------- */
  const SCREENS = ["onboarding", "home", "passport", "medals", "settings", "game", "results", "puzzle"];
  const NO_TABS = ["onboarding", "game", "results", "puzzle"];
  GM.current = null;
  GM.pushNav = () => { try { history.pushState({ gm: Date.now() }, ""); } catch (e) { /* sin historial */ } };
  GM.show = (name, { push = true } = {}) => {
    if (GM.current === name) return;
    GM.current = name;
    SCREENS.forEach((s) => $("#screen-" + s).classList.toggle("active", s === name));
    $("#tabbar").classList.toggle("hidden", NO_TABS.includes(name));
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    $("#screen-" + name).scrollTop = 0;
    if (name === "home") { GM.renderHome(); if (GM.hero) { GM.hero.dirty = true; GM.hero.start(); } }
    else if (GM.hero) GM.hero.stop();
    if (name === "passport") GM.renderPassport();
    if (name === "medals") GM.renderMedals();
    if (name === "settings") GM.renderSettings();
    if (push && !["home", "onboarding"].includes(name)) GM.pushNav();
  };

  GM.applySettings = () => {
    const root = document.documentElement;
    root.classList.toggle("big", !!GM.state.settings.big);
    root.classList.remove("lvl-easy", "lvl-medium", "lvl-hard");
    if (GM.state.level) root.classList.add("lvl-" + GM.state.level);
  };

  /* ---------- Ficha de país ---------- */
  GM.countryCard = (c, { facts = true } = {}) => {
    const cont = GM.CONT[c.cont];
    const nbs = c.nb.map((id) => GM.byId[id]).filter(Boolean);
    const chips = [];
    chips.push(`<span class="fact">${cont.emoji} ${esc(c.contAlt || cont.name)}</span>`);
    if (c.landlocked === 1) chips.push(`<span class="fact">🏔️ Sin costa</span>`);
    if (nbs.length) chips.push(`<span class="fact">🤝 ${nbs.length} ${nbs.length === 1 ? "vecino" : "vecinos"}:</span>` + nbs.slice(0, 6).map((n) => `<span class="fact"><img src="${n.flag}" alt="">${esc(n.name)}</span>`).join(""));
    else chips.push(`<span class="fact">🏝️ Sin fronteras terrestres</span>`);
    return `<div class="ccard">
        <img class="cflag" src="${c.flag}" alt="Bandera de ${esc(c.name)}">
        <div class="cmain"><div class="cname">${esc(c.name)}</div><div class="ccap">🏛️ ${esc(c.capital)}</div></div>
        ${c.f ? `<canvas data-mini="${c.id}" aria-hidden="true"></canvas>` : ""}
      </div>
      ${c.capNote ? `<div class="cap-note">ℹ️ ${esc(c.capNote)}</div>` : ""}
      ${facts ? `<div class="facts">${chips.join("")}</div>` : ""}`;
  };
  GM.mountMinis = (root) => {
    $$("canvas[data-mini]", root).forEach((cv) => GM.miniGlobe(cv, GM.byId[cv.dataset.mini]));
  };
  // Franja con las casillas del pasaporte de un país: 🏛️ 📍 🚩 💵
  GM.ppStrip = (c, { just = null, stamped = false } = {}) => {
    const req = GM.reqTests(c), done = GM.testsOf(c);
    return `<div class="pp-strip ${stamped ? "stamped" : ""}">${GM.TESTS.filter((t) => req.includes(t.k)).map((t) =>
      `<span class="pp-pip ${done[t.k] ? "on" : ""} ${just === t.k ? "just" : ""}"><i>${t.emoji}</i><b>${t.name}</b></span>`).join("")}</div>`;
  };

  GM.openCountry = (c) => {
    const locked = !GM.access(c);
    const got = GM.isStamped(c);
    const note = GM.noteById[c.id];
    const req = GM.reqTests(c), done = GM.testsOf(c);
    const missing = GM.TESTS.filter((t) => req.includes(t.k) && !done[t.k]);
    const head = got ? "✅ Sellado" : locked ? "🔒 Mundo completo" : `🛂 ${GM.testsDone(c).length} de ${req.length} pruebas`;
    const how = locked
      ? `Este país es parte de <b>GeoMaster Completo</b>.`
      : got ? "" : `Te falta: ${missing.map((t) => `<span class="need">${t.emoji} ${esc(t.name.toLowerCase())} <small>(${esc(t.how)})</small></span>`).join("")}`;
    const notes = [];
    if (!note) notes.push("💵 Este país no tiene billete en el juego: su sello pide una prueba menos.");
    if (!c.geo) notes.push("📍 Es tan pequeño que no aparece en el globo: su sello pide una prueba menos.");
    const el = GM.sheet.open(`
      <div class="fb-head"><div class="fb-title ${got ? "ok" : ""}">${head}</div></div>
      ${locked ? "" : GM.ppStrip(c, { stamped: got })}
      ${how ? `<div class="pp-how">${how}</div>` : ""}
      ${GM.countryCard(c)}
      ${notes.length ? `<div class="cap-note">${notes.join("<br>")}</div>` : ""}
      ${note ? `<div class="note-info"><div class="ni-top"><span class="ni-den">💵 ${esc(note.currency)}</span></div><div class="ni-iss">${esc(note.funFact)}</div></div>` : ""}
      <div class="sheet-actions" ${locked ? `style="flex-direction:column"` : ""}>${locked ? `<button class="btn gold block" data-unlock>🔓 Desbloquear el mundo</button>` : ""}<button class="btn ghost block" data-close>Cerrar</button></div>`);
    GM.mountMinis(el);
    $("[data-close]", el).onclick = () => { GM.sfx("tap"); GM.sheet.close(); };
    const un = $("[data-unlock]", el);
    if (un) un.onclick = () => { GM.sfx("tap"); GM.openPaywall({ from: "country" }); };
  };

  /* ---------- Selector de nivel ---------- */
  GM.levelCards = (current) => GM.LEVEL_ORDER.map((k) => {
    const L = GM.LEVELS[k];
    return `<button class="lvl-card ${current === k ? "on" : ""}" data-level="${k}">
      <span class="le" style="background:${L.bg}">${L.emoji}</span>
      <span><span class="ln">${L.name}</span><br><span class="la">${esc(L.sub)}</span></span>
      <span class="lage" style="background:${L.color}">${L.age}</span>
    </button>`;
  }).join("");
  GM.setLevel = (k) => {
    GM.state.level = k;
    GM.save();
    GM.applySettings();
  };
  GM.openLevelPicker = () => {
    const el = GM.sheet.open(`<div class="sheet-title">¿Quién juega?</div><div class="levels" style="margin:0 auto 6px">${GM.levelCards(GM.state.level)}</div>`);
    $$("[data-level]", el).forEach((b) => b.addEventListener("click", () => {
      GM.sfx("pop");
      GM.setLevel(b.dataset.level);
      GM.sheet.close();
      GM.renderHome();
      if (GM.current === "settings") GM.renderSettings();
      const L = GM.LEVELS[b.dataset.level];
      GM.toast({ icon: L.emoji, title: `Nivel ${L.name}`, sub: L.sub, ms: 1800 });
    }));
  };

  /* ---------- Bienvenida ---------- */
  GM.renderOnboarding = () => {
    const el = $("#screen-onboarding");
    el.innerHTML = `<div class="wrap onb">
      <div class="onb-mascot">${GM.mascot("wave")}</div>
      <div class="onb-title">¡Hola! Soy Geo</div>
      <div class="onb-sub">¿Quién va a jugar?</div>
      <div class="levels">${GM.levelCards(null)}</div>
    </div>`;
    $$("[data-level]", el).forEach((b) => b.addEventListener("click", () => {
      GM.unlockAudio();
      GM.sfx("win");
      GM.setLevel(b.dataset.level);
      GM.show("home", { push: false });
      setTimeout(() => GM.confetti({ y: window.innerHeight * 0.35, count: 70, power: 1.2, spread: 1.6 }), 250);
    }));
  };

  /* ---------- Inicio ---------- */
  GM.totalStars = () => Object.entries(GM.state.best).reduce((s, [, v]) => s + (v.stars || 0), 0)
    + Object.values(GM.state.puzzles || {}).reduce((s, v) => s + (v || 0), 0);
  GM.learnedCount = () => GM.C.filter((c) => GM.state.learned[c.id]).length;
  const starRow = (n) => [0, 1, 2].map((i) => `<span class="s ${i < n ? "on" : ""}">★</span>`).join("");

  let tilesSig = "";
  function tileArt(m) {
    switch (m.id) {
      case "globe": return `<canvas class="art-globe" data-art="globe"></canvas>`;
      case "find": return `<span class="tile-emoji">📍</span>`;
      case "flags": return `<div class="art-flags">${["fr", "br", "jp"].map((id) => `<img src="${GM.byId[id].flag}" alt="">`).join("")}</div>`;
      case "capitals": return `<span class="tile-emoji">🏛️</span>`;
      case "shapes": return `<canvas class="art-shape" data-art="shape"></canvas>`;
      case "notes": return `<img class="art-note" src="billetes/mx.webp" alt="">`;
      case "puzzle": return `<span class="tile-emoji">🧩</span><span class="tile-emoji" style="font-size:2.6rem;margin-left:6px">🗺️</span>`;
      default: return "";
    }
  }
  // Los mosaicos dependen del nivel: el Rompecabezas solo aparece en 🐣 (7+)
  function buildTiles() {
    const modes = GM.modesFor(GM.state.level || "easy");
    const sig = modes.map((m) => m.id).join();
    if (sig === tilesSig) return;
    tilesSig = sig;
    const wrap = $("#tiles");
    wrap.innerHTML = modes.map((m) => `<button class="tile ${m.wide ? "wide" : ""}" data-mode="${m.id}" style="--c1:${m.c1};--c2:${m.c2};--cd:${m.cd}">
        <div class="tile-art">${tileArt(m)}</div>
        <div class="tile-title">${esc(m.name)}</div>
        <div class="tile-stars"></div>
      </button>`).join("");
    $$(".tile", wrap).forEach((b) => b.addEventListener("click", () => {
      GM.unlockAudio();
      GM.sfx("tap");
      if (b.dataset.mode === "puzzle") GM.openPuzzleMenu();
      else GM.startGame(b.dataset.mode);
    }));
    requestAnimationFrame(drawTileArt);
  }
  function drawTileArt() {
    const g = $("canvas[data-art=globe]");
    if (g) {
      const globe = new GM.Globe(g, { interactive: false, glow: false, pad: 2 });
      globe.rot = [60, -12, 0];
      globe.draw();
    }
    const s = $("canvas[data-art=shape]");
    if (s) {
      const paint = () => GM.drawShape(s, GM.shapeOf(GM.byId.it), { colors: ["#ffffff", "#ffd1ea"], pad: 4 });
      paint();
      GM.loadShapes().then(paint);
    }
  }

  GM.renderHome = () => {
    const st = GM.state;
    const L = GM.LEVELS[st.level || "easy"];
    $("#brand-mascot").innerHTML = GM.mascot("happy");
    $("#level-pill").innerHTML = `<span class="lp-emoji">${L.emoji}</span><span>${L.age}</span><span class="lp-caret">▼</span>`;
    $("#chip-stars").innerHTML = `⭐ ${GM.totalStars()}`;
    $("#chip-passport").innerHTML = `${GM.ICONS.passport} ${GM.learnedCount()}/${GM.C.filter(GM.access).length}`;
    $("#chip-unlock").hidden = GM.isPremium();

    // lunas con banderas alrededor del globo
    const learnedIds = Object.keys(st.learned).sort((a, b) => (st.learned[b] > st.learned[a] ? 1 : -1));
    const moons = (learnedIds.length >= 4 ? learnedIds.slice(0, 4) : ["cl", "jp", "br", "fr"]).map((id) => GM.byId[id]).filter(Boolean);
    $("#orbit").innerHTML = moons.map((c, i) => {
      const a = (i / moons.length) * Math.PI * 2 + 0.5;
      return `<span class="moon" style="left:${50 + 50 * Math.cos(a)}%;top:${50 + 50 * Math.sin(a)}%"><img src="${c.flag}" alt=""></span>`;
    }).join("");

    // desafío del día
    const today = GM.today();
    const done = st.daily.done[today];
    const streak = st.daily.last === today || st.daily.last === GM.dayOffset(today, -1) ? st.daily.streak : 0;
    const dc = $("#daily-card");
    dc.classList.toggle("done", !!done);
    dc.innerHTML = `<span class="daily-ico">${done ? "🏅" : "🎯"}</span>
      <span class="daily-body"><span class="daily-title">Desafío del día</span>
      <span class="daily-sub">${done ? `${"⭐".repeat(done.stars) || "✓"} · ${done.score} pts` : "10 preguntas mezcladas"}${streak ? ` · 🔥 ${streak} ${streak === 1 ? "día" : "días"}` : ""}</span></span>
      <span class="daily-go">${done ? "✓ Listo" : "¡Jugar!"}</span>`;

    buildTiles();
    $$(".tile").forEach((b) => {
      const best = b.dataset.mode === "puzzle"
        ? { stars: Math.max(0, ...Object.values(st.puzzles || {})) }
        : st.best[`${b.dataset.mode}:${st.level}`];
      $(".tile-stars", b).innerHTML = starRow(best ? best.stars : 0);
    });

    if (GM.hero) {
      GM.hero.fills.clear();
      for (const id of Object.keys(st.learned)) { const c = GM.byId[id]; if (c && c.f) GM.hero.fills.set(c.f, GM.GLOBE_COLORS.learned); }
      GM.hero.dirty = true;
    }
  };

  /* ---------- Pasaporte ---------- */
  let ppFilter = "all";
  GM.renderPassport = () => {
    const open = GM.C.filter(GM.access);
    const n = open.filter(GM.isStamped).length;
    const total = open.length;
    const premium = GM.isPremium();
    $("#pp-progress").innerHTML = `<div class="row"><span><span class="big">${n}</span> / ${total} sellos</span><span>${Math.round((n / total) * 100)}%</span></div>
      <div class="bar"><i style="width:${(n / total) * 100}%"></i></div>
      <div class="pp-legend"><span class="lg-t">Un país se sella con sus pruebas:</span>${GM.TESTS.map((t) => `<span class="lg"><i>${t.emoji}</i>${esc(t.name)}</span>`).join("")}</div>`;
    const filters = [["all", "🌐 Todos"], ...Object.entries(GM.CONT).map(([k, v]) => [k, `${v.emoji} ${v.name}${!premium && !GM.FREE_CONT.includes(k) ? " 🔒" : ""}`])];
    $("#pp-filters").innerHTML = filters.map(([k, l]) => `<button class="filter ${ppFilter === k ? "on" : ""}" data-f="${k}">${l}</button>`).join("");
    $$("#pp-filters .filter").forEach((b) => b.addEventListener("click", () => { GM.sfx("tap"); ppFilter = b.dataset.f; GM.renderPassport(); }));
    const list = GM.C.filter((c) => ppFilter === "all" || c.cont === ppFilter)
      .sort((a, b) => (GM.access(b) - GM.access(a)) || a.name.localeCompare(b.name, "es"));
    $("#pp-grid").innerHTML = list.map((c) => {
      const lock = !GM.access(c);
      const got = GM.isStamped(c);
      const req = GM.reqTests(c), done = GM.testsOf(c);
      const some = req.some((k) => done[k]);
      const pips = GM.TESTS.filter((t) => req.includes(t.k)).map((t) => `<i class="pip ${done[t.k] ? "on" : ""}">${t.emoji}</i>`).join("");
      return `<button class="pp-item ${got ? "got" : some ? "part" : "locked"} ${lock ? "premium-lock" : ""}" data-id="${c.id}">
        <img src="${c.flag}" alt="" loading="lazy"><span>${esc(c.name)}</span>
        <div class="pips">${pips}</div>${lock ? `<b class="lockbadge">🔒</b>` : ""}</button>`;
    }).join("");
    $$("#pp-grid .pp-item").forEach((b) => b.addEventListener("click", () => { GM.sfx("tap"); GM.openCountry(GM.byId[b.dataset.id]); }));
  };

  /* ---------- Medallas ---------- */
  GM.renderMedals = () => {
    const got = GM.MEDALS.filter((m) => GM.state.medals[m.id]).length;
    $("#medal-count").textContent = `${got} de ${GM.MEDALS.length} conseguidas`;
    $("#medal-grid").innerHTML = GM.MEDALS.map((m) => {
      const [v, goal] = m.prog(GM.state);
      const on = !!GM.state.medals[m.id];
      const needs = m.prem && !on && !GM.isPremium(); // solo se puede lograr con el mundo completo
      return `<div class="medal ${on ? "" : "locked"}">${needs ? `<em class="mlock" aria-hidden="true">🔒</em>` : ""}<div class="mico">${m.emoji}</div><div class="mname">${esc(m.name)}</div><div class="mdesc">${esc(m.desc)}${needs ? `<small class="mneed">Con GeoMaster Completo</small>` : ""}</div>
        ${on ? "" : `<div class="mprog"><i style="width:${Math.min(100, (v / goal) * 100)}%"></i></div>`}</div>`;
    }).join("");
  };

  /* ---------- Ajustes ---------- */
  GM.renderSettings = () => {
    const s = GM.state.settings;
    const L = GM.LEVELS[GM.state.level || "easy"];
    const row = (key, ico, txt, small) => `<button class="set-row" data-set="${key}"><span class="sico">${ico}</span><span class="stxt">${txt}${small ? `<small>${small}</small>` : ""}</span><span class="switch ${s[key] ? "on" : ""}"></span></button>`;
    const prem = GM.isPremium();
    $("#settings-wrap").innerHTML = `<h2 class="screen-title">⚙️ Ajustes</h2>
      <div class="set-group">
        <button class="set-row ${prem ? "" : "set-prem"}" data-act="premium"><span class="sico">🌍</span><span class="stxt">GeoMaster Completo<small>${prem ? "✅ Activo · ¡gracias por apoyar el juego!" : "Todos los países del mundo · pago único · sin anuncios"}</small></span>${prem ? "" : `<span class="set-go">Ver ›</span>`}</button>
        ${prem && GM.billing.isPreview() ? `<button class="set-row" data-act="unprem"><span class="sico">🧪</span><span class="stxt">Solo vista previa<small>Volver a la versión gratis para probarla</small></span></button>` : ""}
        ${prem ? "" : `<button class="set-row" data-act="restore"><span class="sico">🔄</span><span class="stxt">Restaurar compra<small>Si ya lo compraste, recupéralo aquí</small></span></button>`}
      </div>
      <div class="set-group"><button class="set-row" data-act="level"><span class="sico">${L.emoji}</span><span class="stxt">Nivel: ${L.name}<small>${esc(L.sub)}</small></span><span style="font-weight:900">${L.age} ›</span></button></div>
      <div class="set-group">
        ${row("sound", "🔊", "Sonidos")}
        ${row("haptics", "📳", "Vibración")}
        ${row("big", "🔠", "Letra grande", "Textos y botones más grandes")}
      </div>
      <div class="set-group">
        <button class="set-row" data-act="privacy"><span class="sico">🔒</span><span class="stxt">Privacidad<small>Sin anuncios, sin cuentas y sin rastreo</small></span><span style="font-weight:900">›</span></button>
        <button class="set-row" data-act="reset"><span class="sico">🗑️</span><span class="stxt">Borrar progreso<small>Pasaporte, estrellas y medallas</small></span></button>
      </div>
      <div class="credits"><img class="gl-logo" src="img/ginger-lab.png" alt="Ginger Lab" width="788" height="612" /><span class="gl-by">Un juego de Ginger Lab</span>GeoMaster · versión 2.1<br>Mapas: Natural Earth (dominio público) · Banderas: flag-icons (licencia MIT) · Tipografías: Fredoka y Nunito (SIL OFL) · Librerías: d3-geo y topojson (ISC).</div>`;
    $$("[data-set]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.set;
      GM.state.settings[k] = !GM.state.settings[k];
      GM.save();
      GM.applySettings();
      GM.sfx("tap");
      GM.renderSettings();
    }));
    $("[data-act=level]").onclick = () => { GM.sfx("tap"); GM.openLevelPicker(); };
    $("[data-act=premium]").onclick = () => { GM.sfx("tap"); if (!GM.isPremium()) GM.openPaywall({ from: "settings" }); };
    const up = $("[data-act=unprem]");
    if (up) up.onclick = () => { GM.sfx("tap"); GM.setPremium(false); GM.renderSettings(); GM.toast({ icon: "🧪", title: "Versión gratis", sub: "Solo en la vista previa", ms: 1800 }); };
    const rs = $("[data-act=restore]");
    if (rs) rs.onclick = () => { GM.sfx("tap"); GM.restorePurchase(); };
    $("[data-act=privacy]").onclick = () => { GM.sfx("tap"); GM.openPrivacy(); };
    $("[data-act=reset]").onclick = async () => {
      GM.sfx("tap");
      const ok = await GM.modal({ emoji: "🗑️", title: "¿Borrar todo el progreso?", text: `Se perderán tus sellos, estrellas y medallas. No se puede deshacer.${GM.isPremium() ? " Tu compra se conserva." : ""}`, buttons: [{ label: "Cancelar", cls: "ghost", value: false }, { label: "Borrar", cls: "red", value: true }] });
      if (ok) { GM.resetProgress(); GM.toast({ icon: "🧹", title: "Progreso borrado", ms: 1600 }); GM.renderSettings(); }
    };
  };
})();
