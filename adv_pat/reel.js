// Reels 1080×1920 — Licença-paternidade 2027 (Lei 15.371/2026). window.grab(t) → JPEG.
const W = 1080, H = 1920, OFF = .5;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS.map(w => ({ ...w, a: w.start + OFF, b: w.end + OFF }));
const VEND = WORDS[WORDS.length - 1].b; const TOTAL = VEND + 2.6; window.TOTAL = TOTAL;
const C = { bg0: '#07111f', bg1: '#0e2138', gold: '#e3b55b', gold2: '#f5d48f', text: '#f4f1ea', mute: '#9fb0c4', red: '#ef5350', green: '#4ade80', blue: '#60a5fa', panel: 'rgba(255,255,255,.06)', line: 'rgba(227,181,91,.35)' };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - cl(x), 3), eob = x => { x = cl(x); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const eio = x => (x = cl(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mix = (a, b, x) => a + (b - a) * x;
const F = (w, s) => `${w} ${s}px Inter`;
const nrm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^0-9a-z]/g, '');
// tempo absoluto da n-ésima ocorrência da palavra
function w(word, n = 1) { const k = nrm(word); let c = 0; for (const x of WORDS) if (nrm(x.text) === k && ++c === n) return x.a; console.error('palavra', word, n); return 0; }
const ap = (t, t0, d = .45) => lin(t, t0, t0 + d);

function text(ctx, s, x, y, o = {}) { ctx.save(); let sz = o.s || 60; ctx.font = F(o.w || 700, sz); ctx.textAlign = o.a || 'center'; ctx.textBaseline = 'middle';
  if (o.ls) ctx.letterSpacing = o.ls + 'px'; if (o.max) while (ctx.measureText(s).width > o.max && sz > 10) { sz--; ctx.font = F(o.w || 700, sz); }
  if (o.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4; }
  ctx.globalAlpha *= o.alpha ?? 1; ctx.fillStyle = o.c || C.text; ctx.fillText(s, x, y); const tw = ctx.measureText(s).width; ctx.restore(); return tw; }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function card(ctx, x, y, w, h, o = {}) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; rr(ctx, x, y, w, h, o.r ?? 28); ctx.fillStyle = o.fill || 'rgba(16,34,58,.92)'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = o.lw || 3; ctx.strokeStyle = o.stroke || C.line; ctx.stroke(); ctx.restore(); }
function enter(ctx, p, dx = 0, dy = 50) { ctx.globalAlpha *= eo(p); ctx.translate((1 - eo(p)) * dx, (1 - eo(p)) * dy); }
function pop(ctx, p, x, y) { const s = eob(p); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); ctx.globalAlpha *= cl(p * 2); }
function pill(ctx, s, x, y, col, p, o = {}) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); const sz = o.s || 34; ctx.font = F(800, sz); ctx.letterSpacing = (o.ls ?? 2) + 'px'; const tw = ctx.measureText(s).width, w = tw + sz * 1.4, h = sz * 1.8;
  rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = o.fill === false ? 'rgba(0,0,0,.25)' : col; ctx.fill(); if (o.fill === false) { ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.stroke(); }
  ctx.fillStyle = o.fill === false ? col : '#0a1628'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 2); ctx.restore(); }

// ── fundo
function bg(ctx, t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg1); g.addColorStop(1, C.bg0); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); const rg = ctx.createRadialGradient(W / 2, 760, 0, W / 2, 760, 900); rg.addColorStop(0, 'rgba(227,181,91,.13)'); rg.addColorStop(1, 'rgba(227,181,91,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(227,181,91,.05)'; ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = ((i * 260 + t * 30) % (H + 260)) - 130; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y - 300); ctx.stroke(); } ctx.restore();
  for (let i = 0; i < 26; i++) { const s = Math.sin(i * 91.7) * 1e4, r1 = s - Math.floor(s), s2 = Math.sin(i * 37.1) * 1e4, r2 = s2 - Math.floor(s2); const x = r1 * W, y = (r2 * H - t * (12 + r1 * 25) + H * 3) % H; ctx.fillStyle = `rgba(245,212,143,${.08 + r2 * .12})`; ctx.beginPath(); ctx.arc(x, y, 2 + r1 * 3, 0, 7); ctx.fill(); } }

