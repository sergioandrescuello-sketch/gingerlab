/* =========================================================
   BioMaster · mascota «Globi» (un glóbulo rojo con cara)
   GX.mascot(expr) → SVG como texto. expr: happy · star · sad · wow · wave
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});
  let mid = 0;
  const D = "#3b0a14";

  GX.mascot = (expr = "happy") => {
    const id = "gb" + ++mid;
    const star = (cx, cy) => `<path d="M${cx} ${cy - 10} l3.4 6.9 7.6 1.1 -5.5 5.4 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.5 -5.4 7.6 -1.1z" fill="#fff3b0" stroke="#b37a00" stroke-width="1.5" stroke-linejoin="round"/>`;
    const open = (rx, ry, dy = 0, dx = 0) => [60, 100].map((cx) => `<ellipse cx="${cx}" cy="78" rx="${rx}" ry="${ry}" fill="#fff"/><circle cx="${cx + 1 + dx}" cy="${79 + dy}" r="${rx * 0.58}" fill="${D}"/><circle cx="${cx + 2.6 + dx}" cy="${76.6 + dy}" r="${rx * 0.2}" fill="#fff"/>`).join("");
    const eyes = {
      happy: `<path d="M52 79 Q60 67 68 79" class="gbl"/><path d="M92 79 Q100 67 108 79" class="gbl"/>`,
      star: star(60, 77) + star(100, 77),
      sad: open(8, 9.6, 3) + `<path d="M48 64 L70 59" class="gbl" style="stroke-width:3.6"/><path d="M112 64 L90 59" class="gbl" style="stroke-width:3.6"/>`,
      wow: open(9.2, 11.5, 0),
      wave: open(8, 9.8, -1, 1.5),
    };
    const mouth = {
      happy: `<path d="M64 94 Q80 114 96 94 Z" fill="${D}"/><path d="M71 103 Q80 110 89 103 Q80 98 71 103" fill="#ff7a9c"/>`,
      star: `<path d="M60 93 Q80 120 100 93 Z" fill="${D}"/><path d="M70 105 Q80 114 90 105 Q80 98 70 105" fill="#ff7a9c"/>`,
      sad: `<path d="M70 106 Q80 96 90 106" class="gbl"/>`,
      wow: `<ellipse cx="80" cy="102" rx="6.5" ry="8.5" fill="${D}"/>`,
      wave: `<path d="M67 94 Q80 108 93 94" class="gbl"/>`,
    };
    const arm = expr === "wave"
      ? `<g class="gbwave"><path d="M138 96 Q158 86 158 60" stroke="#8e1020" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M138 96 Q158 86 158 60" stroke="#ef4455" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="158" cy="55" r="9" fill="#ff8f98" stroke="#8e1020" stroke-width="3"/></g>`
      : `<circle cx="144" cy="102" r="8" fill="#ef4455" stroke="#8e1020" stroke-width="3"/>`;
    return `<svg viewBox="0 0 170 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${id}b" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stop-color="#ff8a93"/><stop offset="0.55" stop-color="#ec3d4f"/><stop offset="1" stop-color="#b3172b"/></radialGradient>
        <radialGradient id="${id}d" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffb0b6" stop-opacity="0.75"/><stop offset="0.7" stop-color="#ff8f98" stop-opacity="0.25"/><stop offset="1" stop-color="#ff8f98" stop-opacity="0"/></radialGradient>
        <style>.gbl{fill:none;stroke:${D};stroke-width:4.6;stroke-linecap:round}.gbwave{transform-origin:138px 96px;animation:gb-wave 1.1s ease-in-out infinite}@keyframes gb-wave{50%{transform:rotate(14deg)}}</style>
      </defs>
      <ellipse cx="80" cy="154" rx="50" ry="5.5" fill="rgba(0,0,0,.26)"/>
      <ellipse cx="56" cy="147" rx="14" ry="7" fill="#8e1020"/><ellipse cx="104" cy="147" rx="14" ry="7" fill="#8e1020"/>
      <circle cx="16" cy="102" r="8" fill="#ef4455" stroke="#8e1020" stroke-width="3"/>
      ${arm}
      <ellipse cx="80" cy="84" rx="66" ry="62" fill="#8e1020"/>
      <ellipse cx="80" cy="84" rx="62" ry="58" fill="url(#${id}b)"/>
      <ellipse cx="80" cy="86" rx="40" ry="34" fill="url(#${id}d)"/>
      <ellipse cx="80" cy="86" rx="40" ry="34" fill="none" stroke="rgba(110,0,24,.22)" stroke-width="3"/>
      <path d="M30 56 Q38 36 58 28" stroke="rgba(255,255,255,.55)" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="45" cy="100" rx="9" ry="5.2" fill="#ff7a9c" opacity=".65"/><ellipse cx="115" cy="100" rx="9" ry="5.2" fill="#ff7a9c" opacity=".65"/>
      ${eyes[expr] || eyes.happy}
      ${mouth[expr] || mouth.happy}
    </svg>`;
  };
})();
