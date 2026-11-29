/* =========================================================
   GeoMaster · arranque
   ========================================================= */
(function () {
  "use strict";
  const GM = window.GM;
  const { $, $$ } = GM;

  // Íconos de la barra inferior
  $$("[data-ico]").forEach((el) => (el.innerHTML = GM.ICONS[el.dataset.ico] || ""));

  // Pestañas
  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    GM.unlockAudio();
    GM.sfx("tap");
    GM.show(t.dataset.tab, { push: t.dataset.tab !== "home" });
  }));

  // Inicio
  $("#level-pill").addEventListener("click", () => { GM.sfx("tap"); GM.openLevelPicker(); });
  $("#chip-passport").addEventListener("click", () => { GM.sfx("tap"); GM.show("passport"); });
  $("#chip-stars").addEventListener("click", () => { GM.sfx("tap"); GM.show("medals"); });
  $("#chip-unlock").addEventListener("click", () => { GM.unlockAudio(); GM.sfx("tap"); GM.openPaywall({ from: "home" }); });
  $("#daily-card").addEventListener("click", () => {
    GM.unlockAudio();
    GM.sfx("tap");
    if (GM.state.daily.done[GM.today()]) {
      GM.toast({ icon: "📅", title: "¡Ya jugaste el desafío de hoy!", sub: "Vuelve mañana por uno nuevo", ms: 2200 });
      return;
    }
    GM.startGame("daily", { daily: true });
  });

  // Botón atrás (Android) y gesto de volver
  window.addEventListener("popstate", () => {
    if (GM.viewer.isOpen()) { GM.viewer.close(); GM.pushNav(); return; }
    if (GM.modalOpen()) { GM.closeModal(null); GM.pushNav(); return; }
    if (GM.sheet.isOpen() && GM.sheet.dismissable) { GM.sheet.close(); GM.pushNav(); return; }
    if (GM.current === "game") { GM.pushNav(); GM.askQuit(); return; }
    if (GM.current === "puzzle") { GM.pushNav(); GM.askQuitPuzzle(); return; }
    if (GM.current !== "home" && GM.current !== "onboarding") GM.show("home", { push: false });
  });

  // Desbloquear el audio con el primer toque
  window.addEventListener("pointerdown", () => GM.unlockAudio(), { once: true });

  // Reajustar lienzos al girar la pantalla
  let rt = 0;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (GM.hero) { GM.hero.resize(); GM.hero.dirty = true; }
      if (GM.game.globe) GM.refitGameGlobe();
    }, 150);
  });

  // Pausar animaciones si la app pasa a segundo plano
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (GM.hero) GM.hero.stop(); }
    else if (GM.current === "home" && GM.hero) GM.hero.start();
  });

  // Arranque
  GM.applySettings();
  GM.hero = new GM.Globe($("#hero-globe"), { autoRotate: 9, rotate: [70, -14, 0], borders: true });
  if (GM.state.level) {
    GM.show("home", { push: false });
  } else {
    GM.renderOnboarding();
    GM.show("onboarding", { push: false });
  }
  // Cargar siluetas detalladas en segundo plano
  setTimeout(() => GM.loadShapes(), 1200);
})();
