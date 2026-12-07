#!/usr/bin/env node
/* =========================================================
   Arma la versión web de BioMaster (jugar/biomaster/) desde la carpeta www
   del juego completo (la del zip de Android).

   Uso:
     node herramientas/pago/biomaster-web.mjs --fuente /ruta/al/www/completo
     node herramientas/pago/cifrar.mjs --claves /ruta/privada/claves.json --juego biomaster --fuente /ruta/al/www/completo

   Qué hace:
   · Copia css, img, fonts y js, menos los datos de pago (js/data-w3.js … data-w8.js),
     que solo viajan cifrados en pro/ (los cifra cifrar.mjs).
   · Genera js/data-libre.js: lo gratis de cada curso que está dentro de esos archivos
     (hoy, Comer y digerir en 5°–6° y Defensas y microbios en 7°–8°, según «freeLv» en
     data-core.js). Se carga solo cuando el juego NO está desbloqueado.
   · En la web no va el mundo «Crecer y cambiar» (pubertad y reproducción) ni sus láminas.
   · Conserva index.html y js/web-gratis.js de la web (SEO, GoatCounter y pago).
   ========================================================= */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const arg = (n) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : null; };
const fuente = arg("fuente");
if (!fuente || !fs.existsSync(path.join(fuente, "js/data-core.js"))) throw new Error("Falta --fuente (carpeta www completa de BioMaster)");
const destino = path.join(RAIZ, "jugar/biomaster");

const PAGO = ["data-w3.js", "data-w4.js", "data-w5.js", "data-w6.js", "data-w7.js", "data-w8.js"];
const PROPIOS_WEB = ["web-gratis.js"]; // existen solo en la web: no se tocan

// 1) Copiar archivos
for (const dir of ["css", "img", "fonts"]) fs.cpSync(path.join(fuente, dir), path.join(destino, dir), { recursive: true });
fs.copyFileSync(path.join(fuente, "LICENSES.txt"), path.join(destino, "LICENSES.txt"));
const jsDest = path.join(destino, "js");
for (const f of fs.readdirSync(jsDest)) if (!PROPIOS_WEB.includes(f)) fs.rmSync(path.join(jsDest, f));
for (const f of fs.readdirSync(path.join(fuente, "js"))) {
  if (PAGO.includes(f) || PROPIOS_WEB.includes(f)) continue;
  let txt = fs.readFileSync(path.join(fuente, "js", f), "utf8");
  if (f === "data-core.js") {
    // sin el mundo 7 en la web
    const antes = txt.length;
    txt = txt.replace(/\n {4}\{ id: 7, key: "crecer"[^\n]*/, "");
    if (txt.length === antes) throw new Error("No encontré el mundo 7 en data-core.js");
  }
  if (f === "scenes-c.js") {
    // sin las láminas del sistema reproductor en la web
    const a = txt.indexOf("  /* ---------- Sistema reproductor femenino");
    const b = txt.indexOf("  /* ---------- Células");
    if (a < 0 || b < a) throw new Error("No encontré las láminas del sistema reproductor en scenes-c.js");
    txt = txt.slice(0, a) + txt.slice(b);
  }
  fs.writeFileSync(path.join(jsDest, f), txt);
}

// 2) Lo gratis que está dentro de los archivos de pago → js/data-libre.js
const ctx = { console };
ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ["rng.js", "data-core.js", "data-w12.js", ...PAGO.filter((x) => x !== "data-w7.js")]) {
  vm.runInContext(fs.readFileSync(path.join(fuente, "js", f), "utf8"), ctx, { filename: f });
}
const GX = ctx.GX;
const pares = GX.WORLDS.filter((w) => !w.free && (w.freeLv || []).length && w.id !== 7).flatMap((w) => w.freeLv.map((lv) => [w.id, lv]));
const fichas = Object.values(GX.FICHAS).filter((f) => pares.some(([w, lv]) => f.w === w && f.lvs.includes(lv)));
const items = GX.ITEMS.filter((it) => pares.some(([w, lv]) => it.w === w && it.lv === lv));
const js = `/* =========================================================
   BioMaster · lo gratis de cada curso que vive en los mundos de pago (generado; no editar a mano)
   Lo arma herramientas/pago/biomaster-web.mjs desde el juego completo.
   ${pares.map(([w, lv]) => `${GX.worldById[w].name} · ${GX.LEVELS[lv].courses}`).join(" | ")}
   Solo se carga cuando el juego no está desbloqueado (con el código se cargan los archivos completos).
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const FICHAS = ${JSON.stringify(fichas)};
  for (const f of FICHAS) if (!GX.FICHAS[f.id]) GX.FICHAS[f.id] = f;
  GX.ITEMS.push(...${JSON.stringify(items)});
})();
`;
fs.writeFileSync(path.join(jsDest, "data-libre.js"), js);
console.log(`data-libre.js: ${fichas.length} fichas y ${items.length} retos (${pares.map((p) => p.join("·")).join(", ")})`);
