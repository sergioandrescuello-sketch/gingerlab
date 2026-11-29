/* 3° básico · Historia, Geografía y Ciencias Sociales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-hi-u2",
  curso: "3b", asig: "hi", n: 2,
  titulo: "Los antiguos griegos y su legado",

  conceptos: [
    { t: "POLIS", d: "Ciudad griega independiente, con gobierno y leyes propias", e: "🏛️" },
    { t: "ACRÓPOLIS", d: "Parte alta y amurallada de la ciudad, con templos", e: "🏰" },
    { t: "ÁGORA", d: "Plaza donde los griegos conversaban, votaban y compraban", e: "🗣️" },
    { t: "PENÍNSULA", d: "Tierra rodeada de mar, unida por un lado al continente", e: "🏝️" },
    { t: "HÉLADE", d: "Nombre que los griegos daban a su propio territorio", e: "🌄" },
    { t: "COLONIA", d: "Ciudad que los griegos fundaron lejos, en las costas del Mediterráneo", e: "⛵" },
    { t: "DRACMA", d: "La moneda griega más conocida", e: "🪙" },
    { t: "OLIVO", d: "Árbol de la aceituna, muy cultivado en Grecia", e: "🫒" },
    { t: "CIUDADANO", d: "Hombre que podía participar en las decisiones de la polis", e: "🙋‍♂️" },
    { t: "ESCLAVO", d: "Persona sin libertad que podía ser comprada o vendida", e: "⛓️" },
    { t: "JITÓN", d: "Túnica liviana que usaban hombres y mujeres griegos", e: "👘" },
    { t: "GINECEO", d: "Habitación de la casa para las mujeres y los niños pequeños", e: "🧶" },
    { t: "DEMOCRACIA", d: "Forma de gobierno nacida en Atenas: gobierno del pueblo", e: "🗳️" },
    { t: "POLITEÍSTA", d: "Que cree en muchos dioses", e: "🌟" },
    { t: "OLIMPO", d: "Monte donde, según los griegos, vivían sus dioses", e: "⛰️" },
    { t: "ZEUS", d: "Dios supremo y padre de los dioses griegos", e: "⚡" },
    { t: "ATENEA", d: "Diosa griega de la sabiduría y la guerra", e: "🦉" },
    { t: "POSEIDÓN", d: "Dios griego de los mares", e: "🔱" },
    { t: "MITO", d: "Relato fantástico con dioses y héroes", e: "📜" },
    { t: "FILOSOFÍA", d: "Palabra griega que significa amor a la sabiduría", e: "🤔" }
  ],

  preguntas: [
    { p: "¿En qué continente vivieron principalmente los antiguos griegos?", o: ["Europa", "América", "Oceanía", "África"], x: "Vivieron en la península de los Balcanes y sus islas, y también en algunas costas de Asia." },
    { p: "¿Cómo era el relieve del territorio griego?", o: ["Muy montañoso, con valles pequeños", "Plano como una pampa", "Un gran desierto de arena"], x: "Entre las montañas había valles aislados unos de otros." },
    { p: "¿Por qué cada polis tenía su propio gobierno?", o: ["Porque las montañas y el mar las dejaban separadas", "Porque hablaban idiomas distintos", "Porque cada una tenía un dios diferente"], x: "Aisladas por el relieve, cada ciudad funcionaba como un pequeño país." },
    { p: "¿Qué tenían en común todas las polis griegas?", o: ["La lengua, la religión y las tradiciones", "El mismo rey", "Las mismas leyes"], x: "Aunque eran independientes, todos se sentían parte de un mismo pueblo: los helenos." },
    { p: "¿Qué actividad se desarrolló mucho gracias a la cercanía al mar?", o: ["El comercio marítimo", "La caza de camellos", "El cultivo de arroz"], x: "En barco llevaban y traían productos por el mar Mediterráneo." },
    { p: "¿Qué tipo de clima tenía el territorio griego?", o: ["Mediterráneo", "Polar", "Tropical lluvioso"], x: "Veranos calurosos y secos, e inviernos con lluvia." },
    { p: "¿Cuál era la base de la alimentación griega?", o: ["Trigo, aceitunas y uvas", "Papas y maíz", "Carne roja todos los días"], x: "La dieta mediterránea tenía cereales, aceite de oliva, frutas, verduras y pescado." },
    { p: "En Atenas, ¿quién podía ser ciudadano?", o: ["Un hombre libre, hijo de padres atenienses", "Cualquier persona que viviera en la ciudad", "Solo las mujeres"], x: "Las mujeres, los extranjeros y los esclavos no eran ciudadanos." },
    { p: "¿Qué aprendían los niños atenienses en la escuela?", o: ["Letras, música y gimnasia", "Solo a coser", "A manejar carros de guerra"], x: "Tenían un maestro para cada cosa. Las niñas, en cambio, se quedaban en casa." },
    { p: "¿Qué era lo más importante para los espartanos?", o: ["La formación guerrera", "El teatro y la poesía", "El comercio de perfumes"], x: "Valoraban la valentía y la obediencia; niños y niñas recibían entrenamiento físico." },
    { p: "¿Qué significa la palabra democracia?", o: ["Gobierno del pueblo", "Gobierno de un rey", "Amor a la sabiduría"], x: "Viene del griego: demos es pueblo y kratos es gobierno." },
    { p: "¿Cómo votaban los ciudadanos en la asamblea de Atenas?", o: ["Levantando la mano", "En secreto, con una urna", "Por carta"], x: "El voto era público. Hoy en Chile el voto es secreto." },
    { p: "¿Qué poeta griego es famoso por la Ilíada y la Odisea?", o: ["Homero", "Heródoto", "Platón"], x: "Estos poemas narran hazañas de héroes y dioses." },
    { p: "¿A quién se le llama el padre de la historia?", o: ["Heródoto", "Hipócrates", "Tales de Mileto"], x: "Heródoto escribió sobre el pasado y las guerras entre griegos y persas." },
    { p: "¿A quién se le llama el padre de la medicina?", o: ["Hipócrates", "Heródoto", "Eratóstenes"], x: "Hipócrates explicó que las enfermedades tienen causas físicas." },
    { p: "¿Quién calculó por primera vez el tamaño de la Tierra?", o: ["Eratóstenes", "Homero", "Sócrates"], x: "Eratóstenes midió la circunferencia de la Tierra y dibujó un mapa con paralelos y meridianos." },
    { p: "¿En honor a qué dios se hacían los antiguos Juegos Olímpicos?", o: ["Zeus", "Poseidón", "Hermes"], x: "Se celebraban en Olimpia cada cuatro años." },
    { p: "¿Qué premio recibían los ganadores de los antiguos Juegos Olímpicos?", o: ["Una corona de hojas de olivo", "Una medalla de oro", "Una bolsa de monedas"], x: "Las medallas de oro, plata y bronce son de los Juegos actuales." },
    { p: "En el teatro griego, ¿quiénes podían ser actores?", o: ["Solo los hombres, usando máscaras", "Solo las mujeres", "Los niños pequeños"], x: "No existían las actrices; los hombres hacían todos los papeles con máscaras." },
    { p: "¿Qué templo de Atenas estaba dedicado a la diosa Atenea?", o: ["El Partenón", "El Coliseo", "El Panteón"], x: "El Partenón está en la acrópolis y era de mármol." }
  ],

  frases: [
    { f: "Los griegos vivían en ciudades independientes llamadas ___.", o: ["polis", "capitales", "provincias"] },
    { f: "El ___ era la plaza donde se reunían los griegos.", o: ["ágora", "gineceo", "puerto"] },
    { f: "La parte alta de la ciudad, con templos, se llamaba ___.", o: ["acrópolis", "colonia", "Hélade"] },
    { f: "Los griegos creían en muchos dioses: eran ___.", o: ["politeístas", "monoteístas", "filósofos"] },
    { f: "Según los griegos, sus dioses vivían en el monte ___.", o: ["Olimpo", "Everest", "Aconcagua"] },
    { f: "La ___ nació en Atenas y significa gobierno del pueblo.", o: ["democracia", "monarquía", "filosofía"] },
    { f: "El dios griego de los mares era ___.", o: ["Poseidón", "Ares", "Apolo"] },
    { f: "Los Juegos Olímpicos nacieron en la ciudad de ___.", o: ["Olimpia", "Esparta", "Roma"] },
    { f: "Los griegos tomaron el alfabeto de los fenicios y le agregaron las ___.", o: ["vocales", "comas", "tildes"] },
    { f: "Las obras del teatro griego podían ser tragedias o ___.", o: ["comedias", "fábulas", "noticias"] }
  ]
});
