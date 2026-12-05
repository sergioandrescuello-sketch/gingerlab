/* =========================================================
   CalcuMaster · pantallas: inicio, récords y ajustes
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  const PHRASES = ["¿Cuántos números aguanta tu memoria?", "Primero multiplicar, después sumar.", "Calentemos con el reto del día.", "Hoy subimos un peldaño más.", "Sin calculadora. Bueno… solo yo."];

  /* ---------- Inicio ---------- */
  GX.renderHome = () => {
    const st = GX.state;
    $("#brand-mascot").innerHTML = GX.mascot("happy");
    $("#hero-mascot").innerHTML = GX.mascot(st.ladder.round >= 15 ? "star" : "happy");
    $("#hero-bubble").textContent = PHRASES[(new Date().getDate() + st.stats.games) % PHRASES.length];
    $("#stat-points").innerHTML = `<b>${GX.fmtPts(st.stats.points)}</b><span>puntos</span>`;
    $("#stat-ladder").innerHTML = `<b>${st.ladder.round}</b><span>récord Escalera</span>`;
    const sk = $("#stat-streak");
    sk.hidden = !GX.streakAlive();
    sk.innerHTML = `<b>${st.daily.streak} 🔥</b><span>días seguidos</span>`;
    $("#chip-unlock").hidden = GX.isPremium();

    const done = !!st.daily.done[GX.today()];
    const dc = $("#daily-card");
    dc.classList.toggle("done", done);
    dc.innerHTML = `<span class="daily-ico">📅</span><span class="daily-body"><span class="daily-title">Reto del día</span>
      <span class="daily-sub">${done ? "Listo por hoy · vuelve mañana" : "10 operaciones · iguales para todos hoy"}</span></span><span class="daily-go">${done ? "✔" : "Jugar"}</span>`;

    $("#tiles").innerHTML = GX.GAMES.map((G) => {
      const lock = GX.locked(G.id);
      const best = st.best[G.id];
      let extra;
      if (G.wide) {
        const top = GX.isPremium() ? 20 : GX.FREE_LADDER;
        extra = `<div class="tile-rec"><span>${st.ladder.round ? `Récord: ronda ${st.ladder.round}` : "¿Hasta qué ronda llegas?"}${GX.isPremium() ? "" : ` · gratis hasta la ${GX.FREE_LADDER}`}</span><span class="tbar mini"><i style="transform:scaleX(${Math.min(1, st.ladder.round / top)})"></i></span></div>`;
      } else if (G.id === "duel") extra = `<div class="tile-best">2 jugadores</div>`;
      else extra = `<div class="tile-best">${best ? `${GX.fmtPts(best.score)} pts · ${"★".repeat(best.stars)}${"☆".repeat(3 - best.stars)}` : "Sin récord"}</div>`;
      return `<button class="tile ${G.wide ? "wide" : ""} ${lock ? "locked" : ""}" data-g="${G.id}" style="--gc:${G.c}">
        <span class="tile-art">${GX.GAME_ART[G.id]}</span>${lock ? `<span class="tile-lock">🔒</span>` : ""}
        <span class="tile-title">${esc(G.name)}</span><span class="tile-desc">${esc(G.desc)}</span>${extra}</button>`;
    }).join("");
    $$(".tile", $("#tiles")).forEach((t) => t.addEventListener("click", () => { GX.unlockAudio(); GX.sfx("tap"); GX.play(t.dataset.g); }));
  };

  /* ---------- Récords ---------- */
  GX.renderRecords = () => {
    const st = GX.state;
    const got = GX.MEDALS.filter((m) => st.medals[m.id]).length;
    const rows = GX.GAMES.filter((G) => G.id !== "duel").map((G) => {
      const b = st.best[G.id];
      const val = G.id === "ladder" ? (st.ladder.round ? `ronda ${st.ladder.round}` : "—") : b ? `${GX.fmtPts(b.score)} pts` : "—";
      const stars = b ? `${"★".repeat(b.stars)}${"☆".repeat(3 - b.stars)}` : "☆☆☆";
      return `<div class="rec-row" style="--gc:${G.c}"><span class="rec-dot"></span><span class="rec-name">${esc(G.name)}</span><span class="rec-stars">${stars}</span><b class="rec-val">${esc(val)}</b></div>`;
    }).join("");
    $("#records-wrap").innerHTML = `<h2 class="screen-title">Récords</h2>
      <div class="totals">
        <div><b>${GX.fmtPts(st.stats.points)}</b><span>puntos en total</span></div>
        <div><b>${st.stats.games}</b><span>partidas</span></div>
        <div><b>${GX.fmtPts(st.stats.correct)}</b><span>aciertos</span></div>
        <div><b>${GX.fmtPts(st.stats.fast)}</b><span>⚡ rápidas</span></div>
      </div>
      <div class="panel">${rows}</div>
      <h2 class="sec-title">Medallas <small>${got} de ${GX.MEDALS.length}</small></h2>
      <div class="medal-grid">${GX.MEDALS.map((m) => {
        const has = !!st.medals[m.id];
        const [a, b] = m.prog();
        return `<div class="medal ${has ? "" : "locked"}"><div class="mico">${m.e}</div><div class="mname">${esc(m.name)}</div><div class="mdesc">${esc(m.desc)}${!has && m.prem && !GX.isPremium() ? `<span class="mneed">Con CalcuMaster Completo</span>` : ""}</div>
          ${has ? "" : `<div class="mprog"><i style="width:${Math.min(100, (a / b) * 100)}%"></i></div>`}</div>`;
      }).join("")}</div>`;
  };

  /* ---------- Acerca de ---------- */
  GX.openAbout = () => {
    const el = GX.sheet.open(`<div class="shop-head"><div class="shop-ico">🧮</div><div class="shop-title">Acerca de CalcuMaster</div></div>
      <div class="priv">
        <p><b>CalcuMaster es un entrenamiento de cálculo mental</b> para personas adultas que quieren mantener la mente ágil.</p>
        <p><b>Puntaje:</b> 100 puntos por cada respuesta correcta y +50 si respondes en los primeros 5 segundos. En La Escalera no hay apuro: 10 puntos por cada número calculado.</p>
        <p><b>Orden de las operaciones:</b> primero lo que está entre paréntesis, después multiplicaciones y divisiones (de izquierda a derecha) y al final sumas y restas.</p>
        <p class="priv-fine">Funciona sin internet. No tiene anuncios.</p>
      </div><div class="sheet-actions"><button class="btn ghost block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
  };

  /* ---------- Ajustes ---------- */
  GX.renderSettings = () => {
    const s = GX.state.settings;
    const prem = GX.isPremium();
    const row = (key, ico, txt, small) => `<button class="set-row" data-set="${key}"><span class="sico">${ico}</span><span class="stxt">${txt}${small ? `<small>${small}</small>` : ""}</span><span class="switch ${s[key] ? "on" : ""}"></span></button>`;
    $("#settings-wrap").innerHTML = `<h2 class="screen-title">Ajustes</h2>
      <div class="set-group">
        <button class="set-row ${prem ? "" : "set-prem"}" data-act="premium"><span class="sico">🌟</span><span class="stxt">CalcuMaster Completo<small>${prem ? "Activo · gracias por apoyar el juego" : "Todos los juegos y La Escalera sin límite · pago único"}</small></span>${prem ? "" : `<span class="set-go">Ver ›</span>`}</button>
        ${prem && GX.billing.isPreview() ? `<button class="set-row" data-act="unprem"><span class="sico">🧪</span><span class="stxt">Solo vista previa<small>Volver a la versión gratis para probarla</small></span></button>` : ""}
        ${prem ? "" : `<button class="set-row" data-act="restore"><span class="sico">🔄</span><span class="stxt">Restaurar compra<small>Si ya lo compraste, recupéralo aquí</small></span></button>`}
      </div>
      <div class="set-group">
        ${row("sound", "🔊", "Sonidos")}
        ${row("haptics", "📳", "Vibración")}
        ${row("big", "🔠", "Letra grande", "Textos más grandes en toda la app")}
      </div>
      <div class="set-group">
        <button class="set-row" data-act="about"><span class="sico">📘</span><span class="stxt">Cómo se juega y puntaje<small>Reglas, bonificación y orden de las operaciones</small></span><span class="set-go">›</span></button>
        <button class="set-row" data-act="privacy"><span class="sico">🔒</span><span class="stxt">Privacidad<small>Sin anuncios, sin cuentas y sin rastreo</small></span><span class="set-go">›</span></button>
        <button class="set-row" data-act="reset"><span class="sico">🗑️</span><span class="stxt">Borrar progreso<small>Puntos, récords y medallas</small></span></button>
      </div>
      <div class="credits"><img class="gl-logo" src="img/ginger-lab.png" alt="Ginger Lab" width="788" height="612" /><span class="gl-by">Un juego de Ginger Lab</span>CalcuMaster · versión 1.0<br>Tipografías: Space Grotesk e Inter (SIL OFL). Todo funciona sin internet.</div>`;
    $$("[data-set]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.set;
      GX.state.settings[k] = !GX.state.settings[k];
      GX.save();
      GX.applySettings();
      GX.sfx("tap");
      GX.renderSettings();
    }));
    $("[data-act=premium]").onclick = () => { GX.sfx("tap"); if (!GX.isPremium()) GX.openPaywall({ from: "settings" }); };
    $("[data-act=about]").onclick = () => { GX.sfx("tap"); GX.openAbout(); };
    $("[data-act=privacy]").onclick = () => { GX.sfx("tap"); GX.openPrivacy(); };
    const up = $("[data-act=unprem]");
    if (up) up.onclick = () => { GX.sfx("tap"); GX.setPremium(false); GX.renderSettings(); GX.toast({ icon: "🧪", title: "Versión gratis", sub: "Solo en la vista previa", ms: 1800 }); };
    const rs = $("[data-act=restore]");
    if (rs) rs.onclick = () => { GX.sfx("tap"); GX.restorePurchase(); };
    $("[data-act=reset]").onclick = async () => {
      GX.sfx("tap");
      const ok = await GX.modal({ emoji: "🗑️", title: "¿Borrar todo el progreso?", text: `Se perderán tus puntos, récords y medallas. No se puede deshacer.${GX.isPremium() ? " Tu compra se conserva." : ""}`, buttons: [{ label: "Cancelar", cls: "ghost", value: false }, { label: "Borrar", cls: "red", value: true }] });
      if (ok) { GX.resetProgress(); GX.toast({ icon: "🧹", title: "Progreso borrado", ms: 1600 }); GX.renderSettings(); }
    };
  };
})();
