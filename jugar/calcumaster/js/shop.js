/* =========================================================
   CalcuMaster · tienda: compra única «CalcuMaster Completo» y privacidad

   Reglas que sigue (Google Play):
   · Sin anuncios, sin cuentas, sin rastreo y sin datos personales.
   · La oferta de compra NUNCA interrumpe una partida: solo aparece si la persona toca un candado
     o entra a Ajustes. Sin cuentas regresivas, sin presión, siempre con «Ahora no».
   · El pago lo procesa Google Play (plugin de facturación); aquí solo se guarda «premium: sí/no».
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  /* ---------- Facturación ---------- */
  // ID del producto en Google Play Console: «Producto integrado en la aplicación», NO consumible.
  const PRODUCT_ID = "calcumaster_full";
  const INAPP = "inapp"; // PURCHASE_TYPE.INAPP de @capgo/native-purchases
  const PREVIEW_PRICE = "US$ 2,99";

  const cap = () => { try { return window.Capacitor || null; } catch (e) { return null; } };
  const onNative = () => { const C = cap(); return !!(C && C.isNativePlatform && C.isNativePlatform()); };
  const plugin = () => GX.nativePlugin("NativePurchases");
  const isOwned = (p) => p && p.productIdentifier === PRODUCT_ID && (p.purchaseState === "PURCHASED" || p.purchaseState === "1" || p.purchaseState === 1 || p.purchaseState === undefined);
  // «pendiente»: Google Play espera la confirmación del pago (p. ej. efectivo). No se concede hasta que se confirme
  const isPending = (p) => p && p.productIdentifier === PRODUCT_ID && (String(p.purchaseState).toUpperCase() === "PENDING" || String(p.purchaseState) === "2");

  GX.billing = {
    productId: PRODUCT_ID,
    price: null,
    // true = vista previa en navegador (la compra se simula). En la app de Android NUNCA se simula.
    isPreview: () => !onNative(),
    available: () => !onNative() || !!plugin(),

    // Consulta el precio local y comprueba si ya es dueño (al abrir la app y al abrir la oferta)
    async init() {
      const P = plugin();
      if (!P) return;
      try {
        const r = await P.getProducts({ productIdentifiers: [PRODUCT_ID], productType: INAPP });
        const p = r && r.products && r.products[0];
        if (p && p.priceString) this.price = p.priceString;
      } catch (e) { /* sin precio: se mostrará sin él */ }
      await this.restore();
    },

    // Busca la compra en la cuenta de Google Play. Devuelve true/false (o null si no se pudo consultar)
    async restore() {
      const P = plugin();
      if (!P) return false;
      try {
        let list = [];
        try {
          const r = await P.getPurchases({ productType: INAPP });
          list = (r && r.purchases) || [];
        } catch (e) {
          if (P.restorePurchases) await P.restorePurchases();
          const r = await P.getPurchases({ productType: INAPP });
          list = (r && r.purchases) || [];
        }
        this.pending = list.some(isPending);
        if (list.some(isOwned)) { if (!GX.isPremium()) GX.setPremium(true); return true; }
        return false;
      } catch (e) { return null; }
    },

    // Abre la compra de Google Play. { ok, cancelled, pending, error }
    async buy() {
      if (this.isPreview()) { // solo en el navegador
        await GX.sleep(700);
        GX.setPremium(true);
        return { ok: true };
      }
      const P = plugin();
      if (!P) return { ok: false, error: "no-plugin" };
      let tx = null;
      try {
        tx = await P.purchaseProduct({ productIdentifier: PRODUCT_ID, productType: INAPP });
      } catch (e) {
        const msg = String((e && (e.message || e.code)) || e);
        if (/cancel/i.test(msg)) return { ok: false, cancelled: true };
        const owned = await this.restore();
        return owned ? { ok: true } : { ok: false, error: msg };
      }
      // el propio plugin puede avisar que el pago quedó pendiente
      const st = tx && (tx.purchaseState !== undefined ? tx.purchaseState : tx.transaction && tx.transaction.purchaseState);
      if (st !== undefined && isPending({ productIdentifier: PRODUCT_ID, purchaseState: st })) return { ok: false, pending: true };
      const owned = await this.restore();
      if (owned) return { ok: true };
      if (this.pending) return { ok: false, pending: true };
      GX.setPremium(true); // la compra terminó sin error y Google no la marca pendiente: se concede
      return { ok: true };
    },
  };

  // Al comprar: refrescar pantallas y celebrar
  function unlocked() {
    GX.sfx("win");
    GX.celebrate();
    GX.toast({ icon: "🌟", title: "¡Todo desbloqueado!", sub: "Gracias por apoyar CalcuMaster", ms: 3200 });
    if (GX.current === "home") GX.renderHome();
    if (GX.current === "records") GX.renderRecords();
    if (GX.current === "settings") GX.renderSettings();
  }

  GX.restorePurchase = async () => {
    if (GX.billing.isPreview()) {
      GX.toast({ icon: "👀", title: "Vista previa", sub: "En la app real busca tu compra en Google Play", ms: 2600 });
      return;
    }
    GX.toast({ icon: "🔄", title: "Buscando tu compra…", ms: 1400 });
    const r = await GX.billing.restore();
    if (r) { unlocked(); return; }
    GX.toast({ icon: r === null ? "📶" : "🔍", title: r === null ? "No pudimos consultar Google Play" : "No encontramos compras", sub: r === null ? "Revisa tu conexión e inténtalo otra vez" : "Se usa la misma cuenta de Google con que compraste", ms: 3200 });
  };

  /* ---------- Oferta «CalcuMaster Completo» ---------- */
  GX.openPaywall = ({ from = "" } = {}) => {
    if (GX.isPremium()) return;
    const el = GX.sheet.open("", { dismissable: true });
    const preview = GX.billing.isPreview();
    const previewNote = preview ? `<div class="shop-preview">👀 Vista previa: aquí la compra es simulada</div>` : "";

    const intro = () => {
      el.scrollTop = 0;
      el.innerHTML = `<div class="sheet-grab"></div>
        <div class="shop-head"><div class="shop-ico">🌟</div><div class="shop-title">CalcuMaster Completo</div>
        <div class="shop-sub">Pago único · Sin suscripción · Sin anuncios</div></div>
        <ul class="shop-list">
          <li><i>🪜</i><span><b>La Escalera sin límite</b><br><small>Gratis llegas hasta la ronda ${GX.FREE_LADDER}</small></span></li>
          <li><i>🧩</i><span><b>Completa el número</b> y <b>Tablas difíciles</b></span></li>
          <li><i>⚔️</i><span><b>Duelo</b> para dos jugadores en un teléfono</span></li>
        </ul>
        ${previewNote}
        <div class="sheet-actions" style="flex-direction:column">
          <button class="btn gold block" data-go>Continuar</button>
          <button class="btn ghost block" data-no>Ahora no</button>
        </div>`;
      $("[data-no]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
      $("[data-go]", el).onclick = async () => {
        GX.sfx("tap");
        confirmStep();
      };
    };

    const confirmStep = (msg = "") => {
      el.scrollTop = 0;
      if (!GX.billing.available()) {
        el.innerHTML = `<div class="sheet-grab"></div><div class="shop-head"><div class="shop-ico">😕</div><div class="shop-title">Compra no disponible</div>
          <div class="shop-sub">No pudimos conectar con Google Play en este dispositivo. Inténtalo más tarde.</div></div>
          <div class="sheet-actions"><button class="btn ghost block" data-no>Cerrar</button></div>`;
        $("[data-no]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
        return;
      }
      const price = GX.billing.price || (preview ? PREVIEW_PRICE : "");
      el.innerHTML = `<div class="sheet-grab"></div>
        <div class="shop-head"><div class="shop-ico">🌟</div><div class="shop-title">CalcuMaster Completo</div>
        <div class="shop-sub">${price ? `<b class="shop-price">${esc(price)}</b> · pago único` : "Pago único"}</div></div>
        ${msg ? `<div class="gate-msg">${esc(msg)}</div>` : ""}
        <p class="shop-fine">El pago lo procesa Google Play. CalcuMaster no ve ni guarda datos de pago. Si cambias de teléfono, usa «Restaurar compra» en Ajustes.</p>
        ${previewNote}
        <div class="sheet-actions" style="flex-direction:column">
          <button class="btn gold block" data-buy>${price ? `Comprar · ${esc(price)}` : "Comprar"}</button>
          <button class="btn ghost block" data-no>Cancelar</button>
        </div>`;
      $("[data-no]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
      $("[data-buy]", el).onclick = async () => {
        GX.sfx("tap");
        el.innerHTML = `<div class="sheet-grab"></div><div class="shop-head"><div class="shop-ico spin">⏳</div><div class="shop-title">Un momento…</div>
          <div class="shop-sub">${preview ? "Simulando la compra" : "Abriendo Google Play"}</div></div>`;
        const r = await GX.billing.buy();
        if (r.ok) { GX.sheet.close(); unlocked(); }
        else if (r.cancelled) confirmStep("La compra se canceló. No se cobró nada.");
        else if (r.pending) confirmStep("Tu pago quedó pendiente. Cuando Google Play lo confirme, se desbloqueará solo; si no, abre Ajustes y toca «Restaurar compra».");
        else confirmStep("No se pudo completar la compra. Inténtalo otra vez.");
      };
    };

    intro();
  };

  /* ---------- Privacidad ---------- */
  GX.openPrivacy = () => {
    const el = GX.sheet.open(`
      <div class="shop-head"><div class="shop-ico">🔒</div><div class="shop-title">Privacidad</div>
      <div class="shop-sub">Tus datos se quedan en tu teléfono</div></div>
      <div class="priv">
        <p><b>CalcuMaster funciona sin internet</b> y no tiene cuentas, chats ni enlaces externos.</p>
        <p><b>No recopilamos ni compartimos datos personales.</b> Tus puntos, récords y medallas se guardan solo en este dispositivo y se borran al desinstalar la app o con «Borrar progreso».</p>
        <p><b>No hay anuncios</b> ni herramientas de estadísticas o de seguimiento de terceros.</p>
        <p>La compra opcional de «CalcuMaster Completo» la procesa Google Play; CalcuMaster no ve ni guarda datos de pago.</p>
        <p class="priv-fine">La política de privacidad completa está en la ficha de CalcuMaster en Google Play.</p>
      </div>
      <div class="sheet-actions"><button class="btn ghost block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
  };

  // Al abrir la app: ver si ya es dueño (solo dentro de la app de Android)
  setTimeout(() => { GX.billing.init().then(() => { if (GX.isPremium() && GX.current === "home") GX.renderHome(); }).catch(() => {}); }, 1500);
})();
