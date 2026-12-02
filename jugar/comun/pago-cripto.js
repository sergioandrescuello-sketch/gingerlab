/* =========================================================
   Gin/Ger Lab · códigos de desbloqueo (parte común)
   La usan la página de cada juego, el service worker (sw-pago.js)
   y las herramientas internas para crear códigos y cifrar archivos.

   Un código se ve así:  BIO-7K2M-Q4XD-9HAT-C3PZ
     · BIO   = juego (BIO, GEO, GMT, QUI, CAL)
     · 7K2M  = número de serie del código (para poder anularlo)
     · resto = la clave del juego, mezclada con el número de serie

   El contenido de pago está cifrado (AES-GCM). Solo un código
   correcto saca la clave que lo abre. No hay servidor: todo pasa
   en el navegador de quien compró.
   ========================================================= */
(function (root) {
  "use strict";
  const ABC = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; // base32 de Crockford (sin I, L, O ni U)
  const JUEGO_POR_PREFIJO = { BIO: "biomaster", GEO: "geomaster", GMT: "geometrica", QUI: "quimimaster", CAL: "calcumaster" };
  const PREFIJO_POR_JUEGO = Object.fromEntries(Object.entries(JUEGO_POR_PREFIJO).map(([p, j]) => [j, p]));
  const ITER = 120000;
  const te = new TextEncoder();
  const subtle = root.crypto.subtle;

  const hex = (n) => ABC.indexOf(n);

  // Limpia lo que la persona escribió: mayúsculas, sin espacios ni guiones, O→0, I/L→1
  function limpiar(txt) {
    const t = String(txt || "").toUpperCase().replace(/[\s\-_.·]/g, "");
    return t.slice(0, 3) + t.slice(3).replace(/O/g, "0").replace(/[IL]/g, "1").replace(/U/g, "V");
  }

  // Devuelve { prefijo, juego, serie, cuerpo, bonito } o null si no tiene la forma de un código
  function leer(txt) {
    const t = limpiar(txt);
    const m = /^([A-Z]{3})([0-9A-Z]{4})([0-9A-Z]{12})$/.exec(t);
    if (!m || !JUEGO_POR_PREFIJO[m[1]]) return null;
    if ([...m[2] + m[3]].some((c) => hex(c) < 0)) return null;
    return { prefijo: m[1], juego: JUEGO_POR_PREFIJO[m[1]], serie: m[2], cuerpo: m[3], bonito: `${m[1]}-${m[2]}-${m[3].slice(0, 4)}-${m[3].slice(4, 8)}-${m[3].slice(8)}` };
  }

  async function mascara(prefijo, serie) {
    const h = new Uint8Array(await subtle.digest("SHA-256", te.encode(`gl1|${prefijo}|${serie}`)));
    return [...h.slice(0, 12)].map((b) => b & 31);
  }

  // cuerpo del código  <->  secreto del juego (12 letras)
  async function mezclar(prefijo, serie, doce) {
    const m = await mascara(prefijo, serie);
    return [...doce].map((c, i) => ABC[hex(c) ^ m[i]]).join("");
  }

  async function secretoDe(codigo) {
    const c = typeof codigo === "string" ? leer(codigo) : codigo;
    if (!c) return null;
    return mezclar(c.prefijo, c.serie, c.cuerpo);
  }

  async function crearCodigo(juego, secreto, serie) {
    const prefijo = PREFIJO_POR_JUEGO[juego];
    const cuerpo = await mezclar(prefijo, serie, secreto);
    return leer(prefijo + serie + cuerpo).bonito;
  }

  async function llave(juego, secreto, usos = ["decrypt"]) {
    const base = await subtle.importKey("raw", te.encode(secreto), "PBKDF2", false, ["deriveKey"]);
    return subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: te.encode(`gingerlab-pago-v1|${juego}`), iterations: ITER },
      base, { name: "AES-GCM", length: 256 }, false, usos);
  }

  // archivo cifrado = 12 bytes de IV + texto cifrado con su sello
  async function abrir(key, buf) {
    const b = new Uint8Array(buf);
    return subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, key, b.slice(12));
  }
  async function cerrar(key, datos) {
    const iv = root.crypto.getRandomValues(new Uint8Array(12));
    const c = new Uint8Array(await subtle.encrypt({ name: "AES-GCM", iv }, key, datos));
    const out = new Uint8Array(12 + c.length); out.set(iv); out.set(c, 12);
    return out;
  }

  const TESTIGO = (juego) => `gingerlab-ok|${juego}`;

  // Memoria compartida para no derivar la llave más de una vez
  const _cache = {};
  async function llaveDeCodigo(juego, codigo) {
    const k = juego + "|" + codigo;
    if (!_cache[k]) _cache[k] = secretoDe(codigo).then((s) => llave(juego, s));
    return _cache[k];
  }

  // Base de datos mínima del navegador, para que el service worker sepa qué juegos están desbloqueados
  const DB = "gl-pago", ST = "codigos";
  function db() {
    return new Promise((res, rej) => {
      const r = root.indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(ST);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function dbGet(juego) {
    const d = await db();
    return new Promise((res) => { const q = d.transaction(ST).objectStore(ST).get(juego); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); });
  }
  async function dbSet(juego, codigo) {
    const d = await db();
    return new Promise((res) => { const t = d.transaction(ST, "readwrite"); if (codigo) t.objectStore(ST).put(codigo, juego); else t.objectStore(ST).delete(juego); t.oncomplete = () => res(true); t.onerror = () => res(false); });
  }

  root.GGCRIPTO = { ABC, JUEGO_POR_PREFIJO, PREFIJO_POR_JUEGO, limpiar, leer, secretoDe, crearCodigo, llave, abrir, cerrar, TESTIGO, llaveDeCodigo, dbGet, dbSet };
})(typeof self !== "undefined" ? self : globalThis);
