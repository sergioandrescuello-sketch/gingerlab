/* 3° básico · Ciencias Naturales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "3b-cn-u1",
  curso: "3b", asig: "cn", n: 1,
  titulo: "El sistema solar",

  conceptos: [
    { t: "SOL", d: "Estrella que está en el centro de nuestro sistema solar", e: "☀️" },
    { t: "MERCURIO", d: "El planeta más cercano al Sol y el más pequeño", e: "🌑" },
    { t: "VENUS", d: "El planeta más caliente del sistema solar", e: "🔥" },
    { t: "TIERRA", d: "Tercer planeta, con agua líquida y vida", e: "🌍" },
    { t: "MARTE", d: "Cuarto planeta, conocido como el planeta rojo", e: "🔴" },
    { t: "JÚPITER", d: "El planeta más grande del sistema solar", e: "🟠" },
    { t: "SATURNO", d: "Sexto planeta, famoso por sus grandes anillos", e: "🪐" },
    { t: "NEPTUNO", d: "El planeta más lejano al Sol", e: "🔵" },
    { t: "LUNA", d: "El único satélite natural de la Tierra", e: "🌙" },
    { t: "SATÉLITE", d: "Cuerpo que gira alrededor de un planeta", e: "🛰️" },
    { t: "COMETA", d: "Bola de hielo y polvo que forma una cola al acercarse al Sol", e: "☄️" },
    { t: "ASTEROIDE", d: "Roca que gira alrededor del Sol, sobre todo entre Marte y Júpiter", e: "🪨" },
    { t: "METEORITO", d: "Trozo de roca del espacio que llega al suelo de la Tierra", e: "💥" },
    { t: "ÓRBITA", d: "Camino invisible que sigue un planeta alrededor del Sol", e: "⭕" },
    { t: "ROTACIÓN", d: "Giro de la Tierra sobre su eje, que forma el día y la noche", e: "🔄" },
    { t: "TRASLACIÓN", d: "Viaje de la Tierra alrededor del Sol, que dura un año", e: "🗓️" },
    { t: "EJE", d: "Línea imaginaria que atraviesa la Tierra de polo a polo", e: "📍" },
    { t: "ATMÓSFERA", d: "Capa de gases que rodea la Tierra y tiene oxígeno", e: "🌫️" },
    { t: "TELESCOPIO", d: "Instrumento para mirar objetos lejanos del cielo", e: "🔭" },
    { t: "ESTACIONES", d: "Primavera, verano, otoño e invierno", e: "🍂" }
  ],

  preguntas: [
    { p: "¿Qué hay en el centro del sistema solar?", o: ["El Sol", "La Tierra", "La Luna", "Júpiter"], x: "Todos los planetas giran alrededor del Sol, que está en el centro." },
    { p: "¿Qué es el Sol?", o: ["Una estrella", "Un planeta", "Un satélite", "Un cometa"], x: "El Sol es una estrella: tiene luz propia y nos da luz y calor." },
    { p: "¿Cuál es el planeta más grande del sistema solar?", o: ["Júpiter", "La Tierra", "Marte", "Mercurio"], x: "Júpiter es el gigante del sistema solar: en él cabrían muchas Tierras." },
    { p: "¿Cuál es el planeta más cercano al Sol?", o: ["Mercurio", "Neptuno", "Saturno", "Marte"], x: "Mercurio es el primer planeta y también el más pequeño." },
    { p: "¿En qué lugar está la Tierra, contando desde el Sol?", o: ["En el tercero", "En el primero", "En el quinto", "En el octavo"], x: "El orden es Mercurio, Venus y luego la Tierra." },
    { p: "¿Qué planeta es llamado «el planeta rojo»?", o: ["Marte", "Venus", "Urano", "Júpiter"], x: "Marte se ve rojizo por el color de su suelo." },
    { p: "¿Qué planeta es famoso por sus grandes anillos?", o: ["Saturno", "Mercurio", "La Tierra", "Marte"], x: "Saturno tiene los anillos más grandes y fáciles de ver." },
    { p: "¿Por qué hay vida en la Tierra?", o: ["Porque tiene agua y una atmósfera con oxígeno", "Porque es el planeta más grande", "Porque está pegada al Sol", "Porque no tiene aire"], x: "El agua y el oxígeno de la atmósfera permiten que vivan plantas, animales y personas." },
    { p: "¿Qué es la Luna?", o: ["El satélite natural de la Tierra", "Una estrella", "Un planeta", "Un cometa"], x: "La Luna gira alrededor de la Tierra: es su único satélite natural." },
    { p: "¿Por qué vemos brillar la Luna?", o: ["Porque refleja la luz del Sol", "Porque tiene luz propia", "Porque está en llamas", "Porque tiene ampolletas"], x: "La Luna no tiene luz propia: la ilumina el Sol." },
    { p: "¿Para qué sirve un satélite artificial?", o: ["Para comunicarnos y observar la Tierra", "Para dar luz de noche", "Para mover los planetas", "Para crear lluvia"], x: "Los satélites hechos por personas ayudan con el GPS, las comunicaciones y el pronóstico del tiempo." },
    { p: "¿Qué le pasa a un cometa cuando se acerca al Sol?", o: ["Se le forma una cola brillante", "Se convierte en planeta", "Se apaga", "Se vuelve un satélite"], x: "El calor del Sol evapora su hielo y forma una cola iluminada." },
    { p: "¿Qué es una «estrella fugaz»?", o: ["La luz de un trozo de roca que entra a la atmósfera", "Una estrella que se cae", "Un planeta que se mueve", "Un satélite artificial"], x: "En realidad no es una estrella: es un meteoro, la luz que hace una roca pequeña al entrar al aire." },
    { p: "¿Cuánto dura la rotación de la Tierra?", o: ["24 horas, un día", "365 días", "Una semana", "Un mes"], x: "La Tierra da una vuelta sobre sí misma en un día." },
    { p: "¿Qué produce el movimiento de rotación?", o: ["El día y la noche", "Las estaciones del año", "Los terremotos", "Los eclipses"], x: "Al girar, una parte de la Tierra mira al Sol (día) y la otra no (noche)." },
    { p: "¿Por dónde vemos salir el Sol en la mañana?", o: ["Por el este", "Por el oeste", "Por el sur", "Por el norte"], x: "La Tierra gira de oeste a este, por eso el Sol aparece por el este." },
    { p: "¿Cuánto dura la traslación de la Tierra alrededor del Sol?", o: ["365 días, un año", "24 horas", "Un mes", "Diez años"], x: "Una vuelta completa alrededor del Sol dura un año." },
    { p: "¿Qué causa las estaciones del año?", o: ["La traslación y la inclinación del eje de la Tierra", "Que la Luna tape al Sol", "Que el Sol se apague", "La rotación de la Luna"], x: "Como la Tierra está inclinada, durante el año cada mitad recibe los rayos del Sol con distinta fuerza." },
    { p: "Si en Chile es verano, ¿qué estación hay en el hemisferio norte?", o: ["Invierno", "Verano", "Primavera", "No hay estaciones"], x: "Los hemisferios tienen estaciones opuestas al mismo tiempo." },
    { p: "¿Cuándo es más corta tu sombra en un día de sol?", o: ["Al mediodía", "Temprano en la mañana", "Al atardecer", "Siempre mide lo mismo"], x: "Al mediodía el Sol está más alto y la sombra se achica." }
  ],

  frases: [
    { f: "Los planetas giran alrededor del ___.", o: ["Sol", "mar", "viento"] },
    { f: "El planeta más grande es ___.", o: ["Júpiter", "Mercurio", "Marte"] },
    { f: "La ___ es el satélite natural de la Tierra.", o: ["Luna", "nube", "estrella"] },
    { f: "Al girar sobre su eje, la Tierra hace el movimiento de ___.", o: ["rotación", "traslación", "reflexión"] },
    { f: "La rotación produce el día y la ___.", o: ["noche", "lluvia", "primavera"] },
    { f: "Una vuelta de la Tierra alrededor del Sol dura un ___.", o: ["año", "día", "minuto"] },
    { f: "Saturno es famoso por sus ___.", o: ["anillos", "volcanes", "océanos"] },
    { f: "Los cometas están hechos de hielo y ___.", o: ["polvo", "agua dulce", "fuego"] },
    { f: "En la mañana el Sol aparece por el ___.", o: ["este", "oeste", "sur"] },
    { f: "Para mirar estrellas lejanas usamos un ___.", o: ["telescopio", "termómetro", "microscopio"] }
  ]
});
