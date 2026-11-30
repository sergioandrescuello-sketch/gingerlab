/* 6° básico · Historia, Geografía y Ciencias Sociales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "6b-hi-u4",
  curso: "6b", asig: "hi", n: 4,
  titulo: "Ambientes naturales y regiones de Chile",

  conceptos: [
    { t: "TERRITORIO", d: "Espacio en el que un Estado ejerce su poder", e: "🗺️" },
    { t: "TRICONTINENTAL", d: "País con territorio en tres continentes, como Chile", e: "🌐" },
    { t: "LATITUD", d: "Distancia de un lugar al norte o al sur de la línea del Ecuador", e: "↕️" },
    { t: "LONGITUD", d: "Distancia de un lugar al este o al oeste del meridiano de Greenwich", e: "↔️" },
    { t: "CLIMOGRAMA", d: "Gráfico con las lluvias y temperaturas de cada mes en un lugar", e: "📊" },
    { t: "DESÉRTICO", d: "Ambiente del norte con muy poca lluvia, días calurosos y noches frías", e: "🏜️" },
    { t: "ALTIPLÁNICO", d: "Ambiente de una planicie andina a más de 3.500 metros, en el norte", e: "🦙" },
    { t: "MEDITERRÁNEO", d: "Ambiente entre el Aconcagua y el Biobío, con inviernos lluviosos y veranos secos", e: "🍇" },
    { t: "LLUVIOSO", d: "Ambiente del sur con lluvias casi todo el año y bosques altos", e: "🌧️" },
    { t: "PATAGÓNICO", d: "Ambiente austral de vientos fuertes, frío y pastoreo de ovejas", e: "🐑" },
    { t: "POLAR", d: "Ambiente helado del extremo sur y del territorio antártico", e: "🐧" },
    { t: "COSTERO", d: "Ambiente presente a lo largo de todo el litoral, marcado por el mar", e: "🌊" },
    { t: "ANDINO", d: "Ambiente de la cordillera, más frío a mayor altura", e: "🏔️" },
    { t: "REGIÓN", d: "Unidad territorial más grande en que se divide Chile", e: "🧩" },
    { t: "PROVINCIA", d: "División de una región, que a su vez se divide en comunas", e: "📍" },
    { t: "COMUNA", d: "Unidad territorial más pequeña, administrada por una municipalidad", e: "🏘️" },
    { t: "GOBERNADOR", d: "Máxima autoridad de una región, elegida por votación popular", e: "🧑‍💼" },
    { t: "URBANA", d: "Población que vive en localidades de más de 2.000 habitantes", e: "🏙️" },
    { t: "RURAL", d: "Población que vive en aldeas y caseríos del campo", e: "🌾" },
    { t: "VULNERABLE", d: "Que puede ser dañado con facilidad, como Chile frente al cambio climático", e: "⚠️" }
  ],

  preguntas: [
    { p: "¿En qué tres continentes tiene territorio Chile?", o: ["América, Oceanía y Antártica", "América, Europa y Asia", "África, América y Oceanía"], x: "Por eso se dice que Chile es tricontinental." },
    { p: "¿Qué parte de Chile está en Oceanía?", o: ["Rapa Nui", "Chiloé", "Tierra del Fuego"], x: "Es parte del Chile insular, en la Polinesia." },
    { p: "¿Qué dos datos se usan para dar la localización exacta de un lugar?", o: ["La latitud y la longitud", "El color y el tamaño", "La población y el clima"], x: "Juntas forman las coordenadas geográficas." },
    { p: "¿Qué muestra un climograma?", o: ["Las temperaturas y lluvias de cada mes", "La cantidad de habitantes", "Los caminos de una región"], x: "Las barras indican la lluvia y la línea, la temperatura." },
    { p: "¿Qué recursos abundan en el suelo del ambiente desértico?", o: ["Minerales como el cobre y el litio", "Bosques de alerces", "Grandes praderas"], x: "Las ciudades se ubican en oasis y valles con ríos." },
    { p: "¿Por qué hay grandes observatorios astronómicos en el norte de Chile?", o: ["Por sus cielos despejados y secos", "Porque llueve todos los días", "Porque hay mucha niebla"], x: "Los ambientes desértico y altiplánico son ideales para mirar las estrellas." },
    { p: "¿Cómo se llaman las lluvias de verano en el altiplano?", o: ["Invierno altiplánico", "Desierto florido", "Ola de calor"], x: "Llega aire húmedo que trae lluvias en esa época." },
    { p: "¿Qué animales son la base del pastoreo en el altiplano?", o: ["Los camélidos, como alpacas y llamas", "Las vacas lecheras", "Los pingüinos"], x: "Vicuñas y guanacos también son camélidos sudamericanos." },
    { p: "¿Qué ambiente natural tiene la mayor densidad de población?", o: ["El mediterráneo", "El polar", "El altiplánico"], x: "Su clima y el agua disponible favorecen la vida y la agricultura." },
    { p: "¿Qué actividad destaca en el ambiente mediterráneo?", o: ["La agricultura de frutas, cereales y viñas", "La caza de focas", "La pesca en hielo"], x: "Es una de las zonas agrícolas más importantes del país." },
    { p: "¿Entre qué lugares se ubica el ambiente lluvioso?", o: ["Desde el río Biobío hasta Chiloé", "Desde Arica hasta Copiapó", "En la Antártica"], x: "Tiene lluvias casi todo el año y bosques muy densos." },
    { p: "¿Qué actividad es típica del ambiente patagónico?", o: ["El pastoreo de ovejas", "El cultivo de uvas", "La minería del salitre"], x: "El turismo también crece gracias a sus glaciares y parques." },
    { p: "¿Qué ambientes naturales se encuentran de norte a sur del país?", o: ["El costero y el andino", "El desértico y el polar", "El lluvioso y el altiplánico"], x: "El mar y la cordillera acompañan todo el territorio." },
    { p: "¿Para qué se aprovecha el agua de deshielo en el ambiente andino?", o: ["Para generar energía hidroeléctrica", "Para hacer hielo para vender", "No se aprovecha"], x: "Los ríos bajan con fuerza desde las cumbres nevadas." },
    { p: "¿Cuántas regiones tiene Chile hoy?", o: ["16", "13", "10"], x: "En 1979 eran 13; luego se crearon otras tres." },
    { p: "¿En qué orden se divide el territorio chileno, de mayor a menor?", o: ["Región, provincia y comuna", "Comuna, región y provincia", "Provincia, comuna y región"], x: "Cada división tiene sus propias autoridades." },
    { p: "¿Desde qué año se eligen por voto popular los gobernadores regionales?", o: ["2021", "1810", "1973"], x: "Antes, la máxima autoridad regional la designaba el Presidente." },
    { p: "¿Por qué Chile se dividió en regiones en la década de 1970?", o: ["Para no concentrar todo el poder en la capital", "Para tener más feriados", "Para crear nuevos países"], x: "Se buscaba dar recursos y decisiones a cada región." },
    { p: "¿Dónde vive la mayor parte de la población de Chile?", o: ["En zonas urbanas", "En zonas rurales", "En la Antártica"], x: "Las ciudades concentran a la gran mayoría de las personas." },
    { p: "¿Cuál de estos es un efecto del cambio climático en Chile?", o: ["Más olas de calor y menos lluvias", "Más nieve en el desierto cada día", "El mar se aleja de la costa por las mareas"], x: "También hay erosión de las playas y sequía en el centro del país." }
  ],

  frases: [
    { f: "Chile es un país ___ porque tiene territorio en tres continentes.", o: ["tricontinental", "insular", "mediterráneo"] },
    { f: "La ___ mide la distancia al norte o al sur del Ecuador.", o: ["latitud", "longitud", "altura"] },
    { f: "En el ambiente ___ casi no llueve.", o: ["desértico", "lluvioso", "costero"] },
    { f: "El altiplano está a más de ___ metros de altura.", o: ["3.500", "500", "100"] },
    { f: "En el ambiente mediterráneo llueve sobre todo en ___.", o: ["invierno", "verano", "primavera"] },
    { f: "El ambiente ___ tiene bosques altos y lluvia casi todo el año.", o: ["lluvioso", "desértico", "altiplánico"] },
    { f: "En la Patagonia es típica la crianza de ___.", o: ["ovejas", "camellos", "alpacas"] },
    { f: "Chile se divide en 16 ___.", o: ["regiones", "comunas", "provincias"] },
    { f: "Cada comuna es administrada por una ___.", o: ["municipalidad", "embajada", "universidad"] },
    { f: "La población que vive en ciudades se llama población ___.", o: ["urbana", "rural", "nómade"] }
  ]
});
