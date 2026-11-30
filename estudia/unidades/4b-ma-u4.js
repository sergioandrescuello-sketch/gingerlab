/* 4° básico · Matemática · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-ma-u4",
  curso: "4b", asig: "ma", n: 4,
  titulo: "La hora, el tiempo, longitud, área y volumen",

  mate: {
    gen: ["b4_hmin", "b4_minseg", "b4_mcm", "b4_kmm", "b4_area", "b4_vol", "b4_durac"],
    problemas: [
      { p: "Una película dura 2 horas. ¿Cuántos minutos son?", r: "120", u: "minutos", x: "2 • 60 = 120." },
      { p: "El recreo empieza a las 10:15 y termina a las 10:45. ¿Cuántos minutos dura?", r: "30", u: "minutos", x: "45 − 15 = 30." },
      { p: "Una cuerda mide 3 m. ¿Cuántos centímetros mide?", r: "300", u: "cm", x: "1 m = 100 cm: 3 • 100 = 300." },
      { p: "Un camino mide 4 km. ¿Cuántos metros son?", r: "4000", u: "m", x: "1 km = 1 000 m: 4 • 1 000 = 4 000." },
      { p: "Un rectángulo mide 7 cm de largo y 5 cm de ancho. ¿Cuál es su área?", r: "35", u: "cm²", x: "7 • 5 = 35." },
      { p: "En una caja caben 3 filas de 4 cubitos en el fondo, y hay 2 capas. ¿Cuántos cubitos caben?", r: "24", u: "cubitos", x: "3 • 4 = 12 por capa, y 12 • 2 = 24." },
      { p: "Entrenas 30 minutos cada día durante 4 días. ¿Cuántos minutos entrenas en total?", r: "120", u: "minutos", x: "30 • 4 = 120, que son 2 horas." },
      { p: "Un patio cuadrado mide 6 m de lado. ¿Cuál es su área?", r: "36", u: "m²", x: "6 • 6 = 36." }
    ]
  },

  conceptos: [
    { t: "HORA", d: "Unidad de tiempo que tiene 60 minutos", e: "🕐" },
    { t: "MINUTO", d: "Unidad de tiempo que tiene 60 segundos", e: "⏲️" },
    { t: "SEGUNDO", d: "Unidad de tiempo muy corta, como un aplauso", e: "👏" },
    { t: "A.M.", d: "Horas desde la medianoche hasta el mediodía", e: "🌅" },
    { t: "P.M.", d: "Horas desde el mediodía hasta la medianoche", e: "🌙" },
    { t: "DÍA", d: "Tiempo que tiene 24 horas", e: "☀️" },
    { t: "AÑO", d: "Tiempo que tiene 12 meses", e: "📅" },
    { t: "CRONÓMETRO", d: "Instrumento que mide el tiempo exacto de una carrera", e: "⏱️" },
    { t: "LONGITUD", d: "Medida de la distancia entre dos puntos", e: "📏" },
    { t: "METRO", d: "Unidad básica de longitud; tiene 100 centímetros", e: "🧍" },
    { t: "CENTÍMETRO", d: "Unidad de longitud para cosas pequeñas, como un lápiz", e: "✏️" },
    { t: "KILÓMETRO", d: "Unidad de longitud que tiene 1 000 metros", e: "🛣️" },
    { t: "ÁREA", d: "Medida de la superficie que cubre una figura", e: "🟩" },
    { t: "CENTÍMETRO CUADRADO", d: "Cuadrado de 1 cm de lado; se escribe cm²", e: "🔲" },
    { t: "METRO CUADRADO", d: "Unidad de área para pisos, patios o canchas; se escribe m²", e: "🏟️" },
    { t: "VOLUMEN", d: "Espacio que ocupa una figura 3D", e: "📦" },
    { t: "CUBO", d: "Figura con 6 caras cuadradas iguales; sirve para medir volumen", e: "🧊" }
  ],

  preguntas: [
    { p: "¿Cuántos minutos tiene una hora?", o: ["60", "100", "30", "24"], x: "1 hora = 60 minutos." },
    { p: "120 segundos son…", o: ["2 minutos", "12 minutos", "20 minutos", "1 minuto"], x: "Cada 60 segundos forman 1 minuto: 60 + 60 = 120." },
    { p: "3 horas son…", o: ["180 minutos", "30 minutos", "300 minutos", "120 minutos"], x: "3 • 60 = 180." },
    { p: "Un cuarto de hora son…", o: ["15 minutos", "25 minutos", "4 minutos", "30 minutos"], x: "60 : 4 = 15." },
    { p: "2 años son…", o: ["24 meses", "12 meses", "20 meses", "36 meses"], x: "1 año tiene 12 meses: 12 + 12 = 24." },
    { p: "El entrenamiento ⚽ empieza a las 4:15 P.M. y dura 45 minutos. ¿A qué hora termina?", o: ["5:00 P.M.", "4:60 P.M.", "4:45 P.M.", "5:15 P.M."], x: "15 + 45 = 60 minutos, que es 1 hora más: las 5:00 P.M." },
    { p: "Si en un reloj digital dice 15:00, en la tarde son las…", o: ["3:00 P.M.", "3:00 A.M.", "5:00 P.M."], x: "15 − 12 = 3: son las 3 de la tarde." },
    { p: "El desayuno 🥣 de la mañana suele ser a las 8:00…", o: ["A.M.", "P.M."], x: "A.M. son las horas antes del mediodía." },
    { p: "En una carrera 🏃, Ana tardó 58 segundos y Luis 1 minuto y 5 segundos. ¿Quién fue más rápido?", o: ["Ana", "Luis", "Empataron"], x: "1 minuto y 5 segundos son 65 segundos, más que 58." },
    { p: "¿Qué unidad conviene para medir el largo de un lápiz?", o: ["Centímetros", "Kilómetros", "Metros"], x: "Las cosas pequeñas se miden en centímetros." },
    { p: "¿Qué unidad conviene para medir la distancia entre dos ciudades?", o: ["Kilómetros", "Centímetros", "Metros cuadrados"], x: "Las distancias muy largas se miden en kilómetros." },
    { p: "3 metros son…", o: ["300 cm", "30 cm", "3 000 cm", "103 cm"], x: "1 m = 100 cm, así que 3 m = 300 cm." },
    { p: "250 cm son…", o: ["2 m y 50 cm", "25 m", "2 m y 5 cm", "250 m"], x: "200 cm son 2 m y sobran 50 cm." },
    { p: "¿Cuál es el área de un rectángulo de 6 cm de largo y 4 cm de ancho?", o: ["24 cm²", "20 cm²", "10 cm²", "64 cm²"], x: "Área = largo • ancho = 6 • 4 = 24 cm²." },
    { p: "¿Cuál es el área de un cuadrado de 5 cm de lado?", o: ["25 cm²", "20 cm²", "10 cm²", "55 cm²"], x: "5 • 5 = 25 cm²." },
    { p: "¿Qué rectángulo tiene un área de 12 cm²?", o: ["3 cm por 4 cm", "6 cm por 6 cm", "5 cm por 7 cm", "10 cm por 2 cm"], x: "3 • 4 = 12. Los otros dan 36, 35 y 20." },
    { p: "Para saber cuánto piso cubre una sala conviene medir su…", o: ["Área", "Volumen", "Tiempo"], x: "El área mide la superficie." },
    { p: "Una caja se llena con 2 capas de 3 filas de 4 cubitos 🧊. ¿Cuál es su volumen?", o: ["24 cubitos", "12 cubitos", "9 cubitos", "14 cubitos"], x: "Una capa tiene 3 • 4 = 12 cubitos y dos capas tienen 24." },
    { p: "¿Qué ocupa más volumen?", o: ["Una caja de 10 cubitos", "Una caja de 8 cubitos", "Una caja de 6 cubitos"], x: "El volumen se compara contando cuántos cubitos caben." },
    { p: "¿Cuántas horas tiene un día?", o: ["24", "12", "60", "7"], x: "Un día completo tiene 24 horas." }
  ],

  frases: [
    { f: "1 minuto tiene ___ segundos.", o: ["60", "100", "30"] },
    { f: "1 año tiene ___ meses.", o: ["12", "10", "30"] },
    { f: "Media hora son ___ minutos.", o: ["30", "50", "15"] },
    { f: "Las horas de la tarde y la noche se marcan con ___.", o: ["P.M.", "A.M.", "cm"] },
    { f: "1 metro tiene ___ centímetros.", o: ["100", "10", "1 000"] },
    { f: "1 kilómetro tiene ___ metros.", o: ["1 000", "100", "10"] },
    { f: "El área de un rectángulo se calcula multiplicando el largo por el ___.", o: ["ancho", "volumen", "minuto"] },
    { f: "Un cuadrado de 3 cm de lado tiene un área de ___ cm².", o: ["9", "12", "6"] },
    { f: "El ___ es el espacio que ocupa una figura 3D.", o: ["volumen", "área", "metro"] },
    { f: "Para medir el tiempo de una carrera se usa un ___.", o: ["cronómetro", "transportador", "metro"] }
  ]
});
