# -*- coding: utf-8 -*-
"""Genera los mini libros de Matemática de «Estudia jugando» (Gin/Ger Lab).

Uso (desde la raíz del repositorio):
  python3 herramientas/minilibros/generar.py          -> todos los cursos con ejercicios_<curso>_ma.py
  python3 herramientas/minilibros/generar.py 8b 5b    -> solo esos cursos
Necesita Python 3 con pypdf y segno (pip install pypdf segno) y Node con playwright (Chromium).

Para un curso nuevo, copia ejercicios_8b_ma.py como ejercicios_<curso>_ma.py y cambia
CURSO, NOMBRE, UNIDADES, LIBRO1 y LIBRO2 (cada ejercicio con su check). El resto es igual.

Crea en estudia/libros/:
  <curso>-ma-libro1.pdf, <curso>-ma-libro2.pdf, <curso>-ma-libro3-soluciones.pdf   (páginas en orden, media carta)
  ...-imprimir.pdf  (versión mini libro: 2 páginas por hoja carta, para imprimir por ambos lados y doblar)
Cada libro lleva un código QR que abre la página de Matemática de su curso.
"""
import glob, html, io, importlib, os, re, subprocess, sys, tempfile, base64
import segno
from pypdf import PdfReader, PdfWriter, PageObject, Transformation

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
sys.path.insert(0, AQUI)
E = None  # módulo de ejercicios del curso que se está generando
PAGINA = "https://sergioandrescuello-sketch.github.io/gingerlab/estudia/#/c/{curso}/ma"

def url():
    return PAGINA.format(curso=E.CURSO)

def qr(px=110, oscuro="#0f1b2d"):
    """Código QR (imagen SVG) que abre la página de Matemática del curso."""
    buf = io.BytesIO()
    segno.make(url(), error="m").save(buf, kind="svg", scale=4, dark=oscuro, light="#ffffff", border=4, xmldecl=False)
    data = base64.b64encode(buf.getvalue()).decode("ascii")
    return f'<img class="qr" src="data:image/svg+xml;base64,{data}" width="{px}" height="{px}" alt="Código QR">'

SALIDA = os.path.join(RAIZ, "estudia", "libros")
FUENTES = os.path.join(RAIZ, "estudia")

def m(t):
    """Marcado: [[a|b]] fracción, ^n exponente."""
    t = html.escape(t)
    t = re.sub(r"(\d) (?=\d{3}\b)", "\\1&nbsp;", t)  # 297 500 no se corta
    t = re.sub(r"\[\[(.+?)\|(.+?)\]\]", r'<span class="fr"><span>\1</span><span>\2</span></span>', t)
    t = re.sub(r"\^([0-9mn+−]+)", r"<sup>\1</sup>", t)
    return t

