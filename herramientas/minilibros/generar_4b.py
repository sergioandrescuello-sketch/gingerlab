# -*- coding: utf-8 -*-
"""Genera los mini libros de Matemática 4° básico (Gin/Ger Lab).

Uso (desde la raíz del repositorio):  python3 herramientas/minilibros/generar_4b.py
Necesita Python 3 con pypdf y segno (código QR), y Node con playwright (Chromium).
Usa imprimir.js (el mismo de 8° básico) para pasar el HTML a PDF.
Crea en estudia/libros/:
  4b-ma-libro1.pdf, 4b-ma-libro2.pdf, 4b-ma-libro3-soluciones.pdf   (páginas en orden, media carta)
  ...-imprimir.pdf  (versión mini libro: 2 páginas por hoja carta, para imprimir por ambos lados y doblar)
Cada libro trae un código QR que lleva a la página de Matemática 4° básico.
"""
import html, os, re, subprocess, sys, tempfile
from pypdf import PdfReader, PdfWriter, PageObject, Transformation
import segno

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
sys.path.insert(0, AQUI)
import datos_4b_ma as E  # no se llama ejercicios_*_ma.py para que generar.py no lo tome: 4° usa dibujos y su propio diseño

CURSO, CODIGO = "4° básico", "4b-ma"
URL = "https://sergioandrescuello-sketch.github.io/gingerlab/estudia/#/c/4b/ma"  # igual que PAGINA en generar.py
URL_TXT = "gingerlab.cl/estudia"
SALIDA = os.path.join(RAIZ, "estudia", "libros")
FUENTES = os.path.join(RAIZ, "estudia")
UNIS = sorted(E.UNIDADES)
N = len(E.LIBRO1)

QR = segno.make(URL, error="m").svg_inline(omitsize=True, border=1, dark="#0f1b2d", light="#ffffff")

def m(t):
    """Marcado: [[a|b]] fracción."""
    t = html.escape(t)
    t = re.sub(r"(\d) (?=\d{3}\b)", "\\1&nbsp;", t)  # 4 735 no se corta
    t = re.sub(r"\[\[(.+?)\|(.+?)\]\]", r'<span class="fr"><span>\1</span><span>\2</span></span>', t)
    return t

# ---------- dibujos ----------
def svg(w, h, body, cls="fig"):
    return f'<svg class="{cls}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg" font-family="Nunito" font-weight="800">{body}</svg>'

def reloj(cx, h, txt):
    b = f'<circle cx="{cx}" cy="58" r="44" fill="#fff" stroke="#1d2336" stroke-width="3"/>'
    import math
    for k in range(1, 13):
        a = math.radians(k * 30 - 90)
        b += f'<text x="{cx + 34 * math.cos(a):.1f}" y="{58 + 34 * math.sin(a) + 4:.1f}" font-size="10" text-anchor="middle" fill="#1d2336">{k}</text>'
    a = math.radians(h * 30 - 90)
    b += f'<line x1="{cx}" y1="58" x2="{cx}" y2="24" stroke="#e8467c" stroke-width="3.5" stroke-linecap="round"/>'
    b += f'<line x1="{cx}" y1="58" x2="{cx + 24 * math.cos(a):.1f}" y2="{58 + 24 * math.sin(a):.1f}" stroke="#1d2336" stroke-width="5" stroke-linecap="round"/>'
    b += f'<circle cx="{cx}" cy="58" r="3.5" fill="#1d2336"/><text x="{cx}" y="118" font-size="13" text-anchor="middle" fill="#1d2336">{txt}</text>'
    return b

