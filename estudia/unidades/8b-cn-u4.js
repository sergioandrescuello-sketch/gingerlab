/* 8° básico · Ciencias Naturales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "8b-cn-u4",
  curso: "8b", asig: "cn", n: 4,
  titulo: "La materia más allá de lo visible",

  conceptos: [
    { t: "ÁTOMO", d: "Partícula muy pequeña que forma toda la materia", e: "⚛️" },
    { t: "PROTÓN", d: "Partícula del núcleo con carga positiva", e: "🔴" },
    { t: "NEUTRÓN", d: "Partícula del núcleo sin carga eléctrica", e: "⚪" },
    { t: "NÚCLEO", d: "Centro del átomo, donde está casi toda su masa", e: "🎯" },
    { t: "DEMÓCRITO", d: "Filósofo griego que imaginó que la materia está hecha de partes indivisibles", e: "🏛️" },
    { t: "DALTON", d: "Propuso que los átomos son esferas macizas e indivisibles", e: "🎱" },
    { t: "THOMSON", d: "Descubrió el electrón y propuso el modelo del budín de pasas", e: "🍮" },
    { t: "RUTHERFORD", d: "Con una lámina de oro descubrió que el átomo tiene un núcleo pequeño", e: "🥇" },
    { t: "BOHR", d: "Propuso que los electrones giran en niveles de energía fijos", e: "🪐" },
    { t: "ISÓTOPO", d: "Átomo de un mismo elemento con distinto número de neutrones", e: "👯" },
    { t: "ION", d: "Átomo que ganó o perdió electrones y quedó con carga", e: "🔋" },
    { t: "CATIÓN", d: "Ion con carga positiva porque perdió electrones", e: "➕" },
    { t: "ANIÓN", d: "Ion con carga negativa porque ganó electrones", e: "➖" },
    { t: "MOLÉCULA", d: "Unión de dos o más átomos, como el agua (H₂O)", e: "💧" },
    { t: "ENLACE", d: "Unión que mantiene juntos a los átomos", e: "🔗" },
    { t: "COVALENTE", d: "Enlace en que los átomos comparten electrones", e: "🤝" },
    { t: "IÓNICO", d: "Enlace en que un átomo cede electrones a otro, como en la sal", e: "🧂" },
    { t: "MENDELÉYEV", d: "Químico ruso que ordenó la tabla periódica y predijo elementos faltantes", e: "📋" },
    { t: "GRUPO", d: "Columna de la tabla periódica con elementos de propiedades parecidas", e: "⬇️" },
    { t: "PERIODO", d: "Fila horizontal de la tabla periódica", e: "➡️" }
  ],

  preguntas: [
    { p: "¿Quién propuso por primera vez, en la antigua Grecia, la idea del átomo?", o: ["Demócrito", "Bohr", "Newton", "Mendeléyev"], x: "«Átomo» significa «que no se puede dividir»." },
    { p: "¿Cómo imaginaba Dalton al átomo?", o: ["Como una esfera maciza e indivisible", "Como un budín con pasas", "Como un sistema solar", "Como una nube"], x: "Su modelo fue el primero basado en experimentos, a inicios del siglo XIX." },
    { p: "¿Qué partícula descubrió Thomson?", o: ["El electrón", "El protón", "El neutrón", "El núcleo"], x: "Lo descubrió estudiando los rayos catódicos." },
    { p: "¿Por qué el modelo de Thomson se compara con un budín de pasas?", o: ["Porque los electrones estaban incrustados en una masa positiva", "Porque el átomo era dulce", "Porque tenía un núcleo en el centro", "Porque los electrones giraban en órbitas"], x: "Las «pasas» serían los electrones." },
    { p: "¿Qué concluyó Rutherford con su experimento de la lámina de oro?", o: ["El átomo es casi todo vacío, con un núcleo pequeño y positivo", "El átomo es macizo", "Los electrones están en el núcleo", "El átomo no tiene carga"], x: "La mayoría de las partículas atravesaban la lámina, pero unas pocas rebotaban." },
    { p: "¿Qué aportó el modelo de Bohr?", o: ["Los electrones se ubican en niveles de energía definidos", "El átomo no tiene núcleo", "Los átomos son indivisibles", "El electrón tiene carga positiva"], x: "Un electrón puede saltar de nivel al ganar o perder energía." },
    { p: "¿Qué partículas forman el núcleo del átomo?", o: ["Protones y neutrones", "Solo electrones", "Electrones y protones", "Iones"], x: "Los electrones se mueven alrededor del núcleo." },
    { p: "¿Qué indica el número atómico (Z)?", o: ["La cantidad de protones del átomo", "La cantidad de neutrones", "La masa total del átomo", "El número de moléculas"], x: "Cada elemento tiene su propio número atómico." },
    { p: "¿Qué indica el número másico (A)?", o: ["La suma de protones y neutrones", "Solo los electrones", "La cantidad de enlaces", "El grupo de la tabla"], x: "Neutrones = A − Z." },
    { p: "Un átomo de carbono tiene Z = 6 y A = 12. ¿Cuántos neutrones tiene?", o: ["6", "12", "18", "2"], x: "12 − 6 = 6 neutrones." },
    { p: "¿Qué tienen en común los isótopos de un elemento?", o: ["El mismo número de protones", "El mismo número de neutrones", "La misma masa", "Nada"], x: "Se diferencian solo en sus neutrones." },
    { p: "¿Qué pasa con un átomo que pierde un electrón?", o: ["Queda como catión, con carga positiva", "Queda como anión, con carga negativa", "Se vuelve neutro", "Cambia de elemento"], x: "Ahora tiene un protón más que electrones." },
    { p: "Un átomo neutro, ¿cuántos electrones tiene?", o: ["Tantos como protones", "Ninguno", "El doble que protones", "Tantos como neutrones"], x: "Las cargas positivas y negativas se equilibran." },
    { p: "¿Qué descubrió Moseley sobre el orden de la tabla periódica?", o: ["Que los elementos se ordenan por número atómico", "Que se ordenan por color", "Que se ordenan por masa atómica", "Que se ordenan por fecha de descubrimiento"], x: "Mendeléyev los había ordenado por masa atómica." },
    { p: "En la tabla periódica, ¿qué tienen en común los elementos de un mismo grupo?", o: ["Propiedades químicas parecidas", "La misma masa", "El mismo nombre", "El mismo número de protones"], x: "Los grupos son las columnas verticales." },
    { p: "¿Qué grupo de elementos casi no reacciona con otros?", o: ["Los gases nobles", "Los metales alcalinos", "Los halógenos", "Los metaloides"], x: "Helio, neón y argón son gases nobles." },
    { p: "¿Cuál es una propiedad típica de los metales?", o: ["Conducen bien la electricidad y el calor", "Son siempre gases", "Son malos conductores", "No tienen brillo"], x: "Hierro, cobre y aluminio son metales." },
    { p: "¿Qué es una molécula?", o: ["Un grupo de átomos unidos por enlaces", "Un átomo sin núcleo", "Un tipo de electrón", "Una mezcla de agua y sal"], x: "La molécula de agua tiene dos átomos de hidrógeno y uno de oxígeno." },
    { p: "¿Qué tipo de enlace hay en la sal común (cloruro de sodio)?", o: ["Iónico", "Covalente", "No tiene enlaces", "Magnético"], x: "El sodio cede un electrón al cloro y quedan iones que se atraen." },
    { p: "¿Qué científica ganó dos premios Nobel por estudiar la radiactividad?", o: ["Marie Curie", "Dora Altbir", "Rosalind Franklin", "Ada Lovelace"], x: "Descubrió el polonio y el radio." }
  ],

  frases: [
    { f: "El ___ tiene carga negativa.", o: ["electrón", "protón", "neutrón"] },
    { f: "El ___ no tiene carga eléctrica.", o: ["neutrón", "protón", "electrón"] },
    { f: "Rutherford descubrió el ___ del átomo.", o: ["núcleo", "electrón", "color"] },
    { f: "Thomson comparó el átomo con un budín de ___.", o: ["pasas", "manzana", "chocolate"] },
    { f: "Los electrones se ubican en niveles de ___, según Bohr.", o: ["energía", "agua", "sal"] },
    { f: "El número atómico indica la cantidad de ___.", o: ["protones", "neutrones", "moléculas"] },
    { f: "Un ion negativo se llama ___.", o: ["anión", "catión", "isótopo"] },
    { f: "Las columnas de la tabla periódica se llaman ___.", o: ["grupos", "periodos", "átomos"] },
    { f: "En el enlace ___ los átomos comparten electrones.", o: ["covalente", "iónico", "metálico"] },
    { f: "La tabla periódica actual se ordena por número ___.", o: ["atómico", "de colores", "de letras"] }
  ]
});
