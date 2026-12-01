/* Puente de verano 4° → 5° básico · Matemática (Escuela de verano, Gin/Ger Lab). Contenido original. */
EJ.unidad({
  id: "5b-ma-u0",
  curso: "5b", asig: "ma", n: 0,
  titulo: "De los miles a los millones",
  mate: {
    gen: ["b4_valor", "b4_mult", "b4_div", "g5_valor", "g5_redondeo", "g5_ceros", "g5_orden", "g5_mult", "g5_resto", "g5_patron"],
    problemas: [
      { p: "Un camión lleva 1 250 cajas en cada viaje. ¿Cuántas cajas lleva en 8 viajes?", r: "10000", u: "cajas", x: "1 250 • 8 = 10 000. ¡Llegaste a las decenas de mil!" },
      { p: "Un colegio juntó 4 800 tapitas en marzo y 5 350 en abril. ¿Cuántas juntó en total?", r: "10150", u: "tapitas", x: "4 800 + 5 350 = 10 150." },
      { p: "Una biblioteca tiene 9 000 libros y presta 2 475. ¿Cuántos libros quedan en los estantes?", r: "6525", u: "libros", x: "9 000 − 2 475 = 6 525." },
      { p: "Un estadio tiene 30 sectores con 1 000 asientos cada uno. ¿Cuántos asientos tiene?", r: "30000", u: "asientos", x: "30 • 1 000 = 30 000: se agregan los tres ceros del 1 000." },
      { p: "Se reparten 2 400 lápices en 6 cajas iguales. ¿Cuántos lápices van en cada caja?", r: "400", u: "lápices", x: "24 : 6 = 4, y como eran 2 400 (24 centenas) son 400." },
      { p: "Una ciudad tiene 250 000 habitantes y otra tiene el doble. ¿Cuántos habitantes tiene la segunda?", r: "500000", u: "habitantes", x: "250 000 • 2 = 500 000, medio millón." },
      { p: "Un millón de pesos se cambia en billetes de $10.000. ¿Cuántos billetes son?", r: "100", u: "billetes", x: "1 000 000 : 10 000 = 100." },
      { p: "Sofía lee 35 páginas al día durante 12 días. ¿Cuántas páginas lee?", r: "420", u: "páginas", x: "35 • 12 = 420. Puedes hacer 35 • 10 = 350 y 35 • 2 = 70; 350 + 70 = 420." },
      { p: "Hay 100 sillas y en cada fila caben 8. ¿Cuántas filas completas se forman?", r: "12", u: "filas", x: "100 : 8 = 12 y sobran 4 sillas, así que hay 12 filas completas." },
      { p: "Un pueblo tenía 8 650 habitantes. Si llegan 1 350, ¿cuántos habitantes tendrá?", r: "10000", u: "habitantes", x: "8 650 + 1 350 = 10 000." }
    ]
  },
  conceptos: [
    { t: "MILLÓN", d: "1 000 000: mil veces mil", e: "💰" },
    { t: "CENTENA", d: "Grupo de 100 unidades", e: "💯" },
    { t: "DECENA", d: "Grupo de 10 unidades", e: "🔟" },
    { t: "PERÍODO", d: "Grupo de tres cifras al leer un número grande", e: "🧩" },
    { t: "VALOR POSICIONAL", d: "Lo que vale una cifra según el lugar donde está", e: "📍" },
    { t: "REDONDEAR", d: "Cambiar un número por otro cercano más fácil", e: "🎯" },
    { t: "ESTIMAR", d: "Calcular más o menos, sin hacer la cuenta exacta", e: "🤔" },
    { t: "FACTOR", d: "Cada número que se multiplica", e: "✖️" },
    { t: "PRODUCTO", d: "Resultado de una multiplicación", e: "🟰" },
    { t: "COCIENTE", d: "Resultado de una división", e: "➗" },
    { t: "RESTO", d: "Lo que sobra al dividir", e: "🍬" },
    { t: "DIVISOR", d: "Número por el que se divide", e: "🍰" },
    { t: "PATRÓN", d: "Regla que se repite en una secuencia", e: "🔁" },
    { t: "DOBLE", d: "Un número multiplicado por 2", e: "👯" },
    { t: "MITAD", d: "Un número dividido en 2 partes iguales", e: "🌗" },
    { t: "CERO", d: "Cifra que marca un lugar vacío", e: "⭕" }
  ],
  preguntas: [
    { p: "En 4° llegaste hasta 10 000. ¿Qué número viene justo después de 9 999?", o: ["10 000", "9 000", "100 000", "1 000"], x: "9 999 + 1 = 10 000: se completan todas las cifras y aparece una nueva." },
    { p: "¿Cuántos grupos de mil hay en un millón?", o: ["Mil", "Cien", "Diez", "Un millón"], x: "1 000 • 1 000 = 1 000 000. Un millón son mil miles." },
    { p: "¿Cómo se escribe «cincuenta mil trescientos»?", o: ["50 300", "5 300", "500 300", "50 030"], x: "Cincuenta mil es 50 000; más trescientos da 50 300." },
    { p: "¿Cuánto vale el 6 en 46 200?", o: ["6 000", "600", "60 000", "6"], x: "El 6 está en las unidades de mil." },
    { p: "¿Por qué se deja un espacio en 1 250 000?", o: ["Para leer el número por grupos de tres cifras", "Porque falta una cifra", "Porque es un número decimal", "Para separar la suma"], x: "Los espacios separan los períodos: millones, miles y unidades." },
    { p: "Si 7 • 8 = 56, ¿cuánto es 70 • 8?", o: ["560", "56", "5 600", "78"], x: "Si un factor es 10 veces más grande, el producto también: 560." },
    { p: "Si 24 : 6 = 4, ¿cuánto es 2 400 : 6?", o: ["400", "40", "4", "4 000"], x: "2 400 son 24 centenas; 24 centenas : 6 = 4 centenas = 400." },
    { p: "Redondea 3 680 a la centena más cercana.", o: ["3 700", "3 600", "4 000", "3 680"], x: "La cifra de las decenas es 8, que es 5 o más, así que se sube a 3 700." },
    { p: "¿Qué operación conviene para saber cuántas filas de 9 se forman con 117 sillas?", o: ["División", "Suma", "Resta", "Multiplicación"], x: "Repartir en grupos iguales es dividir: 117 : 9 = 13." },
    { p: "En 5° se resuelve 4 + 3 • 2. ¿Cuál es el resultado correcto?", o: ["10", "14", "9", "24"], x: "Primero se multiplica: 3 • 2 = 6; después 4 + 6 = 10." },
    { p: "Al dividir 50 en 7, el cociente es 7. ¿Cuál es el resto?", o: ["1", "3", "0", "7"], x: "7 • 7 = 49 y 50 − 49 = 1." },
    { p: "Sigue el patrón: 250, 500, 750, 1 000, …", o: ["1 250", "1 500", "1 100", "2 000"], x: "Cada número aumenta en 250." },
    { p: "¿Qué número es mayor?", o: ["1 000 000", "999 999", "100 000", "909 090"], x: "Un millón tiene 7 cifras; los otros tienen 6." },
    { p: "Estima: 398 + 503 es cerca de…", o: ["900", "800", "1 000", "700"], x: "398 es casi 400 y 503 es casi 500; 400 + 500 = 900." },
    { p: "¿Qué fracción del entero es la mitad?", o: ["1/2", "1/4", "2/1", "1/3"], x: "La mitad es una de dos partes iguales: 1/2." },
    { p: "En 5° se escribe • para multiplicar. ¿Qué significa 6 • 5?", o: ["6 multiplicado por 5", "6 más 5", "6 dividido en 5", "6 menos 5"], x: "En 5° el punto • se usa como signo de multiplicar." }
  ],
  frases: [
    { f: "Un millón son mil grupos de ___.", o: ["mil", "cien", "diez"] },
    { f: "Los números grandes se leen por grupos de ___ cifras.", o: ["tres", "dos", "cuatro"] },
    { f: "El resultado de una división se llama ___.", o: ["cociente", "producto", "resto"] },
    { f: "Lo que sobra en una división es el ___.", o: ["resto", "factor", "cociente"] },
    { f: "Primero se multiplica y después se ___.", o: ["suma", "redondea", "estima"] },
    { f: "3 680 redondeado a la centena es ___.", o: ["3 700", "3 600", "3 000"] },
    { f: "70 • 8 es igual a ___.", o: ["560", "56", "5 600"] },
    { f: "El que sigue a 9 999 es ___.", o: ["10 000", "1 000", "9 990"] },
    { f: "Calcular más o menos el resultado es ___.", o: ["estimar", "dividir", "ordenar"] },
    { f: "El doble de 25 000 es ___.", o: ["50 000", "12 500", "25 002"] }
  ]
});
