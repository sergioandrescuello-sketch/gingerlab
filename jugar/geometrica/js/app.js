/* =========================================================
   GeoMétrica · arranque: pestañas, botón atrás, ajuste de pantalla y primer inicio
   ========================================================= */
(function () {
  "use strict";
  const GX = window.GX;
  const { $, $$ } = GX;

  // Íconos de la barra inferior
  $$("[data-ico]").forEach((el) => (el.innerHTML = GX.ICONS[el.dataset.ico] || ""));

  // Pestañas
  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    GX.unlockAudio();
    GX.sfx("tap");
    GX.show(t.dataset.tab, { push: t.dataset.tab !== "home" });
  }));

  // Inicio
  $("#level-pill").addEventListener("click", () => { GX.sfx("tap"); GX.openLevelPicker(); });
  $("#chip-stars").addEventListener("click", () => { GX.sfx("tap"); GX.show("medals"); });
  $("#chip-book").addEventListener("click", () => { GX.sfx("tap"); GX.show("notebook"); });
  $("#chip-streak").addEventListener("click", () => {
    GX.sfx("tap");
    GX.toast({ icon: "🔥", title: `Racha de ${GX.state.daily.streak} ${GX.state.daily.streak === 1 ? "día" : "días"}`, sub: "Juega el desafío cada día para mantenerla", ms: 2400 });
  });
  $("#chip-unlock").addEventListener("click", () => { GX.unlockAudio(); GX.sfx("tap"); GX.openPaywall({ from: "home" }); });
  $("#daily-card").addEventListener("click", () => {
    GX.unlockAudio();
    GX.sfx("tap");
    if (GX.state.daily.done[GX.today()]) {
      GX.toast({ icon: "📅", title: "¡Ya jugaste el desafío de hoy!", sub: "Vuelve mañana por uno nuevo", ms: 2200 });
      return;
    }
    GX.startDaily();
  });

  // Botón atrás (Android) y gesto de volver
  window.addEventListener("popstate", () => {
    if (GX.modalOpen()) { GX.closeModal(null); GX.pushNav(); return; }
    if (GX.sheet.isOpen() && GX.sheet.dismissable) { GX.sheet.close(); GX.pushNav(); return; }
    if (GX.current === "game") { GX.pushNav(); GX.askQuit(); return; }
    if (GX.current !== "home" && GX.current !== "onboarding") GX.show("home", { push: false });
  });

  // Desbloquear el audio con el primer toque
  window.addEventListener("pointerdown", () => GX.unlockAudio(), { once: true });

  // Pausar animaciones si la app pasa a segundo plano
  document.addEventListener("visibilitychange", () => {
    const b = GX._board && GX._board();
    if (!b) return;
    if (document.hidden) b.stop();
    else if (GX.current === "game" && GX.game.active) { b.active = true; b.relayout(); }
  });

  // Arranque
  GX.applySettings();
  if (GX.state.level) {
    GX.show("home", { push: false });
  } else {
    GX.renderOnboarding();
    GX.show("onboarding", { push: false });
  }
})();
