import { createRequire } from 'node:module'; import { writeFileSync, mkdirSync, readFileSync } from 'node:fs'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const W = JSON.parse(readFileSync('build/words.json','utf8')), S = JSON.parse(readFileSync('build/segs.json','utf8')); await p.addInitScript(([w, s]) => { window.WORDS = w; window.SEGS = s; }, [W, S]); await p.goto('file://' + process.cwd() + '/reel_clean.html'); await p.waitForFunction('window.ready', null, { timeout: 60000 });
mkdirSync('build/capa', { recursive: true });
for (const t of process.argv[2].split(',')) { const d = await p.evaluate(t => window.grab(t, .95), +t); writeFileSync(`build/capa/f${t}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
await b.close();
