/* 3° básico · Lenguaje y Comunicación · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-le-u1",
  curso: "3b", asig: "le", n: 1,
  titulo: "Un abrazo a la infancia",

  conceptos: [
    { t: "CUENTO", d: "Narración breve que cuenta una historia inventada", e: "📕" },
    { t: "INICIO", d: "Parte del cuento donde conocemos el lugar, los personajes y el problema", e: "🚀" },
    { t: "DESARROLLO", d: "Parte del cuento donde los personajes intentan resolver el problema", e: "🧗" },
    { t: "DESENLACE", d: "Parte final del cuento, donde el problema se resuelve", e: "🏁" },
    { t: "CONFLICTO", d: "El problema que deben resolver los personajes", e: "⚡" },
    { t: "VISUALIZAR", d: "Imaginar en la mente lo que vamos leyendo", e: "🧠" },
    { t: "NOTICIA", d: "Texto que informa un hecho real y reciente", e: "📰" },
    { t: "TITULAR", d: "Frase destacada que resume lo más importante de una noticia", e: "🔠" },
    { t: "BAJADA", d: "Texto corto bajo el titular que resume la noticia", e: "⬇️" },
    { t: "AFICHE", d: "Cartel con imagen y mensaje breve para llamar la atención", e: "🪧" },
    { t: "DERECHOS", d: "Lo que todos los niños y niñas deben recibir para crecer felices", e: "🧒" },
    { t: "SUSTANTIVO", d: "Palabra que nombra personas, animales, lugares, cosas o sentimientos", e: "🏷️" },
    { t: "ARTÍCULO", d: "Palabra como el, la, los, un o una que va antes del sustantivo", e: "🔗" },
    { t: "MAYÚSCULA", d: "Letra con la que siempre empiezan los nombres propios", e: "🅰️" },
    { t: "GÉNERO", d: "Indica si una palabra es femenina o masculina", e: "👫" },
    { t: "NÚMERO", d: "Indica si una palabra es singular (uno) o plural (varios)", e: "🔢" },
    { t: "TURNO", d: "Momento en que te toca hablar; se pide levantando la mano", e: "✋" },
    { t: "PERIÓDICO", d: "Diario de papel o de internet donde se publican noticias", e: "🗞️" }
  ],

  preguntas: [
    { p: "¿Qué es un cuento?", o: ["Una narración breve con una historia inventada", "Un texto que da noticias reales", "Una lista de pasos para jugar", "Un cartel para la pared"], x: "Los cuentos son literarios: cuentan historias imaginadas." },
    { p: "¿En qué parte del cuento se presentan los personajes y el problema?", o: ["En el inicio", "En el desarrollo", "En el desenlace"], x: "El inicio nos cuenta dónde ocurre, quiénes participan y cuál es el problema." },
    { p: "¿Qué pasa en el desarrollo de un cuento?", o: ["Los personajes actúan para resolver el problema", "Se termina la historia", "Se escribe el nombre del autor", "Se presenta la fecha"], x: "En el desarrollo ocurren las acciones para solucionar el conflicto." },
    { p: "¿Qué es el desenlace?", o: ["El final, donde se resuelve el problema", "El comienzo del cuento", "El dibujo de la portada"], x: "El desenlace puede terminar bien o mal para los personajes." },
    { p: "¿Qué significa visualizar mientras lees?", o: ["Imaginar las escenas, los personajes y los lugares", "Leer solo los títulos", "Cerrar el libro", "Copiar el texto"], x: "Visualizar es como ver una película en tu mente." },
    { p: "¿Para qué sirve una noticia?", o: ["Para informar un hecho real y reciente", "Para contar una historia inventada", "Para enseñar a jugar", "Para hacer rimas"], x: "Las noticias informan hechos que interesan a muchas personas." },
    { p: "¿Qué parte de la noticia tiene la información más importante y llama la atención?", o: ["El titular", "La fecha", "La firma", "El precio"], x: "El titular es la frase grande que aparece arriba." },
    { p: "¿Qué preguntas te ayudan a entender una noticia?", o: ["¿Qué pasó, dónde, cuándo y quiénes?", "¿Rima o no rima?", "¿Cuántas páginas tiene?"], x: "Subrayar esas respuestas ayuda a comprender el hecho informado." },
    { p: "¿Para qué sirve la fotografía en una noticia?", o: ["Para apoyar la información", "Para tapar el texto", "Para decorar sin razón"], x: "La foto nos ayuda a ver lo que se informa." },
    { p: "¿Qué es un afiche?", o: ["Un cartel con imagen y mensaje breve", "Un cuento largo", "Una carta a un amigo", "Un poema con rimas"], x: "El afiche se pega en un lugar visible para que muchos lo vean." },
    { p: "¿Cuál es un sustantivo propio?", o: ["Valdivia", "ciudad", "piscina", "hermano"], x: "Los sustantivos propios son nombres específicos y llevan mayúscula." },
    { p: "¿Cuál es un sustantivo común?", o: ["abuela", "Rodrigo", "Chile", "Temuco"], x: "Los comunes nombran en forma general: abuela, perro, escuela." },
    { p: "¿Qué grupo está bien escrito?", o: ["las niñas", "los niñas", "la niñas", "el niñas"], x: "El artículo concuerda en género y número: las (femenino y plural) niñas." },
    { p: "¿Qué artículo va con «derechos»?", o: ["los", "la", "una", "las"], x: "«Derechos» es masculino y plural, por eso va con «los»." },
    { p: "¿Cómo se escriben siempre los sustantivos propios?", o: ["Con mayúscula inicial", "Todo con minúscula", "Con un punto al medio"], x: "Nombres de personas, ciudades, países y escuelas llevan mayúscula." },
    { p: "¿Cuál es una buena regla para conversar en grupo?", o: ["Pedir la palabra y escuchar a los demás", "Hablar todos a la vez", "Gritar para que te oigan", "Burlarse de otras ideas"], x: "Respetar turnos y opiniones hace que todos puedan participar." },
    { p: "¿Qué necesitan los niños y niñas para crecer bien, según sus derechos?", o: ["Amor, cuidado y protección", "Estar siempre solos", "Trabajar todo el día", "No ir a la escuela"], x: "Las familias y la sociedad deben cuidar y proteger a la infancia." },
    { p: "En el cuento de Robertito, ¿qué le creció en la cabeza por no bañarse?", o: ["Un arbolito con un nido", "Una flor de papel", "Un sombrero"], x: "Como nunca se lavaba el pelo, una semilla germinó y llegaron unos pájaros." },
    { p: "¿Qué hace la palabra «el» en «el afiche»?", o: ["Es un artículo que acompaña al sustantivo", "Es un sustantivo propio", "Es un signo de puntuación"], x: "Los artículos van antes del sustantivo: el, la, los, las, un, una…" }
  ],

  frases: [
    { f: "El cuento tiene inicio, desarrollo y ___.", o: ["desenlace", "titular", "bajada"] },
    { f: "El problema de un cuento se llama ___.", o: ["conflicto", "afiche", "artículo"] },
    { f: "La noticia informa hechos ___ y recientes.", o: ["reales", "inventados", "mágicos"] },
    { f: "El ___ es lo primero que leemos en una noticia.", o: ["titular", "desenlace", "cuerpo"] },
    { f: "Los nombres propios se escriben con ___.", o: ["mayúscula", "minúscula", "comillas"] },
    { f: "«Escuela» es un sustantivo ___.", o: ["común", "propio", "plural"] },
    { f: "Decimos «___ abuela» porque abuela es femenino y singular.", o: ["la", "los", "el"] },
    { f: "Imaginar lo que leemos se llama ___.", o: ["visualizar", "subrayar", "borrar"] },
    { f: "Un ___ usa imágenes y colores para llamar la atención.", o: ["afiche", "cuento", "diario"] },
    { f: "Para hablar en grupo debemos pedir la ___.", o: ["palabra", "goma", "hora"] }
  ]
});
