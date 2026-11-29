/* =========================================================
   GeoMétrica · Cuaderno de teoremas
   Cada familia de problemas apunta a una de estas fichas; al acertar, la ficha se «sella».
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const T = (world, key, emoji, name, rule, formula) => GX.defTheorem(key, { world, emoji, name, rule, formula: formula || "" });

  /* ---------- Mundo 1 · Ángulos ---------- */
  T(1, "supp", "➖", "Ángulos suplementarios", "Los ángulos que forman una línea recta suman 180°.", "a + b = 180°");
  T(1, "comp", "📐", "Ángulos complementarios", "Los ángulos que forman una esquina recta suman 90°.", "a + b = 90°");
  T(1, "full", "🔄", "Vuelta completa", "Todos los ángulos alrededor de un punto suman 360°.", "a + b + c + … = 360°");
  T(1, "vert", "✖️", "Opuestos por el vértice", "Si dos rectas se cruzan, los ángulos opuestos son iguales.", "a = a′");
  T(1, "classify", "🔎", "Tipos de ángulos", "Agudo: menos de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°.", "");
  T(1, "bisect", "✂️", "Bisectriz", "La bisectriz parte un ángulo en dos partes iguales.", "total = 2 × mitad");
  T(1, "corr", "🅵", "Ángulos correspondientes", "Entre paralelas, los ángulos correspondientes (forma de F) son iguales.", "a = a′");
  T(1, "alt", "🆉", "Alternos internos", "Entre paralelas y en lados opuestos de la transversal, los ángulos (forma de Z) son iguales.", "a = a′");
  T(1, "cons", "🆄", "Conjugados internos", "Entre paralelas y del mismo lado de la transversal, los ángulos (forma de U) suman 180°.", "a + b = 180°");
  T(1, "par_gen", "🛤️", "Paralelas y transversal", "Con dos paralelas cortadas por una recta solo hay dos medidas: o son iguales o suman 180°.", "a  ó  180° − a");
  T(1, "zig", "⚡", "Ángulo quebrado", "Si trazas una paralela por el vértice, el ángulo quebrado es la suma de los dos ángulos alternos.", "x = a + b");
  T(1, "clock", "🕒", "Ángulo del reloj", "Cada hora son 30°; cada minuto, 6° para el minutero y 0,5° para el horario.", "1 h = 30°");

  /* ---------- Mundo 2 · Triángulos ---------- */
  T(2, "tri_sum", "🔺", "Suma de ángulos", "Los tres ángulos de un triángulo siempre suman 180°.", "A + B + C = 180°");
  T(2, "tri_alg", "🧮", "Ángulos con x", "Plantea que los ángulos suman 180°, junta las x y despeja.", "ax + b + … = 180°");
  T(2, "iso", "🔻", "Triángulo isósceles", "Dos lados iguales ⇒ los dos ángulos de la base son iguales.", "B = C");
  T(2, "equi", "⭐", "Triángulo equilátero", "Tres lados iguales ⇒ tres ángulos de 60°.", "A = B = C = 60°");
  T(2, "tri_right", "🟦", "Triángulo rectángulo", "Tiene un ángulo de 90°; los otros dos son complementarios.", "B + C = 90°");
  T(2, "tri_ext", "↗️", "Ángulo exterior", "Un ángulo exterior vale lo mismo que la suma de los dos interiores que no lo tocan.", "ext = A + C");
  T(2, "tri_classify", "🏷️", "Clasificar triángulos", "Por sus lados: equilátero, isósceles o escaleno. Por sus ángulos: acutángulo, rectángulo u obtusángulo.", "");
  T(2, "tri_perim", "🧵", "Perímetro", "El perímetro es la suma de todos los lados.", "P = a + b + c");
  T(2, "ineq", "🪢", "Desigualdad triangular", "Para armar un triángulo, cada lado debe ser menor que la suma de los otros dos.", "a < b + c");
  T(2, "mid", "🎯", "Base media", "El segmento que une los puntos medios de dos lados es paralelo al tercero y mide la mitad.", "DE = BC ÷ 2");
  T(2, "thales", "🏛️", "Teorema de Tales", "Una paralela a un lado de un triángulo corta a los otros dos en partes proporcionales.", "AD/AB = AE/AC");

  GX.theoremsByWorld = (w) => Object.values(GX.THEOREMS).filter((t) => t.world === w);
})();