def plano(cols, filas, cosas, s=26):
    """cosas: [(col, fila, emoji)] ; filas se cuentan desde abajo."""
    W, H = 22 + cols * s, 8 + filas * s + 20
    b = ""
    for i in range(cols + 1):
        b += f'<line x1="{22 + i * s}" y1="8" x2="{22 + i * s}" y2="{8 + filas * s}" stroke="#b9c0d0" stroke-width="1"/>'
    for j in range(filas + 1):
        b += f'<line x1="22" y1="{8 + j * s}" x2="{22 + cols * s}" y2="{8 + j * s}" stroke="#b9c0d0" stroke-width="1"/>'
    for i in range(cols):
        b += f'<text x="{22 + i * s + s / 2}" y="{8 + filas * s + 15}" font-size="11" text-anchor="middle" fill="#7a4ff0">{chr(65 + i)}</text>'
    for j in range(filas):
        b += f'<text x="11" y="{8 + (filas - j) * s - s / 2 + 4}" font-size="11" text-anchor="middle" fill="#7a4ff0">{j + 1}</text>'
    for c, f, e in cosas:
        x = 22 + (ord(c) - 65) * s + s / 2; y = 8 + (filas - f) * s + s / 2 + 6
        b += f'<text x="{x}" y="{y}" font-size="{s * 0.62:.0f}" text-anchor="middle">{e}</text>'
    return svg(W, H, b)

def tira(y, n, p, color, etq):
    w = 300 / n; b = f'<text x="0" y="{y + 19}" font-size="13" fill="#1d2336">{etq}</text>'
    for i in range(n):
        b += f'<rect x="{24 + i * w:.1f}" y="{y}" width="{w:.1f}" height="28" fill="{color if i < p else "#fff"}" stroke="#1d2336" stroke-width="1.6"/>'
    return b

def barras(datos, maxv, color, titulo):
    s, bw, gap = 15, 34, 14
    W, H = 34 + len(datos) * (bw + gap), 30 + maxv * s + 34
    y0 = 22 + maxv * s
    b = f'<text x="{W / 2}" y="13" font-size="11" text-anchor="middle" fill="#1d2336">{titulo}</text>'
    for v in range(0, maxv + 1):
        y = y0 - v * s
        b += f'<line x1="26" y1="{y}" x2="{W - 4}" y2="{y}" stroke="#e4e1ea" stroke-width="1"/><text x="20" y="{y + 4}" font-size="9" text-anchor="end" fill="#5d6478">{v}</text>'
    for i, (n, v) in enumerate(datos):
        x = 34 + i * (bw + gap)
        b += f'<rect x="{x}" y="{y0 - v * s}" width="{bw}" height="{v * s}" rx="3" fill="{color}"/><text x="{x + bw / 2}" y="{y0 + 14}" font-size="9.5" text-anchor="middle" fill="#1d2336">{n}</text>'
    b += f'<line x1="26" y1="{y0}" x2="{W - 4}" y2="{y0}" stroke="#1d2336" stroke-width="1.5"/><line x1="26" y1="{y0}" x2="26" y2="18" stroke="#1d2336" stroke-width="1.5"/>'
    return svg(W, H, b)

def tabla(cab, filas):
    t = "<tr>" + "".join(f"<th>{m(c)}</th>" for c in cab) + "</tr>"
    t += "".join("<tr>" + "".join(f"<td>{m(str(c))}</td>" for c in f) + "</tr>" for f in filas)
    return f'<table class="auto dat">{t}</table>'

def recta():
    b = '<line x1="15" y1="40" x2="315" y2="40" stroke="#1d2336" stroke-width="2.5"/>'
    for k in range(11):
        x = 15 + k * 30; hh = 10 if k in (0, 10) else 6
        b += f'<line x1="{x}" y1="{40 - hh}" x2="{x}" y2="{40 + hh}" stroke="#1d2336" stroke-width="2"/>'
    b += '<text x="15" y="66" font-size="13" text-anchor="middle">0</text><text x="315" y="66" font-size="13" text-anchor="middle">1</text>'
    for k, l in ((3, "A"), (7, "B")):
        x = 15 + k * 30
        b += f'<path d="M{x} 28 l-6 -10 h12 z" fill="#1fa463"/><text x="{x}" y="13" font-size="13" text-anchor="middle" fill="#1fa463">{l}</text>'
    return svg(330, 72, b)

