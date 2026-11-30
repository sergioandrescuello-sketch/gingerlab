/* 8° básico · Ciencias Naturales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "8b-cn-u1",
  curso: "8b", asig: "cn", n: 1,
  titulo: "Nutrición y salud",

  conceptos: [
    { t: "NUTRIENTE", d: "Sustancia de los alimentos que el cuerpo usa para crecer, repararse y obtener energía", e: "🥦" },
    { t: "ESTÓMAGO", d: "Órgano con forma de bolsa donde los jugos gástricos digieren el alimento", e: "🫃" },
    { t: "INTESTINO", d: "Tubo largo donde se absorben los nutrientes (delgado) y el agua (grueso)", e: "🌀" },
    { t: "ENZIMA", d: "Proteína que acelera la descomposición de los alimentos en moléculas pequeñas", e: "✂️" },
    { t: "HÍGADO", d: "Órgano que produce la bilis, que ayuda a digerir las grasas", e: "🟤" },
    { t: "PULMÓN", d: "Órgano del sistema respiratorio donde se intercambian los gases", e: "🫁" },
    { t: "ALVÉOLO", d: "Saquito pulmonar rodeado de capilares donde pasa el oxígeno a la sangre", e: "🎈" },
    { t: "DIAFRAGMA", d: "Músculo bajo los pulmones que se contrae al inspirar", e: "💪" },
    { t: "CORAZÓN", d: "Órgano muscular que bombea la sangre a todo el cuerpo", e: "❤️" },
    { t: "ARTERIA", d: "Vaso sanguíneo que lleva la sangre desde el corazón hacia el cuerpo", e: "🔴" },
    { t: "VENA", d: "Vaso sanguíneo que devuelve la sangre hacia el corazón", e: "🔵" },
    { t: "CAPILAR", d: "Vaso sanguíneo muy delgado donde ocurre el intercambio con las células", e: "🕸️" },
    { t: "PLASMA", d: "Parte líquida de la sangre que transporta nutrientes y desechos", e: "💧" },
    { t: "RIÑÓN", d: "Órgano que filtra la sangre y forma la orina", e: "🫘" },
    { t: "ORINA", d: "Líquido con agua, urea y sales que el cuerpo elimina", e: "🚽" },
    { t: "UREA", d: "Desecho que se forma al usar las proteínas y sale en la orina", e: "🧪" },
    { t: "LÍPIDO", d: "Nutriente como las grasas y aceites, que aporta 9 kcal por gramo", e: "🧈" },
    { t: "PROTEÍNA", d: "Nutriente formado por aminoácidos que construye y repara tejidos", e: "🥚" },
    { t: "KILOCALORÍA", d: "Unidad con que se mide la energía que aportan los alimentos", e: "🔥" },
    { t: "SEDENTARISMO", d: "Estilo de vida con muy poca actividad física", e: "🛋️" }
  ],

  preguntas: [
    { p: "¿Qué cuatro sistemas trabajan juntos en la nutrición del cuerpo?", o: ["Digestivo, respiratorio, circulatorio y excretor", "Óseo, muscular, nervioso y piel", "Solo el digestivo", "Inmune, nervioso, óseo y digestivo"], x: "La nutrición incluye obtener nutrientes y oxígeno, repartirlos y eliminar desechos." },
    { p: "¿Qué ocurre en la boca durante la digestión?", o: ["Los dientes trituran el alimento y la saliva empieza a digerirlo", "Se absorben todos los nutrientes", "Se forma la orina", "Se intercambian gases"], x: "En la boca hay digestión mecánica (masticar) y química (saliva)." },
    { p: "¿Dónde se absorbe la mayor parte de los nutrientes?", o: ["En el intestino delgado", "En el esófago", "En la boca", "En el intestino grueso"], x: "Sus paredes tienen pliegues que pasan los nutrientes a la sangre." },
    { p: "¿Qué se absorbe principalmente en el intestino grueso?", o: ["El agua", "Las proteínas", "El oxígeno", "La bilis"], x: "Allí se recupera agua y se forman las heces." },
    { p: "¿Para qué sirve la bilis que produce el hígado?", o: ["Para ayudar a digerir las grasas", "Para transportar oxígeno", "Para filtrar la sangre", "Para formar los huesos"], x: "La bilis separa las grasas en gotitas pequeñas que las enzimas digieren mejor." },
    { p: "¿Qué hace el diafragma al inspirar?", o: ["Se contrae y baja, y los pulmones se llenan de aire", "Se relaja y sube, y sale el aire", "Bombea la sangre", "Produce saliva"], x: "Al contraerse aumenta el espacio del tórax y entra el aire." },
    { p: "¿Qué gas pasa de los alvéolos a la sangre?", o: ["Oxígeno", "Dióxido de carbono", "Nitrógeno puro", "Vapor de agua"], x: "El dióxido de carbono hace el camino inverso: de la sangre a los alvéolos." },
    { p: "¿Por qué pasan los gases entre alvéolo y capilar?", o: ["Por difusión, desde donde hay más concentración a donde hay menos", "Porque el corazón los empuja", "Porque los alvéolos los digieren", "Por la orina"], x: "Cada gas se mueve hacia el lugar donde está menos concentrado." },
    { p: "¿Qué tipo de vaso sanguíneo sale del corazón?", o: ["La arteria", "La vena", "El uréter", "El bronquio"], x: "Las arterias salen del corazón y las venas vuelven a él." },
    { p: "¿Dónde ocurre el intercambio de sustancias entre la sangre y las células?", o: ["En los capilares", "En la aorta", "En el estómago", "En la tráquea"], x: "Los capilares tienen paredes muy finas que dejan pasar sustancias." },
    { p: "¿Qué componente de la sangre transporta el oxígeno?", o: ["Los glóbulos rojos", "Los glóbulos blancos", "Las plaquetas", "La bilis"], x: "Contienen hemoglobina, que se une al oxígeno." },
    { p: "¿Cuál es la función principal de los riñones?", o: ["Filtrar la sangre y formar la orina", "Digerir los alimentos", "Producir oxígeno", "Bombear la sangre"], x: "Retienen lo útil y eliminan desechos como la urea." },
    { p: "¿Qué camino sigue la orina después de formarse en el riñón?", o: ["Uréter, vejiga y uretra", "Esófago, estómago e intestino", "Tráquea, bronquios y pulmón", "Arteria, capilar y vena"], x: "La vejiga la almacena hasta que se elimina." },
    { p: "¿Qué nutriente aporta más energía por gramo?", o: ["Los lípidos (9 kcal)", "Las proteínas (4 kcal)", "Los carbohidratos (4 kcal)", "El agua (0 kcal)"], x: "Las grasas entregan más del doble de energía que los otros." },
    { p: "¿Cuál es la principal fuente de energía del cuerpo?", o: ["La glucosa de los carbohidratos", "Las vitaminas", "Las sales minerales", "El agua"], x: "Cereales, arroz y frutas aportan carbohidratos." },
    { p: "¿Qué alimento es una buena fuente de proteínas?", o: ["Legumbres como lentejas y porotos", "Azúcar", "Aceite", "Bebida gaseosa"], x: "Huevos, carnes, lácteos, legumbres y quínoa aportan proteínas." },
    { p: "¿Qué avisan los sellos negros «ALTO EN» de los envases en Chile?", o: ["Exceso de azúcar, grasas saturadas, sodio o calorías", "Que el alimento es orgánico", "Que no tiene calorías", "Que es apto para veganos"], x: "La Ley de Alimentos exige advertir los nutrientes críticos." },
    { p: "¿Qué nutriente puede faltar en una dieta vegana si no se suplementa?", o: ["La vitamina B12", "El agua", "Los carbohidratos", "La fibra"], x: "La B12 viene sobre todo de alimentos de origen animal." },
    { p: "¿Cuál es un hábito de vida saludable?", o: ["Hacer actividad física con frecuencia", "Pasar el día sentado", "Saltarse comidas", "Consumir tabaco"], x: "La actividad física fortalece el corazón y previene enfermedades." },
    { p: "¿Qué daño produce el tabaco en el sistema respiratorio?", o: ["Daña los pulmones y aumenta el riesgo de cáncer", "Mejora la respiración", "Limpia los alvéolos", "No tiene efectos"], x: "El humo del tabaco tiene sustancias tóxicas que afectan pulmones y corazón." }
  ],

  frases: [
    { f: "Los nutrientes se absorben en el intestino ___.", o: ["delgado", "grueso", "ciego"] },
    { f: "El ___ bombea la sangre por todo el cuerpo.", o: ["corazón", "pulmón", "riñón"] },
    { f: "El intercambio de gases ocurre en los ___.", o: ["alvéolos", "riñones", "dientes"] },
    { f: "Las ___ llevan la sangre de vuelta al corazón.", o: ["venas", "arterias", "uñas"] },
    { f: "Los riñones filtran la ___.", o: ["sangre", "comida", "saliva"] },
    { f: "La orina se almacena en la ___.", o: ["vejiga", "tráquea", "boca"] },
    { f: "Un gramo de lípidos aporta ___ kilocalorías.", o: ["9", "4", "0"] },
    { f: "Los glóbulos ___ transportan el oxígeno.", o: ["rojos", "blancos", "verdes"] },
    { f: "Al inspirar, el ___ se contrae.", o: ["diafragma", "estómago", "hígado"] },
    { f: "Las ___ aceleran la digestión de los alimentos.", o: ["enzimas", "venas", "uñas"] }
  ]
});
