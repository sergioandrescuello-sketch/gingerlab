/* 7° básico · Lengua y Literatura · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "7b-le-u4",
  curso: "7b", asig: "le", n: 4,
  titulo: "¿Qué nos cuenta el mundo?",

  conceptos: [
    { t: "PROPÓSITO", d: "Objetivo con que leemos un texto y que guía nuestra comprensión", e: "🎯" },
    { t: "ROMANCE", d: "Poema tradicional español de versos de ocho sílabas, como el del Cid", e: "🛡️" },
    { t: "OCTOSÍLABO", d: "Verso que tiene ocho sílabas métricas", e: "8️⃣" },
    { t: "SINALEFA", d: "Unión de la vocal final de una palabra con la inicial de la siguiente al medir un verso", e: "🔗" },
    { t: "RIMA", d: "Repetición de sonidos desde la última vocal acentuada al final de los versos", e: "🎵" },
    { t: "RITMO", d: "Musicalidad de un poema, dada por ejemplo por el número de sílabas", e: "🥁" },
    { t: "DÉCIMA", d: "Estrofa de diez versos de ocho sílabas, muy usada en la poesía popular", e: "🔟" },
    { t: "PRIMARIA", d: "Tipo de fuente creada en la época del hecho, como un testimonio", e: "📸" },
    { t: "SECUNDARIA", d: "Tipo de fuente que interpreta un hecho que su autor no vivió", e: "📘" },
    { t: "LIRA", d: "Instrumento griego que dio nombre a los pliegos de poesía popular chilena", e: "🪕" },
    { t: "PLIEGO", d: "Hoja suelta impresa con versos, grabados y un gran titular", e: "📄" },
    { t: "NOTICIA", d: "Texto que informa de manera objetiva un hecho reciente", e: "📰" },
    { t: "DESINFORMACIÓN", d: "Efecto de la información falsa que circula y confunde a las personas", e: "🚫" },
    { t: "INFERIR", d: "Deducir lo que no está escrito usando pistas y lo que ya sabes", e: "🔎" },
    { t: "VERAZ", d: "Que dice o defiende siempre la verdad", e: "✅" },
    { t: "PUBLICIDAD", d: "Mensajes que buscan persuadir para comprar un producto o servicio", e: "📣" },
    { t: "AFICHE", d: "Texto que combina imágenes y palabras para transmitir un mensaje", e: "🖼️" },
    { t: "ESTEREOTIPO", d: "Imagen simplificada de un grupo de personas", e: "🏷️" },
    { t: "PREJUICIO", d: "Opinión previa, casi siempre negativa, sobre algo que no se conoce bien", e: "⚠️" },
    { t: "DEBATE", d: "Diálogo oral en que se enfrentan dos posturas sobre un tema polémico", e: "🎤" }
  ],

  preguntas: [
    { p: "¿Por qué ayuda leer con un propósito?", o: ["Porque leer con un objetivo mejora la comprensión", "Porque se lee más rápido sin pensar", "Porque así no hay que terminar el texto", "No ayuda en nada"], x: "Conviene preguntarse qué sé del texto antes de leer y qué aprendí después." },
    { p: "En el romance de Santa Gadea, ¿qué le pide el Cid al rey Alfonso?", o: ["Que jure que no participó en la muerte de su hermano", "Que le regale un castillo", "Que lo nombre rey", "Que declare la guerra"], x: "Luego de ese juramento, el rey destierra al Cid." },
    { p: "¿Cuántas sílabas tienen los versos de un romance?", o: ["Ocho", "Cinco", "Doce", "Catorce"], x: "Son versos octosílabos." },
    { p: "Al medir «Las juras eran tan fuertes», «-ras e-» cuenta como una sílaba. ¿Qué recurso es?", o: ["Sinalefa", "Rima", "Metáfora", "Estrofa"], x: "La sinalefa une la vocal final de una palabra con la inicial de la siguiente." },
    { p: "¿Qué es la rima?", o: ["Repetir sonidos al final de los versos desde la última vocal acentuada", "Contar sílabas", "Repetir el título", "Escribir en prosa"], x: "Le da musicalidad al poema." },
    { p: "¿A qué hecho se refiere «Puerto Montt está temblando», de Violeta Parra?", o: ["Al terremoto y tsunami de 1960", "A la Independencia de Chile", "A la llegada a la Luna", "A una fiesta de pueblo"], x: "El terremoto de Valdivia de 1960 es el mayor registrado en el mundo." },
    { p: "¿Por qué la décima de Violeta Parra puede considerarse una fuente primaria?", o: ["Porque cuenta lo que ella vivió en el terremoto", "Porque es muy antigua", "Porque está en un libro", "Porque rima"], x: "Las fuentes primarias se crean en la época y por testigos del hecho." },
    { p: "Un poema que interpreta un hecho que su autor no vivió es una fuente…", o: ["secundaria", "primaria", "falsa", "oficial"], x: "Así ocurre con «Epu», que recuerda la Guerra de Arauco." },
    { p: "La poesía de Pedro Retamal en «Epu» expresa un fuerte sentimiento hacia…", o: ["sus antepasados mapuche y la tierra", "la vida en la ciudad", "los viajes espaciales", "el fútbol"], x: "El poema se relaciona con el conflicto entre españoles y mapuche." },
    { p: "¿Qué era la lira popular?", o: ["Pliegos impresos con poesía en décimas, de fines del siglo XIX y comienzos del XX", "Un instrumento eléctrico", "Una revista de moda", "Una radio chilena"], x: "Sus poetas contaban noticias, desastres, protestas y también chistes." },
    { p: "¿Qué estrofa usaban los poetas de la lira popular?", o: ["La décima", "El soneto", "El haiku", "La copla de tres versos"], x: "Es una estrofa de diez versos de ocho sílabas." },
    { p: "¿Cómo debe ser la información de una noticia?", o: ["Fidedigna y basada en fuentes confiables", "Inventada para entretener", "Solo opiniones del periodista", "Siempre alarmista"], x: "Las fuentes pueden ser testigos, protagonistas o especialistas." },
    { p: "¿Cuál es una señal de que una información podría ser falsa?", o: ["El título es alarmista y no aparece en otros medios", "La publica un medio reconocido", "Cita a especialistas", "Tiene fecha y autor"], x: "También conviene sospechar si las fuentes son dudosas." },
    { p: "¿Por qué la información falsa se difunde tanto en redes sociales?", o: ["Porque llega muy rápido a muchas personas", "Porque nadie la lee", "Porque siempre es verdadera", "Porque está prohibida"], x: "Por eso hay que revisar el título, la evidencia y otras fuentes." },
    { p: "La noticia del «cuerno» que crece por mirar el celular…", o: ["resultó ser información falsa", "fue confirmada por todos los médicos", "es una fuente primaria", "es un poema"], x: "No se ha comprobado que el celular deforme los huesos." },
    { p: "¿Qué es un estereotipo?", o: ["Una imagen simplificada de un grupo de personas", "Un tipo de verso", "Una noticia confiable", "Un argumento sólido"], x: "Atribuye a todos rasgos que no necesariamente tienen." },
    { p: "Mostrar siempre a los jóvenes alegres y despreocupados es un estereotipo…", o: ["etario", "económico", "étnico", "geográfico"], x: "El estereotipo etario se basa en la edad." },
    { p: "¿Qué dos códigos combina un afiche?", o: ["El verbal y el gráfico", "El morse y el braille", "Solo números", "Solo música"], x: "Las palabras se apoyan en imágenes, colores y tipos de letra." },
    { p: "En un debate, ¿quién asigna los turnos y resume las posturas?", o: ["El moderador", "El público", "Un debatiente", "El periodista"], x: "Los debatientes defienden su postura y el público analiza los argumentos." },
    { p: "¿Cuál de estas oraciones es una opinión?", o: ["Creo que el clima está agradable", "La temperatura es de 20 °C", "Hoy es lunes", "El gato es un animal doméstico"], x: "«Creo que» es un modalizador que marca una opinión." }
  ],

  frases: [
    { f: "Los versos del romance tienen ___ sílabas.", o: ["ocho", "once", "cuatro"] },
    { f: "La ___ une la vocal final de una palabra con la inicial de la siguiente.", o: ["sinalefa", "rima", "estrofa"] },
    { f: "La ___ es una estrofa de diez versos.", o: ["décima", "cuarteta", "copla"] },
    { f: "Una fuente ___ fue creada por alguien que vivió el hecho.", o: ["primaria", "secundaria", "falsa"] },
    { f: "La lira ___ informaba y denunciaba hechos en versos.", o: ["popular", "eléctrica", "oficial"] },
    { f: "Un texto ___ dice siempre la verdad.", o: ["veraz", "falso", "fingido"] },
    { f: "Un título ___ puede ser señal de información falsa.", o: ["alarmista", "breve", "claro"] },
    { f: "La publicidad busca ___ a los consumidores.", o: ["persuadir", "informar solo con datos", "entretener sin vender"] },
    { f: "Un ___ es una opinión previa sobre algo que no se conoce bien.", o: ["prejuicio", "hecho", "argumento"] },
    { f: "En un debate, el ___ asigna los turnos para hablar.", o: ["moderador", "público", "afiche"] }
  ]
});
