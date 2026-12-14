// Short vertical 1080×1920 — "The Game Awards 2026". window.grab(t) → JPEG.
const W = 1080, H = 1920;
{ const P = CanvasRenderingContext2D.prototype; if (!P._safe) { P._safe = 1; const e = P.ellipse, a = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...r); }; P.arc = function (x, y, r, ...o) { return a.call(this, x, y, Math.max(0, r), ...o); }; } }
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS; const OFF = 0.3; // voz começa em OFF
export const TOTAL = 54.6;
window.TOTAL = TOTAL;
const C = { red: '#E3191F', red2: '#9E0E13', blue: '#2E8BFF', yel: '#FFC42E', pur: '#A35BFF', green: '#2BD46B', white: '#F5F3EE', ink: '#111' };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - cl(x), 3);
const eio = x => (x = cl(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eob = x => { x = cl(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const mix = (a, b, x) => a + (b - a) * x;
const rnd = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const font = (f, s) => `${s}px ${f}`;
function mk(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function txt(ctx, s, x, y, o = {}) {
  ctx.save(); const f = o.f || 'Anton'; let sz = o.s || 80; ctx.font = font(f, sz); ctx.textAlign = o.a || 'center'; ctx.textBaseline = 'middle';
  if (o.ls) ctx.letterSpacing = o.ls + 'px';
  if (o.max) while (ctx.measureText(s).width > o.max && sz > 10) { sz -= 2; ctx.font = font(f, sz); }
  if (o.shadow) { ctx.fillStyle = o.shadow; ctx.fillText(s, x + (o.sx ?? 8), y + (o.sy ?? 8)); }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.sw || 12; ctx.strokeStyle = o.stroke; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.fill || C.white; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w;
}
// palavra → tempo
const wt = i => WORDS[i].start + OFF;
const nrm = s => s.toLowerCase().replace(/[^0-9a-zà-ú-]/g, '');
const findW = (s, after = 0) => { const k = nrm(s); for (let i = 0; i < WORDS.length; i++) if (WORDS[i].start >= after && nrm(WORDS[i].text).startsWith(k)) return wt(i); console.error('palavra não achada', s); return 0; };

// ───────── texturas
let HALF, HALFW, IMG = {};
function prep() {
  HALF = mk(22, 22); { const g = HALF.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(5.5, 5.5, 3.6, 0, 7); g.arc(16.5, 16.5, 3.6, 0, 7); g.fill(); }
  HALFW = mk(26, 26); { const g = HALFW.getContext('2d'); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(6.5, 6.5, 3, 0, 7); g.arc(19.5, 19.5, 3, 0, 7); g.fill(); }
}
function halftone(ctx, a = .5, light) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = ctx.createPattern(light ? HALFW : HALF, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); }
function burst(ctx, cx, cy, c1, c2, t, n = 28, rot = .05) { // fundo de raios (quadrinhos)
  ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * rot); ctx.fillStyle = c2;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 2600, Math.sin(a) * 2600); ctx.lineTo(Math.cos(a + Math.PI / n) * 2600, Math.sin(a + Math.PI / n) * 2600); ctx.fill(); }
  ctx.restore();
}
function radial(ctx, cx, cy, r, c0, c1) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function vign(ctx, a = .6) { const g = ctx.createRadialGradient(W / 2, H * .45, 300, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function speedLines(ctx, cx, cy, t, a = .5, col = '255,255,255') { ctx.save(); ctx.translate(cx, cy); for (let i = 0; i < 70; i++) { const an = rnd(i) * 6.283 + t * .02, r0 = 380 + rnd(i + 5) * 260 + ((t * 900 + rnd(i) * 900) % 500); ctx.strokeStyle = `rgba(${col},${a * (.3 + rnd(i + 2) * .7)})`; ctx.lineWidth = 3 + rnd(i + 3) * 6; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(Math.cos(an) * (r0 + 160 + rnd(i) * 200), Math.sin(an) * (r0 + 160 + rnd(i) * 200)); ctx.stroke(); } ctx.restore(); }
function sparks(ctx, t, t0, cx, cy, n = 26, col = '255,220,120') { const lt = t - t0; if (lt < 0 || lt > 1.2) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const a = rnd(i) * 6.283, v = 300 + rnd(i + 9) * 900, x = cx + Math.cos(a) * v * lt, y = cy + Math.sin(a) * v * lt + 900 * lt * lt; ctx.strokeStyle = `rgba(${col},${1 - lt / 1.2})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(a) * 30, y - Math.sin(a) * 30); ctx.stroke(); } ctx.restore(); }
function sfxText(ctx, s, x, y, t, t0, o = {}) { // onomatopeia de quadrinhos
  const p = lin(t, t0, t0 + .18); if (p <= 0 || t > t0 + (o.dur || 1.3)) return; const out = lin(t, t0 + (o.dur || 1.3) - .25, t0 + (o.dur || 1.3));
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.12); const sc = mix(2.2, 1, eob(p)) * (1 - out * .3); ctx.scale(sc, sc); ctx.globalAlpha = 1 - out;
  txt(ctx, s, 0, 0, { f: 'Bangers', s: o.s || 150, fill: o.fill || C.yel, stroke: '#000', sw: 16, shadow: o.shadow || C.red, sx: 10, sy: 10, ls: 4 }); ctx.restore();
}
function tag(ctx, s, x, y, p, col = C.yel, rot = -.04, sz = 56) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = eob(p); ctx.scale(sc, sc); ctx.font = font('Bangers', sz); ctx.letterSpacing = '2px'; const w = ctx.measureText(s).width + 50, h = sz * 1.35;
  ctx.fillStyle = '#000'; ctx.fillRect(-w / 2 + 9, -h / 2 + 9, w, h); ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.lineWidth = 6; ctx.strokeStyle = '#000'; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.fillStyle = '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 4); ctx.restore(); }
function char(ctx, id, x, y, s, o) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); const r = drawChar(ctx, id, o); ctx.restore(); return r; }
function shadowE(ctx, x, y, w) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * .16, 0, 0, 7); ctx.fill(); ctx.restore(); }
const pop = (t, t0, d = .35) => eob(lin(t, t0, t0 + d));
const wave = (t, a = 1, f = 2) => Math.sin(t * f) * a;

// ───────── mídia real (trailers do Steam + arte oficial da Rockstar), carregada sob demanda
const NF = { h1: 48, h2: 48, h3: 48, h4: 48, n1: 57, n2: 57, n3: 57, n4: 57, m1: 36, m2: 54, b1: 66, b2: 66, b3: 72, w1: 51, w2: 51, w3: 51, w4: 48, i1: 57, a1: 66 };
const CACHE = new Map(), NEED = new Set(); let FRAME = 0;
function get(url) { const c = CACHE.get(url); if (c && c.img) { c.last = FRAME; return c.img; } NEED.add(url); return c && c.prev ? c.prev : null; }
function load(url) { return new Promise(r => { const i = new Image(); i.onload = () => { CACHE.set(url, { img: i, last: FRAME }); r(); }; i.onerror = () => { console.error('falhou', url); r(); }; i.src = url; }); }
function evict() { FRAME++; for (const [k, v] of CACHE) if (FRAME - v.last > 40) CACHE.delete(k); }
const clip = (id, lt) => get(`build/clips/${id}/${String(1 + cl(Math.floor(lt * 30), 0, NF[id] - 1)).padStart(4, '0')}.jpg`);
const pic = id => get(`build/img/${id}.jpg`);
const SM = mk(54, 96), sm = SM.getContext('2d');
function cover(ctx, img, x, y, w, h, z = 1, fx = .5, fy = .5) { if (!img) return; const s = Math.max(w / img.width, h / img.height) * z; const dw = img.width * s, dh = img.height * s; ctx.drawImage(img, x + (w - dw) * fx, y + (h - dh) * fy, dw, dh); }
function blurBg(ctx, img, dark = .45) { if (!img) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); return; } sm.clearRect(0, 0, 54, 96); cover(sm, img, 0, 0, 54, 96, 1.1); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(SM, 0, 0, W, H); ctx.fillStyle = `rgba(0,0,0,${dark})`; ctx.fillRect(0, 0, W, H); }
// cartão 16:9 grande no meio, com fundo desfocado do mesmo quadro
function card(ctx, img, lt, o = {}) { blurBg(ctx, img, o.dark ?? .45); if (!img) return; const cy = o.y ?? 860, w = W * (o.wz ?? 1.12), h = w * 9 / 16, z = 1 + lt * (o.kb ?? .03);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 40; ctx.fillStyle = '#000'; ctx.fillRect((W - w) / 2, cy - h / 2, w, h); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect((W - w) / 2, cy - h / 2, w, h); ctx.clip(); cover(ctx, img, (W - w) / 2, cy - h / 2, w, h, z, o.fx ?? .5, o.fy ?? .5); ctx.restore();
  ctx.fillStyle = o.edge || '#fff'; ctx.fillRect(0, cy - h / 2 - 6, W, 6); ctx.fillRect(0, cy + h / 2, W, 6); }
// tela cheia (recorte vertical) com zoom lento
function full(ctx, img, lt, o = {}) { if (!img) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); return; } cover(ctx, img, 0, 0, W, H, (o.z ?? 1) + lt * (o.kb ?? .03), o.fx ?? .5, o.fy ?? .5); }
// sequência de cortes: [[id, t0], ...] — cada clipe roda do início no seu t0
function seq(list, t) { let k = 0; for (let i = 0; i < list.length; i++) if (t >= list[i][1]) k = i; const [id, t0] = list[k]; return { id, lt: t - t0, k, img: clip(id, t - t0) }; }
function grad(ctx, y0, y1, a0, a1) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(0,0,0,${a0})`); g.addColorStop(1, `rgba(0,0,0,${a1})`); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); }
const GOLD = '#f2c14e';
function trophy(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = GOLD; ctx.shadowBlur = 40; const g = ctx.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, '#fff1b8'); g.addColorStop(.5, GOLD); g.addColorStop(.51, '#b8861b'); g.addColorStop(1, '#8a6210'); ctx.fillStyle = g; ctx.strokeStyle = '#000'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-90, -160); ctx.lineTo(90, -160); ctx.quadraticCurveTo(90, -20, 0, 10); ctx.quadraticCurveTo(-90, -20, -90, -160); ctx.fill(); ctx.stroke();
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 95, -110, 40, k < 0 ? Math.PI * .5 : -Math.PI * .5, k < 0 ? Math.PI * 1.5 : Math.PI * .5, k > 0); ctx.lineWidth = 16; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = GOLD; ctx.stroke(); }
  ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.fillRect(-16, 10, 32, 70); ctx.strokeRect(-16, 10, 32, 70); ctx.fillRect(-70, 80, 140, 36); ctx.strokeRect(-70, 80, 140, 36); ctx.restore(); }
