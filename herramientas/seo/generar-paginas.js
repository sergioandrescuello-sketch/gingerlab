/* Genera páginas fijas (sin JavaScript) para Google: una por curso y una por
   curso + asignatura, dentro de estudia/. Así Google puede leer los cursos,
   las unidades y los temas, que en la app solo aparecen al tocar botones.
   Uso (desde la raíz del repo):  node herramientas/seo/generar-paginas.js
   Vuelve a correrlo cada vez que se agregue una unidad al catálogo. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "../..");
const SITE = "https://www.gingerlab.cl";
const HOY = new Date().toISOString().slice(0, 10);

/* ---------- leer catálogo y unidades ---------- */
const ctx = { window: {}, console };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "estudia/catalogo.js"), "utf8"), ctx);
const EJ = ctx.EJ, UNI = {};
EJ.unidad = (u) => { UNI[u.id] = u; };
for (const f of fs.readdirSync(path.join(ROOT, "estudia/unidades"))) {
  if (f.endsWith(".js")) vm.runInContext(fs.readFileSync(path.join(ROOT, "estudia/unidades", f), "utf8"), ctx);
}

const SLUG_ASIG = { le: "lenguaje", ma: "matematica", cn: "ciencias-naturales", hi: "historia", en: "ingles",
  bi: "biologia", fi: "fisica", qu: "quimica", cc: "ciencias-para-la-ciudadania", ec: "educacion-ciudadana", fl: "filosofia" };
const slugCurso = (c) => c.id.replace(/^(\d)b$/, "$1-basico").replace(/^(\d)m$/, "$1-medio");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const listos = (c, a) => (c.asig[a] || []).filter((u) => u[0] && u[3]);
const nombreA = (a) => EJ.ASIG[a].nombre;
const cortoA = (a) => EJ.ASIG[a].corto || EJ.ASIG[a].nombre;
const lista = (xs) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " y " + xs[xs.length - 1];
function temas(uid) {
  const U = UNI[uid]; if (!U || !U.conceptos) return [];
  return U.conceptos.map((c) => c.t.trim()).filter((t) => t.length > 2 && t.length < 30)
    .map((t) => t.charAt(0) + t.slice(1).toLowerCase()).slice(0, 8);
}
const GAMES_TXT = { ma: "contra el reloj, problemas cortos, empareja, memorice de operaciones, verdadero o falso y cuestionario",
  otro: "cuestionario, memorice, une líneas, completa la frase, ahorcado y palabra desordenada" };

