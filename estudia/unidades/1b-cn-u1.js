/* 1° básico · Ciencias Naturales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "1b-cn-u1",
  curso: "1b", asig: "cn", n: 1,
  titulo: "Los sentidos y el cuidado del cuerpo",

  conceptos: [
    { t: "VISTA", d: "Sentido que nos permite ver colores y formas", e: "🌈" },
    { t: "AUDICIÓN", d: "Sentido que nos permite escuchar sonidos", e: "🎵" },
    { t: "OLFATO", d: "Sentido que nos permite sentir olores", e: "🌸" },
    { t: "GUSTO", d: "Sentido que nos permite sentir sabores", e: "🍦" },
    { t: "TACTO", d: "Sentido que nos dice si algo es suave o áspero", e: "🧸" },
    { t: "OJOS", d: "Parte del cuerpo con la que vemos", e: "👀" },
    { t: "OREJAS", d: "Ayudan a captar los sonidos", e: "👂" },
    { t: "NARIZ", d: "Parte del cuerpo con la que olemos", e: "👃" },
    { t: "LENGUA", d: "Parte del cuerpo donde sentimos los sabores", e: "👅" },
    { t: "PIEL", d: "Cubre todo el cuerpo y en ella está el tacto", e: "✋" },
    { t: "DULCE", d: "Sabor del azúcar", e: "🍬" },
    { t: "SALADO", d: "Sabor de la sal", e: "🧂" },
    { t: "ÁCIDO", d: "Sabor del limón", e: "🍋" },
    { t: "JABÓN", d: "Lo usamos para lavarnos las manos", e: "🧼" },
    { t: "CEPILLO", d: "Con él limpiamos los dientes", e: "🪥" },
    { t: "FRUTA", d: "Alimento saludable, como la manzana", e: "🍎" },
    { t: "EJERCICIO", d: "Mover el cuerpo para tener huesos y músculos fuertes", e: "🚴" },
    { t: "PROTECTOR", d: "Crema que cuida la piel del sol", e: "🧴" }
  ],

  preguntas: [
    { p: "¿Con qué parte del cuerpo sentimos los olores?", o: ["Con la nariz", "Con los ojos", "Con las orejas", "Con las manos"], x: "El sentido del olfato está en la nariz." },
    { p: "¿Dónde está el sentido del gusto?", o: ["En la lengua", "En las orejas", "En los ojos", "En el pelo"], x: "En la lengua sentimos lo dulce, lo salado, lo ácido y lo amargo." },
    { p: "¿Qué sentido usas para saber si el agua está caliente?", o: ["El tacto", "La vista", "La audición", "El olfato"], x: "Con el tacto, que está en la piel, sentimos el frío y el calor." },
    { p: "¿Con qué escuchamos la música?", o: ["Con los oídos", "Con la nariz", "Con la lengua", "Con los pies"], x: "El sentido de la audición está en los oídos." },
    { p: "¿Qué sentido usas para ver los colores del semáforo?", o: ["La vista", "El gusto", "El olfato", "El tacto"], x: "Con los ojos distinguimos colores, formas y tamaños." },
    { p: "¿Qué sabor tiene el limón?", o: ["Ácido", "Dulce", "Salado"], x: "El limón es ácido." },
    { p: "¿Qué sabor tiene el azúcar?", o: ["Dulce", "Salado", "Ácido", "Amargo"], x: "El azúcar es dulce." },
    { p: "¿Cómo cuidas tus ojos del sol?", o: ["Usando lentes de sol", "Mirando el sol", "Usando audífonos", "Usando guantes"], x: "Los lentes de sol protegen los ojos. Nunca mires el sol directamente." },
    { p: "¿Cómo debes usar los audífonos?", o: ["Con el volumen moderado", "Con el volumen muy alto", "Todo el día", "Con cotonitos"], x: "El volumen muy alto puede dañar los oídos." },
    { p: "¿Qué usas para cuidar tu piel del sol?", o: ["Protector solar", "Jabón", "Champú", "Pasta de dientes"], x: "El protector solar cuida la piel de los rayos del sol." },
    { p: "¿Qué debes hacer antes de comer?", o: ["Lavarme las manos", "Ver televisión", "Correr", "Dormir"], x: "Lavarnos las manos nos protege de enfermedades." },
    { p: "¿Cuál es un alimento saludable?", o: ["Una manzana", "Papas fritas", "Bebida con azúcar", "Dulces"], x: "Las frutas y verduras son alimentos saludables." },
    { p: "¿Qué logras con la actividad física?", o: ["Huesos y músculos fuertes", "Más sueño", "Dañar el cuerpo", "Enfermarte"], x: "Moverse todos los días mantiene el cuerpo sano." },
    { p: "Si la comida está muy caliente, ¿qué haces?", o: ["Soplo antes de probar", "La como de inmediato", "Meto los dedos"], x: "Soplar evita que te quemes la lengua." },
    { p: "¿Para qué sirve la higiene personal?", o: ["Para protegernos de enfermedades", "Para ver mejor", "Para crecer más alto", "Para correr más rápido"], x: "Bañarnos, lavarnos las manos y los dientes nos mantiene sanos." },
    { p: "¿Qué sentido está en toda la piel?", o: ["El tacto", "La vista", "El gusto", "El olfato"], x: "Toda la piel siente, sin importar su color." },
    { p: "¿Qué podemos ver con los ojos?", o: ["Colores y formas", "Olores", "Sabores", "Sonidos"], x: "Con la vista distinguimos colores, formas, tamaños y distancias." },
    { p: "¿Dónde están los oídos?", o: ["A los dos lados de la cabeza", "En la frente", "En la boca", "En las manos"], x: "Las orejas, a cada lado de la cabeza, captan los sonidos." }
  ],

  frases: [
    { f: "El sentido del olfato está en la ___.", o: ["nariz", "oreja", "mano"] },
    { f: "Con la ___ sentimos los sabores.", o: ["lengua", "nariz", "rodilla"] },
    { f: "El tacto está en toda la ___.", o: ["piel", "boca", "nariz"] },
    { f: "Con los ___ vemos colores y formas.", o: ["ojos", "oídos", "dedos"] },
    { f: "Antes de comer me lavo las ___.", o: ["manos", "orejas", "rodillas"] },
    { f: "Me lavo los dientes con un ___.", o: ["cepillo", "peine", "lápiz"] },
    { f: "Las frutas y las verduras son alimentos ___.", o: ["saludables", "peligrosos", "aburridos"] },
    { f: "Para cuidar la piel del sol uso ___ solar.", o: ["protector", "jabón", "cepillo"] },
    { f: "Escuchamos los sonidos con los ___.", o: ["oídos", "ojos", "pies"] },
    { f: "Hacer ___ fortalece los huesos y los músculos.", o: ["ejercicio", "silencio", "tareas"] }
  ]
});
