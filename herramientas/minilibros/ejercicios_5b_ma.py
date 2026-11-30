# -*- coding: utf-8 -*-
"""Ejercicios de los mini libros de Matemática 5° básico (Gin/Ger Lab).
Ejercicios originales. Cada uno trae su solución paso a paso y una comprobación
con Python (check) que verifica los cálculos al generar los PDF.

Marcado del texto:  [[a|b]] = fracción a/b   ^n = exponente   • multiplica   : divide
fig = dibujo (SVG) que acompaña al ejercicio en el Libro 1 o 2 y en las soluciones.
"""
from fractions import Fraction as Fr

CURSO = "5b"
NOMBRE = "5° básico"
SIMBOLOS = [("+", "#2f7cf6"), ("−", "#7a4ff0"), ("×", "#1fa463"), ("÷", "#f47b2a"), ("½", "#e8467c"), ("0,5", "#0f9d8a"), ("cm²", "#ffc83d"), ("x", "#3b5bdb")]
ESCRIBIMOS = ["<b>•</b> es multiplicar y <b>:</b> es dividir.", "Los decimales llevan coma: 3,75.",
              "Los números grandes se separan en grupos de tres cifras: 4 308 520."]
ERRORES = ["Leer mal los números grandes: sepáralos siempre en grupos de tres cifras.",
           "Resolver de izquierda a derecha sin mirar primero los paréntesis y las multiplicaciones.",
           "Sumar fracciones sumando los denominadores: [[1|2]] + [[1|4]] no es [[2|6]].",
           "Sumar o restar decimales sin alinear las comas.",
           "Confundir el perímetro (cm) con el área (cm²).",
           "Olvidar los datos que valen 0 al calcular un promedio."]

UNIDADES = {
    1: {"titulo": "Grandes números y operaciones", "sub": "Números hasta millones, multiplicación, división y patrones", "color": "#2f7cf6",
        "recuerda": ["Los números grandes se leen por grupos de tres cifras: 4 308 520 es «cuatro millones trescientos ocho mil quinientos veinte».",
                     "Para redondear, mira la cifra de la derecha: si es 5 o más, se sube; si es menos de 5, se queda.",
                     "Primero se resuelven los paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
                     "Comprueba una división así: cociente • divisor + resto = dividendo."]},
    2: {"titulo": "Medidas y geometría", "sub": "Longitud, perímetro, área y plano cartesiano", "color": "#7a4ff0",
        "recuerda": ["1 km = 1 000 m,   1 m = 100 cm,   1 cm = 10 mm.",
                     "Perímetro: suma de todos los lados. Área: cuántos cuadrados de 1 cm² cubren la figura.",
                     "Rectángulo y paralelogramo: área = base • altura. Triángulo: área = base • altura : 2.",
                     "Trapecio: área = (base mayor + base menor) • altura : 2.",
                     "En un punto (x, y), primero se cuenta hacia la derecha (x) y después hacia arriba (y)."]},
    3: {"titulo": "Fracciones, decimales y álgebra", "sub": "Fracciones equivalentes, decimales y ecuaciones", "color": "#1fa463",
        "recuerda": ["Fracciones equivalentes: multiplica (amplifica) o divide (simplifica) arriba y abajo por el mismo número.",
                     "Para sumar o restar fracciones, primero deben tener el mismo denominador.",
                     "Décimos, centésimos y milésimos: [[3|10]] = 0,3   [[3|100]] = 0,03   [[3|1000]] = 0,003.",
                     "Al sumar o restar decimales, pon las comas una debajo de la otra.",
                     "En x + 5 = 12, para encontrar x haz la operación contraria: x = 12 − 5."]},
    4: {"titulo": "Datos y probabilidades", "sub": "Tablas, gráficos, promedio y azar", "color": "#f47b2a",
        "recuerda": ["Promedio = suma de todos los datos : cantidad de datos.",
                     "Antes de leer un gráfico, fíjate en la escala: de cuánto en cuánto avanzan los números.",
                     "En un diagrama de tallo y hojas, el tallo son las decenas y cada hoja es una unidad: 3 | 2 5 = 32 y 35.",
                     "Un suceso puede ser seguro, posible, poco posible o imposible."]},
}

# ---------- dibujos (SVG) ----------
def plano(puntos=(), n=7, lado=17, unir=False, etiquetas=True):
    """Plano cartesiano de 0 a n con puntos [(nombre, x, y)]."""
    o, W = 18, 18 + n * lado + 10
    s = [f'<svg class="fig" viewBox="0 0 {W} {W}" width="{W * 1.25:.0f}" height="{W * 1.25:.0f}" xmlns="http://www.w3.org/2000/svg" font-family="Nunito" font-size="9">']
    def X(x): return o + x * lado
    def Y(y): return W - o - y * lado
    for i in range(n + 1):
        s.append(f'<line x1="{X(i)}" y1="{Y(0)}" x2="{X(i)}" y2="{Y(n)}" stroke="#dfe3ec"/><line x1="{X(0)}" y1="{Y(i)}" x2="{X(n)}" y2="{Y(i)}" stroke="#dfe3ec"/>')
        s.append(f'<text x="{X(i)}" y="{Y(0) + 11}" text-anchor="middle" fill="#6b7186">{i}</text>')
        if i: s.append(f'<text x="{X(0) - 6}" y="{Y(i) + 3}" text-anchor="end" fill="#6b7186">{i}</text>')
    s.append(f'<line x1="{X(0)}" y1="{Y(0)}" x2="{X(n) + 6}" y2="{Y(0)}" stroke="#1d2336" stroke-width="1.4"/><line x1="{X(0)}" y1="{Y(0)}" x2="{X(0)}" y2="{Y(n) - 6}" stroke="#1d2336" stroke-width="1.4"/>')
    s.append(f'<text x="{X(n) + 7}" y="{Y(0) - 3}" font-weight="800">x</text><text x="{X(0) + 4}" y="{Y(n) - 3}" font-weight="800">y</text>')
    if unir and puntos:
        pts = " ".join(f"{X(x)},{Y(y)}" for _, x, y in puntos)
        s.append(f'<polygon points="{pts}" fill="rgba(122,79,240,.15)" stroke="#7a4ff0" stroke-width="1.6"/>')
    for nom, x, y in puntos:
        s.append(f'<circle cx="{X(x)}" cy="{Y(y)}" r="3.4" fill="#e8467c"/>')
        if etiquetas: s.append(f'<text x="{X(x) + 5}" y="{Y(y) - 4}" font-weight="800" font-size="11">{nom}</text>')
    s.append("</svg>")
    return "".join(s)