def cubo3():
    # cubo de 3x3x3 en perspectiva caballera
    s, d = 22, 11; b = ""
    ox, oy = 20, 30
    for i in range(3):
        for j in range(3):  # cara frontal
            b += f'<rect x="{ox + i * s}" y="{oy + j * s + 3 * d}" width="{s}" height="{s}" fill="#ffd9b8" stroke="#1d2336" stroke-width="1.3"/>'
    for i in range(3):
        for k in range(3):  # cara superior
            x = ox + i * s + (3 - k) * d; y = oy + (3 - k) * d - d + d * 0
            pts = f"{x - d},{oy + (3 - k) * d} {x - d + s},{oy + (3 - k) * d} {x + s},{oy + (2 - k) * d} {x},{oy + (2 - k) * d}"
            b += f'<polygon points="{pts}" fill="#fff1e5" stroke="#1d2336" stroke-width="1.3"/>'
    for j in range(3):
        for k in range(3):  # cara lateral
            x = ox + 3 * s + k * d; y = oy + j * s + (3 - k) * d
            pts = f"{x},{y} {x + d},{y - d} {x + d},{y - d + s} {x},{y + s}"
            b += f'<polygon points="{pts}" fill="#f4b27f" stroke="#1d2336" stroke-width="1.3"/>'
    return svg(140, 136, b)

def ruleta():
    import math
    cols = ["#e8467c", "#2f7cf6", "#e8467c", "#1fa463"]; b = ""
    for k, c in enumerate(cols):
        a1, a2 = math.radians(k * 90 - 90), math.radians(k * 90)
        b += f'<path d="M60 60 L{60 + 50 * math.cos(a1):.1f} {60 + 50 * math.sin(a1):.1f} A50 50 0 0 1 {60 + 50 * math.cos(a2):.1f} {60 + 50 * math.sin(a2):.1f} Z" fill="{c}" stroke="#fff" stroke-width="3"/>'
    b += '<circle cx="60" cy="60" r="6" fill="#1d2336"/><path d="M60 60 L84 34" stroke="#1d2336" stroke-width="4" stroke-linecap="round"/>'
    return svg(120, 120, b)

FIGURAS = {
    "relojes": svg(240, 124, reloj(60, 3, "3:00") + reloj(180, 6, "6:00")),
    "plano1": plano(6, 5, [("B", 2, "🏫"), ("D", 4, "🌳"), ("E", 1, "⚽"), ("A", 5, "🏠")]),
    "plano2": plano(6, 5, [("A", 1, "🐜"), ("F", 4, "🍬")]),
    "tiras1": svg(330, 82, tira(4, 8, 3, "#1fa463", "a)") + tira(48, 5, 2, "#f47b2a", "b)")),
    "recta": recta(),
    "tabla_frutas": tabla(["Fruta", "Frecuencia"], [["🍎 Manzana", 8], ["🍌 Plátano", 5], ["🍇 Uvas", 11], ["🍓 Frutilla", 6]]),
    "picto_libros": tabla(["Estudiante", "Libros leídos (📚 = 2 libros)"], [["Ana", "📚📚📚📚"], ["Beto", "📚📚"], ["Caro", "📚📚📚📚📚"]]),
    "barras_colegio": barras([("A pie", 9), ("Bus", 6), ("Auto", 4), ("Bicicleta", 3)], 10, "#e8467c", "¿Cómo llegas al colegio? (4° A)"),
    "barras_biblio": barras([("Lun", 6), ("Mar", 9), ("Mié", 4), ("Jue", 8), ("Vie", 3)], 10, "#e8467c", "Libros prestados"),
    "tabla_3d": tabla(["Figura", "Caras", "Vértices", "Aristas"], [["Cubo", "", "", ""], ["Prisma de base triangular", "", "", ""], ["Pirámide de base cuadrada", "", "", ""]]),
    "cubo3": cubo3(),
    "ruleta": ruleta(),
}

