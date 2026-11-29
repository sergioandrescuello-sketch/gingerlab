/* 5° básico · Historia, Geografía y Ciencias Sociales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-hi-u1",
  curso: "5b", asig: "hi", n: 1,
  titulo: "El territorio chileno y sus características",

  conceptos: [
    { t: "ZONA NATURAL", d: "Parte del territorio con relieve, clima y vegetación parecidos", e: "🗺️" },
    { t: "PAMPA", d: "Gran planicie seca de la depresión intermedia del Norte Grande", e: "🏜️" },
    { t: "ALTIPLANO", d: "Planicie muy alta de la cordillera de los Andes en el norte", e: "🦙" },
    { t: "OASIS", d: "Lugar con agua y plantas en medio del desierto", e: "🌴" },
    { t: "BOFEDAL", d: "Humedal de poca profundidad que hay en el altiplano", e: "💧" },
    { t: "VALLE TRANSVERSAL", d: "Valle que cruza el Norte Chico de cordillera a mar", e: "🏞️" },
    { t: "MICROCLIMA", d: "Clima de un lugar pequeño, distinto al de la zona que lo rodea", e: "🌫️" },
    { t: "GLACIAR", d: "Gran masa de hielo que se mueve lentamente, típica de la Zona Austral", e: "🧊" },
    { t: "FIORDO", d: "Entrada de mar entre montañas, formada por glaciares", e: "🛶" },
    { t: "URBANA", d: "Población que vive en ciudades y pueblos", e: "🏙️" },
    { t: "RURAL", d: "Población que vive en el campo, en aldeas o caseríos", e: "🏡" },
    { t: "CENSO", d: "Conteo de todas las personas y viviendas de un país", e: "📋" },
    { t: "DENSIDAD", d: "Cantidad de habitantes que hay por cada kilómetro cuadrado", e: "👥" },
    { t: "RENOVABLE", d: "Recurso que la naturaleza puede volver a producir, como los bosques", e: "🌲" },
    { t: "COBRE", d: "Mineral no renovable que es el principal producto que Chile vende al mundo", e: "🟠" },
    { t: "SOSTENIBLE", d: "Desarrollo que cubre lo que necesitamos hoy sin dañar el futuro", e: "♻️" },
    { t: "TERREMOTO", d: "Movimiento fuerte de la superficie de la Tierra", e: "🫨" },
    { t: "TSUNAMI", d: "Gran subida del mar que puede venir después de un terremoto", e: "🌊" },
    { t: "ALUVIÓN", d: "Flujo de barro y piedras que baja por las laderas con la lluvia", e: "🟤" },
    { t: "SEQUÍA", d: "Falta de lluvia durante mucho tiempo", e: "☀️" }
  ],

  preguntas: [
    { p: "¿Cuántas zonas naturales tiene Chile continental?", o: ["Cinco", "Tres", "Diez"], x: "Norte Grande, Norte Chico, Zona Central, Zona Sur y Zona Austral." },
    { p: "¿Qué paisaje domina en el Norte Grande?", o: ["El desierto", "El bosque lluvioso", "Los glaciares"], x: "Allí está el desierto de Atacama, uno de los más secos del mundo." },
    { p: "¿Cómo se llama el fenómeno de lluvias de verano en las alturas del norte?", o: ["Invierno altiplánico", "Desierto florido", "Marea roja"], x: "En verano llueve en la cordillera y el altiplano del Norte Grande." },
    { p: "¿Qué ocurre en el «desierto florido»?", o: ["Tras lluvias abundantes, el desierto se llena de flores", "El desierto se cubre de nieve", "Crecen bosques de araucarias"], x: "No pasa todos los años: depende de que llueva bastante." },
    { p: "¿Qué tipo de clima es más característico del Norte Chico?", o: ["Estepárico o semiárido", "Polar", "Tropical lluvioso"], x: "Es menos seco que el Norte Grande y tiene valles fértiles." },
    { p: "¿Entre qué ríos está la Zona Central?", o: ["Entre el Aconcagua y el Biobío", "Entre el Copiapó y el Elqui", "Entre el Loa y el Maipo"], x: "Es la zona con más población del país." },
    { p: "¿Qué clima predomina en la Zona Central?", o: ["Templado mediterráneo", "Desértico", "Frío de montaña"], x: "Tiene temperaturas moderadas, veranos secos e inviernos con lluvia." },
    { p: "¿Cuál de estos árboles es típico de la Zona Central?", o: ["El quillay", "El tamarugo", "La lenga"], x: "El quillay, el peumo y el boldo tienen hojas duras que resisten la sequía." },
    { p: "¿Qué abunda en los paisajes de la Zona Sur?", o: ["Volcanes, lagos y bosques", "Salares y pampas", "Desiertos de arena"], x: "Es una zona lluviosa y muy verde." },
    { p: "¿Qué forma el relieve de la Zona Austral?", o: ["Glaciares, fiordos y canales", "Grandes pampas secas", "Valles transversales"], x: "Los glaciares y el viento han moldeado esa zona fría." },
    { p: "¿Qué zona natural tiene menos población?", o: ["La Zona Austral", "La Zona Central", "El Norte Chico"], x: "Su clima frío y su aislamiento hacen que viva poca gente allí." },
    { p: "¿Dónde vive la mayoría de la población de Chile?", o: ["En ciudades", "En el campo", "En islas"], x: "Casi 9 de cada 10 personas viven en zonas urbanas." },
    { p: "¿Cuál de estos es un recurso NO renovable?", o: ["El cobre", "Los peces", "El viento"], x: "Los minerales tardan millones de años en formarse." },
    { p: "¿Cuál de estos es un recurso renovable?", o: ["El bosque bien cuidado", "El petróleo", "El carbón"], x: "Puede regenerarse si no se explota más rápido de lo que crece." },
    { p: "¿Qué busca el desarrollo sostenible?", o: ["Usar los recursos sin dejar sin ellos a las próximas generaciones", "Usar todo lo que se pueda hoy", "Dejar de usar todos los recursos"], x: "Equilibra la economía, la sociedad y el cuidado del medioambiente." },
    { p: "¿A qué tipo de riesgo natural pertenece un terremoto?", o: ["Geológico", "Biológico", "Hidrometeorológico"], x: "Los riesgos geológicos nacen en el interior de la Tierra." },
    { p: "¿A qué tipo de riesgo natural pertenece una sequía?", o: ["Hidrometeorológico", "Geológico", "Biológico"], x: "Se relaciona con el clima y el agua, como las inundaciones o heladas." },
    { p: "¿Qué es la «marea roja»?", o: ["Aumento de microalgas que contaminan los mariscos", "Un tipo de terremoto", "Una lluvia de color rojo"], x: "Es un riesgo biológico, igual que el hantavirus." },
    { p: "Si estás en la costa y hay un terremoto fuerte, ¿qué debes hacer?", o: ["Ir a una zona alta", "Bajar a la playa a mirar", "Quedarte junto al mar"], x: "Después de un sismo fuerte puede venir un tsunami." },
    { p: "¿Qué ayuda a una comunidad a estar preparada ante riesgos naturales?", o: ["Tener un plan de emergencia y practicarlo", "No hablar del tema", "Construir en las laderas de los cerros"], x: "Los simulacros y las mochilas de emergencia salvan vidas." }
  ],

  frases: [
    { f: "El desierto de ___ está en el Norte Grande.", o: ["Atacama", "Patagonia", "Elqui"] },
    { f: "Los valles ___ cruzan el Norte Chico de este a oeste.", o: ["transversales", "glaciares", "volcánicos"] },
    { f: "La Zona Central es la que tiene ___ población.", o: ["más", "menos", "ninguna"] },
    { f: "En la Zona Sur hay muchos lagos y ___.", o: ["volcanes", "salares", "desiertos"] },
    { f: "En la Zona Austral hay grandes masas de hielo llamadas ___.", o: ["glaciares", "oasis", "pampas"] },
    { f: "El conteo de toda la población se llama ___.", o: ["censo", "mapa", "encuesta"] },
    { f: "Los minerales son recursos no ___.", o: ["renovables", "naturales", "útiles"] },
    { f: "El desarrollo ___ cuida los recursos para el futuro.", o: ["sostenible", "rápido", "costoso"] },
    { f: "Un ___ es una gran ola que puede llegar tras un terremoto.", o: ["tsunami", "aluvión", "temporal"] },
    { f: "La falta de lluvia por mucho tiempo se llama ___.", o: ["sequía", "helada", "marejada"] }
  ]
});
