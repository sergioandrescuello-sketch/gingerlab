/* 8° básico · Ciencias Naturales · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "8b-cn-u3",
  curso: "8b", asig: "cn", n: 3,
  titulo: "La energía en nuestro planeta",

  conceptos: [
    { t: "CARGA", d: "Propiedad de la materia que puede ser positiva o negativa", e: "➕" },
    { t: "ELECTRÓN", d: "Partícula con carga negativa que se mueve en la corriente eléctrica", e: "⚡" },
    { t: "CORRIENTE", d: "Flujo de cargas eléctricas a través de un conductor", e: "🔌" },
    { t: "VOLTAJE", d: "Diferencia de potencial que empuja a las cargas; se mide en volt", e: "🔋" },
    { t: "RESISTENCIA", d: "Oposición de un material al paso de la corriente; se mide en ohmio", e: "🚧" },
    { t: "AMPERE", d: "Unidad de la intensidad de corriente eléctrica", e: "🅰️" },
    { t: "OHM", d: "Físico alemán que relacionó voltaje, corriente y resistencia", e: "👨‍🔬" },
    { t: "CONDUCTOR", d: "Material que deja pasar fácilmente la corriente o el calor, como el cobre", e: "🟠" },
    { t: "AISLANTE", d: "Material que dificulta el paso de la corriente o del calor, como el plástico", e: "🧤" },
    { t: "SERIE", d: "Circuito con un solo camino: si una ampolleta se suelta, todas se apagan", e: "➡️" },
    { t: "PARALELO", d: "Circuito con varias ramas: cada aparato funciona por su cuenta", e: "🔀" },
    { t: "POTENCIA", d: "Energía que usa un aparato en cada segundo; se mide en watt", e: "💡" },
    { t: "TEMPERATURA", d: "Medida de la agitación de las partículas de un cuerpo", e: "🌡️" },
    { t: "CALOR", d: "Energía que pasa de un cuerpo más caliente a uno más frío", e: "♨️" },
    { t: "KELVIN", d: "Escala de temperatura cuyo cero es el cero absoluto", e: "🥶" },
    { t: "CELSIUS", d: "Escala en que el agua se congela a 0° y hierve a 100°", e: "🧊" },
    { t: "CONDUCCIÓN", d: "Transmisión del calor por contacto directo, como en una cuchara en la sopa", e: "🥄" },
    { t: "CONVECCIÓN", d: "Transmisión del calor por el movimiento de líquidos o gases", e: "🌬️" },
    { t: "RADIACIÓN", d: "Transmisión del calor sin necesidad de materia, como la luz del Sol", e: "☀️" },
    { t: "DILATACIÓN", d: "Aumento de tamaño de un cuerpo cuando se calienta", e: "🛤️" }
  ],

  preguntas: [
    { p: "¿Qué pasa entre dos cuerpos con cargas del mismo signo?", o: ["Se repelen", "Se atraen", "Se fusionan", "No pasa nada nunca"], x: "Cargas iguales se repelen y cargas opuestas se atraen." },
    { p: "Al frotar un globo con el pelo, ¿qué partículas pasan de un cuerpo a otro?", o: ["Electrones", "Protones", "Neutrones", "Átomos completos"], x: "El cuerpo que gana electrones queda con carga negativa." },
    { p: "¿Qué es la corriente eléctrica?", o: ["El movimiento ordenado de cargas por un conductor", "Un tipo de imán", "El calor de un cable", "La luz de una ampolleta"], x: "En los metales, son los electrones los que se mueven." },
    { p: "¿En qué unidad se mide el voltaje?", o: ["Volt (V)", "Ampere (A)", "Ohmio (Ω)", "Kelvin (K)"], x: "El voltaje es la diferencia de potencial que entrega una pila o enchufe." },
    { p: "¿Qué dice la ley de Ohm?", o: ["El voltaje es igual a la intensidad de corriente por la resistencia", "La corriente no depende del voltaje", "El calor siempre va de frío a caliente", "La resistencia es siempre cero"], x: "Se escribe V = I · R." },
    { p: "Si una resistencia de 10 Ω se conecta a 20 V, ¿qué corriente circula?", o: ["2 A", "200 A", "10 A", "0,5 A"], x: "I = V ÷ R = 20 ÷ 10 = 2 A." },
    { p: "¿Cuál de estos materiales es un buen conductor eléctrico?", o: ["El cobre", "La goma", "La madera seca", "El plástico"], x: "Por eso los cables son de cobre y se cubren con plástico aislante." },
    { p: "En un circuito en serie, ¿qué pasa si una ampolleta se quema?", o: ["Se apagan todas", "Las demás brillan más", "No pasa nada", "Se enciende otra"], x: "Hay un solo camino, y al cortarse ya no circula corriente." },
    { p: "¿Por qué en las casas se usan circuitos en paralelo?", o: ["Porque cada aparato funciona aunque otro se apague", "Porque gastan cero energía", "Porque tienen un solo camino", "Porque no necesitan cables"], x: "Cada rama recibe el mismo voltaje de forma independiente." },
    { p: "¿Con qué unidad se cobra la electricidad en la cuenta de la luz?", o: ["Kilowatt-hora (kWh)", "Grados Celsius", "Metros", "Litros"], x: "Un kWh es la energía de un aparato de 1000 W funcionando una hora." },
    { p: "¿Qué es la eficiencia energética?", o: ["Hacer lo mismo usando menos energía", "Gastar toda la energía posible", "Dejar los aparatos enchufados", "Usar más ampolletas"], x: "Las ampolletas LED son más eficientes que las incandescentes." },
    { p: "¿Cuál es la diferencia entre calor y temperatura?", o: ["El calor es energía que se transfiere; la temperatura mide la agitación de las partículas", "Son exactamente lo mismo", "La temperatura es una energía que viaja", "El calor se mide con regla"], x: "El calor fluye por la diferencia de temperatura." },
    { p: "¿Hacia dónde fluye el calor?", o: ["Del cuerpo más caliente al más frío", "Del más frío al más caliente", "No se mueve", "Siempre hacia arriba"], x: "Hasta que ambos alcanzan la misma temperatura." },
    { p: "¿Qué es el equilibrio térmico?", o: ["Cuando dos cuerpos en contacto llegan a la misma temperatura", "Cuando un cuerpo se derrite", "Cuando la temperatura llega a cero", "Cuando un cuerpo pierde su masa"], x: "Por ejemplo, un café que queda a temperatura ambiente." },
    { p: "¿A qué temperatura hierve el agua al nivel del mar en grados Celsius?", o: ["100 °C", "0 °C", "37 °C", "212 °C"], x: "En Fahrenheit son 212 °F y en Kelvin, unos 373 K." },
    { p: "¿Cómo se pasa de grados Celsius a Kelvin?", o: ["Sumando 273", "Restando 100", "Multiplicando por 2", "Dividiendo por 10"], x: "0 °C equivalen a 273 K." },
    { p: "¿Cómo nos llega el calor del Sol?", o: ["Por radiación", "Por conducción", "Por convección", "Por un cable"], x: "La radiación no necesita materia para viajar." },
    { p: "Al calentar agua en una olla, el agua caliente sube y la fría baja. ¿Qué es eso?", o: ["Convección", "Radiación", "Conducción", "Fusión"], x: "Se forman corrientes que reparten el calor en el líquido." },
    { p: "¿Por qué las vías del tren tienen pequeñas separaciones?", o: ["Para que el metal pueda dilatarse con el calor", "Para ahorrar fierro", "Para que suene", "Para que pase el agua"], x: "Sin ellas, los rieles se deformarían en días de calor." },
    { p: "¿Qué significa que el agua tenga un calor específico alto?", o: ["Que necesita mucha energía para subir su temperatura", "Que se calienta muy rápido", "Que no conduce el calor", "Que hierve a 10 °C"], x: "Por eso el mar se calienta y se enfría más lento que la arena." }
  ],

  frases: [
    { f: "Las cargas opuestas se ___.", o: ["atraen", "repelen", "borran"] },
    { f: "La resistencia eléctrica se mide en ___.", o: ["ohmio", "volt", "kelvin"] },
    { f: "El plástico es un material ___.", o: ["aislante", "conductor", "magnético"] },
    { f: "En un circuito en ___ hay un solo camino para la corriente.", o: ["serie", "paralelo", "rama"] },
    { f: "La intensidad de corriente se mide en ___.", o: ["ampere", "litros", "gramos"] },
    { f: "El calor pasa del cuerpo caliente al más ___.", o: ["frío", "grande", "pesado"] },
    { f: "El agua se congela a 0 grados ___.", o: ["Celsius", "Kelvin", "Fahrenheit"] },
    { f: "Una cuchara se calienta en la sopa por ___.", o: ["conducción", "radiación", "convección"] },
    { f: "Los metales se ___ cuando se calientan.", o: ["dilatan", "congelan", "encogen"] },
    { f: "El consumo eléctrico de una casa se mide en ___.", o: ["kWh", "°C", "km"] }
  ]
});