// ── ícones
function calDay(ctx, x, y, s, lab, kind, p) { if (p <= 0) return; ctx.save(); pop(ctx, p, x + s / 2, y + s / 2); const col = kind === 'off' ? C.green : C.gold;
  rr(ctx, x, y, s, s * 1.25, 18); ctx.fillStyle = kind === 'off' ? 'rgba(74,222,128,.16)' : 'rgba(227,181,91,.14)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.stroke();
  rr(ctx, x, y, s, s * .34, [18, 18, 0, 0]); ctx.fillStyle = col; ctx.fill(); text(ctx, lab, x + s / 2, y + s * .17, { s: s * .19, w: 800, c: '#0a1628', shadow: false });
  if (kind === 'off') { text(ctx, '☾', x + s / 2, y + s * .8, { s: s * .42, w: 700, c: C.green, shadow: false }); } else { ctx.save(); ctx.translate(x + s / 2, y + s * .8); ctx.fillStyle = C.gold; rr(ctx, -s * .2, -s * .12, s * .4, s * .28, 6); ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = 5; rr(ctx, -s * .09, -s * .21, s * .18, s * .12, 4); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
function shield(ctx, x, y, s, p, col, lab = 'R$') { ctx.save(); pop(ctx, p, x, y); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .55, -s * .75, s * .85, -s * .8, s * .85, -s * .8); ctx.lineTo(s * .85, -s * .1); ctx.bezierCurveTo(s * .85, s * .5, s * .3, s * .85, 0, s); ctx.bezierCurveTo(-s * .3, s * .85, -s * .85, s * .5, -s * .85, -s * .1); ctx.lineTo(-s * .85, -s * .8); ctx.bezierCurveTo(-s * .85, -s * .8, -s * .55, -s * .75, 0, -s); ctx.closePath();
  const g = ctx.createLinearGradient(0, -s, 0, s); g.addColorStop(0, col); g.addColorStop(1, '#8a6a2a'); ctx.fillStyle = g; ctx.shadowColor = 'rgba(227,181,91,.5)'; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowBlur = 0; text(ctx, lab, 0, 6, { s: s * .62, w: 800, c: '#0a1628', shadow: false }); ctx.restore(); }
function doc(ctx, x, y, s, p) { ctx.save(); pop(ctx, p, x, y); ctx.translate(x - s / 2, y - s * .65); rr(ctx, 0, 0, s, s * 1.3, 14); ctx.fillStyle = '#f4f1ea'; ctx.fill(); ctx.fillStyle = '#c9c2b2'; for (let i = 0; i < 6; i++) ctx.fillRect(s * .15, s * (.25 + i * .15), s * (i === 5 ? .45 : .7), s * .05);
  ctx.beginPath(); ctx.arc(s * .74, s * 1.08, s * .15, 0, 7); ctx.fillStyle = C.gold; ctx.fill(); ctx.restore(); }
function lock(ctx, x, y, s, p) { ctx.save(); pop(ctx, p, x, y); ctx.translate(x, y); ctx.strokeStyle = C.green; ctx.lineWidth = s * .14; ctx.beginPath(); ctx.arc(0, -s * .25, s * .33, Math.PI, 0); ctx.lineTo(s * .33, 0); ctx.moveTo(-s * .33, 0); ctx.lineTo(-s * .33, -s * .25); ctx.stroke(); rr(ctx, -s * .55, -s * .05, s * 1.1, s * .8, 12); ctx.fillStyle = C.green; ctx.fill(); ctx.fillStyle = '#0a1628'; ctx.beginPath(); ctx.arc(0, s * .3, s * .1, 0, 7); ctx.fill(); ctx.restore(); }

function baby(ctx, x, y, s, p, t) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); ctx.translate(x, y + Math.sin(t * 2) * 6); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 120, 0, 7); ctx.fillStyle = '#f3c7a6'; ctx.shadowColor = 'rgba(227,181,91,.5)'; ctx.shadowBlur = 50; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 8; ctx.strokeStyle = '#0a1628'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, -118); ctx.quadraticCurveTo(10, -160, 30, -120); ctx.stroke();
  ctx.fillStyle = '#0a1628'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 42, -10, 11, 0, 7); ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, 30, 26, .2, Math.PI - .2); ctx.stroke(); ctx.fillStyle = 'rgba(239,120,120,.35)'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 72, 30, 20, 12, 0, 0, 7); ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, 78, 18, 0, 7); ctx.fillStyle = C.blue; ctx.fill(); ctx.stroke(); ctx.restore(); }
function check(ctx, x, y, r, p, col = C.green) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#0a1628'; ctx.lineWidth = r * .22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - r * .45, y); ctx.lineTo(x - r * .1, y + r * .35); ctx.lineTo(x + r * .5, y - r * .35); ctx.stroke(); ctx.restore(); }
function arrowR(ctx, x1, y1, x2, y2, p, col) { if (p <= 0) return; const q = eo(p), ex = mix(x1, x2, q), ey = mix(y1, y2, q); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(ex, ey); ctx.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); ctx.translate(ex, ey); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-22, -22); ctx.lineTo(-22, 22); ctx.closePath(); ctx.fill(); ctx.restore(); }
function box(ctx, x, y, w, h, title, sub, col, p) { if (p <= 0) return; ctx.save(); enter(ctx, p); card(ctx, x - w / 2, y - h / 2, w, h, { stroke: col }); text(ctx, title, x, y - (sub ? 22 : 0), { s: 50, w: 800, c: col, max: w - 40 }); if (sub) text(ctx, sub, x, y + 34, { s: 32, w: 600, c: C.mute, max: w - 40 }); ctx.restore(); }

// ══════════ personagens em estilo flat (rig com articulações) ══════════
const SK = { dad: { skin: '#e8b48c', hair: '#3a2618', shirt: '#3f7fd6', pants: '#2b3245', shoe: '#1a1a1a', beard: true },
  mom: { skin: '#c98d6a', hair: '#2a1a12', shirt: '#e86a7a', pants: '#3a3550', shoe: '#1a1a1a', long: true },
  boss: { skin: '#f0c4a0', hair: '#8a8a8a', shirt: '#f4f4f4', pants: '#2a2f3a', shoe: '#111', suit: '#2a2f3a', tie: '#b3141c', bald: true },
  kid: { skin: '#a8714f', hair: '#1a1a1a', shirt: '#f2c21b', pants: '#3f7fd6', shoe: '#e33', small: true } };
