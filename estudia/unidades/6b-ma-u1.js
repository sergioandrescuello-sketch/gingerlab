/* 6° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "6b-ma-u1",
  curso: "6b", asig: "ma", n: 1,
  titulo: "Operaciones, múltiplos, fracciones, decimales y porcentajes",

  mate: {
    gen: ["s6_mcm", "s6_factores", "s6_operac", "s6_mixto", "s6_fsuma", "s6_dec_suma", "s6_dec_mult", "s6_dec_div", "s6_porc", "s6_porc_frac"],
    problemas: [
      { p: "Un bus pasa cada 4 minutos y otro cada 6. Si salen juntos, ¿en cuántos minutos vuelven a salir juntos?", r: "12", u: "minutos", x: "Es el MCM de 4 y 6: los múltiplos de 4 son 4, 8, 12… y los de 6 son 6, 12… El primero común es 12." },
      { p: "Compras 3 cuadernos de $1.200 y pagas con $5.000. ¿Cuánto vuelto recibes?", r: "1400", u: "pesos", x: "3 · 1 200 = 3 600, y 5 000 − 3 600 = 1 400." },
      { p: "Una pizza tiene 8 trozos. Ana come 3/8 y Luis 1/4. ¿Qué fracción de la pizza comieron?", r: "5/8", x: "1/4 = 2/8, entonces 3/8 + 2/8 = 5/8." },
      { p: "Una cinta mide 2,4 m y se corta en 3 partes iguales. ¿Cuánto mide cada parte?", r: "0,8", u: "m", x: "2,4 : 3 = 0,8." },
      { p: "Un lápiz cuesta $350. ¿Cuánto cuestan 6 lápices?", r: "2100", u: "pesos", x: "350 · 6 = 2 100." },
      { p: "En un curso de 40 estudiantes, el 25 % usa lentes. ¿Cuántos usan lentes?", r: "10", u: "estudiantes", x: "El 25 % es la cuarta parte: 40 : 4 = 10." },
      { p: "Una polera cuesta $8.000 y tiene 10 % de descuento. ¿Cuánto se paga?", r: "7200", u: "pesos", x: "El 10 % de 8 000 es 800, y 8 000 − 800 = 7 200." },
      { p: "Una botella tiene 1,5 litros de jugo y se toman 0,75 litros. ¿Cuánto jugo queda?", r: "0,75", u: "litros", x: "1,50 − 0,75 = 0,75." }
    ]
  },

  conceptos: [
    { t: "MÚLTIPLO", d: "Resultado de multiplicar un número por 0, 1, 2, 3…", e: "✖️" },
    { t: "FACTOR", d: "Número que divide a otro de forma exacta (también se llama divisor)", e: "🧩" },
    { t: "PRIMO", d: "Número con exactamente dos factores: el 1 y él mismo", e: "💎" },
    { t: "COMPUESTO", d: "Número que tiene más de dos factores", e: "🧱" },
    { t: "MCM", d: "El menor múltiplo común de dos o más números, sin contar el 0", e: "🤝" },
    { t: "CRIBA", d: "Método de tachar múltiplos en una tabla para encontrar los números primos", e: "🧺" },
    { t: "PARÉNTESIS", d: "Signos que indican la operación que se resuelve primero", e: "( )" },
    { t: "FRACCIÓN IMPROPIA", d: "Fracción cuyo numerador es mayor que el denominador", e: "🍕" },
    { t: "NÚMERO MIXTO", d: "Parte entera junto a una fracción propia, como 2 1/4", e: "🥧" },
    { t: "EQUIVALENTES", d: "Fracciones que representan la misma parte del entero", e: "⚖️" },
    { t: "IRREDUCIBLE", d: "Fracción que ya no se puede simplificar más", e: "🔒" },
    { t: "AMPLIFICAR", d: "Multiplicar numerador y denominador por el mismo número", e: "🔍" },
    { t: "SIMPLIFICAR", d: "Dividir numerador y denominador por el mismo número", e: "✂️" },
    { t: "DECIMAL", d: "Número escrito con coma para mostrar partes del entero", e: "🔢" },
    { t: "RAZÓN", d: "Comparación entre dos cantidades mediante una división", e: "🆚" },
    { t: "ANTECEDENTE", d: "Primer término de una razón", e: "1️⃣" },
    { t: "CONSECUENTE", d: "Segundo término de una razón", e: "2️⃣" },
    { t: "PORCENTAJE", d: "Razón cuyo consecuente es 100; se escribe con el signo %", e: "💯" }
  ],

  preguntas: [
    { p: "¿Cuánto es 6 + 4 · 3?", o: ["18", "30", "13", "24"], x: "Primero se multiplica: 4 · 3 = 12, y luego 6 + 12 = 18." },
    { p: "¿Cuánto es (6 + 4) · 3?", o: ["30", "18", "13", "24"], x: "Primero lo que está entre paréntesis: 6 + 4 = 10, y luego 10 · 3 = 30." },
    { p: "¿Cuánto es 20 − 12 : 4?", o: ["17", "2", "8", "5"], x: "Primero la división: 12 : 4 = 3, y luego 20 − 3 = 17." },
    { p: "¿Cuál de estos números es primo?", o: ["13", "15", "21", "27"], x: "13 solo se puede dividir de forma exacta por 1 y por 13." },
    { p: "¿Cuál de estos números es compuesto?", o: ["9", "7", "11", "2"], x: "9 tiene tres factores: 1, 3 y 9." },
    { p: "¿Cuáles son todos los factores de 12?", o: ["1, 2, 3, 4, 6 y 12", "2, 4, 6 y 12", "1, 2, 3 y 4", "12, 24 y 36"], x: "Todos esos números dividen a 12 sin dejar resto." },
    { p: "¿Cuál es el mínimo común múltiplo de 4 y 6?", o: ["12", "24", "2", "10"], x: "Múltiplos de 4: 4, 8, 12… Múltiplos de 6: 6, 12… El primero que comparten es 12." },
    { p: "Un bus 🚌 pasa cada 3 minutos y otro cada 5. Si salen juntos, ¿en cuántos minutos vuelven a coincidir?", o: ["15", "8", "5", "30"], x: "Se busca el MCM de 3 y 5, que es 15." },
    { p: "¿Qué número mixto es igual a 7/3?", o: ["2 1/3", "1 2/3", "3 1/7", "2 2/3"], x: "7 tercios son 2 enteros (6 tercios) y sobra 1 tercio." },
    { p: "¿Qué fracción impropia es igual a 1 3/4?", o: ["7/4", "4/7", "13/4", "5/4"], x: "1 entero son 4/4; más 3/4 da 7/4." },
    { p: "¿Cuánto es 1/2 + 1/3?", o: ["5/6", "2/5", "2/6", "1/6"], x: "Se igualan denominadores: 3/6 + 2/6 = 5/6." },
    { p: "¿Cuánto es 3/4 − 1/8?", o: ["5/8", "2/4", "1/2", "2/8"], x: "3/4 = 6/8, y 6/8 − 1/8 = 5/8." },
    { p: "¿Cuánto es 2,5 · 4?", o: ["10", "8", "6,5", "100"], x: "2,5 · 4 = 10. También: 2 · 4 = 8 y 0,5 · 4 = 2." },
    { p: "¿Cuánto es 0,3 · 0,2?", o: ["0,06", "0,6", "6", "0,5"], x: "3 · 2 = 6 y hay dos cifras decimales en total: 0,06." },
    { p: "¿Cuánto es 7,5 : 3?", o: ["2,5", "25", "0,25", "3,5"], x: "7,5 : 3 = 2,5, porque 2,5 · 3 = 7,5." },
    { p: "En un curso hay 12 niñas y 18 niños. ¿Cuál es la razón entre niñas y niños?", o: ["12 : 18", "18 : 12", "12 : 30", "30 : 12"], x: "Se escribe primero lo que se nombra primero: niñas (12) a niños (18)." },
    { p: "¿Cuánto es el 50 % de 80?", o: ["40", "50", "30", "8"], x: "El 50 % es la mitad: 80 : 2 = 40." },
    { p: "¿Cuánto es el 10 % de 350?", o: ["35", "3,5", "10", "340"], x: "El 10 % es la décima parte: 350 : 10 = 35." },
    { p: "¿Qué porcentaje es igual a 1/4?", o: ["25 %", "4 %", "14 %", "40 %"], x: "1/4 = 25/100 = 25 %." },
    { p: "Una polera 👕 cuesta $10 000 y tiene 20 % de descuento. ¿Cuánto se descuenta?", o: ["$2 000", "$200", "$8 000", "$20 000"], x: "El 20 % de 10 000 es 2 000." }
  ],

  frases: [
    { f: "En una operación combinada, la multiplicación se resuelve ___ que la suma.", o: ["antes", "después", "al mismo tiempo"] },
    { f: "Un número que solo tiene dos factores es un número ___.", o: ["primo", "compuesto", "mixto"] },
    { f: "Los números 3, 6, 9 y 12 son ___ de 3.", o: ["múltiplos", "factores", "primos"] },
    { f: "El MCM de 2 y 5 es ___.", o: ["10", "7", "1"] },
    { f: "5/2 es una fracción ___.", o: ["impropia", "propia", "unitaria"] },
    { f: "2/4 y 1/2 son fracciones ___.", o: ["equivalentes", "impropias", "mixtas"] },
    { f: "Para sumar fracciones con distinto denominador, primero hay que ___ los denominadores.", o: ["igualar", "sumar", "borrar"] },
    { f: "1,2 · 3 = ___", o: ["3,6", "36", "0,36"] },
    { f: "En la razón 3 : 5, el número 3 es el ___.", o: ["antecedente", "consecuente", "porcentaje"] },
    { f: "El 100 % de una cantidad es la cantidad ___.", o: ["completa", "a la mitad", "dividida en diez"] }
  ]
});
