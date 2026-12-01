/* Genera el cuadernillo de verano en PDF (Escuela de verano, Gin/Ger Lab).
   Uso (desde la raíz del repositorio):  node herramientas/verano/cuadernillo.js 4b-5b
   Lee herramientas/verano/fichas_<paso>.js y crea verano/cuadernillos/verano-<paso>.pdf (tamaño carta).
   Necesita Node con playwright (Chromium) y Python 3 con segno (pip install segno) para el código QR. */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { chromium } = require("playwright");

const RAIZ = path.resolve(__dirname, "..", "..");
const paso = process.argv[2] || "4b-5b";
const D = require(path.join(__dirname, "fichas_" + paso.replace("-", "_") + ".js"));

/* íconos propios del sitio */
global.window = {}; eval(fs.readFileSync(path.join(RAIZ, "estudia", "iconos.js"), "utf8"));
const ICO = window.ICO;
const ASIG = { le: ["Lenguaje", "#e8467c", "#ffd0e0"], ma: ["Matemática", "#2f7cf6", "#cfe2ff"], cn: ["Ciencias Naturales", "#1fa463", "#b8efcf"], hi: ["Historia", "#f47b2a", "#ffe1a8"], mix: ["Reto mixto", "#7a4ff0", "#e4dcff"] };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const qr = execFileSync("python3", ["-c", "import segno,sys,io;b=io.BytesIO();segno.make(sys.argv[1],error='m').save(b,kind='svg',scale=4,dark='#0f1b2d',border=2,xmldecl=False);sys.stdout.write(b.getvalue().decode())", D.url]).toString();
const font = (f) => "file://" + path.join(RAIZ, "estudia", f);

function ficha(f, num) {
  const A = ASIG[f.asig];
  const ic = f.asig === "mix" ? ICO.svg("estrella") : ICO.svg(f.asig);
  return `<section class="ficha" style="--c:${A[1]};--c2:${A[2]}">
    <header><span class="ic">${ic}</span><div><small>Ficha ${num} · ${esc(f.dia)} · ${A[0]}</small><h3>${esc(f.titulo)}</h3></div><span class="check">Lista ☐</span></header>
    ${f.texto ? `<p class="texto">${esc(f.texto)}</p>` : ""}
    <ol>${f.items.map((it) => `<li><p>${esc(it[0])}</p>${'<i class="ln"></i>'.repeat(it[2] || 1)}</li>`).join("")}</ol>
  </section>`;
}

let n = 0;
const fichas = [], sols = [];
D.semanas.forEach((s) => {
  s.fichas.forEach((f) => {
    n++;
    fichas.push({ s, html: ficha(f, n) });
    sols.push(`<div class="sol" style="--c:${ASIG[f.asig][1]}"><b>Ficha ${n} · ${esc(f.titulo)}</b><ol>${f.items.map((it) => `<li>${esc(it[1])}</li>`).join("")}</ol></div>`);
  });
});

