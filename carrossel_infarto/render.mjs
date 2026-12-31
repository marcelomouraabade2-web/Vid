// node render.mjs [1,2,5,6]  → out/slide_N.png (renumera os slides escolhidos)
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const pick = (process.argv[2] || '1,2,3,4,5,6,7').split(',').map(Number);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 7560, height: 1350 } });
await p.goto('file://' + process.cwd() + '/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
await p.evaluate(pick => { const S = [...document.querySelectorAll('.s')]; pick.forEach((n, k) => { const sp = S[n - 1].querySelector('.bot span'); sp.textContent = `0${k + 1} / 0${pick.length}`; }); }, pick);
for (const [k, n] of pick.entries()) await p.screenshot({ path: `out/slide_${k + 1}.png`, clip: { x: (n - 1) * 1080, y: 0, width: 1080, height: 1350 } });
await b.close();
