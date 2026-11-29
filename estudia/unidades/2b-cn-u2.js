/* 2° básico · Ciencias Naturales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "2b-cn-u2",
  curso: "2b", asig: "cn", n: 2,
  titulo: "Animales en peligro",

  conceptos: [
    { t: "NATIVO", d: "Animal que es propio de un lugar", e: "🏞️" },
    { t: "EXTINCIÓN", d: "Cuando una especie desaparece para siempre", e: "⚠️" },
    { t: "HÁBITAT", d: "Hogar donde un animal encuentra agua, aire y alimento", e: "🏡" },
    { t: "HUEMUL", d: "Ciervo del sur de Chile que está en peligro", e: "🦌" },
    { t: "BALLENA", d: "La azul es el animal más grande y está en peligro", e: "🐋" },
    { t: "CÓNDOR", d: "Gran ave de la cordillera, símbolo de fuerza para los Aymara", e: "🦅" },
    { t: "MAMÍFEROS", d: "Animales con mamas para alimentar a sus crías", e: "🐄" },
    { t: "AVES", d: "Nacen de un huevo y tienen plumas y alas", e: "🐦" },
    { t: "REPTILES", d: "Tienen el cuerpo cubierto de escamas", e: "🦎" },
    { t: "ANFIBIOS", d: "De pequeños viven en el agua y de adultos en tierra y agua", e: "🐸" },
    { t: "PECES", d: "Tienen aletas y viven siempre en el agua", e: "🐟" },
    { t: "BRANQUIAS", d: "Con ellas respiran los peces", e: "🫧" },
    { t: "INVERTEBRADOS", d: "Animales sin columna vertebral, como la chinita", e: "🐞" },
    { t: "HUEVO", d: "De él nacen las aves y las tortugas", e: "🥚" },
    { t: "ORUGA", d: "Lo que sale del huevo de una mariposa", e: "🐛" },
    { t: "PUPA", d: "Etapa en que la oruga se transforma en mariposa", e: "🦋" },
    { t: "NINFA", d: "Saltamontes joven que todavía está creciendo", e: "🦗" },
    { t: "RENACUAJO", d: "Cría de la rana que nada en el agua", e: "💧" },
    { t: "SEQUÍA", d: "Falta de lluvia por mucho tiempo", e: "🏜️" }
  ],

  preguntas: [
    { p: "¿Qué es un animal nativo?", o: ["Un animal propio de un lugar", "Un animal de juguete", "Un animal que vive en el zoológico", "Un animal inventado"], x: "Un animal nativo vive naturalmente en un lugar, como el huemul en Chile." },
    { p: "¿Qué significa que un animal está en peligro de extinción?", o: ["Que quedan pocos y pueden desaparecer", "Que hay muchísimos", "Que es peligroso", "Que es una mascota"], x: "Si quedan muy pocos, ese animal podría desaparecer para siempre." },
    { p: "¿En qué zona de Chile vive el huemul?", o: ["En la Zona Sur", "En el desierto", "En la Antártica", "En la Isla de Pascua"], x: "El huemul vive en los bosques y montañas del sur de Chile." },
    { p: "¿Por qué está en peligro el loro tricahue?", o: ["Lo venden como mascota y destruyen su hogar", "Porque come mucho", "Porque vuela muy alto", "Porque es muy grande"], x: "Sacarlos de su hábitat para venderlos los pone en riesgo." },
    { p: "¿Qué daña a la tortuga cabezona?", o: ["La contaminación del océano", "La nieve", "Los árboles", "El viento"], x: "El plástico y la basura en el mar dañan su hogar." },
    { p: "¿Cómo puedes ayudar a los animales del mar?", o: ["No botando plástico al mar", "Botando basura en la playa", "Cazándolos", "Haciendo fuego en la arena"], x: "Mantener limpio el océano protege a tortugas, ballenas y peces." },
    { p: "¿Por qué está en peligro la rana del Loa?", o: ["Por la sequía donde vive", "Porque hace mucho frío", "Porque hay demasiada agua", "Porque come mucho"], x: "Sin agua, las ranas no pueden vivir ni poner sus huevos." },
    { p: "¿Qué daña el hogar del gruñidor de Valeria?", o: ["Los incendios forestales", "La lluvia", "Las flores", "El sol de la mañana"], x: "Por eso nunca hay que encender fuego en lugares no permitidos." },
    { p: "¿Con qué respiran los peces?", o: ["Con branquias", "Con pulmones", "Con las aletas", "Con la cola"], x: "Las branquias sacan el oxígeno del agua." },
    { p: "¿De qué está cubierto el cuerpo de los reptiles?", o: ["De escamas", "De plumas", "De pelo", "De hojas"], x: "Lagartijas, culebras y tortugas tienen escamas." },
    { p: "¿Qué tienen las aves en su cuerpo?", o: ["Plumas", "Escamas", "Branquias", "Aletas"], x: "Las aves tienen plumas, dos alas y dos patas." },
    { p: "¿Qué tienen los mamíferos para alimentar a sus crías?", o: ["Mamas", "Plumas", "Escamas", "Branquias"], x: "Las crías de los mamíferos toman leche de su madre." },
    { p: "¿Qué es un hábitat?", o: ["El lugar donde vive un animal", "Un tipo de comida", "Un juego", "Un animal en peligro"], x: "En su hábitat el animal encuentra agua, aire, luz y alimento." },
    { p: "¿Qué amenaza el hogar del chucao?", o: ["La tala de árboles", "La lluvia del bosque", "Los hongos", "Las piedras"], x: "Cortar los árboles destruye el bosque donde vive." },
    { p: "¿Qué sale del huevo de una mariposa?", o: ["Una oruga", "Un pollito", "Un renacuajo", "Una ninfa"], x: "Huevo, oruga, pupa y mariposa: así es su ciclo de vida." },
    { p: "En el ciclo de la mariposa, ¿qué viene después de la oruga?", o: ["La pupa", "El huevo", "El renacuajo", "El polluelo"], x: "La oruga se convierte en pupa, y la pupa en mariposa." },
    { p: "¿Dónde crecen las crías de los perros antes de nacer?", o: ["En el vientre de su madre", "En un huevo", "En el agua", "En un nido"], x: "Los perros son mamíferos: sus crías crecen dentro de la madre." },
    { p: "¿Dónde ponen sus huevos las tortugas marinas?", o: ["En la arena de la playa", "En un árbol", "En la nieve", "En un nido de plumas"], x: "Al nacer, las tortuguitas caminan hacia el mar." },
    { p: "¿Dónde dejan sus huevos las ranas?", o: ["En el agua", "En la arena seca", "En el aire", "En una cueva"], x: "Las crías de las ranas empiezan su vida en el agua." },
    { p: "Después de la niñez, ¿qué etapa viene en la vida de una persona?", o: ["La adolescencia", "El nacimiento", "La pupa", "La niñez otra vez"], x: "Nacimiento, niñez, adolescencia, adultez y vejez." }
  ],

  frases: [
    { f: "Un animal ___ es propio de un lugar.", o: ["nativo", "falso", "dormido"] },
    { f: "La ballena azul está en peligro de ___.", o: ["extinción", "fiesta", "sueño"] },
    { f: "El ___ es el hogar de un animal.", o: ["hábitat", "huevo", "plumaje"] },
    { f: "Los peces respiran por ___.", o: ["branquias", "pulmones", "plumas"] },
    { f: "Las aves tienen el cuerpo cubierto de ___.", o: ["plumas", "escamas", "aletas"] },
    { f: "Los reptiles tienen el cuerpo cubierto de ___.", o: ["escamas", "plumas", "pelo"] },
    { f: "De los huevos de mariposa salen ___.", o: ["orugas", "pollitos", "peces"] },
    { f: "Las ranas dejan sus huevos en el ___.", o: ["agua", "árbol", "desierto"] },
    { f: "El saltamontes joven se llama ___.", o: ["ninfa", "oruga", "cachorro"] },
    { f: "La tala de ___ destruye el hogar del chucao.", o: ["árboles", "nubes", "piedras"] }
  ]
});
