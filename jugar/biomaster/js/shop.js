/* =========================================================
   BioMaster · tienda: compra única «BioMaster Completo», barrera para adultos y privacidad

   Reglas que sigue (Google Play · Familias):
   · Sin anuncios, sin cuentas, sin rastreo y sin datos personales.
   · La oferta de compra NUNCA interrumpe una partida: solo aparece si la persona toca un candado
     o entra a Ajustes. Sin cuentas regresivas, sin presión, siempre con «Ahora no».
   · Antes de ver el precio hay una barrera para adultos.
   · El pago lo procesa Google Play (plugin de facturación); aquí solo se guarda «premium: sí/no».
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  /* ---------- Facturación ---------- */
  // ID del producto en Google Play Console: «Producto integrado en la aplicación», NO consumible.
  const PRODUCT_ID = "biomaster_full";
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
    GX.toast({ icon: "🌟", title: "¡Mundos desbloqueados!", sub: "Gracias por apoyar BioMaster", ms: 3200 });
    if (GX.current === "home") GX.renderHome();
    if (GX.current === "notebook") GX.renderNotebook();
    if (GX.current === "settings") GX.renderSettings();
    if (GX.current === "medals") GX.renderMedals();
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

  /* ---------- Barrera para adultos ---------- */
  const UN = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
  const DE = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  const CE = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
  GX.numWords = (n) => { // 100..999 en palabras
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
        el.scrollTop = 0;
        el.innerHTML = `<div class="sheet-grab"></div>
          <div class="shop-head"><div class="shop-ico">🔒</div><div class="shop-title">Solo para adultos</div>
          <div class="shop-sub">Escribe este número con cifras para continuar</div></div>
          <div class="gate-num">${esc(GX.numWords(target))}</div>
          <div class="gate-boxes">${[0, 1, 2].map((i) => `<span class="${typed[i] ? "on" : ""}">${typed[i] || ""}</span>`).join("")}</div>
          <div class="gate-msg">${esc(msg)}</div>
          <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-k="${n}">${n}</button>`).join("")}
            <button data-k="del" aria-label="Borrar">⌫</button><button data-k="0">0</button><button data-k="ok" class="ok" aria-label="Aceptar">✔</button></div>
          <div class="sheet-actions"><button class="btn ghost block" data-gate-cancel>Cancelar</button></div>`;
        $$("[data-k]", el).forEach((b) => b.addEventListener("click", () => {
          GX.sfx("tap");
          const k = b.dataset.k;
          if (k === "del") typed = typed.slice(0, -1);
          else if (k === "ok") {
            if (typed.length < 3) return draw("Faltan cifras");
            if (+typed === target) return resolve(true);
            GX.sfx("bad");
            newTarget();
            return draw("Ese no era. Prueba con este otro:");
          } else if (typed.length < 3) typed += k;
          draw();
        }));
        $("[data-gate-cancel]", el).onclick = () => { GX.sfx("tap"); resolve(false); };
      };
      draw();
    });
  }

  /* ---------- Mundo «Crecer y cambiar»: lo activa una persona adulta ---------- */
  GX.openAdultWorld = (w, { fromSettings = false } = {}) => {
    const W = GX.worldById[w];
    const el = GX.sheet.open("", { dismissable: true });
    const intro = () => {
      el.scrollTop = 0;
      el.innerHTML = `<div class="sheet-grab"></div>
        <div class="shop-head"><div class="shop-ico">${W.emoji}</div><div class="shop-title">${esc(W.name)}</div>
        <div class="shop-sub">Pubertad y sistema reproductor</div></div>
        <div class="priv">
          <p>Este mundo explica con lenguaje científico y dibujos esquemáticos los cambios de la pubertad, el sistema reproductor y las infecciones de transmisión sexual (ITS), tal como lo piden las Bases Curriculares de Ciencias Naturales desde 5.º básico.</p>
          <p><b>Lo activa una persona adulta</b> (madre, padre, tutor o docente), que decide si la niña o el niño lo juega. Se puede desactivar en Ajustes.</p>
        </div>
        <div class="sheet-actions" style="flex-direction:column">
          <button class="btn green block" data-go>Soy una persona adulta</button>
          <button class="btn ghost block" data-no>Ahora no</button>
        </div>`;
      $("[data-no]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
      $("[data-go]", el).onclick = async () => {
        GX.sfx("tap");
        const ok = await parentGate(el);
        if (!ok) return intro();
        GX.setAdult7(true);
        GX.sheet.close();
        GX.sfx("win");
        GX.toast({ icon: "👪", title: "Mundo activado", sub: "Puedes desactivarlo en Ajustes", ms: 2400 });
        if (fromSettings) { if (GX.current === "settings") GX.renderSettings(); } else { GX.renderHome(); setTimeout(() => GX.enterWorld(w), 350); }
      };
    };
    intro();
  };

  /* ---------- Mundo de pago: probar o desbloquear ---------- */
  GX.SAMPLE_N = 3;
  GX.openWorldLock = (w) => {
    const W = GX.worldById[w];
    const used = !!GX.state.sampled[w];
    const paid = GX.WORLDS.filter((x) => !GX.worldOpen(x.id));
    const el = GX.sheet.open(`
      <div class="shop-head"><div class="shop-ico">${W.emoji}</div><div class="shop-title">${esc(W.name)}</div>
      <div class="shop-sub">${esc(W.desc)}<br>Es parte de <b>BioMaster Completo</b></div></div>
      <div class="lock-worlds">${paid.map((x) => `<span class="${x.id === w ? "on" : ""}">${x.emoji}<b>${esc(x.name)}</b></span>`).join("")}</div>
      <div class="sheet-actions" style="flex-direction:column">
        ${used ? "" : `<button class="btn green block" data-try>▶ Probar ${GX.SAMPLE_N} retos gratis</button>`}
        <button class="btn gold block" data-unlock>🔓 Ver BioMaster Completo</button>
        <button class="btn ghost block" data-close>Ahora no</button>
      </div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
    const t = $("[data-try]", el);
    if (t) t.onclick = () => { GX.sfx("tap"); GX.sheet.close(); GX.startWorld(w, { sample: true }); };
    $("[data-unlock]", el).onclick = () => { GX.sfx("tap"); GX.openPaywall({ from: "world" }); };
  };

  const listaY = (a) => (a.length > 1 ? a.slice(0, -1).join(", ") + " y " + a[a.length - 1] : a.join(""));

  /* ---------- Oferta «BioMaster Completo» ---------- */
  GX.openPaywall = ({ from = "" } = {}) => {
    if (GX.isPremium()) return;
    const el = GX.sheet.open("", { dismissable: true });
    const paid = GX.WORLDS.filter((x) => !GX.worldOpen(x.id));
    const nFichas = Object.values(GX.FICHAS).filter((f) => !GX.fichaOpen(f)).length;
    const preview = GX.billing.isPreview();
    const previewNote = preview ? `<div class="shop-preview">👀 Vista previa: aquí la compra es simulada</div>` : "";

    const intro = () => {
      el.scrollTop = 0;
      el.innerHTML = `<div class="sheet-grab"></div>
        <div class="shop-head"><div class="shop-ico">🌟</div><div class="shop-title">BioMaster Completo</div>
        <div class="shop-sub">Pago único · Sin suscripción · Sin anuncios</div></div>
        <ul class="shop-list">
          <li><i class="worlds">${paid.map((x) => `<span>${x.emoji}</span>`).join("")}</i><span><b>${paid.length} mundos más</b>: ${paid.map((x) => esc(x.name)).join(", ")}<br><small>Gratis en tu curso: ${listaY(GX.WORLDS.filter((x) => GX.worldOpen(x.id)).map((x) => esc(x.name)))}</small></span></li>
          <li><i>🧩</i><span>Cientos de retos con <b>dibujos para tocar</b>, ordenar, clasificar y relacionar</span></li>
          <li><i>📒</i><span><b>${nFichas} fichas</b> más para tu cuaderno y medallas grandes</span></li>
        </ul>
        <div class="shop-kids">👨‍👩‍👧 Niñas y niños: ¡pídanle ayuda a una persona adulta!</div>
        ${previewNote}
        <div class="sheet-actions" style="flex-direction:column">
          <button class="btn gold block" data-go>Continuar (adultos)</button>
          <button class="btn ghost block" data-no>Ahora no</button>
        </div>`;
      $("[data-no]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
      $("[data-go]", el).onclick = async () => {
        GX.sfx("tap");
        const ok = await parentGate(el);
        if (ok) confirmStep(); else intro();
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
        <div class="shop-head"><div class="shop-ico">🌟</div><div class="shop-title">BioMaster Completo</div>
        <div class="shop-sub">${price ? `<b class="shop-price">${esc(price)}</b> · pago único` : "Pago único"}</div></div>
        ${msg ? `<div class="gate-msg">${esc(msg)}</div>` : ""}
        <p class="shop-fine">El pago lo procesa Google Play. BioMaster no ve ni guarda datos de pago. Si cambias de teléfono, usa «Restaurar compra» en Ajustes.</p>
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
      <div class="shop-sub">Para madres, padres, docentes y todas las personas que juegan</div></div>
      <div class="priv">
        <p><b>BioMaster funciona sin internet</b> y no tiene cuentas, chats ni enlaces externos.</p>
        <p><b>No recopilamos ni compartimos datos personales.</b> Tus estrellas, fichas y medallas se guardan solo en este dispositivo y se borran al desinstalar la app o con «Borrar progreso».</p>
        <p><b>No hay anuncios</b> ni herramientas de estadísticas o de seguimiento de terceros.</p>
        <p>La compra opcional de «BioMaster Completo» la procesa Google Play; BioMaster no ve ni guarda datos de pago.</p>
        <p class="priv-fine">La política de privacidad completa está en la ficha de BioMaster en Google Play.</p>
      </div>
      <div class="sheet-actions"><button class="btn ghost block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
  };

  // Al abrir la app: ver si ya es dueño (solo dentro de la app de Android)
  setTimeout(() => { GX.billing.init().then(() => { if (GX.isPremium() && GX.current === "home") GX.renderHome(); }).catch(() => {}); }, 1500);
})();