CSS = """
@font-face{font-family:Fredoka;src:url(FUENTES/fredoka.woff2) format("woff2");font-weight:300 700}
@font-face{font-family:Nunito;src:url(FUENTES/nunito.woff2) format("woff2");font-weight:200 1000}
@page{size:5.5in 8.5in;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font:10.5pt/1.4 Nunito,sans-serif;color:#1d2336;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:Fredoka,sans-serif;font-weight:600;margin:0;line-height:1.15}
.pg{width:5.5in;height:8.5in;padding:.42in .42in .5in;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.pg:last-child{page-break-after:auto}
.folio{position:absolute;bottom:.2in;left:0;right:0;text-align:center;font-size:8pt;color:#8a90a3;font-weight:700}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;margin:0 1px;font-size:.92em}
.fr span:first-child{border-bottom:1.2px solid currentColor;padding:0 2px}
sup{font-size:.68em;line-height:0}
/* portada */
.cover{background:#0f1b2d;color:#fff;justify-content:space-between;padding:.5in .45in}
.cover .top{display:flex;align-items:center;gap:10px;font-family:Fredoka;font-size:13pt}
.cover .top img{width:54px}
.cover .top b{color:#f47b2a;font-weight:600}
.cover .kicker{font-weight:800;color:#ffb27a;letter-spacing:.06em;text-transform:uppercase;font-size:10pt}
.cover h1{font-size:34pt;margin:6px 0 4px}
.cover h1 span{color:#f47b2a}
.cover .curso{font-family:Fredoka;font-size:20pt;color:#c9d3e6}
.cover .badge{display:inline-block;margin-top:14px;padding:8px 16px;border-radius:14px;background:var(--bc);font-family:Fredoka;font-size:15pt;font-weight:600}
.syms{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}
.syms span{aspect-ratio:1;border-radius:18px;display:grid;place-items:center;font-family:Fredoka;font-size:22pt;font-weight:600;color:#fff}
.cover .name{background:#fff;color:#1d2336;border-radius:16px;padding:12px 14px;font-weight:800}
.cover .name div{border-bottom:1.5px dashed #c9ccd6;padding:8px 0 4px}
/* páginas internas */
.ptitle{font-size:17pt;margin-bottom:8px}
.box{border:1.5px solid #f0dfcf;border-radius:14px;padding:10px 12px;background:#fff8f0;margin-bottom:10px}
.box h3{font-size:11.5pt;margin-bottom:4px}
ol.how{margin:0;padding-left:18px}
ol.how li{margin:3px 0}
.uband{border-radius:14px;padding:10px 14px;color:#fff;background:var(--uc);margin-bottom:9px}
.uband small{font-weight:800;opacity:.9;font-size:8.5pt;letter-spacing:.05em;text-transform:uppercase}
.uband h2{font-size:16pt}
.uband p{margin:1px 0 0;font-size:9pt;font-weight:700;opacity:.95}
.rec{border:1.5px dashed var(--uc);border-radius:12px;padding:7px 10px;margin-bottom:9px;font-size:9pt}
.rec b{font-family:Fredoka;font-weight:600;color:var(--uc);font-size:10pt}
.rec ul{margin:2px 0 0;padding-left:15px}
.rec li{margin:1px 0}
.ej{flex:1;display:flex;flex-direction:column;border:1.5px solid #e4e1ea;border-radius:14px;padding:9px 11px;margin-bottom:9px;min-height:0}
.ej:last-child{margin-bottom:0}
.ej .enun{display:flex;gap:8px;align-items:flex-start;font-weight:700;font-size:10.5pt}
.num{flex:none;width:24px;height:24px;border-radius:8px;background:var(--uc);color:#fff;display:grid;place-items:center;font-family:Fredoka;font-weight:600;font-size:11pt}
.grid{flex:1;margin:7px 0 6px;border-radius:8px;min-height:60px;background-image:linear-gradient(#e7ebf3 1px,transparent 1px),linear-gradient(90deg,#e7ebf3 1px,transparent 1px);background-size:5mm 5mm;border:1px solid #e7ebf3}
.resp{font-weight:800;font-size:9.5pt;display:flex;gap:6px;align-items:flex-end}
.resp i{flex:1;border-bottom:1.5px solid #9aa0b3;height:14px}
table.auto{width:100%;border-collapse:collapse;font-size:9pt}
table.auto th,table.auto td{border:1px solid #e4e1ea;padding:3px 5px;text-align:center}
table.auto th{background:#fff1e5;font-family:Fredoka;font-weight:600}
.lines div{border-bottom:1.5px dashed #c9ccd6;height:22px}
/* dibujos de los ejercicios (campo fig) */
.fig{display:flex;justify-content:center;margin:6px 0 0}
.reloj{width:92px;height:92px}
.reloj text{font:700 9px Nunito,sans-serif;text-anchor:middle;fill:#1d2336}
.barra{display:flex;border:2px solid #1d2336;border-radius:4px;overflow:hidden}
.barra i{width:30px;height:24px;border-left:2px solid #1d2336;background:#fff}
.barra i:first-child{border-left:0}
.barra i.on{background:var(--uc,#2f7cf6)}
table.picto{border-collapse:collapse;font-size:11pt}
table.picto th{text-align:left;padding:2px 8px 2px 0;font-size:9.5pt}
table.picto td{padding:2px 0;letter-spacing:2px}
table.picto td.ley{font-size:9pt;font-weight:800;padding-top:4px}
table.cuad{border-collapse:collapse}
table.cuad td{width:26px;height:24px;border:1.5px solid #9aa0b3;text-align:center;font-size:12pt}
table.cuad th{font-size:9pt;width:18px;height:18px;font-family:Fredoka}
.sol .fig{justify-content:flex-start;margin:3px 0 0 30px}
.sol .reloj{width:70px;height:70px}
/* soluciones */
.sol{border:1.5px solid #e4e1ea;border-radius:12px;padding:5px 9px;margin-bottom:6px;break-inside:avoid}
.sol .enun{display:flex;gap:7px;align-items:flex-start;font-weight:800;font-size:9.5pt}
.sol .num{width:22px;height:22px;font-size:10pt}
.sol ol{margin:3px 0;padding-left:20px;font-size:9pt;line-height:1.33}
.sol ol li{margin:1px 0}
.sol .rf{background:#e3f8ec;color:#0c6b3d;border-radius:8px;padding:3px 8px;font-weight:800;font-size:9.5pt;display:inline-block}
.shead{font-family:Fredoka;font-weight:600;font-size:12pt;color:#fff;background:var(--uc);border-radius:10px;padding:4px 10px;margin:2px 0 7px;break-after:avoid}
.flow{padding:.42in .42in .5in}
.back{background:#0f1b2d;color:#c9d3e6;justify-content:center;align-items:center;text-align:center;gap:10px}
.back img{width:90px}
.back h2{color:#fff;font-size:18pt}
.back h2 span{color:#f47b2a}
.back p{max-width:3.6in;font-size:9pt;margin:0}
.qr{display:block;border-radius:8px;background:#fff}
.cover .qrrow{display:flex;gap:10px;align-items:stretch}
.cover .qrrow .name{flex:1}
.cover .qrbox{background:#fff;border-radius:16px;padding:6px;display:flex;flex-direction:column;align-items:center;color:#1d2336;font-size:7pt;font-weight:800;text-align:center;line-height:1.1}
.back .qrbig{background:#fff;border-radius:18px;padding:10px;margin-top:6px}
.inqr{display:flex;gap:10px;align-items:center}
.fig{display:block;margin:6px auto 0;max-width:100%}
table.fig{width:auto;min-width:60%}
table.fig td svg{vertical-align:middle}
.sol .fig{margin:3px auto}
.ej .grid.short{flex:.6}
.autos{display:flex;gap:8px;align-items:flex-start}
.autos table{flex:1}
"""

