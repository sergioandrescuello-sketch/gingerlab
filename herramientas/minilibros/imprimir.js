// Convierte un HTML en PDF de media carta con Chromium (lo usa generar.py).
const { chromium } = require('playwright');
(async () => {
  const [, , html, pdf] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: pdf, width: '5.5in', height: '8.5in', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