def barras(datos, escala, maximo, titulo, eje):
    """Gráfico de barras vertical. datos = [(nombre, valor)]."""
    W, H, o, b = 270, 150, 30, 22
    paso = (H - 30) / (maximo / escala)
    s = [f'<svg class="fig" viewBox="0 0 {W} {H + 18}" width="{W * 1.15:.0f}" xmlns="http://www.w3.org/2000/svg" font-family="Nunito" font-size="9">',
         f'<text x="{W / 2}" y="9" text-anchor="middle" font-weight="800" font-size="10">{titulo}</text>']
    base = H
    for k in range(0, maximo // escala + 1):
        y = base - k * paso
        s.append(f'<line x1="{o}" y1="{y}" x2="{W - 5}" y2="{y}" stroke="#e7ebf3"/><text x="{o - 4}" y="{y + 3}" text-anchor="end" fill="#6b7186">{k * escala}</text>')
    gap = (W - o - 10) / len(datos)
    for i, (nom, v) in enumerate(datos):
        x = o + 8 + i * gap
        h = v / escala * paso
        s.append(f'<rect x="{x}" y="{base - h}" width="{gap - 16}" height="{h}" rx="3" fill="#f47b2a"/>')
        s.append(f'<text x="{x + (gap - 16) / 2}" y="{base + 11}" text-anchor="middle" font-weight="700">{nom}</text>')
    s.append(f'<line x1="{o}" y1="{base}" x2="{W - 5}" y2="{base}" stroke="#1d2336"/><line x1="{o}" y1="{base}" x2="{o}" y2="16" stroke="#1d2336"/>')
    s.append(f'<text x="4" y="{H / 2}" transform="rotate(-90 8 {H / 2})" text-anchor="middle" fill="#6b7186">{eje}</text>')
    s.append("</svg>")
    return "".join(s)

def lineas(datos, escala, maximo, titulo, eje):
    W, H, o = 270, 150, 30
    paso = (H - 30) / (maximo / escala)
    s = [f'<svg class="fig" viewBox="0 0 {W} {H + 18}" width="{W * 1.15:.0f}" xmlns="http://www.w3.org/2000/svg" font-family="Nunito" font-size="9">',
         f'<text x="{W / 2}" y="9" text-anchor="middle" font-weight="800" font-size="10">{titulo}</text>']
    base = H
    for k in range(0, maximo // escala + 1):
        y = base - k * paso
        s.append(f'<line x1="{o}" y1="{y}" x2="{W - 5}" y2="{y}" stroke="#e7ebf3"/><text x="{o - 4}" y="{y + 3}" text-anchor="end" fill="#6b7186">{k * escala}</text>')
    gap = (W - o - 20) / (len(datos) - 1)
    pts = []
    for i, (nom, v) in enumerate(datos):
        x = o + 10 + i * gap; y = base - v / escala * paso; pts.append((x, y))
        s.append(f'<text x="{x}" y="{base + 11}" text-anchor="middle" font-weight="700">{nom}</text>')
    s.append('<polyline fill="none" stroke="#f47b2a" stroke-width="2" points="' + " ".join(f"{x},{y}" for x, y in pts) + '"/>')
    s += [f'<circle cx="{x}" cy="{y}" r="3" fill="#f47b2a"/>' for x, y in pts]
    s.append(f'<line x1="{o}" y1="{base}" x2="{W - 5}" y2="{base}" stroke="#1d2336"/><line x1="{o}" y1="{base}" x2="{o}" y2="16" stroke="#1d2336"/>')
    s.append(f'<text x="4" y="{H / 2}" transform="rotate(-90 8 {H / 2})" text-anchor="middle" fill="#6b7186">{eje}</text>')
    s.append("</svg>")
    return "".join(s)

def palotes(n):
    """Marcas de conteo: grupos de 5 (4 palitos y uno cruzado)."""
    s, x = [], 2
    for g in range(0, n, 5):
        k = min(5, n - g)
        for i in range(min(k, 4)):
            s.append(f'<line x1="{x + i * 5}" y1="2" x2="{x + i * 5}" y2="16" stroke="#1d2336" stroke-width="1.6"/>')
        if k == 5: s.append(f'<line x1="{x - 3}" y1="13" x2="{x + 18}" y2="5" stroke="#1d2336" stroke-width="1.6"/>')
        x += 27
    return f'<svg viewBox="0 0 {x} 18" width="{x}" height="18" xmlns="http://www.w3.org/2000/svg">{"".join(s)}</svg>'

def tabla(cab, filas):
    th = "".join(f"<th>{c}</th>" for c in cab)
    tr = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in f) + "</tr>" for f in filas)
    return f'<table class="auto fig">{"<tr>" + th + "</tr>"}{tr}</table>'