/* dos fichas por página */
let paginas = "";
for (let i = 0; i < fichas.length; i += 2) {
  const s = fichas[i].s;
  paginas += `<div class="page"><div class="sem">Semana ${s.n} · ${esc(s.titulo)}</div>${fichas[i].html}${fichas[i + 1] ? fichas[i + 1].html : ""}<footer>www.gingerlab.cl/verano</footer></div>`;
}

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
@font-face{font-family:Fredoka;src:url(${font("fredoka.woff2")});font-weight:300 700}
@font-face{font-family:Nunito;src:url(${font("nunito.woff2")});font-weight:200 1000}
@page{size:letter;margin:0}
*{box-sizing:border-box}
body{margin:0;font:11.5pt/1.4 Nunito,sans-serif;color:#1d2336}
h1,h2,h3{font-family:Fredoka,sans-serif;font-weight:600;margin:0;line-height:1.15}
.ico{width:100%;height:100%}
.page{width:8.5in;height:11in;padding:.45in .55in;position:relative;page-break-after:always;overflow:hidden;background:#fffdf7}
.page footer{position:absolute;bottom:.25in;left:0;right:0;text-align:center;font-size:9pt;color:#5d6479}
.portada{background:#fffdf7 repeating-linear-gradient(transparent 0 29px,#e4ebf6 29px 30px);border-left:0}
.portada .hoja{border:3px solid #1d2336;border-radius:22px 34px 26px 30px/30px 22px 34px 26px;padding:.5in;height:100%;position:relative;background:transparent}
.portada .tag{display:inline-block;background:#f47b2a;color:#fff;font-weight:800;padding:4px 14px;border-radius:12px}
.portada h1{font-size:54pt;margin:18px 0 6px}.portada h1 span{color:#f47b2a}
.portada h2{font-size:28pt;margin-bottom:18px}
.portada .icos{display:flex;gap:18px;margin:24px 0}.portada .icos span{width:64px;height:64px;display:block}
.portada .nombre{margin-top:30px;font-size:14pt;font-weight:800}.portada .nombre i{display:inline-block;width:3.6in;border-bottom:2px solid #1d2336}
.portada .qrbox{position:absolute;right:.5in;bottom:.5in;display:flex;gap:14px;align-items:center;max-width:3.6in;font-weight:700;font-size:10.5pt}
.portada .qrbox svg{width:1.3in;height:1.3in;flex:none}
.familias h2{font-size:24pt;margin-bottom:12px}
.familias p,.familias li{font-size:12pt}
.familias .plan{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:14px 0}
.familias .plan div{border:2px solid #1d2336;border-radius:10px;padding:8px;text-align:center;font-weight:800}
.familias .plan small{display:block;font-weight:700;color:#5d6479}
.sem{font-family:Fredoka,sans-serif;font-weight:600;font-size:12pt;color:#c85a12;margin-bottom:6px}
.ficha{border:2.2px solid #1d2336;border-left:10px solid var(--c);border-radius:8px 16px 6px 14px/14px 8px 16px 6px;padding:12px 16px;margin-bottom:.22in;height:4.85in;overflow:hidden;background:#fff}
.ficha header{display:flex;gap:10px;align-items:center;margin-bottom:6px}
.ficha .ic{width:40px;height:40px;flex:none;background:var(--c2);border:2px solid #1d2336;border-radius:12px;padding:4px}
.ficha small{font-weight:800;color:#5d6479;font-size:9.5pt}
.ficha h3{font-size:16pt}
.ficha .check{margin-left:auto;font-weight:800;font-size:10pt;color:#5d6479}
.ficha .texto{background:#fff8dc;border:1.5px dashed #1d2336;border-radius:10px;padding:8px 10px;margin:4px 0 6px;font-size:11pt}
.ficha ol{margin:0;padding-left:20px}
.ficha li{margin:9px 0}
.ficha li p{margin:0;font-weight:700}
.ln{display:block;height:27px;border-bottom:1.3px solid #c9d0de}
.sols h2{font-size:22pt;margin-bottom:10px}
.sols .cols{column-count:2;column-gap:.3in}
.sol{break-inside:avoid;border-left:5px solid var(--c);padding:2px 0 2px 10px;margin-bottom:12px;font-size:10.5pt;line-height:1.35}
.sol ol{margin:2px 0 0;padding-left:16px}
</style></head><body>
<div class="page portada"><div class="hoja">
  <span class="tag">Escuela de verano · Gin/Ger Lab</span>
  <h1>Cuadernillo<br>de <span>verano</span></h1>
  <h2>De ${esc(D.de)} a ${esc(D.a)}</h2>
  <p style="font-size:13pt;max-width:5.2in">Cuatro semanas, una ficha por día. Las dos primeras para repasar lo que aprendiste y las dos últimas para prepararte para el curso que viene.</p>
  <div class="icos"><span>${ICO.svg("sol")}</span><span>${ICO.svg("le")}</span><span>${ICO.svg("ma")}</span><span>${ICO.svg("cn")}</span><span>${ICO.svg("hi")}</span></div>
  <p class="nombre">Nombre: <i></i></p>
  <div class="qrbox">${qr}<span>Escanea el código para jugar la unidad puente y los juegos de cada asignatura.</span></div>
</div></div>
<div class="page familias">
  <h2>Para las familias</h2>
  <p>Este cuadernillo acompaña la Escuela de verano de www.gingerlab.cl. Bastan 15 minutos al día. Lo importante es la constancia, no la nota.</p>
  <div class="plan"><div>Lunes<small>Lenguaje</small></div><div>Martes<small>Matemática</small></div><div>Miércoles<small>Ciencias</small></div><div>Jueves<small>Historia</small></div><div>Viernes<small>Reto mixto</small></div></div>
  <ul>
    <li><b>Semanas 1 y 2:</b> repaso de lo más importante de ${esc(D.de)}.</li>
    <li><b>Semanas 3 y 4:</b> primeros pasos de lo que viene en ${esc(D.a)}.</li>
    <li>Las soluciones están al final. Revísenlas juntos y conversen sobre los errores: son parte de aprender.</li>
    <li>Algunas preguntas piden una respuesta personal; ahí no hay una sola respuesta correcta.</li>
    <li>Pueden complementar cada día con los juegos de la página, usando el código QR de la portada.</li>
  </ul>
  <p style="margin-top:18px;color:#5d6479;font-size:10pt">Actividades originales de Gin/Ger Lab, basadas en los contenidos del currículum nacional. No es material oficial del Mineduc.</p>
  <footer>www.gingerlab.cl/verano</footer>
</div>
${paginas}
<div class="page sols"><h2>Soluciones · fichas 1 a 10</h2><div class="cols">${sols.slice(0, 10).join("")}</div><footer>www.gingerlab.cl/verano</footer></div>
<div class="page sols"><h2>Soluciones · fichas 11 a 20</h2><div class="cols">${sols.slice(10).join("")}</div><footer>www.gingerlab.cl/verano</footer></div>
</body></html>`;

(async () => {
  const out = path.join(RAIZ, "verano", "cuadernillos");
  fs.mkdirSync(out, { recursive: true });
  const tmp = path.join(out, ".tmp-" + paso + ".html");
  fs.writeFileSync(tmp, html);
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto("file://" + tmp); await p.waitForTimeout(300);
  await p.pdf({ path: path.join(out, "verano-" + paso + ".pdf"), format: "Letter", printBackground: true });
  await b.close(); fs.unlinkSync(tmp);
  console.log("Listo: verano/cuadernillos/verano-" + paso + ".pdf");
})();
