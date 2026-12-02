# Servicio de pago automático (Cloudflare Worker)

Hace que el desbloqueo sea automático: crea el cobro en Mercado Pago y, cuando la persona vuelve, confirma el pago y le entrega su código. No guarda datos.

## Subirlo (una sola vez)

1. Crea una cuenta gratis en https://dash.cloudflare.com/sign-up.
2. Ve a **Workers & Pages → Create → Create Worker** y ponle el nombre `gingerlab-pago`. Toca **Deploy**.
3. Toca **Edit code**, borra todo, pega el contenido de `worker.js` y toca **Deploy**.
4. En **Settings → Variables and Secrets**, agrega dos secretos (tipo *Secret*):
   - `MP_ACCESS_TOKEN`: tu Access Token **de producción** de Mercado Pago (Tu negocio → Configuración → Credenciales).
   - `CLAVES`: el contenido completo del archivo privado `claves.json`.
5. Copia la dirección del Worker (algo como `https://gingerlab-pago.TU-NOMBRE.workers.dev`) y escríbela en `jugar/comun/pago.js`, en `CONFIG.servicio`.

## Variables opcionales

- `PRECIO_USD` (2): precio en dólares. Se convierte a pesos con el valor del dólar de mindicador.cl.
- `PRECIO_CLP_RESPALDO` (1990): precio en pesos si mindicador.cl no responde.
- `MINIMO_CLP` (1500): un pago menor que esto no se acepta.
