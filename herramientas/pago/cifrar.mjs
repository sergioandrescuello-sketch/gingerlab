#!/usr/bin/env node
/* =========================================================
   Cifra el contenido de pago de un juego para la versión web.

   Uso:
     node herramientas/pago/cifrar.mjs --claves /ruta/privada/claves.json \
          --juego biomaster --fuente /ruta/al/www/completo

   · claves.json es PRIVADO (nunca va al repositorio).
   · --fuente es la carpeta www del juego completo (la del zip de Android).
   · Escribe jugar/<juego>/pro/: clave.bin (testigo), lista.json y los
     archivos cifrados. Volver a correrlo cada vez que cambie el juego.
   ========================================================= */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
vm.runInThisContext(fs.readFileSync(path.join(RAIZ, "jugar/comun/pago-cripto.js"), "utf8"));
const C = globalThis.GGCRIPTO;

// Qué archivos de cada juego son de pago. «billetes/*» = todo billete que no esté ya en la versión gratis.
const PAGO = {
  biomaster: ["js/data-w3.js", "js/data-w4.js", "js/data-w5.js", "js/data-w6.js", "js/data-w8.js"], // sin data-w7 («Crecer y cambiar»)
  geometrica: ["js/fam-polygons.js", "js/fam-areas.js", "js/fam-pyth.js", "js/fam-circles.js", "js/theorems.js"],
  geomaster: ["js/data-banknotes.js", "billetes/*"],
  quimimaster: [],
  calcumaster: [],
};
const TIPOS = { ".js": "text/javascript; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".json": "application/json" };

const arg = (n) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : null; };
const claves = JSON.parse(fs.readFileSync(arg("claves"), "utf8"));
const juego = arg("juego");
const fuente = arg("fuente");
if (!PAGO[juego] || !claves.juegos[juego]) throw new Error("Juego desconocido: " + juego);
if (PAGO[juego].length && !fuente) throw new Error("Falta --fuente");

const destino = path.join(RAIZ, "jugar", juego);
const pro = path.join(destino, "pro");
fs.rmSync(pro, { recursive: true, force: true });
fs.mkdirSync(pro, { recursive: true });

const key = await C.llave(juego, claves.juegos[juego].secreto, ["encrypt"]);
fs.writeFileSync(path.join(pro, "clave.bin"), await C.cerrar(key, new TextEncoder().encode(C.TESTIGO(juego))));

const rutas = [];
for (const p of PAGO[juego]) {
  if (p.endsWith("/*")) {
    const dir = p.slice(0, -2);
    for (const f of fs.readdirSync(path.join(fuente, dir)).sort()) {
      if (!fs.existsSync(path.join(destino, dir, f))) rutas.push(`${dir}/${f}`);
    }
  } else rutas.push(p);
}

const lista = { version: Date.now(), archivos: {} };
for (const r of rutas) {
  const datos = fs.readFileSync(path.join(fuente, r));
  const nombre = crypto.createHash("sha256").update(juego + "|" + r).digest("hex").slice(0, 16) + ".bin";
  fs.writeFileSync(path.join(pro, nombre), await C.cerrar(key, datos));
  lista.archivos[r] = { f: nombre, t: TIPOS[path.extname(r)] || "application/octet-stream" };
}
fs.writeFileSync(path.join(pro, "lista.json"), JSON.stringify(lista, null, 1) + "\n");
console.log(`${juego}: ${rutas.length} archivos cifrados en jugar/${juego}/pro/`);