function stamp(ctx, s, x, y, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.06); ctx.scale(mix(1.8, 1, eob(p)), mix(1.8, 1, eob(p))); ctx.globalAlpha = cl(p * 3); ctx.font = font(o.f || 'Anton', o.s || 110); const w = ctx.measureText(s).width + 60, h = (o.s || 110) * 1.25;
  ctx.fillStyle = o.bg || C.red; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.lineWidth = 8; ctx.strokeStyle = o.line || '#fff'; ctx.strokeRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20); txt(ctx, s, 0, 6, { f: o.f || 'Anton', s: o.s || 110, fill: o.fill || '#fff' }); ctx.restore(); }
function lower(ctx, a, b, y, p, col = GOLD) { if (p <= 0) return; ctx.save(); const x = mix(-900, 0, eo(p)); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.82)'; ctx.fillRect(0, -70, 900, b ? 150 : 100); ctx.fillStyle = col; ctx.fillRect(0, -70, 16, b ? 150 : 100); txt(ctx, a, 50, -20, { f: 'Anton', s: 72, fill: '#fff', a: 'left', max: 820 }); if (b) txt(ctx, b, 50, 48, { f: 'Bebas', s: 48, fill: col, a: 'left', ls: 3, max: 820 }); ctx.restore(); }
function counter(ctx, n, x, y, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const sc = mix(1.6, 1, eob(p)); ctx.scale(sc, sc); txt(ctx, n, 0, 0, { f: 'Anton', s: o.s || 300, fill: o.fill || GOLD, stroke: '#000', sw: 20, shadow: '#000', sx: 12, sy: 12 }); if (o.sub) txt(ctx, o.sub, 0, (o.s || 300) * .62, { f: 'Bebas', s: o.ss || 70, fill: '#fff', stroke: '#000', sw: 8, ls: 8 }); ctx.restore(); }
function flash(ctx, t, t0, d = .15) { const f = 1 - lin(t, t0, t0 + d); if (f > 0 && t >= t0) { ctx.fillStyle = `rgba(255,255,255,${f * .7})`; ctx.fillRect(0, 0, W, H); } }

