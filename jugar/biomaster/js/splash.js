/* =========================================================
   Ginger Lab · pantalla de entrada
   - Dura unos 2 segundos y se salta con un toque.
   - Se oculta sola con CSS aunque este archivo falle.
   - Se omite con ?nosplash y en navegadores controlados por pruebas
     automáticas (navigator.webdriver); con ?splash se fuerza.
   ========================================================= */
(function () {
  "use strict";
  var el = document.getElementById("gl-splash");
  if (!el) return;

  var q = location.search;
  var auto = false;
  try { auto = navigator.webdriver === true; } catch (e) { /* nada */ }
  if (/[?&]nosplash(&|=|$)/.test(q) || (auto && !/[?&]splash(&|=|$)/.test(q))) {
    if (el.parentNode) el.parentNode.removeChild(el);
    return;
  }

  var gone = false;
  function remove() {
    if (gone) return;
    gone = true;
    if (el.parentNode) el.parentNode.removeChild(el);
  }
  el.addEventListener("animationend", function (e) {
    if (e.target === el && e.animationName === "gl-bye") remove();
  });
  el.addEventListener("pointerdown", function () { el.classList.add("gl-out"); });
  setTimeout(remove, 2800); // seguro por si el navegador no anima
})();
