/* =========================================================
   Gin/Ger Lab · servicio de pago automático (Cloudflare Worker)

   GET /pagar?juego=biomaster
       Crea el cobro en Mercado Pago (US$2 convertidos a pesos) y manda
       a la persona a pagar. Al terminar, Mercado Pago la devuelve a
       https://www.gingerlab.cl/jugar/<juego>/?pago=...&payment_id=...
   GET /codigo?juego=biomaster&payment_id=123
       Revisa con Mercado Pago que ese pago esté aprobado y sea de ese
       juego, y devuelve el código de desbloqueo { codigo }.
       El mismo pago siempre da el mismo código.

   Secretos (Cloudflare → Worker → Settings → Variables and Secrets):
     MP_ACCESS_TOKEN  Access Token de producción de Mercado Pago
     CLAVES           el contenido completo de claves.json (privado)
   Variables opcionales:
     PRECIO_USD (2) · PRECIO_CLP_RESPALDO (1990) · MINIMO_CLP (1500)
     SITIO (https://www.gingerlab.cl)
   ========================================================= */
const ABC = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const PREFIJO = { biomaster: "BIO", geomaster: "GEO", geometrica: "GMT", quimimaster: "QUI", calcumaster: "CAL" };
const NOMBRE = { biomaster: "BioMaster", geomaster: "GeoMaster", geometrica: "GeoMétrica", quimimaster: "QuimiMaster", calcumaster: "CalcuMaster" };
const te = new TextEncoder();

async function mezclar(prefijo, serie, doce) {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", te.encode(`gl1|${prefijo}|${serie}`)));
  return [...doce].map((c, i) => ABC[ABC.indexOf(c) ^ (h[i] & 31)]).join("");
}
async function serieDePago(secreto, paymentId) {
  const k = await crypto.subtle.importKey("raw", te.encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const s = new Uint8Array(await crypto.subtle.sign("HMAC", k, te.encode(`mp|${paymentId}`)));
  return [...s.slice(0, 4)].map((b) => ABC[b & 31]).join("");
}
async function codigoPara(juego, secreto, paymentId) {
  const p = PREFIJO[juego], serie = await serieDePago(secreto, paymentId);
  const c = await mezclar(p, serie, secreto);
  return `${p}-${serie}-${c.slice(0, 4)}-${c.slice(4, 8)}-${c.slice(8)}`;
}

// Valor del dólar en pesos (mindicador.cl), con respaldo fijo si no responde
async function precioCLP(env) {
  const usd = Number(env.PRECIO_USD || 2);
  try {
    const r = await fetch("https://mindicador.cl/api/dolar", { cf: { cacheTtl: 21600, cacheEverything: true } });
    const d = await r.json();
    const v = d && d.serie && d.serie[0] && Number(d.serie[0].valor);
    if (v > 300 && v < 3000) return Math.ceil((usd * v) / 10) * 10;
  } catch (e) {}
  return Number(env.PRECIO_CLP_RESPALDO || 1990);
}

function json(obj, status, origin) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": origin, "Cache-Control": "no-store" } });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const SITIO = env.SITIO || "https://www.gingerlab.cl";
    const reqOrigin = req.headers.get("Origin") || "";
    const origin = reqOrigin.startsWith("http://localhost") ? reqOrigin : SITIO;
    const juego = url.searchParams.get("juego");
    if (!PREFIJO[juego]) return json({ error: "juego" }, 400, origin);
    const claves = JSON.parse(env.CLAVES || "{}");
    const secreto = claves.juegos && claves.juegos[juego] && claves.juegos[juego].secreto;
    if (!secreto || !env.MP_ACCESS_TOKEN) return json({ error: "config" }, 500, origin);
    const MP = { Authorization: `Bearer ${env.MP_ACCESS_TOKEN}`, "Content-Type": "application/json" };

    if (url.pathname === "/pagar") {
      const vuelta = `${SITIO}/jugar/${juego}/`;
      const pref = {
        items: [{ id: juego, title: `${NOMBRE[juego]} Completo (Gin/Ger Lab)`, description: "Desbloqueo de la versión completa en www.gingerlab.cl", quantity: 1, currency_id: "CLP", unit_price: await precioCLP(env) }],
        external_reference: juego,
        back_urls: { success: vuelta, pending: vuelta, failure: vuelta },
        auto_return: "approved",
        statement_descriptor: "GINGERLAB",
      };
      const r = await fetch("https://api.mercadopago.com/checkout/preferences", { method: "POST", headers: MP, body: JSON.stringify(pref) });
      const d = await r.json();
      if (!r.ok || !d.init_point) return json({ error: "mp", detalle: d.message || r.status }, 502, origin);
      return Response.redirect(d.init_point, 302);
    }

    if (url.pathname === "/codigo") {
      const id = url.searchParams.get("payment_id") || "";
      if (!/^\d{5,20}$/.test(id)) return json({ error: "pago" }, 400, origin);
      const r = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, { headers: MP });
      if (!r.ok) return json({ error: "no_encontrado" }, 404, origin);
      const p = await r.json();
      if (p.external_reference !== juego) return json({ error: "otro_juego" }, 400, origin);
      if (p.status !== "approved") return json({ error: "no_aprobado", estado: p.status }, 402, origin);
      if (Number(p.transaction_amount) < Number(env.MINIMO_CLP || 1500)) return json({ error: "monto" }, 402, origin);
      return json({ codigo: await codigoPara(juego, secreto, id) }, 200, origin);
    }
    return json({ error: "ruta" }, 404, origin);
  },
};