# «Cómo escribimos» por omisión (8° básico, en HTML); un curso puede traer su propia lista ESCRIBIMOS
ESCRIBIMOS = ["<b>·</b> es multiplicar y <b>:</b> es dividir.", "Los decimales llevan coma: 3,14.", "En los precios usamos punto para los miles: $12.000."]

def head(titulo):
    return ('<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + html.escape(titulo) +
            "</title><style>" + CSS.replace("FUENTES", "file://" + FUENTES) + "</style></head><body>")

LOGO = "file://" + os.path.join(FUENTES, "logo.png")

def portada(libro, color, texto):
    syms = getattr(E, "SIMBOLOS", None) or [("+", "#2f7cf6"), ("−", "#7a4ff0"), ("×", "#1fa463"), ("÷", "#f47b2a"), ("x²", "#e8467c"), ("√", "#0f9d8a"), ("π", "#ffc83d"), ("%", "#3b5bdb")]
    s = "".join(f'<span style="background:{c}">{t}</span>' for t, c in syms)
    return f'''<section class="pg cover" style="--bc:{color}">
<div class="top"><img src="{LOGO}" alt=""><span>Estudia <b>jugando</b></span></div>
<div><div class="kicker">Mini libro de</div><h1>Mate<span>mática</span></h1><div class="curso">{html.escape(E.NOMBRE)}</div><div class="badge">{libro}</div>
<div class="syms">{s}</div><p style="margin:0;color:#c9d3e6;font-weight:700">{texto}</p></div>
<div class="qrrow"><div class="name"><div>Nombre:</div><div>Curso:</div></div><div class="qrbox">{qr(74)}Juega en<br>la web</div></div></section>'''

def contra(folio=None):
    return f'''<section class="pg back"><img src="{LOGO}" alt=""><h2>Estudia <span>jugando</span></h2>
<div class="qrbig">{qr(150)}</div>
<p><b>Escanea el código</b> para jugar con los ejercicios de {html.escape(E.NOMBRE)} en la web, o entra a <b>gingerlab.cl/estudia</b>.</p>
<p style="margin-top:14px;opacity:.75">Actividades originales de Gin/Ger Lab, basadas en los contenidos del currículum nacional. No es material oficial del Mineduc.</p></section>'''

def notas(folio):
    return f'<section class="pg"><h2 class="ptitle">Notas</h2><div class="grid" style="flex:1"></div><div class="folio">{folio}</div></section>'

