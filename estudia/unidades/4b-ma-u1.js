/* 4° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-ma-u1",
  curso: "4b", asig: "ma", n: 1,
  titulo: "Números hasta 10 000, operaciones y ecuaciones",

  mate: {
    gen: ["b4_suma", "b4_resta", "b4_mult", "b4_tabla", "b4_div", "b4_valor", "b4_redondeo", "b4_ec"],
    problemas: [
      { p: "En un estadio hay 3 450 personas en la tribuna norte y 2 875 en la sur. ¿Cuántas personas hay en total?", r: "6325", u: "personas", x: "3 450 + 2 875 = 6 325." },
      { p: "Una tienda tenía 5 000 stickers y vendió 1 760. ¿Cuántos le quedan?", r: "3240", u: "stickers", x: "5 000 − 1 760 = 3 240." },
      { p: "Cada caja trae 24 lápices. ¿Cuántos lápices hay en 6 cajas?", r: "144", u: "lápices", x: "24 • 6 = 144." },
      { p: "Se reparten 96 galletas en 8 bolsas iguales. ¿Cuántas galletas lleva cada bolsa?", r: "12", u: "galletas", x: "96 : 8 = 12, porque 8 • 12 = 96." },
      { p: "Tomás tenía algunas láminas. Le regalaron 125 y ahora tiene 400. ¿Cuántas tenía?", r: "275", u: "láminas", x: "x + 125 = 400, entonces x = 400 − 125 = 275." },
      { p: "Un libro tiene 1 200 páginas. Si lees 300 cada semana, ¿en cuántas semanas lo terminas?", r: "4", u: "semanas", x: "1 200 : 300 = 4." },
      { p: "Un bus lleva 45 pasajeros en cada viaje. ¿Cuántos pasajeros lleva en 7 viajes?", r: "315", u: "pasajeros", x: "45 • 7 = 280 + 35 = 315." },
      { p: "La secuencia suma 250 cada vez: 500, 750, 1 000… ¿Qué número sigue?", r: "1250", x: "1 000 + 250 = 1 250." }
    ]
  },

  conceptos: [
    { t: "UNIDAD DE MIL", d: "Grupo de 1 000 unidades", e: "🏆" },
    { t: "CENTENA", d: "Grupo de 100 unidades", e: "💯" },
    { t: "VALOR POSICIONAL", d: "Lo que vale un dígito según el lugar que ocupa", e: "📋" },
    { t: "DESCOMPONER", d: "Separar un número en partes, como 3 000 + 400 + 5", e: "🧩" },
    { t: "REDONDEAR", d: "Cambiar un número por la decena, centena o mil más cercana", e: "🎯" },
    { t: "ESTIMAR", d: "Calcular un resultado aproximado", e: "🤔" },
    { t: "FACTOR", d: "Cada uno de los números que se multiplican", e: "✖️" },
    { t: "PRODUCTO", d: "Resultado de una multiplicación", e: "🎁" },
    { t: "DIVIDENDO", d: "En una división, la cantidad que se reparte", e: "🍬" },
    { t: "DIVISOR", d: "En una división, en cuántos grupos se reparte", e: "👥" },
    { t: "COCIENTE", d: "Resultado de una división", e: "➗" },
    { t: "RESTO", d: "Lo que sobra al terminar una división", e: "🧺" },
    { t: "DOBLE", d: "Lo que se obtiene al multiplicar por 2", e: "✌️" },
    { t: "DISTRIBUTIVA", d: "Propiedad: 6 • 14 = 6 • 10 + 6 • 4", e: "🔀" },
    { t: "PATRÓN", d: "Regla que se repite en una secuencia de números", e: "🔁" },
    { t: "ECUACIÓN", d: "Igualdad que tiene un valor desconocido", e: "⚖️" },
    { t: "INECUACIÓN", d: "Desigualdad con un valor desconocido; tiene varias soluciones", e: "🐊" },
    { t: "INCÓGNITA", d: "Valor desconocido que se escribe con una letra o un símbolo", e: "❓" }
  ],

  preguntas: [
    { p: "¿Qué número tiene 6 unidades de mil, 3 centenas, 0 decenas y 8 unidades?", o: ["6 308", "6 380", "638", "63 008"], x: "6 000 + 300 + 0 + 8 = 6 308." },
    { p: "¿Cuánto vale el 4 en el número 7 452?", o: ["400", "4", "40", "4 000"], x: "El 4 está en el lugar de las centenas, así que vale 400." },
    { p: "¿Cómo se escribe con cifras «ocho mil cincuenta»?", o: ["8 050", "8 500", "850", "8 005"], x: "8 unidades de mil, 0 centenas, 5 decenas y 0 unidades: 8 050." },
    { p: "¿Qué signo va?  5 089 __ 5 098", o: ["<", ">", "="], x: "Las unidades de mil y las centenas son iguales; 8 decenas es menos que 9 decenas." },
    { p: "¿Cuál lista está ordenada de menor a mayor?", o: ["2 999, 3 090, 3 900", "3 900, 3 090, 2 999", "3 090, 2 999, 3 900"], x: "2 999 tiene solo 2 unidades de mil; entre 3 090 y 3 900, el segundo tiene más centenas." },
    { p: "Redondea 4 670 a la unidad de mil más cercana.", o: ["5 000", "4 000", "4 700", "4 600"], x: "4 670 está entre 4 000 y 5 000, y está más cerca de 5 000." },
    { p: "Redondea 3 240 a la centena más cercana.", o: ["3 200", "3 300", "3 000", "3 250"], x: "3 240 está entre 3 200 y 3 300; como 40 es menos que 50, queda en 3 200." },
    { p: "2 345 + 1 678 = ?", o: ["4 023", "3 913", "4 013", "3 023"], x: "5 + 8 = 13, llevo 1. 4 + 7 + 1 = 12, llevo 1. 3 + 6 + 1 = 10, llevo 1. 2 + 1 + 1 = 4." },
    { p: "5 000 − 1 250 = ?", o: ["3 750", "4 250", "3 850", "6 250"], x: "Desde 1 250, sumo 750 para llegar a 2 000 y luego 3 000 más: 750 + 3 000 = 3 750." },
    { p: "¿Cuál es la mejor estimación de 2 980 + 4 010?", o: ["7 000", "6 000", "8 000", "700"], x: "2 980 es casi 3 000 y 4 010 es casi 4 000: 3 000 + 4 000 = 7 000." },
    { p: "Para calcular 25 • 8 duplico el 25 y divido por 2 el 8: 50 • 4. ¿Cuánto da?", o: ["200", "100", "250", "33"], x: "Si un factor se duplica y el otro se divide por 2, el producto no cambia: 50 • 4 = 200." },
    { p: "Multiplicar un número por 4 es lo mismo que calcular…", o: ["El doble del doble", "La mitad", "El triple", "El doble más 4"], x: "4 = 2 • 2. Por ejemplo, 15 • 4: el doble de 15 es 30 y el doble de 30 es 60." },
    { p: "7 • 23 = 7 • 20 + 7 • 3. ¿Cuánto da?", o: ["161", "143", "210", "30"], x: "7 • 20 = 140 y 7 • 3 = 21. 140 + 21 = 161." },
    { p: "124 • 3 = ?", o: ["372", "362", "127", "312"], x: "3 • 4 = 12, anoto 2 y llevo 1. 3 • 2 + 1 = 7. 3 • 1 = 3: 372." },
    { p: "84 : 4 = ?", o: ["21", "22", "12", "80"], x: "84 = 80 + 4. 80 : 4 = 20 y 4 : 4 = 1. 20 + 1 = 21." },
    { p: "Al dividir 47 : 5, ¿cuál es el resto?", o: ["2", "0", "7", "9"], x: "5 • 9 = 45 y 47 − 45 = 2. El cociente es 9 y sobran 2." },
    { p: "Resuelve la ecuación: x + 15 = 40", o: ["25", "55", "15", "40"], x: "¿Qué número sumado con 15 da 40? 40 − 15 = 25." },
    { p: "¿Qué número cumple la inecuación x + 3 < 8?", o: ["2", "5", "6", "8"], x: "2 + 3 = 5, que es menor que 8. Con 5 se obtiene 8, que no es menor que 8." },
    { p: "¿Qué número sigue? 1 250, 1 500, 1 750, …", o: ["2 000", "1 850", "1 800", "2 250"], x: "El patrón es sumar 250: 1 750 + 250 = 2 000." },
    { p: "En un colegio 🏫 hay 6 cursos de 32 estudiantes cada uno. ¿Cuántos estudiantes son?", o: ["192", "182", "212", "38"], x: "6 • 32 = 6 • 30 + 6 • 2 = 180 + 12 = 192." }
  ],

  frases: [
    { f: "10 centenas forman 1 ___ de mil.", o: ["unidad", "decena", "centena"] },
    { f: "En 8 315, el dígito 3 está en el lugar de las ___.", o: ["centenas", "decenas", "unidades"] },
    { f: "5 000 + 600 + 40 + 2 = ___", o: ["5 642", "5 624", "5 462"] },
    { f: "2 568 redondeado a la centena más cercana es ___.", o: ["2 600", "2 500", "3 000"] },
    { f: "El resultado de una multiplicación se llama ___.", o: ["producto", "cociente", "resto"] },
    { f: "En una división, lo que sobra se llama ___.", o: ["resto", "factor", "producto"] },
    { f: "Cualquier número multiplicado por 0 da ___.", o: ["0", "1", "10"] },
    { f: "9 • 4 = ___", o: ["36", "32", "13"] },
    { f: "Una ecuación es una igualdad y una inecuación es una ___.", o: ["desigualdad", "suma", "fracción"] },
    { f: "Si x − 20 = 30, entonces x vale ___.", o: ["50", "10", "30"] }
  ]
});
