// node render.mjs [--stills 1,5,9]  → build/mudo.mp4
import { createRequire } from 'node:module'; import { spawn, execFileSync } from 'node:child_process'; import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const WORDS = JSON.parse(readFileSync('build/words.json', 'utf8')); const SEGS = JSON.parse(readFileSync('build/segs.json', 'utf8')); const FPS = 30, WORKERS = 4;
async function open() { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGE', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await p.addInitScript(([w, s]) => { window.WORDS = w; window.SEGS = s; }, [WORDS, SEGS]); await p.goto('file://' + process.cwd() + '/reel.html'); await p.waitForFunction('window.ready === true', null, { timeout: 60000 }); return { b, p }; }
const stills = arg('--stills');
if (stills) { mkdirSync('build/stills', { recursive: true }); const { b, p } = await open(); console.log(JSON.stringify(await p.evaluate('[window.TOTAL, window.CUTS]'))); writeFileSync('build/cues.json', JSON.stringify(await p.evaluate('window.CUES')));
  for (const s of stills.split(',')) { const d = await p.evaluate(t => window.grab(t, .85), +s); writeFileSync(`build/stills/s${String((+s).toFixed(1)).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); } await b.close(); process.exit(0); }
const { b: b0, p: p0 } = await open(); const TOTAL = await p0.evaluate('window.TOTAL'); writeFileSync('build/cues.json', JSON.stringify(await p0.evaluate('window.CUES'))); await b0.close(); writeFileSync('build/total.txt', String(TOTAL));
mkdirSync('build/chunks', { recursive: true }); const N = Math.round(TOTAL * FPS), per = Math.ceil(N / WORKERS);
await Promise.all([...Array(WORKERS).keys()].map(async w => { const a = w * per, z = Math.min(N, a + per); if (a >= z) return;
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), `build/chunks/c${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const { b, p } = await open(); for (let f = a; f < z; f++) { const d = await p.evaluate(t => window.grab(t, .92), f / FPS); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); }));
writeFileSync('build/chunks/list.txt', [...Array(WORKERS).keys()].map(w => `file 'c${w}.mp4'`).join('\n'));
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'build/chunks/list.txt', '-c', 'copy', 'build/mudo.mp4']); console.log('ok', TOTAL);
