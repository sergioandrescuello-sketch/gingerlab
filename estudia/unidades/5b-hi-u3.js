/* 5° básico · Historia, Geografía y Ciencias Sociales · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-hi-u3",
  curso: "5b", asig: "hi", n: 3,
  titulo: "La Colonia",

  conceptos: [
    { t: "COLONIA", d: "Periodo en que Chile dependió de la Corona española", e: "👑" },
    { t: "METRÓPOLIS", d: "País que gobierna a sus colonias desde lejos, como España", e: "🏛️" },
    { t: "VIRREY", d: "Autoridad que representaba al rey en un virreinato de América", e: "🤴" },
    { t: "GOBERNADOR", d: "Autoridad que dirigía Chile y además era capitán general", e: "🎖️" },
    { t: "CABILDO", d: "Institución de cada ciudad donde participaban los vecinos y criollos", e: "🏘️" },
    { t: "REAL AUDIENCIA", d: "Tribunal que impartía justicia en nombre del rey en América", e: "⚖️" },
    { t: "CRIOLLO", d: "Hijo de españoles nacido en América", e: "🧑" },
    { t: "MESTIZO", d: "Persona con antepasados indígenas y europeos", e: "🤝" },
    { t: "HACIENDA", d: "Gran propiedad rural donde se cultivaba y criaba ganado", e: "🐄" },
    { t: "INQUILINO", d: "Trabajador que vivía en la hacienda a cambio de su trabajo", e: "🧑‍🌾" },
    { t: "ENCOMIENDA", d: "Grupo de indígenas entregado a un español para que trabajaran para él", e: "⛓️" },
    { t: "MITA", d: "Turnos de trabajo obligatorio de origen inca usados por los españoles", e: "⛏️" },
    { t: "FRONTERA", d: "Límite en el río Biobío entre la zona española y la mapuche", e: "🏞️" },
    { t: "FUERTE", d: "Construcción militar para defender y controlar un territorio", e: "🏰" },
    { t: "MALOCA", d: "Ataque sorpresa para robar ganado o capturar personas", e: "🐎" },
    { t: "CONCHAVO", d: "Intercambio de productos entre españoles y mapuche", e: "🔁" },
    { t: "PARLAMENTO", d: "Reunión de paz entre autoridades españolas y lonkos mapuche", e: "🕊️" },
    { t: "MISIONERO", d: "Religioso que iba a enseñar la fe cristiana a los indígenas", e: "⛪" },
    { t: "MERCANTILISMO", d: "Idea de que un país es más rico mientras más oro y plata guarda", e: "🪙" },
    { t: "LEGADO", d: "Lo que heredamos del pasado, como el idioma o las fiestas", e: "🎁" }
  ],

  preguntas: [
    { p: "¿De quién dependía Chile durante la Colonia?", o: ["Del rey de España", "Del rey de Portugal", "De un presidente chileno"], x: "Las colonias debían obedecer las leyes de la metrópolis." },
    { p: "¿Qué hacía la Casa de Contratación?", o: ["Controlaba el comercio entre España y América", "Construía casas", "Elegía a los mapuche"], x: "Prohibía que las colonias comerciaran con otros países." },
    { p: "¿Qué hacía el Consejo de Indias?", o: ["Asesoraba al rey y nombraba autoridades en América", "Cultivaba trigo", "Dirigía los fuertes"], x: "Estaba en España y era el máximo tribunal de justicia para América." },
    { p: "¿De qué virreinato formaba parte Chile?", o: ["Del Virreinato del Perú", "Del Virreinato de Nueva España", "De ninguno"], x: "Chile era una gobernación dirigida por un gobernador." },
    { p: "¿En qué institución podían participar los criollos?", o: ["En el cabildo", "En el Consejo de Indias", "En la corona"], x: "El cabildo cuidaba la ciudad, las obras públicas y el orden." },
    { p: "¿Qué ponían en práctica los españoles con el mercantilismo?", o: ["Juntar oro y plata para hacerse más ricos", "Repartir las riquezas con los indígenas", "Comerciar libremente con todos"], x: "Por eso las colonias solo podían comerciar con España." },
    { p: "¿Qué institución tuvo gran influencia en la educación colonial?", o: ["La Iglesia católica", "Los bancos", "Los clubes deportivos"], x: "Órdenes como los jesuitas y los franciscanos educaban y evangelizaban." },
    { p: "¿Quiénes estaban en la parte más alta de la sociedad colonial?", o: ["Los españoles peninsulares y los criollos", "Los esclavos africanos", "Los indígenas"], x: "Era una sociedad muy desigual, ordenada según el origen de las personas." },
    { p: "¿Cuál era la actividad económica más importante de Chile colonial?", o: ["La agricultura y la ganadería", "La venta de celulares", "El turismo"], x: "En las haciendas se producían trigo, cuero y charqui." },
    { p: "¿Qué fue la encomienda?", o: ["Entregar indígenas a un español para que trabajaran para él", "Un correo de cartas", "Un tipo de fiesta"], x: "El encomendero debía evangelizarlos y protegerlos, pero hubo muchos abusos." },
    { p: "¿Para qué se dictaron las tasas, como la de Santillán?", o: ["Para regular el trabajo indígena y limitar abusos", "Para cobrar impuestos a los españoles", "Para fundar ciudades"], x: "Las críticas de algunos religiosos llevaron a la Corona a crearlas." },
    { p: "¿Qué ocurrió en la batalla de Curalaba, en 1598?", o: ["Los mapuche vencieron a los españoles", "Los españoles conquistaron todo el sur", "Se firmó la paz"], x: "Allí murió el gobernador Martín Óñez de Loyola." },
    { p: "¿Qué río pasó a ser la frontera después de Curalaba?", o: ["El Biobío", "El Mapocho", "El Loa"], x: "Al sur del Biobío, el pueblo mapuche mantuvo su independencia." },
    { p: "¿Qué buscaba la guerra defensiva del padre Luis de Valdivia?", o: ["Acercarse a los mapuche con misioneros y no con soldados", "Atacar con más soldados", "Abandonar Chile"], x: "Solo los sacerdotes podían cruzar la frontera." },
    { p: "¿Qué era el «real situado»?", o: ["Dinero que llegaba del Perú para pagar al ejército de la frontera", "El trono del rey", "Una ciudad colonial"], x: "Permitía mantener un ejército permanente en el sur." },
    { p: "¿Qué era un parlamento en la Colonia?", o: ["Una reunión para acordar la paz entre españoles y mapuche", "Un edificio del Congreso", "Una batalla"], x: "El de Quilín, en 1641, fue uno de los más importantes." },
    { p: "Además de la guerra, ¿qué otra relación hubo en la frontera?", o: ["Comercio e intercambio de productos", "Ninguna", "Partidos de fútbol"], x: "Hubo largos periodos de paz con comercio, mestizaje y misiones." },
    { p: "¿Cuál de estos es un legado de la Colonia?", o: ["El idioma español y la religión católica", "El uso de internet", "Los celulares"], x: "También heredamos comidas, fiestas y la forma de muchas ciudades." },
    { p: "¿Cómo se ordenaban muchas ciudades coloniales?", o: ["En damero, con manzanas cuadradas y una plaza central", "En círculos alrededor de un volcán", "Sin calles"], x: "En la plaza estaban la iglesia, el cabildo y la casa del gobernador." },
    { p: "¿Quiénes trabajaban la tierra de la hacienda a cambio de vivir en ella?", o: ["Los inquilinos", "Los virreyes", "Los oidores"], x: "El dueño de la hacienda les daba un terreno pequeño para su familia." }
  ],

  frases: [
    { f: "Durante la Colonia, Chile dependía de ___.", o: ["España", "Francia", "Portugal"] },
    { f: "El ___ representaba al rey en un virreinato.", o: ["virrey", "cabildo", "lonko"] },
    { f: "Los hijos de españoles nacidos en América eran los ___.", o: ["criollos", "peninsulares", "mapuche"] },
    { f: "En el ___ participaban los vecinos de cada ciudad.", o: ["cabildo", "fuerte", "puerto"] },
    { f: "La ___ era una gran propiedad del campo.", o: ["hacienda", "frontera", "mita"] },
    { f: "En 1598 los mapuche ganaron la batalla de ___.", o: ["Curalaba", "Maipú", "Rancagua"] },
    { f: "El río ___ fue la frontera con el pueblo mapuche.", o: ["Biobío", "Maule", "Elqui"] },
    { f: "En los ___ se hacían acuerdos de paz.", o: ["parlamentos", "fuertes", "cabildos"] },
    { f: "El ___ era el intercambio de productos en la frontera.", o: ["conchavo", "situado", "censo"] },
    { f: "El idioma español es un ___ de la Colonia.", o: ["legado", "riesgo", "fuerte"] }
  ]
});
