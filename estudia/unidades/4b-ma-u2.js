/* 4° básico · Matemática · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-ma-u2",
  curso: "4b", asig: "ma", n: 2,
  titulo: "Ángulos, vistas de figuras 3D, ubicación y movimientos de figuras",

  mate: {
    gen: ["b4_giro", "b4_reloj", "b4_falta", "b4_cuerpos"],
    problemas: [
      { p: "¿Cuántos grados son media vuelta?", r: "180", u: "°", x: "Una vuelta son 360°, y la mitad es 180°." },
      { p: "Un ángulo recto se divide en dos ángulos. Uno mide 40°. ¿Cuánto mide el otro?", r: "50", u: "°", x: "El recto mide 90°: 90 − 40 = 50." },
      { p: "¿Cuántos grados son tres cuartos de vuelta?", r: "270", u: "°", x: "Un cuarto son 90°: 3 • 90 = 270." },
      { p: "¿Cuántas caras tiene una caja de zapatos (un prisma rectangular)?", r: "6", u: "caras", x: "Arriba, abajo, adelante, atrás y los dos lados: 6 caras." },
      { p: "¿Cuántas aristas tiene un cubo?", r: "12", u: "aristas", x: "4 arriba, 4 abajo y 4 verticales: 12." },
      { p: "¿Cuántos ejes de simetría tiene un cuadrado?", r: "4", u: "ejes", x: "2 por la mitad de los lados y 2 por las diagonales." },
      { p: "Una hormiga está en la casilla B2 y avanza 3 casillas hacia arriba. ¿En qué fila queda?", r: "5", x: "La fila sube de 2 a 2 + 3 = 5. Queda en B5." },
      { p: "¿Qué ángulo forman las manecillas del reloj a las 2:00?", r: "60", u: "°", x: "De un número al siguiente hay 30°: 2 • 30 = 60." }
    ]
  },

  conceptos: [
    { t: "ÁNGULO", d: "Abertura entre dos lados que parten de un mismo punto", e: "📐" },
    { t: "VÉRTICE", d: "Punto donde se juntan los dos lados de un ángulo", e: "📍" },
    { t: "GRADO", d: "Unidad para medir ángulos; se escribe °", e: "🌡️" },
    { t: "TRANSPORTADOR", d: "Instrumento con forma de media luna para medir y dibujar ángulos", e: "🌗" },
    { t: "ÁNGULO RECTO", d: "Mide exactamente 90°", e: "⬛" },
    { t: "AGUDO", d: "Ángulo que mide menos de 90°", e: "🔺" },
    { t: "OBTUSO", d: "Ángulo que mide más de 90° y menos de 180°", e: "🪭" },
    { t: "PRISMA", d: "Figura 3D con dos bases iguales y caras laterales rectangulares", e: "📦" },
    { t: "PIRÁMIDE", d: "Figura 3D con una base y caras triangulares que se juntan en un punto", e: "🔻" },
    { t: "CILINDRO", d: "Figura 3D con dos bases circulares, como una lata", e: "🥫" },
    { t: "CONO", d: "Figura 3D con una base circular y una punta", e: "🍦" },
    { t: "ESFERA", d: "Figura 3D redonda que desde cualquier lado se ve como un círculo", e: "⚽" },
    { t: "VISTA SUPERIOR", d: "Cómo se ve una figura 3D mirada desde arriba", e: "🦅" },
    { t: "EJE DE SIMETRÍA", d: "Línea que divide una figura en dos mitades que coinciden", e: "🦋" },
    { t: "TRASLACIÓN", d: "Mover una figura sin girarla ni darla vuelta", e: "➡️" },
    { t: "REFLEXIÓN", d: "Dar vuelta una figura como si se viera en un espejo", e: "🪞" },
    { t: "ROTACIÓN", d: "Girar una figura alrededor de un punto", e: "🔄" },
    { t: "LOCALIZACIÓN ABSOLUTA", d: "Ubicar un lugar con una letra y un número exactos, como C4", e: "🗺️" },
    { t: "LOCALIZACIÓN RELATIVA", d: "Ubicar algo según otro lugar: «a la derecha de la plaza»", e: "🧭" }
  ],

  preguntas: [
    { p: "Un ángulo de 35° es…", o: ["Agudo", "Recto", "Obtuso"], x: "35° es menos que 90°, así que es agudo." },
    { p: "Un ángulo de 120° es…", o: ["Obtuso", "Agudo", "Recto"], x: "120° es más que 90° y menos que 180°: es obtuso." },
    { p: "¿Cuál de estos ángulos es el mayor?", o: ["100°", "90°", "80°", "45°"], x: "Mientras más grados, más abierto es el ángulo." },
    { p: "A las 3:00 🕒, las manecillas del reloj forman un ángulo de…", o: ["90°", "180°", "30°", "60°"], x: "Una apunta al 12 y la otra al 3: forman un ángulo recto." },
    { p: "A las 6:00 🕕, las manecillas forman un ángulo de…", o: ["180°", "90°", "60°"], x: "Una apunta al 12 y la otra al 6: forman una línea recta, 180°." },
    { p: "Para medir un ángulo, el centro del transportador se pone sobre…", o: ["El vértice", "La punta de un lado", "Cualquier lugar"], x: "El centro va en el vértice y la línea del 0 sobre uno de los lados." },
    { p: "Un cilindro parado, mirado desde arriba, se ve como…", o: ["Un círculo", "Un rectángulo", "Un triángulo"], x: "Desde arriba solo se ve su base redonda." },
    { p: "Un cilindro parado, mirado de frente, se ve como…", o: ["Un rectángulo", "Un círculo", "Un triángulo"], x: "De frente se ve su lado, que tiene forma de rectángulo." },
    { p: "Un cono parado, mirado de frente, se ve como…", o: ["Un triángulo", "Un círculo", "Un cuadrado"], x: "De frente se ven la punta y la base: un triángulo." },
    { p: "¿Qué figura 3D se ve como un círculo desde cualquier lado?", o: ["La esfera", "El cono", "El cubo", "La pirámide"], x: "La esfera es igual de redonda por todos lados." },
    { p: "Una pirámide de base cuadrada, mirada desde arriba, se ve como…", o: ["Un cuadrado", "Un círculo", "Un rectángulo largo"], x: "Desde arriba se ve el contorno de su base cuadrada, con líneas que van a la punta." },
    { p: "¿Cuántos ejes de simetría tiene un cuadrado?", o: ["4", "2", "1", "0"], x: "Dos ejes pasan por el medio de los lados y dos por las esquinas." },
    { p: "¿Qué letra es simétrica?", o: ["A", "F", "G", "J"], x: "Una línea vertical por el centro divide la A en dos mitades iguales." },
    { p: "En una cuadrícula, «D2» indica…", o: ["La columna D y la fila 2", "4 pasos y 2 saltos", "La fila D y la columna D"], x: "Esa es una localización absoluta: letra de la columna y número de la fila." },
    { p: "¿Cuál es una localización relativa?", o: ["La biblioteca está al lado del banco", "La biblioteca está en B5", "La biblioteca está en la columna C, fila 1"], x: "La relativa usa otro lugar como referencia." },
    { p: "Si una figura se mueve 3 cuadros a la derecha sin girar, se hizo una…", o: ["Traslación", "Rotación", "Reflexión"], x: "Trasladar es deslizar la figura sin girarla ni darla vuelta." },
    { p: "Si una figura queda como vista en un espejo 🪞, se hizo una…", o: ["Reflexión", "Traslación", "Rotación"], x: "La reflexión la da vuelta, como un espejo." },
    { p: "En una traslación, reflexión o rotación, la figura cambia…", o: ["Solo su posición", "Su tamaño", "Su forma"], x: "Son transformaciones isométricas: la figura no cambia de forma ni de tamaño." },
    { p: "Un cuarto de vuelta es un giro de…", o: ["90°", "180°", "45°", "360°"], x: "Una vuelta completa es 360°; un cuarto de ella es 90°." },
    { p: "Media vuelta es un giro de…", o: ["180°", "90°", "360°", "100°"], x: "La mitad de 360° es 180°." }
  ],

  frases: [
    { f: "Un ángulo recto mide ___ grados.", o: ["90", "180", "45"] },
    { f: "Un ángulo ___ mide menos de 90°.", o: ["agudo", "obtuso", "recto"] },
    { f: "Los ángulos se miden con el ___.", o: ["transportador", "compás", "termómetro"] },
    { f: "Desde arriba, una esfera se ve como un ___.", o: ["círculo", "cuadrado", "triángulo"] },
    { f: "De frente, un cono se ve como un ___.", o: ["triángulo", "círculo", "rectángulo"] },
    { f: "Girar una figura alrededor de un punto es una ___.", o: ["rotación", "traslación", "reflexión"] },
    { f: "Una figura reflejada queda como vista en un ___.", o: ["espejo", "reloj", "cubo"] },
    { f: "La línea que divide una figura en dos mitades iguales es el ___ de simetría.", o: ["eje", "ángulo", "vértice"] },
    { f: "Una vuelta completa mide ___ grados.", o: ["360", "180", "90"] },
    { f: "En la cuadrícula, B3 es la columna B y la ___ 3.", o: ["fila", "vuelta", "figura"] }
  ]
});
