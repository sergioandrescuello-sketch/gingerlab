/* 2° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-ma-u1",
  curso: "2b", asig: "ma", n: 1,
  titulo: "Números hasta 50, sumas, restas y calendario",

  conceptos: [
    { t: "VEINTE", d: "20", e: "🔟🔟" },
    { t: "TREINTA", d: "30", e: "🔟🔟🔟" },
    { t: "CUARENTA", d: "40", e: "🔟🔟🔟🔟" },
    { t: "CINCUENTA", d: "50", e: "🔟🔟🔟🔟🔟" },
    { t: "DECENA", d: "Un grupo de 10 unidades", e: "📦" },
    { t: "UNIDAD", d: "Un elemento suelto, sin agrupar", e: "🔹" },
    { t: "SUMA", d: "Sirve para juntar, agregar o avanzar", e: "➕" },
    { t: "RESTA", d: "Sirve para quitar, separar o retroceder", e: "➖" },
    { t: "MAYOR", d: "Se escribe con el signo >", e: "🐘" },
    { t: "MENOR", d: "Se escribe con el signo <", e: "🐭" },
    { t: "IGUAL", d: "Se escribe con el signo =", e: "🟰" },
    { t: "CALENDARIO", d: "Ordena los días, semanas y meses del año", e: "📅" },
    { t: "SEMANA", d: "Tiene 7 días", e: "🗓️" },
    { t: "MES", d: "Tiene 30 o 31 días (menos febrero)", e: "🌙" },
    { t: "AÑO", d: "Tiene 12 meses", e: "🎉" },
    { t: "FEBRERO", d: "El mes más corto del año", e: "🏖️" },
    { t: "DOMINGO", d: "El día que viene después del sábado", e: "☀️" }
  ],

  preguntas: [
    { p: "¿Cómo se escribe «treinta y seis»?", o: ["36", "63", "30", "306"], x: "Treinta son 3 decenas y seis son 6 unidades: 36." },
    { p: "¿Qué número es «cuarenta y uno»?", o: ["41", "14", "40", "45"], x: "Cuarenta (40) y uno (1) forman el 41." },
    { p: "Cuenta de 2 en 2: 10, 12, 14, …", o: ["16", "15", "18", "24"], x: "Se suma 2 cada vez: 14 + 2 = 16." },
    { p: "Cuenta de 5 en 5: 5, 10, 15, …", o: ["20", "16", "25", "50"], x: "Se suma 5 cada vez: 15 + 5 = 20." },
    { p: "Cuenta de 10 en 10 hacia atrás: 50, 40, 30, …", o: ["20", "29", "10", "25"], x: "Hacia atrás se quita 10: 30 − 10 = 20." },
    { p: "¿Qué signo va en  25 ⬜ 31?", o: ["<", ">", "="], x: "25 es menor que 31, por eso va <." },
    { p: "¿Cuál es el número mayor?", o: ["47", "39", "44", "28"], x: "47 tiene 4 decenas y 7 unidades: es el más grande." },
    { p: "En el número 38, ¿qué dígito está en las decenas?", o: ["3", "8", "38", "0"], x: "38 tiene 3 decenas y 8 unidades." },
    { p: "¿Cuántas unidades forman 1 decena?", o: ["10", "1", "5", "100"], x: "10 unidades = 1 decena." },
    { p: "4 decenas y 2 unidades forman el…", o: ["42", "24", "6", "402"], x: "40 + 2 = 42." },
    { p: "20 + 7 = ?", o: ["27", "72", "9", "207"], x: "2 decenas y 7 unidades son 27." },
    { p: "34 + 5 = ?", o: ["39", "38", "84", "29"], x: "4 unidades y 5 unidades son 9 unidades: 39." },
    { p: "46 − 3 = ?", o: ["43", "49", "16", "42"], x: "A 6 unidades le quito 3 y quedan 3: 43." },
    { p: "25 + 0 = ?", o: ["25", "0", "26", "250"], x: "Si sumas 0, el número no cambia." },
    { p: "En una caja hay 28 huevos 🥚 y se usan 12. ¿Cuántos quedan?", o: ["16", "40", "14", "18"], x: "28 − 12 = 16." },
    { p: "Tomás tiene 21 láminas y le regalan 8. ¿Cuántas tiene ahora?", o: ["29", "13", "28", "31"], x: "21 + 8 = 29." },
    { p: "¿Cuántos días tiene una semana?", o: ["7", "5", "10", "12"], x: "De lunes a domingo hay 7 días." },
    { p: "¿Cuántos meses tiene un año?", o: ["12", "10", "7", "4"], x: "De enero a diciembre hay 12 meses." },
    { p: "¿Qué día viene después del jueves?", o: ["Viernes", "Miércoles", "Sábado", "Lunes"], x: "…miércoles, jueves, viernes…" },
    { p: "Para sumar 9 + 5, completo 10: 9 + 1 + 4. ¿Cuánto da?", o: ["14", "13", "15", "10"], x: "9 + 1 = 10, y 10 + 4 = 14." }
  ],

  frases: [
    { f: "10 unidades forman 1 ___.", o: ["decena", "semana", "resta"] },
    { f: "Quitar o separar es una ___.", o: ["resta", "suma", "decena"] },
    { f: "25 + 10 = ___", o: ["35", "26", "15"] },
    { f: "40 − 0 = ___", o: ["40", "0", "4"] },
    { f: "El número 30 se lee ___.", o: ["treinta", "trece", "tres"] },
    { f: "Una semana tiene ___ días.", o: ["7", "5", "30"] },
    { f: "El signo > se lee «___ que».", o: ["mayor", "menor", "igual"] },
    { f: "Contando de 5 en 5: 20, 25, ___", o: ["30", "26", "35"] },
    { f: "Después de junio viene ___.", o: ["julio", "mayo", "agosto"] },
    { f: "Si hoy es lunes, mañana es ___.", o: ["martes", "domingo", "jueves"] }
  ]
});
