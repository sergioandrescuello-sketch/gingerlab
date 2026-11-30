/* 7° básico · Matemática · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "7b-ma-u2",
  curso: "7b", asig: "ma", n: 2,
  titulo: "Lenguaje algebraico y proporcionalidad",

  mate: {
    gen: ["alg_red", "alg_valor", "alg_dos", "ec_simple", "prop_dir", "prop_inv", "proporcion"],
    problemas: [
      { p: "Si x = 4, ¿cuánto vale la expresión 5x − 3?", r: "17", x: "5 · 4 − 3 = 20 − 3 = 17." },
      { p: "El doble de un número aumentado en 6 es 30. ¿Cuál es el número?", r: "12", x: "2x + 6 = 30, entonces 2x = 24 y x = 12." },
      { p: "Un número disminuido en 9 es igual a 16. ¿Cuál es el número?", r: "25", x: "x − 9 = 16, entonces x = 16 + 9 = 25." },
      { p: "Si 4 cuadernos cuestan $3.200, ¿cuánto cuestan 7 cuadernos?", r: "5600", u: "pesos", x: "Un cuaderno cuesta 3 200 : 4 = 800, y 7 · 800 = 5 600." },
      { p: "3 máquinas iguales hacen un trabajo en 8 horas. ¿Cuántas horas tardan 6 de esas máquinas?", r: "4", u: "horas", x: "Es proporción inversa: el doble de máquinas tarda la mitad. 3 · 8 = 24 y 24 : 6 = 4." },
      { p: "Una receta usa 3 huevos por cada 2 tazas de harina. ¿Cuántos huevos se necesitan para 8 tazas?", r: "12", u: "huevos", x: "8 tazas es 4 veces 2 tazas, así que se usan 4 · 3 = 12 huevos." },
      { p: "En un mapa de escala 1 : 100 000, dos ciudades están a 6 cm. ¿A cuántos km están en la realidad?", r: "6", u: "km", x: "6 · 100 000 = 600 000 cm, que son 6 000 m, o sea 6 km." },
      { p: "Un auto a 90 km/h tarda 2 horas en un viaje. ¿Cuántas horas tarda a 60 km/h?", r: "3", u: "horas", x: "La distancia es 90 · 2 = 180 km, y 180 : 60 = 3 horas." }
    ]
  },

  conceptos: [
    { t: "VARIABLE", d: "Letra que representa un número que puede cambiar", e: "🔤" },
    { t: "EXPRESIÓN", d: "Combinación de números, letras y signos de operaciones, como 3x + 2", e: "🧮" },
    { t: "TÉRMINO", d: "Cada parte de una expresión separada por un signo + o −", e: "🧩" },
    { t: "COEFICIENTE", d: "Número que multiplica a la parte con letras: en 5ab es el 5", e: "5️⃣" },
    { t: "FACTOR LITERAL", d: "Parte con letras de un término: en 5ab es ab", e: "🅰️" },
    { t: "SEMEJANTES", d: "Términos que tienen exactamente el mismo factor literal", e: "👯" },
    { t: "REDUCIR", d: "Sumar o restar los términos semejantes de una expresión", e: "🗜️" },
    { t: "VALORIZAR", d: "Reemplazar las letras por números y calcular el resultado", e: "🔁" },
    { t: "DOBLE", d: "Lo que se escribe 2x en lenguaje algebraico", e: "✌️" },
    { t: "TRIPLE", d: "Lo que se escribe 3x en lenguaje algebraico", e: "🥉" },
    { t: "RAZÓN", d: "Comparación de dos cantidades mediante una división, como 2 : 3", e: "🆚" },
    { t: "PROPORCIÓN", d: "Igualdad entre dos razones, como 2 : 3 = 4 : 6", e: "⚖️" },
    { t: "DIRECTA", d: "Proporcionalidad en que, si una variable aumenta al doble, la otra también", e: "📈" },
    { t: "INVERSA", d: "Proporcionalidad en que, si una variable aumenta al doble, la otra disminuye a la mitad", e: "📉" },
    { t: "CONSTANTE", d: "Valor k que no cambia en una relación de proporcionalidad", e: "🔒" },
    { t: "COCIENTE CONSTANTE", d: "Lo que se cumple en la proporción directa: y : x = k", e: "➗" },
    { t: "PRODUCTO CONSTANTE", d: "Lo que se cumple en la proporción inversa: x · y = k", e: "✖️" },
    { t: "ESCALA", d: "Razón entre una medida en un mapa o plano y la medida real", e: "🗺️" }
  ],

  preguntas: [
    { p: "¿Cómo se escribe «el triple de un número x»?", o: ["3x", "x + 3", "x³", "x : 3"], x: "El triple es multiplicar por 3: 3 · x, que se escribe 3x." },
    { p: "¿Cómo se escribe «un número aumentado en 7»?", o: ["n + 7", "7n", "n − 7", "n : 7"], x: "Aumentar en 7 es sumarle 7." },
    { p: "¿Qué significa la expresión x − 4?", o: ["Un número disminuido en 4", "El cuádruple de un número", "La cuarta parte de un número", "Cuatro veces un número"], x: "Restarle 4 a un número es disminuirlo en 4." },
    { p: "¿Cómo se escribe «la mitad de un número a»?", o: ["a/2", "2a", "a − 2", "a + 2"], x: "La mitad es dividir por 2." },
    { p: "En el término −7xy, ¿cuál es el coeficiente numérico?", o: ["−7", "7", "xy", "−7xy"], x: "El coeficiente es el número que multiplica a las letras, con su signo." },
    { p: "¿Cuál de estos pares son términos semejantes?", o: ["4ab y −ab", "3x y 3y", "2a y 2a²", "5m y 5"], x: "Son semejantes porque tienen el mismo factor literal: ab." },
    { p: "¿Cuánto es 5x + 3x − 2x reducido?", o: ["6x", "10x", "6x³", "8x"], x: "5 + 3 − 2 = 6, así que queda 6x." },
    { p: "¿Cuál es la forma reducida de 2a + 3b + 4a − b?", o: ["6a + 2b", "8ab", "6a + 4b", "2a + 7b"], x: "Se juntan las a: 2a + 4a = 6a. Se juntan las b: 3b − b = 2b." },
    { p: "Si x = 3, ¿cuánto vale 2x + 5?", o: ["11", "10", "25", "8"], x: "2 · 3 + 5 = 6 + 5 = 11." },
    { p: "Si a = 2 y b = −1, ¿cuánto vale a − b?", o: ["3", "1", "−3", "−1"], x: "2 − (−1) = 2 + 1 = 3." },
    { p: "En una caja hay 4 lápices rojos y 6 azules ✏️. ¿Cuál es la razón entre rojos y azules?", o: ["2 : 3", "3 : 2", "4 : 10", "6 : 4"], x: "4 : 6 se simplifica dividiendo por 2 y queda 2 : 3." },
    { p: "¿Cuál de estas igualdades es una proporción verdadera?", o: ["3 : 4 = 6 : 8", "3 : 4 = 4 : 3", "2 : 5 = 5 : 8", "1 : 2 = 2 : 3"], x: "3 : 4 y 6 : 8 tienen el mismo valor, 0,75." },
    { p: "Si 3 cuadernos cuestan $2 400, ¿cuánto cuestan 6 cuadernos 📓?", o: ["$4 800", "$1 200", "$7 200", "$2 400"], x: "Es proporción directa: el doble de cuadernos cuesta el doble." },
    { p: "4 pintores tardan 6 días en pintar una casa. ¿Cuántos días tardarán 8 pintores, al mismo ritmo?", o: ["3 días", "12 días", "6 días", "2 días"], x: "Es proporción inversa: el doble de pintores tarda la mitad. 4 · 6 = 8 · 3 = 24." },
    { p: "En una tabla, cuando x vale 2, y vale 10; cuando x vale 5, y vale 25. ¿Qué relación es?", o: ["Proporcional directa con k = 5", "Proporcional inversa con k = 20", "No es proporcional", "Proporcional directa con k = 2"], x: "10 : 2 = 5 y 25 : 5 = 5. El cociente es constante." },
    { p: "Si x · y = 36 siempre, ¿cuánto vale y cuando x = 4?", o: ["9", "32", "40", "144"], x: "4 · y = 36, entonces y = 36 : 4 = 9." },
    { p: "¿Qué forma tiene el gráfico de una proporción directa?", o: ["Una recta que pasa por el origen", "Una curva que nunca toca los ejes", "Una recta horizontal", "Un círculo"], x: "Los puntos de una proporción directa quedan en línea recta y parten en (0, 0)." },
    { p: "¿Cuál situación es de proporción inversa?", o: ["Velocidad y tiempo para recorrer un mismo camino", "Kilos de pan y su precio", "Horas trabajadas y sueldo por hora fija", "Litros de bencina y kilómetros recorridos"], x: "Si vas más rápido, tardas menos en recorrer el mismo camino." },
    { p: "En un mapa de escala 1 : 100 000, 2 cm equivalen en la realidad a…", o: ["2 km", "200 m", "20 km", "2 m"], x: "2 · 100 000 = 200 000 cm, que son 2 000 m, o sea 2 km." },
    { p: "Una receta usa 2 tazas de harina por cada 3 huevos 🥚. Con 9 huevos, ¿cuántas tazas se usan?", o: ["6", "3", "4", "18"], x: "9 huevos son el triple de 3, así que se usa el triple de harina: 2 · 3 = 6." }
  ],

  frases: [
    { f: "Una letra que representa un número que puede cambiar se llama ___.", o: ["variable", "constante", "razón"] },
    { f: "En el término 8m, el número 8 es el coeficiente ___.", o: ["numérico", "literal", "inverso"] },
    { f: "Solo se pueden sumar o restar términos ___.", o: ["semejantes", "distintos", "negativos"] },
    { f: "Reemplazar las letras por números y calcular es ___ una expresión.", o: ["valorizar", "reducir", "graficar"] },
    { f: "El doble de un número aumentado en 1 se escribe 2x ___ 1.", o: ["+", "−", "·"] },
    { f: "Una igualdad entre dos razones se llama ___.", o: ["proporción", "expresión", "escala"] },
    { f: "En la proporción directa, el ___ entre las variables es constante.", o: ["cociente", "producto", "resto"] },
    { f: "En la proporción inversa, el ___ entre las variables es constante.", o: ["producto", "cociente", "promedio"] },
    { f: "Si un auto va más rápido, tarda ___ tiempo en recorrer el mismo camino.", o: ["menos", "más", "el mismo"] },
    { f: "3a + 2a = ___", o: ["5a", "6a", "5a²"] }
  ]
});
