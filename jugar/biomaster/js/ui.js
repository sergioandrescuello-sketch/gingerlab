/* =========================================================
   BioMaster · interfaz: íconos, capas (hoja, aviso, confeti), navegación y pantallas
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
  const F = `fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="3.6" stroke-linejoin="round"`;
  GX.WORLD_ART = {
    1: W(`<path d="M40 12 C28 8 17 16 19 27 C11 29 11 44 21 46 C23 54 35 57 40 51 C45 57 57 54 59 46 C69 44 69 29 61 27 C63 16 52 8 40 12Z" ${F}/><path d="M40 14 V50" ${S} stroke-width="2.6"/><path d="M26 28 Q31 24 35 30 M54 28 Q49 24 45 30 M27 41 Q32 37 36 43 M53 41 Q48 37 44 43" ${S} stroke-width="2.4" opacity=".8"/>`),
    2: W(`<path d="M17 49 L63 15" ${S} stroke-width="9"/><circle cx="13.5" cy="45" r="6" fill="#fff"/><circle cx="20" cy="54" r="6" fill="#fff"/><circle cx="60" cy="10" r="6" fill="#fff"/><circle cx="67" cy="19" r="6" fill="#fff"/><path d="M22 31 Q30 20 44 26" ${S} stroke-width="2.6" opacity=".7"/>`),
    3: W(`<path d="M40 22 C26 13 11 26 18 43 C22 55 32 59 40 54 C48 59 58 55 62 43 C69 26 54 13 40 22Z" ${F}/><path d="M40 22 C40 13 46 7 55 7 C55 16 49 22 40 22Z" fill="#fff"/><path d="M40 22 V30" ${S} stroke-width="3"/><path d="M28 34 Q30 42 36 46" ${S} stroke-width="2.6" opacity=".7"/>`),
    4: W(`<path d="M40 55 C17 41 11 26 21 18 C29 12 38 16 40 22 C42 16 51 12 59 18 C69 26 63 41 40 55Z" ${F}/><path d="M10 37 H27 L32 28 L40 46 L46 34 H70" ${S} stroke-width="3"/>`),
    5: W(`<circle cx="52" cy="13" r="6.5" fill="#fff"/><g ${S} stroke-width="4.6"><path d="M49 22 L41 39"/><path d="M47 27 L58 32"/><path d="M47 27 L35 24"/><path d="M41 39 L53 46 L51 59"/><path d="M41 39 L31 49 L22 47"/></g>`),
    6: W(`<path d="M40 6 L64 14 V33 C64 47 54 56 40 61 C26 56 16 47 16 33 V14Z" ${F}/><circle cx="40" cy="33" r="8" fill="#fff"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M40 20 V24"/><path d="M40 42 V46"/><path d="M27 33 H31"/><path d="M49 33 H53"/><path d="M31 24 L34 27"/><path d="M46 39 L49 42"/><path d="M49 24 L46 27"/><path d="M34 39 L31 42"/></g>`),
    7: W(`<path d="M40 58 V28" ${S} stroke-width="4.4"/><path d="M40 40 C27 40 20 32 20 22 C31 22 40 29 40 40Z" fill="#fff" opacity=".9"/><path d="M40 30 C51 30 60 23 60 12 C49 12 40 19 40 30Z" fill="#fff"/><path d="M22 58 H58" ${S} stroke-width="3.4"/>`),
    8: W(`<circle cx="40" cy="32" r="25" ${F}/><circle cx="35" cy="29" r="9" fill="rgba(255,255,255,.85)"/><circle cx="35" cy="29" r="3.4" fill="rgba(0,0,0,.18)"/><ellipse cx="55" cy="40" rx="6" ry="3.6" fill="#fff" opacity=".8" transform="rotate(-25 55 40)"/><circle cx="52" cy="22" r="2.6" fill="#fff"/><circle cx="29" cy="46" r="2.6" fill="#fff"/><circle cx="45" cy="47" r="2" fill="#fff"/>`),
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
    root.classList.remove("lvl-1", "lvl-2", "lvl-3", "lvl-4");
    if (GX.state.level) root.classList.add("lvl-" + GX.state.level);
  };

  /* ---------- Curso ---------- */
  GX.courseCards = (current) => [1, 2, 3, 4, 5, 6, 7, 8].map((c) => {
    const L = GX.LEVELS[GX.courseLevel(c)];
    return `<button class="course-card ${+current === c ? "on" : ""}" data-course="${c}" style="--cc:${L.color};--cb:${L.bg}"><span class="cc-e">${L.emoji}</span><span class="cc-n">${c}°</span><span class="cc-t">básico</span></button>`;
  }).join("");
  GX.setCourse = (c) => {
    GX.state.course = +c;
    GX.state.level = GX.courseLevel(+c);
    GX.save();
    GX.applySettings();
  };
  GX.courseLabel = () => (GX.state.course ? GX.courseName(GX.state.course) : GX.LEVELS[GX.state.level || 1].courses);
  GX.openCoursePicker = () => {
    const el = GX.sheet.open(`<div class="sheet-title">¿En qué curso estás?</div>
      <div class="courses" style="margin:0 auto 8px">${GX.courseCards(GX.state.course)}</div>
      <p class="shop-fine">Los retos se ajustan a tu curso. Puedes cambiarlo cuando quieras.</p>`);
    $$("[data-course]", el).forEach((b) => b.addEventListener("click", () => {
      GX.sfx("pop");
      GX.setCourse(b.dataset.course);
      GX.sheet.close();
      GX.renderHome();
      if (GX.current === "settings") GX.renderSettings();
      const L = GX.LEVELS[GX.state.level];
      GX.toast({ icon: L.emoji, title: `${b.dataset.course}° básico`, sub: `Nivel ${L.name}`, ms: 1800 });
    }));
  };

  /* ---------- Bienvenida ---------- */
  GX.renderOnboarding = () => {
    const el = $("#screen-onboarding");
    el.innerHTML = `<div class="wrap onb">
      <div class="onb-mascot">${GX.mascot("wave")}</div>
      <div class="onb-title">¡Hola! Soy Globi</div>
      <div class="onb-sub">Vamos a descubrir tu cuerpo.<br>¿En qué curso estás?</div>
      <div class="courses">${GX.courseCards(null)}</div>
      <div class="onb-fine">Retos originales basados en los Objetivos de Aprendizaje de Ciencias Naturales del Mineduc.<br>BioMaster no es una aplicación oficial del Ministerio de Educación.</div>
    </div>`;
    $$("[data-course]", el).forEach((b) => b.addEventListener("click", () => {
      GX.unlockAudio();
      GX.sfx("win");
      GX.setCourse(b.dataset.course);
      GX.show("home", { push: false });
      setTimeout(() => GX.confetti({ y: window.innerHeight * 0.35, count: 70, power: 1.2, spread: 1.6 }), 250);
    }));
  };

  /* ---------- Íconos de fichas ---------- */
  const iconCache = {};
  GX.fichaIcon = (f) => {
    if (!f) return "❔";
    if (iconCache[f.id]) return iconCache[f.id];
    return (iconCache[f.id] = f.sc ? GX.partIcon(f.sc[0], f.sc[1]) : `<span class="emo">${f.emoji || "📌"}</span>`);
  };

  /* ---------- Inicio ---------- */
  const starRow = (n) => [0, 1, 2].map((i) => `<span class="s ${i < n ? "on" : ""}">★</span>`).join("");
  const BUBBLES = ["¡Vamos a explorar tu cuerpo!", "¡Elige un mundo!", "¿Qué aprenderemos hoy?", "¡Hoy se aprende jugando!"];
  const rangeOf = (w) => {
    const lo = Math.min(...w.levels), hi = Math.max(...w.levels);
    return `${GX.LEVELS[lo].short.split("–")[0]}–${GX.LEVELS[hi].short.split("–")[1]}`;
  };

  // un mundo está listo cuando tiene retos en alguno de sus niveles
  GX.worldReady = (w) => GX.worldById[w].levels.some((lv) => GX.retoCount(w, lv) > 0);

  GX.renderHome = () => {
    const st = GX.state;
    const lv = st.level || 1;
    const L = GX.LEVELS[lv];
    $("#brand-mascot").innerHTML = GX.mascot("happy");
    $("#level-pill").innerHTML = `<span class="lp-emoji">${L.emoji}</span><span>${esc(st.course ? st.course + "° básico" : L.short)}</span><span class="lp-caret">▼</span>`;

    const today = GX.today();
    const done = st.daily.done[today];
    const streak = st.daily.last === today || st.daily.last === GX.dayOffset(today, -1) ? st.daily.streak : 0;
    $("#hero-mascot").innerHTML = GX.mascot(done ? "star" : "wave");
    const bubble = done ? "¡Desafío listo!" : st.stats.rounds === 0 ? BUBBLES[1] : BUBBLES[(new Date().getDate() + st.stats.rounds) % BUBBLES.length];
    $("#hero-bubble").textContent = bubble;
    $("#chip-stars").innerHTML = `⭐ ${GX.totalStars()}`;
    $("#chip-book").innerHTML = `${GX.ICONS.book} ${GX.fichaGot()}/${GX.fichaTotal()}`;
    $("#chip-streak").hidden = !streak;
    $("#chip-streak").innerHTML = `🔥 ${streak}`;
    $("#chip-unlock").hidden = GX.isPremium();

    const dc = $("#daily-card");
    dc.classList.toggle("done", !!done);
    dc.innerHTML = `<span class="daily-ico">${done ? "🏅" : "🎯"}</span>
      <span class="daily-body"><span class="daily-title">Desafío del día</span>
      <span class="daily-sub">${done ? `${"⭐".repeat(done.stars) || "✓"} · ${done.score} pts` : "10 retos variados"}</span></span>
      <span class="daily-go">${done ? "✓ Listo" : "¡Jugar!"}</span>`;

    $("#tiles").innerHTML = GX.WORLDS.map((w) => {
      const young = !!(w.adult && lv < 3);
      const soon = !GX.worldReady(w.id);
      const locked = !GX.worldOpen(w.id) || young || GX.worldGated(w.id);
      const wl = GX.nearLevel(w.id, lv);
      return `<button class="tile ${locked ? "locked" : ""} ${soon ? "soon" : ""} ${w.name.length >= 22 ? "long" : ""}" data-world="${w.id}" style="--c1:${w.c1};--c2:${w.c2};--cd:${w.cd}" aria-label="${esc(w.name)}">
        <div class="tile-art">${GX.WORLD_ART[w.id]}</div>
        <div class="tile-title">${esc(w.name)}</div>
        <div class="tile-stars">${locked ? `<b class="tile-lock">${young || GX.worldGated(w.id) ? "👪" : "🔒"}</b>` : starRow(GX.starsFor(w.id, wl))}<span class="tile-range">${soon ? "Pronto" : rangeOf(w)}</span></div>
      </button>`;
    }).join("");
    $$("#tiles .tile").forEach((b) => b.addEventListener("click", () => {
      GX.unlockAudio();
      GX.sfx("tap");
      GX.enterWorld(+b.dataset.world);
    }));
  };

  // Entrar a un mundo: revisa permiso adulto, compra y curso
  GX.enterWorld = (w) => {
    const W = GX.worldById[w];
    if (!GX.worldReady(w)) return GX.toast({ icon: "🚧", title: "Este mundo llega pronto", sub: W.name, ms: 2200 });
    if (W.adult && (GX.state.level || 1) < 3) return GX.openYoung(w);
    if (W.adult && !GX.state.adult7) return GX.openAdultWorld(w);
    if (!GX.worldOpen(w)) return GX.openWorldLock(w);
    GX.startWorld(w);
  };
  GX.openYoung = (w) => {
    const W = GX.worldById[w];
    const el = GX.sheet.open(`<div class="shop-head"><div class="shop-ico">${W.emoji}</div><div class="shop-title">${esc(W.name)}</div>
      <div class="shop-sub">Este mundo es para <b>5° básico en adelante</b> y lo activa una persona adulta.</div></div>
      <div class="sheet-actions"><button class="btn ghost block" data-close>Entendido</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
  };

  /* ---------- Cuaderno: fichas y avance por OA ---------- */
  let nbFilter = 0; // 0 = todos los mundos
  let nbTab = "fichas";
  GX.renderNotebook = () => {
    $$("#nb-seg button").forEach((b) => { b.classList.toggle("on", b.dataset.t === nbTab); b.onclick = () => { GX.sfx("tap"); nbTab = b.dataset.t; GX.renderNotebook(); }; });
    $("#nb-fichas").hidden = nbTab !== "fichas";
    $("#nb-oa").hidden = nbTab !== "oa";
    if (nbTab === "oa") return renderOA();
    const all = Object.values(GX.FICHAS);
    const open = all.filter((f) => GX.worldOpen(f.w) && !GX.worldGated(f.w));
    const got = all.filter((f) => GX.collected(f.id)).length;
    const total = open.length;
    const gotOpen = open.filter((f) => GX.collected(f.id)).length;
    $("#nb-progress").innerHTML = `<div class="row"><span><span class="big">${gotOpen}</span> / ${total} fichas</span><span>${total ? Math.round((gotOpen / total) * 100) : 0}%</span></div>
      <div class="bar"><i style="width:${total ? (gotOpen / total) * 100 : 0}%"></i></div>
      <div class="nb-legend">Cada ficha se guarda al acertar un reto de ese tema.</div>`;
    const filters = [[0, "📒 Todas"], ...GX.WORLDS.map((w) => [w.id, `${w.emoji} ${w.name}${!GX.worldOpen(w.id) ? " 🔒" : ""}`])];
    $("#nb-filters").innerHTML = filters.map(([k, l]) => `<button class="filter ${nbFilter === k ? "on" : ""}" data-f="${k}">${esc(l)}</button>`).join("");
    $$("#nb-filters .filter").forEach((b) => b.addEventListener("click", () => { GX.sfx("tap"); nbFilter = +b.dataset.f; GX.renderNotebook(); }));
    const list = all.filter((f) => !nbFilter || f.w === nbFilter);
    $("#nb-grid").innerHTML = list.map((f) => {
      const w = GX.worldById[f.w], got1 = GX.collected(f.id), lock = !GX.worldOpen(f.w);
      return `<button class="nb-card ${got1 ? "got" : lock ? "lock" : "empty"}" data-k="${f.id}" style="--c1:${w.c1};--c2:${w.c2}">
        <span class="nb-ico">${got1 ? GX.fichaIcon(f) : "❔"}</span>
        <span class="nb-name">${esc(f.name)}</span>
        ${got1 ? `<span class="nb-seal">✓</span>` : lock ? `<span class="nb-seal lk">🔒</span>` : ""}
      </button>`;
    }).join("");
    $$("#nb-grid .nb-card").forEach((b) => b.addEventListener("click", () => { GX.sfx("tap"); GX.openFicha(b.dataset.k); }));
    $("#nb-count").textContent = got ? `${got} ${got === 1 ? "ficha guardada" : "fichas guardadas"}` : "";
  };

  GX.dateEs = (iso) => {
    try {
      const [y, m, d] = String(iso).split("-").map(Number);
      return new Date(y, m - 1, d).toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) { return String(iso); }
  };
  GX.openFicha = (id) => {
    const f = GX.FICHAS[id];
    if (!f) return;
    const w = GX.worldById[f.w];
    const got = GX.state.fichas[id];
    const open = GX.worldOpen(f.w);
    const art = f.sc ? `<div class="scene-card sm">${GX.sceneSVG(f.sc[0], { mark: f.sc[1], labels: [f.sc[1]] })}</div>` : f.emoji ? `<div class="ficha-em">${f.emoji}</div>` : "";
    const el = GX.sheet.open(`
      <div class="th-head" style="--c1:${w.c1};--c2:${w.c2}"><div class="th-ico">${got ? GX.fichaIcon(f) : "❔"}</div>
        <div><div class="th-world">${w.emoji} ${esc(w.name)}</div><div class="th-name">${esc(f.name)}</div></div></div>
      ${got ? `${art}<div class="th-rule"><b>${esc(GX.fichaLine(f))}</b><br>${esc(f.more)}</div>
        ${f.tip ? `<div class="th-tip">💡 ${esc(f.tip)}</div>` : ""}
        <div class="th-meta">📘 ${esc(GX.oaName(f.oa))} · ${esc(GX.oaTitle(f.oa))}<br>✅ Guardada el ${esc(GX.dateEs(got.first))} · ${got.n} ${got.n === 1 ? "acierto" : "aciertos"}</div>`
      : open ? `<div class="th-rule dim">Acierta un reto de «${esc(w.name)}» sobre este tema para guardar la ficha.</div>`
      : `<div class="th-rule dim">Esta ficha es parte de <b>BioMaster Completo</b>.</div>`}
      <div class="sheet-actions" style="flex-direction:column">
        ${open ? `<button class="btn green block" data-play>${got ? "Practicar este mundo" : "Ir a jugar"}</button>` : `<button class="btn gold block" data-unlock>🔓 Ver el mundo completo</button>`}
        <button class="btn ghost block" data-close>Cerrar</button>
      </div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
    const pl = $("[data-play]", el);
    if (pl) pl.onclick = () => { GX.sfx("tap"); GX.sheet.close(); GX.enterWorld(f.w); };
    const un = $("[data-unlock]", el);
    if (un) un.onclick = () => { GX.sfx("tap"); GX.openPaywall({ from: "notebook" }); };
  };

  // qué mundos usan cada OA (para el avance)
  let oaUseCache = null;
  GX.oaUse = () => {
    if (oaUseCache) return oaUseCache;
    const use = {};
    const add = (c, w) => { if (!c) return; (use[c] = use[c] || new Set()).add(w); };
    GX.ITEMS.forEach((i) => add(i.oa, i.w));
    Object.values(GX.FICHAS).forEach((f) => add(f.oa, f.w));
    return (oaUseCache = use);
  };
  function renderOA() {
    const use = GX.oaUse();
    const codes = Object.keys(GX.OA).filter((c) => use[c]).sort((a, b) => GX.OA[a].g - GX.OA[b].g || GX.OA[a].n - GX.OA[b].n);
    const mastered = codes.filter((c) => { const o = GX.state.oa[c]; return o && o.t >= 5 && o.r / o.t >= 0.8; }).length;
    let last = 0, html = `<div class="nb-progress"><div class="row"><span><span class="big">${mastered}</span> / ${codes.length} OA dominados</span></div>
      <div class="nb-legend">Un objetivo de aprendizaje (OA) se domina con 5 o más intentos y 80 % de aciertos. Los OA son los del currículum de Ciencias Naturales del Mineduc.</div></div>`;
    for (const c of codes) {
      const o = GX.OA[c], s = GX.state.oa[c] || { r: 0, t: 0 };
      const pct = s.t ? Math.round((s.r / s.t) * 100) : 0;
      const st = !s.t ? "Sin jugar" : s.t >= 5 && s.r / s.t >= 0.8 ? "¡Dominado!" : "En camino";
      const locked = ![...use[c]].some((w) => GX.worldOpen(w));
      if (o.g !== last) { html += `<h3 class="oa-grade">${o.g}° básico</h3>`; last = o.g; }
      html += `<div class="oa-row ${st === "¡Dominado!" ? "ok" : ""}"><div class="oa-top"><b>OA ${o.n}</b><span class="oa-st">${locked ? "🔒 " : ""}${st}</span></div>
        <div class="oa-t">${esc(o.t)}</div><div class="bar"><i style="width:${pct}%"></i></div><small>${s.t ? `${s.r} de ${s.t} aciertos` : "Todavía no hay intentos"}</small></div>`;
    }
    $("#nb-oa").innerHTML = html;
  }

  /* ---------- Medallas ---------- */
  GX.renderMedals = () => {
    const got = GX.MEDALS.filter((m) => GX.state.medals[m.id]).length;
    $("#medal-count").textContent = `${got} de ${GX.MEDALS.length} conseguidas`;
    $("#medal-grid").innerHTML = GX.MEDALS.map((m) => {
      const [v, goal] = m.prog(GX.state);
      const on = !!GX.state.medals[m.id];
      const needs = m.prem && !on && !GX.isPremium();
      return `<div class="medal ${on ? "" : "locked"}">${needs ? `<em class="mlock" aria-hidden="true">🔒</em>` : ""}<div class="mico">${m.emoji}</div><div class="mname">${esc(m.name)}</div><div class="mdesc">${esc(m.desc)}${needs ? `<small class="mneed">Con BioMaster Completo</small>` : ""}</div>
        ${on ? "" : `<div class="mprog"><i style="width:${Math.min(100, (v / goal) * 100)}%"></i></div>`}</div>`;
    }).join("");
  };

  /* ---------- Acerca de ---------- */
  GX.openAbout = () => {
    const el = GX.sheet.open(`<div class="shop-head"><div class="shop-ico">🔬</div><div class="shop-title">Acerca de BioMaster</div></div>
      <div class="priv">
        <p><b>BioMaster no es una aplicación oficial del Ministerio de Educación de Chile.</b> Es un juego educativo independiente.</p>
        <p>Todos los retos, textos e ilustraciones son originales. Se basan en los Objetivos de Aprendizaje (OA) de las Bases Curriculares de Ciencias Naturales de 1° a 8° básico (Decretos 439/2012, 614/2013 y 369/2015). Cada reto indica el OA en que se apoya.</p>
        <p class="priv-fine">Fuente de los OA: Programas de Estudio de Ciencias Naturales, Mineduc, en curriculumnacional.cl. Este juego sirve para repasar y no reemplaza a tu profesora o profesor.</p>
      </div><div class="sheet-actions"><button class="btn ghost block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
  };

  /* ---------- Ajustes ---------- */
  GX.renderSettings = () => {
    const s = GX.state.settings;
    const lv = GX.state.level || 1;
    const L = GX.LEVELS[lv];
    const row = (key, ico, txt, small) => `<button class="set-row" data-set="${key}"><span class="sico">${ico}</span><span class="stxt">${txt}${small ? `<small>${small}</small>` : ""}</span><span class="switch ${s[key] ? "on" : ""}"></span></button>`;
    const prem = GX.isPremium();
    const w7 = GX.worldById[7];
    $("#settings-wrap").innerHTML = `<h1 class="screen-title">⚙️ Ajustes</h1>
      <div class="set-group">
        <button class="set-row ${prem ? "" : "set-prem"}" data-act="premium"><span class="sico">🌟</span><span class="stxt">BioMaster Completo<small>${prem ? "✅ Activo · ¡gracias por apoyar el juego!" : "Los 8 mundos · pago único · sin anuncios"}</small></span>${prem ? "" : `<span class="set-go">Ver ›</span>`}</button>
        ${prem && GX.billing.isPreview() ? `<button class="set-row" data-act="unprem"><span class="sico">🧪</span><span class="stxt">Solo vista previa<small>Volver a la versión gratis para probarla</small></span></button>` : ""}
        ${prem ? "" : `<button class="set-row" data-act="restore"><span class="sico">🔄</span><span class="stxt">Restaurar compra<small>Si ya lo compraste, recupéralo aquí</small></span></button>`}
      </div>
      <div class="set-group"><button class="set-row" data-act="level"><span class="sico">${L.emoji}</span><span class="stxt">Mi curso: ${esc(GX.courseLabel())}<small>Nivel ${esc(L.name)} · ${esc(L.sub)}</small></span><span style="font-weight:900">›</span></button></div>
      <div class="set-group">
        ${row("sound", "🔊", "Sonidos")}
        ${row("haptics", "📳", "Vibración")}
        ${row("big", "🔠", "Letra grande", "Textos más grandes en toda la app")}
      </div>
      <div class="set-group">
        <button class="set-row" data-act="adult"><span class="sico">👪</span><span class="stxt">Mundo «${esc(w7.name)}»<small>Pubertad y sistema reproductor. Lo activa una persona adulta. Desde 5° básico.</small></span><span class="switch ${GX.state.adult7 ? "on" : ""}"></span></button>
      </div>
      <div class="set-group">
        <button class="set-row" data-act="about"><span class="sico">📘</span><span class="stxt">Acerca de BioMaster<small>Objetivos de aprendizaje y fuentes</small></span><span style="font-weight:900">›</span></button>
        <button class="set-row" data-act="privacy"><span class="sico">🔒</span><span class="stxt">Privacidad<small>Sin anuncios, sin cuentas y sin rastreo</small></span><span style="font-weight:900">›</span></button>
        <button class="set-row" data-act="reset"><span class="sico">🗑️</span><span class="stxt">Borrar progreso<small>Estrellas, cuaderno y medallas</small></span></button>
      </div>
      <div class="credits"><img class="gl-logo" src="img/ginger-lab.png" alt="Ginger Lab" width="788" height="612" /><span class="gl-by">Un juego de Ginger Lab</span>BioMaster · versión 1.1<br>Juego educativo independiente: no es una aplicación oficial del Mineduc.<br>Tipografías: Fredoka y Nunito (SIL OFL). Todas las ilustraciones se dibujan dentro de la app, sin internet.</div>`;
    $$("[data-set]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.set;
      GX.state.settings[k] = !GX.state.settings[k];
      GX.save();
      GX.applySettings();
      GX.sfx("tap");
      GX.renderSettings();
    }));
    $("[data-act=level]").onclick = () => { GX.sfx("tap"); GX.openCoursePicker(); };
    $("[data-act=premium]").onclick = () => { GX.sfx("tap"); if (!GX.isPremium()) GX.openPaywall({ from: "settings" }); };
    $("[data-act=about]").onclick = () => { GX.sfx("tap"); GX.openAbout(); };
    $("[data-act=adult]").onclick = () => {
      GX.sfx("tap");
      if (GX.state.adult7) { GX.setAdult7(false); GX.renderSettings(); GX.toast({ icon: "👪", title: "Mundo desactivado", ms: 1600 }); } else GX.openAdultWorld(7, { fromSettings: true });
    };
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
