/* 3° básico · Matemática · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-ma-u3",
  curso: "3b", asig: "ma", n: 3,
  titulo: "Tablas del 7 y del 9, el tiempo, gráficos y azar",

  conceptos: [
    { t: "DIVISIÓN", d: "Operación para repartir o agrupar en partes iguales", e: "➗" },
    { t: "CALENDARIO", d: "Muestra los días, semanas y meses del año", e: "📅" },
    { t: "SEMANA", d: "Siete días seguidos", e: "🗓️" },
    { t: "MES", d: "Un año tiene doce", e: "🌙" },
    { t: "AÑO", d: "Dura 12 meses", e: "🎂" },
    { t: "HORA", d: "Dura 60 minutos", e: "⏰" },
    { t: "MINUTO", d: "Dura 60 segundos", e: "⏱️" },
    { t: "MINUTERO", d: "Manecilla larga del reloj", e: "🕐" },
    { t: "HORARIO", d: "Manecilla corta del reloj", e: "🕒" },
    { t: "DIGITAL", d: "Reloj que muestra la hora solo con números", e: "📟" },
    { t: "LÍNEA DE TIEMPO", d: "Ordena hechos según cuándo ocurrieron", e: "➡️" },
    { t: "ENCUESTA", d: "Preguntas para reunir opiniones de un grupo", e: "🙋" },
    { t: "DATOS", d: "Respuestas que se reúnen en una encuesta", e: "🗂️" },
    { t: "PICTOGRAMA", d: "Gráfico que usa símbolos para mostrar datos", e: "🖼️" },
    { t: "ESCALA", d: "Cuánto vale cada símbolo o cada marca de un gráfico", e: "🔎" },
    { t: "DIAGRAMA DE PUNTOS", d: "Gráfico donde cada dato es un punto sobre una línea", e: "⚫" },
    { t: "GRÁFICO DE BARRAS", d: "Compara datos con rectángulos de distinto largo", e: "📊" },
    { t: "ALEATORIO", d: "Juego cuyo resultado depende de la suerte", e: "🎲" }
  ],

  preguntas: [
    { p: "7 • 3 = ?", o: ["21", "10", "24", "73"], x: "7 veces 3: 3 + 3 + 3 + 3 + 3 + 3 + 3 = 21." },
    { p: "9 • 4 = ?", o: ["36", "13", "32", "94"], x: "9 veces 4 es 36." },
    { p: "9 • 9 = ?", o: ["81", "18", "99", "72"], x: "9 veces 9 es 81." },
    { p: "Una semana tiene 7 días. ¿Cuántos días hay en 4 semanas?", o: ["28", "11", "21", "32"], x: "4 grupos de 7: 4 • 7 = 28." },
    { p: "63 : 9 = ?", o: ["7", "9", "54", "6"], x: "63 : 9 = 7, porque 7 • 9 = 63." },
    { p: "Se reparten 35 láminas entre 7 amigos por igual. ¿Cuántas recibe cada uno?", o: ["5", "7", "28", "6"], x: "35 : 7 = 5, porque 7 • 5 = 35." },
    { p: "Tabla del 9: 9, 18, 27, 36, … ¿Qué número sigue?", o: ["45", "44", "38", "54"], x: "Se suma 9 cada vez: 36 + 9 = 45." },
    { p: "¿Cuántos meses tiene un año?", o: ["12", "10", "7", "30"], x: "De enero a diciembre hay 12 meses." },
    { p: "Si hoy es lunes, ¿qué día será en 2 días más?", o: ["Miércoles", "Martes", "Jueves", "Domingo"], x: "Lunes → martes → miércoles." },
    { p: "¿Cuántos minutos tiene una hora?", o: ["60", "100", "30", "12"], x: "Una hora dura 60 minutos." },
    { p: "La manecilla corta apunta al 3 y la larga al 12. ¿Qué hora es?", o: ["Las 3 en punto", "Las 12 y cuarto", "Las 3 y media", "Las 12 en punto"], x: "La corta marca la hora (3) y la larga en el 12 indica «en punto»." },
    { p: "Un reloj digital marca 8:30. ¿Qué hora es?", o: ["Las 8 y media", "Las 8 y cuarto", "Las 9 y media", "Las 8 en punto"], x: "30 minutos es media hora: las 8 y media." },
    { p: "¿Cuántos minutos son un cuarto de hora?", o: ["15", "25", "30", "4"], x: "60 minutos repartidos en 4 partes iguales: 15 minutos." },
    { p: "Una película 🎬 empieza a las 4:00 y dura 2 horas. ¿A qué hora termina?", o: ["6:00", "5:00", "2:00", "4:20"], x: "4 + 2 = 6: termina a las 6:00." },
    { p: "En una línea de tiempo que avanza hacia la derecha, ¿dónde va lo que pasó primero?", o: ["A la izquierda", "A la derecha", "En cualquier parte"], x: "Se ordena de lo más antiguo a lo más nuevo." },
    { p: "En un pictograma, cada ⭐ vale 2 niños. Junto a «fútbol» hay 4 ⭐. ¿Cuántos niños eligieron fútbol?", o: ["8", "4", "6", "2"], x: "4 estrellas de 2 niños cada una: 4 • 2 = 8." },
    { p: "Un gráfico de barras va de 5 en 5 y una barra llega a la tercera marca. ¿Qué valor muestra?", o: ["15", "3", "5", "8"], x: "5, 10, 15: la tercera marca vale 15." },
    { p: "En un diagrama de puntos, sobre el número 3 hay 4 puntos. ¿Qué significa?", o: ["4 personas respondieron 3", "3 personas respondieron 4", "7 personas respondieron"], x: "Cada punto es una respuesta, y se pone sobre el valor que se respondió." },
    { p: "Si lanzas una moneda 🪙 muchas veces, ¿qué suele pasar?", o: ["Cara y sello salen parecido", "Siempre sale cara", "Siempre sale sello"], x: "Cada lado tiene la misma posibilidad de salir." },
    { p: "En un juego aleatorio, ¿se puede saber antes quién ganará?", o: ["No, depende del azar", "Sí, siempre", "Sí, gana el mayor"], x: "En un juego de azar el resultado no se conoce hasta jugar." }
  ],

  frases: [
    { f: "7 • 8 = ___", o: ["56", "15", "54"] },
    { f: "9 • 6 = ___", o: ["54", "15", "56"] },
    { f: "72 : 9 = ___", o: ["8", "7", "9"] },
    { f: "Una semana tiene ___ días.", o: ["7", "5", "10"] },
    { f: "Una hora tiene ___ minutos.", o: ["60", "100", "24"] },
    { f: "La manecilla larga del reloj se llama ___.", o: ["minutero", "horario", "calendario"] },
    { f: "Media hora son ___ minutos.", o: ["30", "50", "15"] },
    { f: "Un ___ usa símbolos para mostrar datos.", o: ["pictograma", "calendario", "reloj"] },
    { f: "En un gráfico, la ___ dice cuánto vale cada marca.", o: ["escala", "encuesta", "semana"] },
    { f: "Un día tiene ___ horas.", o: ["24", "12", "60"] }
  ]
});
