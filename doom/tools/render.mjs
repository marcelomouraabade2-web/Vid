// Renderiza quadros (Chromium headless + WebGL/SwiftShader) e codifica com ffmpeg.
// node tools/render.mjs --stills 5,30,60         → build/stills/*.jpg
// node tools/render.mjs --workers 3 [--from a --to b] → build/video_mudo.mp4
import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
const { chromium } = createRequire('/home/user/Vid/')('playwright');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const TL = JSON.parse(readFileSync('build/timeline.json', 'utf8'));
const FPS = TL.fps, WORKERS = +arg('--workers', 3), SCALE = +arg('--scale', 1);
const T0 = +arg('--from', 0), T1 = +arg('--to', TL.total);
const URL = 'file://' + process.cwd() + '/src/stage.html';
async function open() {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files', '--disable-web-security'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('PAGE ERROR', e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.error('console:', m.text().slice(0, 300)); });
  await p.addInitScript(s => { window.RENDER_SCALE = s; }, SCALE);
  await p.goto(URL); await p.waitForFunction('window.ready === true', null, { timeout: 90000 });
  return { b, p };
}
const stills = arg('--stills');
if (stills) {
  mkdirSync('build/stills', { recursive: true }); const { b, p } = await open();
  for (const s of stills.split(',')) { const t = +s; const d = await p.evaluate(t => window.grab(t, .9), t); writeFileSync(`build/stills/t${t.toFixed(1).padStart(6, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); console.log('still', t); }
  await b.close(); process.exit(0);
}
mkdirSync('build/chunks', { recursive: true });
const f0 = Math.round(T0 * FPS), f1 = Math.round(T1 * FPS), N = f1 - f0, per = Math.ceil(N / WORKERS);
const t0 = Date.now(); const done = new Array(WORKERS).fill(0);
const prog = setInterval(() => { const d = done.reduce((a, b) => a + b, 0), el = (Date.now() - t0) / 1000; console.log(`${d}/${N} quadros · ${(d / el).toFixed(2)} q/s · faltam ${((N - d) / (d / el + 1e-9) / 60).toFixed(1)} min`); }, 30000);
await Promise.all([...Array(WORKERS).keys()].map(async w => {
  const a = f0 + w * per, z = Math.min(f1, a + per); if (a >= z) return;
  const file = `build/chunks/c${String(w).padStart(2, '0')}.mp4`;
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const { b, p } = await open();
  for (let f = a; f < z; f++) {
    const d = await p.evaluate(t => window.grab(t, .93), f / FPS);
    const buf = Buffer.from(d.split(',')[1], 'base64'); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); done[w]++;
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
}));
clearInterval(prog);
const list = [...Array(WORKERS).keys()].map(w => `c${String(w).padStart(2, '0')}.mp4`).filter(f => existsSync('build/chunks/' + f));
writeFileSync('build/chunks/list.txt', list.map(f => `file '${f}'`).join('\n'));
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'build/chunks/list.txt', '-c', 'copy', arg('--out', 'build/video_mudo.mp4')]);
console.log(`pronto em ${((Date.now() - t0) / 60000).toFixed(1)} min`);