def dibujo(f):
    """Dibujo opcional de un ejercicio (campo fig). Puede ser HTML ya hecho (texto) o una tupla:
    ("reloj", h, m), ("barra", pintadas, partes), ("picto", símbolo, valor, filas) o ("cuadricula", {"B3": "🐱"})."""
    if not f: return ""
    if isinstance(f, str): return f
    t = f[0]
    if t == "reloj":
        import math
        h, mi = f[1], f[2]
        nums = "".join(f'<text x="{50 + 38 * math.sin(math.radians(30 * k)):.1f}" y="{50 - 38 * math.cos(math.radians(30 * k)) + 4:.1f}">{k}</text>' for k in range(1, 13))
        ah, am = math.radians(30 * (h % 12) + mi / 2), math.radians(6 * mi)
        return (f'<div class="fig"><svg class="reloj" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#1d2336" stroke-width="3"/>{nums}'
                f'<line x1="50" y1="50" x2="{50 + 22 * math.sin(ah):.1f}" y2="{50 - 22 * math.cos(ah):.1f}" stroke="#1d2336" stroke-width="4.5" stroke-linecap="round"/>'
                f'<line x1="50" y1="50" x2="{50 + 34 * math.sin(am):.1f}" y2="{50 - 34 * math.cos(am):.1f}" stroke="#f47b2a" stroke-width="3" stroke-linecap="round"/>'
                '<circle cx="50" cy="50" r="3.5" fill="#1d2336"/></svg></div>')
    if t == "barra":
        return '<div class="fig"><div class="barra">' + "".join(f'<i class="{"on" if k < f[1] else ""}"></i>' for k in range(f[2])) + "</div></div>"
    if t == "picto":
        sym, val, filas = f[1], f[2], f[3]
        rows = "".join(f'<tr><th>{html.escape(n)}</th><td>{sym * c}</td></tr>' for n, c in filas)
        return f'<div class="fig"><table class="picto">{rows}<tr><td colspan="2" class="ley">{sym} = {val}</td></tr></table></div>'
    if t == "cuadricula":
        cols = "ABCD"
        rows = "".join("<tr><th>" + str(r) + "</th>" + "".join(f"<td>{f[1].get(c + str(r), '')}</td>" for c in cols) + "</tr>" for r in (4, 3, 2, 1))
        return f'<div class="fig"><table class="cuad">{rows}<tr><th></th>' + "".join(f"<th>{c}</th>" for c in cols) + "</tr></table></div>"
    raise ValueError(t)

def unidades():
    return sorted(E.UNIDADES)

