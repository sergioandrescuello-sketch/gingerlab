/* =========================================================
   BioMaster · contenido de los mundos 1 (Sentidos y cerebro) y 2 (Huesos y músculos)
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { mc, tf, order, sort, match } = GX.I;

  /* =============== MUNDO 1 · SENTIDOS Y CEREBRO =============== */
  GX.defFichas(1, 1, "1-6", [
    { id: "ojos", name: "Ojos", art: "los", pl: true, emoji: "👀", sc: ["sentidos", "ojos"], fn: "ver los colores, las formas y la luz", who: "¿Qué parte de tu cuerpo usas para ver?", more: "Los ojos reciben la luz y mandan un mensaje al cerebro, que forma la imagen. Es el sentido de la vista.", tip: "Al parpadear, tus ojos se limpian y se protegen." },
    { id: "oidos", name: "Oídos", art: "los", pl: true, emoji: "👂", sc: ["sentidos", "oidos"], fn: "escuchar los sonidos", who: "¿Qué parte de tu cuerpo usas para escuchar?", more: "Los oídos captan los sonidos y los mandan al cerebro. Es el sentido del oído. Dentro del oído también hay partes que ayudan al equilibrio.", tip: "Los ruidos muy fuertes pueden dañar tus oídos." },
    { id: "nariz", name: "Nariz", art: "la", emoji: "👃", sc: ["sentidos", "nariz"], fn: "oler los aromas", who: "¿Qué parte de tu cuerpo usas para oler una flor?", more: "En la nariz hay células especiales que captan los olores. Es el sentido del olfato. La nariz también sirve para respirar.", tip: "Cuando estás resfriado casi no hueles, porque tu nariz está tapada." },
    { id: "lengua", name: "Lengua", art: "la", emoji: "👅", sc: ["sentidos", "lengua"], fn: "sentir los sabores", who: "¿Qué parte de tu cuerpo usas para saber si algo es dulce o salado?", more: "La lengua distingue lo dulce, lo salado, lo ácido y lo amargo. Es el sentido del gusto.", tip: "Si te tapas la nariz, los sabores se sienten menos." },
    { id: "piel", name: "Piel", art: "la", emoji: "✋", sc: ["sentidos", "piel"], fn: "sentir si algo está frío, caliente, suave o áspero", who: "¿Qué parte de tu cuerpo usas para sentir si algo está caliente?", more: "La piel cubre todo el cuerpo. Por eso sentimos el tacto en todas partes, no solo en las manos.", tip: "Las yemas de tus dedos son muy sensibles." },
  ]);
  GX.addItems({ w: 1, lv: 1, oa: "1-6" }, [
    mc("Hueles un pan recién horneado. ¿Con qué sentido lo notas?", "Con el olfato", ["Con la vista", "Con el oído", "Con el gusto"], "El olfato está en la nariz: ella capta los olores.", { fi: ["nariz"], em: "🍞" }),
    mc("Escuchas tu canción favorita. ¿Qué parte de tu cuerpo usas?", "Los oídos", ["Los ojos", "La nariz", "Las manos"], "Los oídos captan los sonidos y los mandan al cerebro.", { fi: ["oidos"], em: "🎵" }),
    mc("Pruebas un limón y sientes que es muy ácido. ¿Con qué parte lo sientes?", "Con la lengua", ["Con los oídos", "Con las manos", "Con los ojos"], "La lengua distingue los sabores: dulce, salado, ácido y amargo.", { fi: ["lengua"], em: "🍋" }),
    mc("Tocas un trozo de hielo y notas que está frío. ¿Qué sentido usas?", "El tacto", ["La vista", "El oído", "El olfato"], "El tacto lo sentimos con la piel.", { fi: ["piel"], em: "❄️" }),
    mc("Miras un arcoíris. ¿Qué parte de tu cuerpo usas?", "Los ojos", ["Los oídos", "La lengua", "La nariz"], "Los ojos reciben la luz y nos dejan ver los colores.", { fi: ["ojos"], em: "🌈" }),
    mc("¿Cómo puedes cuidar tus ojos?", "Leyendo con buena luz", ["Mirando el Sol directamente", "Frotándolos con las manos sucias", "Acercando mucho la pantalla"], "Con buena luz tus ojos no se cansan. Nunca mires el Sol directo ni te frotes los ojos con las manos sucias.", { fi: ["ojos"] }),
    mc("¿Cómo puedes cuidar tus oídos?", "Escuchando música a volumen bajo", ["Escuchando música muy fuerte", "Metiéndote lápices en las orejas", "Gritando cerca de otras personas"], "Los ruidos fuertes y los objetos dentro del oído pueden dañarlo.", { fi: ["oidos"] }),
    mc("¿Qué haces para cuidar tu piel del Sol?", "Uso sombrero y bloqueador solar", ["Me quedo horas al Sol sin nada", "Me pongo ropa mojada", "Me froto con arena"], "El sombrero, la sombra y el bloqueador protegen tu piel del Sol.", { fi: ["piel"], em: "☀️" }),
    tf("Con la piel de todo el cuerpo podemos sentir el frío y el calor.", true, "Sí: la piel cubre todo el cuerpo y siente el tacto en todas partes.", { fi: ["piel"] }),
    tf("Los oídos sirven para oler.", false, "Los oídos sirven para escuchar. Para oler usamos la nariz.", { fi: ["oidos", "nariz"] }),
    tf("La lengua nos permite sentir los sabores.", true, "La lengua distingue lo dulce, lo salado, lo ácido y lo amargo.", { fi: ["lengua"] }),
    tf("El tacto se siente solo con las manos.", false, "El tacto se siente con la piel de todo el cuerpo.", { fi: ["piel"] }),
    sort("¿Con qué sentido lo notas? Elige uno para cada tarjeta.", ["👀 Vista", "👂 Oído", "👃 Olfato"], [["El color de un arcoíris", 0, "🌈"], ["El sonido de una campana", 1, "🔔"], ["El aroma de una flor", 2, "🌸"], ["La forma de un dibujo", 0, "🎨"], ["El ruido de un trueno", 1, "⛈️"], ["El olor del pan caliente", 2, "🍞"]], "La vista capta colores y formas, el oído capta los sonidos y el olfato capta los aromas.", { fi: ["ojos", "oidos", "nariz"] }),
    sort("¿Con qué sentido lo notas?", ["👅 Gusto", "✋ Tacto"], [["Lo dulce del azúcar", 0, "🍬"], ["Lo áspero de una lija", 1], ["Lo ácido de un limón", 0, "🍋"], ["Lo suave de un peluche", 1, "🧸"], ["Lo salado de las papas fritas", 0, "🍟"], ["Lo frío de un helado en la mano", 1, "🍦"]], "El gusto está en la lengua; el tacto, en la piel.", { fi: ["lengua", "piel"] }),
    match("Une cada parte del cuerpo con lo que te permite hacer.", [["Ojos", "Ver"], ["Oídos", "Escuchar"], ["Nariz", "Oler"], ["Lengua", "Saborear"], ["Piel", "Tocar"]], "Cada sentido tiene su parte del cuerpo: ojos, oídos, nariz, lengua y piel.", { fi: ["ojos", "oidos", "nariz", "lengua", "piel"], n: 4 }),
  ]);

  GX.defFichas(1, 2, "4-7", [
    { id: "cerebro", name: "Cerebro", art: "el", emoji: "🧠", sc: ["nervioso", "cerebro"], fn: "pensar, recordar, aprender y dar órdenes al cuerpo", who: "¿Qué órgano piensa, recuerda y dirige al cuerpo?", more: "Es el centro de control del cuerpo: recibe los mensajes de los sentidos, decide y manda órdenes a los músculos.", tip: "Está protegido por los huesos del cráneo." },
    { id: "cerebelo", name: "Cerebelo", art: "el", sc: ["nervioso", "cerebelo"], fn: "mantener el equilibrio y coordinar los movimientos", more: "Está debajo del cerebro, en la parte de atrás de la cabeza. Gracias a él puedes andar en bicicleta sin caerte.", tip: "Trabaja siempre junto con el cerebro." },
    { id: "medula", name: "Médula espinal", art: "la", sc: ["nervioso", "medula"], fn: "llevar mensajes entre el cerebro y el cuerpo por dentro de la columna", who: "¿Qué parte del sistema nervioso baja protegida por la columna vertebral?", conf: ["nervios"], more: "Es un cordón largo que baja por dentro de la columna vertebral, que la protege. De ella salen los nervios.", tip: "Si se daña, los mensajes no pasan bien entre el cerebro y el cuerpo." },
    { id: "nervios", name: "Nervios", art: "los", pl: true, sc: ["nervioso", "nervios"], fn: "llevar mensajes por brazos, piernas y órganos, como cables", who: "¿Qué estructuras se reparten por todo el cuerpo llevando mensajes?", conf: ["medula"], more: "Salen de la médula y llegan a la piel, los músculos y los órganos. Llevan los mensajes de ida y vuelta al cerebro.", tip: "Son como cables muy delgados que recorren tu cuerpo." },
    { id: "reflejo", name: "Reflejo", art: "el", emoji: "⚡", fn: "responder muy rápido, sin pensar, para protegernos", more: "En un reflejo la orden sale de la médula sin esperar a que pienses. Por eso sacas la mano de algo muy caliente en un instante.", tip: "Parpadear cuando algo se acerca a tu ojo también es un reflejo." },
  ]);
  GX.addItems({ w: 1, lv: 2, oa: "4-7" }, [
    mc("¿Qué parte del cuerpo protege al cerebro?", "El cráneo", ["Las costillas", "La columna vertebral", "La pelvis"], "Los huesos del cráneo protegen al cerebro como un casco.", { fi: ["cerebro"] }),
    mc("¿Qué protege a la médula espinal?", "La columna vertebral", ["El cráneo", "Las costillas", "El fémur"], "La médula baja por dentro de la columna vertebral, que la cuida.", { fi: ["medula"] }),
    mc("Tocas una olla muy caliente y sacas la mano sin pensar. ¿Cómo se llama esa respuesta rápida?", "Reflejo", ["Digestión", "Sueño", "Crecimiento"], "Un reflejo es una respuesta muy rápida que nos protege.", { fi: ["reflejo"], em: "🍲" }),
    mc("Ves un semáforo en rojo y te detienes. ¿Qué órgano decide que debes parar?", "El cerebro", ["El estómago", "Los pulmones", "Los huesos"], "Los ojos ven, los nervios llevan el mensaje y el cerebro decide.", { fi: ["cerebro"], em: "🚦" }),
    mc("¿Qué sistema coordina las funciones de tu cuerpo, incluso las que haces sin pensar, como respirar?", "El sistema nervioso", ["El sistema esquelético", "El sistema digestivo", "El sistema excretor"], "El sistema nervioso trabaja siempre, incluso cuando duermes.", { fi: ["cerebro", "nervios"] }),
    mc("¿Qué conviene hacer para proteger tu cerebro al andar en bicicleta?", "Usar casco", ["Ir muy rápido", "Soltar el manubrio", "Andar de noche sin luces"], "El casco protege la cabeza, y dentro de ella está el cerebro.", { fi: ["cerebro"], em: "🚲" }),
    tf("Los nervios llevan mensajes entre el cerebro y todo el cuerpo.", true, "Son como cables que van y vienen entre el cerebro y los músculos, la piel y los órganos.", { fi: ["nervios"] }),
    tf("La médula espinal está dentro de la columna vertebral.", true, "La columna vertebral protege a la médula espinal.", { fi: ["medula"] }),
    tf("El cerebelo se encarga de la digestión de los alimentos.", false, "El cerebelo ayuda al equilibrio y a coordinar los movimientos. La digestión la hacen otros órganos.", { fi: ["cerebelo"] }),
    order("Ordena el camino del mensaje cuando ves una pelota y la atrapas.", ["Los ojos ven la pelota", "Los nervios llevan el mensaje al cerebro", "El cerebro decide atrapar la pelota", "Los nervios llevan la orden a los músculos", "Tu mano atrapa la pelota"], "Los sentidos envían mensajes al cerebro, él decide y manda órdenes por los nervios a los músculos.", { fi: ["cerebro", "nervios"] }),
    sort("¿Es parte del sistema nervioso?", ["Sí es", "No es"], [["Cerebro", 0], ["Médula espinal", 0], ["Nervios", 0], ["Estómago", 1], ["Pulmones", 1], ["Fémur", 1]], "El sistema nervioso está formado por el cerebro, la médula espinal y los nervios.", { fi: ["cerebro", "medula", "nervios"] }),
    match("Une cada parte del sistema nervioso con lo que hace.", [["Cerebro", "Piensa y da órdenes"], ["Cerebelo", "Ayuda al equilibrio"], ["Médula espinal", "Baja protegida por la columna"], ["Nervios", "Se reparten por brazos y piernas"]], "Cada parte del sistema nervioso tiene su trabajo y todas colaboran.", { fi: ["cerebro", "cerebelo", "medula", "nervios"] }),
  ]);

  /* =============== MUNDO 2 · HUESOS Y MÚSCULOS =============== */
  GX.defFichas(2, 1, "2-7", [
    { id: "esqueleto", name: "Esqueleto", art: "el", emoji: "🦴", fn: "sostener el cuerpo y proteger los órganos", who: "¿Qué conjunto de huesos sostiene tu cuerpo?", more: "Está formado por muchos huesos unidos. Una persona adulta tiene 206. Con los músculos nos permite movernos.", tip: "¡Los bebés tienen más huesos que los adultos! Algunos se van uniendo al crecer." },
    { id: "craneo", name: "Cráneo", art: "el", sc: ["esqueleto", "craneo"], fn: "proteger el cerebro", who: "¿Qué parte del esqueleto protege al cerebro?", more: "Está formado por varios huesos unidos. Funciona como un casco para el cerebro.", tip: "En la cara también hay huesos, como la mandíbula." },
    { id: "costillas", name: "Costillas", art: "las", pl: true, sc: ["esqueleto", "costillas"], fn: "proteger el corazón y los pulmones", who: "¿Qué huesos forman una jaula que protege el corazón y los pulmones?", more: "Forman una especie de jaula llamada caja torácica. Se mueven un poco cuando respiras.", tip: "Puedes sentirlas poniendo las manos a los lados de tu pecho." },
    { id: "columna", name: "Columna vertebral", art: "la", sc: ["esqueleto", "columna"], fn: "sostener el cuerpo y proteger la médula espinal", who: "¿Qué parte del esqueleto sostiene el cuerpo y protege la médula espinal?", more: "Está formada por huesitos llamados vértebras, puestos uno sobre otro. Gracias a ellos puedes doblar la espalda.", tip: "Una buena postura cuida tu espalda." },
    { id: "musculos", name: "Músculos", art: "los", pl: true, emoji: "💪", fn: "mover los huesos para que podamos movernos", who: "¿Qué partes del cuerpo se contraen para mover los huesos?", more: "Los músculos se acortan (se contraen) y se alargan (se relajan). Así mueven los huesos. Con ejercicio se fortalecen.", tip: "El corazón también es un músculo." },
  ]);
  GX.addItems({ w: 2, lv: 1, oa: "2-7" }, [
    mc("¿Qué huesos forman una jaula que protege el corazón y los pulmones?", "Las costillas", ["El cráneo", "La pelvis", "Los dedos"], "Las costillas forman la caja torácica.", { fi: ["costillas"] }),
    mc("Si no tuviéramos huesos, ¿qué pasaría?", "No podríamos mantenernos de pie", ["Correríamos más rápido", "Seríamos más fuertes", "Creceríamos más alto"], "El esqueleto sostiene nuestro cuerpo y le da forma.", { fi: ["esqueleto"] }),
    mc("¿Qué necesitas para mover tus huesos?", "Los músculos", ["El pelo", "Las uñas", "Los dientes"], "Los músculos se contraen y mueven los huesos.", { fi: ["musculos"], em: "💪" }),
    mc("¿Qué hueso protege a tu cerebro?", "El cráneo", ["Las costillas", "La columna", "El fémur"], "El cráneo es como un casco natural.", { fi: ["craneo"] }),
    mc("¿Qué actividad ayuda a que tus músculos se desarrollen?", "Correr, saltar y jugar al aire libre", ["Estar sentado todo el día", "Mirar pantallas muchas horas", "Dormir todo el día"], "El ejercicio hace crecer y fortalece los músculos.", { fi: ["musculos"], oa: "2-8", em: "⚽" }),
    mc("El corazón es un músculo. ¿Qué ayuda a fortalecerlo?", "La actividad física", ["Estar quieto todo el día", "Dormir muy poco", "Comer solo dulces"], "Hacer ejercicio todos los días fortalece los músculos y también el corazón.", { oa: "2-8", fi: ["musculos"] }),
    tf("Los músculos se fortalecen cuando hacemos ejercicio.", true, "Con actividad física los músculos se desarrollan.", { fi: ["musculos"], oa: "2-8" }),
    tf("El cráneo protege al corazón.", false, "El cráneo protege al cerebro. Al corazón lo protegen las costillas.", { fi: ["craneo", "costillas"] }),
    tf("El esqueleto sostiene el cuerpo.", true, "Los huesos le dan forma y sostén al cuerpo.", { fi: ["esqueleto"] }),
    sort("¿Es un hueso o un músculo?", ["🦴 Hueso", "💪 Músculo"], [["Cráneo", 0], ["Músculo del brazo", 1], ["Costillas", 0], ["Músculo de la pierna", 1], ["Columna vertebral", 0], ["Músculo de la espalda", 1]], "Los huesos sostienen y protegen; los músculos se contraen y mueven los huesos.", { fi: ["esqueleto", "musculos"] }),
    order("Ordena lo que pasa cuando levantas el brazo.", ["Piensas: «voy a levantar el brazo»", "Los músculos se acortan", "Los huesos se mueven", "El brazo sube"], "El cerebro manda la orden, los músculos se contraen y mueven los huesos.", { fi: ["musculos"] }),
    match("Une cada hueso con lo que protege.", [["Cráneo", "Cerebro"], ["Costillas", "Corazón y pulmones"], ["Columna vertebral", "Médula espinal"]], "Los huesos protegen órganos importantes.", { fi: ["craneo", "costillas", "columna"] }),
  ]);

  GX.defFichas(2, 2, "4-5", [
    { id: "pelvis", name: "Pelvis", art: "la", sc: ["esqueleto", "pelvis"], fn: "sostener el tronco y proteger los órganos de la parte baja del vientre", more: "Es el hueso de la cadera. Une la columna con las piernas.", tip: "Sostiene gran parte del peso de tu cuerpo." },
    { id: "humero", name: "Húmero", art: "el", sc: ["esqueleto", "humero"], fn: "formar el brazo, entre el hombro y el codo", more: "Es el hueso largo del brazo. En el codo se une con el radio y el cúbito.", tip: "Es un hueso largo." },
    { id: "femur", name: "Fémur", art: "el", sc: ["esqueleto", "femur"], fn: "sostener el cuerpo en el muslo (es el hueso más largo)", more: "Es el hueso más largo y fuerte del cuerpo. Está en el muslo.", tip: "Mide alrededor de un cuarto de tu estatura." },
    { id: "articulacion", name: "Articulación", art: "la", sc: ["brazo", "articulacion"], fn: "unir dos huesos y permitir que se muevan", more: "El codo, la rodilla y el hombro son articulaciones. Algunas articulaciones, como las del cráneo, casi no se mueven.", tip: "Sin articulaciones tu cuerpo sería rígido como una tabla." },
    { id: "tendon", name: "Tendón", art: "el", sc: ["brazo", "tendon"], fn: "unir los músculos a los huesos", who: "¿Qué estructura une un músculo con un hueso?", more: "Son cordones resistentes. Cuando el músculo se contrae, el tendón tira del hueso y lo mueve.", tip: "El tendón más grande del cuerpo está detrás del talón." },
    { id: "biceps", name: "Bíceps", art: "el", sc: ["brazo", "biceps"], fn: "doblar el brazo al contraerse", conf: ["triceps"], more: "Está en la parte de adelante del brazo. Al contraerse levanta el antebrazo.", tip: "Trabaja en pareja con el tríceps." },
    { id: "triceps", name: "Tríceps", art: "el", sc: ["brazo", "triceps"], fn: "estirar el brazo al contraerse", conf: ["biceps"], more: "Está en la parte de atrás del brazo. Cuando el bíceps se contrae, el tríceps se relaja, y al revés.", tip: "Músculos que trabajan en pareja se llaman antagonistas." },
  ]);
  GX.addItems({ w: 2, lv: 2, oa: "4-6" }, [
    mc("Cuando el bíceps se contrae, ¿qué le pasa al tríceps?", "Se relaja", ["También se contrae", "Se convierte en hueso", "Se corta"], "Los músculos trabajan en pareja: mientras uno se contrae, el otro se relaja.", { fi: ["biceps", "triceps"] }),
    mc("¿Cuál de estas partes del cuerpo es una articulación?", "El codo", ["El fémur", "El bíceps", "El tendón"], "El codo une el húmero con los huesos del antebrazo y permite doblar el brazo.", { fi: ["articulacion"] }),
    mc("¿Qué función cumple el esqueleto además de sostener el cuerpo?", "Proteger órganos importantes", ["Digerir los alimentos", "Producir sudor", "Captar los olores"], "El cráneo, las costillas y la columna protegen al cerebro, al corazón, a los pulmones y a la médula.", { oa: "4-5", fi: ["craneo", "costillas"] }),
    mc("¿Qué hueso protege al cerebro?", "El cráneo", ["La pelvis", "El fémur", "El húmero"], "El cráneo cubre y protege al cerebro.", { oa: "4-5", fi: ["craneo"] }),
    mc("¿Qué estructura permite que dobles la rodilla?", "Una articulación", ["La pelvis", "Una vértebra", "El cráneo"], "En la rodilla se unen huesos y los músculos los mueven.", { fi: ["articulacion"], em: "🦵" }),
    mc("Para tener huesos y músculos sanos conviene…", "hacer actividad física y comer sano", ["pasar todo el día sin moverse", "no comer lácteos ni verduras", "dormir muy poco"], "La actividad física y una alimentación variada cuidan huesos y músculos.", { oa: "4-5", fi: ["esqueleto"] }),
    tf("Los tendones unen los huesos con otros huesos.", false, "Los tendones unen los músculos con los huesos.", { fi: ["tendon"] }),
    tf("El fémur es el hueso más largo del cuerpo.", true, "Está en el muslo y sostiene gran parte del peso.", { oa: "4-5", fi: ["femur"] }),
    tf("La columna vertebral está formada por huesitos llamados vértebras.", true, "Las vértebras se apilan y protegen la médula espinal.", { oa: "4-5", fi: ["columna"] }),
    order("Ordena cómo se dobla el brazo.", ["El cerebro envía la orden por los nervios", "El bíceps se contrae (se acorta)", "El tendón tira del hueso del antebrazo", "El brazo se dobla"], "El músculo se contrae y, por medio del tendón, mueve el hueso.", { fi: ["biceps", "tendon"] }),
    sort("¿Hueso, músculo o articulación?", ["🦴 Hueso", "💪 Músculo", "🔗 Articulación"], [["Fémur", 0], ["Costillas", 0], ["Bíceps", 1], ["Tríceps", 1], ["Codo", 2], ["Rodilla", 2]], "Los huesos sostienen, los músculos mueven y las articulaciones unen los huesos.", { fi: ["femur", "biceps", "articulacion"] }),
    match("Une cada estructura con su función.", [["Hueso", "Sostiene y protege"], ["Músculo", "Se contrae para mover los huesos"], ["Tendón", "Une el músculo al hueso"], ["Articulación", "Une huesos y deja que se muevan"]], "Huesos, músculos, tendones y articulaciones trabajan juntos para el movimiento.", { fi: ["tendon", "articulacion", "musculos"] }),
  ]);
})();
