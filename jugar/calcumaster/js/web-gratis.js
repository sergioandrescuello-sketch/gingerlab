/* =========================================================
   CalcuMaster · versión web (solo para gingerlab.cl)
   En la web no hay compras de Google Play. Se juega gratis y la versión
   completa se desbloquea con un código que se compra en la página
   (ver ../../comun/pago.js). Sin código, el contenido de pago no se
   descarga: viene cifrado en pro/ y solo lo abre un código válido.
   ========================================================= */
(function () {
  "use strict";
  const NS = globalThis.GX;
  const PAGO = globalThis.GGPAGO;
  const COMPLETO = !!(PAGO && PAGO.activo());

  NS.WEB_FREE = !COMPLETO;
  NS.isPremium = () => COMPLETO;
  NS.setPremium = () => {};
  if (NS.state) NS.state.premium = COMPLETO;
  NS.billing.isPreview = () => false;
  NS.billing.available = () => false;
  NS.billing.init = async () => {};
  NS.billing.restore = async () => COMPLETO;
  NS.billing.buy = async () => ({ ok: false, error: "web" });

  // Sin la versión completa, los mundos de pago se muestran con candado (no como «Pronto»)
  if (!COMPLETO && NS.worldReady) { const ready = NS.worldReady; NS.worldReady = (w) => (NS.worldById[w] && !NS.worldById[w].free) || ready(w); }

  NS.openPaywall = () => { if (!COMPLETO && PAGO) PAGO.oferta(NS); };
  if (NS.openWorldLock) NS.openWorldLock = (w) => {
    if (COMPLETO || !PAGO) return;
    const W = NS.worldById && NS.worldById[w];
    PAGO.oferta(NS, W ? { emoji: W.emoji, titulo: NS.esc(W.name), sub: `Este mundo es parte de ${PAGO.NOMBRE} Completo` } : {});
  };
  NS.restorePurchase = () => {
    if (COMPLETO) return NS.toast({ icon: "🌟", title: "Versión completa activa", sub: "En este navegador ya está todo desbloqueado", ms: 2600 });
    if (PAGO) PAGO.pedirCodigo(NS);
  };
  if (PAGO) setTimeout(() => PAGO.alVolver(NS), 600);
})();

/* Pestaña «Inicio» en la barra de abajo para volver a gingerlab.cl (solo en la web) */
(function () {
  const bar = document.getElementById("tabbar");
  if (!bar || document.getElementById("gg-home")) return;
  const ref = bar.querySelector(".tab:not(.active)") || bar.querySelector(".tab");
  const a = document.createElement("a");
  a.id = "gg-home"; a.href = "../../index.html#juegos"; a.target = "_top";
  a.setAttribute("aria-label", "Volver a la página de inicio de Gin/Ger Lab");
  a.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/></svg><span>Inicio</span>';
  if (ref) {
    const cs = getComputedStyle(ref);
    ["display", "flexDirection", "alignItems", "justifyContent", "gap", "fontSize", "fontWeight", "fontFamily", "color", "padding"].forEach((k) => { a.style[k] = cs[k]; });
  }
  a.style.textDecoration = "none";
  bar.insertBefore(a, bar.firstChild);
  if (getComputedStyle(bar).display === "grid") bar.style.gridTemplateColumns = "repeat(" + bar.children.length + ", 1fr)";
})();
