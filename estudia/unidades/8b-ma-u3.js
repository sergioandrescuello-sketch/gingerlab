/* 8° básico · Matemática · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "8b-ma-u3",
  curso: "8b", asig: "ma", n: 3,
  titulo: "Teorema de Pitágoras, transformaciones isométricas, prismas y cilindros",

  mate: {
    gen: ["pit_hip", "pit_cat", "vol_prisma", "area_prisma", "vol_cil"],
    problemas: [
      { p: "Una escalera de 13 m se apoya en un muro, con su base a 5 m de él. ¿A qué altura toca el muro?", r: "12", u: "m", x: "13² − 5² = 169 − 25 = 144, y √144 = 12." },
      { p: "Una pantalla mide 30 cm de ancho y 40 cm de alto. ¿Cuánto mide su diagonal?", r: "50", u: "cm", x: "30² + 40² = 900 + 1 600 = 2 500, y √2 500 = 50." },
      { p: "El hilo tirante de un volantín mide 25 m. El volantín está sobre un punto a 7 m de la niña. ¿A qué altura vuela? (no cuentes la altura de la niña)", r: "24", u: "m", x: "25² − 7² = 625 − 49 = 576, y √576 = 24." },
      { p: "Una pecera mide 50 cm × 30 cm × 40 cm. ¿Cuántos litros de agua le caben? (1 litro = 1 000 cm³)", r: "60", u: "litros", x: "50 · 30 · 40 = 60 000 cm³, que son 60 litros." },
      { p: "¿Cuánto cartón se necesita para una caja cerrada de 10 cm × 6 cm × 5 cm?", r: "280", u: "cm²", x: "2 · (10 · 6 + 6 · 5 + 10 · 5) = 2 · 140 = 280." },
      { p: "Un tarro cilíndrico tiene 3 cm de radio y 10 cm de altura. Usando π ≈ 3,14, ¿cuál es su volumen?", r: "282,6", u: "cm³", x: "3,14 · 3² · 10 = 3,14 · 90 = 282,6." },
      { p: "El punto (−2, 5) se traslada con el vector (6, −3). ¿Cuál es la coordenada x del punto nuevo?", r: "4", x: "Se suma la x del vector: −2 + 6 = 4. El punto queda en (4, 2)." },
      { p: "Un cubo tiene 125 cm³ de volumen. ¿Cuánto mide su arista?", r: "5", u: "cm", x: "5 · 5 · 5 = 125." }
    ]
  },

  conceptos: [
    { t: "PITÁGORAS", d: "Matemático griego; su teorema relaciona los lados de un triángulo rectángulo", e: "📜" },
    { t: "HIPOTENUSA", d: "Lado más largo de un triángulo rectángulo, opuesto al ángulo recto", e: "📐" },
    { t: "CATETO", d: "Cada uno de los dos lados que forman el ángulo recto", e: "📏" },
    { t: "RECTÁNGULO", d: "Triángulo que tiene un ángulo de 90°", e: "◺" },
    { t: "TRÍO PITAGÓRICO", d: "Tres números naturales que cumplen a² + b² = c², como 3, 4 y 5", e: "3️⃣" },
    { t: "ISOMETRÍA", d: "Transformación que mueve una figura sin cambiar su forma ni su tamaño", e: "🧩" },
    { t: "TRASLACIÓN", d: "Desplazamiento de todos los puntos de una figura en la misma dirección, sentido y distancia", e: "➡️" },
    { t: "VECTOR", d: "Flecha que describe una traslación: dirección, sentido y magnitud", e: "↗️" },
    { t: "ROTACIÓN", d: "Giro de una figura en torno a un punto fijo, en cierto ángulo", e: "🔄" },
    { t: "CENTRO", d: "Punto fijo en torno al cual gira una figura en una rotación", e: "📍" },
    { t: "REFLEXIÓN", d: "Transformación que refleja una figura como en un espejo, respecto de una recta", e: "🪞" },
    { t: "EJE", d: "Recta respecto de la cual se refleja una figura", e: "┃" },
    { t: "COMPOSICIÓN", d: "Aplicar una transformación isométrica después de otra", e: "🔗" },
    { t: "PRISMA", d: "Cuerpo con dos bases poligonales iguales y paralelas, y caras laterales rectangulares", e: "🧱" },
    { t: "CILINDRO", d: "Cuerpo con dos bases circulares iguales y una cara lateral curva", e: "🥫" },
    { t: "VOLUMEN", d: "Espacio que ocupa un cuerpo; en prismas y cilindros es área de la base por altura", e: "🧊" },
    { t: "ÁREA", d: "Medida de la superficie; en un cuerpo, la suma de todas sus caras", e: "🟦" },
    { t: "RADIO", d: "Distancia del centro de un círculo a su borde", e: "⭕" }
  ],

  preguntas: [
    { p: "¿Qué dice el teorema de Pitágoras en un triángulo rectángulo de catetos a y b e hipotenusa c?", o: ["a² + b² = c²", "a + b = c", "a² − b² = c²", "a · b = c²"], x: "La suma de los cuadrados de los catetos es igual al cuadrado de la hipotenusa." },
    { p: "Los catetos de un triángulo rectángulo miden 6 cm y 8 cm. ¿Cuánto mide la hipotenusa?", o: ["10 cm", "14 cm", "48 cm", "100 cm"], x: "6² + 8² = 36 + 64 = 100, y √100 = 10." },
    { p: "La hipotenusa mide 13 cm y un cateto 5 cm. ¿Cuánto mide el otro cateto?", o: ["12 cm", "8 cm", "18 cm", "144 cm"], x: "13² − 5² = 169 − 25 = 144, y √144 = 12." },
    { p: "Un triángulo tiene lados de 8, 15 y 17 cm. ¿Es rectángulo?", o: ["Sí, porque 8² + 15² = 17²", "No, porque 8 + 15 ≠ 17", "Solo si es equilátero", "No se puede saber"], x: "64 + 225 = 289 = 17². Por el recíproco del teorema, es rectángulo." },
    { p: "¿Cuál de estos tríos NO es pitagórico?", o: ["4, 5 y 6", "3, 4 y 5", "6, 8 y 10", "5, 12 y 13"], x: "4² + 5² = 16 + 25 = 41, y 6² = 36. No son iguales." },
    { p: "Una escalera 🪜 de 5 m se apoya en un muro, con su pie a 3 m del muro. ¿A qué altura llega?", o: ["4 m", "2 m", "8 m", "√34 m"], x: "La escalera es la hipotenusa: 5² − 3² = 25 − 9 = 16, y √16 = 4." },
    { p: "¿Cuánto mide la diagonal de un rectángulo de 9 cm por 12 cm?", o: ["15 cm", "21 cm", "√21 cm", "108 cm"], x: "9² + 12² = 81 + 144 = 225, y √225 = 15." },
    { p: "¿Qué tienen en común todas las transformaciones isométricas?", o: ["Conservan la forma y el tamaño", "Agrandan la figura", "Cambian los ángulos", "Achican la figura"], x: "Isometría significa «igual medida»: la figura solo cambia de posición u orientación." },
    { p: "El punto (2, −1) se traslada 3 a la derecha y 4 hacia arriba. ¿Dónde queda?", o: ["(5, 3)", "(−1, 3)", "(5, −5)", "(6, 2)"], x: "Se suma el vector (3, 4): 2 + 3 = 5 y −1 + 4 = 3." },
    { p: "Un punto se trasladó de (1, 4) a (−2, 6). ¿Cuál es el vector de traslación?", o: ["(−3, 2)", "(3, −2)", "(−1, 10)", "(−2, 6)"], x: "Final menos inicial: −2 − 1 = −3 y 6 − 4 = 2." },
    { p: "Al reflejar el punto (3, 5) respecto del eje X, ¿qué punto se obtiene?", o: ["(3, −5)", "(−3, 5)", "(−3, −5)", "(5, 3)"], x: "Respecto del eje X, la abscisa se mantiene y la ordenada cambia de signo." },
    { p: "Al reflejar el punto (−4, 2) respecto del eje Y, ¿qué punto se obtiene?", o: ["(4, 2)", "(−4, −2)", "(4, −2)", "(2, −4)"], x: "Respecto del eje Y, cambia de signo la abscisa y la ordenada se mantiene." },
    { p: "Si el punto (3, 1) se rota en 180° con centro en el origen, ¿dónde queda?", o: ["(−3, −1)", "(1, 3)", "(−1, 3)", "(3, −1)"], x: "Una rotación de 180° en torno al origen cambia el signo de ambas coordenadas." },
    { p: "Si el punto (2, 0) se rota en 90° en sentido antihorario con centro en el origen, ¿dónde queda?", o: ["(0, 2)", "(0, −2)", "(−2, 0)", "(2, 2)"], x: "Estaba sobre el eje X a la derecha; al girar un cuarto de vuelta antihorario queda sobre el eje Y, arriba." },
    { p: "En una reflexión, ¿cómo es el segmento que une un punto con su imagen respecto del eje?", o: ["Perpendicular al eje", "Paralelo al eje", "Igual al eje", "Siempre horizontal"], x: "El punto y su imagen están a la misma distancia del eje, y el segmento que los une forma 90° con él." },
    { p: "¿Cuál es el volumen de una caja de 3 cm × 4 cm × 5 cm?", o: ["60 cm³", "12 cm³", "47 cm³", "94 cm³"], x: "Volumen = área de la base por altura: 3 · 4 · 5 = 60." },
    { p: "¿Cuál es el área total de un cubo de arista 3 cm?", o: ["54 cm²", "27 cm²", "9 cm²", "36 cm²"], x: "El cubo tiene 6 caras de 3 · 3 = 9 cm²: 6 · 9 = 54." },
    { p: "¿Cuál es la fórmula del volumen de un cilindro de radio r y altura h?", o: ["π · r² · h", "2 · π · r · h", "π · r · h", "π · r²"], x: "Se multiplica el área de la base circular (π · r²) por la altura." },
    { p: "Usando π ≈ 3,14, ¿cuál es el volumen de un cilindro de radio 2 cm y altura 5 cm?", o: ["62,8 cm³", "31,4 cm³", "20 cm³", "125,6 cm³"], x: "3,14 · 2² · 5 = 3,14 · 4 · 5 = 62,8." },
    { p: "Un prisma triangular tiene una base de 6 cm² de área y 10 cm de altura. ¿Cuál es su volumen?", o: ["60 cm³", "16 cm³", "30 cm³", "36 cm³"], x: "Volumen = área de la base · altura = 6 · 10 = 60." }
  ],

  frases: [
    { f: "El lado más largo de un triángulo rectángulo es la ___.", o: ["hipotenusa", "altura", "mediana"] },
    { f: "Los lados que forman el ángulo recto se llaman ___.", o: ["catetos", "hipotenusas", "diagonales"] },
    { f: "Los números 3, 4 y 5 forman un trío ___.", o: ["pitagórico", "primo", "periódico"] },
    { f: "Una traslación se puede representar con un ___.", o: ["vector", "eje", "ángulo"] },
    { f: "En una rotación, la figura gira en torno a un ___.", o: ["centro", "eje de simetría", "vector"] },
    { f: "En una reflexión, la figura se refleja respecto de un ___.", o: ["eje", "vector", "radio"] },
    { f: "Las transformaciones isométricas conservan la forma y el ___ de la figura.", o: ["tamaño", "lugar", "color"] },
    { f: "El volumen de un prisma es el área de la base multiplicada por la ___.", o: ["altura", "arista", "diagonal"] },
    { f: "Las bases de un cilindro son dos ___.", o: ["círculos", "cuadrados", "triángulos"] },
    { f: "El área lateral de un cilindro, al desarmarlo, es un ___.", o: ["rectángulo", "círculo", "triángulo"] }
  ]
});
