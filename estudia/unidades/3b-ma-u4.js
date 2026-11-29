/* 3° básico · Matemática · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-ma-u4",
  curso: "3b", asig: "ma", n: 4,
  titulo: "Problemas, fracciones, ubicación, ángulos y masa",

  conceptos: [
    { t: "FRACCIÓN", d: "Número que indica partes iguales de un entero", e: "🍕" },
    { t: "NUMERADOR", d: "Número de arriba: las partes que se toman", e: "⬆️" },
    { t: "DENOMINADOR", d: "Número de abajo: en cuántas partes iguales se dividió", e: "⬇️" },
    { t: "MITAD", d: "Cada una de dos partes iguales; se escribe 1/2", e: "🌗" },
    { t: "CUARTO", d: "Cada una de cuatro partes iguales; se escribe 1/4", e: "🍰" },
    { t: "ENTERO", d: "Algo completo, antes de dividirlo", e: "🍊" },
    { t: "MAPA", d: "Dibujo de un lugar visto desde arriba", e: "🗺️" },
    { t: "CUADRÍCULA", d: "Filas y columnas para ubicar cosas con letras y números", e: "#️⃣" },
    { t: "ÁNGULO", d: "Abertura entre dos lados que se juntan en un vértice", e: "📐" },
    { t: "RECTO", d: "Ángulo de 90°, como la esquina de un cuaderno", e: "📓" },
    { t: "ESCUADRA", d: "Regla con forma de triángulo y un ángulo recto", e: "📏" },
    { t: "TRASLACIÓN", d: "Mover una figura sin girarla ni darla vuelta", e: "➡️" },
    { t: "REFLEXIÓN", d: "Figura dada vuelta, como en un espejo", e: "🪞" },
    { t: "ROTACIÓN", d: "Girar una figura alrededor de un punto", e: "🔄" },
    { t: "MASA", d: "Cantidad de materia que tiene un objeto", e: "🧱" },
    { t: "GRAMO", d: "Unidad para medir cosas livianas, como un clip", e: "📎" },
    { t: "KILOGRAMO", d: "Unidad igual a 1 000 gramos", e: "🏋️" },
    { t: "BALANZA", d: "Instrumento para medir o comparar masas", e: "⚖️" }
  ],

  preguntas: [
    { p: "Sofía tenía $350 y le regalaron $200. ¿Cuánto dinero tiene ahora?", o: ["$550", "$150", "$500", "$650"], x: "Juntar es sumar: 350 + 200 = 550." },
    { p: "Un diario 📰 tiene 48 páginas. Pedro leyó 30. ¿Cuántas le faltan?", o: ["18", "78", "28", "12"], x: "Lo que falta se calcula restando: 48 − 30 = 18." },
    { p: "Hay 6 mesas con 4 sillas cada una. ¿Cuántas sillas hay?", o: ["24", "10", "20", "28"], x: "6 grupos de 4: 6 • 4 = 24." },
    { p: "30 alumnos forman grupos de 5. ¿Cuántos grupos se forman?", o: ["6", "25", "35", "5"], x: "30 : 5 = 6, porque 6 • 5 = 30." },
    { p: "Una pizza 🍕 se corta en 4 partes iguales y te comes 1. ¿Qué fracción comiste?", o: ["1/4", "4/1", "1/3", "3/4"], x: "Tomaste 1 de 4 partes iguales: un cuarto." },
    { p: "En la fracción 3/5, ¿qué indica el 5?", o: ["En cuántas partes se dividió", "Cuántas partes se tomaron", "Cuántos enteros hay"], x: "El número de abajo (denominador) dice en cuántas partes iguales se dividió el entero." },
    { p: "¿Qué fracción es la mitad?", o: ["1/2", "1/3", "2/1", "1/4"], x: "La mitad es 1 de 2 partes iguales." },
    { p: "¿Qué fracción es mayor?", o: ["3/4", "1/4", "2/4"], x: "Todas son cuartos; 3 partes es más que 1 o 2." },
    { p: "De una misma torta 🎂, ¿qué trozo es más grande?", o: ["1/2", "1/4", "Son iguales"], x: "Si la torta se divide en menos partes, cada parte es más grande." },
    { p: "Un chocolate 🍫 tiene 8 partes iguales y te comes 3. ¿Qué fracción queda?", o: ["5/8", "3/8", "8/5", "5/3"], x: "Quedan 8 − 3 = 5 partes de 8: 5/8." },
    { p: "En una cuadrícula, ¿con qué se indica dónde está un lugar?", o: ["Con una letra y un número", "Con un color", "Con la hora"], x: "Por ejemplo, B3: columna B y fila 3." },
    { p: "¿Cuánto mide un ángulo recto?", o: ["90°", "45°", "180°", "10°"], x: "Un ángulo recto mide 90 grados." },
    { p: "La esquina de una hoja de cuaderno forma un ángulo…", o: ["Recto", "Menor que 90°", "Mayor que 90°"], x: "Las esquinas de una hoja miden 90°." },
    { p: "La mitad de un ángulo recto mide…", o: ["45°", "90°", "30°", "180°"], x: "90 : 2 = 45." },
    { p: "Si deslizas una figura hacia la derecha sin girarla, haces una…", o: ["Traslación", "Rotación", "Reflexión"], x: "Trasladar es mover sin girar ni dar vuelta." },
    { p: "Si una figura queda como vista en un espejo 🪞, es una…", o: ["Reflexión", "Traslación", "Rotación"], x: "La reflexión da vuelta la figura como un espejo." },
    { p: "Si giras una figura alrededor de un punto, haces una…", o: ["Rotación", "Reflexión", "Traslación"], x: "Rotar es girar." },
    { p: "¿Cuántos gramos tiene 1 kilogramo?", o: ["1 000", "100", "10", "500"], x: "1 kg = 1 000 g." },
    { p: "¿Qué conviene medir en kilogramos?", o: ["Una sandía 🍉", "Una hoja de papel 📄", "Un clip 📎"], x: "Las cosas pesadas se miden en kilogramos." },
    { p: "¿Qué conviene medir en gramos?", o: ["Una goma de borrar", "Un perro 🐕", "Una persona"], x: "Las cosas livianas se miden en gramos." }
  ],

  frases: [
    { f: "En 2/3, el 2 es el ___.", o: ["numerador", "denominador", "entero"] },
    { f: "En 2/3, el 3 es el ___.", o: ["denominador", "numerador", "ángulo"] },
    { f: "Si parto una naranja en 2 partes iguales, cada una es una ___.", o: ["mitad", "docena", "centena"] },
    { f: "3/6 es ___ que 5/6.", o: ["menor", "mayor", "igual"] },
    { f: "Un ángulo recto mide ___ grados.", o: ["90", "45", "100"] },
    { f: "Mover una figura sin girarla es una ___.", o: ["traslación", "rotación", "reflexión"] },
    { f: "1 kilogramo es igual a ___ gramos.", o: ["1 000", "100", "10"] },
    { f: "Para comparar masas se usa una ___.", o: ["balanza", "regla", "escuadra"] },
    { f: "240 + 160 = ___", o: ["400", "300", "380"] },
    { f: "7 • 5 = ___", o: ["35", "12", "30"] }
  ]
});