def libro_ejercicios(n, ejercicios, color):
    N, U_ = len(ejercicios), unidades()
    out = [head(f"Matemática {E.NOMBRE} · Libro {n}"),
           portada(f"Libro {n} · Ejercicios", color, f"{N} ejercicios para resolver en papel, de las {len(U_)} unidades del año.")]
    def rango(u):
        idx = [i for i, x in enumerate(ejercicios, 1) if x["u"] == u]
        return f"{idx[0]} al {idx[-1]}" if idx else "—"
    filas = "".join(f'<tr><td>{u}</td><td style="text-align:left">{html.escape(E.UNIDADES[u]["titulo"])}</td><td>{rango(u)}</td></tr>' for u in U_)
    out.append(f'''<section class="pg"><h2 class="ptitle">Cómo usar este mini libro</h2>
<div class="box"><ol class="how"><li>Lee cada ejercicio con calma.</li><li>Resuelve en el cuadriculado. Escribe todos tus pasos, no solo el resultado.</li>
<li>Anota tu resultado en la línea de <b>Respuesta</b>.</li><li>Revisa con el <b>Libro 3 · Soluciones</b>. Si te equivocaste, busca en qué paso.</li></ol></div>
<div class="box"><h3>¿Qué hay en este libro?</h3><table class="auto"><tr><th>Unidad</th><th>Tema</th><th>Ejercicios</th></tr>{filas}</table></div>
<div class="box"><h3>Cómo escribimos</h3><ul style="margin:0;padding-left:16px">{"".join(f"<li>{t}</li>" for t in getattr(E, "ESCRIBIMOS", ESCRIBIMOS))}</ul></div>
<div class="box inqr" style="background:#eef4ff;border-color:#cfe0ff">{qr(72)}<div><h3>¿Quieres practicar más?</h3>Escanea el código: hay juegos de cálculo contra el reloj, problemas y más, para cada unidad.</div></div>
<div class="folio">2</div></section>''')
    folio = 3
    for u in U_:
        U = E.UNIDADES[u]
        lst = [(i, x) for i, x in enumerate(ejercicios, 1) if x["u"] == u]
        rec = "".join(f"<li>{m(r)}</li>" for r in U["recuerda"])
        def ej(i, x):
            fig = dibujo(x.get("fig"))  # dibujo opcional (SVG o tabla) del ejercicio
            return (f'<div class="ej"><div class="enun"><span class="num">{i}</span><div>{m(x["e"])}</div></div>{fig}'
                    f'<div class="grid{" short" if fig else ""}"></div><div class="resp">Respuesta:<i></i></div></div>')
        grupos = [lst[0:1]] + [lst[k:k + 2] for k in range(1, len(lst), 2)]
        for k, g in enumerate(grupos):
            top = ""
            if k == 0:
                top = (f'<div class="uband"><small>Unidad {u}</small><h2>{html.escape(U["titulo"])}</h2><p>{html.escape(U["sub"])}</p></div>'
                       f'<div class="rec"><b>Recuerda</b><ul>{rec}</ul></div>')
            out.append(f'<section class="pg" style="--uc:{U["color"]}">{top}' + "".join(ej(i, x) for i, x in g) + f'<div class="folio">{folio}</div></section>')
            folio += 1
    # páginas de notas para que el total sea múltiplo de 4 (portada + intro + ejercicios + autoevaluación + contratapa)
    while (folio + 1) % 4:
        out.append(notas(folio)); folio += 1
    def tabla(lst):
        f = "".join(f'<tr><td>{i}</td><td>{x["u"]}</td><td>☐</td><td>☐</td><td>☐</td></tr>' for i, x in lst)
        return f'<table class="auto"><tr><th>Ej.</th><th>U.</th><th>¡Bien!</th><th>Casi</th><th>Repasar</th></tr>{f}</table>'
    todos = list(enumerate(ejercicios, 1)); mitad = (len(todos) + 1) // 2
    out.append(f'''<section class="pg"><h2 class="ptitle">¿Cómo me fue?</h2><p style="margin:0 0 6px;font-size:9pt;font-weight:700">Después de revisar con el Libro 3, marca cada ejercicio.</p>
<div class="autos">{tabla(todos[:mitad])}{tabla(todos[mitad:])}</div>
<p style="margin:10px 0 2px;font-weight:800;font-size:9.5pt">Lo que más me costó y quiero repasar:</p><div class="lines"><div></div><div></div><div></div></div>
<div class="folio">{folio}</div></section>''')
    out.append(contra())
    return "".join(out) + "</body></html>"

# errores frecuentes del Libro 3 (cada curso puede traer su propia lista ERRORES)
ERRORES_8B = ["Olvidar la regla de los signos: (−3) · (−4) = 12, no −12.",
              "Sumar fracciones sumando los denominadores: [[1|2]] + [[1|3]] no es [[2|5]].",
              "Multiplicar los exponentes cuando hay que sumarlos: 2^3 · 2^4 = 2^7.",
              "Calcular la mediana sin ordenar los datos.",
              "Confundir cm² (área) con cm³ (volumen)."]

def libro_soluciones():
    out = [head(f"Matemática {E.NOMBRE} · Libro 3 · Soluciones"),
           portada("Libro 3 · Soluciones", "#1fa463", f"Los {len(E.LIBRO1) + len(E.LIBRO2)} ejercicios de los libros 1 y 2, resueltos paso a paso.")]
    out.append('''<section class="pg"><h2 class="ptitle">Cómo usar las soluciones</h2>
<div class="box"><ol class="how"><li>Primero resuelve el ejercicio solo o sola, en el Libro 1 o 2.</li><li>Después compara tu respuesta con la que está en verde.</li>
<li>Si no te dio lo mismo, lee los pasos uno por uno y busca dónde cambió tu cálculo.</li><li>Vuelve a hacer el ejercicio sin mirar.</li></ol></div>
<div class="box"><h3>Errores que conviene evitar</h3><ul style="margin:0;padding-left:16px">ERRORES</ul></div>
<div class="folio">2</div></section>'''.replace("ERRORES", "".join(f"<li>{m(t)}</li>" for t in getattr(E, "ERRORES", ERRORES_8B))))
    body = ['<div class="flow">']
    for n, lib in ((1, E.LIBRO1), (2, E.LIBRO2)):
        for u in unidades():
            U = E.UNIDADES[u]
            body.append(f'<div style="--uc:{U["color"]}"><div class="shead">Libro {n} · Unidad {u}: {html.escape(U["titulo"])}</div>')
            for i, x in enumerate(lib, 1):
                if x["u"] != u: continue
                pasos = "".join(f"<li>{m(p)}</li>" for p in x["pasos"])
                fig = dibujo(x.get("sfig") or x.get("fig"))  # sfig: dibujo con la respuesta, si lo hay
                body.append(f'<div class="sol"><div class="enun"><span class="num">{i}</span><div>{m(x["e"])}</div></div>{fig}<ol>{pasos}</ol><span class="rf">Respuesta: {m(x["r"])}</span></div>')
            body.append("</div>")
    body.append("</div>")
    return out, "".join(body)

