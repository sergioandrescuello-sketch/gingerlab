/* 2° básico · Ciencias Naturales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "2b-cn-u4",
  curso: "2b", asig: "cn", n: 4,
  titulo: "El tiempo atmosférico",

  conceptos: [
    { t: "TEMPERATURA", d: "Nos dice qué tan caliente o frío está el ambiente", e: "🥵" },
    { t: "TERMÓMETRO", d: "Instrumento para medir la temperatura", e: "🌡️" },
    { t: "VIENTO", d: "Aire en movimiento", e: "🌬️" },
    { t: "NUBOSIDAD", d: "Cantidad de nubes que hay en el cielo", e: "☁️" },
    { t: "LLUVIA", d: "Precipitación de gotas de agua", e: "🌧️" },
    { t: "NIEVE", d: "Precipitación de copos blancos y fríos", e: "❄️" },
    { t: "GRANIZO", d: "Precipitación de bolitas de hielo", e: "🧊" },
    { t: "PRONÓSTICO", d: "Aviso de cómo estará el tiempo los próximos días", e: "📺" },
    { t: "METEORÓLOGO", d: "Persona que estudia la atmósfera para predecir el tiempo", e: "🧑‍🔬" },
    { t: "SATÉLITE", d: "Nave en el espacio que ayuda a predecir el tiempo", e: "🛰️" },
    { t: "ATMÓSFERA", d: "Capa de gases que rodea la Tierra", e: "🌍" },
    { t: "VERANO", d: "Estación más calurosa, con días largos", e: "🏖️" },
    { t: "OTOÑO", d: "Estación en que algunos árboles pierden sus hojas", e: "🍂" },
    { t: "INVIERNO", d: "Estación más fría, con noches largas", e: "⛄" },
    { t: "PRIMAVERA", d: "Estación en que muchos árboles florecen", e: "🌸" },
    { t: "MIGRAR", d: "Viajar a otro lugar buscando mejor clima", e: "🕊️" },
    { t: "HIBERNAR", d: "Dormir en la guarida hasta que pase el frío", e: "💤" },
    { t: "VOLANTÍN", d: "Lo elevamos en septiembre gracias al viento", e: "🪁" },
    { t: "PARAGUAS", d: "Nos protege cuando llueve", e: "☂️" }
  ],

  preguntas: [
    { p: "¿Con qué instrumento medimos la temperatura?", o: ["Con un termómetro", "Con una regla", "Con una balanza", "Con un reloj"], x: "El termómetro mide qué tan caliente o frío está algo." },
    { p: "¿En qué se mide la temperatura del ambiente?", o: ["En grados Celsius", "En metros", "En kilos", "En litros"], x: "Por ejemplo: hoy hace 20 grados Celsius (20 °C)." },
    { p: "¿Qué es el viento?", o: ["Aire en movimiento", "Agua que cae", "Una nube grande", "Un tipo de nieve"], x: "Lo notamos cuando se mueven los árboles o vuelan las hojas." },
    { p: "¿Cuál de estas es una precipitación?", o: ["El granizo", "El arcoíris", "El sol", "La luna"], x: "Lluvia, nieve y granizo son precipitaciones: agua que cae del cielo." },
    { p: "¿Cuál es la estación más fría del año?", o: ["El invierno", "El verano", "La primavera"], x: "En invierno hace más frío y las noches son más largas." },
    { p: "¿Cuál es la estación más calurosa del año?", o: ["El verano", "El invierno", "El otoño"], x: "En verano los días son largos y las noches cortas." },
    { p: "¿En qué estación algunos árboles pierden sus hojas?", o: ["En otoño", "En verano", "En primavera"], x: "En otoño empieza el frío y hay menos horas de luz." },
    { p: "¿En qué estación florecen muchos árboles?", o: ["En primavera", "En invierno", "En otoño"], x: "En primavera la temperatura empieza a subir." },
    { p: "En Chile, ¿cuándo empieza el invierno?", o: ["El 21 de junio", "El 21 de diciembre", "El 1 de enero", "El 18 de septiembre"], x: "En Chile el invierno empieza alrededor del 21 de junio." },
    { p: "En Chile, ¿cuándo empieza el verano?", o: ["El 21 de diciembre", "El 21 de junio", "El 21 de marzo"], x: "Desde esa fecha los días son más calurosos y largos." },
    { p: "En Chile, ¿cuándo empieza el otoño?", o: ["El 21 de marzo", "El 21 de diciembre", "El 21 de junio"], x: "Desde esa fecha empieza a hacer más frío y hay menos horas de luz." },
    { p: "¿Qué hacen algunas aves cuando llega el frío?", o: ["Migran a lugares con mejor clima", "Se quedan sin plumas", "Se vuelven peces", "Hibernan bajo el agua"], x: "Migrar es viajar a otro lugar con mejores condiciones." },
    { p: "¿Qué hace el monito del monte en invierno?", o: ["Hiberna en su guarida", "Viaja a la playa", "Construye un iglú", "Nada en el mar"], x: "Hibernar es quedarse refugiado hasta que el tiempo mejora." },
    { p: "¿Quiénes estudian la atmósfera para predecir el tiempo?", o: ["Los meteorólogos", "Los dentistas", "Los panaderos", "Los carteros"], x: "Con sus datos se arma el pronóstico del tiempo." },
    { p: "¿Qué tecnología ayuda a predecir el tiempo?", o: ["Los satélites", "Las bicicletas", "Las cucharas", "Los lápices"], x: "Los satélites envían datos desde el espacio." },
    { p: "Cuando en Chile es verano, ¿qué estación es en Canadá?", o: ["Invierno", "Verano", "Primavera"], x: "Chile está en la mitad sur del planeta y Canadá en la mitad norte: sus estaciones son opuestas." },
    { p: "¿Qué celebra el Wiñol txipantu?", o: ["El Año Nuevo Mapuche", "El Día del Niño", "La Navidad", "El fin del verano"], x: "Se celebra en el solsticio de invierno." },
    { p: "¿Qué temperatura es más fría?", o: ["4 °C", "14 °C", "24 °C", "30 °C"], x: "Mientras más bajo el número, más frío hace." },
    { p: "Si el pronóstico dice lluvia, ¿qué te conviene llevar?", o: ["Un paraguas", "Lentes para la playa", "Traje de baño", "Un volantín"], x: "El pronóstico nos ayuda a elegir la ropa adecuada." },
    { p: "Si ves las hojas volando y los árboles moviéndose, ¿qué hay?", o: ["Viento", "Nieve", "Granizo", "Mucho calor"], x: "El viento es el aire en movimiento." }
  ],

  frases: [
    { f: "La temperatura se mide con un ___.", o: ["termómetro", "paraguas", "volantín"] },
    { f: "El viento es el aire en ___.", o: ["movimiento", "silencio", "hielo"] },
    { f: "La lluvia, la nieve y el granizo son ___.", o: ["precipitaciones", "estaciones", "planetas"] },
    { f: "El ___ es la estación más fría del año.", o: ["invierno", "verano", "otoño"] },
    { f: "En ___, muchos árboles florecen.", o: ["primavera", "invierno", "otoño"] },
    { f: "En ___, algunos árboles pierden sus hojas.", o: ["otoño", "verano", "primavera"] },
    { f: "En verano los días son más ___.", o: ["largos", "cortos", "fríos"] },
    { f: "Algunas aves ___ a lugares con mejor clima.", o: ["migran", "hibernan", "nadan"] },
    { f: "El monito del monte ___ durante el invierno.", o: ["hiberna", "migra", "florece"] },
    { f: "El ___ del tiempo nos dice cómo estará la semana.", o: ["pronóstico", "termómetro", "granizo"] }
  ]
});
