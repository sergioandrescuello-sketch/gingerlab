#!/usr/bin/env node
/* =========================================================
   Crea la página PRIVADA para generar códigos de desbloqueo y una
   lista de códigos listos para usar. Nada de esto va al repositorio.

   Uso:
     node herramientas/pago/generador.mjs --claves /ruta/privada/claves.json --salida /ruta/privada/
   ========================================================= */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const CRIPTO = fs.readFileSync(path.join(RAIZ, "jugar/comun/pago-cripto.js"), "utf8");
vm.runInThisContext(CRIPTO);
const C = globalThis.GGCRIPTO;

const arg = (n) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : null; };
const claves = JSON.parse(fs.readFileSync(arg("claves"), "utf8"));
const salida = arg("salida");
const NOMBRES = { biomaster: "BioMaster", geomaster: "GeoMaster", geometrica: "GeoMétrica", quimimaster: "QuimiMaster", calcumaster: "CalcuMaster" };

// Lista de códigos listos: 100 por juego, con número de serie al azar
const filas = ["juego;numero;codigo;vendido_a;fecha"];
for (const j of Object.keys(NOMBRES)) {
  const usados = new Set();
  for (let n = 1; n <= 100; n++) {
    let serie;
    do { serie = [...crypto.randomBytes(4)].map((b) => C.ABC[b & 31]).join(""); } while (usados.has(serie));
    usados.add(serie);
    filas.push(`${NOMBRES[j]};${n};${await C.crearCodigo(j, claves.juegos[j].secreto, serie)};;`);
  }
}
fs.writeFileSync(path.join(salida, "codigos-listos.csv"), "﻿" + filas.join("\n") + "\n");

