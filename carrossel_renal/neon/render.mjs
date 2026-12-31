// node render.mjs → out/slide_N.png (todos os .s em ordem)
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
await p.goto('file://' + process.cwd() + '/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
const n = await p.evaluate(() => { const S = [...document.querySelectorAll('.s')]; document.body.style.width = S.length * 1080 + 'px'; S.forEach((s, i) => { s.style.left = i * 1080 + 'px'; const sp = s.querySelector('.bot span'); if (sp) sp.textContent = `${String(i + 1).padStart(2,"0")} / ${S.length}`; }); return S.length; });
await p.setViewportSize({ width: n * 1080, height: 1350 }); await p.waitForTimeout(300);
for (let i = 0; i < n; i++) await p.screenshot({ path: `out/slide_${i + 1}.png`, clip: { x: i * 1080, y: 0, width: 1080, height: 1350 } });
await b.close(); console.log('slides', n);
