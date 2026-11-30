/* 6° básico · Matemática · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "6b-ma-u3",
  curso: "6b", asig: "ma", n: 3,
  titulo: "Ángulos, triángulos, teselaciones, área y volumen",

  mate: {
    gen: ["s6_comp", "s6_supl", "s6_tri", "s6_cuad", "s6_area_tri", "s6_area_par", "s6_cubo_area", "s6_cubo_vol", "vol_prisma", "area_prisma"],
    problemas: [
      { p: "Dos ángulos son suplementarios y uno mide 65°. ¿Cuánto mide el otro?", r: "115", u: "grados", x: "Suplementarios suman 180°: 180 − 65 = 115." },
      { p: "En un triángulo rectángulo, uno de los ángulos agudos mide 30°. ¿Cuánto mide el otro ángulo agudo?", r: "60", u: "grados", x: "Los tres suman 180°: 180 − 90 − 30 = 60." },
      { p: "Un terreno rectangular mide 12 m de largo y 7 m de ancho. ¿Cuál es su área?", r: "84", u: "m²", x: "12 · 7 = 84." },
      { p: "Una vela triangular tiene 6 m de base y 4 m de altura. ¿Cuál es su área?", r: "12", u: "m²", x: "(6 · 4) : 2 = 24 : 2 = 12." },
      { p: "Una caja mide 10 cm de largo, 5 cm de ancho y 4 cm de alto. ¿Cuál es su volumen?", r: "200", u: "cm³", x: "10 · 5 · 4 = 200." },
      { p: "¿Cuántos cubitos de 1 cm³ caben en un cubo de 4 cm de arista?", r: "64", u: "cubitos", x: "4 · 4 · 4 = 64." },
      { p: "Se quiere forrar un cubo de 5 cm de arista. ¿Cuánto papel se necesita como mínimo?", r: "150", u: "cm²", x: "El cubo tiene 6 caras de 5 · 5 = 25 cm², y 6 · 25 = 150." },
      { p: "Un cuadrilátero tiene ángulos de 90°, 90° y 120°. ¿Cuánto mide el cuarto ángulo?", r: "60", u: "grados", x: "Suman 360°: 360 − 90 − 90 − 120 = 60." }
    ]
  },

  conceptos: [
    { t: "AGUDO", d: "Ángulo que mide más de 0° y menos de 90°", e: "📐" },
    { t: "RECTO", d: "Ángulo que mide exactamente 90°", e: "🔲" },
    { t: "OBTUSO", d: "Ángulo que mide más de 90° y menos de 180°", e: "↖️" },
    { t: "TRANSPORTADOR", d: "Instrumento para medir y construir ángulos en grados", e: "🧭" },
    { t: "COMPÁS", d: "Instrumento para trazar circunferencias y copiar medidas", e: "✏️" },
    { t: "SUPLEMENTARIOS", d: "Dos ángulos que juntos suman 180°", e: "➖" },
    { t: "COMPLEMENTARIOS", d: "Dos ángulos que juntos suman 90°", e: "📏" },
    { t: "OPUESTOS POR EL VÉRTICE", d: "Ángulos que se forman al cruzarse dos rectas y que miden lo mismo", e: "✖️" },
    { t: "EQUILÁTERO", d: "Triángulo con sus tres lados iguales", e: "🔺" },
    { t: "ISÓSCELES", d: "Triángulo con dos lados iguales", e: "🔻" },
    { t: "ESCALENO", d: "Triángulo con sus tres lados distintos", e: "📐" },
    { t: "CUADRILÁTERO", d: "Polígono de cuatro lados", e: "🟦" },
    { t: "TRASLACIÓN", d: "Mover una figura en línea recta sin girarla", e: "➡️" },
    { t: "ROTACIÓN", d: "Girar una figura en torno a un punto", e: "🔄" },
    { t: "REFLEXIÓN", d: "Voltear una figura como en un espejo", e: "🪞" },
    { t: "TESELACIÓN", d: "Cubrir un plano con figuras sin dejar huecos ni encimarlas", e: "🧩" },
    { t: "RED", d: "Figura plana que, al doblarla, arma un cuerpo geométrico", e: "📦" },
    { t: "ÁREA", d: "Medida de una superficie; se mide en cm² o m²", e: "⬛" },
    { t: "VOLUMEN", d: "Espacio que ocupa un cuerpo; se mide en cm³ o m³", e: "🧊" },
    { t: "PARALELEPÍPEDO", d: "Cuerpo con seis caras rectangulares, como una caja de zapatos", e: "🎁" }
  ],

  preguntas: [
    { p: "Un ángulo mide 35°. ¿Qué tipo de ángulo es?", o: ["Agudo", "Recto", "Obtuso", "Extendido"], x: "Mide menos de 90°, por eso es agudo." },
    { p: "Un ángulo mide 120°. ¿Qué tipo de ángulo es?", o: ["Obtuso", "Agudo", "Recto", "Completo"], x: "Está entre 90° y 180°, por eso es obtuso." },
    { p: "¿Cuánto mide un ángulo extendido?", o: ["180°", "90°", "360°", "100°"], x: "Un ángulo extendido forma una línea recta: 180°." },
    { p: "Dos ángulos son suplementarios y uno mide 70°. ¿Cuánto mide el otro?", o: ["110°", "20°", "70°", "290°"], x: "Suman 180°: 180° − 70° = 110°." },
    { p: "Dos ángulos son complementarios y uno mide 25°. ¿Cuánto mide el otro?", o: ["65°", "155°", "25°", "75°"], x: "Suman 90°: 90° − 25° = 65°." },
    { p: "Dos rectas se cruzan y uno de los ángulos mide 40°. ¿Cuánto mide su opuesto por el vértice?", o: ["40°", "140°", "50°", "320°"], x: "Los ángulos opuestos por el vértice miden lo mismo." },
    { p: "Si dos rectas paralelas son cortadas por una transversal, los ángulos correspondientes…", o: ["miden lo mismo", "suman 90°", "suman 360°", "siempre son rectos"], x: "Los ángulos correspondientes entre paralelas son iguales." },
    { p: "¿Cuánto suman los ángulos interiores de cualquier triángulo?", o: ["180°", "360°", "90°", "270°"], x: "En todo triángulo, los tres ángulos interiores suman 180°." },
    { p: "Un triángulo tiene ángulos de 50° y 60°. ¿Cuánto mide el tercero?", o: ["70°", "90°", "110°", "80°"], x: "180° − 50° − 60° = 70°." },
    { p: "¿Cuánto suman los ángulos interiores de un cuadrilátero?", o: ["360°", "180°", "400°", "90°"], x: "Un cuadrilátero se puede dividir en dos triángulos: 2 · 180° = 360°." },
    { p: "Un triángulo tiene un ángulo de 90°. ¿Cómo se llama según sus ángulos?", o: ["Rectángulo", "Acutángulo", "Obtusángulo", "Equilátero"], x: "El triángulo que tiene un ángulo recto es rectángulo." },
    { p: "Un triángulo tiene sus tres ángulos agudos. ¿Cómo se llama?", o: ["Acutángulo", "Obtusángulo", "Rectángulo", "Escaleno"], x: "Acutángulo: todos sus ángulos miden menos de 90°." },
    { p: "¿Cuánto mide cada ángulo de un triángulo equilátero?", o: ["60°", "90°", "45°", "180°"], x: "Sus tres ángulos son iguales: 180° : 3 = 60°." },
    { p: "¿Se puede construir un triángulo con lados de 2 cm, 3 cm y 8 cm?", o: ["No, porque 2 + 3 es menor que 8", "Sí, siempre se puede", "Sí, es equilátero", "Sí, es isósceles"], x: "La suma de dos lados debe ser mayor que el tercero." },
    { p: "Si una figura se gira en torno a un punto, ¿qué transformación es?", o: ["Rotación", "Traslación", "Reflexión", "Ampliación"], x: "Girar una figura es rotarla." },
    { p: "Al aplicar una transformación isométrica, la figura…", o: ["mantiene su forma y tamaño", "se agranda", "se achica", "cambia de forma"], x: "Las transformaciones isométricas solo cambian la posición." },
    { p: "¿Con cuál de estos polígonos regulares NO se puede teselar el plano solo?", o: ["Pentágono", "Triángulo", "Cuadrado", "Hexágono"], x: "Los ángulos del pentágono regular (108°) no completan 360° en un vértice." },
    { p: "¿Cuál es el área total de un cubo de 2 cm de arista?", o: ["24 cm²", "8 cm²", "12 cm²", "16 cm²"], x: "Cada cara mide 2 · 2 = 4 cm², y el cubo tiene 6 caras: 6 · 4 = 24 cm²." },
    { p: "¿Cuál es el volumen de un cubo de 3 cm de arista?", o: ["27 cm³", "9 cm³", "18 cm³", "54 cm³"], x: "3 · 3 · 3 = 27 cm³." },
    { p: "Una caja 📦 mide 5 cm de largo, 2 cm de ancho y 4 cm de alto. ¿Cuál es su volumen?", o: ["40 cm³", "11 cm³", "20 cm³", "76 cm³"], x: "Volumen = largo · ancho · alto = 5 · 2 · 4 = 40 cm³." }
  ],

  frases: [
    { f: "Un ángulo de 90° es un ángulo ___.", o: ["recto", "agudo", "obtuso"] },
    { f: "Para medir ángulos se usa el ___.", o: ["transportador", "compás", "termómetro"] },
    { f: "Dos ángulos suplementarios suman ___.", o: ["180°", "90°", "360°"] },
    { f: "Los ángulos interiores de un triángulo suman ___.", o: ["180°", "360°", "90°"] },
    { f: "Un triángulo con dos lados iguales es ___.", o: ["isósceles", "escaleno", "equilátero"] },
    { f: "Los ángulos interiores de un cuadrilátero suman ___.", o: ["360°", "180°", "270°"] },
    { f: "Mover una figura sin girarla ni voltearla es una ___.", o: ["traslación", "rotación", "reflexión"] },
    { f: "Un cubo tiene ___ caras.", o: ["6", "4", "8"] },
    { f: "El volumen se mide en unidades ___, como el cm³.", o: ["cúbicas", "cuadradas", "lineales"] },
    { f: "Una ___ cubre el plano sin dejar espacios vacíos.", o: ["teselación", "recta", "red"] }
  ]
});
