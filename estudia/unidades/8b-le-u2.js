/* 8° básico · Lengua y Literatura · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "8b-le-u2",
  curso: "8b", asig: "le", n: 2,
  titulo: "¿Es todo como parece?",

  conceptos: [
    { t: "COMEDIA", d: "Género teatral que muestra vicios y defectos para divertir y hacer pensar", e: "🎭" },
    { t: "ACOTACIÓN", d: "Indicación del dramaturgo, en cursiva, sobre gestos, ropa o escenario", e: "📝" },
    { t: "DRAMATURGO", d: "Autor que escribe obras para ser representadas en un teatro", e: "✍️" },
    { t: "MONTAJE", d: "Puesta en escena de una obra con escenografía, luces, sonido y vestuario", e: "🎬" },
    { t: "VAGABUNDO", d: "En «El ahogado», hombre que ofrece al Escritor un extraño espectáculo por dinero", e: "🌉" },
    { t: "CHÉJOV", d: "Escritor ruso que retrató a personas comunes en situaciones cotidianas", e: "🪆" },
    { t: "POLICIAL", d: "Subgénero narrativo que gira en torno a un crimen, su investigación y su resolución", e: "🚨" },
    { t: "DETECTIVE", d: "Personaje que dirige la investigación y resuelve el caso deduciendo", e: "🕵️" },
    { t: "COARTADA", d: "Prueba de que un sospechoso estaba en otro lugar cuando ocurrió el crimen", e: "⏰" },
    { t: "INDICIO", d: "Señal que permite deducir algo que no se ve directamente", e: "👣" },
    { t: "CONJETURA", d: "Juicio que alguien se forma a partir de indicios u observaciones", e: "💭" },
    { t: "HIPÓTESIS", d: "Respuesta posible que el lector formula y luego confirma o descarta", e: "🧩" },
    { t: "SUSPENSO", d: "Expectación del lector por saber qué va a pasar", e: "😱" },
    { t: "OMNISCIENTE", d: "Narrador externo a la acción que sabe todo lo que pasa", e: "👁️" },
    { t: "MICROCUENTO", d: "Relato muy breve que admite varias interpretaciones", e: "🔬" },
    { t: "ENCUESTA", d: "Instrumento para recoger opiniones o preferencias de un grupo de personas", e: "📊" },
    { t: "TESIS", d: "Punto de vista que el emisor defiende en un texto argumentativo", e: "🎯" },
    { t: "ARGUMENTO", d: "Razón o fundamento que sostiene una postura", e: "🧱" },
    { t: "SUBJUNTIVO", d: "Modo verbal para acciones posibles, deseadas o hipotéticas", e: "🌈" },
    { t: "IMPERATIVO", d: "Modo verbal que se usa para dar órdenes o hacer peticiones", e: "📢" }
  ],

  preguntas: [
    { p: "¿Qué es una acotación en una obra dramática?", o: ["Una indicación del dramaturgo sobre gestos, vestuario o escenario", "El diálogo de un personaje", "El título de la obra", "El aplauso final"], x: "Suelen ir en cursiva y orientan la puesta en escena." },
    { p: "En una lectura dramatizada, ¿cómo se leen las acotaciones?", o: ["En tono neutro", "Gritando", "Cantando", "No se leen nunca"], x: "Los diálogos se leen con expresión; las acotaciones, en tono neutro." },
    { p: "¿Qué le ofrece el Vagabundo al Escritor en «El ahogado»?", o: ["Lanzarse al agua como espectáculo, a cambio de unos rublos", "Venderle un libro antiguo", "Contarle un secreto", "Llevarlo en bote"], x: "La situación absurda invita a mirar lo que la sociedad prefiere no ver." },
    { p: "¿Qué problema tiene el Escritor al comienzo de la escena?", o: ["Está bloqueado y no se le ocurren ideas", "Perdió su billetera", "Está enfermo", "Se perdió en la ciudad"], x: "Espera que algo le dé la idea para un nuevo cuento." },
    { p: "¿En qué se inspiró Neil Simon para escribir El buen doctor?", o: ["En relatos de Antón Chéjov", "En una película de superhéroes", "En una noticia de internet", "En un poema de Neruda"], x: "Las escenas se ambientan en la Rusia del siglo XIX." },
    { p: "¿Cuál era la doble finalidad de la comedia en sus orígenes?", o: ["Divertir y educar al público", "Asustar y castigar", "Vender y comprar", "Informar el clima"], x: "Al reírse de los defectos, el público podía reconocerlos y corregirlos." },
    { p: "¿Dónde nació la comedia?", o: ["En la Grecia antigua", "En el Chile colonial", "En el Japón medieval", "En Estados Unidos"], x: "Surgió hacia el siglo V a. C." },
    { p: "¿Qué es un montaje teatral?", o: ["La puesta en escena de un texto dramático, con escenografía, luces, sonido y actuación", "Un resumen escrito de la obra", "Una crítica de cine", "Un tipo de poema"], x: "Un mismo texto puede montarse de muchas formas distintas." },
    { p: "¿Quién es considerado el creador del cuento policial?", o: ["Edgar Allan Poe", "Antón Chéjov", "Nicanor Parra", "H. G. Wells"], x: "En 1841 publicó «Los crímenes de la calle Morgue», con el detective Auguste Dupin." },
    { p: "¿Cuál es el orden de los elementos de un relato policial?", o: ["Crimen, investigación y resolución", "Resolución, crimen e investigación", "Investigación, resolución y crimen"], x: "El crimen es el enigma; la investigación, el desarrollo; y la resolución, el desenlace." },
    { p: "En «El crimen casi perfecto», ¿dónde estaba escondido el veneno?", o: ["En el hielo del refrigerador", "En una carta", "En un perfume", "En el pan"], x: "El químico comprobó que los cubos de hielo se habían hecho con agua envenenada." },
    { p: "¿Qué es una coartada?", o: ["La prueba de que un sospechoso estaba en otro lugar durante el crimen", "El arma del crimen", "Una confesión", "Un tipo de narrador"], x: "Los detectives deben comprobar si la coartada es verdadera." },
    { p: "Si el propio detective cuenta lo que vivió, el narrador es…", o: ["protagonista", "omnisciente", "ausente"], x: "Es un personaje que relata los hechos desde dentro de la historia." },
    { p: "¿Para qué el narrador policial cuenta hechos fuera de orden?", o: ["Para mantener el suspenso", "Porque olvidó el orden", "Para que el cuento sea más corto", "Para cambiar la ortografía"], x: "Entrega indicios y salta en el tiempo para que el lector siga intrigado." },
    { p: "En el microcuento «La cueva», ¿qué puede representar no poder volver?", o: ["La pérdida de la infancia", "Un paseo de vacaciones", "Una broma de las hermanas", "Un sueño olvidado"], x: "Es una interpretación posible: el texto admite varias." },
    { p: "¿Por qué distintas personas interpretan distinto un mismo microcuento?", o: ["Porque cada lector aporta su experiencia y conocimientos", "Porque el texto está mal escrito", "Porque solo hay una respuesta correcta", "Porque lo leen en idiomas distintos"], x: "Hay elementos que se mantienen y otros que varían según el lector." },
    { p: "¿Qué pasó con el radioteatro La guerra de los mundos en 1938?", o: ["Muchos oyentes creyeron que la invasión marciana era real", "Fue prohibido antes de emitirse", "Nadie lo escuchó", "Se transmitió por televisión"], x: "Se presentó como un noticiario, aunque al inicio se avisó que era ficción." },
    { p: "¿Qué es la tesis de un texto argumentativo?", o: ["El punto de vista que el emisor defiende", "Un dato inventado", "El título del texto", "La lista de fuentes"], x: "Luego se sostiene con argumentos y respaldos." },
    { p: "¿En qué modo verbal está «Puede que escriba»?", o: ["Subjuntivo", "Indicativo", "Imperativo"], x: "Expresa una acción posible, no segura." },
    { p: "«Canten todos juntos» está en modo…", o: ["imperativo", "subjuntivo", "indicativo"], x: "El imperativo expresa órdenes o peticiones." }
  ],

  frases: [
    { f: "La ___ nació en la Grecia antigua para divertir y educar.", o: ["comedia", "novela", "noticia"] },
    { f: "Las ___ indican gestos, vestuario y escenario en una obra dramática.", o: ["acotaciones", "rimas", "estrofas"] },
    { f: "Edgar Allan Poe creó al detective Auguste ___.", o: ["Dupin", "Montag", "Behrman"] },
    { f: "El sospechoso tiene una ___: estaba en otro lugar a la hora del crimen.", o: ["coartada", "conjetura", "acotación"] },
    { f: "Al leer un policial, formulo ___ sobre quién es el culpable.", o: ["hipótesis", "rimas", "acotaciones"] },
    { f: "Contar los hechos fuera de orden mantiene el ___ del relato.", o: ["suspenso", "silencio", "aburrimiento"] },
    { f: "Un texto argumentativo busca ___ al receptor.", o: ["convencer", "aburrir", "confundir"] },
    { f: "«Yo escribo» está en modo ___.", o: ["indicativo", "subjuntivo", "imperativo"] },
    { f: "El narrador ___ está fuera de la acción y lo sabe todo.", o: ["omnisciente", "testigo", "protagonista"] },
    { f: "Con una ___ puedo saber qué interpretación prefieren muchas personas.", o: ["encuesta", "acotación", "coartada"] }
  ]
});
