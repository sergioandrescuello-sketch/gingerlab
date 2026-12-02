/* =========================================================
   Gin/Ger Lab · service worker de la versión completa
   Solo trabaja en /jugar/. Si un juego está desbloqueado en este
   navegador, entrega descifrados los archivos de pago que pide el
   juego (por ejemplo js/data-w3.js o billetes/ao.webp). Todo lo demás
   pasa directo a internet, sin guardar copias.
   ========================================================= */
importScripts("comun/pago-cripto.js");

const C = self.GGCRIPTO;
const BASE = new URL("./", self.registration.scope).pathname; // …/jugar/
const listas = {};

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

function lista(juego) {
  if (!listas[juego]) {
    listas[juego] = fetch(`${BASE}${juego}/pro/lista.json`, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => { delete listas[juego]; return {}; });
  }
  return listas[juego];
}

async function servir(req, juego, ruta) {
  try {
    const codigo = await C.dbGet(juego);
    if (!codigo) return fetch(req);
    const L = await lista(juego);
    const it = L.archivos && L.archivos[ruta];
    if (!it) return fetch(req);
    const [key, r] = await Promise.all([C.llaveDeCodigo(juego, codigo), fetch(`${BASE}${juego}/pro/${it.f}?v=${L.version || 1}`)]);
    if (!r.ok) throw new Error("sin archivo");
    const plano = await C.abrir(key, await r.arrayBuffer());
    return new Response(plano, { status: 200, headers: { "Content-Type": it.t, "Cache-Control": "no-store" } });
  } catch (err) {
    return fetch(req);
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(BASE)) return;
  const resto = u.pathname.slice(BASE.length); // juego/ruta
  const m = /^([a-z]+)\/((?:js|billetes)\/[^/]+)$/.exec(resto);
  if (!m) return;
  e.respondWith(servir(req, m[1], m[2]));
});