CSS = """
@font-face{font-family:Fredoka;src:url(FUENTES/fredoka.woff2) format("woff2");font-weight:300 700}
@font-face{font-family:Nunito;src:url(FUENTES/nunito.woff2) format("woff2");font-weight:200 1000}
@page{size:5.5in 8.5in;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font:11pt/1.42 Nunito,sans-serif;color:#1d2336;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:Fredoka,sans-serif;font-weight:600;margin:0;line-height:1.15}
.pg{width:5.5in;height:8.5in;padding:.42in .42in .5in;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.pg:last-child{page-break-after:auto}
.folio{position:absolute;bottom:.2in;left:0;right:0;text-align:center;font-size:8pt;color:#8a90a3;font-weight:700}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;margin:0 1px;font-size:.92em}
.fr span:first-child{border-bottom:1.2px solid currentColor;padding:0 2px}
.cover{background:#0f1b2d;color:#fff;justify-content:space-between;padding:.5in .45in}
.cover .top{display:flex;align-items:center;gap:10px;font-family:Fredoka;font-size:13pt}
.cover .top img{width:54px}
.cover .top b{color:#f47b2a;font-weight:600}
.cover .kicker{font-weight:800;color:#ffb27a;letter-spacing:.06em;text-transform:uppercase;font-size:10pt}
.cover h1{font-size:34pt;margin:6px 0 4px}
.cover h1 span{color:#f47b2a}
.cover .curso{font-family:Fredoka;font-size:20pt;color:#c9d3e6}
.cover .badge{display:inline-block;margin-top:14px;padding:8px 16px;border-radius:14px;background:var(--bc);font-family:Fredoka;font-size:15pt;font-weight:600}
.syms{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;margin:16px 0}
.syms span{aspect-ratio:1;border-radius:16px;display:grid;place-items:center;font-family:Fredoka;font-size:20pt;font-weight:600;color:#fff}
.cover .foot{display:flex;gap:12px;align-items:stretch}
.cover .name{flex:1;background:#fff;color:#1d2336;border-radius:16px;padding:10px 14px;font-weight:800}
.cover .name div{border-bottom:1.5px dashed #c9ccd6;padding:8px 0 4px}
.qrb{background:#fff;color:#1d2336;border-radius:16px;padding:8px;width:1.25in;text-align:center;font-size:7pt;font-weight:800;line-height:1.2}
.qrb svg{width:100%;height:auto;display:block}
.ptitle{font-size:17pt;margin-bottom:8px}
.box{border:1.5px solid #f0dfcf;border-radius:14px;padding:10px 12px;background:#fff8f0;margin-bottom:10px}
.box h3{font-size:11.5pt;margin-bottom:4px}
ol.how{margin:0;padding-left:18px}
ol.how li{margin:3px 0}
.uband{border-radius:14px;padding:10px 14px;color:#fff;background:var(--uc);margin-bottom:9px}
.uband small{font-weight:800;opacity:.9;font-size:8.5pt;letter-spacing:.05em;text-transform:uppercase}
.uband h2{font-size:16pt}
.uband p{margin:1px 0 0;font-size:9pt;font-weight:700;opacity:.95}
.rec{border:1.5px dashed var(--uc);border-radius:12px;padding:7px 10px;margin-bottom:9px;font-size:9.5pt}
.rec b{font-family:Fredoka;font-weight:600;color:var(--uc);font-size:10.5pt}
.rec ul{margin:2px 0 0;padding-left:15px}
.rec li{margin:1px 0}
.ej{flex:1;display:flex;flex-direction:column;border:1.5px solid #e4e1ea;border-radius:14px;padding:9px 11px;margin-bottom:9px;min-height:0}
.ej:last-child{margin-bottom:0}
.ej.des{border:2px solid var(--uc);background:linear-gradient(#fff,#fff) padding-box}
.ej .enun{display:flex;gap:8px;align-items:flex-start;font-weight:700;font-size:11pt}
.num{flex:none;width:25px;height:25px;border-radius:8px;background:var(--uc);color:#fff;display:grid;place-items:center;font-family:Fredoka;font-weight:600;font-size:11.5pt}
.fig{display:block;margin:7px auto 0;max-width:100%;max-height:1.75in}
table.dat{width:auto;margin:7px auto 0;font-size:10pt}
table.dat td,table.dat th{padding:3px 10px}
.grid{flex:1;margin:7px 0 6px;border-radius:8px;min-height:50px;background-image:linear-gradient(#e7ebf3 1px,transparent 1px),linear-gradient(90deg,#e7ebf3 1px,transparent 1px);background-size:5mm 5mm;border:1px solid #e7ebf3}
.resp{font-weight:800;font-size:10pt;display:flex;gap:6px;align-items:flex-end}
.resp i{flex:1;border-bottom:1.5px solid #9aa0b3;height:14px}
table.auto{width:100%;border-collapse:collapse;font-size:9pt}
table.auto th,table.auto td{border:1px solid #e4e1ea;padding:2.5px 5px;text-align:center}
table.auto th{background:#fff1e5;font-family:Fredoka;font-weight:600}
.lines div{border-bottom:1.5px dashed #c9ccd6;height:22px}
.sol{border:1.5px solid #e4e1ea;border-radius:12px;padding:5px 9px;margin-bottom:6px;break-inside:avoid}
.sol .enun{display:flex;gap:7px;align-items:flex-start;font-weight:800;font-size:9.5pt}
.sol .num{width:22px;height:22px;font-size:10pt}
.sol .fig{max-height:1.15in;margin-top:4px}
.sol table.dat{font-size:8.5pt;margin-top:4px}
.sol ol{margin:3px 0;padding-left:20px;font-size:9.5pt;line-height:1.33}
.sol ol li{margin:1px 0}
.sol .rf{background:#e3f8ec;color:#0c6b3d;border-radius:8px;padding:3px 8px;font-weight:800;font-size:9.5pt;display:inline-block}
.shead{font-family:Fredoka;font-weight:600;font-size:12pt;color:#fff;background:var(--uc);border-radius:10px;padding:4px 10px;margin:2px 0 7px;break-after:avoid}
.back{background:#0f1b2d;color:#c9d3e6;justify-content:center;align-items:center;text-align:center;gap:10px}
.back img{width:80px}
.back h2{color:#fff;font-size:18pt}
.back h2 span{color:#f47b2a}
.back p{max-width:3.6in;font-size:9pt;margin:0}
.back .qrb{width:1.7in;font-size:8.5pt;padding:10px}
"""

