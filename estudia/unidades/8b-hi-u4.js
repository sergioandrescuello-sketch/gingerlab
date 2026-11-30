/* 8° básico · Historia, Geografía y Ciencias Sociales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "8b-hi-u4",
  curso: "8b", asig: "hi", n: 4,
  titulo: "La región en América y Chile",

  conceptos: [
    { t: "REGIÓN", d: "Área de la Tierra con características comunes según uno o más criterios", e: "🗺️" },
    { t: "CRITERIO", d: "Rasgo que se usa para delimitar una región, como el clima o la lengua", e: "📏" },
    { t: "FRONTERA", d: "Línea que separa el territorio de dos países", e: "🚧" },
    { t: "CLIMA", d: "Criterio físico que permite distinguir regiones naturales", e: "🌦️" },
    { t: "AMAZONÍA", d: "Gran región natural de selva compartida por varios países sudamericanos", e: "🌳" },
    { t: "LATINOAMÉRICA", d: "Región cultural de América donde predominan lenguas derivadas del latín", e: "🌎" },
    { t: "MERCOSUR", d: "Región económica formada por países sudamericanos que comercian entre sí", e: "🤝" },
    { t: "LENGUA", d: "Criterio humano que sirve para delimitar regiones culturales", e: "🗣️" },
    { t: "DESIERTO", d: "Paisaje árido típico del Norte Grande de Chile", e: "🏜️" },
    { t: "AUSTRAL", d: "Zona natural del extremo sur de Chile, con fiordos y campos de hielo", e: "🧊" },
    { t: "CONARA", d: "Comisión que en 1974 dividió Chile en regiones", e: "🏛️" },
    { t: "ÑUBLE", d: "Región chilena más reciente, separada de la del Biobío", e: "🍇" },
    { t: "DESCENTRALIZACIÓN", d: "Traspaso de decisiones y responsabilidades desde el poder central a las regiones", e: "📤" },
    { t: "CENTRALISMO", d: "Concentración del poder, la población y los recursos en la capital", e: "🎯" },
    { t: "DEMOGRAFÍA", d: "Estudio de la población: cuántos somos, dónde vivimos y cómo cambia", e: "👨‍👩‍👧‍👦" },
    { t: "PIB", d: "Valor de todo lo que produce un país o región en un año", e: "💵" },
    { t: "IDH", d: "Índice que mide desarrollo según salud, educación e ingresos", e: "📊" },
    { t: "SOSTENIBLE", d: "Desarrollo que cubre las necesidades de hoy sin dañar las del futuro", e: "♻️" },
    { t: "AISLAMIENTO", d: "Situación de lugares de difícil acceso y lejanos a los servicios", e: "🏝️" },
    { t: "SEQUÍA", d: "Falta prolongada de lluvias que reduce el agua disponible", e: "💧" }
  ],

  preguntas: [
    { p: "¿Qué es una región geográfica?", o: ["Un área con características comunes según uno o más criterios", "Solo una ciudad grande", "Cualquier punto del mapa"], x: "Una región se define por rasgos que la hacen parecida por dentro y distinta de su entorno." },
    { p: "¿Cuál de estos es un criterio físico para definir una región?", o: ["La vegetación", "La religión", "El idioma"], x: "Los criterios físicos son clima, relieve, suelo o vegetación; los humanos, lengua, religión o historia." },
    { p: "¿Cuál de estos es un criterio humano para definir una región?", o: ["La lengua", "El relieve", "El clima"], x: "La lengua, la religión y la historia compartida son criterios humanos." },
    { p: "¿Qué tipo de región es la Amazonía?", o: ["Una región natural", "Una región política", "Una región económica"], x: "La Amazonía se define por su selva y ríos, y la comparten varios países." },
    { p: "¿Qué tipo de región es el Mercosur?", o: ["Una región económica", "Una región natural", "Una región climática"], x: "Agrupa países que acordaron facilitar el comercio entre ellos." },
    { p: "¿Qué distingue a Latinoamérica de la América anglosajona?", o: ["Las lenguas y la historia de colonización", "El tamaño de sus montañas", "La cantidad de lluvia"], x: "En Latinoamérica predominan el español y el portugués; en la anglosajona, el inglés." },
    { p: "¿Una región natural puede quedar dividida entre varios países?", o: ["Sí, como la selva que comparten Argentina, Brasil y Paraguay", "No, la naturaleza siempre respeta las fronteras", "Solo en Europa"], x: "Las fronteras políticas no siempre coinciden con las regiones naturales." },
    { p: "¿Cuántas regiones naturales se suelen distinguir en Chile?", o: ["Cinco", "Dos", "Dieciséis"], x: "Norte Grande, Norte Chico, Zona Central, Zona Sur y Zona Austral." },
    { p: "¿Qué cambio climático se observa en la Zona Central de Chile?", o: ["Un paso del clima mediterráneo a uno más semiárido", "Más nieve todo el año", "Un clima tropical lluvioso"], x: "La larga sequía ha reducido las lluvias y hecho más seco el clima." },
    { p: "¿Qué organismo creó en 1974 la división en regiones de Chile?", o: ["La Conara", "La Corfo", "El cabildo"], x: "La Comisión Nacional de la Reforma Administrativa dividió el país en regiones." },
    { p: "¿Cuántas regiones tiene Chile hoy?", o: ["16", "12", "25"], x: "Se sumaron Los Ríos y Arica y Parinacota en 2007, y luego Ñuble." },
    { p: "Antes de las regiones, ¿cuál fue la principal división de Chile?", o: ["Las provincias", "Los virreinatos", "Los estados"], x: "En los inicios de la República hubo solo tres provincias: Coquimbo, Santiago y Concepción." },
    { p: "¿Qué busca la descentralización?", o: ["Que las regiones tomen más decisiones sobre su propio desarrollo", "Que todo se decida en la capital", "Eliminar las regiones"], x: "Busca repartir el poder para que cada región resuelva sus desafíos." },
    { p: "¿Qué mide el PIB per cápita?", o: ["Cuánto se produce en promedio por cada habitante", "La cantidad de ríos", "La altura de las montañas"], x: "Es un indicador económico, pero no muestra todo sobre el bienestar." },
    { p: "¿Qué aspectos considera el Índice de Desarrollo Humano?", o: ["Salud, educación e ingresos", "Solo el número de autos", "Solo la superficie"], x: "El IDH pone a las personas en el centro y no solo la producción." },
    { p: "¿Qué es el desarrollo sostenible?", o: ["Satisfacer las necesidades de hoy sin dañar las de las futuras generaciones", "Producir lo máximo sin importar el ambiente", "No producir nada"], x: "Es la base de los 17 Objetivos de Desarrollo Sostenible de Naciones Unidas." },
    { p: "¿Qué problema enfrentan las zonas aisladas de Chile?", o: ["Dificultad para acceder a salud, educación y otros servicios", "Exceso de hospitales", "Demasiadas carreteras"], x: "La distancia y la geografía hacen difícil llegar a servicios básicos." },
    { p: "¿Qué es la desigualdad territorial?", o: ["Diferencias injustas en la calidad de vida según el lugar donde se vive", "Que todas las regiones son iguales", "Que algunas regiones tienen más montañas"], x: "Por ejemplo, ingresos o servicios muy distintos entre una región y otra." }
  ],

  frases: [
    { f: "La Amazonía es una región ___.", o: ["natural", "política", "económica"] },
    { f: "El Mercosur es una región ___.", o: ["económica", "natural", "climática"] },
    { f: "La lengua es un criterio ___ para definir regiones.", o: ["humano", "físico", "climático"] },
    { f: "En 1974 la ___ dividió Chile en regiones.", o: ["Conara", "Corfo", "Odeplan"] },
    { f: "Hoy Chile tiene ___ regiones.", o: ["16", "12", "5"] },
    { f: "La región más reciente de Chile es ___.", o: ["Ñuble", "Los Ríos", "Biobío"] },
    { f: "El Norte Grande se caracteriza por el ___.", o: ["desierto", "bosque", "hielo"] },
    { f: "El IDH mide salud, educación e ___.", o: ["ingresos", "montañas", "ríos"] },
    { f: "La ___ traspasa decisiones a las regiones.", o: ["descentralización", "colonización", "sequía"] },
    { f: "Una larga ___ afecta la Zona Central de Chile.", o: ["sequía", "nevazón", "inundación"] }
  ]
});
