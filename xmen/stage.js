// Palco 2D: desenha o quadro do tempo t. window.grab(t) → JPEG.
const W = 1920, H = 1080;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const TL = window.TL;
const C = { red: '#E3191F', red2: '#9E0E13', blue: '#2E8BFF', yel: '#FFC42E', pur: '#A35BFF', gray: '#9AA3AD', green: '#2BD46B', ink: '#0B0B0E', white: '#F5F3EE', amber: '#FF8A1F' };
const LCOL = { orig: C.blue, shared: C.blue, alt: C.yel, amb: C.gray, multi: C.pur, split: C.yel };
const LLAB = { orig: 'LINHA ORIGINAL', shared: 'INÍCIO COMPARTILHADO', alt: 'LINHA ALTERADA', amb: 'CRONOLOGIA AMBÍGUA', multi: 'MULTIVERSO', split: 'O PONTO DE VIRADA' };

// ───────── utilidades
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - cl(x), 3);
const eio = x => (x = cl(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eob = x => { x = cl(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const mix = (a, b, x) => a + (b - a) * x;
const rnd = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const font = (f, s) => `${s}px ${f}`;
function mk(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function fit(ctx, txt, maxW, size, fam) { let s = size; ctx.font = font(fam, s); while (ctx.measureText(txt).width > maxW && s > 10) { s -= 2; ctx.font = font(fam, s); } return s; }
function txt(ctx, s, x, y, o = {}) {
  ctx.save(); ctx.font = font(o.f || 'Anton', o.s || 60); ctx.textAlign = o.a || 'center'; ctx.textBaseline = o.b || 'middle';
  if (o.max) fit(ctx, s, o.max, o.s || 60, o.f || 'Anton');
  if (o.ls) ctx.letterSpacing = o.ls + 'px';
  if (o.shadow) { ctx.fillStyle = o.shadow; ctx.fillText(s, x + (o.sx ?? 6), y + (o.sy ?? 6)); }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.sw || 8; ctx.strokeStyle = o.stroke; ctx.strokeText(s, x, y); }
  if (o.fill !== null) { ctx.fillStyle = o.fill || C.white; ctx.fillText(s, x, y); }
  const w = ctx.measureText(s).width; ctx.restore(); return w;
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function grad(ctx, y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
const metal = (ctx, y0, y1) => grad(ctx, y0, y1, [[0, '#ffffff'], [.45, '#b9c2cc'], [.5, '#6f7a86'], [.62, '#dfe5ea'], [1, '#8d98a3']]);
const gold = (ctx, y0, y1) => grad(ctx, y0, y1, [[0, '#fff3c4'], [.45, '#ffc42e'], [.55, '#c98a00'], [1, '#ffe08a']]);

// ───────── recursos
const IMG = {}; const BLUR = {}; const GRAYI = {};
const NAMES = ['xmen2000', 'x2', 'confronto', 'origens', 'primeira', 'imortal', 'dofp', 'deadpool', 'apocalipse', 'logan', 'novos', 'dw', 'perfil'];
const load = n => new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; r(); }; i.src = `assets/img/${n}.jpg`; });
let MANGA, HALF, HALF_R, NOISE = [], SPEED;
function prep() {
  for (const n of NAMES) {
    const i = IMG[n]; const s = Math.max(W / i.width, H / i.height) * 1.1;
    const b = mk(W, H), g = b.getContext('2d'); g.filter = 'blur(28px) brightness(.55) saturate(1.2)';
    g.drawImage(i, (W - i.width * s) / 2, (H - i.height * s) / 2, i.width * s, i.height * s); BLUR[n] = b;
    const q = mk(i.width, i.height), h = q.getContext('2d'); h.filter = 'grayscale(1) contrast(1.4) brightness(.9)'; h.drawImage(i, 0, 0); GRAYI[n] = q;
  }
  // parede de quadrinhos (como a arte do canal): painéis em P&B com retícula
  MANGA = mk(2400, 1500); const m = MANGA.getContext('2d'); m.fillStyle = '#111'; m.fillRect(0, 0, 2400, 1500);
  const src = NAMES.filter(n => n !== 'perfil'); let k = 0;
  for (let y = 0; y < 1500; y += 300) for (let x = -((y / 300) % 2) * 180; x < 2400; x += 360) {
    const n = src[k++ % src.length]; const i = GRAYI[n]; const w = 350, h = 290;
    m.save(); m.beginPath(); m.rect(x + 6, y + 6, w - 12, h - 12); m.clip();
    const s = Math.max(w / i.width, h / i.height) * (1.2 + rnd(k) * .6); m.drawImage(i, x + w / 2 - i.width * s * rnd(k + 3), y + h / 2 - i.height * s * rnd(k + 7), i.width * s, i.height * s);
    m.restore(); m.strokeStyle = '#000'; m.lineWidth = 10; m.strokeRect(x + 6, y + 6, w - 12, h - 12);
  }
  HALF = mk(24, 24); { const g = HALF.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.arc(6, 6, 4, 0, 7); g.arc(18, 18, 4, 0, 7); g.fill(); }
  HALF_R = mk(28, 28); { const g = HALF_R.getContext('2d'); g.fillStyle = 'rgba(255,255,255,.10)'; g.beginPath(); g.arc(7, 7, 3.2, 0, 7); g.arc(21, 21, 3.2, 0, 7); g.fill(); }
  SPEED = mk(W, H); { const g = SPEED.getContext('2d'); g.translate(W / 2, H / 2); for (let i = 0; i < 160; i++) { const a = rnd(i) * Math.PI * 2, r0 = 260 + rnd(i + 9) * 300, w = 2 + rnd(i + 4) * 7; g.fillStyle = `rgba(255,255,255,${.04 + rnd(i + 2) * .08})`; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a + w / 900) * 1400, Math.sin(a + w / 900) * 1400); g.lineTo(Math.cos(a - w / 900) * 1400, Math.sin(a - w / 900) * 1400); g.fill(); } }
}

// ───────── fundos
function bgDark(ctx, t, o = {}) {
  ctx.fillStyle = o.base || '#0c0c10'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = o.manga ?? .13; const dx = (t * 14) % 360; ctx.drawImage(MANGA, -200 - dx, -200 + Math.sin(t * .2) * 30); ctx.restore();
  const g = ctx.createRadialGradient(W * (o.gx ?? .5), H * (o.gy ?? .45), 50, W / 2, H / 2, 1200);
  g.addColorStop(0, o.glow || 'rgba(227,25,31,.30)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  vign(ctx, .75);
}
function vign(ctx, a = .7) { const g = ctx.createRadialGradient(W / 2, H / 2, 380, W / 2, H / 2, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function halftone(ctx, a = .5, x = 0, y = 0, w = W, h = H, light) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = ctx.createPattern(light ? HALF_R : HALF, 'repeat'); ctx.fillRect(x, y, w, h); ctx.restore(); }
function speed(ctx, t, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(t * .05); ctx.drawImage(SPEED, -W / 2, -H / 2); ctx.restore(); }
function brush(ctx, x, y, w, h, col, p = 1, seed = 1) { // pincelada (como o sublinhado do logo)
  if (p <= 0) return; ctx.save(); ctx.fillStyle = col; ctx.beginPath(); const ww = w * p;
  ctx.moveTo(x, y + h * .5); for (let i = 0; i <= 20; i++) { const u = i / 20; ctx.lineTo(x + ww * u, y + h * (.1 + .15 * rnd(seed + i)) + h * .2 * u); }
  for (let i = 20; i >= 0; i--) { const u = i / 20; ctx.lineTo(x + ww * u, y + h * (.85 - .12 * rnd(seed + i + 40)) + h * .05 * (1 - u)); }
  ctx.fill();
  for (let i = 0; i < 6; i++) { ctx.globalAlpha = .6; ctx.fillRect(x + ww * (.6 + .4 * rnd(seed + i * 3)), y + h * (.2 + .6 * rnd(seed + i * 5)), ww * .25 * rnd(seed + i), 3); }
  ctx.restore();
}
function sparks(ctx, t, n, col, seed = 1, cx = W / 2, cy = H / 2, sp = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const a = rnd(i + seed) * 6.283, v = 80 + rnd(i * 2 + seed) * 500 * sp, life = 1.5 + rnd(i * 3) * 2, ph = ((t + rnd(i * 7) * life) % life) / life;
    const x = cx + Math.cos(a) * v * ph * 2, y = cy + Math.sin(a) * v * ph * 1.2 - ph * 200 * sp; ctx.globalAlpha = (1 - ph) * .9; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 1.5 + 3 * (1 - ph) * rnd(i), 0, 7); ctx.fill(); }
  ctx.restore();
}
// imagem cobrindo um retângulo, com foco (fx,fy) e zoom z
function drawCover(ctx, img, x, y, w, h, fx, fy, z) {
  const s = Math.max(w / img.width, h / img.height) * z; const iw = img.width * s, ih = img.height * s;
  let ox = x + w / 2 - fx * iw, oy = y + h / 2 - fy * ih; ox = Math.min(x, Math.max(x + w - iw, ox)); oy = Math.min(y, Math.max(y + h - ih, oy));
  ctx.drawImage(img, ox, oy, iw, ih); return { ox, oy, s };
}
function sticker(ctx, s, x, y, p, rot = -.04, col = C.yel) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = eob(p); ctx.scale(sc, sc); ctx.globalAlpha = cl(p * 3);
  ctx.font = font('Bangers', 46); ctx.letterSpacing = '2px'; const w = ctx.measureText(s).width + 44;
  ctx.fillStyle = '#000'; ctx.fillRect(-w / 2 + 8, -34 + 8, w, 68); ctx.fillStyle = col; ctx.fillRect(-w / 2, -34, w, 68); ctx.strokeStyle = '#000'; ctx.lineWidth = 5; ctx.strokeRect(-w / 2, -34, w, 68);
  ctx.fillStyle = '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 3); ctx.restore();
}
function bigLines(ctx, lines, t, b, o = {}) { // texto de impacto centralizado
  const n = lines.length; const size = o.size || (n === 1 ? 190 : n === 2 ? 150 : n === 3 ? 118 : 96); const lh = size * 1.08; const y0 = (o.cy ?? H * .46) - (n - 1) * lh / 2;
  lines.forEach((l, i) => {
    const rt = b.rev ? b.rev[i] ?? b.vstart : b.vstart + i * .25; const p = lin(t, rt - .02, rt + .32); if (p <= 0) return;
    ctx.save(); ctx.translate(W / 2, y0 + i * lh); const sc = mix(1.7, 1, eo(p)); ctx.scale(sc, sc); ctx.rotate(mix(-.05, 0, eo(p)) * (i % 2 ? -1 : 1)); ctx.globalAlpha = cl(p * 2.5);
    const fam = o.fam || 'Anton'; ctx.font = font(fam, size); const s0 = fit(ctx, l, W - 220, size, fam);
    let fill = C.white; if (o.metal) fill = metal(ctx, -s0 / 2, s0 / 2); if (o.gold) fill = gold(ctx, -s0 / 2, s0 / 2);
    if (!o.metal && !o.gold && (i === n - 1 && n > 1 || o.red)) fill = C.red;
    txt(ctx, l, 0, 0, { s: s0, f: fam, fill, stroke: '#000', sw: 14, shadow: 'rgba(0,0,0,.6)', sx: 10, sy: 10 });
    ctx.restore();
  });
  if (o.sub) { const p = lin(t, b.vstart + .5, b.vstart + 1); ctx.globalAlpha = p; txt(ctx, o.sub, W / 2, y0 + (n - 1) * lh + size * .78 + 14 * (1 - p), { f: 'Inter', s: 40, fill: '#e8e8e8', max: W - 300 }); ctx.globalAlpha = 1; }
}