def head(titulo, extra=""):
    return ('<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + html.escape(titulo) +
            "</title><style>" + (CSS + extra).replace("FUENTES", "file://" + FUENTES) + "</style></head><body>")

LOGO = "file://" + os.path.join(FUENTES, "logo.png")

def qr_caja(txt):
    return f'<div class="qrb">{QR}<div>{txt}</div></div>'

def portada(libro, color, texto):
    syms = [("+", "#2f7cf6"), ("−", "#7a4ff0"), ("×", "#1fa463"), ("÷", "#f47b2a"), ("½", "#e8467c"),
            ("°", "#0f9d8a"), ("cm", "#ffc83d"), ("0,5", "#3b5bdb"), ("=", "#e8467c"), ("🎲", "#7a4ff0")]
    s = "".join(f'<span style="background:{c}">{t}</span>' for t, c in syms)
    return f'''<section class="pg cover" style="--bc:{color}">
<div class="top"><img src="{LOGO}" alt=""><span>Estudia <b>jugando</b></span></div>
<div><div class="kicker">Mini libro de</div><h1>Mate<span>mática</span></h1><div class="curso">{CURSO}</div><div class="badge">{libro}</div>
<div class="syms">{s}</div><p style="margin:0;color:#c9d3e6;font-weight:700">{texto}</p></div>
<div class="foot"><div class="name"><div>Nombre:</div><div>Curso:</div></div>{qr_caja("Escanea y juega")}</div></section>'''

def contra():
    return f'''<section class="pg back"><img src="{LOGO}" alt=""><h2>Estudia <span>jugando</span></h2>
<p>Escanea el código para jugar con las unidades de Matemática de {CURSO}: contra el reloj, problemas, empareja y más.</p>
{qr_caja(URL_TXT)}
<p style="margin-top:14px;opacity:.75">Actividades originales de Gin/Ger Lab, basadas en los contenidos del currículum nacional. No es material oficial del Mineduc.</p></section>'''

def notas(folio=""):
    return f'<section class="pg"><h2 class="ptitle">Notas</h2><div class="grid" style="flex:1"></div><div class="folio">{folio}</div></section>'

def fig(x):
    return FIGURAS[x["fig"]] if x.get("fig") else ""

