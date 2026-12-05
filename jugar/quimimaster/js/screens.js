/* =========================================================
   QuimiMaster · pantallas: bienvenida, inicio, tabla, logros (cartas y medallas) y ajustes
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  const STAR = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;

  /* ---------- Bienvenida ---------- */
  GX.renderOnboarding = () => {
    const el = $("#screen-onboarding");
    el.innerHTML = `<div class="wrap onb">
      <div class="onb-mascot">${GX.mascot("happy")}</div>
      <div class="onb-title">¡Hola! Soy Quimi</div>
      <div class="onb-sub">Juntos vamos a dominar la tabla periódica. ¿Con qué nivel partimos?</div>
      <div class="lvls">${GX.levelCards(null)}</div>
      <div class="onb-fine">Puedes cambiar el nivel cuando quieras. Sin anuncios y sin internet.</div>
    </div>`;
    $$("[data-lv]", el).forEach((b) => b.addEventListener("click", () => {
      GX.unlockAudio();
      const lv = +b.dataset.lv;
      GX.sfx("tap");
      if (!GX.levelOpen(lv)) { GX.openPaywall({ from: "level" }); return; }
      GX.setLevel(lv);
      GX.sfx("win");
      GX.show("home", { push: false });
    }));
  };

  /* ---------- Inicio ---------- */
  const PHRASES = {
    1: ["¡Vamos por los 20 primeros!", "¿Me ayudas a armar la tabla?", "H, He, Li… ¡tú puedes!"],
    2: ["¡A explorar la tabla!", "¿Llegamos al xenón hoy?", "Los símbolos raros son los más divertidos"],
    3: ["¿Te sabes los 118?", "Modo maestro: sin ayudas", "Del hidrógeno al oganesón"],
  };
  GX.renderHome = () => {
    const lv = GX.level();
    const L = GX.LEVELS[lv];
    $("#brand-mascot").innerHTML = GX.mascot("happy", { still: true });
    $("#hero-mascot").innerHTML = GX.mascot(GX.cardCount() >= 50 ? "star" : "happy");
    const ph = PHRASES[lv];
    $("#hero-bubble").textContent = ph[(new Date().getDate() + GX.state.stats.games) % ph.length];
    $("#level-pill").innerHTML = `<span class="lp-emoji">${L.emoji}</span>${esc(L.name)}<span class="lp-caret">▼</span>`;
    $("#chip-stars").innerHTML = `${STAR} ${GX.totalStars()}`;
    $("#chip-cards").innerHTML = `🃏 ${GX.cardCount()}/118`;
    const sk = $("#chip-streak");
    sk.hidden = !GX.streakAlive();
    sk.innerHTML = `🔥 ${GX.state.daily.streak}`;
    $("#chip-unlock").hidden = GX.isPremium();

    const done = !!GX.state.daily.done[GX.today()];
    const dc = $("#daily-card");
    dc.classList.toggle("done", done);
    dc.innerHTML = `<span class="daily-ico">📅</span><span class="daily-body"><span class="daily-title">Reto del día</span>
      <span class="daily-sub">${done ? "¡Listo! Vuelve mañana" : "10 preguntas rápidas · mantén tu racha"}</span></span><span class="daily-go">${done ? "✔" : "Jugar"}</span>`;

    const rec = GX.state.chain[lv] || {};
    const target = GX.isPremium() ? 118 : GX.FREE_CHAIN;
    $("#tiles").innerHTML = GX.GAMES.map((G) => {
      const s = G.id === "blank" ? Math.max(0, ...GX.BLANK_ZONES.map((Z) => (GX.state.best[`blank-${Z.id}:${lv}`] || {}).stars || 0)) : GX.starsFor(G.id, lv);
      const extra = G.wide
        ? `<div class="tile-rec"><span>${rec.reach ? `Récord: hasta el ${esc(GX.EL[rec.reach].sym)} · ${rec.reach}/118` : "¿Hasta dónde llegas?"}</span><span class="tbar mini"><i style="transform:scaleX(${(rec.reach || 0) / 118})"></i></span></div>`
        : `<div class="tile-stars">${[0, 1, 2].map((i) => `<span class="s ${i < s ? "on" : ""}">★</span>`).join("")}</div>`;
      return `<button class="tile ${G.wide ? "wide" : ""}" data-g="${G.id}" style="--c1:${G.c1};--c2:${G.c2};--cd:${G.cd}">
        <span class="tile-art">${GX.GAME_ART[G.id]}</span>
        <span class="tile-title">${esc(G.name)}</span><span class="tile-desc">${esc(G.desc)}${G.wide && !GX.isPremium() ? ` · gratis hasta el ${target}` : ""}</span>${extra}</button>`;
    }).join("");
    $$(".tile", $("#tiles")).forEach((t) => t.addEventListener("click", () => {
      GX.unlockAudio();
      GX.sfx("tap");
      const id = t.dataset.g;
      if (id === "chain") GX.openChainMenu();
      else if (id === "blank") GX.openBlankMenu();
      else GX.play(id);
    }));
  };

  /* ---------- Tabla (estudio) ---------- */
  let tableFam = null;
  GX.renderTable = () => {
    $("#legend").innerHTML = `<button class="leg ${tableFam ? "" : "on"}" data-f="">Todas</button>` + GX.FAMILY_ORDER.map((f) => {
      const F = GX.FAMILIES[f];
      return `<button class="leg ${tableFam === f ? "on" : ""}" data-f="${f}" style="--fc:${F.c}"><i></i>${esc(F.name)}</button>`;
    }).join("");
    $("#ptable").innerHTML = GX.ptableHTML({ dimFam: tableFam });
    $$(".leg", $("#legend")).forEach((b) => (b.onclick = () => { GX.sfx("tap"); tableFam = b.dataset.f || null; GX.renderTable(); }));
    $$(".pcell", $("#ptable")).forEach((b) => (b.onclick = () => { GX.sfx("tap"); GX.openElement(+b.dataset.z); }));
  };

  /* ---------- Logros: cartas y medallas ---------- */
  let cardsTab = "cards";
  GX.renderCards = () => {
    $$("#cards-seg button").forEach((b) => {
      b.classList.toggle("on", b.dataset.t === cardsTab);
      b.onclick = () => { GX.sfx("tap"); cardsTab = b.dataset.t; GX.renderCards(); };
    });
    $("#cards-pane").hidden = cardsTab !== "cards";
    $("#medals-pane").hidden = cardsTab !== "medals";
    if (cardsTab === "cards") {
      const n = GX.cardCount();
      const tiers = [0, 0, 0];
      Object.keys(GX.state.cards).forEach((z) => { const t = GX.cardTier(+z); if (t >= 0) tiers[t]++; });
      const dip = Object.entries(GX.state.chain).filter(([, c]) => c.done).map(([lv, c]) => ({ lv: +lv, time: c.time }));
      $("#cards-pane").innerHTML = `
        <div class="nb-progress"><div class="row"><span>Cartas</span><span class="big">${n}/118</span></div>
          <div class="bar"><i style="width:${(n / 118) * 100}%"></i></div>
          <div class="nb-legend">Cada acierto suma a la carta del elemento: <b class="t0">bronce</b> (1) · <b class="t1">plata</b> (5) · <b class="t2">oro</b> (15) — tienes ${tiers[0]} · ${tiers[1]} · ${tiers[2]}</div></div>
        ${dip.length ? `<div class="dip-list">${dip.map((d) => `<button class="btn gold block" data-dip="${d.lv}">📜 Diploma ${esc(GX.LEVELS[d.lv].name)}${d.time ? ` · ${GX.fmtTime(d.time)}` : ""}</button>`).join("")}</div>` : ""}
        <div class="card-grid">${GX.ELEMENTS.map((e) => {
          const t = GX.cardTier(e.z);
          return `<button class="cardb" data-z="${e.z}" aria-label="${t >= 0 ? esc(e.name) : `Carta ${e.z} sin descubrir`}">${GX.elCard(e, { locked: t < 0, tier: t })}</button>`;
        }).join("")}</div>`;
      $$(".cardb", $("#cards-pane")).forEach((b) => (b.onclick = () => {
        GX.sfx("tap");
        const z = +b.dataset.z;
        if (GX.cardTier(z) >= 0) GX.openElement(z);
        else GX.toast({ icon: "🃏", title: `Carta n.º ${z}`, sub: "Acierta este elemento en cualquier juego para descubrirla", ms: 2200 });
      }));
      $$("[data-dip]", $("#cards-pane")).forEach((b) => (b.onclick = () => { GX.sfx("tap"); const lv = +b.dataset.dip; GX.openDiploma({ level: lv, time: GX.state.chain[lv].time }); }));
    } else {
      const got = GX.MEDALS.filter((m) => GX.state.medals[m.id]).length;
      $("#medals-pane").innerHTML = `<div class="medal-count">${got} de ${GX.MEDALS.length} medallas</div>
        <div class="medal-grid">${GX.MEDALS.map((m) => {
          const has = !!GX.state.medals[m.id];
          const [a, b] = m.prog();
          return `<div class="medal ${has ? "" : "locked"}"><div class="mico">${m.e}</div><div class="mname">${esc(m.name)}</div><div class="mdesc">${esc(m.desc)}${!has && m.prem && !GX.isPremium() ? `<span class="mneed">🌟 Con QuimiMaster Completo</span>` : ""}</div>
            ${has ? "" : `<div class="mprog"><i style="width:${Math.min(100, (a / b) * 100)}%"></i></div>`}</div>`;
        }).join("")}</div>`;
    }
  };

  /* ---------- Acerca de ---------- */
  GX.openAbout = () => {
    const el = GX.sheet.open(`<div class="shop-head"><div class="shop-ico">📘</div><div class="shop-title">Acerca de QuimiMaster</div></div>
      <div class="priv">
        <p><b>QuimiMaster es un juego educativo independiente.</b> No es una aplicación oficial del Ministerio de Educación de Chile.</p>
        <p>Está pensado para apoyar el estudio de la tabla periódica en Ciencias Naturales y Química, desde básica hasta la enseñanza media.</p>
        <p>Los nombres en español siguen la nomenclatura de la IUPAC y la RAE. Las masas atómicas son las estándar de la IUPAC (redondeadas). Entre corchetes va el número másico del isótopo más estable conocido. Del 104 al 118 casi no hay mediciones: su familia es la que indica su lugar en la tabla.</p>
        <p class="priv-fine">Este juego sirve para practicar y no reemplaza a tu profesora o profesor.</p>
      </div><div class="sheet-actions"><button class="btn ghost block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
  };

  /* ---------- Ajustes ---------- */
  GX.renderSettings = () => {
    const s = GX.state.settings;
    const L = GX.LEVELS[GX.level()];
    const row = (key, ico, txt, small) => `<button class="set-row" data-set="${key}"><span class="sico">${ico}</span><span class="stxt">${txt}${small ? `<small>${small}</small>` : ""}</span><span class="switch ${s[key] ? "on" : ""}"></span></button>`;
    const prem = GX.isPremium();
    $("#settings-wrap").innerHTML = `<h2 class="screen-title">⚙️ Ajustes</h2>
      <div class="set-group">
        <button class="set-row ${prem ? "" : "set-prem"}" data-act="premium"><span class="sico">🌟</span><span class="stxt">QuimiMaster Completo<small>${prem ? "✅ Activo · ¡gracias por apoyar el juego!" : "Los 118 elementos y los 3 niveles · pago único · sin anuncios"}</small></span>${prem ? "" : `<span class="set-go">Ver ›</span>`}</button>
        ${prem && GX.billing.isPreview() ? `<button class="set-row" data-act="unprem"><span class="sico">🧪</span><span class="stxt">Solo vista previa<small>Volver a la versión gratis para probarla</small></span></button>` : ""}
        ${prem ? "" : `<button class="set-row" data-act="restore"><span class="sico">🔄</span><span class="stxt">Restaurar compra<small>Si ya lo compraste, recupéralo aquí</small></span></button>`}
      </div>
      <div class="set-group"><button class="set-row" data-act="level"><span class="sico">${L.emoji}</span><span class="stxt">Nivel: ${esc(L.name)}<small>${esc(L.sub)}</small></span><span style="font-weight:900">›</span></button></div>
      <div class="set-group">
        ${row("sound", "🔊", "Sonidos")}
        ${row("haptics", "📳", "Vibración")}
        ${row("big", "🔠", "Letra grande", "Textos más grandes en toda la app")}
      </div>
      <div class="set-group">
        <button class="set-row" data-act="about"><span class="sico">📘</span><span class="stxt">Acerca de QuimiMaster<small>Para qué sirve y de dónde salen los datos</small></span><span style="font-weight:900">›</span></button>
        <button class="set-row" data-act="privacy"><span class="sico">🔒</span><span class="stxt">Privacidad<small>Sin anuncios, sin cuentas y sin rastreo</small></span><span style="font-weight:900">›</span></button>
        <button class="set-row" data-act="reset"><span class="sico">🗑️</span><span class="stxt">Borrar progreso<small>Estrellas, cartas, récords y medallas</small></span></button>
      </div>
      <div class="credits"><img class="gl-logo" src="img/ginger-lab.png" alt="Ginger Lab" width="788" height="612" /><span class="gl-by">Un juego de Ginger Lab</span>QuimiMaster · versión 1.0<br>Juego educativo independiente: no es una aplicación oficial del Mineduc.<br>Tipografías: Fredoka y Nunito (SIL OFL). Todos los dibujos se hacen dentro de la app, sin internet.</div>`;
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
    $("[data-act=about]").onclick = () => { GX.sfx("tap"); GX.openAbout(); };
    const up = $("[data-act=unprem]");
    if (up) up.onclick = () => {
      GX.sfx("tap"); GX.setPremium(false);
      if (!GX.levelOpen(GX.level())) GX.setLevel(1);
      GX.renderSettings(); GX.toast({ icon: "🧪", title: "Versión gratis", sub: "Solo en la vista previa", ms: 1800 });
    };
    const rs = $("[data-act=restore]");
    if (rs) rs.onclick = () => { GX.sfx("tap"); GX.restorePurchase(); };
    $("[data-act=privacy]").onclick = () => { GX.sfx("tap"); GX.openPrivacy(); };
    $("[data-act=reset]").onclick = async () => {
      GX.sfx("tap");
      const ok = await GX.modal({ emoji: "🗑️", title: "¿Borrar todo el progreso?", text: `Se perderán tus estrellas, cartas, récords y medallas. No se puede deshacer.${GX.isPremium() ? " Tu compra se conserva." : ""}`, buttons: [{ label: "Cancelar", cls: "ghost", value: false }, { label: "Borrar", cls: "red", value: true }] });
      if (ok) { GX.resetProgress(); GX.toast({ icon: "🧹", title: "Progreso borrado", ms: 1600 }); GX.renderSettings(); }
    };
  };
})();
