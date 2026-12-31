
// ══════════ objetos ══════════
const MK = (w, s) => `${w} ${s}px Marker`;
function hand(ctx, s, x, y, o = {}) { ctx.save(); let sz = o.s || 60; ctx.font = MK(400, sz); ctx.textAlign = o.a || 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width; const p = o.p ?? 1; if (p <= 0) { ctx.restore(); return; }
  ctx.beginPath(); const x0 = o.a === 'center' ? x - w / 2 : x; ctx.rect(x0 - 10, y - sz, (w + 20) * cl(p), sz * 2); ctx.clip(); ctx.fillStyle = o.c || '#1d3a8a'; ctx.fillText(s, x, y); ctx.restore(); }
function bottle(ctx, x, y, rot = 0, s = 1, lvl = .75) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -30, -70, 60, 140, 20); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); ctx.save(); rr(ctx, -30, -70, 60, 140, 20); ctx.clip(); ctx.fillStyle = '#fffaf0'; ctx.fillRect(-30, 70 - 140 * lvl, 60, 140 * lvl); ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = OUT; rr(ctx, -30, -70, 60, 140, 20); ctx.stroke(); ctx.strokeStyle = 'rgba(80,120,170,.6)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-30, -30 + i * 30); ctx.lineTo(-14, -30 + i * 30); ctx.stroke(); }
  ctx.fillStyle = '#7cc6f0'; rr(ctx, -34, -94, 68, 28, 8); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -110, 15, 20, 0, 0, 7); ctx.fillStyle = '#f3c08f'; ctx.fill(); ctx.stroke(); ctx.restore(); }
function paper(ctx, x, y, rot = 0, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.fillRect(-70, -95, 140, 190); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.strokeRect(-70, -95, 140, 190); ctx.strokeStyle = '#9aa7b8'; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-50, -60 + i * 26); ctx.lineTo(i % 2 ? 20 : 45, -60 + i * 26); ctx.stroke(); } ctx.fillStyle = '#e5484d'; ctx.fillRect(-50, -88, 60, 12); ctx.restore(); }
function spoon(ctx, x, y, rot = 0, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -80); ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#ff8a3d'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -110, 30, 38, 0, 0, 7); ctx.fillStyle = '#ff8a3d'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#5b2f1c'; for (const [a, b] of [[-10, -116], [8, -108], [-2, -124], [12, -122]]) { ctx.beginPath(); ctx.ellipse(a, b, 9, 6, .4, 0, 7); ctx.fill(); } ctx.restore(); }
// estetoscópio no pescoço (coordenadas do personagem)
const steth = (ctx, sh) => { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#2b3140'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-46, sh - 4); ctx.quadraticCurveTo(-62, sh + 110, -24, sh + 160); ctx.moveTo(46, sh - 4); ctx.quadraticCurveTo(58, sh + 90, 30, sh + 120); ctx.stroke();
  ctx.beginPath(); ctx.arc(-20, sh + 176, 19, 0, 7); ctx.fillStyle = '#c9d3df'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); };
