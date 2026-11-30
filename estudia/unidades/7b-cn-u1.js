/* 7° básico · Ciencias Naturales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "7b-cn-u1",
  curso: "7b", asig: "cn", n: 1,
  titulo: "La materia en nuestras vidas",

  conceptos: [
    { t: "ELEMENTO", d: "Sustancia pura formada por un solo tipo de átomo, como el litio", e: "⚛️" },
    { t: "COMPUESTO", d: "Sustancia pura formada por dos o más elementos unidos químicamente", e: "🧪" },
    { t: "MEZCLA", d: "Unión de dos o más sustancias que conservan sus propiedades", e: "🥣" },
    { t: "HOMOGÉNEA", d: "Mezcla en la que no se distinguen sus componentes a simple vista", e: "🥤" },
    { t: "HETEROGÉNEA", d: "Mezcla en la que sí se distinguen sus componentes a simple vista", e: "🥗" },
    { t: "FILTRACIÓN", d: "Separa un sólido no disuelto de un líquido usando un filtro", e: "☕" },
    { t: "TAMIZADO", d: "Separa sólidos de distinto tamaño con una malla o cedazo", e: "🧺" },
    { t: "DECANTACIÓN", d: "Separa líquidos que no se mezclan, como el agua y el aceite", e: "🫗" },
    { t: "DESTILACIÓN", d: "Separa líquidos mezclados aprovechando sus distintos puntos de ebullición", e: "🔥" },
    { t: "EVAPORACIÓN", d: "Método que separa la sal del agua calentándola hasta que el agua se va", e: "🧂" },
    { t: "CENTRIFUGACIÓN", d: "Separa componentes haciéndolos girar muy rápido", e: "🌀" },
    { t: "SOLUTO", d: "Sustancia que se disuelve en una mezcla homogénea", e: "🍬" },
    { t: "DISOLVENTE", d: "Sustancia en la que se disuelve otra; el agua es el más común", e: "💧" },
    { t: "GAS", d: "Estado de la materia que se expande y ocupa todo el recipiente", e: "🎈" },
    { t: "PRESIÓN", d: "Fuerza que ejercen las partículas de un gas al chocar con las paredes", e: "🛞" },
    { t: "VOLUMEN", d: "Espacio que ocupa un cuerpo o un gas", e: "📦" },
    { t: "DIFUSIÓN", d: "Propiedad de los gases de esparcirse y mezclarse con otros", e: "🌸" },
    { t: "BOYLE", d: "Científico que relacionó presión y volumen de un gas a temperatura constante", e: "👨‍🔬" },
    { t: "CHARLES", d: "Científico que relacionó temperatura y volumen de un gas a presión constante", e: "🌡️" },
    { t: "LITIO", d: "Elemento que Chile extrae de los salares y se usa en baterías", e: "🔋" }
  ],

  preguntas: [
    { p: "¿Cuál de estas es una sustancia pura?", o: ["El agua destilada", "El aire", "Una ensalada", "El agua de mar"], x: "El agua destilada está formada solo por agua; las demás son mezclas." },
    { p: "¿En qué se diferencian un elemento y un compuesto?", o: ["El elemento tiene un solo tipo de átomo y el compuesto tiene dos o más elementos unidos", "El compuesto siempre es un gas", "El elemento siempre es líquido", "No hay diferencia"], x: "El oro es un elemento; el agua (H₂O) es un compuesto de hidrógeno y oxígeno." },
    { p: "¿Cuál de estos es un compuesto?", o: ["Dióxido de carbono (CO₂)", "Oxígeno (O)", "Hierro (Fe)", "Litio (Li)"], x: "El CO₂ une carbono y oxígeno, dos elementos distintos." },
    { p: "El aire que respiramos es…", o: ["Una mezcla homogénea de gases", "Un elemento", "Una mezcla heterogénea", "Un compuesto puro"], x: "El aire mezcla nitrógeno, oxígeno y otros gases, y no se distinguen a simple vista." },
    { p: "¿Cuál es una mezcla heterogénea?", o: ["Agua con arena", "Agua con sal disuelta", "Jugo en polvo disuelto", "El aire limpio"], x: "En el agua con arena se ven sus dos componentes por separado." },
    { p: "¿Qué método usarías para separar agua y aceite?", o: ["Decantación", "Tamizado", "Imantación", "Destilación del aceite"], x: "El aceite flota sobre el agua; con un embudo de decantación se separan." },
    { p: "¿Qué método separa piedritas de la tierra de un compost?", o: ["Tamizado", "Destilación", "Decantación", "Evaporación"], x: "El tamiz deja pasar lo fino y retiene lo grueso." },
    { p: "Al preparar café con un papel que retiene el polvo, se usa…", o: ["Filtración", "Destilación", "Centrifugación", "Tamizado de líquidos"], x: "El filtro deja pasar el líquido y retiene el sólido." },
    { p: "¿Qué propiedad aprovecha la destilación?", o: ["Los distintos puntos de ebullición", "Los distintos colores", "El tamaño de los granos", "El magnetismo"], x: "El líquido que hierve primero se evapora, se enfría y se recoge aparte." },
    { p: "¿Cómo se obtiene sal a partir del agua de mar?", o: ["Por evaporación del agua", "Por tamizado", "Por decantación", "Con un imán"], x: "Al evaporarse el agua, la sal queda en el recipiente." },
    { p: "Según la teoría cinética, las partículas de un gas…", o: ["Se mueven constantemente y en todas direcciones", "Están quietas", "Están muy apretadas y ordenadas", "Solo se mueven si hace frío"], x: "Las partículas de los gases están separadas y en movimiento continuo." },
    { p: "Si calientas un gas a presión constante, su volumen…", o: ["Aumenta", "Disminuye", "No cambia", "Desaparece"], x: "Las partículas se mueven más rápido y ocupan más espacio (ley de Charles)." },
    { p: "Si comprimes un gas a temperatura constante, su presión…", o: ["Aumenta", "Disminuye", "Se mantiene igual", "Se vuelve cero"], x: "A menor volumen, más choques contra las paredes (ley de Boyle)." },
    { p: "En un recipiente cerrado, si aumenta la temperatura del gas, la presión…", o: ["Aumenta", "Disminuye", "No cambia", "Se vuelve negativa"], x: "Con volumen fijo, al calentar aumenta la presión (ley de Gay-Lussac)." },
    { p: "¿Por qué sentimos el olor de un perfume en toda la sala?", o: ["Por la difusión de los gases", "Por la compresión de los gases", "Porque el perfume es sólido", "Por la decantación"], x: "Las partículas del perfume se esparcen y se mezclan con el aire." },
    { p: "¿Qué propiedad de los gases permite meter mucho aire en un neumático?", o: ["La compresión", "La decantación", "La filtración", "La dureza"], x: "Los gases pueden reducir su volumen al aplicarles presión." },
    { p: "¿Por qué un globo inflado se arruga en un lugar muy frío?", o: ["Porque al enfriarse el gas disminuye su volumen", "Porque el gas aumenta su volumen", "Porque el frío agrega aire", "Porque el globo absorbe agua"], x: "A menor temperatura, las partículas se mueven menos y ocupan menos espacio." },
    { p: "¿Para qué se usa principalmente el litio?", o: ["Para fabricar baterías", "Para hacer pan", "Para teñir telas", "Para fabricar papel"], x: "El litio conduce muy bien la electricidad y es clave en baterías de celulares y autos eléctricos." },
    { p: "En la potabilización del agua, ¿qué hace la filtración?", o: ["Retiene partículas sólidas", "Agrega sal", "Calienta el agua hasta hervir", "Le pone color"], x: "El agua pasa por capas de arena y otros filtros que atrapan impurezas." }
  ],

  frases: [
    { f: "El oxígeno y el hierro son ___ químicos.", o: ["elementos", "mezclas", "disolventes"] },
    { f: "El agua salada es una mezcla ___.", o: ["homogénea", "heterogénea", "sólida"] },
    { f: "Para separar agua y aceite se usa la ___.", o: ["decantación", "evaporación", "imantación"] },
    { f: "En una mezcla de agua con azúcar, el agua es el ___.", o: ["disolvente", "soluto", "filtro"] },
    { f: "Con un ___ se separan sólidos de distinto tamaño.", o: ["tamiz", "termómetro", "imán"] },
    { f: "Las partículas de un gas están en constante ___.", o: ["movimiento", "reposo", "orden"] },
    { f: "Según la ley de ___, al comprimir un gas aumenta su presión.", o: ["Boyle", "Newton", "Darwin"] },
    { f: "Si un gas se calienta, su volumen ___.", o: ["aumenta", "disminuye", "desaparece"] },
    { f: "Chile tiene grandes reservas de ___ en sus salares.", o: ["litio", "petróleo", "carbón"] },
    { f: "La ___ separa líquidos según su punto de ebullición.", o: ["destilación", "filtración", "decantación"] }
  ]
});