const T = { gta: findW('GTA'), dez: findW('Com', 14), lucia: findW('E', 20.3), mina: findW('O', 25), an: findW('Mas', 27), wit: findW('The', 33.5), inj: findW('Teve'), aud: findW('E', 42.6), cta: findW('GTA', 49) };
const SC = [];
// 1) Gancho — cortes rápidos dos anúncios + troféu
SC.push({ t0: 0, t1: T.gta, draw(ctx, t) {
  const tV = findW('vencedor…'); const s = seq([['h1', 0], ['h2', .85], ['h3', 1.7], ['h4', 2.55]], t);
  if (t < tV - .1) { full(ctx, s.img, s.lt, { z: 1.0, kb: .08 }); flash(ctx, t, [0, .85, 1.7, 2.55][s.k], .12); grad(ctx, 0, 700, .85, 0); grad(ctx, 1200, H, 0, .85);
    ctx.save(); ctx.translate(W / 2, 330); const p = pop(t, .05, .4); ctx.scale(p, p); txt(ctx, 'THE GAME', 0, -95, { f: 'Anton', s: 150, fill: '#fff', stroke: '#000', sw: 14, ls: 8 }); txt(ctx, 'AWARDS 2026', 0, 75, { f: 'Anton', s: 150, fill: GOLD, stroke: '#000', sw: 14, ls: 4, max: 1000 }); ctx.restore();
    stamp(ctx, 'QUEBROU RECORDES', W / 2, 620, lin(t, findW('quebrou') - .05, findW('quebrou') + .25), { s: 80 }); }
  else { ctx.fillStyle = '#050505'; ctx.fillRect(0, 0, W, H); radial(ctx, W / 2, 820, 800, 'rgba(242,193,78,.35)', 'rgba(0,0,0,0)'); const lt = t - tV;
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + t * .3; ctx.save(); ctx.translate(W / 2, 820); ctx.rotate(a); ctx.fillStyle = 'rgba(242,193,78,.08)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1400, -60); ctx.lineTo(1400, 60); ctx.fill(); ctx.restore(); }
    trophy(ctx, W / 2, 900, 1.6 * eob(lin(t, tV - .1, tV + .4)), t); txt(ctx, '?', W / 2 + 230, 600, { f: 'Bangers', s: 260 * pop(t, findW('imagina.') - .1, .3), fill: '#fff', stroke: '#000', sw: 14 });
    txt(ctx, 'JOGO DO ANO', W / 2, 330, { f: 'Anton', s: 130 * pop(t, tV, .35), fill: '#fff', stroke: '#000', sw: 14 }); }
} });
// 2) GTA 6 — Jogo do Ano, 8 de 9
SC.push({ t0: T.gta, t1: T.dez, draw(ctx, t) {
  const tJ = findW('Jogo'), tO = findW('oito'), tN = findW('nove'), tZ = findW('Só'); const lt = t - T.gta;
  const im = t < tO - .2 ? 'g036' : (t < tZ - .1 ? 'g040' : 'g020'); const t0 = t < tO - .2 ? T.gta : (t < tZ - .1 ? tO - .2 : tZ - .1);
  if (im === 'g036') full(ctx, pic(im), t - t0, { z: 1.0, kb: .05, fy: .3 }); else card(ctx, pic(im), t - t0, { y: 900, kb: .05 });
  flash(ctx, t, T.gta, .25); flash(ctx, t, tO - .2); flash(ctx, t, tZ - .1);
  grad(ctx, 0, 520, .85, 0); grad(ctx, 1250, H, 0, .9);
  if (t < tO - .2) { stamp(ctx, 'JOGO DO ANO', W / 2, 1180, lin(t, tJ - .05, tJ + .25), { bg: GOLD, fill: '#111', line: '#111', s: 110 }); trophy(ctx, 170, 1010, .55 * pop(t, tJ, .4), t); }
  else if (t < tZ - .1) { counter(ctx, '8', W / 2 - 170, 300, pop(t, tO - .05, .35), { s: 240, sub: 'PRÊMIOS' }); counter(ctx, '9', W / 2 + 230, 300, pop(t, tN - .05, .35), { s: 240, fill: '#fff', sub: 'INDICAÇÕES', ss: 56 }); txt(ctx, '/', W / 2 + 30, 300, { f: 'Anton', s: 200 * pop(t, tN - .05, .3), fill: '#fff', stroke: '#000', sw: 12 }); }
  else { txt(ctx, 'SÓ PERDEU 1:', W / 2, 230, { f: 'Anton', s: 100 * pop(t, tZ - .05, .35), fill: '#fff', stroke: '#000', sw: 12 }); lower(ctx, 'DIREÇÃO DE ARTE', 'FOI PARA ZELDA: OCARINA OF TIME', 1280, lin(t, findW('Direção') - .1, findW('Direção') + .35)); }
} });
// 3) 10 troféus — recorde
SC.push({ t0: T.dez, t1: T.lucia, draw(ctx, t) {
  const tD = findW('dez'), tM = findW('Mais'), tR = findW('recorde!', 19); const lt = t - T.dez;
  const list = [['g041', T.dez], ['g031', tD + .6], ['g043', tM - .2], ['g017', tR - .2]]; let k = 0; for (let i = 0; i < list.length; i++) if (t >= list[i][1]) k = i;
  full(ctx, pic(list[k][0]), t - list[k][1], { z: 1.0, kb: .06, fx: .5, fy: .4 }); flash(ctx, t, list[k][1], .12);
  grad(ctx, 0, 900, .9, 0); grad(ctx, 1250, H, 0, .9);
  const n = Math.round(mix(0, 10, eo(lin(t, tD - .1, tD + .9)))); counter(ctx, String(n), W / 2, 330, pop(t, tD - .15, .3), { s: 330, sub: 'TROFÉUS NO TOTAL' });
  if (t > tM - .3) lower(ctx, '+2 DE "MAIS AGUARDADO"', '2024 E 2025', 760, lin(t, tM - .3, tM + .1));
  stamp(ctx, 'RECORDE!', W / 2, 1180, lin(t, tR - .05, tR + .25), { s: 130 });
} });
// 4) Manni Perez / Lucia — Melhor Atuação
SC.push({ t0: T.lucia, t1: T.mina, draw(ctx, t) {
  const tM = findW('Melhor', 22), tA = findW('aplaudida'); const lt = t - T.lucia;
  const im = t < tA - .2 ? 'g007' : 'g009'; full(ctx, pic(im), t - (t < tA - .2 ? T.lucia : tA - .2), { z: 1.0, kb: .05, fx: .5 }); flash(ctx, t, tA - .2);
  grad(ctx, 0, 600, .8, 0); grad(ctx, 1150, H, 0, .9);
  lower(ctx, 'MANNI L. PEREZ', 'É A LUCIA EM GTA 6', 1200, lin(t, T.lucia + .05, T.lucia + .45), '#ff5ad1');
  stamp(ctx, 'MELHOR ATUAÇÃO', W / 2, 260, lin(t, tM - .05, tM + .25), { bg: GOLD, fill: '#111', line: '#111', s: 100 });
  if (t > tA - .2) { tag(ctx, 'APLAUDIDA DE PÉ', W / 2, 440, pop(t, tA - .1, .35), '#fff', .03, 60); }
} });
// 5) Melhor Indie — Mina the Hollower
SC.push({ t0: T.mina, t1: T.an, draw(ctx, t) {
  const s = seq([['m1', T.mina], ['m2', T.mina + 1.1]], t); card(ctx, s.img, s.lt, { y: 880, kb: .02, edge: '#ff4fa3' }); flash(ctx, t, T.mina + 1.1, .12);
  stamp(ctx, 'MELHOR INDIE', W / 2, 330, lin(t, findW('Indie') - .1, findW('Indie') + .2), { bg: '#ff4fa3', s: 110 });
  lower(ctx, 'MINA THE HOLLOWER', 'YACHT CLUB GAMES', 1290, lin(t, findW('Mina') - .1, findW('Mina') + .3), '#ff4fa3');
} });
// 6) Anúncios — BioShock em dobro
SC.push({ t0: T.an, t1: T.wit, draw(ctx, t) {
  const tB = findW('BioShock', 29), tR = findW('remake'), tMM = findW('Memento'); const lt = t - T.an;
  if (t < tB - .1) { const s = seq([['n1', T.an], ['a1', T.an + .7], ['w2', T.an + 1.4]], t); full(ctx, s.img, s.lt, { z: 1, kb: .1 }); flash(ctx, t, [T.an, T.an + .7, T.an + 1.4][s.k], .12); grad(ctx, 0, H, .35, .35); stamp(ctx, 'ANÚNCIOS!', W / 2, 860, lin(t, findW('anúncios!') - .1, findW('anúncios!') + .2), { s: 150, rot: -.05 }); return; }
  const s = seq([['b1', tB - .1], ['b3', tR - .1], ['b2', tMM - .15]], t); card(ctx, s.img, s.lt, { y: 900, kb: .04, edge: '#5fd3c4', dark: .55 }); flash(ctx, t, [tB - .1, tR - .1, tMM - .15][s.k], .12);
  txt(ctx, 'BIOSHOCK', W / 2, 250, { f: 'Anton', s: 170 * pop(t, tB - .1, .35), fill: '#e8d9a8', stroke: '#000', sw: 16, ls: 10, shadow: '#0d3b3b', sx: 10, sy: 10 });
  tag(ctx, 'EM DOBRO', W / 2, 410, pop(t, findW('dobro:') - .1, .3), '#5fd3c4', -.04, 60);
  lower(ctx, t < tMM - .15 ? 'BIOSHOCK (REMAKE)' : 'BIOSHOCK MEMENTO MORI', t < tMM - .15 ? 'O ORIGINAL REFEITO' : 'JOGO NOVO DA SÉRIE', 1290, t < tMM - .15 ? lin(t, tR - .1, tR + .3) : lin(t, tMM - .15, tMM + .25), '#5fd3c4');
} });
// 7) The Witcher 4 + Lady Gaga
SC.push({ t0: T.wit, t1: T.inj, draw(ctx, t) {
  const tC = findW('cinematográfico…'), tL = findW('Lady'); const cuts = [T.wit, tC - .3, findW('participação') - .1, tL - .15];
  const s = seq([['w1', cuts[0]], ['w2', cuts[1]], ['w3', cuts[2]], ['w4', cuts[3]]], t); full(ctx, s.img, s.lt, { z: 1.0, kb: .06 }); flash(ctx, t, cuts[s.k], .12);
  grad(ctx, 0, 650, .85, 0); grad(ctx, 1200, H, 0, .85);
  txt(ctx, 'THE WITCHER 4', W / 2, 260, { f: 'Anton', s: 150 * pop(t, T.wit + .05, .35), fill: '#e9e2d0', stroke: '#000', sw: 16, ls: 4, max: 1000, shadow: '#7a0000', sx: 8, sy: 8 });
  tag(ctx, 'TRAILER CINEMATOGRÁFICO', W / 2, 420, pop(t, findW('trailer', 35) - .1, .3), '#e9e2d0', .03, 52);
  stamp(ctx, '+ LADY GAGA!', W / 2, 1180, lin(t, tL - .1, tL + .2), { bg: '#c4161c', s: 120 });
} });
// 8) Injustice 3 · Armored Core
SC.push({ t0: T.inj, t1: T.aud, draw(ctx, t) {
  const tA = findW('Armored'); const s = seq([['i1', T.inj], ['a1', tA - .15]], t); card(ctx, s.img, s.lt, { y: 880, kb: .05, edge: s.k ? '#ff8a1a' : '#c4161c', dark: .5 }); flash(ctx, t, s.k ? tA - .15 : T.inj, .12);
  if (!s.k) { txt(ctx, 'INJUSTICE 3', W / 2, 280, { f: 'Anton', s: 160 * pop(t, findW('Injustice') - .1, .35), fill: '#fff', stroke: '#000', sw: 16, shadow: '#c4161c', sx: 10, sy: 10 }); lower(ctx, 'ANUNCIADO NO TGA', 'NETHERREALM / WARNER BROS.', 1290, lin(t, T.inj + .2, T.inj + .6), '#c4161c'); }
  else { txt(ctx, 'ARMORED CORE', W / 2, 220, { f: 'Anton', s: 140 * pop(t, tA - .1, .35), fill: '#fff', stroke: '#000', sw: 16, shadow: '#ff8a1a', sx: 10, sy: 10, max: 1000 }); txt(ctx, "PRISONER'S VIGIL", W / 2, 370, { f: 'Bebas', s: 100 * pop(t, findW("Prisoner's") - .1, .35), fill: '#ff8a1a', stroke: '#000', sw: 10, ls: 6 }); }
} });
// 9) Audiência recorde — montagem dos indicados a Jogo do Ano
const NOM = [['n1', '007 FIRST LIGHT'], ['n2', 'CONTROL RESONANT'], ['n3', 'PHANTOM BLADE ZERO'], ['n4', 'RESIDENT EVIL REQUIEM']];
SC.push({ t0: T.aud, t1: T.cta, draw(ctx, t) {
  const tP = findW('Pico'), tMa = findW('maior'); const d = (T.cta - T.aud) / 4; const k = cl(Math.floor((t - T.aud) / d), 0, 3); const lt = t - T.aud - k * d;
  full(ctx, clip(NOM[k][0], lt), lt, { z: 1.0, kb: .05 }); flash(ctx, t, T.aud + k * d, .1); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(0, 0, W, H); grad(ctx, 1150, H, 0, .85);
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillRect(30, 1210, 640, 70); txt(ctx, 'INDICADO: ' + NOM[k][1], 50, 1246, { f: 'Bebas', s: 46, fill: GOLD, a: 'left', ls: 2, max: 600 }); ctx.restore();
  txt(ctx, 'AUDIÊNCIA', W / 2, 250, { f: 'Anton', s: 130 * pop(t, T.aud + .1, .35), fill: '#fff', stroke: '#000', sw: 14, ls: 8 });
  const v = mix(0, 5.4, eo(lin(t, tP - .1, tP + 1.6))); counter(ctx, v.toFixed(1).replace('.', ','), W / 2, 600, pop(t, tP - .2, .3), { s: 280, sub: 'MILHÕES AO MESMO TEMPO', ss: 60 });
  // ao vivo
  if (t > tP) { ctx.save(); ctx.translate(W / 2, 860); ctx.fillStyle = '#e3191f'; ctx.beginPath(); ctx.roundRect(-140, -36, 280, 72, 36); ctx.fill(); ctx.fillStyle = '#fff'; ctx.globalAlpha = .5 + .5 * Math.sin(t * 8); ctx.beginPath(); ctx.arc(-95, 0, 14, 0, 7); ctx.fill(); ctx.globalAlpha = 1; txt(ctx, 'PICO AO VIVO', 15, 3, { f: 'Bebas', s: 44, fill: '#fff', ls: 3 }); ctx.restore(); }
  stamp(ctx, 'MAIOR DA HISTÓRIA', W / 2, 1060, lin(t, tMa - .1, tMa + .2), { bg: GOLD, fill: '#111', line: '#111', s: 90 });
} });
// 10) CTA — GTA 6 mereceu?
SC.push({ t0: T.cta, t1: TOTAL, draw(ctx, t) {
  const tC = findW('Comenta'); const lt = t - T.cta;
  full(ctx, pic(lt < 1.6 ? 'g047' : 'g046'), lt, { z: 1.0, kb: .04, fy: .35 }); flash(ctx, t, T.cta, .2); flash(ctx, t, T.cta + 1.6, .12);
  grad(ctx, 0, 700, .9, 0); grad(ctx, 1200, H, 0, .9);
  txt(ctx, 'GTA 6 MERECEU', W / 2, 220, { f: 'Anton', s: 130 * pop(t, T.cta, .35), fill: '#fff', stroke: '#000', sw: 14, max: 1000 });
  txt(ctx, 'O JOGO DO ANO?', W / 2, 380, { f: 'Anton', s: 130 * pop(t, T.cta + .2, .35), fill: GOLD, stroke: '#000', sw: 14, max: 1000 });
  const cp = pop(t, tC - .1, .35); if (cp > 0) { ctx.save(); ctx.translate(W / 2, 1610); ctx.scale(cp, cp); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-230, -75, 460, 140, 40); ctx.moveTo(-60, 65); ctx.lineTo(-100, 115); ctx.lineTo(-20, 65); ctx.fill(); ctx.stroke(); txt(ctx, 'SIM OU NÃO?', 0, -4, { f: 'Bangers', s: 70, fill: '#111' }); ctx.restore(); }
  const ep = pop(t, tC + .6, .5); if (ep > 0) { ctx.save(); ctx.translate(W / 2, 1790); ctx.rotate(-.04); ctx.scale(ep, ep); txt(ctx, 'EU TÔ DESOCUPADO', 0, 0, { f: 'Sedgwick', s: 84, fill: C.red, stroke: '#fff', sw: 12, shadow: '#000', sx: 8, sy: 8, max: 960 }); ctx.restore(); }
} });
// ───────── legendas palavra a palavra (grupos curtos)
const GROUPS = []; { let g = []; WORDS.forEach((w, i) => { if (w.text === '—') return; g.push(i); const end = /[.,!?:…”]$/.test(w.text); if (g.length >= 3 || end) { GROUPS.push(g); g = []; } }); if (g.length) GROUPS.push(g); }
function captions(ctx, t) {
  const v = t - OFF; let gi = -1; for (let i = 0; i < GROUPS.length; i++) { const g = GROUPS[i]; if (v >= WORDS[g[0]].start - .05 && v < (GROUPS[i + 1] ? WORDS[GROUPS[i + 1][0]].start - .05 : WORDS[g[g.length - 1]].end + .4)) gi = i; }
  if (gi < 0) return; const g = GROUPS[gi]; const words = g.map(i => WORDS[i].text.replace(/[—“”]/g, '').toUpperCase());
  const y = 1440, sz = 92; ctx.save(); ctx.font = font('Anton', sz); const sp = 48; const ws = words.map(s => ctx.measureText(s).width); let tw = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); let scale = Math.min(1, 980 / tw);
  const pIn = eob(lin(v, WORDS[g[0]].start - .05, WORDS[g[0]].start + .12));
  ctx.translate(W / 2, y); ctx.scale(scale * mix(.85, 1, pIn), scale * mix(.85, 1, pIn)); let x = -tw / 2;
  g.forEach((wi, k) => { const act = v >= WORDS[wi].start - .03 && v < WORDS[wi].end + .08; const said = v >= WORDS[wi].start - .03; const s = act ? 1.12 : 1; ctx.save(); ctx.translate(x + ws[k] / 2, 0); ctx.scale(s, s); ctx.rotate(act ? -.03 : 0);
    txt(ctx, words[k], 0, 0, { f: 'Anton', s: sz, fill: act ? C.yel : (said ? '#fff' : 'rgba(255,255,255,.85)'), stroke: '#000', sw: 16, shadow: 'rgba(0,0,0,.7)', sx: 6, sy: 8 }); ctx.restore(); x += ws[k] + sp; });
  ctx.restore();
}
// HUD: barra de progresso + selo do canal
function hud(ctx, t) {
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 12); ctx.fillStyle = C.red; ctx.fillRect(0, 0, W * cl(t / TOTAL), 12);
  if (IMG.perfil) { ctx.save(); ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.clip(); ctx.drawImage(IMG.perfil, 34, 44, 92, 92); ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.stroke(); txt(ctx, 'THE GAME AWARDS 2026', 145, 90, { f: 'Bebas', s: 44, a: 'left', fill: '#fff', stroke: '#000', sw: 8, ls: 4 }); }
}

