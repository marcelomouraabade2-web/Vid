import { createRequire } from 'node:module'; import { writeFileSync } from 'node:fs'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.error('PAGE', e.message));
await p.addInitScript(() => { window.WORDS = [{ text: 'x', start: 0, end: 1, seg: 'a', who: 'marcelo' }]; window.SEGS = [{ id: 'a', start: 0, end: 1, who: 'marcelo' }]; });
await p.goto('file://' + process.cwd() + '/reel.html'); await p.waitForFunction('window.ready === true', null, { timeout: 30000 });
const d = await p.evaluate(() => window.grab(1.3)); writeFileSync('personagem_marcelo.jpg', Buffer.from(d.split(',')[1], 'base64')); await b.close();
