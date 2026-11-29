/* 5° básico · Ciencias Naturales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "5b-cn-u1",
  curso: "5b", asig: "cn", n: 1,
  titulo: "El agua en el planeta",

  conceptos: [
    { t: "HIDRÓSFERA", d: "Toda el agua que hay en la Tierra, en cualquier estado", e: "🌍" },
    { t: "OCÉANO", d: "Gran masa de agua salada que cubre la mayor parte del planeta", e: "🌊" },
    { t: "GLACIAR", d: "Gran masa de hielo que guarda la mayor parte del agua dulce", e: "🧊" },
    { t: "ACUÍFERO", d: "Reserva de agua dulce que está bajo el suelo", e: "🕳️" },
    { t: "RÍO", d: "Corriente de agua dulce que baja hacia el mar o un lago", e: "🏞️" },
    { t: "LAGO", d: "Gran cantidad de agua rodeada de tierra, como el Llanquihue", e: "🛶" },
    { t: "HUMEDAL", d: "Terreno cubierto o empapado de agua, lleno de biodiversidad", e: "🦩" },
    { t: "AGUA DULCE", d: "Agua con muy poca sal, como la de ríos y lagos", e: "🚰" },
    { t: "AGUA SALADA", d: "Agua con muchas sales disueltas, como la del mar", e: "🧂" },
    { t: "EVAPORACIÓN", d: "Paso del agua líquida a vapor por el calor del Sol", e: "☀️" },
    { t: "LLUVIA", d: "Agua que cae de las nubes en forma de gotas", e: "🌧️" },
    { t: "INFILTRACIÓN", d: "Cuando el agua se mete en el suelo y recarga las napas", e: "⬇️" },
    { t: "ATRAPANIEBLAS", d: "Malla que junta gotitas de la niebla para obtener agua", e: "🕸️" },
    { t: "POTABLE", d: "Se dice del agua limpia que podemos beber", e: "🥤" },
    { t: "CONTAMINACIÓN", d: "Ensuciar el agua con basura, químicos o desechos", e: "🛢️" },
    { t: "EUTROFIZACIÓN", d: "Crecimiento exagerado de algas que deja el agua sin oxígeno", e: "🟢" },
    { t: "SEQUÍA", d: "Largo tiempo sin lluvias en que falta el agua", e: "🏜️" },
    { t: "VARIABLE", d: "Factor que se mide o se cambia en un experimento", e: "🔬" }
  ],

  preguntas: [
    { p: "¿Qué parte de la superficie de la Tierra está cubierta por agua?", o: ["Cerca de tres cuartas partes", "Solo la mitad", "Una décima parte", "Toda la superficie"], x: "Desde el espacio la Tierra se ve azul: el agua cubre aproximadamente 3 de cada 4 partes de su superficie." },
    { p: "¿Qué tipo de agua es la más abundante en el planeta?", o: ["El agua salada", "El agua dulce", "El agua de lluvia", "El agua potable"], x: "Casi toda el agua del planeta (alrededor del 97 %) es salada y está en los océanos." },
    { p: "¿Dónde se guarda la mayor parte del agua dulce?", o: ["En los glaciares y el hielo", "En los ríos", "En las nubes", "En los charcos"], x: "La mayor parte del agua dulce está congelada en glaciares y casquetes de hielo." },
    { p: "Si la Tierra fuera una naranja, ¿a qué se parecería la hidrósfera?", o: ["A una capa delgada, como la cáscara", "A todo el interior de la naranja", "A la semilla", "A nada, porque es muy grande"], x: "Aunque el agua cubre casi toda la superficie, su volumen es muy pequeño comparado con todo el planeta." },
    { p: "¿Qué son las napas o aguas subterráneas?", o: ["Agua dulce guardada bajo el suelo", "Agua salada del fondo del mar", "Nubes muy bajas", "Hielo de las montañas"], x: "Parte del agua de lluvia se infiltra en el suelo y se acumula en acuíferos." },
    { p: "¿Qué proceso mantiene renovadas las reservas de agua dulce?", o: ["El ciclo del agua", "La contaminación", "La erosión de las rocas", "El movimiento de la Luna"], x: "El agua se evapora, forma nubes, cae como lluvia o nieve y vuelve a ríos, lagos y napas." },
    { p: "Cuando el agua de mar se evapora, ¿qué pasa con la sal?", o: ["Se queda abajo; el vapor sube sin sal", "Sube con el vapor a las nubes", "Se transforma en lluvia salada", "Desaparece para siempre"], x: "Por eso la lluvia es agua dulce, y en salinas como las de Cáhuil se obtiene sal evaporando agua de mar." },
    { p: "¿Cuál es el río más largo de Chile, ubicado en el norte?", o: ["El río Loa", "El río Maipo", "El río Biobío", "El río Baker"], x: "El Loa atraviesa el desierto de Atacama y tiene poco caudal." },
    { p: "¿Para qué sirve un atrapanieblas?", o: ["Para obtener agua de la niebla", "Para atrapar peces", "Para limpiar el aire", "Para medir la lluvia"], x: "Esta malla, inventada en Chile, junta las gotitas de la camanchaca y ayuda a enfrentar la sequía." },
    { p: "¿Cuál de estas acciones contamina el agua?", o: ["Botar aceite o plástico por el desagüe o al río", "Cerrar la llave al lavarse los dientes", "Regar de noche", "Reutilizar el agua de lavar verduras"], x: "Los desechos domésticos, industriales y agrícolas terminan en ríos, lagos y mares." },
    { p: "¿Por qué el plástico es tan dañino en el mar?", o: ["Tarda muchísimo en descomponerse y los animales lo confunden con comida", "Porque cambia el color del agua", "Porque hace el agua más salada", "No hace ningún daño"], x: "Tortugas, aves y peces se enredan en él o lo comen por error." },
    { p: "¿Qué provoca la eutrofización de un lago?", o: ["Exceso de algas y falta de oxígeno en el agua", "Más peces y agua más limpia", "Que el lago se congele", "Que el agua se vuelva salada"], x: "Los abonos y desechos alimentan a las algas; al morir y descomponerse gastan el oxígeno." },
    { p: "¿Qué es un área protegida?", o: ["Un lugar donde se resguarda la naturaleza de la actividad humana", "Una playa con salvavidas", "Una fábrica con rejas", "Un estacionamiento"], x: "En 2018 se creó en Rapa Nui la mayor área marina protegida de Chile." },
    { p: "¿Por qué es importante cuidar los humedales?", o: ["Albergan mucha biodiversidad y ayudan a controlar inundaciones", "Porque producen petróleo", "Porque son lugares secos", "No tienen importancia"], x: "Además recargan las aguas subterráneas. Desde 2020 Chile tiene una ley que protege los humedales urbanos." },
    { p: "¿Cuál de estas acciones ahorra agua en casa?", o: ["Ducharse en poco tiempo", "Llenar la tina todos los días", "Descongelar alimentos bajo la llave abierta", "Lavar el auto con manguera"], x: "Pequeños hábitos diarios pueden ahorrar muchos litros de agua." },
    { p: "Quieres saber si la sal cambia la temperatura a la que se congela el agua. ¿Cuál es la variable que tú cambias?", o: ["La cantidad de sal", "El color del vaso", "La hora del día", "El nombre del agua"], x: "La variable independiente es la que manipulas; la temperatura de congelación es la que mides." },
    { p: "¿Qué tiene de raro el lago Budi, en La Araucanía?", o: ["Su agua es salada", "Está congelado todo el año", "Está en la cima de un volcán", "No tiene agua"], x: "Budi significa «agua salada» en mapuzugun." }
  ],

  frases: [
    { f: "Toda el agua del planeta forma la ___.", o: ["hidrósfera", "atmósfera", "geósfera"] },
    { f: "La mayor parte del agua de la Tierra es ___.", o: ["salada", "dulce", "potable"] },
    { f: "Gran parte del agua dulce está congelada en los ___.", o: ["glaciares", "océanos", "desiertos"] },
    { f: "El agua que se mete en el suelo recarga los ___.", o: ["acuíferos", "volcanes", "glaciares"] },
    { f: "El calor del Sol produce la ___ del agua.", o: ["evaporación", "congelación", "contaminación"] },
    { f: "El agua limpia que podemos beber se llama agua ___.", o: ["potable", "salada", "servida"] },
    { f: "Un ___ junta agua de la niebla.", o: ["atrapanieblas", "termómetro", "embalse"] },
    { f: "El exceso de ___ en un lago puede dejarlo sin oxígeno.", o: ["algas", "piedras", "arena"] },
    { f: "Los ___ son terrenos empapados de agua con mucha vida.", o: ["humedales", "desiertos", "cerros"] },
    { f: "En un experimento, lo que se cambia o se mide es una ___.", o: ["variable", "conclusión", "ilustración"] }
  ]
});