const OUT = '#0a1628';
function seg(ctx, x1, y1, x2, y2, w, col) { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w + 10; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); }
// o: { t, walk (fase), armL:[ombro,cotovelo], armR, face:'smile'|'wow'|'worry'|'flat', look, blinkSeed, lean, bounce, hold:'baby' }
function person(ctx, id, x, y, s, o = {}) { const L = SK[id]; const t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  const sm = L.small ? .72 : 1; ctx.scale(sm, sm);
  const br = Math.sin(t * 2.2 + (o.seed || 0)) * 4, wk = o.walk ?? null; const bob = wk !== null ? -Math.abs(Math.sin(wk)) * 14 : 0;
  ctx.translate(0, bob + (o.bounce || 0)); if (o.lean) ctx.rotate(o.lean);
  const hip = -250, sh = -470 + br;
  // pernas (ciclo de caminhada)
  for (const k of [-1, 1]) { const a = wk !== null ? Math.sin(wk + (k > 0 ? Math.PI : 0)) * .45 : 0; const kx = k * 30 + Math.sin(a) * 120, ky = hip + Math.cos(a) * 125; const knee = wk !== null ? Math.max(0, -Math.sin(wk + (k > 0 ? Math.PI : 0))) * .5 : 0;
    const fx = kx + Math.sin(a - knee) * 125, fy = ky + Math.cos(a - knee) * 125; seg(ctx, k * 30, hip, kx, ky, 54, L.pants); seg(ctx, kx, ky, fx, fy, 50, L.pants);
    ctx.beginPath(); ctx.ellipse(fx + 18, fy, 40, 20, 0, 0, 7); ctx.fillStyle = L.shoe; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); }
  const arm = (k, P) => { const [a1, a2] = P || [.15, .1]; const sx = k * 78, sy = sh + 28; const ex = sx + k * Math.sin(a1) * 115, ey = sy + Math.cos(a1) * 115; const hx = ex + k * Math.sin(a1 + a2) * 105, hy = ey + Math.cos(a1 + a2) * 105;
    seg(ctx, sx, sy, ex, ey, 44, L.suit || L.shirt); seg(ctx, ex, ey, hx, hy, 40, L.suit || L.shirt); ctx.beginPath(); ctx.arc(hx, hy, 22, 0, 7); ctx.fillStyle = L.skin; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); return [hx, hy]; };
  const wa = wk !== null ? Math.sin(wk) * .5 : 0;
  // braço de trás
  const hB = arm(o.flip ? 1 : -1, o.armL || [.15 - wa, .15]);
  // tronco
  ctx.beginPath(); ctx.moveTo(-82, sh + 10); ctx.quadraticCurveTo(0, sh - 18, 82, sh + 10); ctx.lineTo(66, hip + 10); ctx.quadraticCurveTo(0, hip + 24, -66, hip + 10); ctx.closePath();
  ctx.fillStyle = L.suit || L.shirt; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  if (L.suit) { ctx.fillStyle = L.shirt; ctx.beginPath(); ctx.moveTo(-26, sh); ctx.lineTo(0, sh + 90); ctx.lineTo(26, sh); ctx.fill(); const sw = Math.sin(t * 3 + (o.walk || 0)) * .08; ctx.save(); ctx.translate(0, sh + 8); ctx.rotate(sw); ctx.fillStyle = L.tie; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(16, 120); ctx.lineTo(0, 140); ctx.lineTo(-16, 120); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); }
  // pescoço e cabeça
  ctx.fillStyle = L.skin; ctx.fillRect(-20, sh - 40, 40, 44);
  ctx.save(); ctx.translate(0, sh - 100 + br * .3); ctx.rotate((o.tilt || 0) + Math.sin(t * 1.3 + (o.seed || 0)) * .03);
  if (L.long) { ctx.beginPath(); ctx.ellipse(0, 10, 82, 96, 0, 0, 7); ctx.fillStyle = L.hair; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, 66, 74, 0, 0, 7); ctx.fillStyle = L.skin; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  if (!L.bald) { ctx.beginPath(); ctx.moveTo(-68, -6); ctx.quadraticCurveTo(-70, -86, 0, -84); ctx.quadraticCurveTo(70, -86, 68, -6); ctx.quadraticCurveTo(40, -50, 0, -46); ctx.quadraticCurveTo(-40, -52, -68, -6); ctx.fillStyle = L.hair; ctx.fill(); ctx.stroke(); }
  else { ctx.fillStyle = L.hair; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 60, -10, 14, 30, 0, 0, 7); ctx.fill(); } }
  if (L.beard) { ctx.save(); ctx.globalAlpha = .7; ctx.fillStyle = L.hair; ctx.beginPath(); ctx.moveTo(-58, 14); ctx.quadraticCurveTo(-50, 74, 0, 80); ctx.quadraticCurveTo(50, 74, 58, 14); ctx.quadraticCurveTo(30, 46, 0, 48); ctx.quadraticCurveTo(-30, 46, -58, 14); ctx.fill(); ctx.restore(); }
  const lk = (o.look || 0) * 6; const bl = ((t * .33 + (o.seed || 0) * .41) % 1) < .04 || o.closed;
  for (const k of [-1, 1]) { if (bl) { ctx.beginPath(); ctx.moveTo(k * 24 - 11, -4); ctx.quadraticCurveTo(k * 24, 4, k * 24 + 11, -4); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); } else { const r = o.face === 'wow' ? 11 : 8; ctx.beginPath(); ctx.arc(k * 24 + lk, -6, r, 0, 7); ctx.fillStyle = OUT; ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(k * 24 + lk - 2, -9, 3, 0, 7); ctx.fill(); }
    ctx.beginPath(); const by = o.face === 'worry' ? (k < 0 ? -30 : -24) : o.face === 'angry' ? -24 : -32; ctx.moveTo(k * 24 - 14, by + (o.face === 'worry' ? k * 4 : o.face === 'angry' ? -k * 6 : 0)); ctx.lineTo(k * 24 + 14, by - (o.face === 'worry' ? k * 4 : o.face === 'angry' ? -k * 6 : 0)); ctx.lineWidth = 6; ctx.strokeStyle = L.bald ? '#8a8a8a' : L.hair; ctx.stroke(); }
  ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.lineCap = 'round'; ctx.beginPath();
  if (o.face === 'wow') { ctx.ellipse(0, 34, 12, 16, 0, 0, 7); ctx.fillStyle = '#5a1a1a'; ctx.fill(); ctx.stroke(); }
  else if (o.face === 'worry' || o.face === 'angry') { ctx.moveTo(-18, 40); ctx.quadraticCurveTo(0, 28, 18, 40); ctx.stroke(); }
  else if (o.face === 'flat') { ctx.moveTo(-16, 34); ctx.lineTo(16, 34); ctx.stroke(); }
  else { ctx.moveTo(-24, 28); ctx.quadraticCurveTo(0, 50, 24, 28); ctx.stroke(); }
  ctx.fillStyle = 'rgba(230,100,100,.25)'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 40, 18, 12, 7, 0, 0, 7); ctx.fill(); }
  ctx.restore();
  // bebê no colo
  if (o.hold === 'baby') { ctx.save(); ctx.translate(0, sh + 110); ctx.rotate(Math.sin(t * 2.4) * .08 * (o.rock ?? 1)); bundle(ctx, 0, 0, 1, t, o.babyFace); ctx.restore(); }
  const hF = arm(o.flip ? -1 : 1, o.hold === 'baby' ? [1.7, 1.5] : (o.armR || [.15 + wa, .15]));
  if (o.hold === 'baby') { ctx.save(); ctx.scale(-1, 1); arm(1, [1.7, 1.5]); ctx.restore(); }
  if (o.item) o.item(ctx, hF[0], hF[1]);
  ctx.restore(); }
