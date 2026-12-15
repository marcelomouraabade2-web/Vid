// node render.mjs cap1 [--stills 1,5,9] [--workers 4]
import { createRequire } from 'node:module'; import { spawn, execFileSync } from 'node:child_process'; import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const cap = process.argv[2]; const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CAPS = { cap1: { tag: 'CAP. 1 · FUNDAMENTOS', color: '#2dd4bf' }, cap2: { tag: 'CAP. 2 · NEMATÓDEOS', color: '#fbbf24' }, cap3: { tag: 'CAP. 3 · PLATELMINTOS', color: '#a78bfa' }, cap4: { tag: 'CAP. 4 · REVISÃO', color: '#f472b6' } };
const TL = JSON.parse(readFileSync(`build/${cap}/timeline.json`, 'utf8')); const EXTRA = existsSync('media/extra.json') ? JSON.parse(readFileSync('media/extra.json', 'utf8')) : {};
const FPS = 30, WORKERS = +arg('--workers', 4), B = `build/${cap}`;
async function open() { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('PAGE', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await p.addInitScript(([tl, c, ex]) => { window.TL = tl; window.CAP = c; window.EXTRA_IMGS = ex; }, [TL, { id: cap, ...CAPS[cap] }, EXTRA]);
  await p.goto('file://' + process.cwd() + '/lesson.html'); await p.waitForFunction('window.ready === true', null, { timeout: 90000 }); return { b, p }; }
const stills = arg('--stills');
if (stills) { const SD = `${B}/stills`; mkdirSync(SD, { recursive: true }); const { b, p } = await open();
  for (const s of stills.split(',')) { const t = +s; const d = await p.evaluate(t => window.grab(t, .85), t); writeFileSync(`${SD}/s${String(t.toFixed(1)).padStart(7, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); console.log('stills ok'); process.exit(0); }
if (process.argv.includes('--scenes')) { const { b, p } = await open(); console.log(JSON.stringify(await p.evaluate('window.SCENES'))); await b.close(); process.exit(0); }
mkdirSync(`${B}/chunks`, { recursive: true }); const N = Math.round(TL.total * FPS), per = Math.ceil(N / WORKERS); const t0 = Date.now();
await Promise.all([...Array(WORKERS).keys()].map(async w => { const a = w * per, z = Math.min(N, a + per); if (a >= z) return;
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(FPS), `${B}/chunks/c${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const { b, p } = await open(); for (let f = a; f < z; f++) { const d = await p.evaluate(t => window.grab(t, .9), f / FPS); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); }));
writeFileSync(`${B}/chunks/list.txt`, [...Array(WORKERS).keys()].map(w => `file 'c${w}.mp4'`).join('\n'));
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${B}/chunks/list.txt`, '-c', 'copy', `${B}/mudo.mp4`]);
console.log(`ok em ${((Date.now() - t0) / 60000).toFixed(1)} min`);