def libro_ejercicios(n, ejercicios, color):
    out = [head(f"Matemática {CURSO} · Libro {n}"),
           portada(f"Libro {n} · Ejercicios", color, f"{N} ejercicios para resolver en papel, de las {len(UNIS)} unidades del año.")]
    filas = "".join(f'<tr><td>{u}</td><td style="text-align:left">{html.escape(E.UNIDADES[u]["titulo"])}</td><td>{(u-1)*6+1} al {u*6}</td></tr>' for u in UNIS)
    out.append(f'''<section class="pg"><h2 class="ptitle">Cómo usar este mini libro</h2>
<div class="box"><ol class="how"><li>Lee cada ejercicio con calma.</li><li>Resuelve en el cuadriculado. Escribe tus pasos, no solo el resultado.</li>
<li>Anota tu resultado en la línea de <b>Respuesta</b>.</li><li>Revisa con el <b>Libro 3 · Soluciones</b>. Si te equivocaste, busca en qué paso.</li></ol></div>
<div class="box"><h3>¿Qué hay en este libro?</h3><table class="auto"><tr><th>Unidad</th><th>Tema</th><th>Ejercicios</th></tr>{filas}</table>
<p style="margin:5px 0 0;font-size:9pt">El último ejercicio de cada unidad es un <b>⭐ Desafío</b>.</p></div>
<div class="box"><h3>Cómo escribimos</h3><ul style="margin:0;padding-left:16px"><li><b>•</b> es multiplicar y <b>:</b> es dividir.</li><li>Los decimales llevan coma: 0,5.</li></ul></div>
<div class="box" style="background:#eef4ff;border-color:#cfe0ff;display:flex;gap:10px;align-items:center"><div style="flex:1"><h3>¿Quieres practicar más?</h3>Escanea el código: hay juegos de cálculo contra el reloj, problemas y más, para cada unidad.</div><div style="width:.95in">{QR}</div></div>
<div class="folio">2</div></section>''')
    folio = 3
    for u in UNIS:
        U = E.UNIDADES[u]
        lst = [(i, x) for i, x in enumerate(ejercicios, 1) if x["u"] == u]
        rec = "".join(f"<li>{m(r)}</li>" for r in U["recuerda"])
        def ej(i, x):
            des = x["e"].startswith("⭐")
            return (f'<div class="ej{" des" if des else ""}"><div class="enun"><span class="num">{i}</span><div>{m(x["e"])}</div></div>{fig(x)}'
                    f'<div class="grid"></div><div class="resp">Respuesta:<i></i></div></div>')
        for k, g in enumerate([lst[0:1], lst[1:3], lst[3:5], lst[5:6]]):
            top = ""
            if k == 0:
                top = (f'<div class="uband"><small>Unidad {u}</small><h2>{html.escape(U["titulo"])}</h2><p>{html.escape(U["sub"])}</p></div>'
                       f'<div class="rec"><b>Recuerda</b><ul>{rec}</ul></div>')
            out.append(f'<section class="pg" style="--uc:{U["color"]}">{top}' + "".join(ej(i, x) for i, x in g) + f'<div class="folio">{folio}</div></section>')
            folio += 1
    filas = "".join(f'<tr><td>{i}</td><td>{x["u"]}</td><td>☐</td><td>☐</td><td>☐</td></tr>' for i, x in enumerate(ejercicios, 1))
    out.append(f'''<section class="pg"><h2 class="ptitle">¿Cómo me fue?</h2><p style="margin:0 0 5px;font-size:9pt;font-weight:700">Después de revisar con el Libro 3, marca cada ejercicio.</p>
<table class="auto" style="font-size:8pt"><tr><th>Ej.</th><th>Unidad</th><th>¡Bien!</th><th>Casi</th><th>Repasar</th></tr>{filas}</table>
<div class="folio">{folio}</div></section>''')
    out.append(contra())
    return "".join(out) + "</body></html>"

