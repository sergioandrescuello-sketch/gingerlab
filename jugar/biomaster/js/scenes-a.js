/* =========================================================
   BioMaster · escenas A: el cuerpo, los sentidos, el esqueleto, el brazo y el sistema nervioso
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { tube, bone, hitPaths } = GX;
  const mirror = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${(300 - parseFloat(x)).toFixed(1).replace(/\.0$/, "")} ${y}`);
  const IV = "#fff4d6", IE = "#b79a62";

  /* ---------- El cuerpo por dentro ---------- */
  GX.defScene("cuerpo", {
    title: "Órganos del cuerpo",
    vb: [48, 0, 204, 304],
    parts: {
      cerebro: { name: "Cerebro", box: [122, 24, 56, 46], lab: [78, 36] },
      pulmones: { name: "Pulmones", box: [106, 124, 88, 78], pt: [126, 162], lab: [76, 150] },
      corazon: { name: "Corazón", box: [143, 155, 34, 37], lab: [224, 168] },
      higado: { name: "Hígado", box: [110, 196, 82, 36], lab: [76, 214] },
      estomago: { name: "Estómago", box: [152, 198, 48, 42], lab: [222, 218] },
      "intestino-grueso": { name: "Intestino grueso", box: [116, 232, 68, 56], lab: [222, 262] },
      "intestino-delgado": { name: "Intestino delgado", box: [128, 246, 44, 36], lab: [76, 278] },
    },
    draw(o, P) {
      const brain = `<path d="M122 50 C120 30 136 22 150 24 C164 22 180 30 178 50 C178 62 168 68 150 68 C132 68 122 62 122 50 Z" fill="#f7a8c4" stroke="#b9507a" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M150 25 C146 36 154 44 150 54 C147 60 150 64 150 68" fill="none" stroke="#b9507a" stroke-width="2" stroke-linecap="round"/>
        <path d="M128 44 Q136 38 142 46 M158 46 Q165 38 172 44 M130 57 Q138 51 144 59 M156 59 Q163 51 170 57" fill="none" stroke="#d27a9f" stroke-width="2" stroke-linecap="round"/>`;
      const lungs = `<path d="M126 124 Q106 130 106 170 Q106 198 124 200 Q146 200 148 186 L148 134 Q144 122 126 124Z M174 124 Q194 130 194 170 Q194 198 176 200 Q154 200 152 186 L152 134 Q156 122 174 124Z" fill="#f9b5c6" stroke="#d6708e" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M150 118 L150 150 M150 150 L133 168 M150 150 L167 168 M133 168 L122 186 M167 168 L178 186" fill="none" stroke="#fde4eb" stroke-width="3.4" stroke-linecap="round"/>`;
      const heart = `<path d="M160 192 C146 182 140 168 146 160 C150 154 158 155 160 161 C162 155 170 154 174 160 C180 168 174 182 160 192 Z" fill="#e0364c" stroke="#9f1d33" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M150 162 Q152 158 156 158" fill="none" stroke="#ff9aa8" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M154 158 Q152 148 146 142 M166 158 Q170 148 176 144" fill="none" stroke="#9f1d33" stroke-width="5" stroke-linecap="round"/>`;
      const liver = `<path d="M110 206 Q110 196 128 196 L172 198 Q192 204 180 220 Q164 232 134 228 Q112 224 110 206 Z" fill="#b9583f" stroke="#7b3322" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M122 206 Q140 204 160 208" fill="none" stroke="#d98466" stroke-width="2.4" stroke-linecap="round"/>`;
      const stomach = `<path d="M154 204 Q150 214 160 228 Q174 242 190 230 Q200 218 192 206 Q184 196 172 202 Q164 206 160 202 Z" fill="#f4a06b" stroke="#c0643a" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M166 214 Q176 224 186 216" fill="none" stroke="#fbc9a3" stroke-width="2.4" stroke-linecap="round"/>`;
      const colonD = "M122 286 L122 246 Q122 238 130 238 L170 238 Q178 238 178 246 L178 286";
      const colon = tube(colonD, 12, "#e8a94f", "#a8692a");
      const small = tube("M134 254 Q150 248 166 254 Q172 260 160 264 Q142 268 138 272 Q134 278 152 280 Q168 280 168 284", 8, "#f9bfa5", "#c9766b");
      return GX.sil(o, {}) +
        P("cerebro", brain) + P("higado", liver) + P("pulmones", lungs) + P("estomago", stomach) +
        P("intestino-grueso", colon, hitPaths(colonD)) + P("intestino-delgado", small) + P("corazon", heart);
    },
  });

  /* ---------- Los sentidos ---------- */
  GX.defScene("sentidos", {
    title: "Los sentidos",
    vb: [0, 0, 300, 392], lf: 12,
    parts: {
      ojos: { name: "Ojos", box: [86, 130, 128, 40], pt: [108, 150], lab: [150, 108] },
      oidos: { name: "Oídos", box: [34, 134, 30, 52], lab: [34, 214] },
      nariz: { name: "Nariz", box: [134, 184, 32, 24], lab: [246, 206] },
      lengua: { name: "Lengua", box: [130, 242, 40, 24], lab: [236, 262] },
      piel: { name: "Piel (manos)", box: [186, 290, 76, 88], lab: [96, 340] },
    },
    draw(o, P) {
      const skin = "#fbd9bc", skinE = "#d9a77f";
      const ear = (cx) => `<ellipse cx="${cx}" cy="160" rx="15" ry="26" fill="#f6c9a6" stroke="${skinE}" stroke-width="3.5"/><path d="M${cx + (cx < 150 ? 3 : -3)} 148 Q${cx + (cx < 150 ? -6 : 6)} 160 ${cx + (cx < 150 ? 3 : -3)} 174" fill="none" stroke="${skinE}" stroke-width="3" stroke-linecap="round"/>`;
      const eye = (cx) => `<ellipse cx="${cx}" cy="150" rx="22" ry="15" fill="#fff" stroke="#8a6a52" stroke-width="2.5"/><circle cx="${cx}" cy="151" r="10" fill="#4a7fb0"/><circle cx="${cx}" cy="151" r="5" fill="#1b2a3a"/><circle cx="${cx + 3.5}" cy="147" r="2.6" fill="#fff"/><path d="M${cx - 24} 134 Q${cx} 120 ${cx + 24} 134" fill="none" stroke="#5a3a2a" stroke-width="4.5" stroke-linecap="round"/>`;
      const nose = `<ellipse cx="150" cy="197" rx="15" ry="11" fill="#f3b894" stroke="${skinE}" stroke-width="3"/><circle cx="144" cy="200" r="2.6" fill="#b97a56"/><circle cx="156" cy="200" r="2.6" fill="#b97a56"/>`;
      const mouthBase = `<path d="M108 230 Q150 300 192 230 Q150 244 108 230Z" fill="#7a1f2b" stroke="#5e1420" stroke-width="3" stroke-linejoin="round"/><path d="M122 236 Q150 246 178 236 L175 244 Q150 253 125 244Z" fill="#fff"/>`;
      const tongue = `<ellipse cx="150" cy="254" rx="21" ry="12" fill="#ff7f9a" stroke="#d94d70" stroke-width="2.5"/><path d="M150 246 L150 260" stroke="#d94d70" stroke-width="2" stroke-linecap="round"/>`;
      const hand = `<g transform="translate(74 28)"><g stroke="${skinE}" stroke-width="3" stroke-linejoin="round" fill="#f6c9a6">
        <rect x="119" y="270" width="14" height="46" rx="7"/><rect x="134" y="262" width="14" height="52" rx="7"/><rect x="149" y="264" width="14" height="50" rx="7"/><rect x="164" y="272" width="14" height="44" rx="7"/>
        <rect x="116" y="300" width="68" height="56" rx="24"/><ellipse cx="108" cy="318" rx="10" ry="22" transform="rotate(-24 108 318)"/>
        <path d="M130 322 Q150 336 170 322" fill="none"/></g><rect x="120" y="300" width="60" height="30" rx="14" fill="#f6c9a6"/></g>`;
      const faceBits = o.only ? "" : `<path d="M52 140 Q50 40 150 38 Q250 40 248 140 Q222 84 150 84 Q78 84 52 140Z" fill="#5a3a2a"/>`;
      return (o.only ? "" : `<circle cx="150" cy="150" r="98" fill="${skin}" stroke="${skinE}" stroke-width="4"/>`) +
        P("oidos", ear(52) + ear(248)) + faceBits +
        P("ojos", eye(108) + eye(192)) + P("nariz", nose) +
        (o.only ? "" : mouthBase) + P("lengua", tongue) + P("piel", hand);
    },
  });

  /* ---------- El esqueleto ---------- */
  GX.defScene("esqueleto", {
    title: "El esqueleto",
    vb: [40, 0, 220, 440], lf: 13,
    parts: {
      craneo: { name: "Cráneo", box: [120, 20, 60, 66], lab: [74, 40] },
      columna: { name: "Columna vertebral", box: [142, 90, 16, 172], lab: [226, 96] },
      costillas: { name: "Costillas", box: [110, 110, 80, 92], lab: [226, 150] },
      pelvis: { name: "Pelvis", box: [100, 260, 100, 50], lab: [76, 284] },
      humero: { name: "Húmero", box: [188, 122, 26, 80], lab: [66, 146] },
      antebrazo: { name: "Radio y cúbito", box: [196, 202, 22, 64], lab: [236, 234] },
      femur: { name: "Fémur", box: [162, 296, 28, 70], lab: [70, 332] },
      tibia: { name: "Tibia y peroné", box: [168, 368, 26, 54], lab: [78, 398] },
    },
    draw(o, P) {
      const skull = `<path d="M120 52 Q120 22 150 20 Q180 22 180 52 Q180 64 172 70 L172 80 Q172 86 164 86 L136 86 Q128 86 128 80 L128 70 Q120 64 120 52Z" fill="${IV}" stroke="${IE}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="138" cy="52" rx="9" ry="10" fill="#6d5a3a"/><ellipse cx="162" cy="52" rx="9" ry="10" fill="#6d5a3a"/><path d="M150 62 L145 73 L155 73Z" fill="#6d5a3a"/>
        <path d="M136 80 h28 M141 80 v6 M146 80 v6 M150 80 v6 M154 80 v6 M159 80 v6" stroke="${IE}" stroke-width="1.6" fill="none"/>`;
      let spine = "";
      for (let i = 0; i < 15; i++) { const y = 92 + i * 11.4, w = 14 + Math.max(0, i - 8) * 0.9; spine += `<rect x="${150 - w / 2}" y="${y.toFixed(1)}" width="${w}" height="9" rx="3" fill="${IV}" stroke="${IE}" stroke-width="1.8"/>`; }
      const wi = [26, 34, 38, 38, 34, 28];
      let ribsL = "";
      wi.forEach((w, i) => { const y = 112 + i * 14; ribsL += `M148 ${y} C ${150 - w - 6} ${y - 4}, ${150 - w - 8} ${y + 18}, 146 ${y + 25} `; });
      const ribsR = mirror(ribsL);
      const ribsAll = ribsL + ribsR;
      const ribs = `<path d="${ribsAll}" fill="none" stroke="${IE}" stroke-width="6.4" stroke-linecap="round"/><path d="${ribsAll}" fill="none" stroke="${IV}" stroke-width="3.6" stroke-linecap="round"/>` + tube("M150 112 L150 176", 8, IV, IE);
      const pelvis = `<path d="M108 262 Q96 270 100 290 Q106 308 132 306 L150 296 L168 306 Q194 308 200 290 Q204 270 192 262 Q172 272 150 272 Q128 272 108 262Z" fill="${IV}" stroke="${IE}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="124" cy="284" rx="10" ry="13" fill="#e6f4f7" stroke="${IE}" stroke-width="2"/><ellipse cx="176" cy="284" rx="10" ry="13" fill="#e6f4f7" stroke="${IE}" stroke-width="2"/>`;
      const hum = bone(112, 128, 92, 200, 11) + bone(188, 128, 208, 200, 11);
      const fore = bone(98.4, 205, 88.4, 267, 6) + bone(87.6, 204, 77.6, 266, 6) + bone(201.6, 205, 211.6, 267, 6) + bone(212.4, 204, 222.4, 266, 6);
      const fem = bone(128, 298, 124, 362, 14) + bone(172, 298, 176, 362, 14);
      const tib = bone(124, 372, 120, 420, 10) + bone(131, 374, 128, 418, 5) + bone(176, 372, 180, 420, 10) + bone(169, 374, 172, 418, 5);
      return GX.sil(o, { legs: true, faint: true }) +
        P("pelvis", pelvis) + P("femur", fem) + P("tibia", tib) + P("humero", hum) + P("antebrazo", fore) +
        P("columna", spine) + P("costillas", ribs) + P("craneo", skull);
    },
  });

  /* ---------- El brazo: huesos, músculos, tendones y articulación ---------- */
  GX.defScene("brazo", {
    title: "Músculos y huesos del brazo",
    vb: [0, 0, 300, 240],
    parts: {
      humero: { name: "Húmero", box: [52, 104, 126, 14], lab: [70, 214] },
      "radio-cubito": { name: "Radio y cúbito", box: [178, 106, 86, 76], lab: [250, 214] },
      articulacion: { name: "Articulación (codo)", box: [160, 95, 40, 36], lab: [170, 24] },
      biceps: { name: "Bíceps", box: [62, 54, 116, 52], lab: [70, 28] },
      triceps: { name: "Tríceps", box: [62, 116, 120, 56], lab: [100, 188] },
      tendon: { name: "Tendón", box: [176, 92, 36, 44], lab: [248, 96] },
    },
    draw(o, P) {
      const sk = (m) => `<line x1="52" y1="112" x2="182" y2="112" stroke="${m ? "#7fb3c2" : "#e7f4f8"}" stroke-width="${m ? 92 : 84}" stroke-linecap="round"/><line x1="182" y1="112" x2="258" y2="176" stroke="${m ? "#7fb3c2" : "#e7f4f8"}" stroke-width="${m ? 64 : 56}" stroke-linecap="round"/><circle cx="268" cy="186" r="${m ? 22 : 18}" fill="${m ? "#7fb3c2" : "#e7f4f8"}"/>`;
      const skin = o.only ? "" : `<g>${sk(true)}${sk(false)}</g>`;
      const hum = bone(52, 112, 176, 112, 12);
      const fore = bone(178.9, 118, 258.9, 180, 6.5) + bone(185.1, 110, 265.1, 172, 6.5);
      const joint = `<ellipse cx="181" cy="113" rx="20" ry="17" fill="rgba(110,190,235,.6)" stroke="#3f87b0" stroke-width="3"/><path d="M168 106 Q181 100 194 106 M168 120 Q181 126 194 120" fill="none" stroke="#3f87b0" stroke-width="2" stroke-linecap="round"/>`;
      const bic = `<path d="M62 106 C84 56 150 52 178 96 C150 100 96 104 62 106Z" fill="#e0687c" stroke="#8f2539" stroke-width="3" stroke-linejoin="round"/><path d="M82 98 Q120 66 164 94 M90 104 Q122 80 160 98" fill="none" stroke="#f6a4b1" stroke-width="2.2" stroke-linecap="round"/>`;
      const tri = `<path d="M62 118 C86 168 150 172 180 130 C150 124 96 122 62 118Z" fill="#c04661" stroke="#7d1f38" stroke-width="3" stroke-linejoin="round"/><path d="M84 128 Q122 160 164 132 M92 122 Q124 146 160 126" fill="none" stroke="#e38a9f" stroke-width="2.2" stroke-linecap="round"/>`;
      const t1 = "M177 96 Q198 92 210 124", t2 = "M180 134 Q187 134 193 126";
      const tend = tube(t1, 5.5, "#fffaf0", IE) + tube(t2, 5.5, "#fffaf0", IE);
      return skin + P("humero", hum) + P("radio-cubito", fore) + P("biceps", bic) + P("triceps", tri) + P("articulacion", joint) + P("tendon", tend, hitPaths(t1, t2));
    },
  });

  /* ---------- El sistema nervioso ---------- */
  GX.defScene("nervioso", {
    title: "El sistema nervioso",
    vb: [48, 0, 204, 304],
    parts: {
      cerebro: { name: "Cerebro", box: [122, 22, 56, 46], lab: [78, 34] },
      cerebelo: { name: "Cerebelo", box: [132, 66, 36, 18], lab: [224, 78] },
      medula: { name: "Médula espinal", box: [144, 86, 12, 200], lab: [224, 150] },
      nervios: { name: "Nervios", box: [82, 124, 36, 142], lab: [72, 196] },
    },
    draw(o, P) {
      const brain = `<path d="M122 48 C120 30 136 22 150 24 C164 22 180 30 178 48 C178 60 168 66 150 66 C132 66 122 60 122 48 Z" fill="#f5a3c0" stroke="#b9507a" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M150 25 C146 36 154 44 150 54 C147 59 150 62 150 66" fill="none" stroke="#b9507a" stroke-width="2" stroke-linecap="round"/>
        <path d="M128 42 Q136 36 142 44 M158 44 Q165 36 172 42 M130 55 Q138 49 144 57 M156 57 Q163 49 170 55" fill="none" stroke="#d27a9f" stroke-width="2" stroke-linecap="round"/>`;
      const cereb = `<ellipse cx="150" cy="76" rx="19" ry="9" fill="#e68ab0" stroke="#b9507a" stroke-width="2.5"/><path d="M136 73 Q150 78 164 73 M137 78 Q150 83 163 78" fill="none" stroke="#b9507a" stroke-width="1.6" stroke-linecap="round"/>`;
      const cordD = "M150 84 L150 288";
      const cord = tube(cordD, 7, "#ffe58a", "#b8902a");
      const armL = "M150 126 C132 128 118 134 108 148 C98 172 92 220 84 264";
      const trunkL = [150, 176, 200, 224, 248].map((y, i) => `M150 ${y} Q136 ${y - 2} ${126 - i} ${y + 8}`).join(" ");
      const legL = "M150 284 C140 292 134 300 132 312";
      const nerveD = [armL, mirror(armL), trunkL, mirror(trunkL), legL, mirror(legL)].join(" ");
      const nerves = tube(armL, 5, "#ffd25a", "#b8902a") + tube(mirror(armL), 5, "#ffd25a", "#b8902a") +
        tube(trunkL, 3.6, "#ffd25a", "#b8902a") + tube(mirror(trunkL), 3.6, "#ffd25a", "#b8902a") +
        tube(legL, 5, "#ffd25a", "#b8902a") + tube(mirror(legL), 5, "#ffd25a", "#b8902a");
      return GX.sil(o, { faint: true }) + P("cerebro", brain) + P("cerebelo", cereb) + P("nervios", nerves, hitPaths(armL, mirror(armL), legL, mirror(legL))) + P("medula", cord, hitPaths(cordD));
    },
  });
})();