// ───────── blocos
const R = {};
R.intro = (ctx, b, t) => {
  // Vinheta "Eu Tô Desocupado" — batidas sincronizadas com o SFX (0 whoosh · .6 impacto · 1.2 riser · 2.75 impacto · 3.0 carimbo · 3.6 ding · 5.7 saída)
  const lt = t - b.start;
  const shake = (k, t0, d = .35) => { const q = lin(lt, t0, t0 + d); return q > 0 && q < 1 ? k * (1 - q) * (1 - q) : 0; };
  const sh = shake(26, .6) + shake(34, 2.75) + shake(46, 3.0, .45);
  ctx.save(); ctx.translate(Math.sin(lt * 91) * sh, Math.cos(lt * 77) * sh * .7);
  ctx.fillStyle = '#060607'; ctx.fillRect(-60, -60, W + 120, H + 120);
  // 1) três painéis de quadrinhos rasgam a tela em diagonal
  const PAN = ['confronto', 'dofp', 'logan'];
  const panOut = eio(lin(lt, 2.45, 2.85));
  PAN.forEach((n, i) => {
    const p = eo(lin(lt, .05 + i * .14, .5 + i * .14)); if (p <= 0) return;
    const pw = W / 3 + 40, x0 = i * W / 3 - 20, dir = i % 2 ? -1 : 1;
    ctx.save(); ctx.translate(0, dir * (1 - p) * H * 1.2 + dir * panOut * H * 1.1);
    ctx.beginPath(); ctx.moveTo(x0 + 90, -40); ctx.lineTo(x0 + pw + 90, -40); ctx.lineTo(x0 + pw - 90, H + 40); ctx.lineTo(x0 - 90, H + 40); ctx.closePath();
    ctx.save(); ctx.clip(); drawCover(ctx, GRAYI[n], x0 - 100, 0, pw + 200, H, .5, .4, 1.08 + lt * .02);
    ctx.fillStyle = 'rgba(160,10,16,.55)'; ctx.globalCompositeOperation = 'multiply'; ctx.fillRect(x0 - 100, 0, pw + 200, H); ctx.globalCompositeOperation = 'source-over';
    halftone(ctx, .5, x0 - 100, 0, pw + 200, H); ctx.restore();
    ctx.lineWidth = 16; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.restore();
  });
  // 2) fundo vermelho de impacto com linhas de velocidade
  const bgA = lin(lt, 2.5, 2.8);
  if (bgA > 0) {
    ctx.save(); ctx.globalAlpha = bgA;
    const g = ctx.createRadialGradient(W * .3, H / 2, 60, W / 2, H / 2, 1300); g.addColorStop(0, '#d0141b'); g.addColorStop(.55, '#6e070b'); g.addColorStop(1, '#140203'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120);
    ctx.globalAlpha = bgA * .18; ctx.drawImage(MANGA, -300 - lt * 20, -200); ctx.globalAlpha = bgA;
    halftone(ctx, .35, 0, 0, W, H); speed(ctx, lt, .8); ctx.restore();
  }
  // pincelada vermelha que corta a tela no impacto
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-.16); brush(ctx, -1200, -85, 2400, 170, C.red, eo(lin(lt, .5, .8)) * (1 - lin(lt, 2.4, 2.7)), 3); ctx.restore();
  // 3) avatar (só o personagem: recorte acima do logo da foto)
  const pIn = eob(lin(lt, .62, 1.15)), pMove = eio(lin(lt, 2.55, 3.0));
  const cx = mix(W / 2, 430, pMove), cy = mix(H / 2, H / 2 - 20, pMove), r = mix(250, 270, pMove) * pIn;
  if (r > 1) {
    const sw = lin(lt, .65, 1.5); if (sw > 0 && sw < 1) { ctx.strokeStyle = `rgba(255,255,255,${1 - sw})`; ctx.lineWidth = 18 * (1 - sw); ctx.beginPath(); ctx.arc(cx, cy, r + sw * 800, 0, 7); ctx.stroke(); }
    ctx.save(); ctx.translate(cx, cy);
    ctx.rotate(lt * 1.2); ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, r + 30, 0, 2.3); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r + 30, 3.14, 5.4); ctx.stroke();
    ctx.rotate(-lt * 2.4); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r + 52, .4, 1.7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r + 52, 3.6, 4.7); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(cx + 14, cy + 16, r + 8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
    drawCover(ctx, IMG.perfil, cx - r, cy - r, 2 * r, 2 * r, .5, .3, 1.9); ctx.restore();
    ctx.lineWidth = 12; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, r + 6, 0, 7); ctx.stroke();
    ctx.lineWidth = 8; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  }
  // 4) logotipo com fonte de pincel (como o do canal)
  const LX = 1300;
  const slam = (s, y, t0, o) => { const q = lin(lt, t0, t0 + .22); if (q <= 0) return; ctx.save(); ctx.translate(LX, y); ctx.rotate(-.06); const sc = mix(2.6, 1, eo(q)); ctx.scale(sc, sc); ctx.globalAlpha = cl(q * 4);
    ctx.font = font('Sedgwick', o.s); const s0 = fit(ctx, s, o.max || 1150, o.s, 'Sedgwick');
    txt(ctx, s, 0, 0, { f: 'Sedgwick', s: s0, fill: null, stroke: '#000', sw: o.sw + 18, shadow: null });
    txt(ctx, s, 0, 0, { f: 'Sedgwick', s: s0, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, sx: 12, sy: 12 }); ctx.restore(); };
  slam('EU TÔ', 330, 2.72, { s: 170, fill: '#fff', stroke: '#000', sw: 14, shadow: '#000' });
  slam('DESOCUPADO', 530, 2.98, { s: 200, fill: C.red, stroke: '#fff', sw: 16, shadow: '#000', max: 980 });
  // coroa (rabisco amarelo, como na logo)
  const cr = eob(lin(lt, 3.55, 3.85));
  if (cr > 0) { ctx.save(); ctx.translate(LX + 330, 240); ctx.rotate(.18 + Math.sin(lt * 5) * .03); ctx.scale(cr, cr);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, 40); ctx.lineTo(-80, -30); ctx.lineTo(-35, 5); ctx.lineTo(0, -50); ctx.lineTo(35, 5); ctx.lineTo(80, -30); ctx.lineTo(70, 40); ctx.closePath();
    ctx.lineWidth = 22; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.lineWidth = 11; ctx.strokeStyle = C.yel; ctx.stroke();
    ctx.lineWidth = 7; [[-105, -55, -125, -75], [105, -55, 125, -75], [0, -80, 0, -105]].forEach(([a, b2, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b2); ctx.lineTo(c, d); ctx.strokeStyle = '#000'; ctx.lineWidth = 14; ctx.stroke(); ctx.strokeStyle = C.yel; ctx.lineWidth = 7; ctx.stroke(); });
    ctx.restore(); }
  // pincelada branca sob o nome + slogan
  const u = lin(lt, 3.5, 3.95);
  if (u > 0) { ctx.save(); ctx.translate(LX, 680); ctx.rotate(-.06); brush(ctx, -480, -38, 960, 66, '#fff', eo(u), 9); ctx.restore(); }
  const tg = lin(lt, 3.85, 4.3);
  if (tg > 0) {
    ctx.globalAlpha = tg; const tags = ['FILMES', 'SÉRIES', 'ANIMES', 'GAMES'];
    tags.forEach((s, i) => { const q = eob(lin(lt, 3.85 + i * .1, 4.2 + i * .1)); if (q <= 0) return; ctx.save(); ctx.translate(LX - 375 + i * 250, 800); ctx.scale(q, q); ctx.rotate(-.04);
      rr(ctx, -112, -38, 224, 76, 10); ctx.fillStyle = '#000'; ctx.fill(); rr(ctx, -118, -44, 224, 76, 10); ctx.fillStyle = i % 2 ? '#fff' : C.yel; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.stroke();
      txt(ctx, s, -6, -2, { f: 'Bebas', s: 52, ls: 3, fill: '#111' }); ctx.restore(); });
    const ap = lin(lt, 4.4, 4.8); ctx.globalAlpha = ap; txt(ctx, 'APRESENTA', LX, 912 + 12 * (1 - ap), { f: 'Bebas', s: 50, ls: 22, fill: '#fff', stroke: '#000', sw: 6 });
    ctx.globalAlpha = 1;
  }
  sparks(ctx, lt, 70, 'rgba(255,200,80,1)', 4, cx, cy, .9);
  ctx.restore();
  // flashes de impacto
  [[.6, .5], [2.75, .45], [3.0, .7]].forEach(([t0, a]) => { const q = lin(lt, t0, t0 + .18); if (q > 0 && q < 1) { ctx.fillStyle = `rgba(255,255,255,${a * (1 - q)})`; ctx.fillRect(0, 0, W, H); } });
  vign(ctx, .55);
  // saída: cortina de tinta vermelha + flash
  const fo = lin(lt, 5.65, 6.25);
  if (fo > 0) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-.16); for (let i = 0; i < 9; i++) brush(ctx, i % 2 ? -1700 : -1500, -1000 + i * 230, 3200, 300, i % 2 ? C.red2 : C.red, eio(lin(lt, 5.62 + i * .04, 6.0 + i * .04)), 50 + i); ctx.restore(); }
  const fl = lin(lt, 6.05, 6.4); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${Math.sin(fl * Math.PI)})`; ctx.fillRect(0, 0, W, H); }
};
R.title = (ctx, b, t) => {
  const lt = t - b.start; bgDark(ctx, t, { manga: .16, glow: 'rgba(227,25,31,.45)' }); speed(ctx, t, .7);
  // X em pinceladas
  ctx.save(); ctx.translate(W / 2, H / 2 - 20); ctx.globalAlpha = .9; const p1 = eo(lin(lt, 0, .35)), p2 = eo(lin(lt, .15, .5));
  ctx.rotate(.78); brush(ctx, -620, -70, 1240, 140, C.red2, p1, 21); ctx.rotate(-1.56); brush(ctx, -620, -70, 1240, 140, C.red2, p2, 33); ctx.restore();
  ctx.globalAlpha = lin(lt, .3, .7); txt(ctx, 'A HISTÓRIA COMPLETA DOS', W / 2, 250, { f: 'Bebas', s: 84, ls: 10, stroke: '#000', sw: 8 }); ctx.globalAlpha = 1;
  const p = lin(lt, .45, .85); ctx.save(); ctx.translate(W / 2, 520); const s = mix(1.6, 1, eo(p)); ctx.scale(s, s); ctx.globalAlpha = cl(p * 3);
  txt(ctx, 'X-MEN', 0, 0, { s: 330, fill: metal(ctx, -160, 160), stroke: '#000', sw: 18, shadow: C.red, sx: 14, sy: 14, ls: 8 }); ctx.restore();
  const p3 = lin(lt, 1.1, 1.6); ctx.globalAlpha = p3; brush(ctx, W / 2 - 560, 735, 1120, 64, C.red, eo(p3), 5);
  txt(ctx, 'TUDO O QUE ACONTECEU ANTES DE VINGADORES: DOUTOR DESTINO', W / 2, 770, { f: 'Bebas', s: 52, ls: 3, max: 1080 });
  txt(ctx, 'ESPECIAL DOCUMENTAL  ·  COM SPOILERS DE TODOS OS FILMES', W / 2, 870, { f: 'Inter', s: 30, fill: '#bbb', ls: 3 }); ctx.globalAlpha = 1;
  sparks(ctx, lt, 80, 'rgba(255,120,60,1)', 11, W / 2, 560, 1.2);
};
R.part = (ctx, b, t) => {
  const lt = t - b.start;
  ctx.fillStyle = C.red; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = .18; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(MANGA, -300 - lt * 30, -200); ctx.restore();
  halftone(ctx, .55, 0, H * .55, W, H * .45);
  const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,.65)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  speed(ctx, t, .5);
  const label = b.label || 'PARTE'; const num = b.label ? '★' : String(b.n);
  const p = eo(lin(lt, .05, .55)); ctx.save(); ctx.translate(mix(-300, 0, p), 0);
  txt(ctx, num, 380, 520, { s: 560, fill: null, stroke: 'rgba(255,255,255,.9)', sw: 6 });
  txt(ctx, num, 380 + 14, 520 + 14, { s: 560, fill: 'rgba(0,0,0,.35)' });
  ctx.restore();
  const p2 = eo(lin(lt, .25, .7)); ctx.globalAlpha = cl(p2 * 2);
  txt(ctx, label, 760 + (1 - p2) * 200, 330, { f: 'Bebas', s: 96, a: 'left', ls: 18, fill: '#fff' });
  const words = b.title.split(' '); const lines = []; let c = '';
  for (const w of words) { if ((c + ' ' + w).length > 20 && c) { lines.push(c); c = w; } else c = (c + ' ' + w).trim(); } lines.push(c);
  lines.forEach((l, i) => { const pi = eo(lin(lt, .4 + i * .12, .85 + i * .12)); ctx.globalAlpha = cl(pi * 2); txt(ctx, l, 760 + (1 - pi) * 260, 470 + i * 125, { f: 'Bangers', s: 128, a: 'left', ls: 3, stroke: '#000', sw: 12, shadow: '#000', sx: 8, sy: 8, max: 1080 }); });
  ctx.globalAlpha = 1; brush(ctx, 760, 470 + lines.length * 125 - 30, 900, 50, '#111', eo(lin(lt, .9, 1.4)), b.n * 7);
};
function filmBadge(ctx, f, x, y, a = 'left') {
  const col = LCOL[f.line], lab = LLAB[f.line]; ctx.font = font('Bebas', 40); ctx.letterSpacing = '4px'; const w = ctx.measureText(lab).width + 70; ctx.letterSpacing = '0px';
  const x0 = a === 'left' ? x : x - w; rr(ctx, x0, y - 30, w, 60, 30); ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0 + 32, y, 11, 0, 7); ctx.fill(); txt(ctx, lab, x0 + 54, y + 2, { f: 'Bebas', s: 40, a: 'left', ls: 4, fill: col });
}
const FX_FOR_FILM = { 11: 'fire', 12: 'phoenix' };
R.film = (ctx, b, t) => {
  const lt = t - b.start; const f = TL.films[b.n];
  if (f.img) { ctx.drawImage(BLUR[f.img], 0, 0); ctx.save(); ctx.globalAlpha = .9; const z = 1.05 + lt * .02; ctx.beginPath(); ctx.moveTo(W * .48, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(W * .36, H); ctx.closePath(); ctx.clip(); drawCover(ctx, IMG[f.img], W * .36, 0, W * .64, H, .5, .45, z); ctx.restore(); }
  else { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); FX[FX_FOR_FILM[b.n]](ctx, { ...b, lines: null }, t, lt); ctx.restore(); }
  const g = ctx.createLinearGradient(0, 0, W * .75, 0); g.addColorStop(0, 'rgba(8,8,10,.97)'); g.addColorStop(.55, 'rgba(8,8,10,.85)'); g.addColorStop(1, 'rgba(8,8,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  halftone(ctx, .35, 0, 0, W * .6, H, true);
  const col = LCOL[f.line]; ctx.fillStyle = col; ctx.fillRect(0, 0, 14, H * eo(lin(lt, 0, .5)));
  const p = eo(lin(lt, .05, .5));
  txt(ctx, String(f.n).padStart(2, '0'), 120 - (1 - p) * 120, 330, { s: 330, a: 'left', fill: null, stroke: col, sw: 5 });
  txt(ctx, '/14', 120 + 380 - (1 - p) * 120, 400, { f: 'Bebas', s: 90, a: 'left', fill: 'rgba(255,255,255,.55)' });
  const p2 = eo(lin(lt, .2, .65)); ctx.globalAlpha = cl(p2 * 2);
  const parts = f.t.includes(': ') ? [f.t.split(': ')[0] + ':', f.t.split(': ')[1]] : [f.t];
  let y = 610; if (parts.length > 1) { txt(ctx, parts[0], 120, y - 30, { f: 'Bebas', s: 70, a: 'left', ls: 6, fill: '#cfcfcf' }); y += 40; }
  const sz = fit(ctx, parts.at(-1), 1050, 128, 'Anton'); txt(ctx, parts.at(-1), 120 + (1 - p2) * 80, y + 40, { s: sz, a: 'left', stroke: '#000', sw: 10, shadow: C.red, sx: 7, sy: 7, max: 1050 });
  ctx.globalAlpha = cl(lin(lt, .5, .9) * 2);
  rr(ctx, 120, y + 130, 170, 66, 8); ctx.fillStyle = C.red; ctx.fill(); txt(ctx, String(f.y), 205, y + 166, { f: 'Bebas', s: 58, ls: 4 });
  filmBadge(ctx, f, 320, y + 163);
  txt(ctx, 'HISTÓRIA SE PASSA EM:  ' + f.story, 120, y + 250, { f: 'Bebas', s: 40, a: 'left', ls: 4, fill: '#aaa' });
  // trilha dos 14 filmes
  for (let i = 1; i <= 14; i++) { const ff = TL.films[i]; const x = 120 + (i - 1) * 62; const on = i <= f.n; ctx.fillStyle = on ? LCOL[ff.line] : 'rgba(255,255,255,.15)'; ctx.globalAlpha = cl(lin(lt, .5 + i * .03, .7 + i * .03) * 2) * (i === f.n ? 1 : on ? .7 : 1); rr(ctx, x, 1000, 52, i === f.n ? 14 : 8, 4); ctx.fill(); }
  ctx.globalAlpha = 1;
};
R.img = (ctx, b, t) => {
  const lt = t - b.start, d = b.end - b.start, i = IMG[b.src]; const u = eio(cl(lt / Math.max(d, 1)));
  const [f0, f1] = b.f || [[.5, .5], [.5, .5]]; const [z0, z1] = b.z || [1, 1.15];
  const fx = mix(f0[0], f1[0], u), fy = mix(f0[1], f1[1], u), z = mix(z0, z1, u);
  const wide = i.width / i.height > 1.45;
  let map;
  if (wide) { map = drawCover(ctx, i, 0, 0, W, H, fx, fy, z); halftone(ctx, .25, 0, 0, W, H, true); vign(ctx, .55); map.rect = [0, 0, W, H]; }
  else {
    ctx.drawImage(BLUR[b.src], -30 + Math.sin(t * .3) * 20, -30, W + 60, H + 60); halftone(ctx, .45);
    const ar = i.width / i.height; let ph = 900, pw = ph * Math.max(ar, .72); if (pw > 1350) { pw = 1350; ph = pw / Math.max(ar, 1); }
    const px = W / 2 - pw / 2, py = 70; const rot = -.012;
    ctx.save(); ctx.translate(W / 2, py + ph / 2); ctx.rotate(rot); ctx.translate(-W / 2, -(py + ph / 2));
    ctx.fillStyle = C.red; ctx.fillRect(px + 22, py + 22, pw, ph); ctx.fillStyle = '#fff'; ctx.fillRect(px - 10, py - 10, pw + 20, ph + 20);
    ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip(); map = drawCover(ctx, i, px, py, pw, ph, fx, fy, z); ctx.restore();
    ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.strokeRect(px - 10, py - 10, pw + 20, ph + 20); ctx.restore(); map.rect = [px, py, pw, ph];
  }
  (b.tags || []).forEach(([s, ax, ay], k) => { const [rx, ry, rw, rh] = map.rect; const x = cl(map.ox + ax * i.width * map.s, rx + 160, rx + rw - 160), y = cl(map.oy + ay * i.height * map.s, ry + 70, Math.min(ry + rh - 70, 800)); sticker(ctx, s, x, y, lin(t, b.vstart + .45 + k * .3, b.vstart + .85 + k * .3), k % 2 ? .04 : -.04); });
  if (b.credit) { ctx.globalAlpha = .75; txt(ctx, 'Imagem: ' + b.credit, 40, 1052, { f: 'Inter', s: 20, a: 'left', fill: '#ddd', stroke: 'rgba(0,0,0,.8)', sw: 4 }); ctx.globalAlpha = 1; }
};
R.montage = (ctx, b, t) => {
  const lt = t - b.start, d = b.end - b.start; const n = b.imgs.length; const per = b.fast ? Math.min(.75, d / n) : d / n;
  const k = Math.min(n - 1, Math.floor(lt / per)); const kt = lt - k * per; const src = b.imgs[k]; const i = IMG[src];
  ctx.drawImage(BLUR[src], 0, 0); drawCover(ctx, i, 0, 0, W, H, .5, .45, 1.08 + kt * .08 + (i.width / i.height < 1.4 ? .0 : 0));
  if (i.width / i.height < 1.4) { ctx.drawImage(BLUR[src], 0, 0); const h = H, w = h * i.width / i.height; ctx.drawImage(i, W / 2 - w / 2 * (1 + kt * .05), H / 2 - h / 2 * (1 + kt * .05), w * (1 + kt * .05), h * (1 + kt * .05)); }
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(160,30,30,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); halftone(ctx, .3); vign(ctx, .8);
  const fl = 1 - lin(kt, 0, .18); if (fl > 0 && k > 0) { ctx.fillStyle = `rgba(255,255,255,${fl * .7})`; ctx.fillRect(0, 0, W, H); }
  if (b.lines) { const li = lt < d / 2 ? 0 : 1; const lp = eo(lin(lt - li * d / 2, .1, .5)); ctx.globalAlpha = lp; ctx.save(); ctx.translate(W / 2, 520); ctx.scale(mix(1.3, 1, lp), mix(1.3, 1, lp)); txt(ctx, b.lines[li], 0, 0, { s: 120, stroke: '#000', sw: 14, fill: li ? C.red : '#fff', shadow: '#000', max: 1600 }); ctx.restore(); ctx.globalAlpha = 1; }
};
R.words = (ctx, b, t) => {
  const lt = t - b.start;
  if (b.warn) { ctx.fillStyle = '#1a0405'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = .25 + .1 * Math.sin(t * 8); for (let x = -400; x < W + 400; x += 160) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(x + (t * 60) % 160, 0); ctx.lineTo(x + 80 + (t * 60) % 160, 0); ctx.lineTo(x - 300 + (t * 60) % 160, H); ctx.lineTo(x - 380 + (t * 60) % 160, H); ctx.fill(); } ctx.restore(); vign(ctx, .8); }
  else if (b.lab) { ctx.fillStyle = '#04141c'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(80,200,255,.12)'; ctx.lineWidth = 1; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } const sy = (t * 300) % H; ctx.fillStyle = 'rgba(80,200,255,.12)'; ctx.fillRect(0, sy, W, 6); vign(ctx, .7); }
  else { bgDark(ctx, t, { glow: b.gold ? 'rgba(255,196,46,.3)' : b.metal ? 'rgba(160,190,220,.25)' : undefined }); speed(ctx, t, .6); }
  if (b.comic) { const p = eob(lin(lt, .05, .45)); ctx.save(); ctx.translate(W / 2, 470); ctx.scale(p, p); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(0, 0, 760, 330, 0, 0, 7); ctx.moveTo(-150, 300); ctx.lineTo(-330, 470); ctx.lineTo(-20, 320); ctx.fill(); ctx.stroke(); ctx.restore(); if (p > .6) bigLines(ctx, b.lines, t, b, { fam: 'Bangers', cy: 470, size: 150, red: 0 }); return; }
  bigLines(ctx, b.lines, t, b, { metal: b.metal, gold: b.gold, sub: b.sub, size: b.big ? (b.lines.length > 1 ? 180 : 240) : undefined });
};
function portrait(ctx, it, x, y, w, h, col) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (it.face) { const [src, fx, fy, fs] = it.face; const i = IMG[src]; const ph = i.height * fs; const s = h / ph; const cw = w / s; ctx.drawImage(i, fx * i.width - cw / 2, fy * i.height - ph / 2, cw, ph, x, y, w, h); }
  else { const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, col); g.addColorStop(1, '#111'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); halftone(ctx, .6, x, y, w, h);
    const ini = it.alias.replace(/[^A-ZÀ-Ú ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(s => s[0]).join(''); txt(ctx, ini, x + w / 2, y + h / 2 + 10, { s: 190, fill: 'rgba(255,255,255,.9)', stroke: '#000', sw: 10, shadow: 'rgba(0,0,0,.5)' }); }
  ctx.restore();
}
R.cards = (ctx, b, t) => {
  bgDark(ctx, t, {}); ctx.save(); ctx.globalAlpha = .9; ctx.fillStyle = C.red2; ctx.beginPath(); ctx.moveTo(0, H * .62); ctx.lineTo(W, H * .38); ctx.lineTo(W, H * .52); ctx.lineTo(0, H * .76); ctx.fill(); ctx.restore(); halftone(ctx, .3);
  const n = b.items.length, cw = n === 1 ? 560 : 500, ch = 760, gap = 70; const x0 = W / 2 - (n * cw + (n - 1) * gap) / 2;
  b.items.forEach((it, i) => {
    const rt = b.from ? (b.rev ? b.rev[i] : b.vstart) : b.vstart + i * .2; const p = lin(t, rt, rt + .45); if (p <= 0) return;
    const x = x0 + i * (cw + gap), y = 60; const col = it.villain ? C.red : it.human ? C.gray : C.blue;
    ctx.save(); ctx.translate(x + cw / 2, y + ch / 2 + (1 - eo(p)) * 500); ctx.rotate((1 - eo(p)) * (i % 2 ? .2 : -.2) + (i % 2 ? .012 : -.012)); ctx.translate(-cw / 2, -ch / 2);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(16, 16, cw, ch); ctx.fillStyle = '#141418'; ctx.fillRect(0, 0, cw, ch);
    portrait(ctx, it, 14, 14, cw - 28, 400, col);
    ctx.fillStyle = col; ctx.fillRect(14, 414, cw - 28, 10);
    const tag = it.villain ? 'VILÃO' : it.human ? 'HUMANO' : 'MUTANTE'; ctx.font = font('Bebas', 34); const tw = ctx.measureText(tag).width + 30; ctx.fillStyle = col; ctx.fillRect(cw - tw - 30, 30, tw, 46); txt(ctx, tag, cw - tw / 2 - 30, 55, { f: 'Bebas', s: 34, fill: it.human && !it.villain ? '#111' : '#fff' });
    txt(ctx, it.alias, 34, 470, { f: 'Bangers', s: 52, a: 'left', fill: it.villain ? '#ff5a5a' : C.yel, ls: 2, max: cw - 68 });
    txt(ctx, it.name, 34, 530, { s: 50, a: 'left', max: cw - 68 });
    txt(ctx, 'ATOR/ATRIZ', 34, 590, { f: 'Bebas', s: 28, a: 'left', fill: '#888', ls: 3 }); txt(ctx, it.actor, 34, 622, { f: 'Inter', s: 30, a: 'left', fill: '#eee', max: cw - 68 });
    txt(ctx, 'PODER / PAPEL', 34, 676, { f: 'Bebas', s: 28, a: 'left', fill: '#888', ls: 3 }); txt(ctx, it.power, 34, 710, { f: 'Inter', s: 26, a: 'left', fill: '#eee', max: cw - 68 });
    ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.strokeRect(0, 0, cw, ch); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(6, 6, cw - 12, ch - 12);
    ctx.restore();
  });
};
const STC = s => /^MORT|DESTRU|DERROT/.test(s) ? C.red : /\?/.test(s) ? C.yel : /^VIV|SALV|ABERT|FORMAD|ESCAP|FICA|CURA REC|TRANSC|MENTOR/.test(s) ? C.green : C.amber;
R.status = (ctx, b, t) => {
  bgDark(ctx, t, { glow: b.gold ? 'rgba(255,196,46,.22)' : 'rgba(227,25,31,.22)', manga: .1 });
  const n = b.items.length; const rowH = n > 4 ? 118 : 132; const bh = 170 + n * rowH; const by = (H - bh) / 2 - 30, bx = 330, bw = 1260;
  const p = eo(lin(t, b.start, b.start + .4)); ctx.save(); ctx.translate(0, (1 - p) * 60); ctx.globalAlpha = p;
  ctx.fillStyle = 'rgba(10,10,12,.92)'; ctx.fillRect(bx, by, bw, bh); ctx.strokeStyle = b.gold ? C.yel : C.red; ctx.lineWidth = 4; ctx.strokeRect(bx, by, bw, bh);
  ctx.fillStyle = b.gold ? C.yel : C.red; ctx.fillRect(bx, by, bw, 100); txt(ctx, b.title, bx + 40, by + 54, { f: 'Bangers', s: 64, a: 'left', fill: b.gold ? '#111' : '#fff', ls: 2, max: bw - 300 });
  txt(ctx, 'QUEM FICOU?', bx + bw - 40, by + 54, { f: 'Bebas', s: 40, a: 'right', fill: b.gold ? '#111' : '#ffd2d2', ls: 4 });
  b.items.forEach(([name, st], i) => {
    const y = by + 150 + i * rowH; const rp = lin(t, b.rev[i] - .25, b.rev[i]); if (rp <= 0) return;
    ctx.globalAlpha = p * cl(rp * 2); txt(ctx, name, bx + 50 + (1 - eo(rp)) * 40, y + 20, { s: 64, a: 'left', max: 640 });
    ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx + 40, y + rowH - 22); ctx.lineTo(bx + bw - 40, y + rowH - 22); ctx.stroke();
    const sp = lin(t, b.rev[i], b.rev[i] + .22); if (sp <= 0) return; const col = STC(st);
    ctx.save(); ctx.translate(bx + bw - 250, y + 20); ctx.rotate(-.07 + .04 * rnd(i)); const s = mix(2.4, 1, eo(sp)); ctx.scale(s, s); ctx.globalAlpha = p * cl(sp * 3);
    ctx.font = font('Anton', 50); const w = Math.max(230, ctx.measureText(st).width + 50); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.strokeRect(-w / 2, -40, w, 80); ctx.lineWidth = 2; ctx.strokeRect(-w / 2 + 8, -32, w - 16, 64);
    txt(ctx, st, 0, 2, { s: 50, fill: col, max: w - 30 }); ctx.restore();
  });
  if (b.note) { ctx.globalAlpha = p; txt(ctx, b.note, W / 2, by + bh + 40, { f: 'Inter', s: 26, fill: '#aaa' }); }
  ctx.restore(); ctx.globalAlpha = 1;
};
R.clock = (ctx, b, t) => {
  const lt = t - b.vstart; const col = b.gold ? C.yel : b.gray ? C.gray : C.blue; const back = b.to < b.from;
  ctx.fillStyle = '#06080d'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, 900); g.addColorStop(0, col + '44'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const roll = eio(lin(lt, .1, 1.7)); const spin = (back ? -1 : 1) * (roll * 14 + lt * .1);
  const CY = 575; ctx.save(); ctx.translate(W / 2, CY); for (let r = 0; r < 3; r++) { ctx.save(); ctx.rotate(spin * (r % 2 ? -1 : 1) * (1 - r * .25)); const R0 = 290 + r * 48; for (let i = 0; i < 120; i++) { const a = i / 120 * 6.283; const L = i % 10 ? 14 : 34; ctx.strokeStyle = i % 10 ? 'rgba(255,255,255,.25)' : col; ctx.lineWidth = i % 10 ? 2 : 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R0, Math.sin(a) * R0); ctx.lineTo(Math.cos(a) * (R0 + L), Math.sin(a) * (R0 + L)); ctx.stroke(); } ctx.restore(); }
  // ponteiros
  ctx.save(); ctx.rotate(spin * 3); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -280); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.rotate(spin * .4); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -200); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#06080d'; ctx.beginPath(); ctx.arc(0, 0, 270, 0, 7); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  // odômetro
  const a = String(b.from), z = String(b.to); const dw = 118; const HH = CY - 20; const x0 = W / 2 - 2 * dw;
  for (let i = 0; i < 4; i++) {
    const d0 = +a[i], d1 = +z[i]; const steps = (back ? -1 : 1) * (Math.abs(d1 - d0) + (i < 2 ? 0 : 10 * (3 - i))); const pos = d0 + steps * roll; const cx = x0 + i * dw + dw / 2;
    ctx.save(); ctx.beginPath(); ctx.rect(cx - dw / 2 + 6, HH - 95, dw - 12, 190); ctx.clip(); ctx.fillStyle = '#10141c'; ctx.fillRect(cx - dw / 2 + 6, HH - 95, dw - 12, 190);
    for (let k = -1; k <= 1; k++) { const v = Math.floor(pos) + k; const off = (v - pos) * 180; const dig = ((v % 10) + 10) % 10; txt(ctx, String(dig), cx, HH + off + 6, { s: 160, fill: roll >= 1 ? '#fff' : '#e6eefc' }); }
    const sh = ctx.createLinearGradient(0, HH - 95, 0, HH + 95); sh.addColorStop(0, 'rgba(0,0,0,.8)'); sh.addColorStop(.3, 'rgba(0,0,0,0)'); sh.addColorStop(.7, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = sh; ctx.fillRect(cx - dw / 2, HH - 95, dw, 190); ctx.restore();
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(cx - dw / 2 + 6, HH - 95, dw - 12, 190);
  }
  const done = lin(lt, 1.7, 1.9); if (done > 0) { ctx.fillStyle = `rgba(255,255,255,${.5 * (1 - done)})`; ctx.fillRect(0, 0, W, H); }
  txt(ctx, 'RELÓGIO CRONOLÓGICO', W / 2, 58, { f: 'Bebas', s: 40, ls: 12, fill: col });
  ctx.globalAlpha = lin(lt, .2, .6); txt(ctx, b.label, W / 2, 140, { f: 'Bangers', s: 76, ls: 3, stroke: '#000', sw: 10, max: 1600 });
  txt(ctx, (back ? '◀◀  ' : '▶▶  ') + b.from + '  →  ' + b.to, W / 2, CY + 150, { f: 'Bebas', s: 48, ls: 6, fill: '#ddd' }); ctx.globalAlpha = 1;
};
// mapa das realidades
const MAPN = {
  pc: [.07, .49, 'PRIMEIRA CLASSE', '1962'], br: [.18, .49, 'DIAS…', '1973'],
  or: [.29, .3, 'ORIGENS', '1979'], x1: [.42, .3, 'X-MEN', '2000s'], x2: [.5, .3, 'X2', ''], x3: [.58, .3, 'CONFRONTO', ''], im: [.66, .3, 'IMORTAL', ''], fd: [.78, .3, 'FUTURO 2023', 'distopia'],
  ap: [.32, .68, 'APOCALIPSE', '1983'], fn: [.42, .68, 'FÊNIX NEGRA', '1992'], dp: [.52, .68, 'DEADPOOL', '2016'], d2: [.6, .68, 'DEADPOOL 2', '2018'], nm: [.68, .68, 'NOVOS MUTANTES', '2020s'], fp: [.78, .68, 'NOVO 2023', 'paz'],
  lg: [.88, .49, 'LOGAN', '2029 ?'], dw: [.93, .2, 'DEADPOOL & WOLVERINE', 'TVA'], mcu: [.93, .84, 'MCU · TERRA-616', ''],
};
R.map = (ctx, b, t) => {
  const lt = t - b.start; ctx.fillStyle = '#07080c'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = .08; ctx.drawImage(MANGA, -300, -200); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.04)'; ctx.lineWidth = 1; for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  vign(ctx, .6);
  const st = b.stage; const L = { orig: 1, split: 2, full: 3, logan: 3, multi: 4, doom: 5 }[st];
  const P = k => [MAPN[k][0] * W, MAPN[k][1] * H];
  const draw = (keys, col, prog, dash) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; if (dash) ctx.setLineDash([18, 18]); ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath(); const pts = keys.map(P); let tot = 0; for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); let left = tot * prog; ctx.moveTo(...pts[0]);
    for (let i = 1; i < pts.length && left > 0; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i]; const seg = Math.hypot(bx - ax, by - ay); const u = Math.min(1, left / seg); if (Math.abs(by - ay) > 1) { const mx = ax + (bx - ax) * .5; ctx.bezierCurveTo(mx, ay, mx, by, ax + (bx - ax) * u, ay + (by - ay) * u); } else ctx.lineTo(ax + (bx - ax) * u, ay + (by - ay) * u); left -= seg; } ctx.stroke(); ctx.restore(); };
  const pr = (lvl, d = 1.6) => L > lvl ? 1 : L === lvl ? eio(lin(lt, .3, .3 + d)) : 0;
  draw(['pc', 'br', 'or', 'x1', 'x2', 'x3', 'im', 'fd'], C.blue, pr(1, 2.2));
  if (L >= 2) draw(['br', 'ap', 'fn', 'dp', 'd2', 'nm', 'fp'], C.yel, pr(2, 2));
  if (L >= 3) { const pl = pr(3); ctx.globalAlpha = pl; draw(['fd', 'lg'], C.gray, 1, 1); draw(['fp', 'lg'], C.gray, 1, 1); ctx.globalAlpha = 1; }
  if (L >= 4) { const pm = pr(4, 1.2); ctx.globalAlpha = pm; draw(['fp', 'dw'], C.pur, pm); draw(['dw', 'mcu'], C.pur, pm, 1);
    const [vx, vy] = P('dw'); for (let r = 0; r < 3; r++) { const q = (t * .8 + r / 3) % 1; ctx.strokeStyle = `rgba(163,91,255,${.6 * (1 - q)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(vx, vy, 20 + q * 70, 0, 7); ctx.stroke(); } ctx.globalAlpha = 1; }
  const show = { pc: 1, br: 1, or: 1, x1: 1, x2: 1, x3: 1, im: 1, fd: 1, ap: 2, fn: 2, dp: 2, d2: 2, nm: 2, fp: 2, lg: 3, dw: 4, mcu: 4 };
  const fcol = k => show[k] === 2 ? C.yel : show[k] === 3 ? C.gray : show[k] === 4 ? C.pur : C.blue;
  for (const k in MAPN) { if (show[k] > L) continue; const a = show[k] === L ? lin(lt, .5 + MAPN[k][0] * 1.6, .8 + MAPN[k][0] * 1.6) : 1; if (a <= 0) continue; const [x, y] = P(k); const col = k === 'br' ? '#fff' : fcol(k);
    ctx.globalAlpha = a; ctx.fillStyle = '#07080c'; ctx.beginPath(); ctx.arc(x, y, k === 'br' ? 26 : 17, 0, 7); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke();
    if (k === 'br') { const pul = (t * 1.2) % 1; ctx.strokeStyle = `rgba(255,255,255,${1 - pul})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 26 + pul * 50, 0, 7); ctx.stroke(); }
    const up = MAPN[k][1] < .45 || k === 'pc' || k === 'lg' || ['fn', 'd2', 'fp', 'mcu'].includes(k); const ty = up ? y - 52 : y + 54;
    if (k === 'br') { txt(ctx, '1973', x + 44, y - 8, { s: 44, a: 'left', fill: '#fff' }); txt(ctx, 'O PASSADO MUDA', x + 44, y + 30, { f: 'Bebas', s: 28, a: 'left', fill: C.yel, ls: 2 }); ctx.globalAlpha = 1; continue; }
    txt(ctx, MAPN[k][2], x, ty, { f: 'Bebas', s: k === 'br' ? 40 : 34, fill: k === 'br' ? '#fff' : '#eee', ls: 2 }); if (MAPN[k][3]) txt(ctx, MAPN[k][3], x, ty + (up ? -32 : 32), { f: 'Inter', s: 22, fill: col });
  } ctx.globalAlpha = 1;
  if (L === 5) { const p = eob(lin(lt, .3, .9)); const [x, y] = [W * .55, H * .5]; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = '#0d2b18'; ctx.strokeStyle = '#38e07b'; ctx.lineWidth = 6; rr(ctx, -260, -70, 520, 140, 20); ctx.fill(); ctx.stroke(); txt(ctx, 'DOUTOR DESTINO', 0, -10, { s: 60, fill: '#bff5d2' }); txt(ctx, 'evento multiversal · 3 universos', 0, 42, { f: 'Inter', s: 24, fill: '#7fe0a5' }); ctx.restore(); }
  txt(ctx, 'MAPA DAS REALIDADES', 70, 80, { f: 'Bangers', s: 70, a: 'left', ls: 3, fill: C.white, stroke: '#000', sw: 8 });
  const leg = [[C.blue, 'Linha original', 1], [C.yel, 'Linha alterada (após 1973)', 2], [C.gray, 'Logan — ambígua', 3], [C.pur, 'Multiverso / MCU', 4]];
  leg.forEach(([c, s, lv], i) => { if (lv > L) return; const x = 70 + i * 430, y = 150; ctx.fillStyle = c; rr(ctx, x, y - 7, 46, 14, 7); ctx.fill(); txt(ctx, s, x + 60, y + 2, { f: 'Inter', s: 26, a: 'left', fill: '#ddd' }); });
};
R.list = (ctx, b, t) => {
  bgDark(ctx, t, { gx: .25, manga: .1 }); const n = b.items.length; const ih = b.big ? 150 : n > 4 ? 112 : 128; const y0 = 300 - (n > 4 ? 30 : 0);
  const p = eo(lin(t, b.start, b.start + .4)); ctx.globalAlpha = p; txt(ctx, b.title, 160, 190, { f: 'Bangers', s: 96, a: 'left', fill: C.red, stroke: '#000', sw: 10, shadow: '#000', ls: 3 }); brush(ctx, 160, 232, 520, 30, '#fff', p, 13); ctx.globalAlpha = 1;
  b.items.forEach((s, i) => {
    const rt = b.rev ? b.rev[i] : b.vstart + i * .3; const q = lin(t, rt - .05, rt + .35); if (q <= 0) return; const y = y0 + i * ih;
    ctx.save(); ctx.globalAlpha = cl(q * 2); ctx.translate((1 - eo(q)) * -200, 0);
    ctx.fillStyle = 'rgba(20,20,24,.92)'; ctx.fillRect(160, y, 1600, ih - 22); ctx.fillStyle = b.q ? C.yel : C.red; ctx.fillRect(160, y, 16, ih - 22);
    txt(ctx, b.q ? '?' : String(i + 1).padStart(2, '0'), 240, y + (ih - 22) / 2 + 3, { s: b.big ? 70 : 58, fill: b.q ? C.yel : C.red });
    txt(ctx, s.replace(/^\d · /, ''), 320, y + (ih - 22) / 2 + 2, { f: 'Inter', s: b.big ? 50 : 46, a: 'left', fill: '#fff', max: 1400 });
    ctx.restore();
  });
};
R.ask = (ctx, b, t) => { R.list(ctx, { ...b, title: 'COMENTA AÍ!', q: 1, big: 1 }, t); };
R.roster = (ctx, b, t) => {
  bgDark(ctx, t, { glow: 'rgba(56,224,123,.18)', manga: .1 }); txt(ctx, 'ELES ESTÃO DE VOLTA', W / 2, 110, { f: 'Bangers', s: 84, ls: 4, fill: C.yel, stroke: '#000', sw: 10 });
  b.items.forEach(([a, r], i) => { const rt = b.rev[i]; const q = lin(t, rt - .05, rt + .3); if (q <= 0) return; const col = i % 2, row = Math.floor(i / 2); const x = col ? 990 : 150, y = 200 + row * 190; const full = i === 6;
    const xx = full ? W / 2 - 390 : x;
    ctx.save(); ctx.globalAlpha = cl(q * 2); ctx.translate(xx + 390, y + 80); ctx.scale(mix(1.25, 1, eo(q)), mix(1.25, 1, eo(q))); ctx.translate(-390, -80);
    ctx.fillStyle = 'rgba(16,16,20,.94)'; ctx.fillRect(0, 0, 780, 160); ctx.fillStyle = C.red; ctx.fillRect(0, 0, 12, 160); ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.strokeRect(0, 0, 780, 160);
    txt(ctx, a, 40, 60, { s: 62, a: 'left', max: 700 }); txt(ctx, 'como ' + r, 40, 122, { f: 'Bebas', s: 46, a: 'left', fill: C.yel, ls: 3 }); txt(ctx, '✓', 730, 80, { f: 'Inter', s: 60, fill: C.green }); ctx.restore(); });
};
R.split = (ctx, b, t) => {
  const lt = t - b.start; const p = eio(lin(lt, 0, .5));
  ctx.fillStyle = '#0a1830'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.beginPath(); ctx.moveTo(W * .5 + 120 * (1 - p) + 80, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(W * .5 - 80, H); ctx.closePath(); ctx.fillStyle = '#2a070a'; ctx.fill(); ctx.restore();
  halftone(ctx, .45, 0, 0, W, H, true); vign(ctx, .6);
  ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(W * .5 + 80, 0); ctx.lineTo(W * .5 - 80, H); ctx.stroke(); ctx.restore();
  const side = (d, x, col, rt) => { const q = lin(t, rt - .05, rt + .35); if (q <= 0) return; ctx.save(); ctx.globalAlpha = cl(q * 2); ctx.translate((1 - eo(q)) * (x < W / 2 ? -150 : 150), 0);
    txt(ctx, d[0], x, 470, { s: 104, fill: col, stroke: '#000', sw: 12, shadow: '#000', max: 760 }); txt(ctx, d[1], x, 590, { f: 'Inter', s: 44, fill: '#eee', max: 760 }); ctx.restore(); };
  side(b.left, W * .26, '#8fc2ff', b.rev[0]); side(b.right, W * .74, '#ff7b7b', b.rev[1]);
  if (b.vs) { const q = eob(lin(lt, .3, .7)); ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(q, q); ctx.rotate(-.1); ctx.fillStyle = C.yel; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, r = i % 2 ? 90 : 150; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.stroke(); txt(ctx, 'VS', 0, 6, { f: 'Bangers', s: 120, fill: '#111' }); ctx.restore(); }
};
R.chain = (ctx, b, t) => {
  bgDark(ctx, t, { glow: 'rgba(227,25,31,.25)' }); txt(ctx, 'O EFEITO DOMINÓ', W / 2, 170, { f: 'Bangers', s: 90, ls: 4, fill: C.red, stroke: '#000', sw: 10 });
  const n = b.items.length, bw = 360, gap = 70; const x0 = W / 2 - (n * bw + (n - 1) * gap) / 2;
  b.items.forEach((s, i) => { const rt = b.rev[i]; const q = lin(t, rt - .05, rt + .35); if (q <= 0) return; const x = x0 + i * (bw + gap), y = 430;
    ctx.save(); ctx.globalAlpha = cl(q * 2); ctx.translate(x + bw / 2, y + 110); ctx.scale(eob(q), eob(q)); ctx.translate(-bw / 2, -110);
    ctx.fillStyle = i === n - 1 ? C.red : '#15151a'; ctx.fillRect(0, 0, bw, 220); ctx.strokeStyle = i === n - 1 ? '#fff' : C.red; ctx.lineWidth = 5; ctx.strokeRect(0, 0, bw, 220);
    txt(ctx, String(i + 1), 40, 44, { f: 'Bebas', s: 50, fill: i === n - 1 ? '#fff' : C.red });
    const words = s.split(' '); const l1 = words.slice(0, Math.ceil(words.length / 2)).join(' '), l2 = words.slice(Math.ceil(words.length / 2)).join(' ');
    txt(ctx, l1, bw / 2, 100, { f: 'Inter', s: 38, max: bw - 30 }); txt(ctx, l2, bw / 2, 150, { f: 'Inter', s: 38, max: bw - 30 }); ctx.restore();
    if (i > 0) { ctx.globalAlpha = cl(q * 2); txt(ctx, '➜', x - gap / 2, y + 112, { f: 'Inter', s: 56, fill: '#fff' }); ctx.globalAlpha = 1; } });
};
R.outro = (ctx, b, t) => {
  const lt = t - b.start, d = b.end - b.start; bgDark(ctx, t, { manga: .2, glow: 'rgba(227,25,31,.45)' }); speed(ctx, t, .4);
  const p = eob(lin(lt, .1, .7)); const r = 170 * p;
  if (r > 1) { ctx.save(); ctx.translate(W / 2, 300); ctx.rotate(t); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, r + 20, 0, 2.4); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r + 20, 3.14, 5.5); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(W / 2, 300, r, 0, 7); ctx.clip(); ctx.drawImage(IMG.perfil, W / 2 - r, 300 - r, r * 2, r * 2); ctx.restore(); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(W / 2, 300, r, 0, 7); ctx.stroke(); }
  const q = lin(lt, .5, .9); ctx.globalAlpha = q; txt(ctx, 'EU TÔ DESOCUPADO', W / 2, 545, { f: 'Sedgwick', s: 76, fill: '#fff', stroke: '#000', sw: 10, shadow: C.red, sx: 5, sy: 5 }); ctx.globalAlpha = 1;
  // botões
  const btn = (x, label, col, rt, icon) => { const k = eob(lin(lt, rt, rt + .4)); if (k <= 0) return; ctx.save(); ctx.translate(x, 700); ctx.scale(k, k); const press = Math.sin(cl((lt - rt - 1) / .25) * Math.PI) * .08; ctx.scale(1 - press, 1 - press); rr(ctx, -210, -60, 420, 120, 60); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.stroke(); txt(ctx, icon + ' ' + label, 0, 4, { f: 'Bangers', s: 58, fill: '#fff', ls: 2 }); ctx.restore(); };
  btn(W / 2 - 480, 'COMENTA', '#2a2a32', .9, '💬'); btn(W / 2, 'LIKE', '#2a2a32', 1.2, '👍'); btn(W / 2 + 480, 'INSCREVA-SE', C.red, 1.5, '🔔');
  const m = lin(lt, 3.5, 4.2); ctx.globalAlpha = m; txt(ctx, 'OS MUTANTES ESTÃO DE VOLTA.', W / 2, 900, { s: 90, fill: C.white, stroke: '#000', sw: 10, shadow: C.red }); ctx.globalAlpha = 1;
  const fo = lin(lt, d - 1.5, d); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
};

// ───────── efeitos procedurais
const FX = {};
FX.glitch = (ctx, b, t, lt) => {
  ctx.fillStyle = '#060608'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const y = rnd(i + Math.floor(t * 12) * 3) * H; ctx.fillStyle = `rgba(${rnd(i) > .5 ? '227,25,31' : '46,139,255'},${.08 + rnd(i + 5) * .15})`; ctx.fillRect(0, y, W, 2 + rnd(i + 2) * 14); }
  const off = (rnd(Math.floor(t * 15)) - .5) * 30;
  if (b.lines) { const n = b.lines.length; b.lines.forEach((l, i) => { const y = H / 2 - (n - 1) * 80 + i * 160; ['rgba(255,0,60,.8)', 'rgba(0,200,255,.8)'].forEach((c, j) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; txt(ctx, l, W / 2 + (j ? -1 : 1) * (6 + Math.abs(off) * .4), y, { s: 150, fill: c, max: W - 200 }); ctx.restore(); }); txt(ctx, l, W / 2, y, { s: 150, fill: '#fff', max: W - 200 });
    if (rnd(Math.floor(t * 8) + i) > .7) { const sy = y - 60 + rnd(i + Math.floor(t * 8)) * 120; const dx = (rnd(i * 3 + Math.floor(t * 8)) - .5) * 50; ctx.drawImage(ctx.canvas, 0, sy, W, 10, dx, sy, W, 10); } }); }
  vign(ctx, .8);
};
FX.doom = (ctx, b, t, lt) => {
  ctx.fillStyle = '#030805'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const r = ((lt * 140 + i * 160) % 1400); ctx.strokeStyle = `rgba(56,224,123,${.35 * (1 - r / 1400)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, 7); ctx.stroke(); }
  for (let k = 0; k < 4; k++) { if (rnd(Math.floor(t * 6) + k) > .55) { ctx.strokeStyle = 'rgba(150,255,190,.7)'; ctx.lineWidth = 3; ctx.beginPath(); let x = rnd(k + Math.floor(t * 6)) * W, y = 0; ctx.moveTo(x, y); while (y < H) { x += (rnd(x + y) - .5) * 90; y += 40 + rnd(y) * 40; ctx.lineTo(x, y); } ctx.stroke(); } }
  ctx.restore(); halftone(ctx, .4); sparks(ctx, lt, 90, 'rgba(90,255,150,1)', 17, W / 2, H * .6, 1.4);
  const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, 700); g.addColorStop(0, 'rgba(56,224,123,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (b.lines) { const p = b.reveal ? eo(lin(lt, .2, 1.4)) : eo(lin(lt, .05, .5)); b.lines.forEach((l, i) => { ctx.save(); ctx.translate(W / 2, 400 + i * 200); ctx.globalAlpha = p; ctx.scale(mix(.7, 1, p), mix(.7, 1, p)); ctx.letterSpacing = (b.reveal ? mix(60, 10, p) : 10) + 'px'; txt(ctx, l, 0, 0, { s: i ? 210 : 120, fill: metal(ctx, -100, 100), stroke: '#0b2a17', sw: 10, shadow: 'rgba(56,224,123,.6)', sx: 0, sy: 8, max: W - 100 }); ctx.restore(); }); }
  if (b.sub) { ctx.globalAlpha = lin(lt, .8, 1.3); txt(ctx, b.sub, W / 2, 860, { f: 'Bebas', s: 56, ls: 8, fill: '#9ff0be' }); ctx.globalAlpha = 1; }
  vign(ctx, .85);
};
FX.cerebro = (ctx, b, t, lt) => {
  const red = b.red; ctx.fillStyle = red ? '#120406' : '#030a18'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, H / 2 + 40); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 900; i++) { const u = rnd(i), v = rnd(i + 999); const th = u * 6.283 + lt * .25, ph = Math.acos(2 * v - 1); const x = Math.sin(ph) * Math.cos(th), y = Math.cos(ph), z = Math.sin(ph) * Math.sin(th);
    const s = 1 / (1.8 - z) * 620; const a = (.25 + .75 * (z + 1) / 2) * (.6 + .4 * Math.sin(t * 3 + i)); ctx.fillStyle = red ? `rgba(255,70,70,${a})` : `rgba(90,170,255,${a})`; ctx.beginPath(); ctx.arc(x * s, y * s * .9, 1.5 + (z + 1), 0, 7); ctx.fill(); }
  ctx.restore();
  const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, 600); g.addColorStop(0, red ? 'rgba(255,40,40,.25)' : 'rgba(60,150,255,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = red ? 'rgba(255,80,80,.5)' : 'rgba(120,190,255,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(W / 2, H / 2 + 300, 700, 110, 0, 0, 7); ctx.stroke();
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { sub: b.sub, size: b.lines.length > 1 ? 130 : 160 });
  vign(ctx, .7);
};
FX.teleport = (ctx, b, t, lt) => {
  ctx.fillStyle = '#e9e3d4'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#d8cfba'; for (let x = 0; x < W; x += 240) ctx.fillRect(x + 100, 0, 40, H);
  halftone(ctx, .3);
  for (let k = 0; k < 3; k++) { const ph = (lt * .8 + k / 3) % 1; const cx = W * (.25 + .25 * k), cy = H * .55; ctx.save(); ctx.globalAlpha = (1 - ph) * .8;
    for (let i = 0; i < 14; i++) { const a = rnd(i + k * 20) * 6.283, r = 40 + ph * 260 * rnd(i + 5); ctx.fillStyle = i % 2 ? '#2d1b4e' : '#433070'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .7, 30 + 60 * (1 - ph) * rnd(i + 9), 0, 7); ctx.fill(); } ctx.restore();
    if (ph < .25) { ctx.save(); ctx.translate(cx, cy - 150); ctx.rotate(-.1); txt(ctx, 'BAMF!', 0, 0, { f: 'Bangers', s: 110, fill: '#5a3d99', stroke: '#fff', sw: 10 }); ctx.restore(); } }
  if (b.lines) { txt(ctx, b.lines[0], W / 2, 200, { s: 150, fill: '#111', shadow: 'rgba(0,0,0,.15)' }); if (b.sub) txt(ctx, b.sub, W / 2, 300, { f: 'Bebas', s: 56, fill: C.red, ls: 6 }); }
  vign(ctx, .5);
};
FX.water = (ctx, b, t, lt) => {
  ctx.fillStyle = '#04101c'; ctx.fillRect(0, 0, W, H); const lvl = H * (.95 - .55 * eo(lt / 6));
  for (let k = 0; k < 4; k++) { ctx.fillStyle = `rgba(${30 + k * 15},${90 + k * 25},${150 + k * 20},${.35 + k * .15})`; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, lvl + k * 60 + Math.sin(x * .006 + t * (1.5 + k * .4) + k) * 30 + Math.sin(x * .017 - t * 2) * 12); ctx.lineTo(W, H); ctx.fill(); }
  // Jean segurando a água: brilho telecinético
  const g = ctx.createRadialGradient(W / 2, lvl - 60, 0, W / 2, lvl - 60, 500); g.addColorStop(0, 'rgba(255,140,60,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 130, cy: 300 });
  vign(ctx, .7);
};
FX.phoenix = (ctx, b, t, lt) => {
  const soft = b.soft; ctx.fillStyle = soft ? '#050b14' : '#120302'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const cx = W / 2, cy = H * .52; const grow = eo(lin(lt, 0, 2.5)) * (soft ? .7 : 1);
  for (let i = 0; i < 520; i++) { const side = i % 2 ? 1 : -1; const u = rnd(i), life = 1.4 + rnd(i + 3), ph = ((t + rnd(i + 7) * life) % life) / life;
    const ang = mix(-.25, 1.15, u); const R0 = 120 + u * 640 * grow; const x = cx + side * Math.cos(ang) * R0 * (1 + ph * .15), y = cy - Math.sin(ang) * R0 * .75 + 220 * u * u - ph * 120;
    const c = ph < .3 ? '255,240,180' : ph < .6 ? '255,150,40' : '220,40,20'; ctx.fillStyle = `rgba(${c},${(1 - ph) * .55})`; ctx.beginPath(); ctx.arc(x, y, (3 + 10 * (1 - ph)) * (1 - u * .5), 0, 7); ctx.fill(); }
  for (let i = 0; i < 160; i++) { const life = 1 + rnd(i); const ph = ((t + rnd(i * 5) * life) % life) / life; const x = cx + (rnd(i * 9) - .5) * 160, y = cy + 140 - ph * 520; ctx.fillStyle = `rgba(255,${120 + 100 * (1 - ph)},40,${(1 - ph) * .5})`; ctx.beginPath(); ctx.arc(x, y, 6 + 14 * (1 - ph), 0, 7); ctx.fill(); }
  ctx.restore();
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 700); g.addColorStop(0, `rgba(255,120,30,${soft ? .25 : .45})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (soft) { ctx.fillStyle = 'rgba(10,40,70,.45)'; ctx.fillRect(0, H * .62, W, H); for (let x = 0; x < W; x += 30) { ctx.fillStyle = 'rgba(120,180,255,.08)'; ctx.fillRect(x, H * .62 + Math.sin(x + t * 2) * 6, 20, 3); } }
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .2 }, { sub: b.sub, size: b.lines.length > 1 ? 130 : 150, cy: H * .44 });
  vign(ctx, .8);
};
FX.claws = (ctx, b, t, lt) => {
  ctx.fillStyle = '#0b0b0e'; ctx.fillRect(0, 0, W, H); FX.phoenix(ctx, { soft: 0 }, t, lt + 3); ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(0, 0, W, H);
  for (let k = 0; k < 3; k++) { const p = eo(lin(lt, .3 + k * .06, .55 + k * .06)); if (p <= 0) continue; ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-.6); const y = (k - 1) * 120; ctx.fillStyle = '#fff'; ctx.shadowColor = '#bfe4ff'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(-900, y); ctx.lineTo(-900 + 1800 * p, y - 12); ctx.lineTo(-900 + 1800 * p, y + 12); ctx.closePath(); ctx.fill(); ctx.restore(); }
  const fl = lin(lt, .55, 1.0); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${(1 - fl) * .8})`; ctx.fillRect(0, 0, W, H); }
  if (lt > .7) { ctx.save(); ctx.translate(W * .7, H * .78); ctx.rotate(-.08); txt(ctx, 'SNIKT!', 0, 0, { f: 'Bangers', s: 140, fill: '#dfe7ee', stroke: '#000', sw: 12 }); ctx.restore(); }
};
FX.wars = (ctx, b, t, lt) => {
  const ERAS = [['1861', 'GUERRA CIVIL AMERICANA'], ['1917', 'PRIMEIRA GUERRA MUNDIAL'], ['1944', 'SEGUNDA GUERRA MUNDIAL'], ['1973', 'GUERRA DO VIETNÃ']]; const d = b.end - b.start; const k = Math.min(3, Math.floor(lt / (d / 4))); const kt = lt - k * d / 4;
  ctx.fillStyle = '#1b130b'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = .25; ctx.filter = 'sepia(1)'; ctx.drawImage(MANGA, -200 - k * 300, -200); ctx.restore();
  for (let i = 0; i < 40; i++) { const x = (rnd(i) * W + t * 30 * (1 + rnd(i + 1))) % W, y = H - (lt * 40 * rnd(i + 3) + rnd(i + 2) * H) % H; ctx.fillStyle = `rgba(80,60,40,${.25 * rnd(i + 4)})`; ctx.beginPath(); ctx.arc(x, y, 60 + 120 * rnd(i + 5), 0, 7); ctx.fill(); }
  const fl = 1 - lin(kt, 0, .2); ctx.fillStyle = `rgba(255,220,170,${fl * .6})`; ctx.fillRect(0, 0, W, H);
  txt(ctx, ERAS[k][0], W / 2, 440, { s: 300, fill: '#f0dcb8', stroke: '#2a1d10', sw: 12, shadow: 'rgba(0,0,0,.4)' }); txt(ctx, ERAS[k][1], W / 2, 680, { f: 'Bebas', s: 80, fill: '#f0dcb8', ls: 10 });
  txt(ctx, 'LOGAN E VICTOR ATRAVESSAM AS GUERRAS', W / 2, 160, { f: 'Bebas', s: 46, ls: 6, fill: 'rgba(240,220,184,.7)' }); vign(ctx, .9);
};
FX.lab = (ctx, b, t, lt) => {
  R.words(ctx, { ...b, lab: 1, lines: [], rev: [], sub: null, warn: 0 }, t);
  // esqueleto estilizado: costelas e coluna sendo revestidas
  ctx.save(); ctx.translate(W / 2, H / 2 + 20); const fill = lin(lt, .2, 2.5); ctx.strokeStyle = 'rgba(120,210,255,.35)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  const bones = []; for (let i = 0; i < 8; i++) { bones.push([[-10, -250 + i * 55], [-170 + i * 6, -230 + i * 62]]); bones.push([[10, -250 + i * 55], [170 - i * 6, -230 + i * 62]]); } bones.push([[0, -320], [0, 260]]);
  bones.forEach(([a, c], i) => { ctx.strokeStyle = (i / bones.length) < fill ? '#d9e4ec' : 'rgba(120,210,255,.35)'; ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo((a[0] + c[0]) / 2, a[1] - 30, ...c); ctx.stroke(); });
  ctx.restore(); const sy = H * .2 + ((lt * 260) % (H * .6)); ctx.fillStyle = 'rgba(120,210,255,.35)'; ctx.fillRect(W * .3, sy, W * .4, 4);
  if (b.lines) { b.lines.forEach((l, i) => txt(ctx, l, W / 2, 150 + i * 110, { s: 110, fill: metal(ctx, 100, 200), stroke: '#000', sw: 10 })); if (b.sub) txt(ctx, b.sub, W / 2, 150 + b.lines.length * 110, { f: 'Bebas', s: 50, ls: 6, fill: '#9fd8ff' }); }
};
FX.shot = (ctx, b, t, lt) => {
  ctx.fillStyle = '#08080a'; ctx.fillRect(0, 0, W, H); const p = lin(lt, .2, .6);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,220,160,.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W * p, H / 2); ctx.stroke();
  for (let r = 0; r < 5; r++) { const q = lin(lt, .2 + r * .08, .9 + r * .08); if (q > 0 && q < 1) { ctx.strokeStyle = `rgba(255,255,255,${(1 - q) * .6})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(W * mix(.1, .7, r / 5), H / 2, 30 + q * 40, 60 + q * 160, 0, 0, 7); ctx.stroke(); } } ctx.restore();
  if (lt > .6) { ctx.save(); ctx.translate(W * .7, H / 2); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(0, 0); let x = 0, y = 0; const a = rnd(i) * 6.283; for (let s = 0; s < 6; s++) { x += Math.cos(a + (rnd(i * 7 + s) - .5)) * 70; y += Math.sin(a + (rnd(i * 7 + s) - .5)) * 70; ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore(); const fl = 1 - lin(lt, .6, 1); ctx.fillStyle = `rgba(255,255,255,${fl * .7})`; ctx.fillRect(0, 0, W, H); }
  txt(ctx, 'BANG!', W * .3, H * .28, { f: 'Bangers', s: 160 * eob(lin(lt, .1, .4)), fill: C.yel, stroke: '#000', sw: 12 });
};
FX.missiles = (ctx, b, t, lt) => {
  ctx.fillStyle = '#04130c'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(80,255,150,.15)'; ctx.lineWidth = 2; for (let r = 100; r < 1100; r += 120) { ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, 7); ctx.stroke(); }
  const a = t * 1.5; ctx.save(); ctx.translate(W / 2, H / 2); const g = ctx.createConicGradient(a, 0, 0); g.addColorStop(0, 'rgba(80,255,150,.35)'); g.addColorStop(.1, 'rgba(80,255,150,0)'); g.addColorStop(1, 'rgba(80,255,150,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1100, 0, 7); ctx.fill(); ctx.restore();
  [[.15, .8, .55, .35, C.blue], [.85, .8, .45, .35, C.red]].forEach(([x0, y0, x1, y1, c], i) => { const p = cl(lt / 3); const x = mix(x0, x1, p) * W, y = (mix(y0, y1, p) - Math.sin(p * Math.PI) * .25) * H; ctx.strokeStyle = c; ctx.setLineDash([12, 12]); ctx.lineWidth = 4; ctx.beginPath(); for (let s = 0; s <= 30; s++) { const q = p * s / 30; ctx.lineTo(mix(x0, x1, q) * W, (mix(y0, y1, q) - Math.sin(q * Math.PI) * .25) * H); } ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill(); });
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { sub: b.sub, size: 130, cy: H * .5 });
  vign(ctx, .7);
};
FX.snow = (ctx, b, t, lt) => {
  ctx.fillStyle = grad(ctx, 0, H, [[0, '#0b1424'], [1, '#1d2a3c']]); ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0a0f18'; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, H * .72 - Math.abs(Math.sin(x * .004)) * 160 - rnd(x) * 30); ctx.lineTo(W, H); ctx.fill();
  for (let i = 0; i < 260; i++) { const x = (rnd(i) * W + Math.sin(t + i) * 30) % W, y = (rnd(i + 1) * H + t * (40 + 60 * rnd(i + 2))) % H; ctx.fillStyle = `rgba(255,255,255,${.4 + .5 * rnd(i + 3)})`; ctx.beginPath(); ctx.arc(x, y, 1 + 3 * rnd(i + 4), 0, 7); ctx.fill(); }
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 120, cy: H * .4 }); vign(ctx, .7);
};
FX.japan = (ctx, b, t, lt) => {
  ctx.fillStyle = grad(ctx, 0, H, [[0, '#f1e6d6'], [1, '#d8c4a8']]); ctx.fillRect(0, 0, W, H); halftone(ctx, .15);
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(W * .66, H * .42, 280 + Math.sin(t) * 4, 0, 7); ctx.fill();
  // torii
  ctx.fillStyle = '#1a1a1a'; ctx.save(); ctx.translate(W * .66, H * .9); ctx.fillRect(-300, -560, 600, 40); ctx.fillRect(-340, -600, 680, 36); ctx.fillRect(-230, -520, 44, 520); ctx.fillRect(186, -520, 44, 520); ctx.fillRect(-260, -440, 520, 26); ctx.restore();
  ctx.fillStyle = '#1a1a1a'; ctx.fillRect(0, H * .9, W, H * .1);
  for (let i = 0; i < 140; i++) { const x = (rnd(i) * W + t * 20) % W, y = (rnd(i + 1) * H + t * (30 + 40 * rnd(i + 2))) % H; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(x, y, 1.5 + 2.5 * rnd(i + 4), 0, 7); ctx.fill(); }
  if (b.lines) { const p = eo(lin(lt, .1, .6)); ctx.globalAlpha = p; txt(ctx, b.lines[0], W * .26, H * .45, { s: 220, fill: '#111', ls: 20 }); txt(ctx, '日本', W * .26, H * .7, { f: 'serif', s: 120, fill: C.red }); ctx.globalAlpha = 1; }
};
FX.heal = (ctx, b, t, lt) => {
  bgDark(ctx, t, { glow: 'rgba(43,212,107,.18)' }); const weak = b.weak; const val = weak ? mix(1, .28, eo(lin(lt, .3, 2.5))) : (b.lines && b.lines[1] === 'ATIVADO') ? eo(lin(lt, .3, 2)) : mix(1, 0, eo(lin(lt, .3, 1.5)));
  const x = 360, y = 620, w = 1200, h = 90; ctx.fillStyle = '#1a1a1f'; rr(ctx, x, y, w, h, 45); ctx.fill(); const col = val > .6 ? C.green : val > .3 ? C.yel : C.red; rr(ctx, x + 8, y + 8, (w - 16) * val, h - 16, 37); ctx.fillStyle = col; ctx.fill();
  for (let i = 1; i < 10; i++) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(x + w * i / 10, y + 8, 4, h - 16); }
  txt(ctx, Math.round(val * 100) + '%', x + w + 120, y + h / 2, { s: 80, fill: col }); txt(ctx, '✚ FATOR DE CURA', x, y - 60, { f: 'Bebas', s: 56, a: 'left', ls: 6, fill: '#ddd' });
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 120, cy: 330 });
};
FX.metal = (ctx, b, t, lt) => {
  bgDark(ctx, t, { glow: 'rgba(160,100,255,.25)' });
  for (let i = 0; i < 26; i++) { const x = W * rnd(i), y = H * (.25 + .6 * rnd(i + 1)) - Math.sin(t * 2 + i) * 20 * lin(lt, .3, 1); ctx.save(); ctx.translate(x, y); ctx.rotate(t * (rnd(i + 2) - .5) * 2); ctx.fillStyle = metal(ctx, -20, 20); ctx.strokeStyle = '#222'; ctx.lineWidth = 3; if (i % 3) { ctx.fillRect(-30, -10, 60, 20); ctx.strokeRect(-30, -10, 60, 20); } else { ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 120, cy: H * .45 });
};
FX.sentinel = (ctx, b, t, lt) => {
  const er = b.erase ? eio(lin(lt, .5, 3)) : 0;
  ctx.fillStyle = grad(ctx, 0, H, [[0, '#120406'], [1, '#2a0a06']]); ctx.fillRect(0, 0, W, H);
  // cidade
  ctx.fillStyle = '#060304'; for (let i = 0; i < 40; i++) { const x = i * 52, h = 120 + rnd(i) * 360; ctx.fillRect(x, H - h, 46, h); }
  // sentinela: silhueta geométrica gigante
  ctx.save(); ctx.globalAlpha = 1 - er; ctx.translate(W / 2, H * .9); ctx.fillStyle = '#3b1a1c'; ctx.strokeStyle = 'rgba(255,60,40,.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-200, -500); ctx.lineTo(-120, -640); ctx.lineTo(120, -640); ctx.lineTo(200, -500); ctx.lineTo(260, 0); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-110, -640); ctx.lineTo(-90, -820); ctx.lineTo(90, -820); ctx.lineTo(110, -640); ctx.fill(); ctx.stroke();
  const eye = .6 + .4 * Math.sin(t * 6); ctx.fillStyle = `rgba(255,40,30,${eye})`; ctx.fillRect(-70, -760, 50, 16); ctx.fillRect(20, -760, 50, 16);
  // feixe de varredura
  const sw = Math.sin(t * .9) * .5; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, -750, 0, 0); g.addColorStop(0, 'rgba(255,50,30,.5)'); g.addColorStop(1, 'rgba(255,50,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -750); ctx.lineTo(Math.sin(sw) * 1400 - 200, 0); ctx.lineTo(Math.sin(sw) * 1400 + 200, 0); ctx.fill(); ctx.restore();
  // mira
  ctx.save(); ctx.globalAlpha = 1 - er; const mx = W / 2 + Math.sin(t * .9 * 1) * 600, my = H * .8; ctx.strokeStyle = C.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(mx, my, 60, 0, 7); ctx.moveTo(mx - 90, my); ctx.lineTo(mx + 90, my); ctx.moveTo(mx, my - 90); ctx.lineTo(mx, my + 90); ctx.stroke(); txt(ctx, 'GENE X DETECTADO', mx, my - 100, { f: 'Bebas', s: 34, fill: C.red, ls: 3 }); ctx.restore();
  if (er > 0) { ctx.fillStyle = `rgba(255,236,190,${er * .85})`; ctx.fillRect(0, 0, W, H); txt(ctx, 'ESSE FUTURO DEIXA DE EXISTIR', W / 2, H / 2, { s: 110, fill: `rgba(40,20,10,${er})`, max: W - 200 }); }
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 120, cy: 220 });
  vign(ctx, .7);
};
FX.timetravel = (ctx, b, t, lt) => {
  ctx.fillStyle = '#02030a'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, H / 2); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const z = ((i / 26) + lt * .45) % 1; const r = Math.pow(z, 2.2) * 1400; ctx.strokeStyle = `rgba(${i % 2 ? '120,170,255' : '255,196,46'},${z * .7})`; ctx.lineWidth = 2 + z * 6; ctx.beginPath(); ctx.ellipse(0, 0, r, r * .6, 0, 0, 7); ctx.stroke(); }
  for (let i = 0; i < 200; i++) { const a = rnd(i) * 6.283, z = ((rnd(i + 1)) + lt * .8) % 1, r0 = Math.pow(z, 2) * 1300; ctx.strokeStyle = `rgba(255,255,255,${z * .6})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * .6); ctx.lineTo(Math.cos(a) * r0 * 1.15, Math.sin(a) * r0 * .69); ctx.stroke(); }
  ctx.restore(); if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 140, gold: 1 }); vign(ctx, .8);
};
FX.dna = (ctx, b, t, lt) => {
  bgDark(ctx, t, { glow: 'rgba(46,139,255,.25)' }); ctx.save(); ctx.translate(W / 2, 0);
  for (let i = 0; i < 46; i++) { const y = 120 + i * 18.5, a = i * .32 + t * 1.6; const x1 = Math.sin(a) * 260, x2 = Math.sin(a + Math.PI) * 260; const z1 = Math.cos(a), z2 = -z1; ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
    [[x1, z1, C.blue], [x2, z2, C.red]].forEach(([x, z, c]) => { ctx.globalAlpha = .5 + .5 * (z + 1) / 2; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 8 + 5 * z, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1; }
  ctx.restore(); if (b.lines) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-.05); txt(ctx, b.lines[0], 0, 0, { f: 'Bangers', s: 150, fill: C.yel, stroke: '#000', sw: 14 }); ctx.restore(); }
};
FX.pyramid = (ctx, b, t, lt) => {
  ctx.fillStyle = grad(ctx, 0, H, [[0, '#2b1205'], [.55, '#d1631e'], [.62, '#f0a55a'], [1, '#6a3510']]); ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,230,160,.9)'; ctx.beginPath(); ctx.arc(W * .5, H * .58, 120, 0, 7); ctx.fill();
  [[.3, 480], [.62, 380], [.82, 260]].forEach(([x, s]) => { ctx.fillStyle = '#2a1406'; ctx.beginPath(); ctx.moveTo(W * x - s, H * .72); ctx.lineTo(W * x, H * .72 - s * .9); ctx.lineTo(W * x + s, H * .72); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.moveTo(W * x, H * .72 - s * .9); ctx.lineTo(W * x + s, H * .72); ctx.lineTo(W * x + s * .2, H * .72); ctx.fill(); });
  ctx.fillStyle = '#3a1c08'; ctx.fillRect(0, H * .72, W, H);
  for (let i = 0; i < 160; i++) { const x = (rnd(i) * W + t * 200 * (1 + rnd(i + 1))) % W, y = H * .5 + rnd(i + 2) * H * .5; ctx.fillStyle = `rgba(255,200,140,${.2 + .3 * rnd(i + 3)})`; ctx.fillRect(x, y, 6 + 10 * rnd(i), 2); }
  const p = eo(lin(lt, .3, 1.2)); ctx.globalAlpha = p; txt(ctx, 'EGITO ANTIGO', W / 2, 180, { f: 'Bebas', s: 70, ls: 16, fill: '#ffe2b0' }); txt(ctx, 'MILHARES DE ANOS DE SONO', W / 2, 260, { f: 'Bebas', s: 46, ls: 8, fill: 'rgba(255,226,176,.7)' }); ctx.globalAlpha = 1; vign(ctx, .7);
};
FX.road = (ctx, b, t, lt) => {
  const dusk = b.dusk; ctx.fillStyle = grad(ctx, 0, H * .55, dusk ? [[0, '#1a0a14'], [1, '#d4552a']] : [[0, '#3b4a5a'], [1, '#e0b07a']]); ctx.fillRect(0, 0, W, H * .55);
  ctx.fillStyle = dusk ? '#2a1208' : '#7a5a3a'; ctx.fillRect(0, H * .55, W, H);
  ctx.fillStyle = '#242424'; ctx.beginPath(); ctx.moveTo(W / 2 - 30, H * .55); ctx.lineTo(W / 2 + 30, H * .55); ctx.lineTo(W / 2 + 900, H); ctx.lineTo(W / 2 - 900, H); ctx.fill();
  for (let i = 0; i < 12; i++) { const z = ((i / 12) + lt * .6) % 1; const y = H * .55 + Math.pow(z, 2) * H * .45; const w = 4 + z * 30, h = 4 + z * 70; ctx.fillStyle = C.yel; ctx.fillRect(W / 2 - w / 2, y, w, h * .6); }
  for (let i = 0; i < 8; i++) { const z = ((i / 8) + lt * .3) % 1; const x = W / 2 + (i % 2 ? 1 : -1) * (60 + Math.pow(z, 2) * 1100); const y = H * .55 + Math.pow(z, 2) * H * .45; ctx.fillStyle = '#1b1b1b'; ctx.fillRect(x - 3, y - 140 * z - 10, 6 + 6 * z, 140 * z + 10); }
  ctx.fillStyle = dusk ? 'rgba(255,140,60,.3)' : 'rgba(255,220,160,.25)'; ctx.beginPath(); ctx.arc(W / 2, H * .55, 160, Math.PI, 0); ctx.fill();
  txt(ctx, '2029', W / 2, 200, { s: 160, fill: 'rgba(255,255,255,.9)', stroke: '#000', sw: 10 }); txt(ctx, 'FRONTEIRA EUA – MÉXICO', W / 2, 300, { f: 'Bebas', s: 50, ls: 10, fill: '#fff' }); vign(ctx, .75);
};
FX.grave = (ctx, b, t, lt) => {
  ctx.fillStyle = grad(ctx, 0, H, [[0, '#0a1a12'], [.6, '#5b6b45'], [1, '#1b2410']]); ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0d140a'; ctx.beginPath(); ctx.moveTo(0, H); ctx.quadraticCurveTo(W / 2, H * .55, W, H); ctx.fill();
  const p = eo(lin(lt, .2, 2.2)); ctx.save(); ctx.translate(W / 2, H * .62); ctx.rotate(mix(0, Math.PI / 4, p)); ctx.fillStyle = '#2a1c10'; ctx.fillRect(-12, -150, 24, 300); ctx.fillRect(-150, -12, 300, 24); ctx.restore();
  if (p > .9) { ctx.globalAlpha = lin(lt, 2.2, 2.8); txt(ctx, 'A CRUZ VIRA UM X.', W / 2, 200, { s: 100, fill: '#eee', stroke: '#000', sw: 8 }); ctx.globalAlpha = 1; }
  for (let i = 0; i < 80; i++) { const x = (rnd(i) * W + t * 15) % W, y = (rnd(i + 1) * H * .7); ctx.fillStyle = `rgba(255,255,220,${.1 + .2 * Math.sin(t * 2 + i)})`; ctx.fillRect(x, y, 2, 2); } vign(ctx, .8);
};
FX.fire = (ctx, b, t, lt) => {
  ctx.fillStyle = '#100402'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 420; i++) { const life = .8 + rnd(i) * 1.2; const ph = ((t + rnd(i + 3) * life) % life) / life; const x = rnd(i + 7) * W + Math.sin(t * 3 + i) * 20 * ph, y = H + 40 - ph * (300 + 600 * rnd(i + 9)); const c = ph < .3 ? '255,230,150' : ph < .6 ? '255,130,30' : '200,30,10'; ctx.fillStyle = `rgba(${c},${(1 - ph) * .4})`; ctx.beginPath(); ctx.arc(x, y, 10 + 30 * (1 - ph), 0, 7); ctx.fill(); }
  ctx.restore(); if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 170, cy: H * .42, red: 1 }); vign(ctx, .7);
};
FX.space = (ctx, b, t, lt) => {
  ctx.fillStyle = '#01020a'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 300; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 + .7 * rnd(i + 2) * (.6 + .4 * Math.sin(t * 2 + i))})`; ctx.fillRect(rnd(i) * W, rnd(i + 1) * H, 2, 2); }
  const s = mix(.2, 1.6, eio(lin(lt, 0, 5))); ctx.save(); ctx.translate(W * .62, H * .45); ctx.scale(s, s); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 160; i++) { const a = rnd(i) * 6.283 + t * .2 * (rnd(i + 1) - .5), r = 40 + rnd(i + 2) * 320; ctx.fillStyle = `rgba(${i % 3 ? '255,140,40' : '255,60,30'},.08)`; ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r * .6, 60 + 80 * rnd(i + 3), 0, 7); ctx.fill(); } ctx.restore();
  // ônibus espacial estilizado
  ctx.save(); ctx.translate(W * .25 + lt * 20, H * .62); ctx.rotate(-.3); ctx.fillStyle = '#e8e8e8'; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(120, -12); ctx.lineTo(150, 0); ctx.lineTo(120, 12); ctx.lineTo(0, 18); ctx.fill(); ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(80, 0); ctx.lineTo(40, 50); ctx.fill(); ctx.restore();
  txt(ctx, 'MISSÃO ESPACIAL · 1992', W / 2, 150, { f: 'Bebas', s: 60, ls: 12, fill: '#ffd7b0' }); vign(ctx, .6);
};
FX.horror = (ctx, b, t, lt) => {
  ctx.fillStyle = '#050607'; ctx.fillRect(0, 0, W, H); const fl = rnd(Math.floor(t * 9)) > .85 ? .25 : 1;
  ctx.save(); ctx.globalAlpha = fl; ctx.strokeStyle = 'rgba(120,140,150,.35)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { const s = 1 - i * .1; ctx.strokeRect(W / 2 - 900 * s, H / 2 - 520 * s, 1800 * s, 1040 * s); }
  for (let i = 0; i < 5; i++) { const s = 1 - i * .18; ctx.fillStyle = `rgba(200,220,210,${.08 * s})`; ctx.fillRect(W / 2 - 300 * s, H / 2 - 520 * s, 600 * s, 18 * s); } ctx.restore();
  const eye = lin(lt, 1, 2); if (eye > 0) { ctx.fillStyle = `rgba(255,30,20,${eye * (.6 + .4 * Math.sin(t * 5))})`; ctx.beginPath(); ctx.ellipse(W / 2 - 60, H / 2 + 10, 18, 8, 0, 0, 7); ctx.ellipse(W / 2 + 60, H / 2 + 10, 18, 8, 0, 0, 7); ctx.fill(); }
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 130, cy: 220, red: 1 }); vign(ctx, .9);
};
FX.tunnel = (ctx, b, t, lt) => {
  ctx.fillStyle = '#120a03'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 18; i++) { const y0 = H / 2 + (i - 9) * 50; ctx.strokeStyle = i % 4 === 0 ? 'rgba(163,91,255,.6)' : 'rgba(255,150,40,.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, H / 2); for (let x = 0; x <= W; x += 30) { const u = x / W; ctx.lineTo(x, H / 2 + (y0 - H / 2) * Math.pow(u, 1.5) * (1 + .3 * Math.sin(t * 2 + i + u * 6)) * 2); } ctx.stroke();
    const z = ((lt * .4 + rnd(i)) % 1); ctx.fillStyle = 'rgba(255,220,160,.9)'; ctx.beginPath(); ctx.arc(z * W, H / 2 + (y0 - H / 2) * Math.pow(z, 1.5) * 2, 6, 0, 7); ctx.fill(); }
  ctx.restore(); if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { sub: b.sub, size: 200, gold: 1 }); else { txt(ctx, 'LINHAS TEMPORAIS', W / 2, 160, { f: 'Bebas', s: 60, ls: 14, fill: '#ffcf8a' }); } vign(ctx, .75);
};
FX.variants = (ctx, b, t, lt) => {
  bgDark(ctx, t, { glow: 'rgba(255,196,46,.2)' }); const cols = 6, rows = 3; let k = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { k++; const p = eob(lin(lt, .1 + k * .06, .4 + k * .06)); if (p <= 0) continue; const x = 200 + c * 260, y = 240 + r * 225; ctx.save(); ctx.translate(x + 110, y + 100); ctx.scale(p, p); ctx.fillStyle = k % 2 ? C.yel : '#1d4fa8'; ctx.fillRect(-110, -100, 220, 200); ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.strokeRect(-110, -100, 220, 200); txt(ctx, 'W', 0, -14, { s: 110, fill: k % 2 ? '#1d4fa8' : C.yel, stroke: '#000', sw: 6 }); txt(ctx, 'VARIANTE ' + String(k).padStart(2, '0'), 0, 70, { f: 'Bebas', s: 30, fill: '#111' }); ctx.restore();
    if (k === 14 && lt > 2) { ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.strokeRect(x - 10, y - 10, 240, 220); } }
  txt(ctx, 'PROCURA-SE: UM NOVO LOGAN', W / 2, 180, { f: 'Bangers', s: 76, fill: '#fff', stroke: '#000', sw: 10, ls: 3 });
};
FX.void = (ctx, b, t, lt) => {
  ctx.fillStyle = grad(ctx, 0, H, b.red ? [[0, '#1a0505'], [.6, '#6a2a1a'], [1, '#2a1208']] : [[0, '#1c1a18'], [.6, '#8a7458'], [1, '#3a2c1c']]); ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.moveTo(0, H * .7); for (let x = 0; x <= W; x += 80) ctx.lineTo(x, H * .7 - rnd(x) * 40); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  for (let i = 0; i < 14; i++) { const x = rnd(i) * W, y = H * .2 + rnd(i + 1) * H * .5 + Math.sin(t + i) * 15; ctx.save(); ctx.translate(x, y); ctx.rotate(t * .1 * (rnd(i + 2) - .5) + i); ctx.fillStyle = 'rgba(30,24,18,.8)'; ctx.fillRect(-40 - 60 * rnd(i + 3), -12, 80 + 120 * rnd(i + 3), 24 + 30 * rnd(i + 4)); ctx.restore(); }
  for (let i = 0; i < 200; i++) { const x = (rnd(i) * W + t * 80) % W, y = H * .4 + rnd(i + 1) * H * .6; ctx.fillStyle = 'rgba(230,200,160,.25)'; ctx.fillRect(x, y, 8, 2); }
  if (b.lines) bigLines(ctx, b.lines, t, { vstart: b.start + .1 }, { size: 220, cy: H * .42 }); else txt(ctx, 'CASSANDRA NOVA GOVERNA O VAZIO', W / 2, 160, { f: 'Bebas', s: 64, ls: 8, fill: '#ffd0c0' }); vign(ctx, .8);
};
FX.fourth = (ctx, b, t, lt) => {
  ctx.fillStyle = '#b5121b'; ctx.fillRect(0, 0, W, H); halftone(ctx, .5); speed(ctx, t, .5);
  // vidro rachando (a 4ª parede)
  const p = lin(lt, .2, .5); ctx.save(); ctx.translate(W * .68, H * .42); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 3;
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + rnd(i); ctx.beginPath(); ctx.moveTo(0, 0); let x = 0, y = 0; const n = Math.floor(6 * p); for (let s = 0; s < n; s++) { x += Math.cos(a + (rnd(i * 9 + s) - .5) * .6) * 90; y += Math.sin(a + (rnd(i * 9 + s) - .5) * .6) * 90; ctx.lineTo(x, y); } ctx.stroke(); }
  for (let r = 1; r <= 3; r++) { ctx.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * 6.283; ctx.lineTo(Math.cos(a) * r * 110 * p * (1 + .2 * rnd(i + r)), Math.sin(a) * r * 110 * p * (1 + .2 * rnd(i + r))); } ctx.stroke(); } ctx.restore();
  const k = eob(lin(lt, .3, .7)); ctx.save(); ctx.translate(W * .36, H * .46); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, 0, 540, 250, 0, 0, 7); ctx.moveTo(240, 200); ctx.lineTo(420, 360); ctx.lineTo(330, 170); ctx.fill(); ctx.stroke();
  (b.lines || []).forEach((l, i, a) => txt(ctx, l, 0, (i - (a.length - 1) / 2) * 130, { f: 'Bangers', s: 120, fill: '#111', max: 900 })); ctx.restore();
  txt(ctx, 'QUEBRANDO A 4ª PAREDE', W / 2, 105, { f: 'Bebas', s: 44, ls: 10, fill: 'rgba(255,255,255,.85)' });
};
FX.collide = (ctx, b, t, lt) => {
  ctx.fillStyle = '#040408'; ctx.fillRect(0, 0, W, H); const p = eio(lin(lt, .2, 2.4)); const cols = [['VINGADORES', C.red], ['QUARTETO FANTÁSTICO', C.blue], ['X-MEN', C.yel]];
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; cols.forEach(([s, c], i) => { const a = i / 3 * 6.283 - Math.PI / 2; const d = mix(520, 140, p); const x = W / 2 + Math.cos(a) * d, y = H / 2 + 40 + Math.sin(a) * d * .8; const g = ctx.createRadialGradient(x, y, 0, x, y, 330); g.addColorStop(0, c + 'cc'); g.addColorStop(.7, c + '33'); g.addColorStop(1, c + '00'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 330, 0, 7); ctx.fill(); }); ctx.restore();
  cols.forEach(([s, c], i) => { const a = i / 3 * 6.283 - Math.PI / 2; const d = mix(520, 140, p) + 260; txt(ctx, s, W / 2 + Math.cos(a) * d * 1.1, H / 2 + 40 + Math.sin(a) * d * .8, { f: 'Bangers', s: 64, fill: '#fff', stroke: '#000', sw: 8, ls: 2 }); });
  const fl = lin(lt, 2.3, 2.7); if (fl > 0 && fl < 1) { ctx.fillStyle = `rgba(255,255,255,${Math.sin(fl * Math.PI) * .7})`; ctx.fillRect(0, 0, W, H); }
  if (b.lines) { ctx.globalAlpha = lin(lt, 2.4, 2.8); txt(ctx, b.lines[0], W / 2, H / 2 + 40, { s: 160, fill: '#fff', stroke: '#000', sw: 12 }); ctx.globalAlpha = 1; }
  sparks(ctx, lt, 70, 'rgba(255,255,255,1)', 23, W / 2, H / 2, 1);
};
R.fx = (ctx, b, t) => { const f = FX[b.fx]; if (!f) { bgDark(ctx, t); return; } f(ctx, b, t, t - b.start); };

// ───────── transições
const TR = .42;
function trType(b) { if (['part', 'film'].includes(b.k)) return 'ink'; if (b.k === 'img' || b.k === 'montage') return 'zoom'; if (b.k === 'clock' || b.fx === 'timetravel' || b.fx === 'glitch') return 'glitch'; if (b.k === 'outro' || b.k === 'title') return 'flash'; return ['whip', 'push', 'flash', 'whip'][b.i % 4]; }
const BA = mk(), BB = mk(); const ca = BA.getContext('2d'), cb = BB.getContext('2d');
function renderBlock(ctx, b, t) { ctx.save(); (R[b.k] || bgDark)(ctx, b, t); ctx.restore(); }
function composite(ctx, k, p, t) {
  const e = eio(p);
  if (k === 'flash') { ctx.globalAlpha = 1; ctx.drawImage(p < .5 ? BA : BB, 0, 0); ctx.fillStyle = `rgba(255,255,255,${Math.sin(p * Math.PI) * .85})`; ctx.fillRect(0, 0, W, H); }
  else if (k === 'whip') { const dx = e * W; for (let s = 0; s < 4; s++) { ctx.globalAlpha = s ? .25 : 1; ctx.drawImage(BA, -dx - s * 40 * Math.sin(p * Math.PI), 0); ctx.drawImage(BB, W - dx - s * 40 * Math.sin(p * Math.PI), 0); } ctx.globalAlpha = 1; }
  else if (k === 'push') { ctx.drawImage(BA, 0, -e * H * .3); ctx.globalAlpha = 1; ctx.save(); ctx.beginPath(); ctx.rect(0, H * (1 - e), W, H); ctx.clip(); ctx.drawImage(BB, 0, 0); ctx.restore(); ctx.fillStyle = C.red; ctx.fillRect(0, H * (1 - e) - 14, W, 14); }
  else if (k === 'zoom') { ctx.save(); ctx.globalAlpha = 1; const s = 1 + e * .4; ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.drawImage(BA, -W / 2, -H / 2); ctx.restore(); ctx.save(); ctx.globalAlpha = e; const s2 = 1.25 - .25 * e; ctx.translate(W / 2, H / 2); ctx.scale(s2, s2); ctx.drawImage(BB, -W / 2, -H / 2); ctx.restore(); ctx.globalAlpha = 1; }
  else if (k === 'glitch') { ctx.drawImage(p < .5 ? BA : BB, 0, 0); for (let i = 0; i < 18; i++) { const y = rnd(i + Math.floor(t * 30)) * H, h = 10 + rnd(i * 3) * 80; ctx.drawImage(rnd(i + 9) > .5 ? BA : BB, 0, y, W, h, (rnd(i * 5 + Math.floor(t * 30)) - .5) * 160 * Math.sin(p * Math.PI), y, W, h); } ctx.fillStyle = `rgba(227,25,31,${.2 * Math.sin(p * Math.PI)})`; ctx.fillRect(0, 0, W, H); }
  else if (k === 'ink') { ctx.drawImage(BA, 0, 0); ctx.save(); ctx.beginPath(); const x = mix(-600, W + 300, e); ctx.moveTo(x - 300, 0); ctx.lineTo(x + 300, 0); ctx.lineTo(x - 300, H); ctx.lineTo(x - 900, H); ctx.lineTo(-10, H); ctx.lineTo(-10, 0); ctx.closePath(); ctx.clip(); ctx.drawImage(BB, 0, 0); ctx.restore(); ctx.save(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(x - 300, 0); ctx.lineTo(x + 300, 0); ctx.lineTo(x - 300, H); ctx.lineTo(x - 900, H); ctx.closePath(); ctx.globalAlpha = Math.sin(p * Math.PI) * .95 + .05; ctx.fill(); ctx.restore(); }
}

// ───────── HUD, legendas
let lastFilm = 0;
function hudFilm(t) { let f = 0; for (const h of TL.hud) if (h.t <= t + .001) f = h.film; return f; }
function drawHUD(ctx, b, t) {
  const noHud = ['intro', 'part', 'film', 'title', 'outro', 'clock', 'map'].includes(b.k); const fn = hudFilm(t);
  // trilha dos 14 filmes no topo
  if (!['intro', 'outro'].includes(b.k)) { for (let i = 1; i <= 14; i++) { const f = TL.films[i]; const w = W / 14; ctx.fillStyle = i <= fn || (fn === 0 && i <= lastFilm) ? LCOL[f.line] : 'rgba(255,255,255,.12)'; ctx.globalAlpha = i === fn ? 1 : .7; ctx.fillRect((i - 1) * w + 1, 0, w - 2, i === fn ? 8 : 5); } ctx.globalAlpha = 1; }
  if (fn) lastFilm = fn;
  if (noHud || !fn) return;
  const f = TL.films[fn]; const col = LCOL[f.line];
  ctx.save(); ctx.font = font('Bebas', 34); const label = `FILME ${String(fn).padStart(2, '0')}/14  ·  ${f.t} (${f.y})`; let w = ctx.measureText(label).width + 60; if (w > 900) w = 900;
  ctx.fillStyle = 'rgba(8,8,10,.78)'; ctx.fillRect(30, 30, w, 58); ctx.fillStyle = col; ctx.fillRect(30, 30, 10, 58); txt(ctx, label, 58, 61, { f: 'Bebas', s: 34, a: 'left', ls: 2, max: w - 40 });
  ctx.fillStyle = 'rgba(8,8,10,.78)'; ctx.font = font('Bebas', 26); const l2 = LLAB[f.line]; const w2 = ctx.measureText(l2).width + 70; ctx.fillRect(30, 92, w2, 38); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(50, 111, 8, 0, 7); ctx.fill(); txt(ctx, l2, 66, 112, { f: 'Bebas', s: 26, a: 'left', ls: 3, fill: col });
  // relógio cronológico (mini)
  const s = f.story; ctx.font = font('Anton', 40); const w3 = Math.max(220, ctx.measureText(s).width + 60); ctx.fillStyle = 'rgba(8,8,10,.78)'; ctx.fillRect(W - 30 - w3, 30, w3, 100); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(W - 30 - w3, 30, w3, 100);
  txt(ctx, '⏱ ANO DA HISTÓRIA', W - 30 - w3 / 2, 54, { f: 'Bebas', s: 24, ls: 3, fill: '#aaa' }); txt(ctx, s, W - 30 - w3 / 2, 96, { s: 40, fill: '#fff', max: w3 - 20 });
  ctx.restore();
}
function drawWatermark(ctx, b) { if (['intro', 'outro'].includes(b.k)) return; ctx.save(); ctx.globalAlpha = .8; ctx.beginPath(); ctx.arc(W - 70, H - 70, 42, 0, 7); ctx.clip(); ctx.drawImage(IMG.perfil, W - 112, H - 112, 84, 84); ctx.restore(); ctx.strokeStyle = 'rgba(227,25,31,.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(W - 70, H - 70, 42, 0, 7); ctx.stroke(); }
let subIdx = 0;
function drawSubs(ctx, t) {
  const S = TL.subs; let lo = 0, hi = S.length - 1, k = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (S[m].a <= t) { k = m; lo = m + 1; } else hi = m - 1; }
  if (k < 0) return; const s = S[k]; if (t > s.b + .15) return;
  const p = lin(t, s.a, s.a + .12); ctx.save(); ctx.font = font('Inter', 44); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '0px';
  const words = s.txt.split(' '); const lines = []; let c = ''; for (const w of words) { if (ctx.measureText(c + ' ' + w).width > 1500 && c) { lines.push(c); c = w; } else c = (c + ' ' + w).trim(); } lines.push(c);
  const y0 = 975 - (lines.length - 1) * 56; ctx.globalAlpha = p; ctx.font = '800 46px Inter';
  lines.forEach((l, i) => { const y = y0 + i * 56 + (1 - p) * 8; ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(0,0,0,.92)'; ctx.strokeText(l, W / 2, y); ctx.fillStyle = '#fff'; ctx.fillText(l, W / 2, y); });
  ctx.restore();
}

// ───────── quadro
let bi = 0;
function blockAt(t) { const B = TL.blocks; if (t < B[bi].start) bi = 0; while (bi < B.length - 1 && B[bi + 1].start <= t) bi++; return bi; }
function draw(t) {
  const i = blockAt(t); const b = TL.blocks[i]; const prev = TL.blocks[i - 1]; const lt = t - b.start;
  X.save(); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over';
  if (prev && lt < TR && b.k !== 'intro') { ca.clearRect(0, 0, W, H); cb.clearRect(0, 0, W, H); renderBlock(ca, prev, t); renderBlock(cb, b, t); composite(X, trType(b), lt / TR, t); }
  else renderBlock(X, b, t);
  X.restore(); X.save(); drawHUD(X, b, t); drawWatermark(X, b); drawSubs(X, t); X.restore();
}
window.draw = draw;
window.grab = (t, f, q = .92) => { draw(t); return cv.toDataURL('image/jpeg', q); };
(async () => {
  await Promise.all(NAMES.map(load));
  await Promise.all(['Anton', 'Bangers', 'Marker', 'Bebas', 'Sedgwick'].map(f => document.fonts.load(`40px ${f}`, 'ÁÉÍÓÚÃÕÇ áéíóúãõç')));
  await document.fonts.load('800 40px Inter'); await document.fonts.load('40px Inter');
  prep(); draw(0); window.ready = true;
})();