def pdf(html_text, nombre, tmp):
    h = os.path.join(tmp, nombre + ".html"); p = os.path.join(tmp, nombre + ".pdf")
    open(h, "w", encoding="utf-8").write(html_text)
    subprocess.run(["node", os.path.join(AQUI, "imprimir.js"), h, p], check=True)
    return p

def numerar_y_unir(partes, destino, tmp):
    w = PdfWriter()
    for p in partes:
        for pg in PdfReader(p).pages: w.add_page(pg)
    w.add_metadata({"/Title": os.path.basename(destino), "/Author": "Gin/Ger Lab"})
    with open(destino, "wb") as f: w.write(f)

def imponer(origen, destino):
    """Mini libro: hojas carta apaisadas, 2 páginas por cara, en orden de folleto (imprimir por ambos lados, borde corto)."""
    r = PdfReader(origen); pages = list(r.pages); n = len(pages)
    assert n % 4 == 0, n
    W, H = float(pages[0].mediabox.width), float(pages[0].mediabox.height)
    w = PdfWriter()
    for s in range(n // 2):
        if s % 2 == 0: izq, der = n - 1 - s, s
        else: izq, der = s, n - 1 - s
        hoja = PageObject.create_blank_page(width=2 * W, height=H)
        hoja.merge_transformed_page(pages[izq], Transformation().translate(0, 0))
        hoja.merge_transformed_page(pages[der], Transformation().translate(W, 0))
        w.add_page(hoja)
    w.add_metadata({"/Title": os.path.basename(destino), "/Author": "Gin/Ger Lab"})
    with open(destino, "wb") as f: w.write(f)

def generar_curso(mod):
    global E
    E = importlib.import_module(mod)
    E.verificar()
    os.makedirs(SALIDA, exist_ok=True)
    c = E.CURSO
    with tempfile.TemporaryDirectory() as tmp:
        hechos = []
        for n, lib, color in ((1, E.LIBRO1, "#2f7cf6"), (2, E.LIBRO2, "#7a4ff0")):
            p = pdf(libro_ejercicios(n, lib, color), f"libro{n}", tmp)
            k = len(PdfReader(p).pages); assert k % 4 == 0, f"Libro {n}: {k} páginas"
            dest = os.path.join(SALIDA, f"{c}-ma-libro{n}.pdf"); numerar_y_unir([p], dest, tmp); hechos.append(dest)
        # soluciones: portada + intro, páginas que fluyen, notas para completar múltiplo de 4, contratapa
        ini, flow = libro_soluciones()
        a = pdf("".join(ini) + "</body></html>", "sol_ini", tmp)
        b = pdf(head("s").replace("@page{size:5.5in 8.5in;margin:0}", "@page{size:5.5in 8.5in;margin:.42in .42in .5in}").replace(".flow{padding:.42in .42in .5in}", ".flow{padding:0}") + flow + "</body></html>", "sol_flow", tmp)
        nb = len(PdfReader(b).pages)
        extra = (-(2 + nb + 1)) % 4
        c2 = pdf(head("n") + "".join(notas("") for _ in range(extra)) + contra() + "</body></html>", "sol_fin", tmp)
        dest = os.path.join(SALIDA, f"{c}-ma-libro3-soluciones.pdf"); numerar_y_unir([a, b, c2], dest, tmp); hechos.append(dest)
        for d in hechos:
            imponer(d, d.replace(".pdf", "-imprimir.pdf"))
            print(os.path.relpath(d, RAIZ), len(PdfReader(d).pages), "páginas")

def main():
    cursos = sys.argv[1:] or sorted(re.match(r"ejercicios_(\w+)_ma\.py$", os.path.basename(f)).group(1)
                                    for f in glob.glob(os.path.join(AQUI, "ejercicios_*_ma.py")))
    for c in cursos:
        generar_curso(f"ejercicios_{c}_ma")

if __name__ == "__main__":
    main()
