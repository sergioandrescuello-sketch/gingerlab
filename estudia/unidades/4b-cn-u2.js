/* 4° básico · Ciencias Naturales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "4b-cn-u2",
  curso: "4b", asig: "cn", n: 2,
  titulo: "La materia y las fuerzas",

  conceptos: [
    { t: "MATERIA", d: "Todo lo que tiene masa y ocupa un lugar en el espacio", e: "🧱" },
    { t: "PARTÍCULA", d: "Pedacito diminuto del que está hecha la materia", e: "⚛️" },
    { t: "MASA", d: "Cantidad de materia que tiene un cuerpo", e: "🏋️" },
    { t: "VOLUMEN", d: "Espacio que ocupa un cuerpo", e: "📦" },
    { t: "BALANZA", d: "Instrumento para medir la masa", e: "⚖️" },
    { t: "PROBETA", d: "Tubo con marcas para medir el volumen de un líquido", e: "🧪" },
    { t: "KILOGRAMO", d: "Unidad de medida de la masa (kg)", e: "🛍️" },
    { t: "LITRO", d: "Unidad de medida del volumen (L)", e: "🥛" },
    { t: "SÓLIDO", d: "Estado con forma y volumen propios, como una piedra", e: "🧊" },
    { t: "LÍQUIDO", d: "Estado que toma la forma del recipiente, como el jugo", e: "💧" },
    { t: "GAS", d: "Estado sin forma ni volumen fijos, como el aire", e: "💨" },
    { t: "FLUIR", d: "Escurrir y moverse de un lugar a otro, como el agua", e: "🚿" },
    { t: "COMPRIMIR", d: "Apretar algo para que ocupe menos espacio", e: "🗜️" },
    { t: "PLASMA", d: "Estado de la materia del Sol y las estrellas", e: "☀️" },
    { t: "FUERZA", d: "Interacción entre dos cuerpos, como empujar o tirar", e: "💪" },
    { t: "DINAMÓMETRO", d: "Instrumento para medir fuerzas", e: "🔩" },
    { t: "NEWTON", d: "Unidad de medida de la fuerza", e: "🍎" },
    { t: "RESORTE", d: "Objeto que se estira y luego vuelve a su forma", e: "🌀" },
    { t: "PLASTICINA", d: "Material que se queda con la forma nueva al apretarlo", e: "🎨" },
    { t: "RAPIDEZ", d: "Qué tan rápido se mueve un objeto", e: "🏎️" }
  ],

  preguntas: [
    { p: "¿Qué es la materia?", o: ["Todo lo que tiene masa y ocupa un lugar en el espacio", "Solo lo que podemos ver", "Solo los seres vivos", "Solo los objetos duros"], x: "Nosotros, el agua, las piedras e incluso el aire somos materia." },
    { p: "¿Cuál de estas cosas es materia?", o: ["El aire dentro de un globo", "Un recuerdo", "Una idea", "Un sueño"], x: "El aire no se ve, pero tiene masa y ocupa espacio: el globo se infla." },
    { p: "¿De qué está formada la materia por dentro?", o: ["De partículas muy pequeñas que se mueven", "De pelos", "De nada, está vacía", "De pintura"], x: "La materia está hecha de partículas diminutas que se atraen y siempre se mueven." },
    { p: "¿Qué instrumento usamos para medir la masa?", o: ["La balanza", "La probeta", "El termómetro", "El reloj"], x: "La balanza nos dice cuánta materia tiene un objeto." },
    { p: "¿Qué instrumento sirve para medir el volumen de un líquido?", o: ["La probeta", "La balanza", "La regla", "La brújula"], x: "La probeta tiene marcas que indican los mililitros." },
    { p: "Un globo inflado tiene un poco más de masa que el mismo globo desinflado. ¿Por qué?", o: ["Porque el aire de adentro también tiene masa", "Porque se ensució", "Porque cambió de color", "Es un error, deberían ser iguales"], x: "El aire es materia, así que suma masa al globo." },
    { p: "Echas una piedra en una probeta con agua y el nivel sube. ¿Qué te dice eso?", o: ["Que la piedra ocupa un volumen", "Que la piedra se derritió", "Que el agua se calentó", "Que la piedra no tiene masa"], x: "La diferencia entre el nivel final y el inicial es el volumen de la piedra." },
    { p: "¿En qué unidad se mide la masa?", o: ["En kilogramos", "En litros", "En metros", "En grados"], x: "La masa se mide en kilogramos (kg) o gramos (g). Los litros son para el volumen." },
    { p: "¿Qué estado de la materia tiene forma y volumen propios?", o: ["El sólido", "El líquido", "El gaseoso"], x: "Un dado sigue con su misma forma aunque lo cambies de lugar." },
    { p: "Pasas el agua de una botella a un vaso. ¿Qué cambia?", o: ["Su forma, pero no su volumen", "Su volumen, pero no su forma", "Su masa", "Nada cambia"], x: "Los líquidos toman la forma del recipiente, pero ocupan el mismo espacio." },
    { p: "¿Qué se puede comprimir con más facilidad?", o: ["El aire de una jeringa", "Un trozo de madera", "Una piedra", "Una moneda"], x: "Las partículas de un gas están muy separadas, por eso se pueden juntar al apretar." },
    { p: "¿Por qué un sólido mantiene su forma?", o: ["Porque sus partículas están muy unidas y ordenadas", "Porque sus partículas están muy separadas", "Porque no tiene partículas", "Porque está frío"], x: "En los sólidos las partículas solo vibran en su lugar." },
    { p: "¿En qué estado están más separadas las partículas?", o: ["En el gaseoso", "En el sólido", "En el líquido"], x: "Los gases tienen mucho espacio entre sus partículas, que se mueven rápido." },
    { p: "¿Qué es una fuerza?", o: ["Una interacción entre cuerpos, como empujar o tirar", "Un tipo de materia", "Un color", "Algo que solo tienen las personas"], x: "Las fuerzas no se ven, pero notamos sus efectos: mueven o deforman los objetos." },
    { p: "¿En qué unidad se mide la fuerza?", o: ["En newton", "En litros", "En kilómetros", "En grados"], x: "La fuerza se mide con un dinamómetro, en newton." },
    { p: "En un dibujo, dos flechas muestran fuerzas. ¿Cuál representa la fuerza mayor?", o: ["La flecha más larga", "La flecha más corta", "La flecha más delgada", "Las dos son iguales siempre"], x: "El largo de la flecha muestra cuánta fuerza se aplica." },
    { p: "Aprietas una plasticina y queda con la nueva forma. ¿Qué deformación tuvo?", o: ["Permanente", "Momentánea", "Ninguna"], x: "Si el objeto no recupera su forma al soltarlo, la deformación es permanente." },
    { p: "Estiras un resorte y al soltarlo vuelve a su forma. ¿Qué deformación tuvo?", o: ["Momentánea", "Permanente", "Ninguna"], x: "La deformación momentánea dura solo mientras actúa la fuerza." },
    { p: "Una tenista golpea la pelota que viene hacia ella. ¿Qué le hace la fuerza a la pelota?", o: ["Le cambia la dirección", "La hace más pesada", "La derrite", "No le hace nada"], x: "Una fuerza puede hacer que un objeto en movimiento cambie de dirección." },
    { p: "Pateas una pelota que estaba quieta. ¿Qué pasa con su rapidez?", o: ["Aumenta: empieza a moverse", "Disminuye", "Sigue quieta", "Cambia de color"], x: "Una fuerza puede poner en movimiento algo que estaba en reposo." }
  ],

  frases: [
    { f: "La masa se mide con una ___.", o: ["balanza", "regla", "brújula"] },
    { f: "El volumen es el ___ que ocupa un cuerpo.", o: ["espacio", "color", "sabor"] },
    { f: "Los líquidos toman la ___ del recipiente.", o: ["forma", "masa", "temperatura"] },
    { f: "Los gases se pueden ___ fácilmente.", o: ["comprimir", "romper", "pintar"] },
    { f: "En los sólidos las partículas están muy ___.", o: ["unidas", "separadas", "sueltas"] },
    { f: "La fuerza se mide en ___.", o: ["newton", "litros", "grados"] },
    { f: "Las fuerzas se representan con ___.", o: ["flechas", "círculos", "estrellas"] },
    { f: "Un resorte que vuelve a su forma tuvo una deformación ___.", o: ["momentánea", "permanente", "invisible"] },
    { f: "Una fuerza puede cambiar la ___ de un objeto en movimiento.", o: ["dirección", "masa", "edad"] },
    { f: "El ___ es el estado de la materia que hay en el Sol.", o: ["plasma", "sólido", "líquido"] }
  ]
});
