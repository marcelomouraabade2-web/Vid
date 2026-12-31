import { createRequire } from 'node:module'; import { writeFileSync, readFileSync } from 'node:fs'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.error('PAGE', e.message)); p.on('console', m => m.type() === 'error' && console.error(m.text()));
const W = JSON.parse(readFileSync('build/words.json', 'utf8')), S = JSON.parse(readFileSync('build/segs.json', 'utf8')); await p.addInitScript(([w, s]) => { window.WORDS = w; window.SEGS = s; }, [W, S]);
await p.goto('file://' + process.cwd() + '/reel.html'); await p.waitForFunction('window.ready', null, { timeout: 60000 }); await p.evaluate(() => document.fonts.ready);
const ts = process.argv[2].split(','); const out = process.argv[3] || '/tmp/claude-0/s/992101507851/st';
for (const t of ts) { const d = await p.evaluate(t => window.grab(t, .85), +t); writeFileSync(`${out}_${t}.jpg`, Buffer.from(d.split(',')[1], 'base64')); } await b.close();
