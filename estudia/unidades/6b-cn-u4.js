/* 6° básico · Ciencias Naturales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "6b-cn-u4",
  curso: "6b", asig: "cn", n: 4,
  titulo: "La materia que nos rodea",

  conceptos: [
    { t: "MATERIA", d: "Todo lo que tiene masa y ocupa un lugar en el espacio", e: "🧱" },
    { t: "MASA", d: "Cantidad de materia que tiene un cuerpo", e: "⚖️" },
    { t: "VOLUMEN", d: "Espacio que ocupa un cuerpo", e: "📦" },
    { t: "PARTÍCULA", d: "Trocito diminuto que forma la materia", e: "⚛️" },
    { t: "SÓLIDO", d: "Estado con forma y volumen propios", e: "🧊" },
    { t: "LÍQUIDO", d: "Estado con volumen fijo que toma la forma del recipiente", e: "🥛" },
    { t: "GAS", d: "Estado sin forma ni volumen fijos, que llena todo el espacio", e: "🎈" },
    { t: "PLASMA", d: "Cuarto estado de la materia, presente en los rayos y el Sol", e: "⚡" },
    { t: "FUSIÓN", d: "Cambio de sólido a líquido, como un helado que se derrite", e: "🍦" },
    { t: "VAPORIZACIÓN", d: "Cambio de líquido a gas", e: "💨" },
    { t: "EVAPORACIÓN", d: "Vaporización lenta que ocurre en la superficie de un líquido", e: "👕" },
    { t: "EBULLICIÓN", d: "Vaporización en todo el líquido cuando hierve", e: "🫖" },
    { t: "SUBLIMACIÓN", d: "Paso directo de sólido a gas", e: "🌫️" },
    { t: "CONDENSACIÓN", d: "Cambio de gas a líquido, como un vaso que se empaña", e: "💧" },
    { t: "SOLIDIFICACIÓN", d: "Cambio de líquido a sólido, como el agua que se congela", e: "❄️" },
    { t: "SUBLIMACIÓN INVERSA", d: "Paso directo de gas a sólido, como la escarcha", e: "🌨️" },
    { t: "PROGRESIVO", d: "Cambio de estado que ocurre cuando la materia absorbe calor", e: "⬆️" },
    { t: "REGRESIVO", d: "Cambio de estado que ocurre cuando la materia libera calor", e: "⬇️" },
    { t: "CORPUSCULAR", d: "Modelo que explica que la materia está hecha de partículas en movimiento", e: "🔬" },
    { t: "DEMÓCRITO", d: "Filósofo griego que propuso que la materia estaba formada por partes indivisibles", e: "🏛️" }
  ],

  preguntas: [
    { p: "¿Qué es la materia?", o: ["Todo lo que tiene masa y volumen", "Solo lo que podemos ver", "Solo los seres vivos"], x: "El aire también es materia: tiene masa y ocupa espacio, aunque no lo veamos." },
    { p: "Según el modelo corpuscular, ¿de qué está formada la materia?", o: ["De partículas pequeñísimas", "De agua", "De luz"], x: "Toda la materia está formada por partículas que no vemos a simple vista." },
    { p: "¿Cómo están las partículas de la materia?", o: ["En constante movimiento", "Siempre quietas", "Pegadas sin ningún espacio"], x: "Las partículas siempre se mueven, aunque en los sólidos solo vibran." },
    { p: "¿Qué hay entre las partículas de la materia?", o: ["Espacios vacíos", "Agua", "Aire en todos los casos"], x: "Uno de los postulados dice que entre las partículas hay espacios vacíos." },
    { p: "¿En qué estado las partículas están más juntas y ordenadas?", o: ["En el sólido", "En el gas", "En el plasma"], x: "En los sólidos las fuerzas de atracción son fuertes y las partículas solo vibran." },
    { p: "¿Qué estado toma la forma del recipiente, pero mantiene su volumen?", o: ["El líquido", "El sólido", "El gas"], x: "Si pasas jugo de un vaso a una taza, cambia su forma pero no la cantidad." },
    { p: "¿Por qué un gas se puede comprimir?", o: ["Porque sus partículas están muy separadas", "Porque sus partículas son muy grandes", "Porque no tiene partículas"], x: "Entre las partículas de un gas hay mucho espacio, así que se pueden juntar más." },
    { p: "¿Dónde podemos encontrar plasma?", o: ["En los rayos y en el Sol", "En el hielo", "En la leche"], x: "El plasma tiene partículas con muchísima energía y conduce la electricidad." },
    { p: "¿Qué cambio de estado ocurre cuando un helado se derrite?", o: ["Fusión", "Condensación", "Solidificación"], x: "La fusión es el paso de sólido a líquido al absorber calor." },
    { p: "¿Qué ocurre con la ropa mojada al sol?", o: ["El agua se evapora", "El agua se solidifica", "El agua se condensa"], x: "El agua absorbe calor y pasa de líquido a gas." },
    { p: "¿Por qué se empaña el espejo del baño después de una ducha caliente?", o: ["El vapor se condensa al tocar el espejo frío", "El espejo se derrite", "El agua se sublima"], x: "El vapor libera calor al tocar una superficie fría y vuelve a ser líquido." },
    { p: "¿Qué cambio de estado ocurre al hacer hielo en el congelador?", o: ["Solidificación", "Fusión", "Vaporización"], x: "El agua libera calor y pasa de líquido a sólido." },
    { p: "¿Qué es la sublimación?", o: ["El paso directo de sólido a gas", "El paso de líquido a sólido", "El paso de gas a líquido"], x: "En la sublimación la materia no pasa por el estado líquido." },
    { p: "¿Qué es un cambio progresivo?", o: ["Uno que ocurre al absorber calor", "Uno que ocurre al liberar calor", "Uno que crea materia nueva"], x: "Fusión, vaporización y sublimación son cambios progresivos." },
    { p: "¿Cuál de estos es un cambio regresivo?", o: ["La condensación", "La fusión", "La evaporación"], x: "Los cambios regresivos ocurren cuando la materia libera calor: condensación, solidificación y sublimación inversa." },
    { p: "Cuando una sustancia absorbe calor, sus partículas…", o: ["Se mueven más rápido y se separan", "Se mueven más lento y se juntan", "Desaparecen"], x: "Al ganar energía cinética, las partículas se alejan y las fuerzas de atracción se debilitan." },
    { p: "¿A qué temperatura se derrite el hielo?", o: ["A 0 °C", "A 50 °C", "A 100 °C"], x: "El punto de fusión del agua es 0 °C." },
    { p: "Mientras el hielo se derrite, ¿qué pasa con su temperatura?", o: ["Se mantiene constante", "Sube sin parar", "Baja"], x: "Durante un cambio de estado la temperatura no cambia hasta que todo el hielo se derrite." },
    { p: "¿Qué diferencia hay entre evaporación y ebullición?", o: ["La ebullición ocurre en todo el líquido al hervir", "La evaporación solo pasa en el hielo", "No hay ninguna diferencia"], x: "La evaporación es lenta y en la superficie; la ebullición ocurre en todo el líquido." },
    { p: "Si derrites chocolate, ¿sigue siendo chocolate?", o: ["Sí, solo cambió su estado", "No, se transformó en otra sustancia", "No, se convirtió en agua"], x: "Los cambios de estado son cambios físicos: la sustancia sigue siendo la misma." }
  ],

  frases: [
    { f: "La materia está formada por pequeñísimas ___.", o: ["partículas", "gotas", "piedras"] },
    { f: "Un ___ tiene forma y volumen propios.", o: ["sólido", "líquido", "gas"] },
    { f: "Un ___ no tiene forma ni volumen fijos.", o: ["gas", "sólido", "cubo"] },
    { f: "El cuarto estado de la materia es el ___.", o: ["plasma", "hielo", "vapor"] },
    { f: "El paso de sólido a líquido se llama ___.", o: ["fusión", "condensación", "sublimación"] },
    { f: "Cuando el agua hierve ocurre la ___.", o: ["ebullición", "solidificación", "fusión"] },
    { f: "El paso de gas a líquido se llama ___.", o: ["condensación", "evaporación", "fusión"] },
    { f: "Los cambios ___ ocurren cuando la materia absorbe calor.", o: ["progresivos", "regresivos", "químicos"] },
    { f: "El hielo se derrite a los ___ grados Celsius.", o: ["0", "100", "50"] },
    { f: "Al liberar calor, las partículas se mueven más ___.", o: ["lento", "rápido", "lejos"] }
  ]
});
