/* 5° básico · Historia, Geografía y Ciencias Sociales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-hi-u2",
  curso: "5b", asig: "hi", n: 2,
  titulo: "Expansión y dominio europeo en América",

  conceptos: [
    { t: "ESPECIAS", d: "Productos para dar sabor a la comida, como la pimienta y la canela", e: "🌶️" },
    { t: "CARABELA", d: "Barco liviano y rápido usado en los viajes de exploración", e: "⛵" },
    { t: "BRÚJULA", d: "Instrumento con una aguja que siempre apunta al norte", e: "🧭" },
    { t: "ASTROLABIO", d: "Instrumento para ubicarse en el mar mirando las estrellas", e: "✨" },
    { t: "COLÓN", d: "Navegante que llegó a América en 1492 con apoyo de los reyes de España", e: "🚢" },
    { t: "MAGALLANES", d: "Navegante que inició el primer viaje alrededor del mundo", e: "🌐" },
    { t: "TORDESILLAS", d: "Tratado de 1494 que repartió las tierras nuevas entre España y Portugal", e: "📜" },
    { t: "CONQUISTA", d: "Dominio de un territorio y su gente por la fuerza", e: "⚔️" },
    { t: "CAPITULACIÓN", d: "Contrato entre el rey y un conquistador que organizaba una expedición", e: "✍️" },
    { t: "HUESTE", d: "Grupo de soldados que acompañaba a un conquistador", e: "🛡️" },
    { t: "CORTÉS", d: "Conquistador que tomó Tenochtitlan, la capital azteca", e: "🏯" },
    { t: "PIZARRO", d: "Conquistador que llegó al Imperio inca en 1532", e: "🏔️" },
    { t: "ALMAGRO", d: "Conquistador que hizo la primera expedición a Chile en 1535", e: "🐎" },
    { t: "VALDIVIA", d: "Conquistador que fundó Santiago en 1541", e: "🏰" },
    { t: "EVANGELIZAR", d: "Enseñar la religión cristiana a otros pueblos", e: "✝️" },
    { t: "VIRUELA", d: "Enfermedad traída por los europeos que causó muchas muertes indígenas", e: "🦠" },
    { t: "MESTIZAJE", d: "Mezcla de pueblos y culturas, como indígenas, europeos y africanos", e: "🤝" },
    { t: "TRIGO", d: "Cereal traído de Europa a América", e: "🌾" },
    { t: "PAPA", d: "Tubérculo americano que se llevó a Europa", e: "🥔" },
    { t: "FUENTE", d: "Documento u objeto que nos da información sobre el pasado", e: "📄" }
  ],

  preguntas: [
    { p: "¿Por qué los europeos buscaron nuevas rutas hacia Oriente?", o: ["Porque los turcos controlaban las rutas por tierra", "Porque querían conocer la Antártica", "Porque en Europa no había barcos"], x: "En 1453 los turcos otomanos tomaron Constantinopla y el comercio se volvió difícil." },
    { p: "¿Qué productos de Oriente eran muy valorados en Europa?", o: ["La seda y las especias", "El cobre y el litio", "El maíz y la papa"], x: "El maíz y la papa son de América y llegaron a Europa después." },
    { p: "¿Qué país fue pionero en explorar las costas de África?", o: ["Portugal", "Inglaterra", "Chile"], x: "Bartolomé Díaz llegó al sur de África en 1488 y Vasco da Gama llegó a la India." },
    { p: "¿En qué año llegó Colón a América?", o: ["1492", "1541", "1810"], x: "Llegó el 12 de octubre a una isla del Caribe." },
    { p: "¿Quiénes financiaron el viaje de Colón?", o: ["Los reyes de España", "El rey de Portugal", "Los incas"], x: "Portugal había rechazado su proyecto antes." },
    { p: "¿Qué creía Colón sobre las tierras a las que llegó?", o: ["Que eran parte de Asia", "Que eran un continente nuevo", "Que eran África"], x: "Hizo cuatro viajes y murió pensando que había llegado a Asia." },
    { p: "¿Qué hizo el Tratado de Tordesillas?", o: ["Dividió las tierras por descubrir entre España y Portugal", "Terminó con la conquista", "Creó la ciudad de Santiago"], x: "Se firmó en 1494 con una línea imaginaria en el océano Atlántico." },
    { p: "¿Qué logró el viaje iniciado por Magallanes?", o: ["Dar la primera vuelta al mundo", "Llegar a la Luna", "Descubrir Australia"], x: "Magallanes murió en el viaje y Juan Sebastián Elcano lo terminó en 1522." },
    { p: "¿Qué océano vio Vasco Núñez de Balboa en 1513?", o: ["El océano Pacífico", "El océano Índico", "El océano Ártico"], x: "Cruzó Panamá y fue el primer europeo en verlo desde América." },
    { p: "¿Quién pagaba casi siempre los gastos de una expedición de conquista?", o: ["Los propios conquistadores y sus socios", "Los pueblos indígenas", "Nadie, era gratis"], x: "Era una empresa privada: el rey daba permiso y recibía parte de las riquezas." },
    { p: "¿Qué papel tuvo la Iglesia católica en la conquista?", o: ["Evangelizar a los pueblos indígenas", "Prohibir los viajes", "Dirigir los barcos"], x: "La conversión al cristianismo fue una de las razones que se dieron para conquistar." },
    { p: "¿Qué imperio conquistó Hernán Cortés?", o: ["El azteca", "El inca", "El romano"], x: "Tenochtitlan cayó en 1521 con ayuda de pueblos indígenas aliados." },
    { p: "¿Qué imperio conquistó Francisco Pizarro?", o: ["El inca", "El azteca", "El maya"], x: "Llegó al Perú en 1532, cuando los incas estaban divididos por una guerra interna." },
    { p: "¿Qué ventaja tuvieron los españoles en la conquista?", o: ["Armas de fuego, caballos y aliados indígenas", "Eran muchos más que los indígenas", "Conocían mejor el territorio"], x: "Las enfermedades europeas también debilitaron mucho a los pueblos indígenas." },
    { p: "¿Cómo terminó la expedición de Diego de Almagro a Chile?", o: ["Fracasó y volvió al Perú", "Fundó muchas ciudades", "Encontró mucho oro"], x: "Sufrió el frío de los Andes y el desierto, y no halló las riquezas que buscaba." },
    { p: "¿Qué ciudad fundó Pedro de Valdivia en 1541?", o: ["Santiago", "Lima", "Buenos Aires"], x: "La llamó Santiago de la Nueva Extremadura, junto al río Mapocho." },
    { p: "¿Quién fue la única mujer española en la expedición de Valdivia?", o: ["Inés de Suárez", "Isabel la Católica", "Gabriela Mistral"], x: "Tuvo un rol importante en los primeros años de Santiago." },
    { p: "¿Qué fue la catástrofe demográfica?", o: ["La enorme baja de la población indígena tras la conquista", "Un gran terremoto", "El aumento de los habitantes de Europa"], x: "Se debió a enfermedades, guerras, trabajos forzados y hambre." },
    { p: "¿Cuál de estos productos llegó de Europa a América?", o: ["El caballo", "El maíz", "El tomate"], x: "El maíz, la papa y el tomate viajaron de América a Europa." },
    { p: "Una carta escrita por Colón en 1493 es una fuente…", o: ["Primaria", "Secundaria", "Inventada"], x: "Las fuentes primarias se hicieron en la misma época que se estudia." }
  ],

  frases: [
    { f: "Colón llegó a América el 12 de octubre de ___.", o: ["1492", "1541", "1810"] },
    { f: "Los europeos buscaban especias y ___ de Oriente.", o: ["seda", "papas", "cobre"] },
    { f: "La ___ era un barco rápido y liviano.", o: ["carabela", "canoa", "balsa"] },
    { f: "El Tratado de Tordesillas repartió tierras entre España y ___.", o: ["Portugal", "Francia", "Italia"] },
    { f: "Hernán Cortés conquistó a los ___.", o: ["aztecas", "incas", "mapuche"] },
    { f: "Francisco Pizarro conquistó a los ___.", o: ["incas", "aztecas", "mayas"] },
    { f: "Pedro de Valdivia fundó Santiago junto al río ___.", o: ["Mapocho", "Biobío", "Loa"] },
    { f: "La ___ fue una enfermedad que mató a muchos indígenas.", o: ["viruela", "gripe aviar", "marea roja"] },
    { f: "La mezcla de pueblos y culturas se llama ___.", o: ["mestizaje", "conquista", "censo"] },
    { f: "Una fuente ___ fue hecha en la época que se estudia.", o: ["primaria", "secundaria", "moderna"] }
  ]
});
