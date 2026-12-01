/* Íconos propios de Gin/Ger Lab, dibujados a mano (SVG).
   Uso: ICO.svg("libro") devuelve el <svg>. ICO.o("libro", "📖") usa el emoji si el ícono no existe. */
(function () {
  var K = 'stroke="#1d2336" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  var P = {
    /* asignaturas */
    le: '<path d="M6 13c6-2 12-1 18 3 6-4 12-5 18-3v24c-6-2-12-1-18 3-6-4-12-5-18-3z" fill="#ffd0e0" ' + K + '/><path d="M24 16v24" ' + K + ' fill="none"/><path d="M11 20c3-.6 6-.3 9 1M11 26c3-.6 6-.3 9 1M28 21c3-1.2 6-1.4 9-1M28 27c3-1.2 6-1.4 9-1" ' + K + ' fill="none" stroke-width="2"/>',
    ma: '<rect x="7" y="8" width="34" height="32" rx="7" fill="#cfe2ff" ' + K + '/><path d="M15 18h8M19 14v8M27 18h7M15 31l7-6M15 25l7 6M27 28h7M27 32h7" ' + K + ' fill="none"/>',
    cn: '<path d="M14 33h20l-3 9H17z" fill="#ffc9a3" ' + K + '/><path d="M24 33V20" ' + K + ' fill="none"/><path d="M24 22c-1-7-7-11-14-10 0 7 6 11 14 10z" fill="#8fe0b4" ' + K + '/><path d="M24 19c1-6 6-10 13-9 0 6-5 10-13 9z" fill="#b8efcf" ' + K + '/>',
    hi: '<path d="M6 12l11-4 14 4 11-4v28l-11 4-14-4-11 4z" fill="#ffe1a8" ' + K + '/><path d="M17 8v28M31 12v28" ' + K + ' fill="none" stroke-width="2"/><path d="M10 30c4-2 7 1 10-2s5-6 9-5" ' + K + ' fill="none" stroke-dasharray="1 4" stroke-width="2.2"/><path d="M33 26c-3-4-4-6-4-8a4 4 0 0 1 8 0c0 2-1 4-4 8z" fill="#f47b2a" ' + K + '/>',
    gen: '<path d="M10 9h22l6 6v25H10z" fill="#fff8dc" ' + K + '/><path d="M32 9v6h6M16 22h16M16 28h16M16 34h10" ' + K + ' fill="none" stroke-width="2"/>',
    /* juegos */
    quiz: '<path d="M8 10h32v22H22l-8 7v-7H8z" fill="#fff1e5" ' + K + '/><path d="M20 17c0-3 2-4 4-4s4 1.5 4 3.6c0 3-4 3-4 6" ' + K + ' fill="none"/><circle cx="24" cy="27" r="1.2" fill="#1d2336"/>',
    memo: '<rect x="7" y="12" width="18" height="25" rx="4" fill="#b8efcf" ' + K + ' transform="rotate(-8 16 24)"/><rect x="21" y="10" width="18" height="25" rx="4" fill="#d9ccff" ' + K + ' transform="rotate(7 30 22)"/><path d="M28 19l3 3-3 3-3-3z" fill="#7a4ff0" ' + K + ' stroke-width="1.6"/>',
    une: '<rect x="5" y="9" width="13" height="10" rx="3" fill="#cfe2ff" ' + K + '/><rect x="30" y="29" width="13" height="10" rx="3" fill="#ffd0e0" ' + K + '/><path d="M18 14c10 0 4 20 12 20" ' + K + ' fill="none"/><circle cx="18" cy="14" r="2.6" fill="#f47b2a" ' + K + ' stroke-width="1.6"/><circle cx="30" cy="34" r="2.6" fill="#f47b2a" ' + K + ' stroke-width="1.6"/>',
    frase: '<path d="M6 38h16" ' + K + ' fill="none" stroke-dasharray="3 4"/><path d="M28 36l-6 2 2-6 15-15 4 4z" fill="#ffd24d" ' + K + '/><path d="M35 20l4 4" ' + K + ' fill="none"/><path d="M8 14h14M8 22h10" ' + K + ' fill="none" stroke-width="2"/>',
    ahorcado: '<g fill="#ffd24d" ' + K + ' stroke-width="2.2"><ellipse cx="24" cy="12" rx="5" ry="7"/><ellipse cx="24" cy="30" rx="5" ry="7"/><ellipse cx="15" cy="21" rx="7" ry="5"/><ellipse cx="33" cy="21" rx="7" ry="5"/></g><circle cx="24" cy="21" r="5" fill="#f47b2a" ' + K + '/><path d="M24 36v8" ' + K + ' fill="none"/>',
    letras: '<g ' + K + '><rect x="4" y="16" width="13" height="15" rx="3" fill="#ffd0e0" transform="rotate(-10 10 23)"/><rect x="18" y="13" width="13" height="15" rx="3" fill="#cfe2ff"/><rect x="32" y="16" width="13" height="15" rx="3" fill="#b8efcf" transform="rotate(9 38 23)"/></g><path d="M8 27l2-7 2 7M9 25h3M22 18v7h3a2 2 0 0 0 0-4h-3M36 20a3 3 0 1 0 0 5" ' + K + ' fill="none" stroke-width="1.8"/><path d="M14 38c6 3 14 3 20 0" ' + K + ' fill="none" stroke-width="2"/><path d="M31 36l3 2-2 3" ' + K + ' fill="none" stroke-width="2"/>',
    tarjetas: '<rect x="10" y="7" width="28" height="20" rx="4" fill="#d9ccff" ' + K + '/><rect x="7" y="15" width="30" height="24" rx="4" fill="#fff8dc" ' + K + '/><path d="M13 23h18M13 29h12" ' + K + ' fill="none" stroke-width="2"/>',
    reloj: '<circle cx="24" cy="27" r="14" fill="#cfe2ff" ' + K + '/><path d="M24 27v-7M24 27l5 3M20 8h8M24 8v5M36 14l3-3" ' + K + ' fill="none"/>',
    problemas: '<path d="M9 14h9a4 4 0 1 1 8 0h9v9a4 4 0 1 1 0 8v9H26a4 4 0 1 0-8 0H9V31a4 4 0 1 0 0-8z" fill="#ffd24d" ' + K + '/>',
    vf: '<circle cx="16" cy="24" r="11" fill="#b8efcf" ' + K + '/><path d="M11 24l4 4 7-8" ' + K + ' fill="none"/><circle cx="34" cy="24" r="9" fill="#ffc9c9" ' + K + '/><path d="M31 21l6 6M37 21l-6 6" ' + K + ' fill="none"/>',
    /* varios */
    anuncios: '<rect x="6" y="10" width="36" height="24" rx="4" fill="#ffd0e0" ' + K + '/><path d="M18 40h12M24 34v6" ' + K + ' fill="none"/><path d="M8 8l32 32" ' + K + ' fill="none" stroke="#e5484d" stroke-width="3.2"/>',
    wifi: '<path d="M6 19c10-9 26-9 36 0M12 25c7-6 17-6 24 0M18 31c4-3 8-3 12 0" ' + K + ' fill="none"/><circle cx="24" cy="37" r="2.4" fill="#1d2336"/><path d="M9 8l30 32" ' + K + ' fill="none" stroke="#e5484d" stroke-width="3.2"/>',
    mochila: '<path d="M14 16c0-6 4-9 10-9s10 3 10 9" ' + K + ' fill="none"/><rect x="10" y="15" width="28" height="27" rx="8" fill="#ffb27a" ' + K + '/><rect x="16" y="28" width="16" height="9" rx="3" fill="#ffd24d" ' + K + '/><path d="M20 21h8" ' + K + ' fill="none"/>',
    moneda: '<ellipse cx="24" cy="29" rx="15" ry="7" fill="#ffd24d" ' + K + '/><path d="M9 22v7M39 22v7" ' + K + ' fill="none"/><ellipse cx="24" cy="22" rx="15" ry="7" fill="#ffe58a" ' + K + '/><path d="M24 18v8" ' + K + ' fill="none"/>',
    correo: '<rect x="6" y="11" width="36" height="26" rx="4" fill="#fff" ' + K + '/><path d="M7 13l17 13 17-13" ' + K + ' fill="none"/>',
    estrella: '<path d="M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd24d" ' + K + '/>',
    lapiz: '<path d="M10 38l2-9 22-22 7 7-22 22z" fill="#ffd24d" ' + K + '/><path d="M12 29l7 7M30 11l7 7" ' + K + ' fill="none"/><path d="M10 38l2-9 7 7z" fill="#ffc9a3" ' + K + '/>',
    cuaderno: '<rect x="12" y="6" width="28" height="36" rx="4" fill="#7fb3ff" ' + K + '/><rect x="18" y="13" width="16" height="8" rx="2" fill="#fff" ' + K + ' stroke-width="2"/><path d="M8 12h7M8 20h7M8 28h7M8 36h7" ' + K + ' fill="none"/>',
    impresora: '<rect x="14" y="6" width="20" height="12" rx="2" fill="#fff" ' + K + '/><rect x="6" y="17" width="36" height="16" rx="5" fill="#ffc9a3" ' + K + '/><rect x="14" y="27" width="20" height="15" rx="2" fill="#fff" ' + K + '/><path d="M18 33h12M18 37h8" ' + K + ' fill="none" stroke-width="2"/><circle cx="36" cy="23" r="1.6" fill="#1d2336"/>',
    dado: '<rect x="8" y="8" width="32" height="32" rx="8" fill="#fff" ' + K + ' transform="rotate(-8 24 24)"/><g fill="#e5484d"><circle cx="17" cy="18" r="2.8"/><circle cx="24" cy="24" r="2.8"/><circle cx="31" cy="30" r="2.8"/></g>',
    control: '<path d="M10 17h28c4 0 6 3 6 8l1 6c1 6-6 8-9 3l-3-4H15l-3 4c-3 5-10 3-9-3l1-6c0-5 2-8 6-8z" fill="#d9ccff" ' + K + '/><path d="M13 22v6M10 25h6" ' + K + ' fill="none"/><circle cx="32" cy="23" r="1.8" fill="#e5484d"/><circle cx="36" cy="27" r="1.8" fill="#1fa463"/>',
    candado: '<rect x="10" y="21" width="28" height="20" rx="5" fill="#ffd24d" ' + K + '/><path d="M16 21v-5a8 8 0 0 1 16 0v5" ' + K + ' fill="none"/><path d="M24 29v5" ' + K + ' fill="none"/>',
    ojo: '<path d="M4 24c6-9 13-13 20-13s14 4 20 13c-6 9-13 13-20 13S10 33 4 24z" fill="#fff" ' + K + '/><circle cx="24" cy="24" r="6" fill="#7fb3ff" ' + K + '/>',
    ok: '<circle cx="24" cy="24" r="17" fill="#b8efcf" ' + K + '/><path d="M16 24l6 6 11-12" ' + K + ' fill="none"/>',
    libro1: '<rect x="10" y="6" width="28" height="36" rx="3" fill="#7fb3ff" ' + K + '/><path d="M16 6v36" ' + K + ' fill="none"/>',
    libro2: '<rect x="10" y="6" width="28" height="36" rx="3" fill="#8fe0b4" ' + K + '/><path d="M16 6v36" ' + K + ' fill="none"/>',
    parlante: '<path d="M8 19h8l10-8v26l-10-8H8z" fill="#ffd0e0" ' + K + '/><path d="M32 18c3 3 3 9 0 12M36 13c6 6 6 16 0 22" ' + K + ' fill="none"/>',
    sol: '<circle cx="24" cy="24" r="9" fill="#ffd24d" ' + K + '/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.5 10.5l4.2 4.2M33.3 33.3l4.2 4.2M10.5 37.5l4.2-4.2M33.3 14.7l4.2-4.2" ' + K + ' fill="none"/>',
    calendario: '<rect x="7" y="10" width="34" height="31" rx="5" fill="#fff" ' + K + '/><path d="M7 18h34" ' + K + ' fill="none"/><path d="M16 6v8M32 6v8" ' + K + ' fill="none"/><path d="M14 25h4M22 25h4M30 25h4M14 32h4M22 32h4" ' + K + ' fill="none" stroke-width="2"/><circle cx="32" cy="32" r="3" fill="#f47b2a" ' + K + ' stroke-width="1.8"/>',
    casa: '<path d="M7 23L24 9l17 14" ' + K + ' fill="none"/><path d="M11 20v20h26V20" fill="#ffd0e0" ' + K + '/><rect x="20" y="28" width="8" height="12" rx="2" fill="#ffb27a" ' + K + '/>',
    libro3: '<rect x="10" y="6" width="28" height="36" rx="3" fill="#ffb27a" ' + K + '/><path d="M16 6v36" ' + K + ' fill="none"/>'
  };
  var A = { "📖": "le", "🔢": "ma", "🌱": "cn", "🗺️": "hi", "❓": "quiz", "🃏": "memo", "🔗": "une", "✍️": "frase", "🌼": "ahorcado", "🔀": "letras", "📇": "tarjetas", "⏱️": "reloj", "🧩": "problemas", "✅": "vf", "⭐": "estrella", "✏️": "lapiz", "📘": "libro1", "📗": "libro2", "📙": "libro3", "🖨️": "impresora", "🎲": "dado", "🎮": "control", "🔒": "candado", "👀": "ojo", "📚": "cuaderno" };
  var ICO = window.ICO = {
    has: function (n) { return !!P[n]; },
    svg: function (n, cls) { return P[n] ? '<svg class="ico' + (cls ? " " + cls : "") + '" viewBox="0 0 48 48" aria-hidden="true">' + P[n] + "</svg>" : ""; },
    /* nombre del ícono o emoji conocido; si no hay ícono, deja el emoji */
    o: function (n, emoji) { var k = P[n] ? n : A[n] || A[emoji]; return k ? ICO.svg(k) : (emoji || n || ""); }
  };
})();