// ───────── composição com transição em "rasgo" diagonal
const A = mk(), B = mk(); const a = A.getContext('2d'), b = B.getContext('2d');
const TR = .32;
function sceneAt(t) { for (let i = SC.length - 1; i >= 0; i--) if (t >= SC[i].t0) return i; return 0; }
function draw(t) {
  const i = sceneAt(t), s = SC[i]; const lt = t - s.t0;
  if (i > 0 && lt < TR) {
    a.clearRect(0, 0, W, H); SC[i - 1].draw(a, t); b.clearRect(0, 0, W, H); s.draw(b, t);
    X.drawImage(A, 0, 0); const p = eio(lt / TR); const x0 = mix(-600, W + 600, p);
    X.save(); X.beginPath(); X.moveTo(x0 + 300, 0); X.lineTo(-2000, 0); X.lineTo(-2000, H); X.lineTo(x0 - 300, H); X.closePath(); X.clip(); X.drawImage(B, 0, 0); X.restore();
    X.save(); X.strokeStyle = '#fff'; X.lineWidth = 26; X.beginPath(); X.moveTo(x0 + 300, 0); X.lineTo(x0 - 300, H); X.stroke(); X.strokeStyle = '#000'; X.lineWidth = 10; X.stroke(); X.restore();
  } else { X.clearRect(0, 0, W, H); s.draw(X, t); }
  // flash nos cortes
  if (i > 0 && lt < .12) { X.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; X.fillRect(0, 0, W, H); }
  captions(X, t); hud(X, t);
  const fo = lin(t, TOTAL - .5, TOTAL); if (fo > 0) { X.fillStyle = `rgba(0,0,0,${fo})`; X.fillRect(0, 0, W, H); }
}
window.grab = async (t, q = .92) => { NEED.clear(); draw(t); if (NEED.size) { await Promise.all([...NEED].map(load)); NEED.clear(); draw(t); } evict(t); return cv.toDataURL('image/jpeg', q); };
window.SCENES = SC.map(s => [s.t0, s.t1]);
(async () => {
  prep();
  await new Promise(r => { const i = new Image(); i.onload = () => { IMG.perfil = i; r(); }; i.onerror = r; i.src = '../xmen/assets/img/perfil.jpg'; });
  await Promise.all(['Anton', 'Bangers', 'Bebas', 'Sedgwick'].map(f => document.fonts.load(`40px ${f}`, 'ÁÉÍÓÚÃÕÇ áéíóúãõç')));
  window.ready = true;
})();