function bundle(ctx, x, y, s, t, face) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(10, 0, 120, 62, -.15, 0, 7); ctx.fillStyle = '#f4f1ea'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(40, 8, 74, 44, -.15, 0, 7); ctx.fillStyle = '#9fd3ff'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-70, -10, 46, 0, 7); ctx.fillStyle = '#f3c7a6'; ctx.fill(); ctx.stroke(); ctx.fillStyle = OUT;
  const zz = face !== 'awake'; for (const k of [-1, 1]) { ctx.beginPath(); if (zz) { ctx.arc(-70 + k * 16, -12, 7, .2, Math.PI - .2); ctx.lineWidth = 4; ctx.stroke(); } else { ctx.arc(-70 + k * 16, -12, 5, 0, 7); ctx.fill(); } }
  ctx.beginPath(); ctx.arc(-70, 8, 7, 0, Math.PI); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); text(ctx, 'z', x + ph * 60 + i * 8, y - ph * 120, { s: 34 + ph * 20, w: 800, c: C.blue }); ctx.restore(); } }
function hearts(ctx, x, y, t, n = 7, a = 1) { for (let i = 0; i < n; i++) { const ph = (t * .4 + i / n) % 1, hx = x + Math.sin(i * 7.3 + t) * 140 + (i - n / 2) * 30, hy = y - ph * 420; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * a; ctx.translate(hx, hy); ctx.scale(1.4, 1.4); ctx.fillStyle = '#ff6b8a'; ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-28, -8, -12, -30, 0, -14); ctx.bezierCurveTo(12, -30, 28, -8, 0, 12); ctx.fill(); ctx.restore(); } }
function coin(ctx, x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.scale(Math.cos(rot), 1); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = C.gold; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#8a6a2a'; ctx.stroke(); ctx.fillStyle = '#8a6a2a'; ctx.font = `800 ${r}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('R$', 0, 2); ctx.restore(); }
// cenários
function room(ctx, wall, floor, t, o = {}) { ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H); ctx.fillStyle = floor; ctx.fillRect(0, 1560, W, H - 1560); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(0, 1560, W, 12);
  if (o.window) { const [x, y] = o.window; ctx.fillStyle = '#bfe3ff'; rr(ctx, x, y, 320, 380, 16); ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = '#f4f1ea'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 160, y); ctx.lineTo(x + 160, y + 380); ctx.moveTo(x, y + 190); ctx.lineTo(x + 320, y + 190); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(x + 90 + Math.sin(t * .3) * 20, y + 90, 50, 20, 0, 0, 7); ctx.fill(); } }
function wallCal(ctx, x, y, s, label, num, p, o = {}) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#f4f1ea'; rr(ctx, -130, -150, 260, 300, 18); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = C.red; rr(ctx, -130, -150, 260, 80, [18, 18, 0, 0]); ctx.fill(); ctx.stroke();
  text(ctx, label, 0, -110, { s: 34, w: 800, c: '#fff', shadow: false, max: 230 }); text(ctx, num, 0, 30, { s: 150, w: 800, c: OUT, shadow: false });
  if (o.flip > 0 && o.flip < 1) { ctx.save(); ctx.transform(1, 0, 0, 1 - o.flip * 2 < 0 ? 0 : 1 - o.flip * 2, 0, -70 + 70); ctx.restore(); }
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(-90 + i * 60, -150, 10, 0, 7); ctx.fill(); } ctx.restore(); }
function building(ctx, x, y, w, h, col, label, o = {}) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; rr(ctx, -w / 2, -h, w, h, 10); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke();
  if (o.columns) { ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.moveTo(-w / 2 - 30, -h); ctx.lineTo(0, -h - 110); ctx.lineTo(w / 2 + 30, -h); ctx.closePath(); ctx.fill(); ctx.stroke(); for (let i = 0; i < 5; i++) { const cx = -w / 2 + 40 + i * (w - 80) / 4; ctx.fillRect(cx - 14, -h + 20, 28, h - 40); ctx.strokeRect(cx - 14, -h + 20, 28, h - 40); } }
  else { ctx.fillStyle = 'rgba(191,227,255,.85)'; for (let r = 0; r < Math.floor((h - 80) / 90); r++) for (let c = 0; c < 3; c++) { const wx = -w / 2 + 30 + c * (w - 60) / 3, wy = -h + 30 + r * 90; ctx.fillRect(wx + 8, wy, (w - 60) / 3 - 16, 60); } }
  ctx.fillStyle = OUT; rr(ctx, -w * .45, 20, w * .9, 70, 12); ctx.fill(); text(ctx, label, 0, 56, { s: 42, w: 800, c: '#fff', shadow: false, max: w * .85 }); ctx.restore(); }
