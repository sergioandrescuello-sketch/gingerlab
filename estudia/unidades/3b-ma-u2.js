/* 3° básico · Matemática · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-ma-u2",
  curso: "3b", asig: "ma", n: 2,
  titulo: "Patrones, multiplicación, división, figuras 3D y perímetro",

  conceptos: [
    { t: "PATRÓN", d: "Regla que sigue una secuencia de números", e: "🔄" },
    { t: "ECUACIÓN", d: "Igualdad con un número escondido que hay que encontrar", e: "⚖️" },
    { t: "INCÓGNITA", d: "El número desconocido de una ecuación", e: "❓" },
    { t: "MULTIPLICAR", d: "Sumar varias veces el mismo número", e: "✖️" },
    { t: "PRODUCTO", d: "Resultado de una multiplicación", e: "🎯" },
    { t: "DIVIDIR", d: "Separar una cantidad en partes iguales", e: "➗" },
    { t: "REPARTIR", d: "Dar a cada uno la misma cantidad", e: "🍪" },
    { t: "AGRUPAR", d: "Formar grupos con la misma cantidad", e: "🧺" },
    { t: "CUBO", d: "Figura 3D con 6 caras cuadradas", e: "🎲" },
    { t: "CILINDRO", d: "Figura 3D con dos caras circulares y una superficie curva", e: "🥫" },
    { t: "CONO", d: "Figura 3D con una base circular y una punta", e: "🍦" },
    { t: "ESFERA", d: "Figura 3D redonda, como una pelota", e: "⚽" },
    { t: "PIRÁMIDE", d: "Figura 3D con caras triangulares que se juntan en una punta", e: "🔺" },
    { t: "PRISMA", d: "Figura 3D con dos bases iguales unidas por rectángulos", e: "📦" },
    { t: "CARA", d: "Superficie plana de una figura 3D", e: "🟥" },
    { t: "ARISTA", d: "Línea donde se juntan dos caras", e: "📐" },
    { t: "VÉRTICE", d: "Punto donde se juntan varias aristas", e: "📍" },
    { t: "RED", d: "Figura plana que al doblarla arma una figura 3D", e: "✂️" },
    { t: "PERÍMETRO", d: "Medida del contorno de una figura", e: "📏" }
  ],

  preguntas: [
    { p: "¿Qué número sigue?  4, 8, 12, 16, …", o: ["20", "18", "24", "17"], x: "El patrón es sumar 4: 16 + 4 = 20." },
    { p: "¿Cuál es el patrón?  90, 80, 70, 60…", o: ["Restar 10", "Sumar 10", "Restar 1", "Restar 20"], x: "Cada número tiene 10 menos que el anterior." },
    { p: "¿Qué número falta?  3, 9, __, 21", o: ["15", "12", "18", "13"], x: "El patrón es sumar 6: 9 + 6 = 15 y 15 + 6 = 21." },
    { p: "12 + ? = 30. ¿Cuál es el número escondido?", o: ["18", "42", "28", "12"], x: "Pensamos al revés: 30 − 12 = 18." },
    { p: "? − 5 = 20. ¿Cuál es el número escondido?", o: ["25", "15", "20", "5"], x: "Pensamos al revés: 20 + 5 = 25." },
    { p: "En una balanza ⚖️ hay 6 + 4 a un lado y 7 + ? al otro. ¿Qué número la equilibra?", o: ["3", "10", "4", "17"], x: "6 + 4 = 10, y 7 + 3 = 10." },
    { p: "4 + 4 + 4 + 4 + 4 es lo mismo que…", o: ["5 • 4", "4 • 4", "4 • 20", "5 • 5"], x: "Son 5 veces 4: 5 • 4 = 20." },
    { p: "6 • 3 = ?", o: ["18", "9", "63", "15"], x: "6 veces 3: 3 + 3 + 3 + 3 + 3 + 3 = 18." },
    { p: "8 • 4 = ?", o: ["32", "12", "36", "28"], x: "8 veces 4 es 32." },
    { p: "Una araña 🕷️ tiene 8 patas. ¿Cuántas patas tienen 3 arañas?", o: ["24", "11", "16", "32"], x: "3 grupos de 8: 3 • 8 = 24." },
    { p: "Se reparten 12 galletas 🍪 entre 3 niños por igual. ¿Cuántas recibe cada uno?", o: ["4", "3", "9", "6"], x: "12 : 3 = 4, porque 3 • 4 = 12." },
    { p: "20 : 5 = ?", o: ["4", "15", "25", "5"], x: "Se forman 4 grupos de 5, porque 4 • 5 = 20." },
    { p: "Hay 18 lápices ✏️ y se guardan 6 en cada caja. ¿Cuántas cajas se llenan?", o: ["3", "12", "24", "6"], x: "18 : 6 = 3, porque 3 • 6 = 18." },
    { p: "Si 4 • 5 = 20, entonces 20 : 4 = …", o: ["5", "4", "20", "16"], x: "La división es la operación inversa de la multiplicación." },
    { p: "¿Cuántas caras tiene un cubo?", o: ["6", "4", "8", "12"], x: "Un cubo tiene 6 caras cuadradas, como un dado." },
    { p: "¿Cuántos vértices tiene un cubo?", o: ["8", "6", "12", "4"], x: "Un cubo tiene 4 vértices arriba y 4 abajo: 8." },
    { p: "¿Qué figura 3D tiene forma de pelota?", o: ["Esfera", "Cono", "Cubo", "Cilindro"], x: "La esfera es redonda por todos lados." },
    { p: "Un tarro de conservas 🥫 tiene forma de…", o: ["Cilindro", "Pirámide", "Cubo", "Esfera"], x: "Tiene dos tapas circulares y un lado curvo: es un cilindro." },
    { p: "Un cuadrado tiene lados de 5 cm. ¿Cuál es su perímetro?", o: ["20 cm", "10 cm", "25 cm", "15 cm"], x: "Se suman sus 4 lados: 5 + 5 + 5 + 5 = 20 cm." },
    { p: "Un triángulo tiene lados de 3 cm, 4 cm y 5 cm. ¿Cuál es su perímetro?", o: ["12 cm", "7 cm", "9 cm", "60 cm"], x: "3 + 4 + 5 = 12 cm." }
  ],

  frases: [
    { f: "En 2, 5, 8, 11 el patrón es sumar ___.", o: ["3", "2", "5"] },
    { f: "En una ecuación, el número desconocido se llama ___.", o: ["incógnita", "arista", "producto"] },
    { f: "3 • 5 = ___", o: ["15", "8", "35"] },
    { f: "10 • 7 = ___", o: ["70", "17", "107"] },
    { f: "Dividir es repartir en partes ___.", o: ["iguales", "distintas", "grandes"] },
    { f: "24 : 6 = ___", o: ["4", "18", "3"] },
    { f: "Un cubo tiene ___ aristas.", o: ["12", "6", "8"] },
    { f: "La línea donde se juntan dos caras es una ___.", o: ["arista", "cara", "red"] },
    { f: "El cono tiene una sola base con forma de ___.", o: ["círculo", "cuadrado", "triángulo"] },
    { f: "El perímetro es la medida del ___ de una figura.", o: ["contorno", "centro", "color"] }
  ]
});
