/* 5° básico · Matemática · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-ma-u2",
  curso: "5b", asig: "ma", n: 2,
  titulo: "Medidas de longitud, rectas, área y plano cartesiano",

  mate: {
    gen: ["g5_long", "g5_perim", "g5_area_rect", "g5_area_tri", "g5_area_par", "g5_area_trap"],
    problemas: [
      { p: "Camila corrió 3 km y 400 m. ¿Cuántos metros corrió?", r: "3400", u: "m", x: "3 km = 3 000 m, y 3 000 + 400 = 3 400 m." },
      { p: "Una cinta mide 2 m. Se cortan 65 cm. ¿Cuántos centímetros quedan?", r: "135", u: "cm", x: "2 m = 200 cm, y 200 − 65 = 135 cm." },
      { p: "Un jardín rectangular mide 9 m por 6 m. ¿Cuántos metros de reja se necesitan para rodearlo?", r: "30", u: "m", x: "Es el perímetro: 9 + 6 + 9 + 6 = 30 m." },
      { p: "Una pieza rectangular mide 5 m por 4 m. ¿Cuántos metros cuadrados de piso tiene?", r: "20", u: "m²", x: "Área = 5 • 4 = 20 m²." },
      { p: "Un banderín triangular tiene 30 cm de base y 40 cm de altura. ¿Cuál es su área?", r: "600", u: "cm²", x: "30 • 40 : 2 = 600 cm²." },
      { p: "El lado de un cuadrado mide 8 cm. ¿Cuál es su área?", r: "64", u: "cm²", x: "8 • 8 = 64 cm²." },
      { p: "Un trapecio tiene bases de 10 cm y 6 cm y una altura de 4 cm. ¿Cuál es su área?", r: "32", u: "cm²", x: "(10 + 6) • 4 : 2 = 32 cm²." },
      { p: "Una lombriz mide 85 mm y otra mide 6 cm. ¿Cuántos milímetros más mide la primera?", r: "25", u: "mm", x: "6 cm = 60 mm, y 85 − 60 = 25 mm." }
    ]
  },

  conceptos: [
    { t: "KILÓMETRO", d: "Mil metros", e: "🛣️" },
    { t: "METRO", d: "Cien centímetros", e: "📏" },
    { t: "CENTÍMETRO", d: "Diez milímetros", e: "✏️" },
    { t: "MILÍMETRO", d: "La décima parte de un centímetro", e: "🐜" },
    { t: "PERPENDICULARES", d: "Rectas que se cortan formando ángulos rectos", e: "➕" },
    { t: "PARALELAS", d: "Rectas que nunca se cortan y siempre están a la misma distancia", e: "🛤️" },
    { t: "INTERSECCIÓN", d: "Punto donde se cortan dos rectas", e: "❌" },
    { t: "ARISTA", d: "Línea donde se juntan dos caras de un cuerpo", e: "📦" },
    { t: "CARA", d: "Superficie plana de un cuerpo geométrico", e: "🎲" },
    { t: "VÉRTICE", d: "Punto donde se juntan dos lados o varias aristas", e: "📍" },
    { t: "CONGRUENTES", d: "Figuras con la misma forma y el mismo tamaño", e: "👯" },
    { t: "ÁREA", d: "Medida de la superficie que cubre una figura", e: "🟩" },
    { t: "PERÍMETRO", d: "Medida del borde o contorno de una figura", e: "🔲" },
    { t: "CENTÍMETRO CUADRADO", d: "Cuadrado de 1 cm por lado; se usa para medir áreas", e: "◻️" },
    { t: "BASE", d: "Lado sobre el que se mide la altura de una figura", e: "⬛" },
    { t: "ALTURA", d: "Segmento perpendicular a la base que llega al vértice o lado opuesto", e: "⬆️" },
    { t: "TRAPECIO", d: "Cuadrilátero con solo un par de lados paralelos", e: "🔶" },
    { t: "PARALELOGRAMO", d: "Cuadrilátero con dos pares de lados paralelos", e: "🔷" },
    { t: "COORDENADAS", d: "Par de números que indica dónde está un punto en el plano", e: "🗺️" },
    { t: "ORIGEN", d: "El punto (0, 0) del plano cartesiano", e: "🎯" }
  ],

  preguntas: [
    { p: "¿Cuántos metros hay en 3 km?", o: ["3 000 m", "300 m", "30 m", "30 000 m"], x: "1 km = 1 000 m, entonces 3 km = 3 • 1 000 = 3 000 m." },
    { p: "2 m y 35 cm es lo mismo que…", o: ["235 cm", "2 035 cm", "37 cm", "2 350 cm"], x: "2 m = 200 cm. 200 + 35 = 235 cm." },
    { p: "¿Cuántos centímetros son 80 mm?", o: ["8 cm", "80 cm", "800 cm", "0 cm"], x: "10 mm forman 1 cm, así que 80 mm son 80 : 10 = 8 cm." },
    { p: "¿Qué unidad conviene para medir la distancia entre dos ciudades? 🏙️", o: ["Kilómetro", "Milímetro", "Centímetro"], x: "Las distancias largas se miden en kilómetros." },
    { p: "Dos rectas que se cortan formando cuatro ángulos rectos son…", o: ["Perpendiculares", "Paralelas", "Curvas"], x: "Las rectas perpendiculares forman ángulos de 90°." },
    { p: "¿Cuál de estos es un ejemplo de líneas paralelas?", o: ["Los dos rieles de una línea de tren", "Las dos líneas de la letra X", "Los bordes de la esquina de una hoja"], x: "Los rieles van siempre a la misma distancia y nunca se juntan." },
    { p: "¿Cuántas aristas tiene un cubo?", o: ["12", "6", "8", "4"], x: "Un cubo tiene 6 caras, 8 vértices y 12 aristas." },
    { p: "En un rectángulo, los lados opuestos son…", o: ["Paralelos y de igual medida", "Perpendiculares", "De distinta medida"], x: "Los lados de enfrente nunca se cortan y miden lo mismo." },
    { p: "Dos figuras son congruentes cuando…", o: ["Tienen la misma forma y el mismo tamaño", "Tienen la misma forma pero distinto tamaño", "Tienen el mismo color"], x: "Si una figura calza exactamente sobre la otra, son congruentes." },
    { p: "¿Cuál es el área de un rectángulo de 8 cm de largo y 5 cm de ancho?", o: ["40 cm²", "26 cm²", "13 cm²", "40 cm"], x: "Área = largo • ancho = 8 • 5 = 40 cm². Se mide en unidades cuadradas." },
    { p: "¿Cuál es el perímetro de un rectángulo de 8 cm de largo y 5 cm de ancho?", o: ["26 cm", "40 cm", "13 cm", "26 cm²"], x: "Perímetro = 8 + 5 + 8 + 5 = 26 cm." },
    { p: "Un cuadrado tiene 36 cm de perímetro. ¿Cuánto mide cada lado?", o: ["9 cm", "6 cm", "18 cm", "12 cm"], x: "El cuadrado tiene 4 lados iguales: 36 : 4 = 9 cm." },
    { p: "Un cuadrado tiene 49 cm² de área. ¿Cuánto mide cada lado?", o: ["7 cm", "12 cm", "24 cm", "9 cm"], x: "Busco un número que multiplicado por sí mismo dé 49: 7 • 7 = 49." },
    { p: "Un rectángulo tiene 24 cm² de área y uno de sus lados mide 6 cm. ¿Cuánto mide el otro?", o: ["4 cm", "18 cm", "6 cm", "12 cm"], x: "6 • ? = 24, y 24 : 6 = 4 cm." },
    { p: "¿Cuál es el área de un triángulo de base 10 cm y altura 6 cm?", o: ["30 cm²", "60 cm²", "16 cm²", "32 cm²"], x: "Área del triángulo = base • altura : 2 = 10 • 6 : 2 = 30 cm²." },
    { p: "¿Cuál es el área de un paralelogramo de base 9 cm y altura 4 cm?", o: ["36 cm²", "18 cm²", "13 cm²", "26 cm²"], x: "Área del paralelogramo = base • altura = 9 • 4 = 36 cm²." },
    { p: "Un trapecio tiene bases de 6 cm y 4 cm y una altura de 5 cm. ¿Cuál es su área?", o: ["25 cm²", "50 cm²", "15 cm²", "120 cm²"], x: "Sumo las bases y multiplico por la altura: (6 + 4) • 5 = 50. Luego divido por 2: 25 cm²." },
    { p: "Una figura se forma con un rectángulo de 6 cm por 2 cm y un cuadrado de 2 cm de lado. ¿Cuál es su área?", o: ["16 cm²", "12 cm²", "10 cm²", "24 cm²"], x: "Rectángulo: 6 • 2 = 12 cm². Cuadrado: 2 • 2 = 4 cm². Total: 16 cm²." },
    { p: "En el punto (3, 5) del plano cartesiano, ¿qué indica el 3?", o: ["Cuánto se avanza hacia la derecha", "Cuánto se sube", "Cuánto se baja"], x: "El primer número va en el eje horizontal (X) y el segundo en el vertical (Y)." },
    { p: "¿Qué punto está sobre el eje vertical (Y)?", o: ["(0, 4)", "(4, 0)", "(2, 2)", "(4, 4)"], x: "Si el primer número es 0, no se avanza a la derecha: el punto queda sobre el eje Y." }
  ],

  frases: [
    { f: "1 km = ___ m", o: ["1 000", "100", "10"] },
    { f: "1 m = ___ cm", o: ["100", "10", "1 000"] },
    { f: "1 cm = ___ mm", o: ["10", "100", "1 000"] },
    { f: "Las rectas ___ nunca se cortan.", o: ["paralelas", "perpendiculares", "curvas"] },
    { f: "Las rectas perpendiculares forman ángulos ___.", o: ["rectos", "agudos", "obtusos"] },
    { f: "El área de un rectángulo se calcula multiplicando el largo por el ___.", o: ["ancho", "perímetro", "vértice"] },
    { f: "El área de un triángulo es la base por la altura, dividido por ___.", o: ["2", "3", "4"] },
    { f: "El área se mide en unidades ___.", o: ["cuadradas", "de masa", "de tiempo"] },
    { f: "Dos figuras con igual forma y tamaño son ___.", o: ["congruentes", "paralelas", "perpendiculares"] },
    { f: "El punto (0, 0) del plano cartesiano se llama ___.", o: ["origen", "vértice", "arista"] }
  ]
});
