/* 5° básico · Historia, Geografía y Ciencias Sociales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-hi-u4",
  curso: "5b", asig: "hi", n: 4,
  titulo: "Derechos, deberes y participación",

  conceptos: [
    { t: "DERECHO", d: "Algo que toda persona puede exigir que se respete", e: "✋" },
    { t: "DEBER", d: "Responsabilidad que tenemos con los demás y con la sociedad", e: "📌" },
    { t: "DIGNIDAD", d: "Valor que tiene cada persona por el solo hecho de ser humana", e: "💎" },
    { t: "DERECHOS HUMANOS", d: "Derechos que tienen todas las personas, sin importar su origen", e: "🌍" },
    { t: "DECLARACIÓN", d: "Documento de 1948 que reconoce los derechos de todas las personas", e: "📜" },
    { t: "CONVENCIÓN", d: "Acuerdo de 1989 que protege a niños, niñas y adolescentes", e: "🧒" },
    { t: "CONSTITUCIÓN", d: "Ley fundamental de Chile, la más importante de todas", e: "📕" },
    { t: "IGUALDAD", d: "Principio de que todos somos iguales ante la ley", e: "🟰" },
    { t: "DISCRIMINAR", d: "Tratar mal a alguien por su origen, religión u otra característica", e: "🚫" },
    { t: "VULNERAR", d: "Pasar a llevar o no respetar un derecho", e: "💔" },
    { t: "MIGRANTE", d: "Persona que deja su país para vivir en otro", e: "🧳" },
    { t: "DISCAPACIDAD", d: "Condición de quienes enfrentan barreras para participar plenamente", e: "♿" },
    { t: "DEFENSORÍA", d: "La de la Niñez es la institución que defiende los derechos de la infancia", e: "🛡️" },
    { t: "ONG", d: "Organización sin fines de lucro creada por ciudadanos", e: "🤲" },
    { t: "VOLUNTARIO", d: "Persona que ayuda a otros sin recibir pago", e: "🙋" },
    { t: "PARTICIPAR", d: "Tomar parte en las decisiones y actividades de la comunidad", e: "🗳️" },
    { t: "COMUNIDAD", d: "Grupo de personas que comparten un lugar o intereses", e: "🏘️" },
    { t: "DEBATE", d: "Conversación ordenada donde se dan opiniones a favor y en contra", e: "🎤" },
    { t: "OPINIÓN", d: "Lo que pensamos sobre un tema, mejor si damos razones", e: "💬" },
    { t: "ENCUESTA", d: "Serie de preguntas a varias personas para conocer lo que piensan", e: "📊" }
  ],

  preguntas: [
    { p: "¿Quiénes tienen derechos humanos?", o: ["Todas las personas", "Solo los adultos", "Solo quienes viven en Chile"], x: "Se tienen por el solo hecho de ser persona, sin importar el origen." },
    { p: "¿En qué año se aprobó la Declaración Universal de Derechos Humanos?", o: ["1948", "1989", "1541"], x: "Fue después de la Segunda Guerra Mundial." },
    { p: "¿Qué acuerdo de 1989 protege a niños, niñas y adolescentes?", o: ["La Convención sobre los Derechos del Niño", "El Tratado de Tordesillas", "La Tasa de Santillán"], x: "Reconoce derechos como la educación, la salud y el juego." },
    { p: "¿Cuál es la ley más importante de Chile?", o: ["La Constitución Política", "El reglamento escolar", "Una ordenanza municipal"], x: "Todas las demás leyes deben respetarla." },
    { p: "¿Qué significa la igualdad ante la ley?", o: ["Que las leyes son iguales para todas las personas", "Que todos ganan el mismo sueldo", "Que todos se visten igual"], x: "Nadie puede tener privilegios ante la justicia." },
    { p: "Si respetas los derechos de tus compañeros, estás cumpliendo un…", o: ["Deber", "Castigo", "Juego"], x: "A cada derecho le corresponde el deber de respetarlo en los demás." },
    { p: "¿Cuál es un deber del Estado?", o: ["Proteger los derechos de las personas", "Decidir qué piensas", "Prohibir jugar"], x: "Por ejemplo, asegurar que niños y niñas puedan educarse." },
    { p: "¿Qué es discriminar?", o: ["Tratar peor a alguien por cómo es o de dónde viene", "Ayudar a un compañero", "Dar tu opinión"], x: "La discriminación vulnera la igualdad y la dignidad." },
    { p: "¿Qué grupos necesitan protección especial de sus derechos?", o: ["Niños, migrantes y personas con discapacidad", "Solo los deportistas", "Nadie"], x: "También los adultos mayores y los pueblos indígenas, entre otros." },
    { p: "El trabajo infantil está prohibido porque…", o: ["Vulnera el derecho de los niños a estudiar y jugar", "Los niños trabajan muy rápido", "Es muy fácil"], x: "Los niños tienen derecho a la educación y al descanso." },
    { p: "¿Qué institución chilena defiende los derechos de la niñez?", o: ["La Defensoría de la Niñez", "La Casa de Contratación", "El cabildo"], x: "Recibe denuncias y vela por los derechos de niños y niñas." },
    { p: "¿Qué es una organización de la sociedad civil?", o: ["Un grupo de ciudadanos que se une por un objetivo común", "Una oficina del gobierno", "Un equipo de la Real Audiencia"], x: "Por ejemplo, juntas de vecinos, ONG, clubes y fundaciones." },
    { p: "¿Cuál de estas es una organización de la sociedad civil?", o: ["Una junta de vecinos", "El Congreso Nacional", "La Corte Suprema"], x: "Las juntas de vecinos trabajan por el bienestar del barrio." },
    { p: "¿Qué hace un voluntario?", o: ["Ayuda a otros sin recibir pago", "Cobra por cada ayuda", "Solo mira"], x: "El voluntariado es una forma de aportar a la comunidad." },
    { p: "¿Qué es lo primero para solucionar un problema de la comunidad?", o: ["Identificar bien el problema", "Culpar a alguien", "Esperar que se solucione solo"], x: "Luego se buscan causas, se proponen ideas y se organiza el trabajo." },
    { p: "¿Cómo se fundamenta bien una opinión?", o: ["Dando razones y ejemplos", "Gritando más fuerte", "Repitiendo lo mismo"], x: "Una opinión con argumentos convence más y se respeta mejor." },
    { p: "En un debate, ¿qué debemos hacer cuando otro habla?", o: ["Escuchar con respeto y esperar el turno", "Interrumpir", "Burlarse"], x: "Se puede no estar de acuerdo y aun así respetar a la otra persona." },
    { p: "¿Para qué sirve una encuesta?", o: ["Para conocer la opinión de muchas personas", "Para medir el clima", "Para fundar ciudades"], x: "Sus resultados se pueden mostrar en tablas y gráficos." },
    { p: "¿Cuál es una forma de participar en el colegio?", o: ["Votar en la elección del centro de estudiantes", "Faltar a clases", "No opinar nunca"], x: "También se participa en la directiva del curso o en proyectos." },
    { p: "¿Cuál acción ayuda al medioambiente de tu comunidad?", o: ["Reciclar y cuidar los espacios públicos", "Botar basura en la calle", "Dejar la llave abierta"], x: "Cuidar el entorno también es un deber de todos." }
  ],

  frases: [
    { f: "Los derechos humanos son para ___ las personas.", o: ["todas", "algunas", "pocas"] },
    { f: "La Declaración Universal de Derechos Humanos es de ___.", o: ["1948", "1989", "1810"] },
    { f: "La Convención sobre los Derechos del Niño es de ___.", o: ["1989", "1948", "1541"] },
    { f: "La ___ es la ley fundamental de Chile.", o: ["Constitución", "encomienda", "encuesta"] },
    { f: "A cada derecho le corresponde un ___.", o: ["deber", "premio", "castigo"] },
    { f: "Tratar mal a alguien por su origen es ___.", o: ["discriminar", "participar", "opinar"] },
    { f: "La Defensoría de la ___ cuida los derechos de niños y niñas.", o: ["Niñez", "Frontera", "Colonia"] },
    { f: "Una junta de ___ ayuda a mejorar el barrio.", o: ["vecinos", "oidores", "virreyes"] },
    { f: "Un buen ___ escucha y da razones.", o: ["debate", "grito", "castigo"] },
    { f: "Votar en el centro de estudiantes es una forma de ___.", o: ["participar", "discriminar", "vulnerar"] }
  ]
});
