/* 3° básico · Ciencias Naturales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "3b-cn-u4",
  curso: "3b", asig: "cn", n: 4,
  titulo: "Alimentación saludable",

  conceptos: [
    { t: "NUTRIENTES", d: "Sustancias de los alimentos que el cuerpo necesita", e: "🧪" },
    { t: "ENERGÉTICOS", d: "Alimentos que nos dan energía para jugar y estudiar", e: "⚡" },
    { t: "CONSTRUCTORES", d: "Alimentos que ayudan a crecer y reparar el cuerpo", e: "🧱" },
    { t: "REGULADORES", d: "Alimentos que nos protegen de enfermedades", e: "🛡️" },
    { t: "PROTEÍNAS", d: "Nutriente de la carne, el huevo y las legumbres", e: "🥚" },
    { t: "CARBOHIDRATOS", d: "Nutriente del pan, el arroz y las pastas", e: "🍞" },
    { t: "LÍPIDOS", d: "Grasas y aceites que guardan energía de reserva", e: "🫒" },
    { t: "VITAMINAS", d: "Abundan en frutas y verduras y nos mantienen sanos", e: "🍊" },
    { t: "AGUA", d: "La mejor bebida para nuestro cuerpo", e: "💧" },
    { t: "LEGUMBRES", d: "Porotos, lentejas y garbanzos", e: "🫘" },
    { t: "LÁCTEOS", d: "Leche, yogur y queso", e: "🥛" },
    { t: "CEREALES", d: "Arroz, avena y trigo", e: "🌾" },
    { t: "VERDURAS", d: "Lechuga, zanahoria y tomate, por ejemplo", e: "🥦" },
    { t: "SELLOS", d: "Octágonos negros que advierten sobre azúcar, grasa, sal o calorías", e: "⬛" },
    { t: "ETIQUETA", d: "Parte del envase que dice qué nutrientes trae el alimento", e: "🏷️" },
    { t: "COLACIÓN", d: "Merienda que llevamos al colegio", e: "🍎" },
    { t: "OBESIDAD", d: "Exceso de grasa en el cuerpo que pone en riesgo la salud", e: "⚠️" },
    { t: "DESNUTRICIÓN", d: "Cuando el cuerpo no recibe los nutrientes que necesita", e: "🍽️" },
    { t: "CARIES", d: "Daño en los dientes por comer mucha azúcar", e: "🦷" },
    { t: "EJERCICIO", d: "Moverse a diario para mantener el cuerpo sano", e: "🏃" }
  ],

  preguntas: [
    { p: "¿Para qué necesitamos alimentarnos?", o: ["Para tener energía, crecer y estar sanos", "Solo para no aburrirnos", "Para dormir más", "No es necesario comer"], x: "Los alimentos nos dan los nutrientes que el cuerpo necesita para funcionar." },
    { p: "¿Qué hacen los alimentos energéticos?", o: ["Nos dan energía para movernos", "Nos hacen crecer el pelo", "Curan las heridas", "Nos dan sueño"], x: "Los cereales, el pan y los aceites nos dan energía para jugar, correr y estudiar." },
    { p: "¿Qué hacen los alimentos constructores?", o: ["Ayudan a crecer y a reparar el cuerpo", "Nos dan solo agua", "Endulzan la comida", "Nos enfrían"], x: "Ayudan a formar músculos, sangre, piel y pelo." },
    { p: "¿Qué hacen los alimentos reguladores o protectores?", o: ["Ayudan a prevenir enfermedades", "Nos dan caries", "Nos quitan energía", "Hacen que crezcan las uñas largas"], x: "Las frutas y verduras mantienen el cuerpo funcionando bien." },
    { p: "¿Cuál es un alimento constructor?", o: ["El huevo", "La mantequilla", "El azúcar", "Los dulces"], x: "El huevo, la carne, las legumbres y los lácteos tienen muchas proteínas." },
    { p: "¿Cuál es un alimento rico en carbohidratos?", o: ["El arroz", "El pollo", "La lechuga", "El agua"], x: "El arroz, la avena, el pan y las pastas son ricos en carbohidratos." },
    { p: "¿Qué tipo de energía nos dan los carbohidratos?", o: ["Energía inmediata, para usar ahora", "Energía para guardar por años", "Ninguna energía", "Energía eléctrica"], x: "Los carbohidratos dan energía rápida para caminar, saltar e incluso respirar." },
    { p: "¿Qué alimentos son ricos en lípidos?", o: ["Los aceites y las grasas", "Las manzanas", "La lechuga", "El agua"], x: "Los lípidos dan energía de reserva, que el cuerpo guarda." },
    { p: "Si un alimento deja una mancha de grasa en un papel, ¿qué tiene mucho?", o: ["Lípidos", "Vitaminas", "Agua", "Proteínas"], x: "La mancha aceitosa en el papel muestra que el alimento tiene grasa." },
    { p: "¿Dónde encontramos muchas vitaminas?", o: ["En frutas y verduras", "En los dulces", "En las bebidas de fantasía", "En las papas fritas"], x: "Frutas y verduras aportan vitaminas y minerales." },
    { p: "¿Cuál es la mejor bebida para tu cuerpo?", o: ["El agua", "La bebida de fantasía", "El jugo en caja con azúcar", "La bebida energética"], x: "El agua hidrata sin azúcar." },
    { p: "¿Qué colación es más saludable?", o: ["Una fruta y un yogur", "Papas fritas", "Galletas con chocolate", "Una bebida de fantasía"], x: "La fruta y el yogur aportan vitaminas y proteínas." },
    { p: "Un alimento tiene tres sellos negros y otro no tiene ninguno. ¿Cuál conviene elegir?", o: ["El que no tiene sellos", "El de tres sellos", "Da lo mismo", "El más caro"], x: "Mientras menos sellos, más saludable es el alimento." },
    { p: "¿Qué nos dicen los sellos negros en los envases?", o: ["Que tiene mucha azúcar, grasa, sal o calorías", "Que es el más rico", "Que viene de otro país", "Que tiene muchas vitaminas"], x: "Los sellos advierten lo que conviene comer poco." },
    { p: "¿Qué significa comer saludable?", o: ["Comer alimentos variados en porciones adecuadas", "Comer solo pan", "Comer solo dulces", "Saltarse el desayuno"], x: "Una dieta variada trae todos los nutrientes que necesitas." },
    { p: "¿Qué enfermedad se relaciona con comer demasiado y moverse poco?", o: ["La obesidad", "El resfrío", "La varicela", "La miopía"], x: "La obesidad es un exceso de grasa en el cuerpo que afecta la salud." },
    { p: "¿Qué es la desnutrición?", o: ["Cuando el cuerpo no recibe los nutrientes que necesita", "Comer muchas frutas", "Tomar mucha agua", "Hacer deporte"], x: "Sin suficientes nutrientes, el cuerpo no puede crecer ni funcionar bien." },
    { p: "¿Qué daña los dientes y produce caries?", o: ["Comer mucha azúcar", "Comer manzanas", "Lavarse los dientes", "Tomar agua"], x: "El azúcar en exceso daña los dientes. ¡Lávalos después de comer!" },
    { p: "Además de comer bien, ¿qué te ayuda a estar sano?", o: ["Hacer actividad física", "Pasar todo el día en pantallas", "Dormir muy poco", "No tomar agua"], x: "Moverse, dormir bien y tomar agua completan una vida sana." },
    { p: "¿Qué podemos hacer para no desperdiciar comida?", o: ["Servirnos solo lo que vamos a comer", "Botar lo que sobra", "Comprar el doble", "Dejar la fruta hasta que se pudra"], x: "Mucha comida termina en la basura mientras otras personas pasan hambre." }
  ],

  frases: [
    { f: "Los alimentos nos aportan ___.", o: ["nutrientes", "piedras", "juguetes"] },
    { f: "El pan y el arroz son ricos en ___.", o: ["carbohidratos", "vitaminas", "proteínas"] },
    { f: "La carne y el huevo tienen muchas ___.", o: ["proteínas", "grasas", "azúcares"] },
    { f: "Las frutas y verduras aportan ___.", o: ["vitaminas", "aceite", "sal"] },
    { f: "Los alimentos ___ nos ayudan a crecer.", o: ["constructores", "energéticos", "dulces"] },
    { f: "La mejor bebida es el ___.", o: ["agua", "refresco", "jugo en polvo"] },
    { f: "Los porotos y las lentejas son ___.", o: ["legumbres", "lácteos", "cereales"] },
    { f: "Un alimento con más ___ es menos saludable.", o: ["sellos", "vitaminas", "colores"] },
    { f: "Comer mucha azúcar puede producir ___ en los dientes.", o: ["caries", "raíces", "hojas"] },
    { f: "Para estar sanos, hay que comer bien y hacer ___.", o: ["ejercicio", "berrinches", "siesta todo el día"] }
  ]
});
