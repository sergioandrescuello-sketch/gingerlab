/* =========================================================
   CalcuMaster · mascota «Calcu»: una calculadora con la cara en su pantalla
   GX.mascot(expr) → SVG como texto. expr: happy · think · ok · fast · error · star
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});
  let mid = 0;

  GX.mascot = (expr = "happy") => {
    const id = "cm" + ++mid;
    const L = "#5cffc4"; // trazo de la pantalla (verde LCD)
    const stroke = `fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
    const FACES = {
      happy: `<path d="M58 54 q8 -9 16 0" ${stroke}/><path d="M96 54 q8 -9 16 0" ${stroke}/><path d="M68 66 q17 14 34 0" ${stroke}/>`,
      think: `<rect x="59" y="47" width="12" height="12" rx="3" fill="${L}"/><rect x="99" y="47" width="12" height="12" rx="3" fill="${L}"/>
        <circle cx="74" cy="70" r="3.2" fill="${L}"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle>
        <circle cx="85" cy="70" r="3.2" fill="${L}"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" begin=".2s" repeatCount="indefinite"/></circle>
        <circle cx="96" cy="70" r="3.2" fill="${L}"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" begin=".4s" repeatCount="indefinite"/></circle>`,
      ok: `<path d="M58 54 q8 -9 16 0" ${stroke}/><path d="M96 54 q8 -9 16 0" ${stroke}/><path d="M64 62 q21 20 42 0 z" fill="${L}"/>`,
      fast: `<path d="M86 41 l-10 15 h9 l-6 14 l15 -19 h-9 l6 -10z" fill="#ffe14d"/><path d="M56 52 l12 -5 M114 52 l-12 -5" ${stroke}/><path d="M64 63 q21 18 42 0" ${stroke}/>`,
      error: `<text x="85" y="58" text-anchor="middle" font-family="'Space Grotesk',monospace" font-weight="700" font-size="17" fill="#ff5c7a" letter-spacing="2">ERROR</text>
        <path d="M70 73 q15 -9 30 0" fill="none" stroke="#ff5c7a" stroke-width="4.5" stroke-linecap="round"/>`,
      star: `<path d="M66 44 l3 6.4 7 1 -5 4.9 1.2 7 -6.2 -3.3 -6.2 3.3 1.2 -7 -5 -4.9 7 -1z" fill="#ffe14d"/><path d="M104 44 l3 6.4 7 1 -5 4.9 1.2 7 -6.2 -3.3 -6.2 3.3 1.2 -7 -5 -4.9 7 -1z" fill="#ffe14d"/><path d="M66 68 q19 16 38 0" ${stroke}/>`,
    };
    const screenCol = expr === "error" ? "#2a0812" : "#071f1c";
    const glow = expr === "error" ? "#ff3b5c" : expr === "fast" ? "#ffd84d" : "#2de2ff";
    const keys = [];
    const kc = ["#2b3358", "#2b3358", "#2b3358", "#ff3b8b", "#2b3358", "#2b3358", "#2b3358", "#2dff9a"];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
      const i = r * 4 + c;
      keys.push(`<rect x="${43 + c * 22}" y="${100 + r * 20}" width="17" height="14" rx="4" fill="${kc[i]}" ${i === 3 || i === 7 ? "" : `stroke="#3e4a80" stroke-width="1"`}/>`);
    }
    return `<svg viewBox="0 0 170 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2346"/><stop offset="1" stop-color="#0f1430"/></linearGradient>
        <filter id="${id}g" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <ellipse cx="85" cy="160" rx="42" ry="5" fill="rgba(0,0,0,.45)"/>
      <rect x="30" y="16" width="110" height="136" rx="22" fill="none" stroke="${glow}" stroke-width="5" opacity=".55" filter="url(#${id}g)"/>
      <path d="M24 82 q-10 6 -6 18" fill="none" stroke="#3e4a80" stroke-width="6" stroke-linecap="round"/>
      <path d="M146 82 q10 6 6 18" fill="none" stroke="#3e4a80" stroke-width="6" stroke-linecap="round"/>
      <rect x="30" y="16" width="110" height="136" rx="22" fill="url(#${id}b)" stroke="${glow}" stroke-width="2.5"/>
      <rect x="40" y="28" width="90" height="60" rx="11" fill="${screenCol}" stroke="rgba(255,255,255,.08)" stroke-width="2"/>
      <path d="M46 34 h30" stroke="rgba(255,255,255,.08)" stroke-width="4" stroke-linecap="round"/>
      ${FACES[expr] || FACES.happy}
      ${keys.join("")}
      <rect x="43" y="140" width="83" height="5" rx="2.5" fill="#2b3358"/>
    </svg>`;
  };
})();
