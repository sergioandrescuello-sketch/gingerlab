/* =========================================================
   CalcuMaster · interfaz común: íconos, hoja inferior, aviso, toasts, confeti y navegación
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, h, esc } = GX;

  GX.ICONS = {
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="3"/><rect x="7.5" y="5" width="9" height="4.5" rx="1"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" stroke-width="2.6"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 18h6"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.2a7.7 7.7 0 0 0 0-2.4l2-1.5-2-3.5-2.4.9a7.6 7.6 0 0 0-2-1.2L14.6 3h-4l-.4 2.5a7.6 7.6 0 0 0-2 1.2l-2.4-.9-2 3.5 2 1.5a7.7 7.7 0 0 0 0 2.4l-2 1.5 2 3.5 2.4-.9a7.6 7.6 0 0 0 2 1.2l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 2-1.2l2.4.9 2-3.5z"/></svg>`,
  };

  /* ---------- Hoja inferior ---------- */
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

  /* ---------- Aviso ---------- */
  const modalEl = $("#modal");
  let modalResolve = null;
  GX.modal = ({ emoji = "", title = "", text = "", html = "", buttons = [{ label: "OK", cls: "", value: true }] }) =>
    new Promise((resolve) => {
      modalResolve = resolve;
      modalEl.innerHTML = `<div class="modal">${emoji ? `<div class="m-emoji">${emoji}</div>` : ""}<h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}${html}
        <div class="m-actions">${buttons.map((b, i) => `<button class="btn ${b.cls || ""}" data-i="${i}">${esc(b.label)}</button>`).join("")}</div></div>`;
      modalEl.classList.add("open");
      $$("button[data-i]", modalEl).forEach((b) => b.addEventListener("click", () => { GX.sfx("tap"); GX.closeModal(buttons[+b.dataset.i].value); }));
    });
  GX.modalOpen = () => modalEl.classList.contains("open");
  GX.closeModal = (value = null) => {
    modalEl.classList.remove("open");
    const r = modalResolve;
    modalResolve = null;
    if (r) r(value);
  };
  GX.explainOnce = (key, data) => {
    if (GX.state.tut[key]) return Promise.resolve();
    GX.state.tut[key] = true;
    GX.save();
    return GX.modal(Object.assign({ buttons: [{ label: "Empezar", cls: "cyan", value: true }] }, data));
  };

  /* ---------- Toasts y puntos flotantes ---------- */
  const toastsEl = $("#toasts");
  let toastQueue = Promise.resolve();
  GX.toast = ({ icon = "🏅", title = "", sub = "", ms = 2600 }) => {
    toastQueue = toastQueue.then(() => new Promise((done) => {
      const t = h(`<div class="toast"><div class="t-ico">${icon}</div><div>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>`);
      toastsEl.appendChild(t);
      setTimeout(() => { t.classList.add("out"); setTimeout(() => { t.remove(); done(); }, 350); }, ms);
    }));
  };
  GX.floatAt = (text, el, cls = "") => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const f = h(`<div class="float-pts ${cls}" style="left:${r.left + r.width / 2}px;top:${r.top}px">${esc(text)}</div>`);
    $("#app").appendChild(f);
    setTimeout(() => f.remove(), 1100);
  };

  /* ---------- Confeti ---------- */
  const cf = { cv: $("#confetti"), parts: [], running: false };
  cf.ctx = cf.cv.getContext("2d");
  const CF = ["#2de2ff", "#2dff9a", "#ff3b8b", "#8a7dff", "#ffd84d"];
  function cfResize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cf.w = window.innerWidth; cf.h = window.innerHeight;
    cf.cv.width = cf.w * dpr; cf.cv.height = cf.h * dpr;
    cf.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  GX.confetti = ({ x = window.innerWidth / 2, y = window.innerHeight / 2, count = 36, power = 1, spread = 1 } = {}) => {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!cf.w || cf.w !== window.innerWidth) cfResize();
    for (let i = 0; i < count; i++) cf.parts.push({ x, y, vx: (Math.random() - 0.5) * 9 * spread, vy: -(3 + Math.random() * 8) * power, r: 2 + Math.random() * 3, c: CF[(Math.random() * CF.length) | 0], life: 0 });
    if (!cf.running) { cf.running = true; requestAnimationFrame(cfLoop); }
  };
  GX.celebrate = () => {
    GX.confetti({ x: 0, y: window.innerHeight * 0.7, count: 50, power: 1.6, spread: 1.4 });
    GX.confetti({ x: window.innerWidth, y: window.innerHeight * 0.7, count: 50, power: 1.6, spread: 1.4 });
  };
  function cfLoop() {
    const { ctx } = cf;
    ctx.clearRect(0, 0, cf.w, cf.h);
    cf.parts = cf.parts.filter((p) => p.y < cf.h + 30 && p.life < 200);
    ctx.globalCompositeOperation = "lighter";
    for (const p of cf.parts) {
      p.life++; p.vy += 0.2; p.vx *= 0.99; p.x += p.vx; p.y += p.vy;
      ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over"; ctx.shadowBlur = 0;
    if (cf.parts.length) requestAnimationFrame(cfLoop);
    else { cf.running = false; ctx.clearRect(0, 0, cf.w, cf.h); }
  }
  window.addEventListener("resize", () => { if (cf.w) cfResize(); });

  /* ---------- Navegación ---------- */
  const SCREENS = ["home", "records", "settings", "game", "results"];
  const NO_TABS = ["game", "results"];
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
    if (name === "records") GX.renderRecords();
    if (name === "settings") GX.renderSettings();
    if (push && name !== "home") GX.pushNav();
  };
  GX.applySettings = () => document.documentElement.classList.toggle("big", !!GX.state.settings.big);
})();
