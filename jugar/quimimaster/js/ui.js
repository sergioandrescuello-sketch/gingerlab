/* =========================================================
   QuimiMaster · interfaz común: íconos, capas (hoja, aviso, confeti), navegación,
   casillas de elementos, tabla periódica, minitabla y ficha de cada elemento
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, h, esc } = GX;

  /* ---------- Íconos de la barra inferior ---------- */
  GX.ICONS = {
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M10 8.3v7.4l6-3.7z" fill="currentColor"/></svg>`,
    table: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="4" width="4" height="4" rx="1"/><rect x="18" y="4" width="4" height="4" rx="1"/><rect x="2" y="10" width="4" height="4" rx="1"/><rect x="7" y="10" width="4" height="4" rx="1"/><rect x="13" y="10" width="4" height="4" rx="1"/><rect x="18" y="10" width="4" height="4" rx="1"/><rect x="2" y="16" width="4" height="4" rx="1"/><rect x="7" y="16" width="4" height="4" rx="1" fill="currentColor"/><rect x="13" y="16" width="4" height="4" rx="1"/><rect x="18" y="16" width="4" height="4" rx="1"/></svg>`,
    cards: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="11" height="15" rx="2" transform="rotate(-8 8.5 12.5)"/><rect x="10" y="4" width="11" height="15" rx="2" transform="rotate(8 15.5 11.5)"/><path d="M15.4 9.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor" stroke-width="1"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.2a7.7 7.7 0 0 0 0-2.4l2-1.5-2-3.5-2.4.9a7.6 7.6 0 0 0-2-1.2L14.6 3h-4l-.4 2.5a7.6 7.6 0 0 0-2 1.2l-2.4-.9-2 3.5 2 1.5a7.7 7.7 0 0 0 0 2.4l-2 1.5 2 3.5 2.4-.9a7.6 7.6 0 0 0 2 1.2l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 2-1.2l2.4.9 2-3.5z"/></svg>`,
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
  GX.modal = ({ emoji = "", title = "", text = "", html = "", buttons = [{ label: "OK", cls: "", value: true }] }) =>
    new Promise((resolve) => {
      modalResolve = resolve;
      modalEl.innerHTML = `<div class="modal">${emoji ? `<div class="m-emoji">${emoji}</div>` : ""}<h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}${html}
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
  GX.floatText = (text, x, y, cls = "") => {
    const el = h(`<div class="float-pts ${cls}" style="left:${x}px;top:${y}px">${esc(text)}</div>`);
    $("#app").appendChild(el);
    setTimeout(() => el.remove(), 1100);
  };
  GX.floatAt = (text, el, cls = "") => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    GX.floatText(text, r.left + r.width / 2, r.top, cls);
  };

  /* ---------- Confeti ---------- */
  const cf = { cv: $("#confetti"), parts: [], running: false };
  cf.ctx = cf.cv.getContext("2d");
  const CF_COLORS = ["#ffd43b", "#ff6b6b", "#4dabf7", "#38d9a9", "#b197fc", "#66d9e8", "#ffa94d"];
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
  const SCREENS = ["onboarding", "home", "table", "cards", "settings", "game", "results"];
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
    if (name === "table") GX.renderTable();
    if (name === "cards") GX.renderCards();
    if (name === "settings") GX.renderSettings();
    if (push && !["home", "onboarding"].includes(name)) GX.pushNav();
  };

  GX.applySettings = () => {
    const root = document.documentElement;
    root.classList.toggle("big", !!GX.state.settings.big);
    root.classList.remove("lvl-1", "lvl-2", "lvl-3");
    root.classList.add("lvl-" + GX.level());
  };

  /* ---------- Casillas de elementos ---------- */
  const famStyle = (e) => { const F = GX.FAMILIES[e.fam]; return `--fc:${F.c};--fd:${F.d};--fi:${F.ink}`; };
  GX.famStyle = famStyle;

  // tabla grande para estudiar (Tabla): fila 1 = números de grupo, columna 1 = periodos
  GX.ptableHTML = ({ dimFam = null } = {}) => {
    const cells = GX.ELEMENTS.map((e) => {
      const { r, c } = GX.gridPos(e);
      const dim = dimFam && e.fam !== dimFam ? " dim" : "";
      const tier = GX.cardTier(e.z);
      return `<button class="pcell${dim}" data-z="${e.z}" style="grid-row:${r + 1};grid-column:${c + 1};${famStyle(e)}" aria-label="${esc(e.name)}, número ${e.z}">
        <span class="pz">${e.z}</span>${tier >= 0 ? `<span class="pstar t${tier}"></span>` : ""}<b class="ps">${esc(e.sym)}</b><span class="pn">${esc(e.name)}</span></button>`;
    }).join("");
    const groups = Array.from({ length: 18 }, (_, i) => `<span class="pgh" style="grid-row:1;grid-column:${i + 2}">${i + 1}</span>`).join("");
    const periods = [1, 2, 3, 4, 5, 6, 7].map((p) => `<span class="pph" style="grid-row:${p + 1};grid-column:1">${p}</span>`).join("");
    const ph = `<span class="pph-f" style="grid-row:7;grid-column:4">57–71</span><span class="pph-f" style="grid-row:8;grid-column:4">89–103</span>`;
    const fl = `<span class="pfl" style="grid-row:10;grid-column:1 / span 3">Lantánidos</span><span class="pfl" style="grid-row:11;grid-column:1 / span 3">Actínidos</span>`;
    return `<div class="pgrid">${groups}${periods}${ph}${fl}${cells}</div>`;
  };

  // minitabla: estado de cada casilla (para la Gran Cadena y el Detective)
  // states: { z: "ok" | "bad" | "now" | "hint" | "dim" }
  GX.miniTable = (states = {}, { showSym = false } = {}) => {
    const cells = GX.ELEMENTS.map((e) => {
      const { r, c } = GX.gridPos(e);
      const st = states[e.z] || "";
      return `<i class="mcell ${st}" data-z="${e.z}" style="grid-row:${r};grid-column:${c};${famStyle(e)}">${showSym && st === "ok" ? esc(e.sym) : ""}</i>`;
    }).join("");
    return `<div class="mgrid">${cells}</div>`;
  };
  GX.miniSet = (root, z, st) => {
    const c = root && root.querySelector(`.mcell[data-z="${z}"]`);
    if (c) c.className = `mcell ${st}`;
  };

  // una «tarjeta» de elemento (cartas, ayudas y respuestas)
  GX.elCard = (e, { size = "", locked = false, tier = -1 } = {}) => {
    if (locked) return `<div class="ecard locked ${size}"><span class="ez">${e.z}</span><b class="es">?</b><span class="en">???</span></div>`;
    return `<div class="ecard ${size}" style="${famStyle(e)}">${tier >= 0 ? `<span class="etier t${tier}"></span>` : ""}<span class="ez">${e.z}</span><b class="es">${esc(e.sym)}</b><span class="en">${esc(e.name)}</span></div>`;
  };

  /* ---------- Ficha de un elemento ---------- */
  GX.openElement = (z) => {
    const e = GX.EL[z];
    if (!e) return;
    const F = GX.FAMILIES[e.fam];
    const tier = GX.cardTier(z);
    const card = GX.state.cards[z];
    const pos = e.g !== null ? `Periodo ${e.p} · Grupo ${e.g}` : `Periodo ${e.p} · Serie de los ${e.fam === "lan" ? "lantánidos" : "actínidos"}`;
    const rows = [
      ["🏷️", "Familia", F.label],
      ["📍", "Ubicación", pos],
      ["⚖️", "Masa atómica", GX.massText(e)],
      [GX.STATE_EMOJI[e.state], "Estado a 25 °C", GX.STATES[e.state] + (e.state === "d" ? " (se han creado muy pocos átomos)" : "")],
      ["🔩", "Tipo", e.metal === "metal" ? "Metal" : e.metal === "metaloide" ? "Metaloide" : "No metal"],
    ];
    if (e.valence) rows.push(["✳️", "Electrones de valencia", String(e.valence)]);
    if (e.z <= 20) rows.push(["⚛️", "Electrones por capa", GX.shells(e.z).join(" · ")]);
    if (e.alt) rows.push(["🔤", "También se llama", e.alt]);
    const el = GX.sheet.open(`
      <div class="fhead" style="${famStyle(e)}">
        <div class="fbig"><span class="fz">${e.z}</span><b>${esc(e.sym)}</b></div>
        <div class="ftxt"><div class="fname">${esc(e.name)}</div><div class="ffam">${esc(F.one)}</div>${tier >= 0 ? `<div class="ftier t${tier}">Carta de ${GX.CARD_TIERS[tier].name.toLowerCase()} · ${card.n} ${card.n === 1 ? "acierto" : "aciertos"}</div>` : `<div class="ftier none">Aún no tienes su carta</div>`}</div>
      </div>
      <div class="frows">${rows.map(([i, k, v]) => `<div class="frow"><span class="fi">${i}</span><span class="fk">${esc(k)}</span><b class="fv">${esc(v)}</b></div>`).join("")}</div>
      <div class="ffact">💡 ${esc(e.fact)}</div>
      <div class="sheet-actions">
        ${z > 1 ? `<button class="btn ghost" data-nav="${z - 1}" aria-label="Anterior">‹ ${esc(GX.EL[z - 1].sym)}</button>` : ""}
        <button class="btn" data-close>Cerrar</button>
        ${z < 118 ? `<button class="btn ghost" data-nav="${z + 1}" aria-label="Siguiente">${esc(GX.EL[z + 1].sym)} ›</button>` : ""}
      </div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
    $$("[data-nav]", el).forEach((b) => (b.onclick = () => { GX.sfx("tap"); GX.openElement(+b.dataset.nav); }));
  };

  /* ---------- Elegir nivel ---------- */
  GX.levelCards = (current) => [1, 2, 3].map((lv) => {
    const L = GX.LEVELS[lv];
    const lock = !GX.levelOpen(lv);
    return `<button class="lvl-card ${current === lv ? "on" : ""}" data-lv="${lv}" style="--lc:${L.c};--ld:${L.d}">
      <span class="lc-e">${L.emoji}</span><span class="lc-n">${esc(L.name)}</span><span class="lc-t">${esc(L.sub)}</span>${lock ? `<i class="lc-lock">🔒</i>` : ""}</button>`;
  }).join("");
  GX.setLevel = (lv) => {
    GX.state.level = lv;
    GX.save();
    GX.applySettings();
  };
  GX.openLevelPicker = () => {
    const el = GX.sheet.open(`<div class="sheet-title">Elige tu nivel</div>
      <div class="lvls">${GX.levelCards(GX.level())}</div>
      <p class="sheet-note">El nivel cambia la cantidad de elementos y la ayuda en los 6 juegos.</p>`);
    $$("[data-lv]", el).forEach((b) => b.addEventListener("click", () => {
      const lv = +b.dataset.lv;
      GX.sfx("tap");
      if (!GX.levelOpen(lv)) { GX.openPaywall({ from: "level" }); return; }
      GX.setLevel(lv);
      GX.sheet.close();
      if (GX.current === "home") GX.renderHome();
      if (GX.current === "settings") GX.renderSettings();
      GX.toast({ icon: GX.LEVELS[lv].emoji, title: `Nivel ${GX.LEVELS[lv].name}`, sub: GX.LEVELS[lv].sub, ms: 1800 });
    }));
  };
})();