function cam(ctx, t, t0, z0, z1, d, fx = W / 2, fy = 1000) { const z = mix(z0, z1, eio(lin(t, t0, t0 + d))); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); }
function title(ctx, s, sub, p, col = C.gold) { if (p <= 0) return; ctx.save(); pop(ctx, p, W / 2, 300); rr(ctx, 90, 220, 900, sub ? 190 : 140, 28); ctx.fillStyle = 'rgba(7,17,31,.88)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke(); text(ctx, s, W / 2, 290, { s: 64, w: 800, c: col, max: 840 }); if (sub) text(ctx, sub, W / 2, 365, { s: 40, w: 600, c: C.text, max: 840 }); ctx.restore(); }

// ── cenas (tempos absolutos)
const SC = [
  // 1) Gancho: pai ansioso na sala de espera da maternidade
  { id: 'hook', at: 0, draw(ctx, t) {
    room(ctx, '#d9e6f2', '#9fb0c4', t, { window: [660, 380] }); ctx.fillStyle = '#4a7a9a'; rr(ctx, 120, 420, 360, 90, 14); ctx.fill(); text(ctx, 'MATERNIDADE', 300, 466, { s: 40, w: 800, c: '#fff', shadow: false });
    const tP = w('presta'); const walking = t < tP - .2; const ph = t * 7; const px = walking ? 540 + Math.sin(t * 1.4) * 260 : mix(540 + Math.sin((tP - .2) * 1.4) * 260, 540, eo(lin(t, tP - .2, tP + .3)));
    const dir = Math.cos(t * 1.4) < 0; ctx.save(); cam(ctx, t, tP - .3, 1, 1.25, .6, 540, 1200);
    ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.ellipse(px, 1580, 120, 20, 0, 0, 7); ctx.fill();
    person(ctx, 'dad', px, 1570, 1.15, { t, walk: walking ? ph : null, flip: walking && dir, face: walking ? 'worry' : 'wow', armL: walking ? null : [2.9, .3], armR: walking ? [1.2, 1.8] : [.15, .1], seed: 1 });
    if (walking) for (let i = 0; i < 3; i++) { const ph2 = (t * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph2 * Math.PI); ctx.fillStyle = '#7fc0ff'; ctx.beginPath(); ctx.ellipse(px + 90 + i * 14, 830 - ph2 * 60, 9, 14, 0, 0, 7); ctx.fill(); ctx.restore(); }
    ctx.restore();
    title(ctx, 'VAI SER PAI EM 2027?', null, ap(t, w('pai') - .2, .45));
    if (t > tP - .1) { const q = ap(t, tP - .1, .3); ctx.save(); pop(ctx, q, 780, 760); text(ctx, '!', 780, 760, { s: 180, w: 800, c: C.red }); ctx.restore(); }
  } },
  // 2) 10 dias com o bebê no colo, calendário enchendo
  { id: 'dias', at: w('a') - .3, draw(ctx, t) {
    room(ctx, '#f3e3d0', '#c9a27a', t, { window: [80, 360] }); ctx.fillStyle = '#e86a7a'; rr(ctx, 600, 1330, 420, 230, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); // poltrona
    const t5 = w('5'), t10 = w('10'); let n = t < t5 - .2 ? 0 : t < t10 - .2 ? 5 : 10;
    // grade de 10 dias
    const gx = 150, gy = 760; for (let i = 0; i < 10; i++) { const at = i < 5 ? t5 - .2 + i * .08 : t10 - .2 + (i - 5) * .1; const q = ap(t, at, .3); const x = gx + (i % 5) * 150, y = gy + Math.floor(i / 5) * 150; ctx.save(); ctx.globalAlpha = .35 + .65 * cl(q * 3); rr(ctx, x - 55, y - 55, 110, 110, 16); ctx.fillStyle = q > 0 ? (i < 5 ? 'rgba(255,255,255,.9)' : C.gold) : 'rgba(255,255,255,.25)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, String(i + 1), x, y + 3, { s: 52, w: 800, c: OUT, shadow: false }); ctx.restore();
      if (q > 0) { ctx.save(); pop(ctx, q, x + 36, y - 36); ctx.beginPath(); ctx.arc(x + 36, y - 36, 22, 0, 7); ctx.fillStyle = '#ff6b8a'; ctx.fill(); ctx.restore(); } }
    if (n) { ctx.save(); pop(ctx, ap(t, n === 5 ? t5 - .2 : t10 - .2, .35), 540, 610); text(ctx, n + ' DIAS', 540, 610, { s: 110, w: 800, c: n === 10 ? C.gold : '#6a5a4a' }); ctx.restore(); if (n === 10) { ctx.save(); ctx.globalAlpha = ap(t, t10, .4); text(ctx, 'antes eram 5', 540, 680, { s: 40, w: 700, c: '#6a5a4a', shadow: false }); ctx.restore(); } }
    ctx.save(); cam(ctx, t, w('a'), 1, 1.05, 6, 540, 1500); person(ctx, 'dad', 830, 1640, .85, { t, hold: 'baby', face: 'smile', tilt: .12, seed: 2 }); zzz(ctx, 760, 1220, t); hearts(ctx, 830, 1150, t, 4, .7); ctx.restore();
    wallCal(ctx, 540, 380, .7, 'JANEIRO 2027', '1', ap(t, w('a') - .2, .5));
    const sp = ap(t, w('salario') - .3, .45); if (sp > 0) { ctx.save(); pop(ctx, sp, 300, 1450); ctx.translate(300, 1450); ctx.rotate(-.08); ctx.fillStyle = '#fff'; rr(ctx, -200, -120, 400, 240, 16); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, 'HOLERITE', 0, -70, { s: 38, w: 800, c: OUT, shadow: false }); text(ctx, 'Salário: integral', 0, -10, { s: 32, w: 600, c: OUT, shadow: false }); ctx.save(); ctx.rotate(-.18); ctx.strokeStyle = C.green; ctx.lineWidth = 6; rr(ctx, -150, 30, 300, 70, 10); ctx.stroke(); text(ctx, 'SEM DESCONTO', 0, 66, { s: 34, w: 800, c: C.green, shadow: false }); ctx.restore(); ctx.restore(); }
  } },
  // 3) Adoção: a porta se abre e a criança corre para o abraço
  { id: 'adocao', at: w('e') - .3, draw(ctx, t) {
    room(ctx, '#e6efe0', '#a7b88f', t); const t0 = w('vale') - .1, tA = w('adocao', 1), tG = w('guarda');
    // porta
    ctx.fillStyle = '#7a4a24'; rr(ctx, 120, 900, 300, 660, 10); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); const op = eo(lin(t, t0, t0 + .7)); ctx.save(); ctx.fillStyle = '#ffe9b0'; ctx.globalAlpha = op; ctx.fillRect(126, 906, 288, 648); ctx.restore(); ctx.fillStyle = '#9a6a3a'; ctx.fillRect(120, 900, 300 * (1 - op * .85), 660); ctx.strokeRect(120, 900, 300 * (1 - op * .85), 660);
    const run = eo(lin(t, tA - .4, tA + .6)); const kx = mix(270, 640, run); const hug = t > tA + .6;
    person(ctx, 'mom', 900, 1640, .9, { t, face: 'smile', seed: 5, flip: true, armR: hug ? [1.2, 1] : [.2, .1] });
    person(ctx, 'dad', 720, 1640, .95, { t, face: 'smile', seed: 3, flip: true, armR: hug ? [1.5, 1.2] : [.6, .4], armL: hug ? [1.5, 1.2] : [.2, .1], bounce: hug ? -Math.abs(Math.sin(t * 6)) * 10 : 0 });
    if (op > .3) person(ctx, 'kid', kx, 1640, .95, { t, walk: run < 1 ? t * 10 : null, face: 'smile', seed: 7, armL: hug ? [2.6, .2] : null, armR: hug ? [2.6, .2] : null, bounce: hug ? -Math.abs(Math.sin(t * 6)) * 14 : 0 });
    if (hug) hearts(ctx, 680, 1000, t, 7);
    title(ctx, 'VALE TAMBÉM PARA', 'adoção e guarda para fins de adoção', ap(t, t0, .45), C.green);
    [['Adoção', tA], ['Guarda p/ adoção', tG]].forEach(([s, at], i) => { const q = ap(t, at - .1, .35); if (q <= 0) return; ctx.save(); pop(ctx, q, 300 + i * 480, 560); rr(ctx, 90 + i * 480, 510, 420, 100, 50); ctx.fillStyle = C.green; ctx.fill(); text(ctx, '✓ ' + s, 300 + i * 480, 562, { s: 40, w: 800, c: OUT, shadow: false, max: 380 }); ctx.restore(); });
  } },
  // 4) Estabilidade: o chefe tenta demitir e é barrado
  { id: 'estab', at: w('tem') - .3, draw(ctx, t) {
    room(ctx, '#dfe4ea', '#8a96a6', t, { window: [700, 300] }); const tR = w('retorno'), tV = w('voce'), tD = w('demitido');
    ctx.fillStyle = '#7a5a3a'; rr(ctx, 80, 1280, 520, 40, 8); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 7; ctx.stroke(); ctx.fillRect(120, 1320, 26, 240); ctx.fillRect(540, 1320, 26, 240); // mesa
    ctx.fillStyle = '#2a2f3a'; rr(ctx, 220, 1100, 240, 170, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7fc0ff'; ctx.fillRect(236, 1116, 208, 120); // monitor
    // barra do tempo
    const bx = 120, bw = 840, by = 560; const f1 = eo(lin(t, w('inicio') - .2, tR)), f2 = eo(lin(t, tR, tV + .2)); ctx.save(); ctx.globalAlpha = ap(t, w('inicio') - .3, .4); rr(ctx, bx, by, bw, 70, 35); ctx.fillStyle = 'rgba(10,22,40,.15)'; ctx.fill(); rr(ctx, bx, by, bw * .5 * f1, 70, 35); ctx.fillStyle = C.blue; ctx.fill(); if (f2 > 0) { rr(ctx, bx + bw * .5, by, bw * .5 * f2, 70, 35); ctx.fillStyle = C.gold; ctx.fill(); } text(ctx, 'licença', bx + bw * .25, by + 36, { s: 36, w: 800, c: '#fff', shadow: false }); if (f2 > .4) text(ctx, '+ 1 mês', bx + bw * .75, by + 36, { s: 36, w: 800, c: OUT, shadow: false }); ctx.restore();
    // pai volta ao trabalho
    const back = eo(lin(t, w('retorno') - .6, w('retorno') + .4)); person(ctx, 'dad', mix(-150, 360, back), 1640, .95, { t, walk: back < 1 ? t * 8 : null, face: t > tD ? 'smile' : 'flat', seed: 4 });
    // chefe se aproxima com a carta
    const bossIn = eo(lin(t, tV - .4, tV + .4)), blocked = lin(t, tD + .1, tD + .5);
    person(ctx, 'boss', mix(1250, 800, bossIn) + blocked * 60, 1640, 1, { t, walk: bossIn < 1 ? t * 8 : null, flip: true, face: blocked > 0 ? 'wow' : 'angry', seed: 9, lean: blocked * -.12, armR: [1.4, .3], item: (c, hx, hy) => { if (blocked >= 1) return; c.save(); c.translate(hx, hy - 30); c.rotate(-.2 + blocked * 2); c.globalAlpha = 1 - blocked; c.fillStyle = '#fff'; rr(c, -60, -80, 120, 150, 6); c.fill(); c.lineWidth = 5; c.strokeStyle = OUT; c.stroke(); c.save(); c.scale(-1, 1); text(c, 'DEMISSÃO', 0, -40, { s: 20, w: 800, c: C.red, shadow: false }); c.restore(); c.restore(); } });
    if (blocked > 0) { const s = ap(t, tD + .05, .4); ctx.save(); pop(ctx, s, 600, 1000); ctx.translate(600, 1000); ctx.beginPath(); ctx.moveTo(0, -150); ctx.bezierCurveTo(80, -110, 130, -120, 130, -120); ctx.lineTo(130, -10); ctx.bezierCurveTo(130, 80, 50, 130, 0, 150); ctx.bezierCurveTo(-50, 130, -130, 80, -130, -10); ctx.lineTo(-130, -120); ctx.bezierCurveTo(-130, -120, -80, -110, 0, -150); ctx.closePath(); ctx.fillStyle = C.gold; ctx.shadowColor = 'rgba(227,181,91,.7)'; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, '✓', 0, 10, { s: 130, w: 800, c: OUT, shadow: false }); ctx.restore(); }
    title(ctx, 'ESTABILIDADE', 'demissão sem justa causa proibida', ap(t, w('tem') - .1, .45));
  } },
  // 5) Quem paga: empresa → pai; INSS → empresa (moedas)
  { id: 'inss', at: w('a', 3) - .3, draw(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fd3ff'); g.addColorStop(1, '#e6f3ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#8fbf6a'; ctx.fillRect(0, 1560, W, H);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(((i * 400 + t * 30) % 1400) - 150, 520 + i * 70, 110, 36, 0, 0, 7); ctx.fill(); }
    const tE = w('empresa'), tP = w('paga'), tR = w('reembolsada'), tI = w('inss');
    building(ctx, 260, 1560, 300, 760, '#5a7a9a', 'EMPRESA'); building(ctx, 830, 1560, 330, 420, '#e8e2d0', 'INSS', { columns: true });
    person(ctx, 'dad', 540, 1700, .62, { t, hold: 'baby', face: 'smile', seed: 2 });
    // moedas empresa → pai
    for (let i = 0; i < 5; i++) { const q = lin(t, tP + i * .15, tP + i * .15 + .8); if (q <= 0 || q >= 1) continue; coin(ctx, mix(300, 540, q), mix(1100, 1300, q) - Math.sin(q * Math.PI) * 220, 30, t * 8 + i); }
    // moedas INSS → empresa
    for (let i = 0; i < 6; i++) { const q = lin(t, tR + i * .15, tR + i * .15 + 1); if (q <= 0 || q >= 1) continue; coin(ctx, mix(830, 300, q), mix(1100, 1000, q) - Math.sin(q * Math.PI) * 320, 30, t * 8 + i); }
    title(ctx, 'QUEM PAGA?', null, ap(t, tE - .2, .45));
    const a = ap(t, tP, .4); if (a > 0) { ctx.save(); pop(ctx, a, 290, 700); rr(ctx, 80, 650, 420, 100, 20); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, '1. paga o salário', 290, 702, { s: 38, w: 800, c: OUT, shadow: false }); ctx.restore(); }
    const b = ap(t, tR, .4); if (b > 0) { ctx.save(); pop(ctx, b, 790, 900); rr(ctx, 580, 850, 440, 100, 20); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, '2. INSS reembolsa', 800, 902, { s: 38, w: 800, c: C.green, shadow: false }); ctx.restore(); }
  } },
  // 6) 2028: o pai passeia com o carrinho e o calendário vira
  { id: 'futuro', at: w('e', 5) - .3, draw(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffd8a8'); g.addColorStop(1, '#ffeedd'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const lt = t - SC[5].at; for (let i = 0; i < 6; i++) { const x = ((i * 260 - lt * 120) % 1560 + 1560) % 1560 - 240; ctx.fillStyle = '#7fae5a'; ctx.beginPath(); ctx.arc(x, 1380, 110, 0, 7); ctx.fill(); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x - 14, 1380, 28, 180); }
    ctx.fillStyle = '#c9b49a'; ctx.fillRect(0, 1560, W, H);
    // carrinho
    const px = 470, bob = Math.sin(lt * 8) * 4; ctx.save(); ctx.translate(px + 210, 1500 + bob); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, 0, 110, Math.PI, 0); ctx.lineTo(110, 30); ctx.lineTo(-110, 30); ctx.closePath(); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-110, -10); ctx.lineTo(-190, -130); ctx.stroke();
    for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 70, 60); ctx.rotate(lt * 6); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fillStyle = '#333'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.strokeStyle = '#999'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); } ctx.restore();
    person(ctx, 'dad', px, 1640, .9, { t, walk: lt * 7, face: 'smile', seed: 6, armR: [1.2, .5] });
    const tY = w('2028'), t15 = w('15'); const fl = lin(t, tY - .2, tY + .3); wallCal(ctx, 540, 640, 1.1, fl < .5 ? 'JANEIRO 2027' : 'JANEIRO 2028', '1', ap(t, SC[5].at, .4));
    const q = ap(t, t15 - .2, .45); if (q > 0) { ctx.save(); pop(ctx, q, 540, 1000); text(ctx, '15 DIAS', 540, 1000, { s: 120, w: 800, c: C.green }); ctx.restore(); }
    title(ctx, 'E VAI AUMENTAR', null, ap(t, SC[5].at + .1, .45), C.green);
  } },
  // 7) CTA: família acenando
  { id: 'cta', at: w('salve') - .3, draw(ctx, t) {
    room(ctx, '#0e2138', '#07111f', t); const rg = ctx.createRadialGradient(W / 2, 1200, 0, W / 2, 1200, 700); rg.addColorStop(0, 'rgba(227,181,91,.3)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    person(ctx, 'dad', 540, 1640, .95, { t, hold: 'baby', babyFace: 'awake', face: 'smile', seed: 2, tilt: Math.sin(t * 2) * .05 }); hearts(ctx, 540, 1000, t, 6, .7);
    const p = ap(t, w('salve') - .15, .45); if (p > 0) { ctx.save(); pop(ctx, p, W / 2, 400); text(ctx, 'SALVE 🔖', W / 2, 400, { s: 110, w: 800 }); ctx.restore(); }
    const r = ap(t, w('mande') - .1, .45); if (r > 0) { ctx.save(); enter(ctx, r); text(ctx, 'e mande pra quem vai ser pai', W / 2, 520, { s: 50, w: 700, c: C.gold2, max: 960 }); ctx.restore(); }
    const s = ap(t, VEND + .1, .6); if (s > 0) { ctx.save(); ctx.globalAlpha *= eo(s); card(ctx, 90, 610, 900, 150, { r: 22 }); text(ctx, 'Conteúdo informativo. Base: Lei 15.371/2026.', W / 2, 665, { s: 31, w: 600, max: 840 }); text(ctx, 'Vigência a partir de 1º/1/2027.', W / 2, 715, { s: 28, w: 500, c: C.mute, max: 840 }); ctx.restore(); }
  } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas (2–4 palavras, palavra ativa em dourado)
const GROUPS = []; { let g = []; WORDS.forEach(x => { g.push(x); if (/[.,:?!]$/.test(x.text) || g.length >= 4) { GROUPS.push(g); g = []; } }); if (g.length) GROUPS.push(g); }
function captions(ctx, t) { let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, b = GROUPS[i + 1] ? GROUPS[i + 1][0].a - .08 : GROUPS[i].at(-1).b + .5; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const p = ap(t, g[0].a - .08, .18); ctx.save(); ctx.font = F(800, 64); const sp = 18; const ws = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); const sc = Math.min(1, 940 / tw);
  ctx.translate(W / 2, 1790); ctx.scale(sc * mix(.85, 1, eob(p)), sc * mix(.85, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 14; ctx.strokeStyle = '#05101e'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? C.gold2 : '#ffffff'; ctx.fillText(s, x, 0); x += ws[k] + sp; }); ctx.restore(); }
function hud(ctx, t) { ctx.save(); ctx.globalAlpha = ap(t, .2, .6); text(ctx, 'DIREITO DO TRABALHO', W / 2, 150, { s: 30, w: 700, c: C.gold, ls: 8 }); ctx.fillStyle = 'rgba(227,181,91,.5)'; ctx.fillRect(W / 2 - 60, 185, 120, 4);
  ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = C.gold; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8); ctx.restore(); }

const A = document.createElement('canvas'); A.width = W; A.height = H; const a = A.getContext('2d'); const TR = .35;
function scene(ctx, i, t) { bg(ctx, t); ctx.save(); SC[i].draw(ctx, t); ctx.restore(); }
function draw(t) { const i = sceneAt(t), lt = t - SC[i].at; X.clearRect(0, 0, W, H);
  if (i > 0 && lt < TR) { scene(X, i - 1, t); a.clearRect(0, 0, W, H); scene(a, i, t); X.save(); X.globalAlpha = eio(lt / TR); X.drawImage(A, 0, (1 - eio(lt / TR)) * 60); X.restore(); } else scene(X, i, t);
  hud(X, t); captions(X, t); const k = Math.max(1 - lin(t, 0, .3), lin(t, TOTAL - .5, TOTAL)); if (k > 0) { X.fillStyle = `rgba(0,0,0,${k})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.CUTS = SC.map(s => [s.id, +s.at.toFixed(2)]);
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç≠⚠☾')));
window.ready = true;
