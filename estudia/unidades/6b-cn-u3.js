/* 6° básico · Ciencias Naturales · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "6b-cn-u3",
  curso: "6b", asig: "cn", n: 3,
  titulo: "Energía y recursos energéticos",

  conceptos: [
    { t: "ENERGÍA", d: "Capacidad de un cuerpo para realizar trabajo o provocar cambios", e: "⚡" },
    { t: "CINÉTICA", d: "Energía que tiene un cuerpo cuando se mueve", e: "🛼" },
    { t: "LUMÍNICA", d: "Energía que nos llega en forma de luz", e: "💡" },
    { t: "SONORA", d: "Energía que viaja como sonido", e: "🔊" },
    { t: "ELÉCTRICA", d: "Energía que hace funcionar los aparatos enchufados", e: "🔌" },
    { t: "QUÍMICA", d: "Energía guardada en los alimentos y los combustibles", e: "🍎" },
    { t: "CALOR", d: "Energía que pasa de un cuerpo más caliente a uno más frío", e: "🔥" },
    { t: "TEMPERATURA", d: "Medida de cuánto se mueven las partículas de un cuerpo", e: "🌡️" },
    { t: "JOULE", d: "Unidad con la que se mide la energía y el calor", e: "📏" },
    { t: "CONDUCCIÓN", d: "Paso de calor por contacto, como en una cuchara metálica", e: "🥄" },
    { t: "CONVECCIÓN", d: "Paso de calor en líquidos y gases mediante corrientes", e: "♨️" },
    { t: "RADIACIÓN", d: "Paso de calor sin necesidad de materia, como la luz del Sol", e: "☀️" },
    { t: "SOL", d: "Principal fuente de energía de nuestro planeta", e: "🌞" },
    { t: "RENOVABLE", d: "Recurso energético que la naturaleza repone, como el viento", e: "🔄" },
    { t: "PETRÓLEO", d: "Combustible fósil del que se obtienen la gasolina y los plásticos", e: "🛢️" },
    { t: "CARBÓN", d: "Combustible fósil sólido que se extrae de minas", e: "⛏️" },
    { t: "EÓLICA", d: "Energía que se obtiene del viento con aerogeneradores", e: "🌬️" },
    { t: "HIDRÁULICA", d: "Energía que se obtiene del agua en movimiento", e: "🏞️" },
    { t: "BIOMASA", d: "Restos de plantas y animales que se usan como combustible", e: "🪵" },
    { t: "GEOTÉRMICA", d: "Energía que aprovecha el calor del interior de la Tierra", e: "🌋" }
  ],

  preguntas: [
    { p: "¿Qué es la energía?", o: ["La capacidad de realizar trabajo o provocar cambios", "Un tipo de alimento", "Un gas del aire"], x: "Todo lo que hacemos, desde caminar hasta pensar, usa alguna forma de energía." },
    { p: "¿Cuál es la principal fuente de energía de la Tierra?", o: ["El Sol", "La Luna", "El petróleo"], x: "Casi todas las fuentes de energía del planeta tienen su origen, directo o indirecto, en el Sol." },
    { p: "¿Qué energía tiene una bicicleta en movimiento?", o: ["Energía cinética", "Energía sonora", "Energía lumínica"], x: "La energía cinética está asociada al movimiento de los cuerpos." },
    { p: "Al encender un televisor, la energía eléctrica se transforma en…", o: ["Energía lumínica y sonora", "Energía química", "Viento"], x: "La pantalla da luz y los parlantes dan sonido." },
    { p: "¿Qué tipo de energía está guardada en los alimentos?", o: ["Energía química", "Energía eólica", "Energía sonora"], x: "Nuestro cuerpo transforma la energía química de los alimentos en movimiento y calor." },
    { p: "En la fotosíntesis, la energía lumínica se transforma en…", o: ["Energía química", "Energía eléctrica", "Energía sonora"], x: "Las plantas guardan la energía de la luz en la glucosa que fabrican." },
    { p: "¿Hacia dónde pasa el calor?", o: ["Del cuerpo más caliente al más frío", "Del cuerpo más frío al más caliente", "Nunca pasa de un cuerpo a otro"], x: "El calor fluye hasta que ambos cuerpos quedan a la misma temperatura." },
    { p: "¿Qué mide la temperatura?", o: ["Cuánto se mueven las partículas de un cuerpo", "El tamaño de un objeto", "Cuánta agua tiene un cuerpo"], x: "La temperatura es la medida de la energía cinética de las partículas y se expresa en grados Celsius." },
    { p: "¿En qué unidad se mide el calor?", o: ["En joule", "En litros", "En metros"], x: "El calor es energía, por eso se mide en joule (J)." },
    { p: "Una cuchara metálica en una sopa caliente se calienta por…", o: ["Conducción", "Convección", "Radiación"], x: "En la conducción el calor pasa por contacto de partícula en partícula." },
    { p: "El agua que se calienta en una olla forma corrientes. ¿Cómo se llama esto?", o: ["Convección", "Conducción", "Sublimación"], x: "En líquidos y gases la parte caliente sube y la fría baja, formando corrientes de convección." },
    { p: "¿Cómo llega el calor del Sol a la Tierra?", o: ["Por radiación", "Por conducción", "Por convección"], x: "La radiación no necesita materia: viaja por el espacio vacío." },
    { p: "¿Cuál de estos recursos energéticos es renovable?", o: ["El viento", "El petróleo", "El carbón"], x: "El viento no se agota; el petróleo y el carbón tardan millones de años en formarse." },
    { p: "¿Cuál de estos es un combustible fósil?", o: ["El gas natural", "La luz solar", "El viento"], x: "El carbón, el petróleo y el gas natural son combustibles fósiles y no son renovables." },
    { p: "¿Qué problema causa quemar combustibles fósiles?", o: ["Contamina el aire y aumenta el efecto invernadero", "Hace crecer los bosques", "Limpia el agua"], x: "Al quemarlos se liberan gases que contaminan y calientan el planeta." },
    { p: "¿Qué recurso aprovecha una central hidroeléctrica?", o: ["El agua en movimiento", "El calor de los volcanes", "El carbón"], x: "La fuerza del agua mueve turbinas que generan electricidad." },
    { p: "¿Qué aprovecha la energía geotérmica?", o: ["El calor del interior de la Tierra", "La luz de la Luna", "El sonido"], x: "En zonas volcánicas se puede usar el calor de la Tierra para generar energía." },
    { p: "¿Por qué el desierto de Atacama es ideal para la energía solar?", o: ["Porque recibe mucha radiación solar y casi no llueve", "Porque tiene mucho viento frío", "Porque tiene muchos ríos"], x: "Sus días despejados permiten aprovechar al máximo la luz del Sol." },
    { p: "¿Cuál es una desventaja de la energía eólica?", o: ["Los aerogeneradores pueden dañar aves y murciélagos", "Contamina mucho el aire", "Se acaba pronto"], x: "Es energía limpia, pero las aspas pueden afectar a animales que vuelan." },
    { p: "¿Qué acción ayuda a ahorrar energía en casa?", o: ["Apagar las luces que no usamos", "Dejar la TV encendida", "Abrir el refrigerador muchas veces"], x: "Usar la energía con responsabilidad ayuda a cuidar los recursos del planeta." }
  ],

  frases: [
    { f: "El ___ es la principal fuente de energía del planeta.", o: ["Sol", "petróleo", "carbón"] },
    { f: "Un auto que se desplaza tiene energía ___.", o: ["cinética", "química", "sonora"] },
    { f: "Los alimentos guardan energía ___.", o: ["química", "eólica", "lumínica"] },
    { f: "El calor pasa del cuerpo más caliente al más ___.", o: ["frío", "grande", "pesado"] },
    { f: "La temperatura se expresa en grados ___.", o: ["Celsius", "joule", "litros"] },
    { f: "El calor del Sol llega a la Tierra por ___.", o: ["radiación", "conducción", "convección"] },
    { f: "Una sartén se calienta por ___ al estar sobre el fuego.", o: ["conducción", "radiación", "evaporación"] },
    { f: "El viento y el Sol son recursos ___.", o: ["renovables", "fósiles", "agotables"] },
    { f: "El carbón, el petróleo y el gas natural son combustibles ___.", o: ["fósiles", "renovables", "eólicos"] },
    { f: "La energía ___ se obtiene del viento.", o: ["eólica", "geotérmica", "hidráulica"] }
  ]
});
