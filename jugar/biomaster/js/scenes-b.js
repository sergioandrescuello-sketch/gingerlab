/* =========================================================
   BioMaster · escenas B: sistema digestivo, respiratorio, circulatorio, la sangre, el alvéolo y el sistema excretor
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { tube } = GX;
  const hit = (w, ...ds) => ds.map((d) => `<path d="${d}" fill="none" stroke="transparent" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pointer-events="stroke"/>`).join("");
  const mirror = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${(300 - parseFloat(x)).toFixed(1).replace(/\.0$/, "")} ${y}`);
  const OUT = "#6fa6b8", FIL = "#dcf1f7";
  const EYES = `<circle cx="138" cy="44" r="3.6" fill="#35525e"/><circle cx="162" cy="44" r="3.6" fill="#35525e"/>`;

  /* ---------- El sistema digestivo ---------- */
  GX.defScene("digestivo", {
    title: "El sistema digestivo",
    vb: [0, 0, 300, 350], lf: 11,
    parts: {
      boca: { name: "Boca", box: [130, 58, 40, 28], lab: [54, 74] },
      esofago: { name: "Esófago", box: [142, 82, 16, 118], lab: [248, 122] },
      higado: { name: "Hígado", box: [94, 182, 102, 48], lab: [48, 204] },
      estomago: { name: "Estómago", box: [146, 186, 66, 70], lab: [248, 222] },
      pancreas: { name: "Páncreas", box: [112, 244, 92, 26], lab: [248, 268] },
      "intestino-delgado": { name: "Intestino delgado", box: [122, 284, 56, 50], lab: [60, 316] },
      "intestino-grueso": { name: "Intestino grueso", box: [104, 266, 92, 70], lab: [240, 322] },
    },
    draw(o, P) {
      const body = (m) => {
        const c = m ? OUT : FIL, e = m ? ` stroke="${OUT}" stroke-width="8" stroke-linejoin="round"` : "";
        const lw = (d, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w + (m ? 7 : 0)}" stroke-linecap="round" stroke-linejoin="round"/>`;
        const arms = lw("M98 118 L78 214 L66 290", 28) + lw(mirror("M98 118 L78 214 L66 290"), 28) +
          `<ellipse cx="64" cy="304" rx="13" ry="16" fill="${c}"${e}/><ellipse cx="236" cy="304" rx="13" ry="16" fill="${c}"${e}/>`;
        return arms + `<ellipse cx="116" cy="56" rx="7" ry="10" fill="${c}"${e}/><ellipse cx="184" cy="56" rx="7" ry="10" fill="${c}"${e}/><circle cx="150" cy="52" r="34" fill="${c}"${e}/><path d="M138 80 h24 v26 h-24z" fill="${c}"${e}/><path d="M106 102 Q150 92 194 102 Q214 108 214 130 L212 250 Q212 298 196 336 L104 336 Q88 298 88 250 L86 130 Q86 108 106 102Z" fill="${c}"${e}/>`;
      };
      const shade = `<path d="M196 108 Q210 116 209 136 L207 250 Q207 296 192 332" fill="none" stroke="#c3e3ee" stroke-width="11" stroke-linecap="round"/><path d="M96 124 L94 250" fill="none" stroke="#f4fbfd" stroke-width="5" stroke-linecap="round"/>`;
      const sil = o.only ? "" : `<g class="sil">${body(true)}${body(false)}${shade}</g>${EYES}`;
      const mouth = `<path d="M133 60 Q150 86 167 60 Q150 69 133 60Z" fill="#b8323f" stroke="#7a1f2b" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M137 61 Q150 66 163 61 L162 65 Q150 69 138 65Z" fill="#fff"/><ellipse cx="150" cy="68" rx="9" ry="5" fill="#ff7f9a" stroke="#d94d70" stroke-width="1.6"/>`;
      const eD = "M150 82 L150 112 Q150 160 160 198";
      const eso = tube(eD, 9, "#e9967a", "#b5543a");
      const sto = `<path d="M158 188 C146 204 148 232 168 248 C188 262 212 246 208 220 C206 204 192 196 180 200 C172 202 168 196 166 188Z" fill="#f4a06b" stroke="#c0643a" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M168 214 Q178 224 192 216 M170 230 Q182 238 196 228" fill="none" stroke="#fbc9a3" stroke-width="2.4" stroke-linecap="round"/>`;
      const liver = `<path d="M96 196 Q96 184 116 184 L170 188 Q196 194 186 214 Q170 232 134 228 Q100 224 96 196Z" fill="#b9583f" stroke="#7b3322" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M112 202 Q134 198 160 204" fill="none" stroke="#d98466" stroke-width="2.4" stroke-linecap="round"/>`;
      const panc = `<path d="M120 256 Q148 242 194 254 Q204 264 186 268 Q150 270 124 268 Q110 264 120 256Z" fill="#f2d16b" stroke="#b8902a" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M134 259 Q154 253 182 259" fill="none" stroke="#fae9a5" stroke-width="2" stroke-linecap="round"/>`;
      const cD = "M112 332 L112 286 Q112 276 122 276 L178 276 Q188 276 188 286 L188 332";
      const sD = "M134 292 L166 292 Q173 292 173 299 Q173 306 166 306 L134 306 Q127 306 127 313 Q127 320 134 320 L166 320 Q173 320 173 327 Q173 332 166 332 L138 332";
      return sil + P("pancreas", panc) + P("higado", liver) + P("estomago", sto) +
        P("intestino-grueso", tube(cD, 15, "#e8a94f", "#a8692a"), hit(22, cD)) +
        P("intestino-delgado", tube(sD, 8, "#f9bfa5", "#c9766b"), hit(14, sD)) +
        P("esofago", eso, hit(18, eD)) + P("boca", mouth);
    },
  });

  /* ---------- El sistema respiratorio ---------- */
  GX.defScene("respiratorio", {
    title: "El sistema respiratorio",
    vb: [24, 0, 252, 300], lf: 11,
    parts: {
      nariz: { name: "Fosas nasales", box: [134, 46, 32, 46], lab: [84, 48] },
      traquea: { name: "Tráquea", box: [142, 92, 16, 54], lab: [246, 110] },
      bronquios: { name: "Bronquios", box: [110, 140, 80, 50], pt: [128, 164], lab: [62, 160] },
      pulmones: { name: "Pulmones", box: [104, 120, 92, 84], pt: [172, 160], lab: [244, 170] },
      diafragma: { name: "Diafragma", box: [100, 198, 100, 28], lab: [238, 240] },
    },
    draw(o, P) {
      const lungL = "M130 122 Q106 126 104 170 Q104 202 124 204 Q146 204 148 188 L148 134 Q146 120 130 122Z";
      const lungs = `<path d="${lungL} ${mirror(lungL)}" fill="#f9b5c6" stroke="#d6708e" stroke-width="2.6" stroke-linejoin="round"/>`;
      const brL = "M150 144 Q142 150 130 160 Q122 168 120 186";
      const small = "M130 160 L112 156 M126 166 L108 172 M121 178 L108 188";
      const smallAll = small + " " + mirror(small);
      const bron = tube(brL, 7, "#dff4fa", "#4f93b4") + tube(mirror(brL), 7, "#dff4fa", "#4f93b4") +
        `<path d="${smallAll}" fill="none" stroke="#4f93b4" stroke-width="4.8" stroke-linecap="round"/><path d="${smallAll}" fill="none" stroke="#dff4fa" stroke-width="2.4" stroke-linecap="round"/>`;
      let rings = "";
      for (let y = 98; y <= 140; y += 6) rings += `M145 ${y} h10 `;
      const trq = tube("M150 92 L150 144", 11, "#dff4fa", "#4f93b4") + `<path d="${rings}" stroke="#4f93b4" stroke-width="1.7" fill="none"/>`;
      const nose = `<path d="M150 46 Q140 60 137 66 Q143 72 150 70 Q157 72 163 66 Q160 60 150 46Z" fill="#f3b894" stroke="#d9a77f" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="144" cy="67" r="2.4" fill="#b97a56"/><circle cx="156" cy="67" r="2.4" fill="#b97a56"/>` + tube("M150 72 L150 94", 8, "#dff4fa", "#4f93b4");
      const dia = `<path d="M100 212 Q150 184 200 212 L200 226 Q150 198 100 226Z" fill="#d65f78" stroke="#8f2539" stroke-width="2.6" stroke-linejoin="round"/><path d="M116 214 Q150 196 184 214" fill="none" stroke="#f1a0b1" stroke-width="2.2" stroke-linecap="round"/>`;
      return GX.sil(o, {}) + (o.only ? "" : EYES) + P("pulmones", lungs) + P("diafragma", dia) +
        P("bronquios", bron, hit(12, brL, mirror(brL))) + P("traquea", trq) + P("nariz", nose);
    },
  });

  /* ---------- El sistema circulatorio ---------- */
  GX.defScene("circulatorio", {
    title: "El sistema circulatorio",
    vb: [0, 0, 300, 440], lf: 12,
    parts: {
      corazon: { name: "Corazón", box: [134, 148, 52, 56], lab: [250, 128] },
      arterias: { name: "Arterias", box: [156, 160, 16, 130], pt: [164, 240], lab: [252, 300] },
      venas: { name: "Venas", box: [146, 170, 12, 120], pt: [153, 240], lab: [46, 322] },
      capilares: { name: "Capilares", box: [208, 334, 76, 76], lab: [250, 428] },
    },
    draw(o, P) {
      const A = ["#e0364c", "#9f1d33"], V = ["#3a7bd5", "#1f4a96"];
      const art = [
        "M164 164 C168 200 166 250 160 292",
        "M162 160 C162 140 156 128 154 116 L154 74",
        "M160 136 C142 130 124 132 112 140 C102 170 94 220 88 266",
        "M168 138 C178 132 186 134 190 142 C200 170 208 220 212 266",
        "M160 292 C150 322 138 352 132 424",
        "M162 292 C172 322 174 352 176 424",
      ];
      const ven = [
        "M154 292 C152 250 152 210 154 178",
        "M146 74 L146 124 C146 140 148 152 150 162",
        "M150 158 C130 152 112 152 100 160 C90 190 80 232 74 266",
        "M170 160 C190 154 204 154 212 162 C222 192 230 232 232 266",
        "M150 296 C142 330 124 360 118 424",
        "M168 296 C176 330 184 360 184 424",
      ];
      const heart = `<g transform="translate(160 178) scale(1.5) translate(-160 -176)"><path d="M160 192 C146 182 140 168 146 160 C150 154 158 155 160 161 C162 155 170 154 174 160 C180 168 174 182 160 192Z" fill="#e0364c" stroke="#9f1d33" stroke-width="2.4" stroke-linejoin="round"/><path d="M150 162 Q152 158 156 158" fill="none" stroke="#ff9aa8" stroke-width="2.2" stroke-linecap="round"/></g>`;
      const cap = `<circle cx="246" cy="372" r="40" fill="#fff" stroke="${OUT}" stroke-width="3.5"/>` +
        tube("M212 372 L234 372", 6, A[0], A[1]) + tube("M258 372 L280 372", 6, V[0], V[1]) +
        `<path d="M234 372 C240 350 252 350 258 372 M234 372 C240 394 252 394 258 372 M234 372 C238 361 254 361 258 372 M234 372 C238 383 254 383 258 372" fill="none" stroke="#c0394f" stroke-width="2.4" stroke-linecap="round"/>`;
      const vesselPaths = (list, c) => list.map((d) => tube(d, 6, c[0], c[1])).join("");
      return GX.sil(o, { legs: true, faint: true }) +
        P("venas", vesselPaths(ven, V), hit(10, ...ven)) + P("arterias", vesselPaths(art, A), hit(10, ...art)) +
        P("corazon", heart) + P("capilares", cap);
    },
  });

  /* ---------- La sangre ---------- */
  GX.defScene("sangre", {
    title: "La sangre vista al microscopio",
    vb: [0, 0, 300, 240], lf: 12,
    parts: {
      plasma: { name: "Plasma", box: [222, 50, 58, 30], lab: [250, 24] },
      rojos: { name: "Glóbulos rojos", box: [197, 139, 34, 34], lab: [226, 216] },
      blancos: { name: "Glóbulos blancos", box: [24, 128, 44, 44], lab: [88, 216] },
      plaquetas: { name: "Plaquetas", box: [58, 108, 24, 14], lab: [58, 24] },
    },
    draw(o, P) {
      const vessel = `<rect x="10" y="44" width="280" height="146" rx="46" fill="#ffe9a8" stroke="#c7a24a" stroke-width="4"/>
        <circle cx="30" cy="62" r="3" fill="#fff6d0"/><circle cx="262" cy="168" r="3" fill="#fff6d0"/><circle cx="118" cy="176" r="2.6" fill="#fff6d0"/><circle cx="236" cy="70" r="2.6" fill="#fff6d0"/><circle cx="64" cy="176" r="2.6" fill="#fff6d0"/>`;
      const red = (x, y, r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e5384f" stroke="#a3192d" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.5}" ry="${r * 0.38}" fill="#c22a40" opacity=".8"/>`;
      const white = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#eef3ff" stroke="#6b86c4" stroke-width="2.5"/>
        <circle cx="${x - r * 0.3}" cy="${y - r * 0.15}" r="${r * 0.36}" fill="#8e6fd1"/><circle cx="${x + r * 0.25}" cy="${y - r * 0.25}" r="${r * 0.32}" fill="#8e6fd1"/><circle cx="${x + r * 0.05}" cy="${y + r * 0.35}" r="${r * 0.3}" fill="#8e6fd1"/>
        <circle cx="${x + r * 0.6}" cy="${y + r * 0.35}" r="1.6" fill="#b9c8f0"/><circle cx="${x - r * 0.62}" cy="${y + r * 0.3}" r="1.6" fill="#b9c8f0"/>`;
      const plt = (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4.8" fill="#b08ee0" stroke="#7a52a8" stroke-width="1.6" transform="rotate(${a} ${x} ${y})"/>`;
      const reds = [[40, 87], [118, 74], [92, 152], [214, 156], [258, 92], [140, 132]].map(([x, y]) => red(x, y)).join("");
      const whites = white(178, 96, 26) + white(46, 150, 22);
      const plts = [[240, 127, 20], [70, 114, -30], [124, 104, 10], [210, 66, -20], [166, 170, 40], [280, 140, 0]].map(([x, y, a]) => plt(x, y, a)).join("");
      return P("plasma", vessel) + P("rojos", reds) + P("blancos", whites) + P("plaquetas", plts);
    },
  });

  /* ---------- El alvéolo: intercambio de gases ---------- */
  GX.defScene("alveolo", {
    title: "El intercambio de gases en el alvéolo",
    vb: [0, 0, 300, 270], lf: 11,
    parts: {
      alveolo: { name: "Alvéolo", box: [45, 55, 160, 160], lab: [42, 122] },
      capilar: { name: "Capilar sanguíneo", box: [214, 40, 36, 190], lab: [226, 20] },
      oxigeno: { name: "Oxígeno (O₂)", box: [118, 86, 100, 26], lab: [78, 22] },
      co2: { name: "Dióxido de carbono (CO₂)", box: [118, 160, 104, 26], lab: [150, 254] },
    },
    draw(o, P) {
      const alv = `<circle cx="125" cy="135" r="80" fill="#d6f1fb" stroke="#5aa7c7" stroke-width="5"/><circle cx="125" cy="135" r="70" fill="none" stroke="#b7e3f3" stroke-width="2" stroke-dasharray="3 6"/>`;
      const bronq = o.only ? "" : tube("M8 34 Q40 34 68 76", 20, "#d6f1fb", "#5aa7c7");
      const c1 = "M186 34 C219 48 232 90 232 135", c2 = "M232 135 C232 180 219 222 186 236";
      const capi = tube(c1, 20, "#6d8fe0", "#2f4fa8") + tube(c2, 20, "#e0495e", "#9f1d33") +
        `<circle cx="226" cy="76" r="5" fill="#4a6ccc"/><circle cx="234" cy="110" r="5" fill="#4a6ccc"/><circle cx="234" cy="170" r="5" fill="#c22a40"/><circle cx="224" cy="206" r="5" fill="#c22a40"/>`;
      const ox = `<path d="M150 98 L204 98" stroke="#1f7fc0" stroke-width="7" stroke-linecap="round"/><path d="M196 87 L216 98 L196 109Z" fill="#1f7fc0" stroke="#1f7fc0" stroke-width="2" stroke-linejoin="round"/>
        <text x="124" y="104" font-size="16" font-weight="900" fill="#1f7fc0" font-family="Nunito,system-ui,sans-serif">O₂</text>`;
      const co = `<path d="M222 172 L168 172" stroke="#6b7b86" stroke-width="7" stroke-linecap="round"/><path d="M176 161 L156 172 L176 183Z" fill="#6b7b86" stroke="#6b7b86" stroke-width="2" stroke-linejoin="round"/>
        <text x="120" y="178" font-size="16" font-weight="900" fill="#55646e" font-family="Nunito,system-ui,sans-serif">CO₂</text>`;
      return (o.only ? "" : bronq) + P("alveolo", alv) + P("capilar", capi, hit(22, c1, c2)) + P("oxigeno", ox, hit(18, "M150 98 L204 98")) + P("co2", co, hit(18, "M222 172 L168 172"));
    },
  });

  /* ---------- El sistema excretor ---------- */
  GX.defScene("excretor", {
    title: "El sistema excretor",
    vb: [48, 96, 204, 236], lf: 11,
    parts: {
      rinones: { name: "Riñones", box: [104, 164, 92, 54], pt: [178, 190], lab: [218, 140] },
      ureteres: { name: "Uréteres", box: [128, 196, 44, 58], pt: [138, 226], lab: [84, 236] },
      vejiga: { name: "Vejiga", box: [130, 248, 40, 40], lab: [220, 272] },
      uretra: { name: "Uretra", box: [144, 286, 12, 30], lab: [90, 314] },
    },
    draw(o, P) {
      const kL = "M132 168 C112 164 104 186 112 204 C118 218 134 216 134 206 C128 200 128 190 134 184 C138 178 138 170 132 168Z";
      const kin = `<path d="${kL} ${mirror(kL)}" fill="#b5453d" stroke="#7a2a24" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M120 176 Q114 192 122 206 M180 176 Q186 192 178 206" fill="none" stroke="#d98074" stroke-width="2.4" stroke-linecap="round"/>`;
      const uL = "M134 196 C128 218 136 238 146 252";
      const ur = tube(uL, 4, "#f2c94c", "#a8821c") + tube(mirror(uL), 4, "#f2c94c", "#a8821c");
      const bl = `<path d="M132 262 Q132 250 150 248 Q168 250 168 262 Q170 282 150 286 Q130 282 132 262Z" fill="#f6d27a" stroke="#b8902a" stroke-width="2.6" stroke-linejoin="round"/><path d="M140 262 Q150 258 160 262" fill="none" stroke="#fff0bf" stroke-width="2.4" stroke-linecap="round"/>`;
      return GX.sil(o, {}) + P("ureteres", ur, hit(12, uL, mirror(uL))) + P("rinones", kin) + P("vejiga", bl) + P("uretra", tube("M150 284 L150 314", 6, "#f6d27a", "#b8902a"), hit(14, "M150 284 L150 314"));
    },
  });
})();
