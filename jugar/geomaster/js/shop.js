/* =========================================================
   GeoMaster · tienda: compra única "GeoMaster Completo", barrera para adultos y privacidad

   Reglas que sigue (Google Play · Familias):
   · Sin anuncios, sin cuentas, sin rastreo y sin datos personales.
   · La oferta de compra NUNCA interrumpe una partida: solo aparece si la persona toca un candado
     o entra a Ajustes. Sin cuentas regresivas, sin presión, siempre con "Ahora no".
   · Antes de ver el precio hay una barrera para adultos.
   · El pago lo procesa Google Play (plugin de facturación); aquí solo se guarda "premium: sí/no".
   ========================================================= */
(function () {
  "use strict";
  const GM = window.GM;
  const { $, $$, h, esc } = GM;

  /* ---------- Facturación ---------- */
  // ID del producto en Google Play Console: "Producto integrado en la aplicación", NO consumible.
  const PRODUCT_ID = "geomaster_full";
  const INAPP = "inapp"; // PURCHASE_TYPE.INAPP de @capgo/native-purchases
  const PREVIEW_PRICE = "US$ 2,99";

  const cap = () => { try { return window.Capacitor || null; } catch (e) { return null; } };
  const onNative = () => { const C = cap(); return !!(C && C.isNativePlatform && C.isNativePlatform()); };
  const plugin = () => GM.nativePlugin("NativePurchases");
  const isOwned = (p) => p && p.productIdentifier === PRODUCT_ID && (p.purchaseState === "PURCHASED" || p.purchaseState === "1" || p.purchaseState === 1 || p.purchaseState === undefined);

  GM.billing = {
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
      await this.restore({ silent: true });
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
        if (list.some(isOwned)) { if (!GM.isPremium()) GM.setPremium(true); return true; }
        return false;
      } catch (e) { return null; }
    },

    // Abre la compra de Google Play. { ok, cancelled, error }
    async buy() {
      if (this.isPreview()) { // solo en el navegador
        await GM.sleep(700);
        GM.setPremium(true);
        return { ok: true };
      }
      const P = plugin();
      if (!P) return { ok: false, error: "no-plugin" };
      try {
        await P.purchaseProduct({ productIdentifier: PRODUCT_ID, productType: INAPP });
      } catch (e) {
        const msg = String((e && (e.message || e.code)) || e);
        if (/cancel/i.test(msg)) return { ok: false, cancelled: true };
        const owned = await this.restore();
        return owned ? { ok: true } : { ok: false, error: msg };
      }
      const owned = await this.restore();
      if (!owned) GM.setPremium(true); // la compra terminó sin error: se concede
      return { ok: true };
    },
  };

  // Al comprar: refrescar pantallas y celebrar
  function unlocked() {
    GM.sfx("win");
    GM.celebrate();
    GM.toast({ icon: "🌍", title: "¡Mundo desbloqueado!", sub: "Gracias por apoyar GeoMaster", ms: 3200 });
    if (GM.current === "home") GM.renderHome();
    if (GM.current === "passport") GM.renderPassport();
    if (GM.current === "settings") GM.renderSettings();
  }

  GM.restorePurchase = async () => {
    if (GM.billing.isPreview()) {
      GM.toast({ icon: "👀", title: "Vista previa", sub: "En la app real busca tu compra en Google Play", ms: 2600 });
      return;
    }
    GM.toast({ icon: "🔄", title: "Buscando tu compra…", ms: 1400 });
    const r = await GM.billing.restore();
    if (r) { unlocked(); return; }
    GM.toast({ icon: r === null ? "📶" : "🔍", title: r === null ? "No pudimos consultar Google Play" : "No encontramos compras", sub: r === null ? "Revisa tu conexión e inténtalo otra vez" : "Se usa la misma cuenta de Google con que compraste", ms: 3200 });
  };

  /* ---------- Barrera para adultos ---------- */
  const UN = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
  const DE = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  const CE = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
  GM.numWords = (n) => { // 100..999 en palabras
    if (n === 100) return "cien";
    const c = Math.floor(n / 100), r = n % 100;
    if (r === 0) return CE[c];
    if (r < 30) return `${CE[c]} ${UN[r]}`;
    const d = Math.floor(r / 10), u = r % 10;
    return `${CE[c]} ${DE[d]}${u ? ` y ${UN[u]}` : ""}`;
  };

  // Resuelve true si la persona escribe bien el número que ve en palabras (hay que saber leer)
  function parentGate(el) {
    return new Promise((resolve) => {
      let target, typed = "";
      const newTarget = () => { target = 200 + Math.floor(Math.random() * 700); typed = ""; };
      newTarget();
      const draw = (msg = "") => {
        el.innerHTML = `<div class="sheet-grab"></div>
          <div class="shop-head"><div class="shop-ico">🔒</div><div class="shop-title">Solo para adultos</div>
          <div class="shop-sub">Escribe este número con cifras para continuar</div></div>
          <div class="gate-num">${esc(GM.numWords(target))}</div>
          <div class="gate-boxes">${[0, 1, 2].map((i) => `<span class="${typed[i] ? "on" : ""}">${typed[i] || ""}</span>`).join("")}</div>
          <div class="gate-msg">${esc(msg)}</div>
          <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-k="${n}">${n}</button>`).join("")}
            <button data-k="del" aria-label="Borrar">⌫</button><button data-k="0">0</button><button data-k="ok" class="ok" aria-label="Aceptar">✔</button></div>
          <div class="sheet-actions"><button class="btn ghost block" data-gate-cancel>Cancelar</button></div>`;
        $$("[data-k]", el).forEach((b) => b.addEventListener("click", () => {
          GM.sfx("tap");
          const k = b.dataset.k;
          if (k === "del") typed = typed.slice(0, -1);
          else if (k === "ok") {
            if (typed.length < 3) return draw("Faltan cifras");
            if (+typed === target) return resolve(true);
            GM.sfx("bad");
            newTarget();
            return draw("Ese no era. Prueba con este otro:");
          } else if (typed.length < 3) typed += k;
          draw();
        }));
        $("[data-gate-cancel]", el).onclick = () => { GM.sfx("tap"); resolve(false); };
      };
      draw();
    });
  }

  /* ---------- Oferta "GeoMaster Completo" ---------- */
  GM.openPaywall = ({ from = "" } = {}) => {
    if (GM.isPremium()) return;
    const el = GM.sheet.open("", { dismissable: true });
    const free = GM.C.filter((c) => GM.FREE_CONT.includes(c.cont)).length;
    const total = GM.C.length;
    const preview = GM.billing.isPreview();
    const previewNote = preview ? `<div class="shop-preview">👀 Vista previa: aquí la compra es simulada</div>` : "";

    const intro = () => {
      el.innerHTML = `<div class="sheet-grab"></div>
        <div class="shop-head"><div class="shop-ico">🌍</div><div class="shop-title">GeoMaster Completo</div>
        <div class="shop-sub">Pago único · Sin suscripción · Sin anuncios</div></div>
        <ul class="shop-list">
          <li><i>🌎</i><span>Los <b>${total} países</b> del mundo<br><small>Gratis juegas con los ${free} de América</small></span></li>
          <li><i>🧩</i><span>Rompecabezas de <b>Europa, África y Asia</b></span></li>
          <li><i>🛂</i><span>Sellos del pasaporte de todo el planeta y sus medallas grandes</span></li>
          <li><i>🔓</i><span>Se paga <b>una sola vez</b> y se recupera en Ajustes</span></li>
        </ul>
        <div class="shop-kids">👨‍👩‍👧 Niñas y niños: ¡pídanle ayuda a una persona adulta!</div>
        ${previewNote}
        <div class="sheet-actions" style="flex-direction:column">
          <button class="btn gold block" data-go>Continuar (adultos)</button>
          <button class="btn ghost block" data-no>Ahora no</button>
        </div>`;
      $("[data-no]", el).onclick = () => { GM.sfx("tap"); GM.sheet.close(); };
      $("[data-go]", el).onclick = async () => {
        GM.sfx("tap");
        const ok = await parentGate(el);
        if (ok) confirmStep(); else intro();
      };
    };

    const confirmStep = (msg = "") => {
      if (!GM.billing.available()) {
        el.innerHTML = `<div class="sheet-grab"></div><div class="shop-head"><div class="shop-ico">😕</div><div class="shop-title">Compra no disponible</div>
          <div class="shop-sub">No pudimos conectar con Google Play en este dispositivo. Inténtalo más tarde.</div></div>
          <div class="sheet-actions"><button class="btn ghost block" data-no>Cerrar</button></div>`;
        $("[data-no]", el).onclick = () => { GM.sfx("tap"); GM.sheet.close(); };
        return;
      }
      const price = GM.billing.price || (preview ? PREVIEW_PRICE : "");
      el.innerHTML = `<div class="sheet-grab"></div>
        <div class="shop-head"><div class="shop-ico">🌍</div><div class="shop-title">GeoMaster Completo</div>
        <div class="shop-sub">${price ? `<b class="shop-price">${esc(price)}</b> · pago único` : "Pago único"}</div></div>
        ${msg ? `<div class="gate-msg">${esc(msg)}</div>` : ""}
        <p class="shop-fine">El pago lo procesa Google Play. GeoMaster no ve ni guarda datos de pago. Si cambias de teléfono, usa «Restaurar compra» en Ajustes.</p>
        ${previewNote}
        <div class="sheet-actions" style="flex-direction:column">
          <button class="btn gold block" data-buy>${price ? `Comprar · ${esc(price)}` : "Comprar"}</button>
          <button class="btn ghost block" data-no>Cancelar</button>
        </div>`;
      $("[data-no]", el).onclick = () => { GM.sfx("tap"); GM.sheet.close(); };
      $("[data-buy]", el).onclick = async () => {
        GM.sfx("tap");
        el.innerHTML = `<div class="sheet-grab"></div><div class="shop-head"><div class="shop-ico spin">⏳</div><div class="shop-title">Un momento…</div>
          <div class="shop-sub">${preview ? "Simulando la compra" : "Abriendo Google Play"}</div></div>`;
        const r = await GM.billing.buy();
        if (r.ok) { GM.sheet.close(); unlocked(); }
        else if (r.cancelled) confirmStep("La compra se canceló. No se cobró nada.");
        else confirmStep("No se pudo completar la compra. Inténtalo otra vez.");
      };
    };

    intro();
  };

  /* ---------- Privacidad ---------- */
  GM.openPrivacy = () => {
    const el = GM.sheet.open(`
      <div class="shop-head"><div class="shop-ico">🔒</div><div class="shop-title">Privacidad</div>
      <div class="shop-sub">Para madres, padres, docentes y todas las personas que juegan</div></div>
      <div class="priv">
        <p><b>GeoMaster funciona sin internet</b> y no tiene cuentas, chats ni enlaces externos.</p>
        <p><b>No recopilamos ni compartimos datos personales.</b> Tus sellos, estrellas y medallas se guardan solo en este dispositivo y se borran al desinstalar la app o con «Borrar progreso».</p>
        <p><b>No hay anuncios</b> ni herramientas de estadísticas o de seguimiento de terceros.</p>
        <p>La compra opcional de «GeoMaster Completo» la procesa Google Play; GeoMaster no ve ni guarda datos de pago.</p>
        <p class="priv-fine">La política de privacidad completa está en la ficha de GeoMaster en Google Play.</p>
      </div>
      <div class="sheet-actions"><button class="btn ghost block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GM.sfx("tap"); GM.sheet.close(); };
  };

  // Al abrir la app: ver si ya es dueño (solo dentro de la app de Android)
  setTimeout(() => { GM.billing.init().then(() => { if (GM.isPremium() && GM.current === "home") GM.renderHome(); }).catch(() => {}); }, 1500);
})();
