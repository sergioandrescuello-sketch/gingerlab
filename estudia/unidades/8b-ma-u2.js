/* 8° básico · Matemática · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "8b-ma-u2",
  curso: "8b", asig: "ma", n: 2,
  titulo: "Expresiones algebraicas, ecuaciones, inecuaciones y funciones",

  mate: {
    gen: ["alg_valor", "ec_lineal", "ec_dos", "inec_min", "fun_eval", "fun_pend"],
    problemas: [
      { p: "Pienso un número, lo multiplico por 3 y le sumo 7. Obtengo 31. ¿Qué número pensé?", r: "8", x: "3n + 7 = 31, entonces 3n = 24 y n = 8." },
      { p: "El largo de un rectángulo es el doble de su ancho y su perímetro es 36 cm. ¿Cuánto mide el ancho?", r: "6", u: "cm", x: "2 · (2a + a) = 6a = 36, entonces a = 6." },
      { p: "Un plan de celular cobra $8.000 fijos más $50 por minuto extra. Pagaste $9.500. ¿Cuántos minutos extra hablaste?", r: "30", u: "minutos", x: "8 000 + 50m = 9 500, entonces 50m = 1 500 y m = 30." },
      { p: "Si f(x) = 5x − 3, ¿cuánto es f(−2)?", r: "−13", x: "5 · (−2) − 3 = −10 − 3 = −13." },
      { p: "Sofía y su hermano, que tiene 4 años más que ella, suman 28 años. ¿Qué edad tiene Sofía?", r: "12", u: "años", x: "x + (x + 4) = 28, entonces 2x = 24 y x = 12." },
      { p: "Tienes $10.000 y cada cuaderno cuesta $1.200. ¿Cuántos cuadernos puedes comprar como máximo?", r: "8", u: "cuadernos", x: "1 200x ≤ 10 000 da x ≤ 8,33…; el mayor entero es 8." },
      { p: "Un taxi cobra $300 al subir y $150 por cada 200 m. ¿Cuánto cuesta un viaje de 2 km?", r: "1800", u: "pesos", x: "2 km = 2 000 m = 10 tramos de 200 m: 300 + 10 · 150 = 1 800." },
      { p: "Tres números consecutivos suman 51. ¿Cuál es el menor?", r: "16", x: "n + (n + 1) + (n + 2) = 51, entonces 3n = 48 y n = 16." }
    ]
  },

  conceptos: [
    { t: "VARIABLE", d: "Letra que representa un valor que puede cambiar", e: "🔤" },
    { t: "COEFICIENTE", d: "Número que multiplica a la parte literal de un término, como el 5 en 5x", e: "🔢" },
    { t: "FACTOR LITERAL", d: "Parte de un término formada por letras y sus exponentes", e: "🅰️" },
    { t: "SEMEJANTES", d: "Términos con el mismo factor literal, que se pueden sumar o restar", e: "👯" },
    { t: "REDUCIR", d: "Juntar los términos semejantes de una expresión", e: "🧹" },
    { t: "ECUACIÓN", d: "Igualdad con una o más incógnitas", e: "⚖️" },
    { t: "INCÓGNITA", d: "Valor desconocido que se busca al resolver una ecuación", e: "❓" },
    { t: "SOLUCIÓN", d: "Valor que hace verdadera una ecuación o una inecuación", e: "✅" },
    { t: "INECUACIÓN", d: "Desigualdad con incógnitas, que usa signos como < o >", e: "↔️" },
    { t: "INTERVALO", d: "Conjunto de todos los números que están entre dos valores", e: "📏" },
    { t: "FUNCIÓN", d: "Relación en que a cada valor de x le corresponde un único valor de y", e: "🔗" },
    { t: "IMAGEN", d: "Valor de y que le corresponde a un valor de x en una función", e: "🎯" },
    { t: "PREIMAGEN", d: "Valor de x que se reemplaza en una función", e: "🚪" },
    { t: "DEPENDIENTE", d: "Variable cuyo valor depende de otra; en una función es y", e: "🪝" },
    { t: "PENDIENTE", d: "Número m que indica cuánto sube o baja una recta por cada unidad que se avanza en x", e: "⛰️" },
    { t: "LINEAL", d: "Función de la forma f(x) = m · x, cuya gráfica pasa por el origen", e: "📈" },
    { t: "AFÍN", d: "Función de la forma f(x) = m · x + c, con c distinto de 0", e: "📉" },
    { t: "ORIGEN", d: "Punto (0, 0) del plano cartesiano", e: "✳️" }
  ],

  preguntas: [
    { p: "¿Cuál es el resultado de reducir 5x + 3y − 2x + y?", o: ["3x + 4y", "7x + 4y", "3x + 2y", "7xy"], x: "Se juntan los semejantes: 5x − 2x = 3x y 3y + y = 4y." },
    { p: "En el término −7a²b, ¿cuál es el coeficiente numérico?", o: ["−7", "7", "2", "a²b"], x: "El coeficiente es el número que acompaña a las letras, con su signo." },
    { p: "¿Cuál de estos pares son términos semejantes?", o: ["4x² y −x²", "3x y 3y", "2x y 2x²", "5ab y 5a"], x: "Son semejantes si tienen exactamente las mismas letras con los mismos exponentes." },
    { p: "¿Cuánto es 3 · (2x − 4)?", o: ["6x − 12", "6x − 4", "5x − 7", "6x + 12"], x: "Se multiplica el 3 por cada término: 3 · 2x = 6x y 3 · (−4) = −12." },
    { p: "¿Cuánto vale 2x + 5 si x = −3?", o: ["−1", "11", "1", "−11"], x: "2 · (−3) + 5 = −6 + 5 = −1." },
    { p: "¿Cuál es la solución de x + 9 = 4?", o: ["x = −5", "x = 5", "x = 13", "x = −13"], x: "Se resta 9 a ambos lados: x = 4 − 9 = −5." },
    { p: "¿Cuál es la solución de 3x − 7 = 11?", o: ["x = 6", "x = 4/3", "x = 18", "x = 12"], x: "3x = 18, y al dividir por 3, x = 6." },
    { p: "¿Cuál es la solución de x/4 + 1 = 6?", o: ["x = 20", "x = 28", "x = 5/4", "x = 24"], x: "x/4 = 5, y al multiplicar por 4, x = 20." },
    { p: "El doble de un número, menos 3, es 15. ¿Cuál es el número?", o: ["9", "6", "12", "18"], x: "2n − 3 = 15, entonces 2n = 18 y n = 9." },
    { p: "¿Cuál es la solución de x + 4 < 10?", o: ["x < 6", "x > 6", "x < 14", "x = 6"], x: "Se resta 4 a ambos lados y la desigualdad se mantiene: x < 6." },
    { p: "¿Cuál de estos números cumple 2x > 8?", o: ["5", "4", "3", "0"], x: "2x > 8 significa x > 4. El 4 no sirve porque 2 · 4 = 8 no es mayor que 8." },
    { p: "Si se multiplican ambos lados de una inecuación por un número negativo, ¿qué pasa con el signo?", o: ["Se invierte", "Se mantiene", "Se convierte en =", "Desaparece"], x: "Por ejemplo, 2 < 5, pero −2 > −5: al multiplicar por −1 el signo se da vuelta." },
    { p: "Si f(x) = 3x − 2, ¿cuánto es f(4)?", o: ["10", "12", "14", "5"], x: "Se reemplaza x por 4: 3 · 4 − 2 = 10." },
    { p: "Si f(x) = 2x + 1, ¿cuál es la preimagen de 9?", o: ["4", "19", "5", "8"], x: "2x + 1 = 9, entonces 2x = 8 y x = 4." },
    { p: "¿Cuál de estas funciones es lineal?", o: ["f(x) = 5x", "f(x) = 5x + 2", "f(x) = x + 1", "f(x) = 3"], x: "Una función lineal tiene la forma m · x, sin número sumado: su gráfica pasa por el origen." },
    { p: "En f(x) = −2x + 7, ¿cuál es la pendiente?", o: ["−2", "7", "2", "−7"], x: "En f(x) = m · x + c, la pendiente es m, el número que multiplica a x." },
    { p: "En f(x) = 4x − 3, ¿cuál es el coeficiente de posición?", o: ["−3", "4", "3", "1"], x: "El coeficiente de posición es c, el número que se suma: indica dónde la recta corta al eje Y." },
    { p: "¿Cuál es la pendiente de la recta que pasa por (1, 2) y (3, 8)?", o: ["3", "6", "2", "1/3"], x: "m = (8 − 2) / (3 − 1) = 6 / 2 = 3." },
    { p: "Si la pendiente de una función es negativa, ¿cómo es la función?", o: ["Decreciente", "Creciente", "Constante", "No es función"], x: "Con m < 0, a medida que x aumenta, y disminuye." },
    { p: "Un taxi 🚕 cobra $500 por subirse y $200 por cada km. ¿Qué función da el precio de x km?", o: ["f(x) = 200x + 500", "f(x) = 500x + 200", "f(x) = 700x", "f(x) = 200x"], x: "Lo que cambia con los km es 200x, y lo fijo es 500. Es una función afín." }
  ],

  frases: [
    { f: "Solo se pueden sumar o restar los términos ___.", o: ["semejantes", "distintos", "negativos"] },
    { f: "En 6x, el número 6 es el ___ numérico.", o: ["coeficiente", "exponente", "factor literal"] },
    { f: "Una ecuación es una ___ que tiene incógnitas.", o: ["igualdad", "desigualdad", "potencia"] },
    { f: "Al resolver una ecuación, lo que se hace a un lado se debe hacer al ___ lado.", o: ["otro", "mismo", "primer"] },
    { f: "Una inecuación es una ___ con incógnitas.", o: ["desigualdad", "igualdad", "fracción"] },
    { f: "Al multiplicar una inecuación por un número negativo, el signo de desigualdad se ___.", o: ["invierte", "mantiene", "borra"] },
    { f: "En una función, a cada valor de x le corresponde un ___ valor de y.", o: ["único", "doble", "negativo"] },
    { f: "La gráfica de una función lineal siempre pasa por el ___.", o: ["origen", "punto (1, 1)", "eje X en 5"] },
    { f: "Si la pendiente es positiva, la función es ___.", o: ["creciente", "decreciente", "constante"] },
    { f: "En f(x) = m · x + c, el valor c se llama coeficiente de ___.", o: ["posición", "pendiente", "variación"] }
  ]
});
