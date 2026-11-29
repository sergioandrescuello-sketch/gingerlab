/* =========================================================
   GeoMétrica · interfaz: íconos, capas (hoja, aviso, confeti), navegación y pantallas
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, h, esc } = GX;

  /* ---------- Íconos de la barra inferior ---------- */
  GX.ICONS = {
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M10 8.3v7.4l6-3.7z" fill="currentColor"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v17H7.5A2.5 2.5 0 0 0 5 21.5z"/><path d="M5 4.5v17M9.5 7h6M9.5 11h6"/><path d="M19 19v2.5H7.5" /></svg>`,
    medal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5l4 7 4-7"/><circle cx="12" cy="15" r="6"/><path d="M12 11.8l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="currentColor" stroke-width="1"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.2a7.7 7.7 0 0 0 0-2.4l2-1.5-2-3.5-2.4.9a7.6 7.6 0 0 0-2-1.2L14.6 3h-4l-.4 2.5a7.6 7.6 0 0 0-2 1.2l-2.4-.9-2 3.5 2 1.5a7.7 7.7 0 0 0 0 2.4l-2 1.5 2 3.5 2.4-.9a7.6 7.6 0 0 0 2 1.2l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 2-1.2l2.4.9 2-3.5z"/></svg>`,
  };

  /* ---------- Dibujos de los mundos (para los mosaicos del menú) ---------- */
  const W = (body) => `<svg viewBox="0 0 80 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  const S = `fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  GX.WORLD_ART = {
    1: W(`<path d="M10 54 L32 54 A22 22 0 0 0 24.8 37.7Z" fill="rgba(255,255,255,.34)"/><g ${S}><path d="M10 54 H72"/><path d="M10 54 L50 10"/><path d="M32 54 A22 22 0 0 0 24.8 37.7" stroke-width="3.2"/></g><circle cx="10" cy="54" r="4.5" fill="#fff"/>`),
    2: W(`<path d="M8 56 L72 56 L40 8Z" fill="rgba(255,255,255,.26)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M19.8 29.2 L28.2 34.8"/><path d="M60.2 29.2 L51.8 34.8"/></g><circle cx="40" cy="8" r="3.6" fill="#fff"/>`),
    3: W(`<path d="M67 34 L53.5 57.4 L26.5 57.4 L13 34 L26.5 10.6 L53.5 10.6Z" fill="rgba(255,255,255,.26)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><g stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"><path d="M13 34 L53.5 10.6"/><path d="M13 34 L53.5 57.4"/><path d="M13 34 L67 34"/></g>`),
    4: W(`<rect x="10" y="12" width="60" height="42" rx="3" fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="4"/><g stroke="#fff" stroke-width="2.2" opacity=".75"><path d="M25 12 V54 M40 12 V54 M55 12 V54 M10 26 H70 M10 40 H70"/></g>`),
    5: W(`<path d="M30 27 L50 42 L65 22 L45 7Z" fill="rgba(255,255,255,.38)" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 42 L50 42 L50 62 L30 62Z" fill="rgba(255,255,255,.24)" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 27 L30 42 L15 42 L15 27Z" fill="rgba(255,255,255,.24)" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 42 L50 42 L30 27Z" fill="rgba(255,255,255,.7)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`),
    6: W(`<circle cx="40" cy="34" r="26" fill="rgba(255,255,255,.24)" stroke="#fff" stroke-width="4"/><g ${S}><path d="M40 34 L59.9 17.3"/></g><circle cx="40" cy="34" r="4.2" fill="#fff"/><circle cx="59.9" cy="17.3" r="3.4" fill="#fff"/>`),
  };

  /* ---------- Capas: hoja inferior, aviso, toasts ---------- */
  const backdrop = $("#backdrop");
  const sheetEl = $("#sheet");
  let sheetOnClose = null;
  GX.sheet = {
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
  backdrop.addEventListener("click", () => { if (GX.sheet.dismissable) GX.sheet.close(); });

  const modalEl = $("#modal");
  let modalResolve = null;
  GX.modal = ({ emoji = "", title = "", text = "", buttons = [{ label: "OK", cls: "", value: true }] }) =>
    new Promise((resolve) => {
      modalResolve = resolve;
      modalEl.innerHTML = `<div class="modal">${emoji ? `<div class="m-emoji">${emoji}</div>` : ""}<h2>${esc(title)}</h2><p>${esc(text)}</p>
        <div class="m-actions">${buttons.map((b, i) => `<button class="btn ${b.cls || ""}" data-i="${i}">${esc(b.label)}</button>`).join("")}</div></div>`;
      modalEl.classList.add("open");
      $$("button[data-i]", modalEl).forEach((b) => b.addEventListener("click", () => {
        GX.sfx("tap");
        GX.closeModal(buttons[+b.dataset.i].value);
      }));
    });
  GX.modalOpen = () => modalEl.classList.contains("open");
  GX.closeModal = (value = null) => {
    modalEl.classList.remove("open");
    const r = modalResolve;
    modalResolve = null;
    if (r) r(value);
  };

  const toastsEl = $("#toasts");
  let toastQueue = Promise.resolve();
  GX.toast = ({ icon = "🏅", title = "", sub = "", ms = 2600 }) => {
    toastQueue = toastQueue.then(() => new Promise((done) => {
      const t = h(`<div class="toast"><div class="t-ico">${icon}</div><div>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>`);
      toastsEl.appendChild(t);
      setTimeout(() => { t.classList.add("out"); setTimeout(() => { t.remove(); done(); }, 350); }, ms);
    }));
  };
  GX.floatText = (text, x, y) => {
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
  GX.confetti = ({ x = window.innerWidth / 2, y = window.innerHeight / 2, count = 36, power = 1, spread = 1 } = {}) => {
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
  GX.celebrate = () => {
    GX.confetti({ x: 0, y: window.innerHeight * 0.7, count: 60, power: 1.6, spread: 1.4 });
    GX.confetti({ x: window.innerWidth, y: window.innerHeight * 0.7, count: 60, power: 1.6, spread: 1.4 });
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

  /* ---------- Navegación ---------- */
  const SCREENS = ["onboarding", "home", "notebook", "medals", "settings", "game", "results"];
  const NO_TABS = ["onboarding", "game", "results"];
  GX.current = null;
  GX.pushNav = () => { try { history.pushState({ gx: Date.now() }, ""); } catch (e) { /* sin historial */ } };
  GX.show = (name, { push = true } = {}) => {
    if (GX.current === name) return;
    GX.current = name;
    SCREENS.forEach((s) => $("#screen-" + s).classList.toggle("active", s === name));
    $("#tabbar").classList.toggle("hidden", NO_TABS.includes(name));
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    $("#screen-" + name).scrollTop = 0;
    if (name === "home") GX.renderHome();
    if (name === "notebook") GX.renderNotebook();
    if (name === "medals") GX.renderMedals();
    if (name === "settings") GX.renderSettings();
    if (push && !["home", "onboarding"].includes(name)) GX.pushNav();
  };

  GX.applySettings = () => {
    const root = document.documentElement;
    root.classList.toggle("big", !!GX.state.settings.big);
    GX.textScale = GX.state.settings.big ? 1.18 : 1; // textos de las figuras
    root.classList.remove("lvl-1", "lvl-2", "lvl-3");
    if (GX.state.level) root.classList.add("lvl-" + GX.state.level);
  };

  /* ---------- Selector de nivel ---------- */
  GX.levelCards = (current) => GX.LEVEL_ORDER.map((k) => {
    const L = GX.LEVELS[k];
    return `<button class="lvl-card ${+current === k ? "on" : ""}" data-level="${k}">
      <span class="le" style="background:${L.bg}">${L.emoji}</span>
      <span><span class="ln">${L.name}</span><br><span class="la">${esc(L.sub)}</span></span>
      <span class="lage" style="background:${L.color}">${L.age}</span>
    </button>`;
  }).join("");
  GX.setLevel = (k) => {
    GX.state.level = +k;
    GX.save();
    GX.applySettings();
  };
  GX.openLevelPicker = () => {
    const el = GX.sheet.open(`<div class="sheet-title">¿Quién juega?</div><div class="levels" style="margin:0 auto 6px">${GX.levelCards(GX.state.level)}</div>`);
    $$("[data-level]", el).forEach((b) => b.addEventListener("click", () => {
      GX.sfx("pop");
      GX.setLevel(b.dataset.level);
      GX.sheet.close();
      GX.renderHome();
      if (GX.current === "settings") GX.renderSettings();
      const L = GX.LEVELS[b.dataset.level];
      GX.toast({ icon: L.emoji, title: `Nivel ${L.name}`, sub: L.sub, ms: 1800 });
    }));
  };

  /* ---------- Bienvenida ---------- */
  GX.renderOnboarding = () => {
    const el = $("#screen-onboarding");
    el.innerHTML = `<div class="wrap onb">
      <div class="onb-mascot">${GX.mascot("wave")}</div>
      <div class="onb-title">¡Hola! Soy Trazo</div>
      <div class="onb-sub">¿Quién va a jugar?</div>
      <div class="levels">${GX.levelCards(null)}</div>
    </div>`;
    $$("[data-level]", el).forEach((b) => b.addEventListener("click", () => {
      GX.unlockAudio();
      GX.sfx("win");
      GX.setLevel(b.dataset.level);
      GX.show("home", { push: false });
      setTimeout(() => GX.confetti({ y: window.innerHeight * 0.35, count: 70, power: 1.2, spread: 1.6 }), 250);
    }));
  };

  /* ---------- Inicio ---------- */
  const starRow = (n) => [0, 1, 2].map((i) => `<span class="s ${i < n ? "on" : ""}">★</span>`).join("");
  const BUBBLES = ["¡Vamos a trazar!", "¡Elige un mundo!", "¿Listo para medir?", "¡Hoy se aprende jugando!"];

  GX.renderHome = () => {
    const st = GX.state;
    const lv = st.level || 1;
    const L = GX.LEVELS[lv];
    $("#brand-mascot").innerHTML = GX.mascot("happy");
    $("#level-pill").innerHTML = `<span class="lp-emoji">${L.emoji}</span><span>${L.age}</span><span class="lp-caret">▼</span>`;

    const today = GX.today();
    const done = st.daily.done[today];
    const streak = st.daily.last === today || st.daily.last === GX.dayOffset(today, -1) ? st.daily.streak : 0;
    $("#hero-mascot").innerHTML = GX.mascot(done ? "star" : "wave");
    const bubble = done ? "¡Desafío listo!" : st.stats.rounds === 0 ? BUBBLES[1] : BUBBLES[(new Date().getDate() + st.stats.rounds) % BUBBLES.length];
    $("#hero-bubble").textContent = bubble;
    $("#chip-stars").innerHTML = `⭐ ${GX.totalStars()}`;
    $("#chip-book").innerHTML = `${GX.ICONS.book} ${GX.stampCount()}/${Object.keys(GX.THEOREMS).length}`;
    $("#chip-streak").hidden = !streak;
    $("#chip-streak").innerHTML = `🔥 ${streak}`;
    $("#chip-unlock").hidden = GX.isPremium();

    const dc = $("#daily-card");
    dc.classList.toggle("done", !!done);
    dc.innerHTML = `<span class="daily-ico">${done ? "🏅" : "🎯"}</span>
      <span class="daily-body"><span class="daily-title">Desafío del día</span>
      <span class="daily-sub">${done ? `${"⭐".repeat(done.stars) || "✓"} · ${done.score} pts` : "10 problemas"}</span></span>
      <span class="daily-go">${done ? "✓ Listo" : "¡Jugar!"}</span>`;

    $("#tiles").innerHTML = GX.WORLDS.map((w) => {
      const locked = !GX.worldOpen(w.id);
      return `<button class="tile ${locked ? "locked" : ""}" data-world="${w.id}" style="--c1:${w.c1};--c2:${w.c2};--cd:${w.cd}" aria-label="${esc(w.name)}">
        <div class="tile-art">${GX.WORLD_ART[w.id]}</div>
        <div class="tile-title">${esc(w.name)}</div>
        <div class="tile-stars">${starRow(GX.starsFor(w.id, lv))}</div>
        ${locked ? `<b class="tile-lock">🔒</b>` : ""}
      </button>`;
    }).join("");
    $$("#tiles .tile").forEach((b) => b.addEventListener("click", () => {
      GX.unlockAudio();
      GX.sfx("tap");
      const w = +b.dataset.world;
      if (GX.worldOpen(w)) GX.startWorld(w); else GX.openWorldLock(w);
    }));
  };

  /* ---------- Cuaderno de teoremas ---------- */
  let nbFilter = 0; // 0 = todos
  GX.renderNotebook = () => {
    const all = Object.values(GX.THEOREMS);
    const open = all.filter((t) => GX.worldOpen(t.world));
    const got = all.filter((t) => GX.stamped(t.key)).length;
    const total = open.length;
    const gotOpen = open.filter((t) => GX.stamped(t.key)).length;
    $("#nb-progress").innerHTML = `<div class="row"><span><span class="big">${gotOpen}</span> / ${total} fichas</span><span>${total ? Math.round((gotOpen / total) * 100) : 0}%</span></div>
      <div class="bar"><i style="width:${total ? (gotOpen / total) * 100 : 0}%"></i></div>
      <div class="nb-legend">Cada ficha se sella al acertar un problema de ese tema.</div>`;
    const filters = [[0, "📒 Todas"], ...GX.WORLDS.map((w) => [w.id, `${w.emoji} ${w.name}${!GX.worldOpen(w.id) ? " 🔒" : ""}`])];
    $("#nb-filters").innerHTML = filters.map(([k, l]) => `<button class="filter ${nbFilter === k ? "on" : ""}" data-f="${k}">${l}</button>`).join("");
    $$("#nb-filters .filter").forEach((b) => b.addEventListener("click", () => { GX.sfx("tap"); nbFilter = +b.dataset.f; GX.renderNotebook(); }));
    const list = all.filter((t) => !nbFilter || t.world === nbFilter);
    $("#nb-grid").innerHTML = list.map((t) => {
      const w = GX.worldById[t.world], got1 = GX.stamped(t.key), lock = !GX.worldOpen(t.world);
      return `<button class="nb-card ${got1 ? "got" : lock ? "lock" : "empty"}" data-k="${t.key}" style="--c1:${w.c1};--c2:${w.c2}">
        <span class="nb-ico">${got1 ? t.emoji : "❔"}</span>
        <span class="nb-name">${esc(t.name)}</span>
        ${got1 ? `<span class="nb-seal">✓</span>` : lock ? `<span class="nb-seal lk">🔒</span>` : ""}
      </button>`;
    }).join("");
    $$("#nb-grid .nb-card").forEach((b) => b.addEventListener("click", () => { GX.sfx("tap"); GX.openTheorem(b.dataset.k); }));
    $("#nb-count").textContent = got ? `${got} ${got === 1 ? "ficha sellada" : "fichas selladas"}` : "";
  };

  GX.dateEs = (iso) => {
    try {
      const [y, m, d] = String(iso).split("-").map(Number);
      return new Date(y, m - 1, d).toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) { return String(iso); }
  };
  GX.openTheorem = (key) => {
    const t = GX.THEOREMS[key];
    if (!t) return;
    const w = GX.worldById[t.world];
    const got = GX.state.theorems[key];
    const open = GX.worldOpen(t.world);
    const el = GX.sheet.open(`
      <div class="th-head" style="--c1:${w.c1};--c2:${w.c2}"><div class="th-ico">${got ? t.emoji : "❔"}</div>
        <div><div class="th-world">${w.emoji} ${esc(w.name)}</div><div class="th-name">${esc(t.name)}</div></div></div>
      ${got ? `<div class="th-rule">${esc(t.rule)}</div>${t.formula ? `<div class="th-formula">${esc(t.formula)}</div>` : ""}
        <div class="th-meta">✅ Sellada el ${esc(GX.dateEs(got.first))} · ${got.n} ${got.n === 1 ? "acierto" : "aciertos"}</div>`
      : open ? `<div class="th-rule dim">Acierta un problema de «${esc(w.name)}» para sellar esta ficha y ver la regla.</div>`
      : `<div class="th-rule dim">Esta ficha es parte de <b>GeoMétrica Completo</b>.</div>`}
      <div class="sheet-actions" style="flex-direction:column">
        ${open ? `<button class="btn green block" data-play>${got ? "Practicar este mundo" : "Ir a jugar"}</button>` : `<button class="btn gold block" data-unlock>🔓 Ver el mundo completo</button>`}
        <button class="btn ghost block" data-close>Cerrar</button>
      </div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
    const pl = $("[data-play]", el);
    if (pl) pl.onclick = () => { GX.sfx("tap"); GX.sheet.close(); GX.startWorld(t.world); };
    const un = $("[data-unlock]", el);
    if (un) un.onclick = () => { GX.sfx("tap"); GX.openPaywall({ from: "notebook" }); };
  };

  /* ---------- Medallas ---------- */
  GX.renderMedals = () => {
    const got = GX.MEDALS.filter((m) => GX.state.medals[m.id]).length;
    $("#medal-count").textContent = `${got} de ${GX.MEDALS.length} conseguidas`;
    $("#medal-grid").innerHTML = GX.MEDALS.map((m) => {
      const [v, goal] = m.prog(GX.state);
      const on = !!GX.state.medals[m.id];
      const needs = m.prem && !on && !GX.isPremium();
      return `<div class="medal ${on ? "" : "locked"}">${needs ? `<em class="mlock" aria-hidden="true">🔒</em>` : ""}<div class="mico">${m.emoji}</div><div class="mname">${esc(m.name)}</div><div class="mdesc">${esc(m.desc)}${needs ? `<small class="mneed">Con GeoMétrica Completo</small>` : ""}</div>
        ${on ? "" : `<div class="mprog"><i style="width:${Math.min(100, (v / goal) * 100)}%"></i></div>`}</div>`;
    }).join("");
  };

  /* ---------- Ajustes ---------- */
  GX.renderSettings = () => {
    const s = GX.state.settings;
    const L = GX.LEVELS[GX.state.level || 1];
    const row = (key, ico, txt, small) => `<button class="set-row" data-set="${key}"><span class="sico">${ico}</span><span class="stxt">${txt}${small ? `<small>${small}</small>` : ""}</span><span class="switch ${s[key] ? "on" : ""}"></span></button>`;
    const prem = GX.isPremium();
    $("#settings-wrap").innerHTML = `<h1 class="screen-title">⚙️ Ajustes</h1>
      <div class="set-group">
        <button class="set-row ${prem ? "" : "set-prem"}" data-act="premium"><span class="sico">🌟</span><span class="stxt">GeoMétrica Completo<small>${prem ? "✅ Activo · ¡gracias por apoyar el juego!" : "Los 6 mundos · pago único · sin anuncios"}</small></span>${prem ? "" : `<span class="set-go">Ver ›</span>`}</button>
        ${prem && GX.billing.isPreview() ? `<button class="set-row" data-act="unprem"><span class="sico">🧪</span><span class="stxt">Solo vista previa<small>Volver a la versión gratis para probarla</small></span></button>` : ""}
        ${prem ? "" : `<button class="set-row" data-act="restore"><span class="sico">🔄</span><span class="stxt">Restaurar compra<small>Si ya lo compraste, recupéralo aquí</small></span></button>`}
      </div>
      <div class="set-group"><button class="set-row" data-act="level"><span class="sico">${L.emoji}</span><span class="stxt">Nivel: ${L.name}<small>${esc(L.sub)}</small></span><span style="font-weight:900">${L.age} ›</span></button></div>
      <div class="set-group">
        ${row("sound", "🔊", "Sonidos")}
        ${row("haptics", "📳", "Vibración")}
        ${row("big", "🔠", "Letra grande", "Textos y números más grandes, también en las figuras")}
      </div>
      <div class="set-group">
        <button class="set-row" data-act="privacy"><span class="sico">🔒</span><span class="stxt">Privacidad<small>Sin anuncios, sin cuentas y sin rastreo</small></span><span style="font-weight:900">›</span></button>
        <button class="set-row" data-act="reset"><span class="sico">🗑️</span><span class="stxt">Borrar progreso<small>Estrellas, cuaderno y medallas</small></span></button>
      </div>
      <div class="credits"><img class="gl-logo" src="img/ginger-lab.png" alt="Ginger Lab" width="788" height="612" /><span class="gl-by">Un juego de Ginger Lab</span>GeoMétrica · versión 2.0<br>Tipografías: Fredoka y Nunito (SIL OFL). Todas las figuras se dibujan dentro de la app, sin internet.</div>`;
    $$("[data-set]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.set;
      GX.state.settings[k] = !GX.state.settings[k];
      GX.save();
      GX.applySettings();
      GX.sfx("tap");
      GX.renderSettings();
    }));
    $("[data-act=level]").onclick = () => { GX.sfx("tap"); GX.openLevelPicker(); };
    $("[data-act=premium]").onclick = () => { GX.sfx("tap"); if (!GX.isPremium()) GX.openPaywall({ from: "settings" }); };
    const up = $("[data-act=unprem]");
    if (up) up.onclick = () => { GX.sfx("tap"); GX.setPremium(false); GX.renderSettings(); GX.toast({ icon: "🧪", title: "Versión gratis", sub: "Solo en la vista previa", ms: 1800 }); };
    const rs = $("[data-act=restore]");
    if (rs) rs.onclick = () => { GX.sfx("tap"); GX.restorePurchase(); };
    $("[data-act=privacy]").onclick = () => { GX.sfx("tap"); GX.openPrivacy(); };
    $("[data-act=reset]").onclick = async () => {
      GX.sfx("tap");
      const ok = await GX.modal({ emoji: "🗑️", title: "¿Borrar todo el progreso?", text: `Se perderán tus estrellas, fichas y medallas. No se puede deshacer.${GX.isPremium() ? " Tu compra se conserva." : ""}`, buttons: [{ label: "Cancelar", cls: "ghost", value: false }, { label: "Borrar", cls: "red", value: true }] });
      if (ok) { GX.resetProgress(); GX.toast({ icon: "🧹", title: "Progreso borrado", ms: 1600 }); GX.renderSettings(); }
    };
  };
})();
