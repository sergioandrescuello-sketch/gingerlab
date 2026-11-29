/* 3° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-ma-u1",
  curso: "3b", asig: "ma", n: 1,
  titulo: "Números hasta 1 000, sumas, restas y cálculo mental",

  conceptos: [
    { t: "CENTENA", d: "Grupo de 100 unidades", e: "💯" },
    { t: "DECENA", d: "Grupo de 10 unidades", e: "🔟" },
    { t: "UNIDAD", d: "La cifra de más a la derecha en un número", e: "1️⃣" },
    { t: "DÍGITO", d: "Cada uno de los signos del 0 al 9", e: "🔢" },
    { t: "MIL", d: "Lo que forman 10 centenas juntas", e: "🏆" },
    { t: "TABLA POSICIONAL", d: "Ordena las cifras en centenas, decenas y unidades", e: "📋" },
    { t: "RECTA NUMÉRICA", d: "Línea donde los números van de menor a mayor", e: "📏" },
    { t: "MAYOR", d: "Se escribe con el signo >", e: "🐊" },
    { t: "MENOR", d: "Se escribe con el signo <", e: "🐜" },
    { t: "ADICIÓN", d: "Otra forma de decir suma", e: "➕" },
    { t: "SUSTRACCIÓN", d: "Otra forma de decir resta", e: "➖" },
    { t: "SUMANDO", d: "Cada uno de los números que se suman", e: "✨" },
    { t: "RESERVA", d: "Cuando una columna suma más de 9 y se pasa 1 a la siguiente", e: "🎒" },
    { t: "CANJE", d: "En una resta, cambiar 1 decena por 10 unidades", e: "🔁" },
    { t: "ALGORITMO", d: "Pasos ordenados para resolver un cálculo", e: "⚙️" },
    { t: "ESTIMAR", d: "Calcular de forma aproximada", e: "🤔" },
    { t: "CONMUTATIVA", d: "Propiedad: el orden de los sumandos no cambia la suma", e: "🔀" },
    { t: "ASOCIATIVA", d: "Propiedad: puedo agrupar los sumandos como quiera", e: "🫂" }
  ],

  preguntas: [
    { p: "¿Cuántas centenas tiene el número 365?", o: ["3", "6", "5", "36"], x: "El 3 está en el lugar de las centenas: vale 300." },
    { p: "¿Qué número tiene 4 centenas, 2 decenas y 7 unidades?", o: ["427", "472", "247", "742"], x: "400 + 20 + 7 = 427." },
    { p: "¿Cuánto vale el 8 en el número 582?", o: ["80", "8", "800", "582"], x: "El 8 está en las decenas, así que vale 80." },
    { p: "10 centenas forman…", o: ["1 000", "100", "10", "110"], x: "10 grupos de 100 son 1 000." },
    { p: "¿Cómo se escribe con cifras «seiscientos cuatro»?", o: ["604", "640", "6004", "64"], x: "6 centenas, 0 decenas y 4 unidades: 604." },
    { p: "Cuenta de 100 en 100: 300, 400, 500, …", o: ["600", "501", "510", "700"], x: "Al contar de 100 en 100 cambia solo la centena: 500 + 100 = 600." },
    { p: "Cuenta de 10 en 10: 760, 770, 780, …", o: ["790", "781", "800", "880"], x: "Al contar de 10 en 10 cambia la decena: 780 + 10 = 790." },
    { p: "¿Qué signo va?  457 __ 475", o: ["<", ">", "="], x: "Las centenas son iguales, pero 5 decenas es menos que 7 decenas: 457 < 475." },
    { p: "¿Cuál es el número mayor?", o: ["930", "903", "399", "309"], x: "930 y 903 tienen 9 centenas, pero 930 tiene más decenas." },
    { p: "¿Qué número está entre 249 y 251?", o: ["250", "248", "252", "260"], x: "En la recta numérica, entre 249 y 251 está el 250." },
    { p: "345 + 132 = ?", o: ["477", "467", "487", "213"], x: "5 + 2 = 7, 4 + 3 = 7 y 3 + 1 = 4: 477." },
    { p: "268 + 157 = ?", o: ["425", "415", "325", "315"], x: "8 + 7 = 15: anoto 5 y llevo 1. 6 + 5 + 1 = 12: anoto 2 y llevo 1. 2 + 1 + 1 = 4." },
    { p: "586 − 243 = ?", o: ["343", "829", "353", "333"], x: "6 − 3 = 3, 8 − 4 = 4 y 5 − 2 = 3: 343." },
    { p: "520 − 180 = ?", o: ["340", "460", "440", "360"], x: "Se canjea 1 centena por 10 decenas: 12 − 8 = 4 decenas y 4 − 1 = 3 centenas." },
    { p: "Si 36 + 58 = 94, ¿cuánto es 58 + 36?", o: ["94", "22", "104", "84"], x: "Cambiar el orden de los sumandos no cambia la suma." },
    { p: "Para sumar 47 + 9 rápido, sumo 10 y después le resto…", o: ["1", "9", "10", "2"], x: "9 es 10 menos 1: 47 + 10 = 57 y 57 − 1 = 56." },
    { p: "300 + 400 = ?", o: ["700", "7 000", "70", "340"], x: "3 centenas más 4 centenas son 7 centenas: 700." },
    { p: "En un barrio 🏘️ hay 238 casas y 145 departamentos. ¿Cuántas viviendas hay?", o: ["383", "373", "93", "483"], x: "238 + 145 = 383." },
    { p: "Una panadería 🥖 tenía 500 panes y vendió 260. ¿Cuántos le quedan?", o: ["240", "340", "760", "260"], x: "500 − 260 = 240." },
    { p: "100 + 50 − 30 = ?", o: ["120", "180", "80", "20"], x: "Primero 100 + 50 = 150 y luego 150 − 30 = 120." }
  ],

  frases: [
    { f: "10 decenas forman 1 ___.", o: ["centena", "unidad", "decena"] },
    { f: "En 739, el dígito 3 está en las ___.", o: ["decenas", "centenas", "unidades"] },
    { f: "700 + 50 + 2 = ___", o: ["752", "7502", "725"] },
    { f: "El signo < se lee «es ___ que».", o: ["menor", "mayor", "igual"] },
    { f: "En la recta numérica, los números van de ___ a mayor.", o: ["menor", "igual", "mil"] },
    { f: "Cambiar el orden de los sumandos no cambia la ___.", o: ["suma", "resta", "centena"] },
    { f: "420 + 300 = ___", o: ["720", "450", "750"] },
    { f: "900 − 400 = ___", o: ["500", "1300", "400"] },
    { f: "Para restar 9, puedo restar 10 y sumar ___.", o: ["1", "9", "10"] },
    { f: "Después de 999 viene el ___.", o: ["1 000", "9 910", "100"] }
  ]
});
