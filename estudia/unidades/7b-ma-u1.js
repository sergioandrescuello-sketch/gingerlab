/* 7° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "7b-ma-u1",
  curso: "7b", asig: "ma", n: 1,
  titulo: "Números enteros, fracciones, decimales y porcentajes",

  mate: {
    gen: ["ent_suma", "ent_resta", "prioridad", "dec_mult", "dec_div", "frac_mult_pos", "frac_div", "frac_de", "porc", "porc_var"],
    problemas: [
      { p: "En la mañana había −6 °C y al mediodía la temperatura subió 11 °C. ¿Qué temperatura hubo al mediodía?", r: "5", u: "°C", x: "−6 + 11 = 5." },
      { p: "Un ascensor está en el piso −3 (subterráneo). Sube 8 pisos. ¿En qué piso queda?", r: "5", x: "−3 + 8 = 5." },
      { p: "Sofía tiene $3.500 y debe $5.200. ¿Cuál es su saldo?", r: "-1700", u: "pesos", x: "3 500 − 5 200 = −1 700. El saldo es negativo porque debe más de lo que tiene." },
      { p: "Un kilo de tomates cuesta $1.250. ¿Cuánto cuestan 2,4 kg?", r: "3000", u: "pesos", x: "1 250 · 2,4 = 3 000." },
      { p: "Una cinta de 4,5 m se corta en trozos de 0,9 m. ¿Cuántos trozos salen?", r: "5", u: "trozos", x: "4,5 : 0,9 = 45 : 9 = 5." },
      { p: "Tienes 2/3 de una torta y comes la mitad de ese trozo. ¿Qué fracción de la torta comiste?", r: "1/3", x: "La mitad de 2/3 es 2/3 · 1/2 = 2/6 = 1/3." },
      { p: "En un curso de 40 estudiantes, 3/8 practican un deporte. ¿Cuántos estudiantes son?", r: "15", u: "estudiantes", x: "40 : 8 = 5, y 5 · 3 = 15." },
      { p: "Unas zapatillas cuestan $35.000 y tienen 20 % de descuento. ¿Cuánto se paga?", r: "28000", u: "pesos", x: "El 20 % de 35 000 es 7 000, y 35 000 − 7 000 = 28 000." }
    ]
  },

  conceptos: [
    { t: "ENTEROS", d: "Conjunto de los números positivos, los negativos y el cero (ℤ)", e: "ℤ" },
    { t: "NEGATIVO", d: "Número menor que cero; se escribe con el signo −", e: "🥶" },
    { t: "POSITIVO", d: "Número mayor que cero", e: "☀️" },
    { t: "CERO", d: "Número entero que no es positivo ni negativo", e: "0️⃣" },
    { t: "OPUESTO", d: "Número que está a la misma distancia del cero, pero al otro lado: el de 7 es −7", e: "🔁" },
    { t: "VALOR ABSOLUTO", d: "Distancia de un número al cero; nunca es negativa", e: "📏" },
    { t: "RECTA NUMÉRICA", d: "Línea donde los números se ubican en orden, con el cero al centro", e: "↔️" },
    { t: "SALDO", d: "Resultado de juntar lo que se tiene a favor y lo que se debe", e: "💰" },
    { t: "INVERSO", d: "Número que al multiplicarse por otro da 1: el de 2/3 es 3/2", e: "🔄" },
    { t: "PRODUCTO", d: "Resultado de una multiplicación", e: "✖️" },
    { t: "COCIENTE", d: "Resultado de una división", e: "➗" },
    { t: "NUMERADOR", d: "Término de arriba de una fracción; cuenta las partes que se toman", e: "⬆️" },
    { t: "DENOMINADOR", d: "Término de abajo de una fracción; dice en cuántas partes se divide el entero", e: "⬇️" },
    { t: "PORCENTAJE", d: "Cantidad de partes que se toman de un total de 100", e: "💯" },
    { t: "DESCUENTO", d: "Cantidad que se le resta a un precio", e: "🏷️" },
    { t: "AUMENTO", d: "Cantidad que se le suma a un valor inicial", e: "📈" },
    { t: "PRIORIDAD", d: "Orden en que se resuelven las operaciones: paréntesis, luego · y :, al final + y −", e: "🥇" },
    { t: "DECIMAL", d: "Número escrito con coma, como 0,75", e: "🔢" }
  ],

  preguntas: [
    { p: "En la mañana hacían −3 °C y la temperatura subió 8 grados 🌡️. ¿Qué temperatura hay ahora?", o: ["5 °C", "11 °C", "−11 °C", "−5 °C"], x: "−3 + 8 = 5. Desde −3 se avanzan 8 lugares hacia la derecha." },
    { p: "¿Cuál de estos números es el menor?", o: ["−9", "−2", "0", "4"], x: "En la recta numérica, −9 está más a la izquierda que todos los demás." },
    { p: "¿Cuál es el valor absoluto de −15?", o: ["15", "−15", "0", "1/15"], x: "El valor absoluto es la distancia al cero, y −15 está a 15 unidades del cero." },
    { p: "¿Cuál es el opuesto de −6?", o: ["6", "−6", "1/6", "0"], x: "El opuesto de −6 es 6, porque está a la misma distancia del cero, pero al otro lado." },
    { p: "¿Cuánto es (−7) + (−5)?", o: ["−12", "12", "−2", "2"], x: "Se suman dos números negativos: se suman sus valores absolutos y se conserva el signo." },
    { p: "¿Cuánto es (−9) + 4?", o: ["−5", "5", "−13", "13"], x: "Signos distintos: se restan 9 − 4 = 5 y se conserva el signo del que tiene mayor valor absoluto (−)." },
    { p: "¿Cuánto es 3 − 10?", o: ["−7", "7", "13", "−13"], x: "Desde 3 se retroceden 10 lugares y se llega a −7." },
    { p: "¿Cuánto es 5 − (−2)?", o: ["7", "3", "−3", "−7"], x: "Restar un número es sumar su opuesto: 5 + 2 = 7." },
    { p: "Una persona tiene $4 000 y debe $6 500. ¿Cuál es su saldo?", o: ["−$2 500", "$2 500", "$10 500", "−$10 500"], x: "4 000 − 6 500 = −2 500. El saldo es negativo porque debe más de lo que tiene." },
    { p: "¿Cuánto es 2,4 · 3?", o: ["7,2", "72", "6,12", "0,72"], x: "24 · 3 = 72, y como hay una cifra decimal, el resultado es 7,2." },
    { p: "¿Cuánto es 1,2 · 0,5?", o: ["0,6", "6", "0,06", "1,7"], x: "12 · 5 = 60, y hay dos cifras decimales en total: 0,60 = 0,6." },
    { p: "¿Cuánto es 4,8 : 0,4?", o: ["12", "1,2", "0,12", "120"], x: "Se multiplican ambos por 10: 48 : 4 = 12." },
    { p: "¿Cuánto es 2/3 · 3/5?", o: ["2/5", "5/8", "6/8", "10/9"], x: "Numerador por numerador y denominador por denominador: 6/15, que simplificado es 2/5." },
    { p: "¿Cuánto es 3/4 : 1/2?", o: ["3/2", "3/8", "4/6", "1/2"], x: "Se multiplica por el inverso: 3/4 · 2/1 = 6/4 = 3/2." },
    { p: "¿Cuánto es la mitad de 3/5?", o: ["3/10", "6/5", "3/2", "1/5"], x: "La mitad es multiplicar por 1/2: 3/5 · 1/2 = 3/10." },
    { p: "¿Qué porcentaje representa 0,35?", o: ["35 %", "3,5 %", "0,35 %", "350 %"], x: "0,35 = 35/100 = 35 %." },
    { p: "¿Cuánto es el 25 % de 120?", o: ["30", "25", "48", "95"], x: "El 25 % es la cuarta parte: 120 : 4 = 30." },
    { p: "¿Cuánto es el 0,5 % de 800?", o: ["4", "40", "400", "0,4"], x: "El 1 % de 800 es 8, y la mitad de eso es 4." },
    { p: "Unas zapatillas 👟 cuestan $30 000 y tienen 20 % de descuento. ¿Cuánto se paga?", o: ["$24 000", "$6 000", "$29 980", "$36 000"], x: "El 20 % de 30 000 es 6 000, y 30 000 − 6 000 = 24 000." },
    { p: "¿Qué número es el 10 % de 50?", o: ["5", "0,5", "10", "500"], x: "El 10 % es la décima parte: 50 : 10 = 5." }
  ],

  frases: [
    { f: "Los números menores que cero se llaman ___.", o: ["negativos", "positivos", "decimales"] },
    { f: "En la recta numérica, −4 está a la ___ de −1.", o: ["izquierda", "derecha", "misma altura"] },
    { f: "El valor absoluto de un número nunca es ___.", o: ["negativo", "positivo", "cero"] },
    { f: "Restar un número es lo mismo que sumar su ___.", o: ["opuesto", "doble", "inverso"] },
    { f: "Para dividir fracciones, se multiplica por el ___ de la segunda.", o: ["inverso", "opuesto", "doble"] },
    { f: "El resultado de una división se llama ___.", o: ["cociente", "producto", "saldo"] },
    { f: "En una operación combinada, primero se resuelven los ___.", o: ["paréntesis", "sumandos", "restos"] },
    { f: "El 50 % de una cantidad es su ___.", o: ["mitad", "doble", "cuarta parte"] },
    { f: "(−3) + 3 = ___", o: ["0", "6", "−6"] },
    { f: "Un porcentaje compara una parte con un total de ___.", o: ["100", "10", "1 000"] }
  ]
});
