/* 2° básico · Matemática · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-ma-u3",
  curso: "2b", asig: "ma", n: 3,
  titulo: "Sumas y restas hasta 100, medidas, figuras y la hora",

  conceptos: [
    { t: "DOBLE", d: "Sumar dos veces el mismo número", e: "👯" },
    { t: "FAMILIA", d: "Sumas y restas hechas con los mismos tres números", e: "👨‍👩‍👧" },
    { t: "LONGITUD", d: "Lo que mide algo de una punta a la otra", e: "↔️" },
    { t: "CENTÍMETRO", d: "cm, para medir cosas cortas como un lápiz", e: "✏️" },
    { t: "METRO", d: "m, es igual a 100 centímetros", e: "🏃" },
    { t: "REGLA", d: "Sirve para medir; se parte desde el 0", e: "📏" },
    { t: "CUADRADO", d: "Figura 2D con 4 lados de igual medida", e: "🟥" },
    { t: "TRIÁNGULO", d: "Figura 2D con 3 lados y 3 vértices", e: "🔺" },
    { t: "RECTÁNGULO", d: "Figura 2D con 4 lados: 2 largos y 2 cortos", e: "🚪" },
    { t: "CÍRCULO", d: "Figura 2D redonda, sin lados", e: "⚪" },
    { t: "CUBO", d: "Figura 3D con 6 caras cuadradas", e: "🎲" },
    { t: "ESFERA", d: "Figura 3D con una sola cara curva, como una pelota", e: "⚽" },
    { t: "CONO", d: "Figura 3D con una punta llamada cúspide", e: "🍦" },
    { t: "CILINDRO", d: "Figura 3D con 2 caras circulares, como una lata", e: "🥫" },
    { t: "VÉRTICE", d: "Punto donde se juntan las aristas", e: "📍" },
    { t: "ARISTA", d: "Línea donde se juntan dos caras", e: "📐" },
    { t: "RELOJ", d: "Sirve para saber la hora", e: "⏰" },
    { t: "HORA", d: "Dura 60 minutos", e: "🕐" }
  ],

  preguntas: [
    { p: "41 + 28 = ?", o: ["69", "13", "59", "68"], x: "40 + 20 = 60 y 1 + 8 = 9. En total 69." },
    { p: "63 + 25 = ?", o: ["88", "38", "87", "98"], x: "60 + 20 = 80 y 3 + 5 = 8. En total 88." },
    { p: "77 − 11 = ?", o: ["66", "88", "67", "76"], x: "70 − 10 = 60 y 7 − 1 = 6. Queda 66." },
    { p: "91 − 30 = ?", o: ["61", "60", "121", "71"], x: "Quito 3 decenas a 91: 61." },
    { p: "Una panadería hizo 58 panes 🥖 y vendió 23. ¿Cuántos quedan?", o: ["35", "81", "25", "36"], x: "58 − 23 = 35." },
    { p: "Un curso juntó 32 latas y otro, 45. ¿Cuántas juntaron entre los dos?", o: ["77", "13", "67", "78"], x: "32 + 45 = 77." },
    { p: "Si 15 + 12 = 27, entonces 27 − 12 = ?", o: ["15", "12", "39", "27"], x: "Son de la misma familia de operaciones: 27 − 12 = 15." },
    { p: "¿Cuál es el doble de 6?", o: ["12", "6", "8", "36"], x: "6 + 6 = 12." },
    { p: "Si 7 + 7 = 14, ¿cuánto es 7 + 8?", o: ["15", "14", "13", "16"], x: "7 + 8 es el doble de 7 y uno más: 15." },
    { p: "¿Qué unidad conviene para medir un lápiz ✏️?", o: ["Centímetros", "Metros", "Horas"], x: "Las cosas cortas se miden en centímetros." },
    { p: "¿Qué unidad conviene para medir una cancha ⚽?", o: ["Metros", "Centímetros", "Minutos"], x: "Las cosas largas se miden en metros." },
    { p: "1 metro es igual a…", o: ["100 cm", "10 cm", "50 cm", "1000 cm"], x: "1 m = 100 cm." },
    { p: "Al medir con una regla 📏, ¿desde qué número se parte?", o: ["0", "1", "10"], x: "Siempre se pone el 0 en una punta del objeto." },
    { p: "¿Cuántos lados tiene un triángulo 🔺?", o: ["3", "4", "2", "5"], x: "Tri quiere decir tres: 3 lados." },
    { p: "¿Qué figura tiene 4 lados de igual medida?", o: ["Cuadrado", "Triángulo", "Círculo"], x: "El cuadrado tiene sus 4 lados iguales." },
    { p: "¿A qué figura 3D se parece una pelota ⚽?", o: ["Esfera", "Cubo", "Cono", "Cilindro"], x: "La pelota es redonda por todos lados, como una esfera." },
    { p: "¿Cuántas caras tiene un cubo 🎲?", o: ["6", "4", "8", "12"], x: "Un cubo tiene 6 caras cuadradas, como un dado." },
    { p: "¿Qué figura 3D tiene una cúspide?", o: ["Cono", "Esfera", "Cubo", "Cilindro"], x: "El cono termina en una punta llamada cúspide." },
    { p: "¿Cuántos minutos tiene una hora?", o: ["60", "30", "100", "10"], x: "1 hora = 60 minutos." },
    { p: "Son las cuatro en punto 🕓. ¿Qué hora será en media hora más?", o: ["Cuatro y media", "Cinco en punto", "Tres y media"], x: "Media hora son 30 minutos: de 4:00 pasamos a 4:30." }
  ],

  frases: [
    { f: "El doble de 5 es ___.", o: ["10", "5", "25"] },
    { f: "1 m = ___ cm", o: ["100", "10", "60"] },
    { f: "Media hora tiene ___ minutos.", o: ["30", "60", "15"] },
    { f: "Una lata 🥫 tiene forma de ___.", o: ["cilindro", "cono", "cubo"] },
    { f: "Un triángulo tiene 3 ___.", o: ["lados", "caras", "metros"] },
    { f: "Un cubo tiene 12 ___.", o: ["aristas", "caras", "vértices"] },
    { f: "La esfera tiene una sola cara ___.", o: ["curva", "cuadrada", "plana"] },
    { f: "50 + 30 = ___", o: ["80", "20", "53"] },
    { f: "86 − 40 = ___", o: ["46", "126", "82"] },
    { f: "A las 8:30 se dice «ocho y ___».", o: ["media", "cuarto", "diez"] }
  ]
});
