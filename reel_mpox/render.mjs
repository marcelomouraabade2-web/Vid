import { createRequire } from 'node:module'; import { readFileSync, mkdirSync } from 'node:fs'; const { chromium } = createRequire(import.meta.url)('playwright');
const FPS = 30, a = +(process.argv[2] ?? 0), b = +(process.argv[3] ?? 59.3), only = process.argv[4];
const b0 = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b0.newPage({ viewport: { width: 1080, height: 1920 } });
const W = JSON.parse(readFileSync('build/words.json', 'utf8')); await p.addInitScript(w => { window.WORDS = w; }, W);
await p.goto('file://' + process.cwd() + '/reel.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
mkdirSync('build/f', { recursive: true });
if (only) { for (const t of only.split(',')) { await p.evaluate(t => render(t), +t); await p.screenshot({ path: `build/s_${t}.jpg`, quality: 80 }); } }
else for (let i = Math.round(a * FPS); i < Math.round(b * FPS); i++) { await p.evaluate(t => render(t), i / FPS); await p.screenshot({ path: `build/f/${String(i).padStart(5, '0')}.jpg`, quality: 90 }); }
await b0.close();
