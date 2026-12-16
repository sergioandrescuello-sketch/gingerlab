/* ================================================================
   ENLACES A GOOGLE PLAY · el único archivo que hay que tocar
   Cuando una app llegue a producción, pega su enlace entre las comillas.
   Ejemplo:
     geomaster: "https://play.google.com/store/apps/details?id=cl.gingerlab.geomaster",
   Mientras esté vacío (""), el botón dice "Muy pronto en Google Play".
   ================================================================ */
window.GL_PLAY = {
  geomaster: "",
  biomaster: "",
  geometrica: "",
  quimimaster: "",
  calcumaster: "",
};

/* Convierte el botón "Muy pronto" en un enlace real cuando hay URL. */
document.querySelectorAll("[data-play]").forEach((a) => {
  const url = window.GL_PLAY[a.dataset.play];
  if (!url) return;
  a.href = url;
  a.removeAttribute("aria-disabled");
  a.rel = "noopener";
  const s = a.querySelector("small"), b = a.querySelector("b");
  if (s) s.textContent = "Disponible en";
  if (b) b.textContent = "Google Play";
});