def libro_soluciones():
    out = [head(f"Matemática {CURSO} · Libro 3 · Soluciones"),
           portada("Libro 3 · Soluciones", "#1fa463", f"Los {2 * N} ejercicios de los libros 1 y 2, resueltos paso a paso.")]
    out.append(f'''<section class="pg"><h2 class="ptitle">Cómo usar las soluciones</h2>
<div class="box"><ol class="how"><li>Primero resuelve el ejercicio solo o sola, en el Libro 1 o 2.</li><li>Después compara tu respuesta con la que está en verde.</li>
<li>Si no te dio lo mismo, lee los pasos uno por uno y busca dónde cambió tu cálculo.</li><li>Vuelve a hacer el ejercicio sin mirar.</li></ol></div>
<div class="box"><h3>Errores que conviene evitar</h3><ul style="margin:0;padding-left:16px">
<li>Olvidar la reserva al sumar: en 3 456 + 2 789 se lleva 1 tres veces.</li>
<li>Sumar los denominadores: {m("[[3|8]] + [[4|8]]")} es {m("[[7|8]]")}, no {m("[[7|16]]")}.</li>
<li>Olvidar el cero en los centésimos: {m("[[7|100]]")} es 0,07, no 0,7.</li>
<li>Confundir el área (cm²) con el borde o perímetro (cm).</li>
<li>Leer la simbología del pictograma: si 📚 vale 2, cuatro 📚 son 8.</li></ul></div>
<div class="folio">2</div></section>''')
    body = ['<div class="flow">']
    for n, lib in ((1, E.LIBRO1), (2, E.LIBRO2)):
        for u in UNIS:
            U = E.UNIDADES[u]
            body.append(f'<div style="--uc:{U["color"]}"><div class="shead">Libro {n} · Unidad {u}: {html.escape(U["titulo"])}</div>')
            for i, x in enumerate(lib, 1):
                if x["u"] != u: continue
                pasos = "".join(f"<li>{m(p)}</li>" for p in x["pasos"])
                body.append(f'<div class="sol"><div class="enun"><span class="num">{i}</span><div>{m(x["e"])}</div></div>{fig(x)}<ol>{pasos}</ol><span class="rf">Respuesta: {m(x["r"])}</span></div>')
            body.append("</div>")
    body.append("</div>")
    return out, "".join(body)

def pdf(html_text, nombre, tmp):
    h = os.path.join(tmp, nombre + ".html"); p = os.path.join(tmp, nombre + ".pdf")
    open(h, "w", encoding="utf-8").write(html_text)
    subprocess.run(["node", os.path.join(AQUI, "imprimir.js"), h, p], check=True)
    return p

def unir(partes, destino):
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

def main():
    E.verificar()
    os.makedirs(SALIDA, exist_ok=True)
    debug = "--html" in sys.argv
    with tempfile.TemporaryDirectory() as tmp:
        if debug: tmp = os.path.join(AQUI, "_html"); os.makedirs(tmp, exist_ok=True)
        hechos = []
        for n, lib, color in ((1, E.LIBRO1, "#2f7cf6"), (2, E.LIBRO2, "#7a4ff0")):
            p = pdf(libro_ejercicios(n, lib, color), f"libro{n}", tmp)
            k = len(PdfReader(p).pages); assert k % 4 == 0, f"Libro {n}: {k} páginas"
            dest = os.path.join(SALIDA, f"{CODIGO}-libro{n}.pdf"); unir([p], dest); hechos.append(dest)
        ini, flow = libro_soluciones()
        a = pdf("".join(ini) + "</body></html>", "sol_ini", tmp)
        b = pdf(head("s", "@page{size:5.5in 8.5in;margin:.42in .42in .5in}") + flow + "</body></html>", "sol_flow", tmp)
        nb = len(PdfReader(b).pages)
        extra = (-(2 + nb + 1)) % 4
        c = pdf(head("n") + "".join(notas() for _ in range(extra)) + contra() + "</body></html>", "sol_fin", tmp)
        dest = os.path.join(SALIDA, f"{CODIGO}-libro3-soluciones.pdf"); unir([a, b, c], dest); hechos.append(dest)
        for d in hechos:
            imponer(d, d.replace(".pdf", "-imprimir.pdf"))
            print(os.path.relpath(d, RAIZ), len(PdfReader(d).pages), "páginas")

if __name__ == "__main__":
    main()