def tallo(datos):
    d = {}
    for v in sorted(datos): d.setdefault(v // 10, []).append(v % 10)
    return tabla(["Tallo", "Hojas"], [[t, "&nbsp; ".join(map(str, h))] for t, h in sorted(d.items())])

CASA = ('<svg class="fig" viewBox="0 0 190 130" width="200" xmlns="http://www.w3.org/2000/svg" font-family="Nunito" font-size="10" font-weight="700">'
        '<polygon points="20,60 95,15 170,60" fill="#e9e2ff" stroke="#7a4ff0" stroke-width="1.8"/>'
        '<rect x="20" y="60" width="150" height="56" fill="#f2eeff" stroke="#7a4ff0" stroke-width="1.8"/>'
        '<line x1="95" y1="15" x2="95" y2="60" stroke="#7a4ff0" stroke-dasharray="3 3"/><text x="99" y="42">4 cm</text>'
        '<text x="95" y="127" text-anchor="middle">10 cm</text><text x="174" y="92">6 cm</text></svg>')

def trapecio(b1, b2, h):
    return ('<svg class="fig" viewBox="0 0 200 110" width="200" xmlns="http://www.w3.org/2000/svg" font-family="Nunito" font-size="10" font-weight="700">'
            '<polygon points="20,90 180,90 135,25 65,25" fill="#f2eeff" stroke="#7a4ff0" stroke-width="1.8"/>'
            '<line x1="90" y1="25" x2="90" y2="90" stroke="#7a4ff0" stroke-dasharray="3 3"/>'
            f'<text x="94" y="62">{h} cm</text><text x="100" y="104" text-anchor="middle">{b1} cm</text><text x="100" y="19" text-anchor="middle">{b2} cm</text></svg>')

def redondear(n, a):
    return (n + a // 2) // a * a

def cifra(n, d):
    """Valor posicional del dígito d (la primera vez que aparece) en n."""
    s = str(n); i = s.index(str(d)); return int(s[i]) * 10 ** (len(s) - 1 - i)

LIBRO1 = [
  # ---------- Unidad 1 ----------
  dict(u=1, e="Escribe con cifras el número «cuatro millones trescientos ocho mil quinientos veinte».",
       pasos=["Cuatro millones: 4 000 000.", "Trescientos ocho mil: 308 000.", "Quinientos veinte: 520.",
              "Sumando: 4 000 000 + 308 000 + 520 = 4 308 520."],
       r="4 308 520", check=lambda: 4_000_000 + 308_000 + 520 == 4308520),
  dict(u=1, e="En el número 52 637 194: a) ¿cuánto vale el dígito 6?  b) ¿cuánto vale el dígito 5?",
       pasos=["Separa por grupos de tres: 52 | 637 | 194.",
              "a) El 6 está en las centenas de mil: vale 600 000.",
              "b) El 5 está en las decenas de millón: vale 50 000 000."],
       r="a) 600 000   b) 50 000 000", check=lambda: cifra(52637194, 6) == 600000 and cifra(52637194, 5) == 50000000),
  dict(u=1, e="Ordena de menor a mayor:  3 450 200  ·  3 405 200  ·  3 450 020  ·  345 020",
       pasos=["345 020 tiene solo 6 cifras: es el menor.",
              "Los otros tres tienen 3 millones. Compara las centenas de mil: todos tienen 4.",
              "Compara las decenas de mil: 3 405 200 tiene 0 y los otros tienen 5, así que va primero.",
              "Entre 3 450 200 y 3 450 020, mira las centenas: 2 es más que 0."],
       r="345 020 < 3 405 200 < 3 450 020 < 3 450 200",
       check=lambda: sorted([3450200, 3405200, 3450020, 345020]) == [345020, 3405200, 3450020, 3450200]),
  dict(u=1, e="Redondea 7 386 450: a) a la centena de mil más cercana.  b) a la unidad de millón más cercana.",
       pasos=["a) La cifra de las centenas de mil es 3. A su derecha hay un 8, que es 5 o más: sube a 4. Queda 7 400 000.",
              "b) La cifra de los millones es 7. A su derecha hay un 3, que es menos de 5: se queda. Queda 7 000 000."],
       r="a) 7 400 000   b) 7 000 000", check=lambda: redondear(7386450, 100000) == 7400000 and redondear(7386450, 10**6) == 7000000),
  dict(u=1, e="Calcula: 346 • 27",
       pasos=["Descompón el 27 en 20 + 7.", "346 • 20 = 6 920.", "346 • 7 = 2 422.", "6 920 + 2 422 = 9 342."],
       r="9 342", check=lambda: 346 * 27 == 9342 and 346 * 20 == 6920 and 346 * 7 == 2422),
  dict(u=1, e="Calcula 1 854 : 6 y comprueba tu resultado con una multiplicación.",
       pasos=["18 : 6 = 3. Bajo el 5: 5 : 6 = 0. Bajo el 4: 54 : 6 = 9.", "El cociente es 309 y el resto es 0.",
              "Comprobación: 309 • 6 = 1 854. ✓"],
       r="309", check=lambda: divmod(1854, 6) == (309, 0)),
  dict(u=1, e="Resuelve respetando el orden de las operaciones:  48 − 6 • 5 + (20 − 8) : 4",
       pasos=["Primero el paréntesis: 20 − 8 = 12.", "Luego multiplicación y división: 6 • 5 = 30  y  12 : 4 = 3.",
              "Por último, de izquierda a derecha: 48 − 30 + 3 = 21."],
       r="21", check=lambda: 48 - 6 * 5 + (20 - 8) // 4 == 21 and (20 - 8) % 4 == 0),
  dict(u=1, e="Observa la secuencia: 7, 13, 19, 25, … Escribe la regla y los tres números que siguen.",
       pasos=["13 − 7 = 6,  19 − 13 = 6,  25 − 19 = 6. La regla es «sumar 6».", "25 + 6 = 31,  31 + 6 = 37,  37 + 6 = 43."],
       r="Sumar 6: 31, 37, 43", check=lambda: [7 + 6 * k for k in range(7)] == [7, 13, 19, 25, 31, 37, 43]),
  # ---------- Unidad 2 ----------
  dict(u=2, e="Transforma:  a) 4 km a metros   b) 3 m 25 cm a centímetros   c) 90 mm a centímetros",
       pasos=["a) 1 km = 1 000 m, entonces 4 km = 4 • 1 000 = 4 000 m.",
              "b) 3 m = 300 cm, y 300 + 25 = 325 cm.", "c) 10 mm = 1 cm, entonces 90 mm = 90 : 10 = 9 cm."],
       r="a) 4 000 m   b) 325 cm   c) 9 cm", check=lambda: 4 * 1000 == 4000 and 3 * 100 + 25 == 325 and 90 / 10 == 9),
  dict(u=2, e="Un rectángulo mide 12 cm de largo y 7 cm de ancho. Calcula su perímetro y su área.",
       pasos=["Perímetro: 12 + 7 + 12 + 7 = 38 cm.", "Área: 12 • 7 = 84 cm²."],
       r="Perímetro 38 cm, área 84 cm²", check=lambda: 2 * (12 + 7) == 38 and 12 * 7 == 84),
  dict(u=2, e="Calcula el área de un triángulo de 10 cm de base y 6 cm de altura.",
       pasos=["Área del triángulo = base • altura : 2.", "10 • 6 = 60.", "60 : 2 = 30 cm²."],
       r="30 cm²", check=lambda: Fr(10 * 6, 2) == 30),
  dict(u=2, e="Un paralelogramo tiene 9 cm de base y 5 cm de altura. ¿Cuál es su área?",
       pasos=["Área del paralelogramo = base • altura.", "9 • 5 = 45 cm²."],
       r="45 cm²", check=lambda: 9 * 5 == 45),
  dict(u=2, e="Calcula el área de este trapecio.", fig=trapecio(8, 4, 5),
       pasos=["Área del trapecio = (base mayor + base menor) • altura : 2.", "8 + 4 = 12.", "12 • 5 = 60.", "60 : 2 = 30 cm²."],
       r="30 cm²", check=lambda: Fr((8 + 4) * 5, 2) == 30),
  dict(u=2, e="Escribe las coordenadas de los puntos A, B y C.", fig=plano([("A", 2, 3), ("B", 5, 1), ("C", 4, 6)]),
       pasos=["A: 2 hacia la derecha y 3 hacia arriba → (2, 3).", "B: 5 hacia la derecha y 1 hacia arriba → (5, 1).",
              "C: 4 hacia la derecha y 6 hacia arriba → (4, 6)."],
       r="A(2, 3)   B(5, 1)   C(4, 6)", check=lambda: True),
  dict(u=2, e="El perímetro de un cuadrado es 36 cm. ¿Cuánto mide cada lado? ¿Cuál es su área?",
       pasos=["El cuadrado tiene 4 lados iguales: 36 : 4 = 9 cm.", "Área: 9 • 9 = 81 cm²."],
       r="Lado 9 cm, área 81 cm²", check=lambda: 36 // 4 == 9 and 36 % 4 == 0 and 9 * 9 == 81),
  # ---------- Unidad 3 ----------
  dict(u=3, e="Escribe tres fracciones equivalentes a [[2|5]], amplificando por 2, por 3 y por 4.",
       pasos=["Por 2: [[2 • 2|5 • 2]] = [[4|10]].", "Por 3: [[2 • 3|5 • 3]] = [[6|15]].", "Por 4: [[2 • 4|5 • 4]] = [[8|20]]."],
       r="[[4|10]],  [[6|15]],  [[8|20]]", check=lambda: Fr(4, 10) == Fr(6, 15) == Fr(8, 20) == Fr(2, 5)),
  dict(u=3, e="Simplifica [[18|24]] hasta que ya no se pueda simplificar más.",
       pasos=["Divide arriba y abajo por 2: [[9|12]].", "Divide arriba y abajo por 3: [[3|4]].", "3 y 4 no tienen otro divisor común: ya está."],
       r="[[3|4]]", check=lambda: Fr(18, 24) == Fr(3, 4)),
  dict(u=3, e="Escribe <, > o = :   a) [[3|4]] ___ [[5|8]]     b) [[2|3]] ___ [[3|5]]",
       pasos=["a) Amplifica [[3|4]] por 2: [[6|8]]. Como 6 > 5, [[3|4]] > [[5|8]].",
              "b) Pasa las dos a quinceavos: [[2|3]] = [[10|15]] y [[3|5]] = [[9|15]]. Como 10 > 9, [[2|3]] > [[3|5]]."],
       r="a) >   b) >", check=lambda: Fr(3, 4) > Fr(5, 8) and Fr(2, 3) > Fr(3, 5)),
  dict(u=3, e="a) Escribe [[17|4]] como número mixto.   b) Escribe 2 [[3|5]] como fracción impropia.",
       pasos=["a) 17 : 4 = 4 y sobra 1. Son 4 enteros y [[1|4]]: 4 [[1|4]].",
              "b) 2 enteros son [[10|5]]. [[10|5]] + [[3|5]] = [[13|5]]."],
       r="a) 4 [[1|4]]   b) [[13|5]]", check=lambda: divmod(17, 4) == (4, 1) and 2 + Fr(3, 5) == Fr(13, 5)),
  dict(u=3, e="Calcula:  a) [[2|3]] + [[1|6]]     b) [[7|8]] − [[1|4]]",
       pasos=["a) [[2|3]] = [[4|6]]. Entonces [[4|6]] + [[1|6]] = [[5|6]].",
              "b) [[1|4]] = [[2|8]]. Entonces [[7|8]] − [[2|8]] = [[5|8]]."],
       r="a) [[5|6]]   b) [[5|8]]", check=lambda: Fr(2, 3) + Fr(1, 6) == Fr(5, 6) and Fr(7, 8) - Fr(1, 4) == Fr(5, 8)),
  dict(u=3, e="Escribe como número decimal:  a) [[3|10]]   b) [[45|100]]   c) [[7|1000]]",
       pasos=["a) 3 décimos: 0,3.", "b) 45 centésimos: 0,45.", "c) 7 milésimos: 0,007 (el 7 queda en el tercer lugar después de la coma)."],
       r="a) 0,3   b) 0,45   c) 0,007", check=lambda: Fr(3, 10) == Fr("0.3") and Fr(45, 100) == Fr("0.45") and Fr(7, 1000) == Fr("0.007")),
  dict(u=3, e="Calcula:  a) 3,75 + 2,6     b) 8,4 − 5,25",
       pasos=["a) Escribe 2,6 como 2,60 y suma con las comas alineadas: 3,75 + 2,60 = 6,35.",
              "b) Escribe 8,4 como 8,40: 8,40 − 5,25 = 3,15."],
       r="a) 6,35   b) 3,15", check=lambda: Fr("3.75") + Fr("2.6") == Fr("6.35") and Fr("8.4") - Fr("5.25") == Fr("3.15")),
  dict(u=3, e="Resuelve las ecuaciones:  a) x + 27 = 63     b) y − 15 = 48",
       pasos=["a) Para despejar x, resta 27: x = 63 − 27 = 36. Comprueba: 36 + 27 = 63. ✓",
              "b) Para despejar y, suma 15: y = 48 + 15 = 63. Comprueba: 63 − 15 = 48. ✓"],
       r="a) x = 36   b) y = 63", check=lambda: 36 + 27 == 63 and 63 - 15 == 48),
  # ---------- Unidad 4 ----------
  dict(u=4, e="Las temperaturas máximas de cinco días fueron 18, 21, 17, 23 y 21 °C. ¿Cuál fue la temperatura promedio?",
       pasos=["Suma los datos: 18 + 21 + 17 + 23 + 21 = 100.", "Hay 5 datos: 100 : 5 = 20."],
       r="20 °C", check=lambda: Fr(18 + 21 + 17 + 23 + 21, 5) == 20),
  dict(u=4, e="En una encuesta sobre la fruta favorita se anotaron estos palotes. Completa la frecuencia. ¿Qué fruta ganó? ¿Cuántos estudiantes respondieron?",
       fig=tabla(["Fruta", "Conteo", "Frecuencia"], [["Manzana 🍎", palotes(8), ""], ["Plátano 🍌", palotes(6), ""], ["Naranja 🍊", palotes(11), ""], ["Pera 🍐", palotes(3), ""]]),
       pasos=["Cada grupo cruzado son 5 palotes.", "Manzana 8, plátano 6, naranja 11 y pera 3.",
              "Ganó la naranja, con 11 votos.", "Total: 8 + 6 + 11 + 3 = 28 estudiantes."],
       r="Ganó la naranja; respondieron 28", check=lambda: max([("M", 8), ("P", 6), ("N", 11), ("Pe", 3)], key=lambda t: t[1])[0] == "N" and 8 + 6 + 11 + 3 == 28),
  dict(u=4, e="Observa el gráfico. a) ¿En qué mes se leyeron más libros?  b) ¿Cuántos libros más se leyeron en abril que en junio?  c) ¿Cuántos libros en total?",
       fig=barras([("Marzo", 12), ("Abril", 18), ("Mayo", 15), ("Junio", 9)], 3, 18, "Libros leídos por el 5° A", "Libros"),
       pasos=["La escala avanza de 3 en 3. Marzo 12, abril 18, mayo 15 y junio 9.",
              "a) La barra más alta es la de abril.", "b) 18 − 9 = 9 libros más.", "c) 12 + 18 + 15 + 9 = 54 libros."],
       r="a) Abril   b) 9   c) 54", check=lambda: 18 - 9 == 9 and 12 + 18 + 15 + 9 == 54),
  dict(u=4, e="El diagrama muestra los puntajes de un juego. a) ¿Cuántos datos hay?  b) ¿Cuál es el mayor y cuál el menor?",
       fig=tallo([23, 25, 28, 30, 34, 34, 37, 41, 46]),
       pasos=["Cada hoja es un dato: 23, 25, 28, 30, 34, 34, 37, 41 y 46.", "a) Son 9 datos.", "b) El mayor es 46 y el menor es 23."],
       r="a) 9   b) Mayor 46, menor 23", check=lambda: len([23, 25, 28, 30, 34, 34, 37, 41, 46]) == 9),
  dict(u=4, e="Se lanza un dado común (1 a 6). Escribe si es seguro, posible o imposible:  a) sale un número menor que 7  b) sale un 8  c) sale un número par",
       pasos=["a) Todos los números del dado son menores que 7: es seguro.", "b) El dado no tiene el 8: es imposible.",
              "c) Puede salir 2, 4 o 6, pero también un impar: es posible."],
       r="a) Seguro   b) Imposible   c) Posible",
       check=lambda: all(x < 7 for x in range(1, 7)) and 8 not in range(1, 7) and 0 < sum(1 for x in range(1, 7) if x % 2 == 0) < 6),
  dict(u=4, e="En una bolsa hay 6 bolitas rojas, 2 azules y 1 verde. Se saca una sin mirar. ¿De qué color es más probable que salga? ¿Y menos probable?",
       pasos=["Hay más rojas (6) que de cualquier otro color: es más probable sacar roja.", "Hay solo 1 verde: es el color menos probable."],
       r="Más probable: roja. Menos probable: verde", check=lambda: max({"r": 6, "a": 2, "v": 1}.items(), key=lambda t: t[1])[0] == "r"),
  dict(u=4, e="Tomás tiene las notas 5, 7 y 5. ¿Qué nota necesita en la cuarta prueba para que su promedio sea 6?",
       pasos=["Para tener promedio 6 con 4 notas, la suma debe ser 6 • 4 = 24.", "Ya tiene 5 + 7 + 5 = 17.", "Le falta 24 − 17 = 7."],
       r="Necesita un 7", check=lambda: Fr(5 + 7 + 5 + 7, 4) == 6),
]

LIBRO2 = [
  # ---------- Unidad 1 ----------
  dict(u=1, e="Escribe en palabras el número 6 040 300 y luego en forma desarrollada.",
       pasos=["Separa por grupos: 6 | 040 | 300.", "Se lee: seis millones cuarenta mil trescientos.", "Forma desarrollada: 6 000 000 + 40 000 + 300."],
       r="Seis millones cuarenta mil trescientos; 6 000 000 + 40 000 + 300", check=lambda: 6_000_000 + 40_000 + 300 == 6040300),
  dict(u=1, e="¿Qué número se forma con 3 unidades de millón, 5 centenas de mil, 2 unidades de mil y 7 decenas?",
       pasos=["3 UMi = 3 000 000,  5 CM = 500 000,  2 UM = 2 000  y  7 D = 70.", "3 000 000 + 500 000 + 2 000 + 70 = 3 502 070."],
       r="3 502 070", check=lambda: 3 * 10**6 + 5 * 10**5 + 2 * 10**3 + 7 * 10 == 3502070),
  dict(u=1, e="Escribe <, > o = :   a) 8 099 999 ___ 8 100 000     b) 25 340 000 ___ 25 304 000",
       pasos=["a) Los dos tienen 8 millones. En las centenas de mil: 0 es menos que 1. Entonces 8 099 999 < 8 100 000.",
              "b) Iguales hasta las centenas de mil (25 3…). En las decenas de mil: 4 es más que 0. Entonces 25 340 000 > 25 304 000."],
       r="a) <   b) >", check=lambda: 8099999 < 8100000 and 25340000 > 25304000),
  dict(u=1, e="Estima el resultado de 498 • 31 redondeando los factores. Después calcula el resultado exacto.",
       pasos=["498 es casi 500 y 31 es casi 30. Estimación: 500 • 30 = 15 000.",
              "Exacto: 498 • 30 = 14 940  y  498 • 1 = 498.", "14 940 + 498 = 15 438. Está cerca de la estimación. ✓"],
       r="Estimación 15 000; exacto 15 438", check=lambda: 500 * 30 == 15000 and 498 * 31 == 15438),
  dict(u=1, e="Calcula mentalmente:  a) 4 500 • 20     b) 36 000 : 40",
       pasos=["a) 45 • 2 = 90 y agregas los 3 ceros: 90 000.", "b) Quita un cero a cada número: 3 600 : 4 = 900."],
       r="a) 90 000   b) 900", check=lambda: 4500 * 20 == 90000 and 36000 // 40 == 900 and 36000 % 40 == 0),
  dict(u=1, e="Calcula 7 254 : 8. Escribe el cociente y el resto, y comprueba.",
       pasos=["72 : 8 = 9. Bajo el 5: 5 : 8 = 0. Bajo el 4: 54 : 8 = 6 y sobran 6.", "Cociente 906 y resto 6.",
              "Comprobación: 906 • 8 + 6 = 7 248 + 6 = 7 254. ✓"],
       r="Cociente 906, resto 6", check=lambda: divmod(7254, 8) == (906, 6)),
  dict(u=1, e="Usa la propiedad distributiva para calcular 7 • 48 (descompón el 48 en 40 + 8).",
       pasos=["7 • 48 = 7 • (40 + 8) = 7 • 40 + 7 • 8.", "7 • 40 = 280  y  7 • 8 = 56.", "280 + 56 = 336."],
       r="336", check=lambda: 7 * 48 == 7 * 40 + 7 * 8 == 336),
  dict(u=1, e="Un colegio compra 36 cajas de lápices con 24 lápices cada una y los reparte en partes iguales entre 8 cursos. ¿Cuántos lápices recibe cada curso?",
       pasos=["Total de lápices: 36 • 24 = 864.", "Reparto: 864 : 8 = 108."],
       r="108 lápices", check=lambda: 36 * 24 == 864 and divmod(864, 8) == (108, 0)),
  # ---------- Unidad 2 ----------
  dict(u=2, e="Transforma:  a) 2 500 m a km y m   b) 6 cm 4 mm a milímetros   c) 150 cm a m y cm",
       pasos=["a) 2 000 m son 2 km y sobran 500 m: 2 km 500 m.", "b) 6 cm = 60 mm, y 60 + 4 = 64 mm.", "c) 100 cm son 1 m y sobran 50 cm: 1 m 50 cm."],
       r="a) 2 km 500 m   b) 64 mm   c) 1 m 50 cm", check=lambda: divmod(2500, 1000) == (2, 500) and 6 * 10 + 4 == 64 and divmod(150, 100) == (1, 50)),
  dict(u=2, e="Una cancha rectangular mide 40 m de largo y 25 m de ancho. ¿Cuántos metros recorre quien le da una vuelta? ¿Cuál es su área?",
       pasos=["Una vuelta es el perímetro: 40 + 25 + 40 + 25 = 130 m.", "Área: 40 • 25 = 1 000 m²."],
       r="130 m;  1 000 m²", check=lambda: 2 * (40 + 25) == 130 and 40 * 25 == 1000),
  dict(u=2, e="Calcula el área de un triángulo de 14 cm de base y 9 cm de altura.",
       pasos=["Área = base • altura : 2.", "14 • 9 = 126.", "126 : 2 = 63 cm²."],
       r="63 cm²", check=lambda: Fr(14 * 9, 2) == 63),
  dict(u=2, e="Calcula el área de la figura (un rectángulo con un triángulo encima).", fig=CASA,
       pasos=["Rectángulo: 10 • 6 = 60 cm².", "Triángulo: 10 • 4 : 2 = 20 cm².", "Figura completa: 60 + 20 = 80 cm²."],
       r="80 cm²", check=lambda: 10 * 6 + Fr(10 * 4, 2) == 80),
  dict(u=2, e="Un trapecio tiene bases de 12 cm y 6 cm, y una altura de 7 cm. ¿Cuál es su área?",
       pasos=["Área = (base mayor + base menor) • altura : 2.", "12 + 6 = 18.", "18 • 7 = 126.", "126 : 2 = 63 cm²."],
       r="63 cm²", check=lambda: Fr((12 + 6) * 7, 2) == 63),
  dict(u=2, e="Ubica los puntos A(1, 2), B(6, 2), C(6, 5) y D(1, 5) y únelos en orden. ¿Qué figura se forma? Si cada cuadrado mide 1 cm², ¿cuál es su área?",
       fig=plano(n=7),
       pasos=["Al unir A, B, C y D se forma un rectángulo.", "De A a B hay 6 − 1 = 5 cuadrados de largo. De B a C hay 5 − 2 = 3 de alto.",
              "Área: 5 • 3 = 15 cm²."], sfig=plano([("A", 1, 2), ("B", 6, 2), ("C", 6, 5), ("D", 1, 5)], unir=True),
       r="Un rectángulo de 15 cm²", check=lambda: (6 - 1) * (5 - 2) == 15),
  dict(u=2, e="Un rectángulo tiene 48 cm² de área y su largo mide 8 cm. ¿Cuánto mide su ancho? ¿Cuál es su perímetro?",
       pasos=["Área = largo • ancho, entonces 8 • ancho = 48.", "Ancho: 48 : 8 = 6 cm.", "Perímetro: 8 + 6 + 8 + 6 = 28 cm."],
       r="Ancho 6 cm, perímetro 28 cm", check=lambda: 48 // 8 == 6 and 48 % 8 == 0 and 2 * (8 + 6) == 28),
  # ---------- Unidad 3 ----------
  dict(u=3, e="a) Amplifica [[3|4]] para que su denominador sea 20.   b) Simplifica [[25|35]].",
       pasos=["a) 4 • 5 = 20, entonces multiplica arriba y abajo por 5: [[15|20]].", "b) 25 y 35 se pueden dividir por 5: [[5|7]]."],
       r="a) [[15|20]]   b) [[5|7]]", check=lambda: Fr(15, 20) == Fr(3, 4) and Fr(25, 35) == Fr(5, 7)),
  dict(u=3, e="Ordena de menor a mayor:  [[1|2]],  [[3|8]],  [[3|4]],  [[5|8]]",
       pasos=["Pásalas a octavos: [[1|2]] = [[4|8]]  y  [[3|4]] = [[6|8]].", "Ahora compara los numeradores: 3 < 4 < 5 < 6."],
       r="[[3|8]] < [[1|2]] < [[5|8]] < [[3|4]]", check=lambda: sorted([Fr(1, 2), Fr(3, 8), Fr(3, 4), Fr(5, 8)]) == [Fr(3, 8), Fr(1, 2), Fr(5, 8), Fr(3, 4)]),
  dict(u=3, e="a) Escribe 3 [[1|4]] como fracción impropia.   b) Escribe [[23|6]] como número mixto.",
       pasos=["a) 3 enteros son [[12|4]]. [[12|4]] + [[1|4]] = [[13|4]].", "b) 23 : 6 = 3 y sobran 5. Son 3 enteros y [[5|6]]: 3 [[5|6]]."],
       r="a) [[13|4]]   b) 3 [[5|6]]", check=lambda: 3 + Fr(1, 4) == Fr(13, 4) and divmod(23, 6) == (3, 5)),
  dict(u=3, e="Pedro comió [[3|8]] de una pizza y Luisa comió [[1|4]]. ¿Qué fracción comieron entre los dos? ¿Qué fracción sobró?",
       pasos=["[[1|4]] = [[2|8]]. Juntos: [[3|8]] + [[2|8]] = [[5|8]].", "La pizza entera es [[8|8]]: [[8|8]] − [[5|8]] = [[3|8]]."],
       r="Comieron [[5|8]] y sobró [[3|8]]", check=lambda: Fr(3, 8) + Fr(1, 4) == Fr(5, 8) and 1 - Fr(5, 8) == Fr(3, 8)),
  dict(u=3, e="Escribe como fracción y como número decimal:  a) seis décimos   b) veinticinco centésimos   c) doce milésimos",
       pasos=["a) Seis décimos: [[6|10]] = 0,6.", "b) Veinticinco centésimos: [[25|100]] = 0,25.", "c) Doce milésimos: [[12|1000]] = 0,012."],
       r="a) [[6|10]] = 0,6   b) [[25|100]] = 0,25   c) [[12|1000]] = 0,012",
       check=lambda: Fr(6, 10) == Fr("0.6") and Fr(25, 100) == Fr("0.25") and Fr(12, 1000) == Fr("0.012")),
  dict(u=3, e="Ordena de mayor a menor:  0,7  ·  0,07  ·  0,75  ·  0,705",
       pasos=["Escríbelos con tres decimales: 0,700 · 0,070 · 0,750 · 0,705.", "Ahora compara como números enteros: 750 > 705 > 700 > 70."],
       r="0,75 > 0,705 > 0,7 > 0,07", check=lambda: sorted([Fr("0.7"), Fr("0.07"), Fr("0.75"), Fr("0.705")], reverse=True) == [Fr("0.75"), Fr("0.705"), Fr("0.7"), Fr("0.07")]),
  dict(u=3, e="Compré 1,5 kg de manzanas y 2,75 kg de naranjas. ¿Cuántos kilos llevo en total? Si mi bolsa resiste 5 kg, ¿cuántos kilos más le caben?",
       pasos=["Total: 1,50 + 2,75 = 4,25 kg.", "Lo que cabe: 5,00 − 4,25 = 0,75 kg."],
       r="4,25 kg en total; caben 0,75 kg más", check=lambda: Fr("1.5") + Fr("2.75") == Fr("4.25") and 5 - Fr("4.25") == Fr("0.75")),
  dict(u=3, e="a) Sofía tenía algunas láminas, le regalaron 18 y ahora tiene 65. Escribe una ecuación y resuélvela.   b) ¿Qué números naturales (1, 2, 3, …) cumplen x + 5 < 12?",
       pasos=["a) Si x son las láminas que tenía: x + 18 = 65. Entonces x = 65 − 18 = 47.",
              "b) x + 5 = 12 cuando x = 7. Para que sea menor que 12, x debe ser menor que 7.", "Cumplen: 1, 2, 3, 4, 5 y 6."],
       r="a) x + 18 = 65, x = 47   b) 1, 2, 3, 4, 5 y 6", check=lambda: 47 + 18 == 65 and [x for x in range(1, 20) if x + 5 < 12] == [1, 2, 3, 4, 5, 6]),
  # ---------- Unidad 4 ----------
  dict(u=4, e="Un equipo anotó estos goles en 6 partidos: 2, 0, 3, 1, 4 y 2. ¿Cuál es su promedio de goles por partido?",
       pasos=["Suma: 2 + 0 + 3 + 1 + 4 + 2 = 12. (El 0 también cuenta como partido).", "Hay 6 partidos: 12 : 6 = 2."],
       r="2 goles por partido", check=lambda: Fr(2 + 0 + 3 + 1 + 4 + 2, 6) == 2),
  dict(u=4, e="En una encuesta sobre la mascota favorita: perro 14, gato 9, pez 4 y otra 3. a) ¿Cuántas personas respondieron?  b) ¿Cuántas más prefieren perro que gato?  c) Dibuja un gráfico de barras en el cuadriculado.",
       pasos=["a) 14 + 9 + 4 + 3 = 30 personas.", "b) 14 − 9 = 5 personas más.",
              "c) Usa una escala de 2 en 2. Las barras deben llegar a 14, 9 (entre 8 y 10), 4 y 3 (entre 2 y 4)."],
       sfig=barras([("Perro", 14), ("Gato", 9), ("Pez", 4), ("Otra", 3)], 2, 14, "Mascota favorita", "Personas"),
       r="a) 30   b) 5", check=lambda: 14 + 9 + 4 + 3 == 30 and 14 - 9 == 5),
  dict(u=4, e="Observa el gráfico. a) ¿A qué hora hizo más calor?  b) ¿Cuántos grados subió la temperatura entre las 8 y las 14 horas?",
       fig=lineas([("8 h", 6), ("10 h", 9), ("12 h", 14), ("14 h", 17), ("16 h", 15), ("18 h", 11)], 3, 18, "Temperatura durante un día", "°C"),
       pasos=["Lee cada punto: 6, 9, 14, 17, 15 y 11 °C.", "a) El punto más alto está a las 14 horas (17 °C).", "b) 17 − 6 = 11 °C."],
       r="a) A las 14 h   b) 11 °C", check=lambda: max([6, 9, 14, 17, 15, 11]) == 17 and 17 - 6 == 11),
  dict(u=4, e="Ordena estos puntajes en un diagrama de tallo y hojas: 34, 27, 41, 35, 29, 38, 43, 30. ¿Cuántos puntajes son mayores que 35?",
       pasos=["Ordenados: 27, 29, 30, 34, 35, 38, 41, 43.", "Tallo 2: hojas 7 y 9. Tallo 3: hojas 0, 4, 5 y 8. Tallo 4: hojas 1 y 3.",
              "Mayores que 35: 38, 41 y 43. Son 3."], sfig=tallo([34, 27, 41, 35, 29, 38, 43, 30]),
       r="3 puntajes (38, 41 y 43)", check=lambda: sum(1 for v in [34, 27, 41, 35, 29, 38, 43, 30] if v > 35) == 3),
  dict(u=4, e="Una ruleta tiene 8 partes iguales: 4 azules, 3 amarillas y 1 roja. a) ¿Es más probable que salga azul o roja?  b) ¿Es posible que salga verde?",
       pasos=["a) Hay 4 partes azules y solo 1 roja: es más probable azul.", "b) No hay partes verdes: es imposible."],
       r="a) Azul   b) No, es imposible", check=lambda: 4 > 1 and 4 + 3 + 1 == 8),
  dict(u=4, e="Escribe si es seguro, posible, poco posible o imposible:  a) mañana el Sol sale por el este  b) al lanzar una moneda sale cara  c) sacar una bolita negra de una bolsa con solo bolitas blancas  d) lanzar dos dados y que sumen 12",
       pasos=["a) Siempre ocurre: seguro.", "b) Puede salir cara o sello: posible.", "c) No hay bolitas negras: imposible.",
              "d) Solo pasa si salen dos 6, uno de 36 resultados: poco posible."],
       r="a) Seguro   b) Posible   c) Imposible   d) Poco posible", check=lambda: sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == 12) == 1),
  dict(u=4, e="El promedio de cuatro números es 15. Tres de ellos son 12, 18 y 10. ¿Cuál es el cuarto número?",
       pasos=["Si el promedio de 4 números es 15, su suma es 15 • 4 = 60.", "Los tres conocidos suman 12 + 18 + 10 = 40.", "El cuarto es 60 − 40 = 20."],
       r="20", check=lambda: Fr(12 + 18 + 10 + 20, 4) == 15),
]

# ejercicios de cada unidad en cada libro
REPARTO = {1: 8, 2: 7, 3: 8, 4: 7}

def verificar():
    for nombre, libro in (("Libro 1", LIBRO1), ("Libro 2", LIBRO2)):
        assert len(libro) == 30, (nombre, len(libro))
        for u, k in REPARTO.items():
            assert sum(1 for x in libro if x["u"] == u) == k, (nombre, u)
        assert [x["u"] for x in libro] == sorted(x["u"] for x in libro), nombre
        for i, x in enumerate(libro, 1):
            assert x["check"](), f"{nombre}, ejercicio {i} no cuadra"
    return True

if __name__ == "__main__":
    print("OK" if verificar() else "ERROR")