const badge = name => (ctx, sh) => { ctx.save(); ctx.fillStyle = '#fff'; rr(ctx, 30, sh + 70, 62, 30, 6); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#8aa'; ctx.stroke(); ctx.fillStyle = '#3c6'; ctx.fillRect(34, sh + 74, 54, 8); ctx.restore(); };

// ══════════ cenários ══════════
function room(ctx, t, o = {}) { wall(ctx, o.top || '#e3f1ee', o.bot || '#d3e8e3', 1500, '#c9a77c', '#a98659');
  ctx.save(); ctx.strokeStyle = 'rgba(120,90,60,.25)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 160, 1500); ctx.lineTo(-700 + i * 260, 2200); ctx.stroke(); } ctx.restore();
  // faixa decorativa de bichinhos
  ctx.fillStyle = '#bfe0da'; ctx.fillRect(-600, 1040, W + 1200, 40); for (let i = -4; i < 16; i++) { ctx.fillStyle = ['#ffd23f', '#ff9f8a', '#8fd3ff', '#b59bff'][(i + 8) % 4]; ctx.beginPath(); ctx.arc(i * 90 + 45, 1060, 13, 0, 7); ctx.fill(); }
}
function clinicDecor(ctx, t) {
  windowFrame(ctx, 60, 300, 290, 330, ['#9fd8ff', '#d9f2ff'], t, { frame: '#ffffff' });
  // curva de crescimento
  ctx.save(); ctx.translate(430, 330); ctx.rotate(-.02); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 240, 300); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeRect(0, 0, 240, 300); text(ctx, 'CURVA DE', 120, 34, { s: 22, w: 800, c: '#2a3448', shadow: false }); text(ctx, 'CRESCIMENTO', 120, 60, { s: 22, w: 800, c: '#2a3448', shadow: false });
  ['#f4a3a3', '#9fd39f', '#9fbff4'].forEach((c, k) => { ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = 20 + i * 10, y = 270 - (Math.log(1 + i) * 55) - k * 28; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }); ctx.restore();
  // relógio 8h12
  ctx.save(); ctx.translate(840, 420); ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); const ah = (8 + 12 / 60) / 12 * Math.PI * 2; ctx.lineTo(Math.sin(ah) * 40, -Math.cos(ah) * 40); ctx.stroke(); ctx.lineWidth = 6; const am = (12 + t * .3) / 60 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(am) * 62, -Math.cos(am) * 62); ctx.stroke(); ctx.restore();
  // régua de altura com girafa
  ctx.save(); ctx.fillStyle = '#ffd98a'; rr(ctx, 1000, 520, 56, 520, 10); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(1000, 560 + i * 40); ctx.lineTo(1000 + (i % 2 ? 18 : 30), 560 + i * 40); ctx.stroke(); } ctx.restore();
  // prateleira com brinquedos
  ctx.fillStyle = '#b07d4f'; ctx.fillRect(400, 760, 300, 18); ctx.fillStyle = '#ff6b5e'; rr(ctx, 420, 700, 60, 60, 8); ctx.fill(); ctx.fillStyle = '#5ad1ff'; ctx.beginPath(); ctx.arc(530, 730, 30, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(590, 760); ctx.lineTo(630, 690); ctx.lineTo(670, 760); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.strokeRect(420, 700, 60, 60); ctx.beginPath(); ctx.arc(530, 730, 30, 0, 7); ctx.stroke();
}
function desk(ctx) { ctx.save(); ctx.fillStyle = '#e9edf2'; rr(ctx, 40, 1160, 1000, 40, 10); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#9aa9bb'; ctx.fillRect(70, 1200, 940, 420); ctx.strokeRect(70, 1200, 940, 420); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(70, 1200, 940, 30);
  // monitor e papéis
  ctx.fillStyle = '#2a3448'; rr(ctx, 600, 1000, 170, 120, 10); ctx.fill(); ctx.fillStyle = '#7fd8c8'; rr(ctx, 612, 1012, 146, 96, 6); ctx.fill(); ctx.fillStyle = '#2a3448'; ctx.fillRect(672, 1120, 26, 40);
  ctx.save(); ctx.translate(500, 1150); ctx.rotate(-.06); ctx.fillStyle = '#fff'; ctx.fillRect(-70, -16, 140, 22); ctx.strokeStyle = OUT; ctx.lineWidth = 4; ctx.strokeRect(-70, -16, 140, 22); ctx.restore(); ctx.restore(); }
function ov(ctx, p, fn) { if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 40); fn(); ctx.restore(); }
function card(ctx, x, y, w, h, o = {}) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; rr(ctx, x, y, w, h, o.r ?? 30); ctx.fillStyle = o.fill || '#fff'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); }
function chip(ctx, s, x, y, col, p, o = {}) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); ctx.font = F(800, o.s || 38); const w = ctx.measureText(s).width + 56, h = (o.s || 38) * 1.7; ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); rr(ctx, -w / 2 + 6, -h / 2 + 6, w, h, h / 2); ctx.fillStyle = OUT; ctx.fill(); rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, s, 0, 3, { s: o.s || 38, w: 800, c: o.c || OUT, shadow: false }); ctx.restore(); }
function bubble(ctx, s, x, y, p, o = {}) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); ctx.font = F(800, o.s || 44); const w = ctx.measureText(s).width + 70, h = (o.s || 44) * 2; ctx.fillStyle = '#fff'; ctx.strokeStyle = OUT; ctx.lineWidth = 6;
  if (o.think) { for (const [dx, dy, r] of [[-w / 2 + 40, h / 2 + 30, 18], [-w / 2 + 10, h / 2 + 62, 11]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, 7); ctx.fill(); ctx.stroke(); } }
  rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke(); text(ctx, s, x, y + 3, { s: o.s || 44, w: 800, c: o.c || OUT, shadow: false }); ctx.restore(); }
function cut(ctx, title, sub, t, a) { const lt = t - a; ctx.fillStyle = '#10202a'; ctx.fillRect(0, 0, W, H); dust(ctx, t, 'rgba(160,220,255,A)', 24);
  title && text(ctx, title, W / 2, 900 - (1 - eo(lt / .5)) * 30, { s: 110, w: 800, c: '#fff', alpha: eo(lt / .4), ls: mix(20, 2, eo(lt / .6)) }); sub && text(ctx, sub, W / 2, 1010, { s: 40, w: 600, c: '#9fe6d6', alpha: eo((lt - .2) / .4), ls: 6 }); }


