/* 1° básico · Historia, Geografía y Ciencias Sociales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "1b-hi-u1",
  curso: "1b", asig: "hi", n: 1,
  titulo: "Contamos historias",

  conceptos: [
    { t: "ANTES", d: "Lo que pasa primero", e: "⏪" },
    { t: "DESPUÉS", d: "Lo que pasa luego", e: "⏩" },
    { t: "DÍA", d: "Cuando el Sol ilumina el cielo", e: "☀️" },
    { t: "NOCHE", d: "Cuando no vemos el Sol y salen las estrellas", e: "🌙" },
    { t: "AYER", d: "El día antes de hoy", e: "⬅️" },
    { t: "HOY", d: "El día en que estamos", e: "📍" },
    { t: "MAÑANA", d: "El día después de hoy", e: "➡️" },
    { t: "SEMANA", d: "Tiene siete días, de lunes a domingo", e: "🗓️" },
    { t: "AÑO", d: "Tiene doce meses", e: "🎆" },
    { t: "CALENDARIO", d: "Nos ayuda a ordenar los días y los meses", e: "📅" },
    { t: "FECHA", d: "Se dice con el día, el mes y el año", e: "📆" },
    { t: "LUNES", d: "Primer día de la semana", e: "🎒" },
    { t: "DOMINGO", d: "Último día de la semana", e: "🛋️" },
    { t: "ENERO", d: "Primer mes del año", e: "🏖️" },
    { t: "DICIEMBRE", d: "Último mes del año", e: "🎄" },
    { t: "FAMILIA", d: "Personas que comparten un hogar y se cuidan", e: "🏡" },
    { t: "IDENTIDAD", d: "Lo que nos hace únicos: nombre, gustos y más", e: "🪪" },
    { t: "ENTREVISTA", d: "Conversación para saber algo haciendo preguntas", e: "🎤" },
    { t: "CUMPLEAÑOS", d: "Celebramos el día en que nacimos", e: "🎂" }
  ],

  preguntas: [
    { p: "¿Cuántos días tiene una semana?", o: ["7", "5", "10", "12"], x: "La semana tiene siete días: de lunes a domingo." },
    { p: "¿Cuántos meses tiene un año?", o: ["12", "7", "10", "30"], x: "El año tiene doce meses: de enero a diciembre." },
    { p: "¿Cuál es el primer día de la semana?", o: ["Lunes", "Domingo", "Viernes", "Martes"], x: "La semana empieza el lunes y termina el domingo." },
    { p: "¿Qué día viene después del martes?", o: ["Miércoles", "Lunes", "Jueves", "Domingo"], x: "Lunes, martes, miércoles…" },
    { p: "¿Qué día viene antes del viernes?", o: ["Jueves", "Sábado", "Lunes", "Martes"], x: "…miércoles, jueves, viernes." },
    { p: "Si hoy es jueves, ¿qué día será mañana?", o: ["Viernes", "Miércoles", "Sábado", "Lunes"], x: "Mañana es el día después de hoy." },
    { p: "Si hoy es lunes, ¿qué día fue ayer?", o: ["Domingo", "Martes", "Sábado", "Viernes"], x: "Ayer es el día antes de hoy." },
    { p: "¿Cuál es el primer mes del año?", o: ["Enero", "Diciembre", "Marzo", "Febrero"], x: "El año empieza en enero." },
    { p: "¿Qué mes está entre mayo y julio?", o: ["Junio", "Abril", "Agosto", "Marzo"], x: "Mayo, junio, julio." },
    { p: "Si estamos en abril, ¿cuál será el próximo mes?", o: ["Mayo", "Marzo", "Junio", "Enero"], x: "Después de abril viene mayo." },
    { p: "¿Qué mes viene después de noviembre?", o: ["Diciembre", "Octubre", "Enero", "Septiembre"], x: "Diciembre es el último mes del año." },
    { p: "¿Qué vemos en el cielo en la noche?", o: ["La Luna y las estrellas", "El Sol brillando", "Un arcoíris"], x: "En la noche no vemos el Sol." },
    { p: "¿Cuándo dormimos normalmente?", o: ["En la noche", "En el recreo", "En la hora de almuerzo"], x: "La noche es el momento de descansar." },
    { p: "¿Qué necesitamos para decir una fecha?", o: ["El día, el mes y el año", "Solo el nombre", "Solo la hora", "El color favorito"], x: "Por ejemplo: lunes 6 de mayo de 2024." },
    { p: "¿Qué es una entrevista?", o: ["Hacer preguntas a otra persona", "Dibujar un paisaje", "Contar hasta diez", "Cantar una canción"], x: "Con una entrevista conseguimos información conversando." },
    { p: "¿Cómo puedo conocer la historia de mi familia?", o: ["Preguntando a mis familiares", "Mirando el cielo", "Contando hasta diez", "Durmiendo"], x: "También sirve mirar fotos familiares." },
    { p: "En una línea de tiempo, ¿dónde va lo que pasó primero?", o: ["A la izquierda", "A la derecha", "Arriba", "Abajo"], x: "Lo primero va a la izquierda y lo último a la derecha." },
    { p: "¿Todas las familias son iguales?", o: ["No, todas son diferentes", "Sí, todas son iguales"], x: "Cada familia es única y todas merecen respeto." }
  ],

  frases: [
    { f: "Primero pelamos la mandarina y ___ la comemos.", o: ["después", "antes", "ayer"] },
    { f: "La semana tiene ___ días.", o: ["siete", "cinco", "doce"] },
    { f: "El año tiene ___ meses.", o: ["doce", "siete", "diez"] },
    { f: "El día antes de hoy se llama ___.", o: ["ayer", "mañana", "domingo"] },
    { f: "El día después de hoy se llama ___.", o: ["mañana", "ayer", "noche"] },
    { f: "En la ___ podemos ver las estrellas.", o: ["noche", "semana", "fecha"] },
    { f: "El último día de la semana es el ___.", o: ["domingo", "lunes", "miércoles"] },
    { f: "El último mes del año es ___.", o: ["diciembre", "enero", "julio"] },
    { f: "Celebramos el día en que nacimos en nuestro ___.", o: ["cumpleaños", "calendario", "colegio"] },
    { f: "Para decir la fecha usamos el día, el mes y el ___.", o: ["año", "nombre", "color"] }
  ]
});
