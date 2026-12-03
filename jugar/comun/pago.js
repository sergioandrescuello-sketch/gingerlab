/* =========================================================
   Gin/Ger Lab · desbloquear la versión completa en la web
   Se carga en el <head> de cada juego, después de pago-cripto.js:
     <script src="../comun/pago.js" data-juego="biomaster" data-cifrado="si"></script>

   Flujo: botón «Desbloquear» → prueba para personas adultas → link de
   pago de Mercado Pago → Gin/Ger Lab envía el código por correo → la
   persona lo escribe en «Ya tengo un código» → el juego queda completo
   en ese navegador (se guarda en localStorage y en IndexedDB).
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Lo que sergio puede cambiar ---------- */
  const CONFIG = {
    precio: "US$2",
    moneda: "",
    // Aviso bajo el precio en el paso de pago
    cambio: "Pago seguro · desbloqueo al instante",
    correo: "gingerlaboratorios@gmail.com",
    terminos: "../../terminos-compra.html",
    // Dirección del servicio de pago automático (Cloudflare Worker, carpeta servicio-pago/ del repositorio).
    // Vacío = el botón de pago aún no aparece.
    servicio: "https://still-rain-5704.sergio-andres-cuello.workers.dev",
    // Números de serie anulados (por ejemplo, un código que se publicó en internet). Ej.: "BIO-7K2M"
    anulados: [],
  };

  const NOMBRES = { biomaster: "BioMaster", geomaster: "GeoMaster", geometrica: "GeoMétrica", quimimaster: "QuimiMaster", calcumaster: "CalcuMaster" };
  const INCLUYE = {
    biomaster: [
      ["🍎", "<b>5 mundos más</b>: Comer y digerir; Respirar, circular y eliminar; Vida saludable; Defensas y microbios; y De la célula al cuerpo"],
      ["🧩", "Cientos de retos más con <b>dibujos para tocar</b>, ordenar y relacionar"],
      ["📒", "Todas las <b>fichas</b> del cuaderno y las medallas grandes"],
    ],
    geomaster: [
      ["🌎", "<b>Todos los países del mundo</b>, no solo América"],
      ["💵", "<b>Billetes</b> de todos los continentes"],
      ["🧩", "Rompecabezas de <b>Europa, África y Asia</b> y todos los sellos del pasaporte"],
    ],
    geometrica: [
      ["🔷", "<b>4 mundos más</b>: Polígonos, Áreas, Pitágoras y Círculos"],
      ["✏️", "Más problemas con <b>trazos ingeniosos</b>"],
      ["📒", "Todas las <b>fichas</b> de teoremas y las medallas grandes"],
    ],
    quimimaster: [
      ["⛓️", "<b>La Gran Cadena completa</b>: los 118 símbolos y el diploma"],
      ["🔭", "Niveles <b>Explorador</b> y <b>Maestro</b> en los 6 juegos"],
      ["🧩", "Toda la <b>Tabla en blanco</b> y las 118 <b>cartas</b>"],
    ],
    calcumaster: [
      ["🪜", "<b>La Escalera sin límite</b>"],
      ["🧩", "<b>Completa el número</b> y <b>Tablas difíciles</b>"],
      ["⚔️", "<b>Duelo</b> para dos jugadores en un teléfono"],
    ],
  };
  const SOLO_ADULTOS = { calcumaster: true }; // este juego es para personas adultas: no lleva la prueba previa

  const script = document.currentScript;
  const JUEGO = script.dataset.juego;
  const CIFRADO = script.dataset.cifrado === "si";
  const NOMBRE = NOMBRES[JUEGO];
  const C = globalThis.GGCRIPTO;
  const LS = "gl-pago:" + JUEGO;
  const SW_OK = "serviceWorker" in navigator;

  const leerLS = () => { try { return localStorage.getItem(LS); } catch (e) { return null; } };
  const anulado = (cod) => { const c = C.leer(cod); return !c || CONFIG.anulados.includes(`${c.prefijo}-${c.serie}`); };

  let codigo = leerLS();
  if (codigo && anulado(codigo)) { try { localStorage.removeItem(LS); } catch (e) {} C.dbSet(JUEGO, null).catch(() => {}); codigo = null; }

  const controlado = () => !CIFRADO || (SW_OK && !!navigator.serviceWorker.controller);
  const ACTIVO = !!codigo && controlado();

  function registrarSW() {
    return navigator.serviceWorker.register("../sw-pago.js", { scope: "../" }).then(() => navigator.serviceWorker.ready);
  }

  // Tiene código pero el service worker todavía no controla la página: lo prepara y recarga una sola vez
  if (codigo && !ACTIVO && SW_OK) {
    let ya = false; try { ya = sessionStorage.getItem(LS + ":recarga") === "1"; } catch (e) {}
    registrarSW().then(() => C.dbSet(JUEGO, codigo)).then(() => {
      if (!ya) { try { sessionStorage.setItem(LS + ":recarga", "1"); } catch (e) {} location.reload(); }
    }).catch(() => {});
  } else if (ACTIVO && CIFRADO) {
    try { sessionStorage.removeItem(LS + ":recarga"); } catch (e) {}
    C.dbSet(JUEGO, codigo).catch(() => {});
  }

  // Escribe en la página los <script> del contenido de pago (solo si está desbloqueado)
  function cargarPro(rutas) {
    if (!ACTIVO) return;
    rutas.split(/\s+/).filter(Boolean).forEach((r) => document.write(`<script src="${r}"><\/script>`));
  }

  async function verificar(txt) {
    const c = C.leer(txt);
    if (!c) return { ok: false, msg: "Ese código no tiene la forma correcta. Revisa que esté completo: 3 letras y 16 letras o números." };
    if (c.juego !== JUEGO) return { ok: false, msg: `Ese código es de ${NOMBRES[c.juego]}. Ábrelo en ese juego.` };
    if (anulado(c.bonito)) return { ok: false, msg: "Ese código fue anulado. Escríbenos a " + CONFIG.correo };
    if (CIFRADO && !SW_OK) return { ok: false, msg: "Este navegador no permite activar la versión completa (pasa en algunas ventanas de incógnito). Prueba en una ventana normal de Chrome, Safari, Edge o Firefox." };
    try {
      const [key, r] = await Promise.all([C.llaveDeCodigo(JUEGO, c.bonito), fetch("pro/clave.bin", { cache: "no-cache" })]);
      const txt2 = new TextDecoder().decode(await C.abrir(key, await r.arrayBuffer()));
      if (txt2 !== C.TESTIGO(JUEGO)) throw new Error("testigo");
    } catch (e) {
      return { ok: false, msg: "Ese código no es válido. Revisa letra por letra (la O y el 0 dan lo mismo)." };
    }
    return { ok: true, codigo: c.bonito };
  }

  async function activar(cod) {
    try { localStorage.setItem(LS, cod); } catch (e) {}
    if (CIFRADO) { await registrarSW(); }
    if (SW_OK) await C.dbSet(JUEGO, cod).catch(() => {});
    try { sessionStorage.setItem(LS + ":recarga", "1"); } catch (e) {}
  }

  /* ---------- Pantallas (usan la hoja de cada juego) ---------- */
  const css = `
    .gl-code{display:block;width:100%;box-sizing:border-box;margin:10px 0 4px;padding:14px 12px;border-radius:14px;border:2px solid rgba(0,0,0,.18);font:700 19px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;text-align:center;text-transform:uppercase;background:#fff;color:#1d2433}
    .gl-code:focus{outline:3px solid #ffc400;outline-offset:1px}
    .gl-price{font-size:1.5em;font-weight:900}
    .gl-steps{margin:10px 0 4px;padding-left:22px;text-align:left;line-height:1.45}
    .gl-steps li{margin:4px 0}
    .gl-fine{font-size:.86em;opacity:.8;text-align:center;margin:8px 0 0;line-height:1.4}
    .gl-fine a{color:inherit}
    .gl-msg{min-height:1.3em;text-align:center;font-weight:700;color:#c62828;margin:4px 0}
    .gl-ok{color:#1b7f3b}
    .gl-cards{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:2px 0 4px}
    .gl-cards span{font:800 11px/1 system-ui,sans-serif;letter-spacing:.03em;padding:6px 8px;border-radius:6px;border:1.5px solid rgba(0,0,0,.18);background:#fff;color:#1d2433}`;
  function estilos() {
    if (document.getElementById("gl-pago-css")) return;
    const s = document.createElement("style"); s.id = "gl-pago-css"; s.textContent = css; document.head.appendChild(s);
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Prueba para personas adultas: escribir con cifras un número que aparece en palabras
  function pruebaAdulto(NS, el) {
    const $ = (s) => el.querySelector(s);
    const enPalabras = NS.numWords || ((n) => String(n));
    return new Promise((resolve) => {
      let meta, tecleado = "";
      const nueva = () => { meta = 200 + Math.floor(Math.random() * 700); tecleado = ""; };
      nueva();
      const dibujar = (msg = "") => {
        el.scrollTop = 0;
        el.innerHTML = `<div class="sheet-grab"></div>
          <div class="shop-head"><div class="shop-ico">🔒</div><div class="shop-title">Solo para personas adultas</div>
          <div class="shop-sub">Escribe este número con cifras para continuar</div></div>
          <div class="gate-num">${esc(enPalabras(meta))}</div>
          <div class="gate-boxes">${[0, 1, 2].map((i) => `<span class="${tecleado[i] ? "on" : ""}">${tecleado[i] || ""}</span>`).join("")}</div>
          <div class="gate-msg">${esc(msg)}</div>
          <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-k="${n}">${n}</button>`).join("")}
            <button data-k="del" aria-label="Borrar">⌫</button><button data-k="0">0</button><button data-k="ok" class="ok" aria-label="Aceptar">✔</button></div>
          <div class="sheet-actions"><button class="btn ghost block" data-no>Cancelar</button></div>`;
        el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => {
          NS.sfx && NS.sfx("tap");
          const k = b.dataset.k;
          if (k === "del") tecleado = tecleado.slice(0, -1);
          else if (k === "ok") {
            if (tecleado.length < 3) return dibujar("Faltan cifras");
            if (+tecleado === meta) return resolve(true);
            NS.sfx && NS.sfx("bad");
            nueva();
            return dibujar("Ese no era. Prueba con este otro:");
          } else if (tecleado.length < 3) tecleado += k;
          dibujar();
        }));
        $("[data-no]").onclick = () => { NS.sfx && NS.sfx("tap"); resolve(false); };
      };
      dibujar();
    });
  }

  // Hoja principal: qué trae la versión completa, precio y botones
  function oferta(NS, { titulo = "", emoji = "🌟", sub = "" } = {}) {
    estilos();
    const el = NS.sheet.open("", { dismissable: true });
    const tap = () => NS.sfx && NS.sfx("tap");
    const inicio = () => {
      el.scrollTop = 0;
      el.innerHTML = `<div class="sheet-grab"></div>
        <div class="shop-head"><div class="shop-ico">${emoji}</div><div class="shop-title">${titulo || NOMBRE + " Completo"}</div>
        <div class="shop-sub">${sub ? sub + "<br>" : ""}<span class="gl-price">${CONFIG.precio}</span> · pago único · sin suscripción · sin anuncios</div></div>
        <ul class="shop-list">${INCLUYE[JUEGO].map(([i, t]) => `<li><i>${i}</i><span>${t}</span></li>`).join("")}</ul>
        ${SOLO_ADULTOS[JUEGO] ? "" : `<div class="shop-kids">👨‍👩‍👧 Niñas y niños: ¡pídanle ayuda a una persona adulta!</div>`}
        <div class="sheet-actions" style="flex-direction:column">
          <button class="btn gold block" data-comprar>🔓 Desbloquear · ${CONFIG.precio}</button>
          <button class="btn block" data-codigo>Ya tengo un código</button>
          <button class="btn ghost block" data-no>Ahora no</button>
        </div>`;
      el.querySelector("[data-no]").onclick = () => { tap(); NS.sheet.close(); };
      el.querySelector("[data-codigo]").onclick = () => { tap(); pedirCodigo(NS, el); };
      el.querySelector("[data-comprar]").onclick = async () => {
        tap();
        if (!SOLO_ADULTOS[JUEGO]) { const ok = await pruebaAdulto(NS, el); if (!ok) return inicio(); }
        pagar();
      };
    };
    const pagar = () => {
      const link = CONFIG.servicio ? `${CONFIG.servicio}/pagar?juego=${JUEGO}` : "";
      el.scrollTop = 0;
      el.innerHTML = `<div class="sheet-grab"></div>
        <div class="shop-head"><div class="shop-ico">💳</div><div class="shop-title">${NOMBRE} Completo</div>
        <div class="shop-sub"><span class="gl-price">${CONFIG.precio}</span> ${CONFIG.moneda} · pago único${CONFIG.cambio ? `<br><small>${CONFIG.cambio}</small>` : ""}</div></div>
        <ol class="gl-steps">
          <li>Paga de forma segura con <b>tarjeta de crédito o débito</b>.</li>
          <li>Vuelves aquí y <b>el juego se desbloquea al instante</b>.</li>
          <li>Recibes tu <b>código</b> para usarlo también en los otros equipos de tu familia.</li>
        </ol>
        <div class="sheet-actions" style="flex-direction:column">
          ${link ? `<a class="btn gold block" href="${esc(link)}" data-ir style="text-decoration:none;text-align:center">🔒 Pagar ${CONFIG.precio} con tarjeta</a>`
                 : `<div class="gl-msg">El pago en línea estará disponible muy pronto. Mientras, escríbenos a ${CONFIG.correo}.</div>`}
          <div class="gl-cards" aria-label="Tarjetas aceptadas"><span>VISA</span><span>Mastercard</span><span>American Express</span><span>Débito</span></div>
          <button class="btn block" data-codigo>Ya tengo un código</button>
          <button class="btn ghost block" data-no>Volver</button>
        </div>
        <p class="gl-fine">🔒 Pago protegido por Mercado Pago, la plataforma de pagos más usada de Latinoamérica. Gin/Ger Lab nunca ve los datos de tu tarjeta.
          <a href="${CONFIG.terminos}" target="_blank" rel="noopener">Términos de compra</a> · <a href="../../privacidad.html#web" target="_blank" rel="noopener">Privacidad</a></p>`;
      el.querySelector("[data-no]").onclick = () => { tap(); inicio(); };
      el.querySelector("[data-codigo]").onclick = () => { tap(); pedirCodigo(NS, el); };
    };
    inicio();
    return el;
  }

  // Hoja para escribir el código
  function pedirCodigo(NS, el0) {
    estilos();
    const el = el0 || NS.sheet.open("", { dismissable: true });
    const tap = () => NS.sfx && NS.sfx("tap");
    el.scrollTop = 0;
    el.innerHTML = `<div class="sheet-grab"></div>
      <div class="shop-head"><div class="shop-ico">🔑</div><div class="shop-title">Activar ${NOMBRE} Completo</div>
      <div class="shop-sub">Escribe o pega el código que te llegó por correo</div></div>
      <input class="gl-code" data-in type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false"
        placeholder="${C.PREFIJO_POR_JUEGO[JUEGO]}-XXXX-XXXX-XXXX-XXXX" aria-label="Código de desbloqueo" maxlength="40">
      <div class="gl-msg" data-msg role="status"></div>
      <div class="sheet-actions" style="flex-direction:column">
        <button class="btn gold block" data-ok>Activar</button>
        <button class="btn ghost block" data-no>Cancelar</button>
      </div>
      <p class="gl-fine">¿No te llegó? Revisa la carpeta de spam o escríbenos a <a href="mailto:${CONFIG.correo}">${CONFIG.correo}</a>.</p>`;
    const input = el.querySelector("[data-in]"), msg = el.querySelector("[data-msg]"), ok = el.querySelector("[data-ok]");
    setTimeout(() => input.focus(), 250);
    el.querySelector("[data-no]").onclick = () => { tap(); NS.sheet.close(); };
    const enviar = async () => {
      tap();
      ok.disabled = true; msg.className = "gl-msg gl-ok"; msg.textContent = "Revisando…";
      const r = await verificar(input.value);
      if (!r.ok) { ok.disabled = false; msg.className = "gl-msg"; msg.textContent = r.msg; NS.sfx && NS.sfx("bad"); return; }
      msg.textContent = "¡Listo! Abriendo la versión completa…";
      try { await activar(r.codigo); } catch (e) {}
      NS.toast && NS.toast({ icon: "🌟", title: "¡Todo desbloqueado!", sub: "Gracias por apoyar a Gin/Ger Lab", ms: 2000 });
      setTimeout(() => location.reload(), 1200);
    };
    ok.onclick = enviar;
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") enviar(); });
    return el;
  }


  // Vuelta desde Mercado Pago: pide el código al servicio, lo activa y lo muestra
  async function alVolver(NS) {
    const q = new URLSearchParams(location.search);
    let id = q.get("payment_id") || q.get("collection_id");
    if (id === "null") id = "";
    const estado = q.get("status") || q.get("collection_status");
    if (!id && !estado) return;
    const limpia = location.pathname;
    history.replaceState(null, "", limpia);
    if (ACTIVO) return;
    estilos();
    const tap = () => NS.sfx && NS.sfx("tap");
    const hoja = (ico, titulo, texto, botones) => {
      const el = NS.sheet.open(`<div class="shop-head"><div class="shop-ico">${ico}</div><div class="shop-title">${titulo}</div>
        <div class="shop-sub">${texto}</div></div><div class="sheet-actions" style="flex-direction:column">${botones}</div>`, { dismissable: false });
      return el;
    };
    if (!id || estado === "null" || estado === "rejected" || estado === "failure") {
      const el = hoja("😕", "El pago no se completó", "No se cobró nada. Puedes intentarlo otra vez cuando quieras.", `<button class="btn ghost block" data-x>Cerrar</button>`);
      el.querySelector("[data-x]").onclick = () => { tap(); NS.sheet.close(); };
      return;
    }
    const el = hoja("⏳", "Confirmando tu pago…", "Esto toma unos segundos.", "");
    let r = null;
    for (let i = 0; i < 6; i++) {
      try {
        const res = await fetch(`${CONFIG.servicio}/codigo?juego=${JUEGO}&payment_id=${encodeURIComponent(id)}`);
        r = await res.json();
        if (r.codigo || (r.error && r.error !== "no_aprobado" && r.error !== "no_encontrado")) break;
      } catch (e) {}
      await new Promise((ok) => setTimeout(ok, 2500 + i * 1500));
    }
    if (r && r.codigo) {
      const v = await verificar(r.codigo);
      if (v.ok) {
        await activar(v.codigo).catch(() => {});
        el.innerHTML = `<div class="sheet-grab"></div><div class="shop-head"><div class="shop-ico">🌟</div><div class="shop-title">¡Gracias! ${NOMBRE} Completo ya es tuyo</div>
          <div class="shop-sub">Guarda este código para activarlo en otros equipos de tu familia:</div></div>
          <input class="gl-code" readonly value="${esc(v.codigo)}" aria-label="Tu código" onclick="this.select()">
          <div class="sheet-actions" style="flex-direction:column">
            <button class="btn block" data-copiar>Copiar código</button>
            <button class="btn gold block" data-ir>¡A jugar!</button></div>`;
        el.querySelector("[data-copiar]").onclick = () => { tap(); try { navigator.clipboard.writeText(v.codigo); NS.toast && NS.toast({ icon: "📋", title: "Código copiado", ms: 1600 }); } catch (e) {} };
        el.querySelector("[data-ir]").onclick = () => { tap(); location.reload(); };
        return;
      }
    }
    const pendiente = r && r.error === "no_aprobado";
    el.innerHTML = `<div class="sheet-grab"></div><div class="shop-head"><div class="shop-ico">${pendiente ? "🕓" : "😕"}</div>
      <div class="shop-title">${pendiente ? "Tu pago está pendiente" : "No pudimos confirmar tu pago"}</div>
      <div class="shop-sub">${pendiente ? "Algunos pagos tardan unos minutos en confirmarse." : "Puede ser un problema de conexión."} Escríbenos a <b>${CONFIG.correo}</b> con el número de operación <b>${esc(id)}</b> y te enviamos tu código.</div></div>
      <div class="sheet-actions"><button class="btn ghost block" data-x>Cerrar</button></div>`;
    el.querySelector("[data-x]").onclick = () => { tap(); NS.sheet.close(); };
  }

  globalThis.GGPAGO = { JUEGO, NOMBRE, CONFIG, activo: () => ACTIVO, codigo: () => codigo, cargarPro, verificar, oferta, pedirCodigo, alVolver };
})();
