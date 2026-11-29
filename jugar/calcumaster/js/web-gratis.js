/* =========================================================
   CalcuMaster · versión web gratis (solo para gingerlab.cl)
   La página web juega siempre en modo gratis: no hay compra simulada,
   no se puede activar el modo completo y no trae el contenido de pago.
   La versión completa estará en la app para Android.
   ========================================================= */
(function () {
  "use strict";
  const NS = globalThis.GX;
  const { $ } = NS;
  const FULL = "CalcuMaster Completo";

  NS.WEB_FREE = true;
  NS.isPremium = () => false;
  NS.setPremium = () => {};
  if (NS.state) NS.state.premium = false;
  NS.billing.isPreview = () => false;
  NS.billing.available = () => false;
  NS.billing.init = async () => {};
  NS.billing.restore = async () => false;
  NS.billing.buy = async () => ({ ok: false, error: "web" });

  // Los mundos de pago no vienen en la web: se muestran con candado (no como «Pronto»)
  if (NS.worldReady) { const ready = NS.worldReady; NS.worldReady = (w) => (NS.worldById[w] && !NS.worldById[w].free) || ready(w); }

  const info = (ico, title, sub) => {
    const el = NS.sheet.open(`
      <div class="shop-head"><div class="shop-ico">${ico}</div><div class="shop-title">${title}</div>
      <div class="shop-sub">${sub}</div></div>
      <div class="priv">
        <p>Aquí juegas la <b>versión gratis</b> en el navegador.</p>
        <p><b>${FULL}</b> estará en la app para Android, muy pronto en Google Play. Es un solo pago opcional, sin anuncios ni suscripciones.</p>
      </div>
      <div class="sheet-actions" style="flex-direction:column">
        <a class="btn gold block" href="../../index.html#juegos" target="_top" style="text-decoration:none;text-align:center">Ver Gin/Ger Lab</a>
        <button class="btn ghost block" data-close>Seguir jugando</button>
      </div>`, { dismissable: true });
    $("[data-close]", el).onclick = () => { NS.sfx("tap"); NS.sheet.close(); };
  };

  NS.openPaywall = () => info("🌟", FULL, "Todos los juegos y la Escalera sin límite");
  if (NS.openWorldLock) NS.openWorldLock = (w) => {
    const W = NS.worldById && NS.worldById[w];
    info(W ? W.emoji : "🔒", W ? NS.esc(W.name) : "Mundo de la versión completa", `Este mundo es parte de ${FULL}`);
  };
  NS.restorePurchase = () => NS.toast({ icon: "🌐", title: "Versión web", sub: "Las compras se hacen en la app para Android", ms: 2600 });
})();
