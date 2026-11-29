/* =========================================================
   QuimiMaster · mascota «Quimi»: un átomo con cara y tres electrones que giran
   GX.mascot(expr) → SVG como texto.
   expr: happy · star · sad · wow · think · scared
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});
  let mid = 0;
  const D = "#3a1400";
  const CX = 85, CY = 82;

  GX.mascot = (expr = "happy", { still = false } = {}) => {
    const id = "qm" + ++mid;
    const star = (cx, cy) => `<path d="M${cx} ${cy - 9} l3 6.2 6.8 1 -4.9 4.8 1.2 6.8 -6.1 -3.2 -6.1 3.2 1.2 -6.8 -4.9 -4.8 6.8 -1z" fill="#fff3b0" stroke="#b37a00" stroke-width="1.4" stroke-linejoin="round"/>`;
    const open = (rx, ry, dy = 0, dx = 0) => [70, 100].map((cx) => `<ellipse cx="${cx}" cy="78" rx="${rx}" ry="${ry}" fill="#fff"/><circle cx="${cx + dx}" cy="${79 + dy}" r="${rx * 0.6}" fill="${D}"/><circle cx="${cx + 1.6 + dx}" cy="${76.6 + dy}" r="${rx * 0.22}" fill="#fff"/>`).join("");
    const eyes = {
      happy: `<path d="M63 80 Q70 69 77 80" class="ql"/><path d="M93 80 Q100 69 107 80" class="ql"/>`,
      star: star(70, 78) + star(100, 78),
      sad: open(7, 8.5, 3) + `<path d="M60 66 L78 62" class="ql" style="stroke-width:3.4"/><path d="M110 66 L92 62" class="ql" style="stroke-width:3.4"/>`,
      wow: open(8.2, 10, 0),
      think: open(7, 8.6, -2, 3) + `<path d="M91 64 Q100 59 108 64" class="ql" style="stroke-width:3.2"/>`,
      scared: open(8.6, 10.4, 1) + `<path d="M60 63 L77 67" class="ql" style="stroke-width:3.2"/><path d="M110 63 L93 67" class="ql" style="stroke-width:3.2"/>`,
    };
    const mouth = {
      happy: `<path d="M74 92 Q85 108 96 92 Z" fill="${D}"/><path d="M79 99 Q85 104 91 99 Q85 96 79 99" fill="#ff7a9c"/>`,
      star: `<path d="M71 91 Q85 113 99 91 Z" fill="${D}"/><path d="M78 101 Q85 108 92 101 Q85 96 78 101" fill="#ff7a9c"/>`,
      sad: `<path d="M77 102 Q85 94 93 102" class="ql"/>`,
      wow: `<ellipse cx="85" cy="99" rx="5.5" ry="7.5" fill="${D}"/>`,
      think: `<path d="M79 99 Q86 96 93 100" class="ql"/>`,
      scared: `<path d="M75 101 q2.5 -4 5 0 t5 0 t5 0 t5 0" class="ql" style="stroke-width:3.4"/>`,
    };
    const sweat = expr === "scared" ? `<path d="M118 58 q6 9 0 13 q-6 -4 0 -13z" fill="#9be7ff" stroke="#1b6f8f" stroke-width="1.6"/>` : "";
    const orbit = (rot, dur, begin, color) => {
      const path = `M ${CX - 78} ${CY} a 78 26 0 1 0 156 0 a 78 26 0 1 0 -156 0`;
      const e = still
        ? `<circle cx="${CX + 78}" cy="${CY}" r="7.5" fill="${color}" stroke="#fff" stroke-width="2.5"/>`
        : `<circle r="7.5" fill="${color}" stroke="#fff" stroke-width="2.5"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}"/></circle>`;
      return { ring: `<ellipse cx="${CX}" cy="${CY}" rx="78" ry="26" fill="none" stroke="rgba(120,230,255,.55)" stroke-width="3.2" transform="rotate(${rot} ${CX} ${CY})"/>`, e: `<g transform="rotate(${rot} ${CX} ${CY})">${e}</g>` };
    };
    const o = [orbit(0, 2.6, 0, "#3fd5ff"), orbit(60, 3.1, -0.9, "#5cf2b5"), orbit(-60, 2.8, -1.7, "#ffd43b")];
    return `<svg viewBox="0 0 170 164" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${id}n" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stop-color="#ffd39b"/><stop offset="0.5" stop-color="#ff8f4d"/><stop offset="1" stop-color="#e2493b"/></radialGradient>
        <radialGradient id="${id}g" cx="0.5" cy="0.5" r="0.5"><stop offset="0.55" stop-color="#ffb066" stop-opacity="0.55"/><stop offset="1" stop-color="#ffb066" stop-opacity="0"/></radialGradient>
        <style>.ql{fill:none;stroke:${D};stroke-width:4.2;stroke-linecap:round;stroke-linejoin:round}</style>
      </defs>
      <ellipse cx="${CX}" cy="158" rx="40" ry="4.5" fill="rgba(0,0,0,.25)"/>
      ${o.map((x) => x.ring).join("")}
      <circle cx="${CX}" cy="${CY}" r="56" fill="url(#${id}g)"/>
      <circle cx="${CX}" cy="${CY}" r="41" fill="#b8321f"/>
      <circle cx="${CX}" cy="${CY}" r="38" fill="url(#${id}n)"/>
      <g opacity=".22" fill="#fff"><circle cx="62" cy="64" r="7"/><circle cx="108" cy="62" r="6"/><circle cx="112" cy="102" r="6.5"/><circle cx="60" cy="104" r="6"/><circle cx="85" cy="50" r="5.5"/></g>
      <path d="M58 60 Q64 49 76 45" stroke="rgba(255,255,255,.6)" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="92" rx="7" ry="4.2" fill="#ff6f8f" opacity=".6"/><ellipse cx="110" cy="92" rx="7" ry="4.2" fill="#ff6f8f" opacity=".6"/>
      ${eyes[expr] || eyes.happy}
      ${mouth[expr] || mouth.happy}
      ${sweat}
      ${o.map((x) => x.e).join("")}
    </svg>`;
  };
})();