/* ---------- plantilla ---------- */
function page({ url, title, desc, h1, kicker, body, crumbs, jsonld, color, depth }) {
  const up = "../".repeat(depth);
  const ld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement:
    crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: SITE + c[1] })) }].concat(jsonld || []);
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0f1b2d">
<link rel="canonical" href="${SITE + url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Gin/Ger Lab">
<meta property="og:url" content="${SITE + url}">
<meta property="og:image" content="${SITE}/gin-ger-lab.png">
<meta property="og:locale" content="es_CL">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${up}estudia/logo.png">
<link rel="stylesheet" href="${up}estudia/estudia.css">
<style>
.migas{font-size:14px;font-weight:700;margin:2px 0 10px;color:var(--muted,#5d6479)}.migas a{color:inherit}
.intro{font-size:17px;line-height:1.5;margin:0 0 16px;max-width:720px}
.row .tm{display:block;font-size:13px;font-weight:600;opacity:.8;margin-top:3px}
.cta{margin:18px 0 8px}.cta .btn{display:inline-flex;align-items:center;text-decoration:none}
.otros{display:flex;flex-wrap:wrap;gap:8px;padding:0;list-style:none}.otros a{display:inline-block;padding:8px 14px;border-radius:999px;background:#fff;border:2px solid #eadfd3;font-weight:800;text-decoration:none;color:inherit}
</style>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
<script data-goatcounter="https://gingerlab.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head>
<body${color ? ` style="--c:${color[0]};--c2:${color[1]}"` : ""}>
<header class="bar">
  <a class="brand" href="${up}estudia/"><img src="${up}estudia/logo.png" alt="" width="240" height="186"><span>Estudia <b>jugando</b></span></a>
</header>
<main id="app">
<nav class="migas" aria-label="Ruta">${crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a>` : esc(c[0])).join(" › ")}</nav>
<div class="uhead">${kicker ? `<div class="k">${esc(kicker)}</div>` : ""}<h1>${esc(h1)}</h1></div>
${body}
</main>
<footer class="pie">
  <p>Actividades originales de <a href="/">Gin/Ger Lab</a>, basadas en los contenidos del currículum nacional. No es material oficial del Mineduc.</p>
  <p>Gratis, sin anuncios y sin registrarse. Las estrellas se guardan solo en este dispositivo.</p>
</footer>
</body>
</html>
`;
}

/* ---------- generar ---------- */
const urls = [];
const cursos = EJ.CURSOS.filter((c) => c.asig && Object.keys(c.asig).some((a) => listos(c, a).length));
const indice = [];
for (const c of cursos) {
  const cs = slugCurso(c), base = `/estudia/${cs}/`;
  const asigs = Object.keys(c.asig).filter((a) => listos(c, a).length);
  const total = asigs.reduce((t, a) => t + listos(c, a).length, 0);
  indice.push({ c, cs, asigs });

  /* página de cada asignatura */
  for (const a of asigs) {
    const A = EJ.ASIG[a], url = `${base}${SLUG_ASIG[a]}/`, us = listos(c, a), libros = (EJ.LIBROS || {})[c.id + "-" + a];
    const mate = a === "ma" && EJ.MATE && EJ.MATE[c.id];
    const rows = us.map((u) => {
      const uid = `${c.id}-${a}-u${u[0]}`, t = temas(uid);
      return `<a class="row" href="/estudia/#/u/${uid}"><span class="em">${u[2]}</span><div><small>Unidad ${u[0]}</small><h3>${esc(u[1])}</h3>${t.length ? `<span class="tm">Conceptos: ${esc(lista(t))}</span>` : ""}</div><span class="end tag ok">Jugar</span></a>`;
    }).join("\n");
    const lh = libros ? `<h2 class="sec">Mini libros de ejercicios para imprimir</h2>
<p class="intro">Tres mini libros en PDF para practicar en papel: ${libros.map((l) => `<a href="/estudia/${esc(l.pdf)}">${esc(l.titulo.replace(" · ", " (") + ")")}</a>`).join(", ")}. ${esc(libros[0].desc)}, y el tercero trae las soluciones paso a paso.</p>` : "";
    const otras = asigs.filter((x) => x !== a).map((x) => `<li><a href="${base}${SLUG_ASIG[x]}/">${esc(cortoA(x))} ${esc(c.nombre)}</a></li>`).join("");
    const intro = `Juegos gratis para repasar ${nombreA(a)} de ${c.nombre}, unidad por unidad, siguiendo el currículum nacional de Chile. ` +
      `Cada unidad trae varios juegos (${mate ? GAMES_TXT.ma : GAMES_TXT.otro}) y estrellas para ver cuánto has avanzado.` +
      (libros ? " Además hay mini libros de ejercicios para imprimir." : "") + " Sin anuncios y sin registrarse.";
    const title = `Juegos de ${cortoA(a)} para ${c.nombre} · Estudia jugando`;
    const desc = `Juegos gratis para repasar ${nombreA(a)} de ${c.nombre}: ${us.length} unidades con ${mate ? "ejercicios de cálculo, problemas" : "cuestionarios, memorice, ahorcado"} y más${libros ? ", y mini libros PDF para imprimir" : ""}. Sin anuncios.`;
    const body = `<p class="intro">${esc(intro)}</p>
<h2 class="sec">Unidades de ${esc(cortoA(a))} ${esc(c.nombre)}</h2>
<div class="list">
${rows}
</div>
${lh}
<p class="cta"><a class="btn" href="/estudia/#/c/${c.id}/${a}">Empezar a jugar</a></p>
${otras ? `<h2 class="sec">Otras asignaturas de ${esc(c.nombre)}</h2><ul class="otros">${otras}</ul>` : ""}`;
    const jsonld = { "@context": "https://schema.org", "@type": "ItemList", name: `${nombreA(a)} ${c.nombre}: unidades con juegos`,
      itemListElement: us.map((u, i) => ({ "@type": "ListItem", position: i + 1, item: {
        "@type": "LearningResource", name: `Unidad ${u[0]}: ${u[1]}`, url: `${SITE}/estudia/#/u/${c.id}-${a}-u${u[0]}`,
        inLanguage: "es-CL", isAccessibleForFree: true, educationalLevel: c.nombre, about: nombreA(a),
        learningResourceType: "Juego educativo", provider: { "@type": "Organization", name: "Gin/Ger Lab", url: SITE + "/" } } })) };
    write(url, page({ url, title, desc, h1: `${A.nombre} ${c.nombre}: juegos por unidad`, kicker: c.nombre, body,
      crumbs: [["Estudia jugando", "/estudia/"], [c.nombre, base], [cortoA(a), url]], jsonld, color: [A.c, A.c2], depth: 3 }));
  }

  /* página del curso */
  const cards = asigs.map((a) => { const A = EJ.ASIG[a], us = listos(c, a);
    return `<a class="card color" style="--c:${A.c};--c2:${A.c2}" href="${base}${SLUG_ASIG[a]}/"><span class="em">${A.emoji}</span><h3>${esc(cortoA(a))}</h3><small>${us.length} unidades: ${esc(lista(us.map((u) => u[1])))}</small></a>`; }).join("\n");
  const nombres = lista(asigs.map(nombreA));
  const title = `Juegos para estudiar ${c.nombre} · Estudia jugando`;
  const desc = `Juegos educativos gratis para ${c.nombre}: ${lista(asigs.map(cortoA))}. ${total} unidades para repasar jugando, según el currículum de Chile. Sin anuncios.`;
  const body = `<p class="intro">${esc(`Elige la asignatura de ${c.nombre} que estás estudiando: ${nombres}. Cada asignatura está dividida en las mismas unidades que se ven en el colegio, y cada unidad trae sus propios juegos para repasar. En total hay ${total} unidades listas para jugar, gratis y sin registrarse.`)}</p>
<div class="grid">
${cards}
</div>
<p class="cta"><a class="btn" href="/estudia/#/c/${c.id}">Empezar a jugar</a></p>`;
  write(base, page({ url: base, title, desc, h1: `Juegos para estudiar ${c.nombre}`, body,
    crumbs: [["Estudia jugando", "/estudia/"], [c.nombre, base]], depth: 2 }));
}

/* lista de enlaces para estudia/index.html e index.html (entre marcas) */
const enlaces = indice.map(({ c, cs }) => `<a href="/estudia/${cs}/">${esc(c.nombre)}</a>`).join(" · ");
for (const f of ["estudia/index.html", "index.html"]) {
  const p = path.join(ROOT, f), s = fs.readFileSync(p, "utf8");
  const re = /<!-- SEO-CURSOS -->[\s\S]*?<!-- \/SEO-CURSOS -->/;
  if (re.test(s)) fs.writeFileSync(p, s.replace(re, `<!-- SEO-CURSOS --><p>Juegos por curso: ${enlaces}.</p><!-- /SEO-CURSOS -->`));
}

/* sitemap */
const fijas = [["/", "1.0"], ["/estudia/", "0.9"], ["/verano/", "0.8"], ["/jugar/geomaster/", "0.8"], ["/jugar/geometrica/", "0.8"],
  ["/jugar/biomaster/", "0.8"], ["/jugar/quimimaster/", "0.8"], ["/jugar/calcumaster/", "0.8"], ["/privacidad.html", "0.3"], ["/terminos-compra.html", "0.3"]];
const sm = fijas.map(([u, p]) => [u, p]).concat(urls.map((u) => [u, u.split("/").length > 4 ? "0.7" : "0.8"]));
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sm.map(([u, p]) => `  <url><loc>${SITE + u}</loc><lastmod>${HOY}</lastmod><priority>${p}</priority></url>`).join("\n")}
</urlset>
`);
console.log(urls.length + " páginas generadas; sitemap con " + sm.length + " direcciones.");

function write(url, html) {
  const dir = path.join(ROOT, url); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html); urls.push(url);
}