const secretos = Object.fromEntries(Object.entries(claves.juegos).map(([j, v]) => [j, v.secreto]));
const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Generador de códigos</title>
<style>
:root{color-scheme:light dark;--bg:#f6f3ec;--card:#fff;--ink:#1d2433;--muted:#5d6675;--acc:#0b7a80;--line:#ddd6c8}
@media (prefers-color-scheme:dark){:root{--bg:#12161d;--card:#1b212b;--ink:#e8edf3;--muted:#9aa6b5;--acc:#4fd1d6;--line:#2c3542}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:760px;margin:0 auto;padding:24px 16px 60px}h1{margin:0 0 4px;font-size:1.7rem}.warn{color:#c62828;font-weight:700}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;margin:16px 0}
label{display:block;font-weight:700;margin:10px 0 4px}select,input,textarea{width:100%;font:inherit;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
textarea{min-height:230px}button{font:inherit;font-weight:700;padding:10px 16px;border-radius:10px;border:0;background:var(--acc);color:#fff;cursor:pointer;margin:10px 8px 0 0}
button.sec{background:transparent;color:var(--acc);border:2px solid var(--acc)}.code{font:700 1.5rem ui-monospace,Menlo,Consolas,monospace;letter-spacing:.05em;margin:10px 0;word-break:break-all}
table{width:100%;border-collapse:collapse;font-size:.9rem}td,th{border-bottom:1px solid var(--line);padding:6px 4px;text-align:left}td.c{font-family:ui-monospace,Menlo,Consolas,monospace}
.muted{color:var(--muted)}
</style></head><body><main>
<h1>Generador de códigos · Gin/Ger Lab</h1>
<p class="warn">Archivo privado: no lo subas a la página ni lo compartas. Tiene las claves de los juegos.</p>
<div class="card">
  <label for="j">Juego que compraron</label>
  <select id="j">${Object.entries(NOMBRES).map(([j, n]) => `<option value="${j}">${n}</option>`).join("")}</select>
  <label for="q">Correo o nombre de quien compró (para tu registro)</label>
  <input id="q" placeholder="ej. ana@correo.cl">
  <button id="gen">Crear código nuevo</button>
  <div class="code" id="out"></div>
  <label for="mail">Correo para enviar (cópialo y pégalo en Gmail)</label>
  <textarea id="mail" readonly></textarea>
  <button id="copiar">Copiar correo</button><button class="sec" id="copiarC">Copiar solo el código</button>
</div>
<div class="card"><h2 style="margin-top:0">Probar un código</h2>
  <input id="t" placeholder="BIO-XXXX-XXXX-XXXX-XXXX"><button class="sec" id="prob">Revisar</button> <span id="tr"></span></div>
<div class="card"><h2 style="margin-top:0">Códigos que creaste en este computador</h2>
  <p class="muted">Se guardan solo en este navegador. Si necesitas anular uno, copia su comienzo (por ejemplo BIO-7K2M) y pídeselo a Claude.</p>
  <table><thead><tr><th>Fecha</th><th>Juego</th><th>Código</th><th>Para</th></tr></thead><tbody id="h"></tbody></table>
  <button class="sec" id="csv">Descargar historial (CSV)</button></div>
</main>
<script>${CRIPTO}</script>
<script>
const SECRETOS = ${JSON.stringify(secretos)};
const NOMBRES = ${JSON.stringify(NOMBRES)};
const C = window.GGCRIPTO, $ = (s) => document.querySelector(s);
const HK = "gl-generador-historial";
const hist = () => { try { return JSON.parse(localStorage.getItem(HK) || "[]"); } catch (e) { return []; } };
function pintar() { $("#h").innerHTML = hist().slice().reverse().map((r) => "<tr><td>" + r.f + "</td><td>" + NOMBRES[r.j] + "</td><td class=c>" + r.c + "</td><td>" + (r.q || "").replace(/</g, "&lt;") + "</td></tr>").join(""); }
pintar();
$("#gen").onclick = async () => {
  const j = $("#j").value, usados = new Set(hist().map((r) => r.c.split("-")[1]));
  let s; do { s = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => C.ABC[b & 31]).join(""); } while (usados.has(s));
  const c = await C.crearCodigo(j, SECRETOS[j], s);
  const h = hist(); h.push({ f: new Date().toLocaleString("es-CL"), j, c, q: $("#q").value.trim() }); localStorage.setItem(HK, JSON.stringify(h)); pintar();
  $("#out").textContent = c;
  const url = "https://www.gingerlab.cl/jugar/" + j + "/";
  $("#mail").value = "Asunto: Tu código de " + NOMBRES[j] + " Completo\\n\\n¡Hola! Muchas gracias por tu compra.\\n\\nTu código para desbloquear " + NOMBRES[j] + " Completo es:\\n\\n    " + c + "\\n\\nCómo activarlo:\\n1. Abre " + url + "\\n2. Toca un mundo o una opción con candado y elige «Ya tengo un código» (también está en Ajustes → Restaurar compra).\\n3. Escribe o pega el código y toca «Activar».\\n\\nEl código queda guardado en ese navegador. Si cambias de teléfono o computador, o borras los datos del navegador, vuelve a escribirlo. Sirve para los dispositivos de tu familia; por favor no lo publiques.\\n\\nSi tienes cualquier problema, responde este correo.\\n\\nUn abrazo,\\nGin/Ger Lab · www.gingerlab.cl";
};
$("#copiar").onclick = () => navigator.clipboard.writeText($("#mail").value.replace(/^Asunto: .*\\n\\n/, ""));
$("#copiarC").onclick = () => navigator.clipboard.writeText($("#out").textContent);
$("#prob").onclick = async () => {
  const c = C.leer($("#t").value);
  if (!c) return ($("#tr").textContent = "❌ No tiene la forma de un código");
  const s = await C.secretoDe(c);
  $("#tr").textContent = s === SECRETOS[c.juego] ? "✅ Válido para " + NOMBRES[c.juego] + " (serie " + c.prefijo + "-" + c.serie + ")" : "❌ No es válido";
};
$("#csv").onclick = () => {
  const t = "\\ufefffecha;juego;codigo;para\\n" + hist().map((r) => [r.f, NOMBRES[r.j], r.c, r.q].join(";")).join("\\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/csv" })); a.download = "codigos-vendidos.csv"; a.click();
};
</script></body></html>
`;
fs.writeFileSync(path.join(salida, "generador-codigos.html"), html);
console.log("Listo: generador-codigos.html y codigos-listos.csv en " + salida);
