/* =========================================================
   QuimiMaster · arranque: pestañas, botón atrás y primer inicio
   ========================================================= */
(function () {
  "use strict";
  const GX = window.GX;
  const { $, $$ } = GX;

  $$("[data-ico]").forEach((el) => (el.innerHTML = GX.ICONS[el.dataset.ico] || ""));

  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    GX.unlockAudio();
    GX.sfx("tap");
    GX.show(t.dataset.tab, { push: t.dataset.tab !== "home" });
  }));

  $("#level-pill").addEventListener("click", () => { GX.sfx("tap"); GX.openLevelPicker(); });
  $("#chip-stars").addEventListener("click", () => { GX.sfx("tap"); GX.show("cards"); });
  $("#chip-cards").addEventListener("click", () => { GX.sfx("tap"); GX.show("cards"); });
  $("#chip-streak").addEventListener("click", () => {
    GX.sfx("tap");
    GX.toast({ icon: "🔥", title: `Racha de ${GX.state.daily.streak} ${GX.state.daily.streak === 1 ? "día" : "días"}`, sub: "Juega el reto del día para mantenerla", ms: 2400 });
  });
  $("#chip-unlock").addEventListener("click", () => { GX.unlockAudio(); GX.sfx("tap"); GX.openPaywall({ from: "home" }); });
  $("#daily-card").addEventListener("click", () => {
    GX.unlockAudio();
    GX.sfx("tap");
    if (GX.state.daily.done[GX.today()]) {
      GX.toast({ icon: "📅", title: "¡Ya jugaste el reto de hoy!", sub: "Vuelve mañana por uno nuevo", ms: 2200 });
      return;
    }
    GX.startDaily();
  });
  $("#btn-quit").addEventListener("click", () => { GX.sfx("tap"); GX.askQuit(); });

  // botón atrás de Android y gesto de volver
  window.addEventListener("popstate", () => {
    if (GX.modalOpen()) { GX.closeModal(null); GX.pushNav(); return; }
    if (GX.sheet.isOpen() && GX.sheet.dismissable) { GX.sheet.close(); GX.pushNav(); return; }
    if (GX.current === "game") { GX.pushNav(); GX.askQuit(); return; }
    if (GX.current !== "home" && GX.current !== "onboarding") GX.show("home", { push: false });
  });

  window.addEventListener("pointerdown", () => GX.unlockAudio(), { once: true });

  // el contenedor principal nunca debe desplazarse
  const appEl = $("#app");
  appEl.addEventListener("scroll", () => { appEl.scrollTop = 0; appEl.scrollLeft = 0; });

  // si alguien perdió la compra (p. ej. vista previa), no quedar en un nivel cerrado
  if (GX.state.level && !GX.levelOpen(GX.state.level)) GX.state.level = 1;
  GX.applySettings();
  if (GX.state.level) GX.show("home", { push: false });
  else { GX.renderOnboarding(); GX.show("onboarding", { push: false }); }
})();
