import { chromium } from 'playwright';
import path from 'node:path';
const b = await chromium.launch();
async function render(html, out) {
  const p = await b.newPage();
  await p.goto('file://' + html, { waitUntil: 'networkidle' });
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  await p.close();
  console.log('wrote', out);
}
await render('/workspace/pdf-src/cv-ads-ai.html', '/workspace/public/cv/CV-Rifqy-Hazim-2026.pdf');
await render('/workspace/pdf-src/portfolio-2026-des.html', '/workspace/public/portofolio/Portofolio-Rifqy-Hazim-2026.pdf');
await b.close();
