import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 6480, height: 1350 } });
await p.goto('file://' + process.cwd() + '/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
for (let i = 0; i < 6; i++) await p.screenshot({ path: `out/slide_${i + 1}.png`, clip: { x: i * 1080, y: 0, width: 1080, height: 1350 } });
await p.screenshot({ path: 'out/panorama.png' }); await b.close();
