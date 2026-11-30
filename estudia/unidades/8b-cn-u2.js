/* 8° básico · Ciencias Naturales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "8b-cn-u2",
  curso: "8b", asig: "cn", n: 2,
  titulo: "Célula: unidad de vida",

  conceptos: [
    { t: "CÉLULA", d: "Unidad más pequeña con vida; todos los seres vivos están formados por ellas", e: "🦠" },
    { t: "NÚCLEO", d: "Estructura que guarda el material genético en las células eucariontes", e: "🟣" },
    { t: "MEMBRANA", d: "Capa que rodea la célula y controla lo que entra y sale", e: "🫧" },
    { t: "CITOPLASMA", d: "Interior de la célula, entre la membrana y el núcleo, donde están los organelos", e: "🥣" },
    { t: "MITOCONDRIA", d: "Organelo que obtiene energía de la glucosa en la respiración celular", e: "🔋" },
    { t: "CLOROPLASTO", d: "Organelo verde de las células vegetales donde ocurre la fotosíntesis", e: "🍃" },
    { t: "RIBOSOMA", d: "Estructura diminuta que fabrica proteínas", e: "🏭" },
    { t: "LISOSOMA", d: "Organelo con enzimas que digiere sustancias dentro de la célula", e: "♻️" },
    { t: "VACUOLA", d: "Saco que almacena agua y sustancias; es muy grande en las plantas", e: "🫙" },
    { t: "PARED", d: "Cubierta rígida que rodea la membrana de las células vegetales", e: "🧱" },
    { t: "PROCARIONTE", d: "Célula sin núcleo definido, como la de las bacterias", e: "🧫" },
    { t: "EUCARIONTE", d: "Célula con núcleo y organelos rodeados de membrana", e: "🧬" },
    { t: "HOOKE", d: "Científico que en el siglo XVII observó celdas en un trozo de corcho", e: "🔬" },
    { t: "ÓSMOSIS", d: "Paso del agua a través de una membrana hacia donde hay más solutos", e: "💧" },
    { t: "TEJIDO", d: "Grupo de células parecidas que cumplen una misma función", e: "🧶" },
    { t: "FOTOSÍNTESIS", d: "Proceso en que la planta usa luz, agua y CO₂ para fabricar glucosa y oxígeno", e: "☀️" },
    { t: "ESTOMA", d: "Pequeña abertura de la hoja por donde entran y salen gases", e: "👄" },
    { t: "XILEMA", d: "Tejido que sube el agua y las sales desde la raíz", e: "⬆️" },
    { t: "FLOEMA", d: "Tejido que reparte la savia con azúcares por la planta", e: "🍯" },
    { t: "RAÍZ", d: "Órgano de la planta que absorbe agua y sales del suelo", e: "🌱" }
  ],

  preguntas: [
    { p: "¿Qué dice la teoría celular?", o: ["Todos los seres vivos están formados por células, que vienen de otras células", "Solo los animales tienen células", "Las células se forman del aire", "Las plantas no tienen células"], x: "La propusieron Schleiden, Schwann y luego Virchow, en el siglo XIX." },
    { p: "¿Qué instrumento permitió descubrir las células?", o: ["El microscopio", "El telescopio", "El termómetro", "La brújula"], x: "Sin él no es posible ver objetos tan pequeños." },
    { p: "¿Qué observó Robert Hooke en el corcho?", o: ["Pequeñas celdas que llamó células", "Bacterias nadando", "Un núcleo con ADN", "Cloroplastos"], x: "En realidad vio las paredes de células vegetales muertas." },
    { p: "¿Qué diferencia a una célula procarionte de una eucarionte?", o: ["La procarionte no tiene núcleo definido", "La procarionte es siempre más grande", "La eucarionte no tiene membrana", "No hay diferencias"], x: "En las procariontes el material genético está suelto en el citoplasma." },
    { p: "¿Qué seres vivos tienen células procariontes?", o: ["Las bacterias", "Los perros", "Los árboles", "Los hongos"], x: "Hongos, plantas y animales tienen células eucariontes." },
    { p: "¿Qué estructura tienen las células vegetales y NO las animales?", o: ["Pared celular y cloroplastos", "Membrana", "Núcleo", "Mitocondrias"], x: "Las plantas también tienen una vacuola central grande." },
    { p: "¿Qué organelo entrega la energía que la célula necesita?", o: ["La mitocondria", "La vacuola", "La pared celular", "El ribosoma"], x: "En ella ocurre la respiración celular." },
    { p: "¿Qué fabrican los ribosomas?", o: ["Proteínas", "Glucosa", "Agua", "Oxígeno"], x: "Pueden estar libres o pegados al retículo endoplasmático rugoso." },
    { p: "¿Qué organelo modifica, empaca y envía proteínas?", o: ["El aparato de Golgi", "La mitocondria", "El cloroplasto", "La pared celular"], x: "Recibe proteínas del retículo y las envía en vesículas." },
    { p: "¿Qué función cumple la membrana plasmática?", o: ["Controla el paso de sustancias hacia dentro y fuera de la célula", "Fabrica glucosa", "Guarda el ADN", "Da rigidez a la planta"], x: "Es semipermeable: deja pasar unas sustancias y otras no." },
    { p: "¿Qué pasa con una célula animal en agua muy salada?", o: ["Pierde agua por ósmosis y se arruga", "Se hincha y revienta", "No le pasa nada", "Se convierte en vegetal"], x: "El agua sale hacia donde hay más solutos." },
    { p: "¿Cuál es el orden correcto de organización, de menor a mayor?", o: ["Célula, tejido, órgano, sistema", "Órgano, célula, sistema, tejido", "Sistema, órgano, tejido, célula", "Tejido, célula, sistema, órgano"], x: "Las células forman tejidos, los tejidos forman órganos, y estos, sistemas." },
    { p: "¿Qué necesita una planta para hacer fotosíntesis?", o: ["Luz, agua y dióxido de carbono", "Oxígeno y oscuridad", "Solo tierra", "Azúcar y sal"], x: "Con eso fabrica glucosa y libera oxígeno." },
    { p: "¿Qué gas liberan las plantas en la fotosíntesis?", o: ["Oxígeno", "Dióxido de carbono", "Nitrógeno", "Helio"], x: "Ese oxígeno lo usamos los seres vivos para respirar." },
    { p: "¿Dónde se encuentra la clorofila?", o: ["En los cloroplastos", "En las mitocondrias", "En la raíz solamente", "En el núcleo"], x: "La clorofila capta la luz y da el color verde." },
    { p: "¿Para qué sirven los estomas de las hojas?", o: ["Para el intercambio de gases y la salida de vapor de agua", "Para absorber agua del suelo", "Para fabricar flores", "Para sostener la planta"], x: "Pueden abrirse y cerrarse según las condiciones." },
    { p: "¿Qué tejido transporta el agua desde la raíz hasta las hojas?", o: ["El xilema", "El floema", "La epidermis", "La membrana"], x: "El floema, en cambio, reparte la savia elaborada con azúcares." },
    { p: "¿Qué es la transpiración en las plantas?", o: ["La pérdida de vapor de agua por las hojas", "La fabricación de glucosa", "La absorción de luz", "La caída de las hojas"], x: "La transpiración ayuda a que el agua suba por el xilema." },
    { p: "¿Las plantas también hacen respiración celular?", o: ["Sí, en sus mitocondrias, de día y de noche", "No, solo fotosíntesis", "Solo de día", "Solo cuando florecen"], x: "Usan la glucosa que fabrican para obtener energía." },
    { p: "¿Qué ser vivo está formado por una sola célula?", o: ["Una bacteria", "Un pino", "Un gato", "Un ser humano"], x: "Se llaman organismos unicelulares." }
  ],

  frases: [
    { f: "Todos los seres vivos están formados por ___.", o: ["células", "piedras", "gases"] },
    { f: "Las bacterias tienen células ___.", o: ["procariontes", "eucariontes", "vegetales"] },
    { f: "La ___ produce la energía de la célula.", o: ["mitocondria", "vacuola", "pared"] },
    { f: "La fotosíntesis ocurre en los ___.", o: ["cloroplastos", "ribosomas", "lisosomas"] },
    { f: "Los ___ fabrican proteínas.", o: ["ribosomas", "estomas", "núcleos"] },
    { f: "La pared celular está en las células ___.", o: ["vegetales", "animales", "sanguíneas"] },
    { f: "El ___ sube el agua desde la raíz.", o: ["xilema", "floema", "núcleo"] },
    { f: "Los gases entran a la hoja por los ___.", o: ["estomas", "pétalos", "tallos"] },
    { f: "En la fotosíntesis se libera ___.", o: ["oxígeno", "nitrógeno", "humo"] },
    { f: "El paso del agua a través de una membrana se llama ___.", o: ["ósmosis", "fusión", "erosión"] }
  ]
});
