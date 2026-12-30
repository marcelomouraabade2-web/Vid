// node render.mjs [--stills 1,5,9] [--workers 4]
import { createRequire } from 'node:module'; import { spawn, execFileSync } from 'node:child_process'; import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const TL = JSON.parse(readFileSync('build/timeline.json', 'utf8')); const FPS = 30, WORKERS = +arg('--workers', 4), B = 'build';
async function open() { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGE', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await p.addInitScript(tl => { window.TL = tl; }, TL); await p.goto('file://' + process.cwd() + '/video.html'); await p.waitForFunction('window.ready === true', null, { timeout: 90000 }); return { b, p }; }
const stills = arg('--stills');
if (stills) { const SD = `${B}/stills`; mkdirSync(SD, { recursive: true }); const { b, p } = await open();
  for (const s of stills.split(',')) { const t = +s; const d = await p.evaluate(t => window.grab(t, .85), t); writeFileSync(`${SD}/s${String(t.toFixed(1)).padStart(6, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); console.log('stills ok'); process.exit(0); }
mkdirSync(`${B}/chunks`, { recursive: true }); const N = Math.round(TL.total * FPS), per = Math.ceil(N / WORKERS); const t0 = Date.now();
await Promise.all([...Array(WORKERS).keys()].map(async w => { const a = w * per, z = Math.min(N, a + per); if (a >= z) return;
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(FPS), `${B}/chunks/c${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const { b, p } = await open(); for (let f = a; f < z; f++) { const d = await p.evaluate(t => window.grab(t, .92), f / FPS); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); }));
writeFileSync(`${B}/chunks/list.txt`, [...Array(WORKERS).keys()].map(w => `file 'c${w}.mp4'`).join('\n'));
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${B}/chunks/list.txt`, '-c', 'copy', `${B}/mudo.mp4`]);
console.log(`ok em ${((Date.now() - t0) / 60000).toFixed(1)} min`);
