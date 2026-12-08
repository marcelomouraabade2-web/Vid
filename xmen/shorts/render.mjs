// Renderiza o Short: node render.mjs --stills 1,5,10   |   node render.mjs --workers 4
import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const WORDS = JSON.parse(readFileSync('build/words.json', 'utf8'));
const FPS = 30, WORKERS = +arg('--workers', 4);
async function open() {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--disable-web-security'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGE ERROR', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await p.addInitScript(w => { window.WORDS = w; }, WORDS);
  await p.goto('file://' + process.cwd() + '/shorts.html'); await p.waitForFunction('window.ready === true', null, { timeout: 60000 });
  return { b, p };
}
const stills = arg('--stills');
if (stills) {
  const SD = arg('--dir', 'build/stills'); mkdirSync(SD, { recursive: true }); const { b, p } = await open();
  console.log('cenas', JSON.stringify(await p.evaluate('window.SCENES')));
  for (const s of stills.split(',')) { const t = +s; const d = await p.evaluate(t => window.grab(t, .9), t); writeFileSync(`${SD}/s${String(t.toFixed(2)).padStart(6, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); console.log('stills ok'); process.exit(0);
}
const { b: b0, p: p0 } = await open(); const TOTAL = await p0.evaluate('window.TOTAL'); await b0.close();
mkdirSync('build/chunks', { recursive: true });
const N = Math.round(TOTAL * FPS), per = Math.ceil(N / WORKERS); const t0 = Date.now();
await Promise.all([...Array(WORKERS).keys()].map(async w => {
  const a = w * per, z = Math.min(N, a + per); if (a >= z) return;
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), `build/chunks/c${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const { b, p } = await open();
  for (let f = a; f < z; f++) { const d = await p.evaluate(t => window.grab(t, .93), f / FPS); const buf = Buffer.from(d.split(',')[1], 'base64'); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
}));
const list = [...Array(WORKERS).keys()].map(w => `c${w}.mp4`).filter(f => existsSync('build/chunks/' + f));
writeFileSync('build/chunks/list.txt', list.map(f => `file '${f}'`).join('\n'));
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'build/chunks/list.txt', '-c', 'copy', 'build/short_mudo.mp4']);
console.log(`ok em ${((Date.now() - t0) / 60000).toFixed(1)} min`);
