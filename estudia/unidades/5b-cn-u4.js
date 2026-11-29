/* 5° básico · Ciencias Naturales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "5b-cn-u4",
  curso: "5b", asig: "cn", n: 4,
  titulo: "La electricidad en nuestra vida",

  conceptos: [
    { t: "ELECTRICIDAD", d: "Energía producida por el movimiento de cargas eléctricas", e: "⚡" },
    { t: "CORRIENTE", d: "Flujo de cargas negativas a través de un material", e: "〰️" },
    { t: "CIRCUITO", d: "Camino cerrado por donde circula la corriente eléctrica", e: "🔁" },
    { t: "PILA", d: "Fuente que entrega la energía al circuito", e: "🔋" },
    { t: "CABLE", d: "Hilo conductor que une las partes del circuito", e: "🧶" },
    { t: "INTERRUPTOR", d: "Parte que abre o cierra el paso de la corriente", e: "🎚️" },
    { t: "AMPOLLETA", d: "Receptor que transforma la electricidad en luz", e: "💡" },
    { t: "RECEPTOR", d: "Parte que transforma la energía eléctrica en otra, como luz o movimiento", e: "📻" },
    { t: "CONDUCTOR", d: "Material que deja pasar fácilmente la corriente", e: "🪙" },
    { t: "AISLANTE", d: "Material que no deja pasar la corriente, como el plástico", e: "🧤" },
    { t: "COBRE", d: "Metal muy buen conductor que va dentro de los cables", e: "🟠" },
    { t: "ENCHUFE", d: "Lugar donde conectamos los aparatos a la red de la casa", e: "🔌" },
    { t: "MEDIDOR", d: "Aparato fuera de la casa que registra el consumo eléctrico", e: "📟" },
    { t: "KILOWATT", d: "Unidad que equivale a 1 000 watts", e: "🔢" },
    { t: "ALICATE", d: "Herramienta con mangos de goma para cortar cables", e: "🛠️" },
    { t: "EFICIENCIA", d: "Usar menos energía para hacer la misma tarea", e: "🌱" },
    { t: "PANEL SOLAR", d: "Aparato que transforma la luz del Sol en electricidad", e: "☀️" },
    { t: "RENOVABLE", d: "Energía que no se agota, como la solar o la del viento", e: "🌬️" }
  ],

  preguntas: [
    { p: "¿Qué es la corriente eléctrica?", o: ["Un flujo de cargas eléctricas por un material", "Un río muy rápido", "Un tipo de viento", "Una luz que no se ve"], x: "Las cargas negativas se mueven por materiales como el cobre de los cables." },
    { p: "¿Qué es un circuito eléctrico?", o: ["Un camino cerrado por donde circula la corriente", "Una pista de carreras", "Un aparato que solo da calor", "Un cable suelto"], x: "Si el camino se corta en algún punto, la corriente deja de circular." },
    { p: "En una linterna, ¿qué parte entrega la energía?", o: ["La pila", "La ampolleta", "El plástico de afuera", "El vidrio"], x: "La pila es la fuente de energía o generador del circuito." },
    { p: "¿Qué pasa si abres el interruptor de un circuito?", o: ["La corriente deja de circular y la ampolleta se apaga", "La ampolleta brilla más", "La pila se carga sola", "No pasa nada"], x: "El interruptor abierto corta el camino; cerrado, deja pasar la corriente." },
    { p: "En un circuito con una ampolleta, ¿en qué se transforma la energía eléctrica?", o: ["En luz", "En agua", "En sonido de pájaros", "En frío"], x: "La ampolleta es el receptor: transforma la energía eléctrica en lumínica." },
    { p: "¿Cuál de estos materiales es buen conductor eléctrico?", o: ["Un clip de metal", "Una goma de borrar", "Una cuchara de madera", "Una cuchara de plástico"], x: "La mayoría de los metales dejan pasar con facilidad la corriente." },
    { p: "¿Cuál de estos materiales es aislante?", o: ["El plástico", "El cobre", "El papel aluminio", "El hierro"], x: "Por eso los cables de cobre van cubiertos de plástico." },
    { p: "¿Por qué los alicates tienen mangos de goma?", o: ["Porque la goma es aislante y protege de la corriente", "Para que se vean bonitos", "Porque la goma conduce mejor", "Para que pesen más"], x: "Los electricistas usan también guantes y zapatos con suela de goma." },
    { p: "¿Por qué no se deben usar aparatos eléctricos con las manos mojadas?", o: ["Porque el agua de la llave conduce la electricidad", "Porque el aparato se oxida al instante", "Porque el agua apaga la electricidad", "No hay ningún peligro"], x: "El agua potable tiene sales que la hacen conductora: hay riesgo de electrocución." },
    { p: "¿Qué peligro tiene conectar muchos aparatos en un solo enchufe?", o: ["Puede recalentarse y provocar un incendio", "Los aparatos funcionan más rápido", "Se ahorra energía", "Ninguno"], x: "Sobrecargar los enchufes es una causa común de accidentes en casa." },
    { p: "¿Qué registra el medidor que está afuera de la casa?", o: ["La energía eléctrica que se consume", "La temperatura", "La cantidad de agua", "La velocidad del viento"], x: "La boleta muestra el consumo medido en kilowatt-hora (kWh)." },
    { p: "Una ampolleta de 40 W (0,04 kW) se usa 2 horas al día durante 30 días. ¿Cuánto consume al mes?", o: ["2,4 kWh", "80 kWh", "40 kWh", "0,4 kWh"], x: "0,04 kW × 2 horas × 30 días = 2,4 kWh." },
    { p: "¿Cuál de estas acciones ahorra energía?", o: ["Desenchufar los cargadores que no se usan", "Dejar la tele encendida sin verla", "Abrir el refrigerador a cada rato", "Dejar las luces prendidas de día"], x: "Usar la energía con responsabilidad ahorra dinero y contamina menos." },
    { p: "¿Qué científico demostró con una cometa que los rayos son electricidad?", o: ["Benjamín Franklin", "Alexander Fleming", "Anton van Leeuwenhoek", "James Lind"], x: "Su experimento ayudó a entender que la electricidad puede ser conducida." },
    { p: "¿A quién se recuerda por fabricar una ampolleta eléctrica práctica?", o: ["Thomas Alva Edison", "Benjamín Franklin", "Isaac Newton", "Galileo Galilei"], x: "Sus ampolletas ayudaron a llevar la luz eléctrica a casas y calles." },
    { p: "¿Cómo se iluminaban las casas antes de la electricidad?", o: ["Con velas y lámparas de aceite", "Con ampolletas LED", "Con pantallas", "Con paneles solares"], x: "La electricidad cambió la iluminación, la comunicación, el transporte y mucho más." },
    { p: "¿Qué energía aprovecha un panel solar?", o: ["La luz del Sol", "La fuerza del viento", "El carbón", "El petróleo"], x: "La energía solar es renovable y no emite gases contaminantes al producir electricidad." },
    { p: "¿Por qué Chile quiere cerrar las centrales termoeléctricas a carbón?", o: ["Para reducir los gases que causan el cambio climático", "Porque el carbón da demasiada luz", "Porque el carbón es renovable", "Para gastar más energía"], x: "Por eso se impulsan las energías renovables y la movilidad eléctrica." }
  ],

  frases: [
    { f: "Un ___ es un camino cerrado por donde circula la corriente.", o: ["circuito", "enchufe", "medidor"] },
    { f: "La ___ entrega energía a la linterna.", o: ["pila", "ampolleta", "goma"] },
    { f: "El ___ abre o cierra el paso de la corriente.", o: ["interruptor", "receptor", "cobre"] },
    { f: "Los metales son buenos ___ de la electricidad.", o: ["conductores", "aislantes", "receptores"] },
    { f: "El plástico es un material ___.", o: ["aislante", "conductor", "líquido"] },
    { f: "Dentro de los cables hay un metal llamado ___.", o: ["cobre", "oro blanco", "carbón"] },
    { f: "La ampolleta transforma la electricidad en ___.", o: ["luz", "agua", "aire"] },
    { f: "El consumo eléctrico se mide en ___.", o: ["kilowatt-hora", "litros", "kilómetros"] },
    { f: "Nunca uses aparatos eléctricos con las manos ___.", o: ["mojadas", "secas", "limpias"] },
    { f: "La energía solar es una energía ___.", o: ["renovable", "fósil", "agotable"] }
  ]
});
