/* 2° básico · Matemática · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-ma-u4",
  curso: "2b", asig: "ma", n: 4,
  titulo: "Multiplicación, patrones, gráficos y azar",

  conceptos: [
    { t: "MULTIPLICAR", d: "Sumar varias veces el mismo número", e: "✖️" },
    { t: "VECES", d: "Cuántas veces se repite un grupo", e: "🔁" },
    { t: "GRUPO", d: "Varios elementos juntos, todos con la misma cantidad", e: "🧺" },
    { t: "PATRÓN", d: "Regla que se repite en una secuencia", e: "🔄" },
    { t: "SECUENCIA", d: "Números o figuras que siguen un orden", e: "🔢" },
    { t: "DATOS", d: "Información que se reúne para responder una pregunta", e: "🗂️" },
    { t: "ENCUESTA", d: "Preguntar lo mismo a varias personas", e: "🙋" },
    { t: "CONTEO", d: "Marcas / que se anotan para contar", e: "✍️" },
    { t: "TABLA", d: "Ordena los datos en filas y columnas", e: "📋" },
    { t: "PICTOGRAMA", d: "Gráfico que muestra los datos con dibujos", e: "🖼️" },
    { t: "GRÁFICO", d: "Muestra datos con barras, bloques o dibujos", e: "📊" },
    { t: "BLOQUE", d: "Cuadrito que se pinta por cada dato", e: "🟦" },
    { t: "DADO", d: "Cubo con puntos del 1 al 6", e: "🎲" },
    { t: "MONEDA", d: "Al lanzarla puede salir cara o sello", e: "🪙" },
    { t: "AZAR", d: "Cuando no se puede saber antes qué va a salir", e: "🍀" },
    { t: "RESULTADO", d: "Lo que sale al lanzar un dado o una moneda", e: "🎯" }
  ],

  preguntas: [
    { p: "2 + 2 + 2 es lo mismo que…", o: ["3 • 2", "2 • 2", "6 • 6", "3 • 3"], x: "Son 3 veces 2: 3 • 2 = 6." },
    { p: "5 • 2 = ?", o: ["10", "7", "52", "25"], x: "5 veces 2: 2 + 2 + 2 + 2 + 2 = 10." },
    { p: "3 • 10 = ?", o: ["30", "13", "310", "10"], x: "3 veces 10: 10 + 10 + 10 = 30." },
    { p: "7 • 2 = ?", o: ["14", "9", "72", "12"], x: "7 veces 2 es 14." },
    { p: "4 • 5 = ?", o: ["20", "9", "45", "15"], x: "4 veces 5: 5 + 5 + 5 + 5 = 20." },
    { p: "Hay 4 bolsas con 5 dulces 🍬 cada una. ¿Cuántos dulces hay?", o: ["20", "9", "45", "15"], x: "4 grupos de 5: 4 • 5 = 20." },
    { p: "Una bicicleta 🚲 tiene 2 ruedas. ¿Cuántas ruedas tienen 6 bicicletas?", o: ["12", "8", "6", "10"], x: "6 grupos de 2: 6 • 2 = 12." },
    { p: "Cada mano ✋ tiene 5 dedos. ¿Cuántos dedos hay en 3 manos?", o: ["15", "8", "10", "35"], x: "5 + 5 + 5 = 15." },
    { p: "¿Qué número sigue?  2, 4, 6, 8, …", o: ["10", "9", "12", "16"], x: "El patrón es sumar 2: 8 + 2 = 10." },
    { p: "¿Qué número sigue?  3, 6, 9, 12, …", o: ["15", "13", "14", "18"], x: "El patrón es sumar 3: 12 + 3 = 15." },
    { p: "¿Cuál es el patrón?  20, 18, 16, 14…", o: ["Restar 2", "Sumar 2", "Restar 1", "Sumar 4"], x: "Cada número tiene 2 menos que el anterior." },
    { p: "¿Cuál es el patrón?  5, 10, 15, 20…", o: ["Sumar 5", "Sumar 10", "Restar 5", "Sumar 1"], x: "Cada número tiene 5 más que el anterior." },
    { p: "¿Cómo se llama el gráfico que usa dibujos para mostrar datos?", o: ["Pictograma", "Calendario", "Balanza", "Reloj"], x: "En un pictograma, cada dibujo representa datos." },
    { p: "En una encuesta: 🍎 ////   🍌 //. ¿Cuántos eligieron manzana?", o: ["4", "2", "6", "3"], x: "Junto a la manzana hay 4 marcas." },
    { p: "En la misma encuesta (🍎 ////   🍌 //), ¿cuántos respondieron en total?", o: ["6", "4", "2", "8"], x: "4 + 2 = 6 personas." },
    { p: "En un gráfico de barras 📊, ¿qué muestra la barra más alta?", o: ["Lo que más se repite", "Lo que menos se repite", "Lo que nadie eligió"], x: "Mientras más alta la barra, más veces se eligió." },
    { p: "Al lanzar una moneda 🪙, ¿qué puede salir?", o: ["Cara o sello", "Solo cara", "Un número del 1 al 6"], x: "Una moneda tiene dos lados: cara y sello." },
    { p: "Al lanzar un dado 🎲, ¿qué números pueden salir?", o: ["Del 1 al 6", "Del 1 al 10", "Solo el 6", "Del 0 al 5"], x: "Un dado tiene 6 caras, con puntos del 1 al 6." },
    { p: "Antes de lanzar un dado, ¿puedes saber qué número saldrá?", o: ["No, sale al azar", "Sí, siempre sale 6", "Sí, siempre sale 1"], x: "Es un juego de azar: no se sabe hasta lanzarlo." },
    { p: "8 + ? = 15. ¿Qué número falta?", o: ["7", "23", "8", "6"], x: "La resta ayuda: 15 − 8 = 7." }
  ],

  frases: [
    { f: "5 + 5 + 5 = 3 • ___", o: ["5", "3", "15"] },
    { f: "2 • 10 = ___", o: ["20", "12", "210"] },
    { f: "Sumar varias veces el mismo número es ___.", o: ["multiplicar", "restar", "medir"] },
    { f: "En 10, 20, 30, 40 el patrón es sumar ___.", o: ["10", "1", "20"] },
    { f: "En 9, 8, 7, 6 el patrón es restar ___.", o: ["1", "2", "9"] },
    { f: "Un pictograma usa ___ para mostrar datos.", o: ["dibujos", "relojes", "balanzas"] },
    { f: "Una moneda tiene cara y ___.", o: ["sello", "dado", "barra"] },
    { f: "Un dado tiene ___ caras.", o: ["6", "5", "10"] },
    { f: "Si no se sabe qué saldrá, el juego es de ___.", o: ["azar", "conteo", "medida"] },
    { f: "12 − 5 = ___", o: ["7", "17", "6"] }
  ]
});
