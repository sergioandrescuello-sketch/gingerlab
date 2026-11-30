/* 7° básico · Matemática · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "7b-ma-u3",
  curso: "7b", asig: "ma", n: 3,
  titulo: "Plano cartesiano, vectores, círculo y construcciones geométricas",

  mate: {
    gen: ["circ_per", "circ_area", "diametro", "bisectriz", "trasl", "vector"],
    problemas: [
      { p: "El punto (3, −2) se traslada con el vector (−5, 4). ¿Cuál es la nueva coordenada x?", r: "-2", x: "3 + (−5) = −2. El punto queda en (−2, 2)." },
      { p: "Una hormiga va del punto (−1, 2) al punto (4, 2). ¿Cuántas unidades avanzó hacia la derecha?", r: "5", u: "unidades", x: "4 − (−1) = 5. El vector es (5, 0)." },
      { p: "Una circunferencia tiene 9 cm de radio. ¿Cuánto mide su diámetro?", r: "18", u: "cm", x: "El diámetro mide dos radios: 2 · 9 = 18." },
      { p: "Usando π ≈ 3,14, ¿cuál es el perímetro de una circunferencia de 5 cm de radio?", r: "31,4", u: "cm", x: "2 · 3,14 · 5 = 31,4." },
      { p: "Usando π ≈ 3,14, ¿cuál es el área de un círculo de 3 cm de radio?", r: "28,26", u: "cm²", x: "π · r² = 3,14 · 9 = 28,26." },
      { p: "Una rueda mide 50 cm de diámetro. Usando π ≈ 3,14, ¿cuánto avanza en una vuelta?", r: "157", u: "cm", x: "Avanza su perímetro: 3,14 · 50 = 157." },
      { p: "Se traza la bisectriz de un ángulo de 150°. ¿Cuánto mide cada ángulo que se forma?", r: "75", u: "grados", x: "La bisectriz lo divide en dos partes iguales: 150 : 2 = 75." },
      { p: "Un segmento mide 14 cm y se traza su simetral. ¿A cuántos cm de cada extremo corta al segmento?", r: "7", u: "cm", x: "La simetral pasa por el punto medio: 14 : 2 = 7." }
    ]
  },

  conceptos: [
    { t: "ORIGEN", d: "Punto (0, 0), donde se cruzan los ejes del plano cartesiano", e: "🎯" },
    { t: "ABSCISA", d: "Primera coordenada de un punto; se mide en el eje X", e: "↔️" },
    { t: "ORDENADA", d: "Segunda coordenada de un punto; se mide en el eje Y", e: "↕️" },
    { t: "VECTOR", d: "Flecha que indica un desplazamiento, con dirección, sentido y largo", e: "➡️" },
    { t: "TRASLACIÓN", d: "Movimiento que desplaza una figura sin girarla ni cambiar su tamaño", e: "🚚" },
    { t: "CIRCUNFERENCIA", d: "Línea curva cerrada cuyos puntos están todos a la misma distancia del centro", e: "⭕" },
    { t: "CÍRCULO", d: "Región formada por la circunferencia y todo su interior", e: "🟠" },
    { t: "RADIO", d: "Segmento que une el centro con un punto de la circunferencia", e: "📍" },
    { t: "DIÁMETRO", d: "Segmento que pasa por el centro y une dos puntos de la circunferencia; mide dos radios", e: "⌀" },
    { t: "PI", d: "Número que resulta de dividir el perímetro de una circunferencia por su diámetro; vale cerca de 3,14", e: "π" },
    { t: "PARALELAS", d: "Rectas que mantienen siempre la misma distancia y nunca se cruzan", e: "🛤️" },
    { t: "PERPENDICULARES", d: "Rectas que se cortan formando ángulos rectos", e: "✚" },
    { t: "CONGRUENTES", d: "Figuras con igual forma y medidas, aunque estén en otra posición", e: "👯" },
    { t: "SIMETRAL", d: "Recta perpendicular a un segmento que pasa por su punto medio (también se llama mediatriz)", e: "✂️" },
    { t: "BISECTRIZ", d: "Semirrecta que divide un ángulo en dos ángulos iguales", e: "📐" },
    { t: "ALTURA", d: "Segmento que va desde un vértice y llega perpendicular al lado opuesto o a su prolongación", e: "🏔️" },
    { t: "BARICENTRO", d: "Punto donde se cruzan las tres transversales de gravedad de un triángulo", e: "⚖️" },
    { t: "COMPÁS", d: "Instrumento para trazar circunferencias y copiar medidas", e: "🧭" }
  ],

  preguntas: [
    { p: "¿En qué cuadrante está el punto (−3, 2)?", o: ["En el segundo", "En el primero", "En el tercero", "En el cuarto"], x: "x negativo (izquierda) e y positivo (arriba) corresponden al segundo cuadrante." },
    { p: "En el punto (5, −1), ¿cuál es la ordenada?", o: ["−1", "5", "4", "6"], x: "La ordenada es la segunda coordenada, la del eje Y." },
    { p: "¿Dónde está el punto (0, 4)?", o: ["Sobre el eje Y", "Sobre el eje X", "En el origen", "En el tercer cuadrante"], x: "Si la abscisa es 0, el punto está sobre el eje Y." },
    { p: "El punto (2, 3) se traslada según el vector (4, −1). ¿Dónde queda?", o: ["(6, 2)", "(−2, 4)", "(6, 4)", "(8, −3)"], x: "Se suman las coordenadas: 2 + 4 = 6 y 3 + (−1) = 2." },
    { p: "Un robot 🤖 va de (1, 1) a (4, 5). ¿Qué vector describe ese movimiento?", o: ["(3, 4)", "(5, 6)", "(4, 5)", "(−3, −4)"], x: "Se resta posición final menos inicial: 4 − 1 = 3 y 5 − 1 = 4." },
    { p: "Al trasladar una figura, ¿qué cambia?", o: ["Su posición", "Su tamaño", "Su forma", "Sus ángulos"], x: "Una traslación solo mueve la figura; sus medidas y forma se mantienen." },
    { p: "Si el radio de una circunferencia mide 6 cm, ¿cuánto mide su diámetro?", o: ["12 cm", "3 cm", "6 cm", "36 cm"], x: "El diámetro mide el doble del radio." },
    { p: "¿Cuál es la diferencia entre círculo y circunferencia?", o: ["La circunferencia es solo el borde; el círculo incluye el interior", "Son exactamente lo mismo", "El círculo es solo el borde", "La circunferencia es más pequeña"], x: "La circunferencia es la línea; el círculo es la superficie que encierra." },
    { p: "¿Cuál es la fórmula del perímetro de una circunferencia de radio r?", o: ["2 · π · r", "π · r²", "2 · r", "π + r"], x: "El perímetro es π por el diámetro, y el diámetro es 2r." },
    { p: "Usando π ≈ 3,14, ¿cuál es el perímetro de una circunferencia de radio 5 cm?", o: ["31,4 cm", "78,5 cm", "15,7 cm", "10 cm"], x: "2 · 3,14 · 5 = 31,4 cm." },
    { p: "¿Cuál es la fórmula del área de un círculo de radio r?", o: ["π · r²", "2 · π · r", "π · 2r", "r²"], x: "El área se obtiene multiplicando π por el radio al cuadrado." },
    { p: "Usando π ≈ 3,14, ¿cuál es el área de un círculo de radio 10 cm?", o: ["314 cm²", "62,8 cm²", "31,4 cm²", "100 cm²"], x: "3,14 · 10 · 10 = 314 cm²." },
    { p: "Una rueda 🚲 tiene 60 cm de diámetro. ¿Cuánto avanza en una vuelta completa? (π ≈ 3,14)", o: ["188,4 cm", "376,8 cm", "94,2 cm", "60 cm"], x: "Avanza su perímetro: 3,14 · 60 = 188,4 cm." },
    { p: "¿Qué forman dos rectas perpendiculares al cortarse?", o: ["Ángulos rectos", "Ángulos de 45°", "Ninguna intersección", "Una curva"], x: "Las perpendiculares se cortan formando ángulos de 90°." },
    { p: "¿Qué hace la bisectriz de un ángulo de 80°?", o: ["Lo divide en dos ángulos de 40°", "Lo duplica a 160°", "Lo corta en el punto medio de un lado", "Lo transforma en recto"], x: "La bisectriz divide el ángulo en dos partes iguales." },
    { p: "¿Cómo se llama el punto donde se cruzan las tres simetrales de un triángulo?", o: ["Circuncentro", "Baricentro", "Ortocentro", "Incentro"], x: "El circuncentro es el centro de la circunferencia que pasa por los tres vértices." },
    { p: "¿Cómo se llama el punto donde se cruzan las tres bisectrices de un triángulo?", o: ["Incentro", "Circuncentro", "Baricentro", "Ortocentro"], x: "El incentro es el centro de la circunferencia inscrita en el triángulo." },
    { p: "¿Cómo se llama el punto donde se cruzan las alturas de un triángulo?", o: ["Ortocentro", "Incentro", "Baricentro", "Origen"], x: "Las alturas (o sus prolongaciones) se cortan en el ortocentro." },
    { p: "Una transversal de gravedad une un vértice con…", o: ["el punto medio del lado opuesto", "el centro de la circunferencia", "otro vértice", "el lado opuesto en ángulo recto"], x: "La transversal de gravedad va del vértice al punto medio del lado de enfrente." },
    { p: "Dos triángulos tienen sus tres lados de igual medida, pero uno está girado. ¿Cómo son?", o: ["Congruentes", "Paralelos", "Distintos", "Perpendiculares"], x: "Son congruentes: igual forma y medidas, sin importar la posición." }
  ],

  frases: [
    { f: "El punto (0, 0) del plano cartesiano se llama ___.", o: ["origen", "vértice", "centro"] },
    { f: "La primera coordenada de un punto se llama ___.", o: ["abscisa", "ordenada", "radio"] },
    { f: "Un ___ indica hacia dónde y cuánto se desplaza un punto.", o: ["vector", "círculo", "diámetro"] },
    { f: "El diámetro mide el ___ que el radio.", o: ["doble", "triple", "mismo"] },
    { f: "El número π vale aproximadamente ___.", o: ["3,14", "2,5", "4,13"] },
    { f: "Las rectas ___ nunca se cruzan.", o: ["paralelas", "perpendiculares", "secantes"] },
    { f: "La simetral de un segmento pasa por su punto ___.", o: ["medio", "final", "inicial"] },
    { f: "La ___ divide un ángulo en dos ángulos iguales.", o: ["bisectriz", "altura", "simetral"] },
    { f: "Las transversales de gravedad se cruzan en el ___.", o: ["baricentro", "ortocentro", "incentro"] },
    { f: "Para trazar una circunferencia se usa un ___.", o: ["compás", "transportador", "termómetro"] }
  ]
});
