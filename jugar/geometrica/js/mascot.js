/* =========================================================
   GeoMétrica · mascota «Trazo» (una escuadra con cara)
   GX.mascot(expr) → SVG como texto. expr: happy · star · sad · wow · wave
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});
  let mid = 0;
  const D = "#3a2200";

  GX.mascot = (expr = "happy") => {
    const id = "tz" + ++mid;
    const star = (cx, cy) => `<path d="M${cx} ${cy - 11} l3.6 7.4 8 1.2 -5.8 5.7 1.4 8 -7.2 -3.8 -7.2 3.8 1.4 -8 -5.8 -5.7 8 -1.2z" fill="#fff6bf" stroke="#b37a00" stroke-width="1.6" stroke-linejoin="round"/>`;
    const open = (rx, ry, dy = 0, dx = 0) => [47, 73].map((cx) => `<ellipse cx="${cx}" cy="98" rx="${rx}" ry="${ry}" fill="#fff"/><circle cx="${cx + 1 + dx}" cy="${99 + dy}" r="${rx * 0.58}" fill="${D}"/><circle cx="${cx + 2.6 + dx}" cy="${96.6 + dy}" r="${rx * 0.2}" fill="#fff"/>`).join("");
    const eyes = {
      happy: `<path d="M40 99 Q47 88 54 99" class="tzl"/><path d="M66 99 Q73 88 80 99" class="tzl"/>`,
      star: star(47, 96) + star(73, 96),
      sad: open(8, 9.5, 3) + `<path d="M37 86 L56 81" class="tzl" style="stroke-width:3.6"/><path d="M83 86 L64 81" class="tzl" style="stroke-width:3.6"/>`,
      wow: open(9.2, 11.5, 0),
      wave: open(8, 9.8, -1, 1.5),
    };
    const mouth = {
      happy: `<path d="M49 110 Q60 128 71 110 Z" fill="${D}"/><path d="M54 117 Q60 123 66 117 Q60 113 54 117" fill="#ff7a9c"/>`,
      star: `<path d="M46 109 Q60 132 74 109 Z" fill="${D}"/><path d="M53 118 Q60 126 67 118 Q60 113 53 118" fill="#ff7a9c"/>`,
      sad: `<path d="M52 120 Q60 111 68 120" class="tzl"/>`,
      wow: `<ellipse cx="60" cy="117" rx="6" ry="8" fill="${D}"/>`,
      wave: `<path d="M51 110 Q60 122 69 110" class="tzl"/>`,
    };
    const arm = expr === "wave"
      ? `<g class="tzwave"><path d="M96 86 Q119 72 121 46" stroke="#a86a00" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M96 86 Q119 72 121 46" stroke="#ffbf3a" stroke-width="6.5" fill="none" stroke-linecap="round"/><circle cx="121" cy="41" r="8.5" fill="#ffe08a" stroke="#a86a00" stroke-width="3"/></g>`
      : `<circle cx="101" cy="81" r="7.5" fill="#ffe08a" stroke="#a86a00" stroke-width="3"/>`;
    const ticksB = [52, 62, 72, 82, 92, 102, 112, 122].map((x, i) => `M${x} 141 v${i % 2 ? -4 : -8}`).join(" ");
    const ticksL = [44, 54, 64, 74, 84, 94, 104, 114].map((y, i) => `M20 ${y} h${i % 2 ? 4 : 8}`).join(" ");
    return `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${id}g" x1="0.05" y1="0" x2="0.95" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset="0.5" stop-color="#ffc13f"/><stop offset="1" stop-color="#ff9a1f"/></linearGradient>
        <style>.tzl{fill:none;stroke:${D};stroke-width:4.6;stroke-linecap:round}.tzwave{transform-origin:96px 86px;animation:tz-wave 1.1s ease-in-out infinite}@keyframes tz-wave{50%{transform:rotate(16deg)}}</style>
      </defs>
      <ellipse cx="80" cy="155" rx="48" ry="5.5" fill="rgba(0,0,0,.26)"/>
      <ellipse cx="48" cy="148" rx="13" ry="6.5" fill="#a86a00"/><ellipse cx="108" cy="148" rx="13" ry="6.5" fill="#a86a00"/>
      <circle cx="15" cy="112" r="7.5" fill="#ffe08a" stroke="#a86a00" stroke-width="3"/>
      ${arm}
      <path d="M28 134 L136 134 L28 26 Z" fill="#a86a00" stroke="#a86a00" stroke-width="23" stroke-linejoin="round"/>
      <path d="M28 134 L136 134 L28 26 Z" fill="url(#${id}g)" stroke="url(#${id}g)" stroke-width="16" stroke-linejoin="round"/>
      <path d="M34 50 L34 112" stroke="rgba(255,255,255,.5)" stroke-width="5" stroke-linecap="round"/>
      <path d="M44 38 L64 58" stroke="rgba(255,255,255,.35)" stroke-width="4" stroke-linecap="round"/>
      <path d="${ticksB} ${ticksL}" stroke="#9a5a00" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/>
      <ellipse cx="35" cy="110" rx="6" ry="3.6" fill="#ff7a9c" opacity=".55"/><ellipse cx="85" cy="108" rx="6" ry="3.6" fill="#ff7a9c" opacity=".55"/>
      ${eyes[expr] || eyes.happy}
      ${mouth[expr] || mouth.happy}
    </svg>`;
  };
})();
