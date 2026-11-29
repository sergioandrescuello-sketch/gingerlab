/* 4° básico · Historia, Geografía y Ciencias Sociales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-hi-u4",
  curso: "4b", asig: "hi", n: 4,
  titulo: "Democracia, derechos y participación en Chile",

  conceptos: [
    { t: "DERECHOS", d: "Lo que nos corresponde a todos por el solo hecho de ser personas", e: "⚖️" },
    { t: "DEBERES", d: "Responsabilidades que tenemos con nosotros y con los demás", e: "📋" },
    { t: "CONVENCIÓN", d: "Acuerdo de 1989 que protege los derechos de niños y niñas", e: "🧒" },
    { t: "TRATADO", d: "Acuerdo entre países que todos deben respetar", e: "🤝" },
    { t: "VULNERAR", d: "No respetar un derecho o actuar en contra de una norma", e: "⛔" },
    { t: "ESTADO", d: "Comunidad que vive en un territorio y se organiza con autoridades y leyes", e: "🏛️" },
    { t: "DEMOCRACIA", d: "Sistema en el que el poder viene del pueblo", e: "🗳️" },
    { t: "REPÚBLICA", d: "Forma de gobierno de Chile, con autoridades que duran un tiempo limitado", e: "🇨🇱" },
    { t: "PRESIDENTE", d: "Autoridad que conduce el gobierno y administra el país", e: "🎖️" },
    { t: "MINISTROS", d: "Colaboradores del presidente a cargo de áreas como salud o educación", e: "💼" },
    { t: "CONGRESO", d: "Lugar donde senadores y diputados crean las leyes", e: "📜" },
    { t: "JUECES", d: "Personas que aplican la justicia según las leyes", e: "👩‍⚖️" },
    { t: "COMUNA", d: "La división territorial más pequeña de Chile", e: "🏘️" },
    { t: "ALCALDE", d: "Autoridad que dirige la municipalidad", e: "🏢" },
    { t: "VOTO", d: "Forma secreta y personal de elegir a las autoridades", e: "✉️" },
    { t: "URNA", d: "Caja donde se depositan los votos", e: "🗃️" },
    { t: "PARTICIPAR", d: "Tomar parte en las decisiones y aportar a la comunidad", e: "🙋" },
    { t: "CONFLICTO", d: "Desacuerdo o pelea entre personas", e: "😠" },
    { t: "DIÁLOGO", d: "Conversar con respeto para llegar a acuerdos", e: "🗨️" },
    { t: "TESORERO", d: "Cargo de la directiva de curso que cuida el dinero", e: "💰" }
  ],

  preguntas: [
    { p: "¿Por qué todas las personas tienen derechos humanos?", o: ["Por el solo hecho de ser personas", "Porque los compran", "Solo si son adultas"], x: "Se reconocen sin importar nacionalidad, sexo, origen, religión o lengua." },
    { p: "¿En qué año la ONU aprobó la Declaración Universal de los Derechos Humanos?", o: ["1948", "1989", "2010"], x: "En 1989 se creó la Convención sobre los Derechos del Niño." },
    { p: "¿A quiénes protege la Convención sobre los Derechos del Niño?", o: ["A los menores de 18 años", "Solo a los bebés", "A los adultos mayores"], x: "Niños, niñas y adolescentes tienen derechos desde que nacen." },
    { p: "¿Cuál de estos es un derecho de niños y niñas?", o: ["Jugar y descansar", "Trabajar todo el día", "No tener nombre"], x: "También tienen derecho a educación, salud, alimentación y a expresarse." },
    { p: "¿Quiénes deben proteger los derechos de la infancia?", o: ["La familia, la comunidad y el Estado", "Solo los niños", "Nadie"], x: "Todos los adultos del país están llamados a cuidarlos." },
    { p: "¿Qué institución chilena defiende los derechos de niños y niñas?", o: ["La Defensoría de la Niñez", "El Banco Central", "La FIFA"], x: "También ayudan Carabineros, la PDI y la JUNAEB, entre otros." },
    { p: "Si a un niño no lo dejan ir a la escuela, ¿qué derecho se vulnera?", o: ["El derecho a la educación", "El derecho a la vivienda", "El derecho a votar"], x: "Nadie puede quitar un derecho, y tampoco podemos renunciar a él." },
    { p: "¿Qué tipo de democracia tiene Chile?", o: ["Representativa: elegimos autoridades que nos representan", "Ninguna", "Una monarquía con rey"], x: "Las autoridades deben gobernar para todos y respetar las leyes." },
    { p: "¿Cada cuántos años se elige presidente en Chile?", o: ["Cada 4 años", "Cada 10 años", "Cada año"], x: "No puede ser reelegido en el período siguiente, pero sí más adelante." },
    { p: "¿Quién nombra a los ministros?", o: ["El presidente o la presidenta", "Los alcaldes", "Los estudiantes"], x: "Juntos forman el gabinete ministerial." },
    { p: "¿Cuál es la principal tarea del Congreso Nacional?", o: ["Crear y modificar las leyes", "Dirigir los colegios", "Juzgar delitos"], x: "También fiscaliza lo que hace el gobierno." },
    { p: "¿Cuántos años dura un senador en su cargo?", o: ["8 años", "2 años", "Toda la vida"], x: "Los diputados y diputadas duran 4 años." },
    { p: "¿Cuál es el tribunal más importante de Chile?", o: ["La Corte Suprema", "El Concejo Municipal", "El Senado"], x: "Está en Santiago. Los jueces aplican la justicia según las leyes." },
    { p: "¿Quiénes trabajan con el alcalde para decidir sobre la comuna?", o: ["Los concejales", "Los senadores", "Los ministros"], x: "Juntos forman el Concejo Municipal." },
    { p: "¿Cuál es una tarea de la municipalidad?", o: ["Mantener limpias las calles y los espacios públicos", "Crear leyes para todo el país", "Elegir al presidente"], x: "También administra consultorios de salud de la comuna." },
    { p: "¿Cuántas regiones tiene Chile?", o: ["16", "10", "25"], x: "Cada región tiene un gobernador regional y un consejo regional (CORE)." },
    { p: "¿Cómo es el voto en Chile?", o: ["Secreto y personal", "Público, a mano alzada", "Lo decide otra persona por ti"], x: "Se vota en una cámara secreta y el voto se deposita en una urna." },
    { p: "¿Desde qué año pudieron votar las mujeres en elecciones municipales en Chile?", o: ["1935", "1810", "2000"], x: "Antes solo votaban los hombres." },
    { p: "¿Qué hace el secretario de la directiva de curso?", o: ["Anota las tareas, los plazos y los responsables", "Guarda el dinero del curso", "Pone las notas"], x: "El presidente lidera y el tesorero cuida el dinero." },
    { p: "¿Cuál es una buena forma de resolver un conflicto?", o: ["Dialogar y buscar puntos en común", "Gritar más fuerte", "Ignorar al otro para siempre"], x: "Si cuesta, se puede pedir ayuda a alguien que medie, como un profesor." }
  ],

  frases: [
    { f: "Los derechos humanos son para ___ las personas.", o: ["todas", "algunas", "pocas"] },
    { f: "La Convención sobre los Derechos del Niño se creó en el año ___.", o: ["1989", "1948", "1810"] },
    { f: "En una democracia, el poder viene del ___.", o: ["pueblo", "rey", "ejército"] },
    { f: "Los senadores y diputados trabajan en el ___ Nacional.", o: ["Congreso", "Estadio", "Hospital"] },
    { f: "La comuna es dirigida por el alcalde y la ___.", o: ["municipalidad", "Corte Suprema", "ONU"] },
    { f: "El voto en Chile es ___ y personal.", o: ["secreto", "público", "pagado"] },
    { f: "Los votos se depositan en una caja llamada ___.", o: ["urna", "códice", "alcancía"] },
    { f: "En el colegio, el centro de ___ representa a los alumnos.", o: ["estudiantes", "apoderados", "profesores"] },
    { f: "El ___ de la directiva de curso cuida el dinero del curso.", o: ["tesorero", "secretario", "alcalde"] },
    { f: "Para resolver un conflicto es mejor el ___.", o: ["diálogo", "grito", "silencio"] }
  ]
});
