// Reels 1080×1920 — Fim da escala 6x1 (EC 141/2026). window.grab(t) → JPEG.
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
function shield(ctx, x, y, s, p, col) { ctx.save(); pop(ctx, p, x, y); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .55, -s * .75, s * .85, -s * .8, s * .85, -s * .8); ctx.lineTo(s * .85, -s * .1); ctx.bezierCurveTo(s * .85, s * .5, s * .3, s * .85, 0, s); ctx.bezierCurveTo(-s * .3, s * .85, -s * .85, s * .5, -s * .85, -s * .1); ctx.lineTo(-s * .85, -s * .8); ctx.bezierCurveTo(-s * .85, -s * .8, -s * .55, -s * .75, 0, -s); ctx.closePath();
  const g = ctx.createLinearGradient(0, -s, 0, s); g.addColorStop(0, col); g.addColorStop(1, '#8a6a2a'); ctx.fillStyle = g; ctx.shadowColor = 'rgba(227,181,91,.5)'; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowBlur = 0; text(ctx, 'R$', 0, 6, { s: s * .62, w: 800, c: '#0a1628', shadow: false }); ctx.restore(); }
function doc(ctx, x, y, s, p) { ctx.save(); pop(ctx, p, x, y); ctx.translate(x - s / 2, y - s * .65); rr(ctx, 0, 0, s, s * 1.3, 14); ctx.fillStyle = '#f4f1ea'; ctx.fill(); ctx.fillStyle = '#c9c2b2'; for (let i = 0; i < 6; i++) ctx.fillRect(s * .15, s * (.25 + i * .15), s * (i === 5 ? .45 : .7), s * .05);
  ctx.beginPath(); ctx.arc(s * .74, s * 1.08, s * .15, 0, 7); ctx.fillStyle = C.gold; ctx.fill(); ctx.restore(); }
function lock(ctx, x, y, s, p) { ctx.save(); pop(ctx, p, x, y); ctx.translate(x, y); ctx.strokeStyle = C.green; ctx.lineWidth = s * .14; ctx.beginPath(); ctx.arc(0, -s * .25, s * .33, Math.PI, 0); ctx.lineTo(s * .33, 0); ctx.moveTo(-s * .33, 0); ctx.lineTo(-s * .33, -s * .25); ctx.stroke(); rr(ctx, -s * .55, -s * .05, s * 1.1, s * .8, 12); ctx.fillStyle = C.green; ctx.fill(); ctx.fillStyle = '#0a1628'; ctx.beginPath(); ctx.arc(0, s * .3, s * .1, 0, 7); ctx.fill(); ctx.restore(); }

// ── cenas (tempos absolutos)
const SC = [
  { id: 'hook', at: 0, draw(ctx, t) {
    pill(ctx, '16 DE DEZEMBRO', W / 2, 330, C.gold, ap(t, w('16') - .1, .5), { s: 40 });
    const p = ap(t, .15, .7); ctx.save(); pop(ctx, p, W / 2, 700); text(ctx, '6x1', W / 2, 700, { s: 330, w: 800, c: C.text }); ctx.restore();
    const q = ap(t, w('fim') - .15, .35); if (q > 0) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(239,83,80,.6)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(230, 840); ctx.lineTo(mix(230, 850, eo(q)), mix(840, 560, eo(q))); ctx.stroke(); ctx.restore(); }
    pill(ctx, 'CHEGOU AO FIM', W / 2, 960, C.red, ap(t, w('fim') + .05, .45), { s: 46 });
    const r = ap(t, w('veja') - .1, .5); if (r > 0) { ctx.save(); enter(ctx, r); text(ctx, 'O que muda pra você?', W / 2, 1130, { s: 66, w: 800, c: C.gold2 }); ctx.restore(); }
  } },
  { id: 'regra', at: w('com') - .3, draw(ctx, t) {
    const p = ap(t, w('com') - .2, .55); ctx.save(); pop(ctx, p, W / 2, 320); rr(ctx, W / 2 - 300, 260, 600, 120, 20); ctx.fillStyle = 'rgba(227,181,91,.12)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.gold; ctx.setLineDash([14, 8]); ctx.stroke(); ctx.setLineDash([]);
    text(ctx, 'EC 141/2026', W / 2, 322, { s: 64, w: 800, c: C.gold, ls: 3 }); ctx.restore();
    const DAYS = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM']; const s = 170, gap = 18, x0 = (W - (4 * s + 3 * gap)) / 2;
    DAYS.forEach((d, i) => { const off = i >= 5; const at = off ? w('dois') + (i - 5) * .12 : w('cinco') + i * .1; const row = i < 4 ? 0 : 1; const xx = row === 0 ? x0 + i * (s + gap) : (W - (3 * s + 2 * gap)) / 2 + (i - 4) * (s + gap); calDay(ctx, xx, 470 + row * (s * 1.25 + 30), s, d, off ? 'off' : 'work', ap(t, at, .4)); });
    const q = ap(t, w('remunerado') - .1, .5); if (q > 0) { ctx.save(); pop(ctx, q, W / 2, 1090); text(ctx, '5x2', W / 2, 1090, { s: 150, w: 800, c: C.text }); ctx.restore(); }
    pill(ctx, '2 DIAS DE DESCANSO REMUNERADO', W / 2, 1220, C.green, ap(t, w('remunerado') + .1, .45), { s: 34 });
  } },
  { id: 'horas', at: w('o', 2) - .3, draw(ctx, t) {
    const p = ap(t, w('limite') - .2); ctx.save(); enter(ctx, p); text(ctx, 'LIMITE SEMANAL', W / 2, 300, { s: 48, w: 800, c: C.mute, ls: 6 }); ctx.restore();
    const t44 = w('44'), t42 = w('42'), t40 = w('40'); let n = 44; if (t > t42 - .3) n = Math.round(mix(44, 42, eo(lin(t, t42 - .3, t42 + .2))));
    const a = ap(t, t44 - .25, .4); if (a > 0) { ctx.save(); pop(ctx, a, W / 2, 560); text(ctx, String(n), W / 2 - 60, 560, { s: 300, w: 800, c: n === 42 ? C.gold : C.text }); text(ctx, 'h', W / 2 + 200, 610, { s: 130, w: 700, c: C.mute }); ctx.restore(); }
    // linha do tempo
    const q = ap(t, w('agora') - .1, .5); if (q > 0) { ctx.save(); ctx.globalAlpha *= eo(q); ctx.strokeStyle = C.line; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(200, 860); ctx.lineTo(mix(200, 880, eo(lin(t, w('agora'), t40 + .3))), 860); ctx.stroke(); ctx.restore(); }
    const steps = [{ x: 270, d: 'até 15/12/2026', h: '44h', at: w('agora') - .1, c: C.mute, old: true }, { x: 540, d: '16/12/2026', h: '42h', at: w('agora') + .05, c: C.gold }, { x: 810, d: '16/12/2027', h: '40h', at: w('2027') - .2, c: C.green }];
    steps.forEach(s => { const r = ap(t, s.at, .45); if (r <= 0) return; ctx.save(); pop(ctx, r, s.x, 860); ctx.beginPath(); ctx.arc(s.x, 860, 22, 0, 7); ctx.fillStyle = s.c; ctx.fill(); text(ctx, s.h, s.x, 960, { s: 80, w: 800, c: s.c }); text(ctx, s.d, s.x, 1040, { s: 30, w: 600, c: C.mute, max: 250 });
      if (s.old) { ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(s.x - 70, 985); ctx.lineTo(s.x + 70, 935); ctx.stroke(); } ctx.restore(); });
    pill(ctx, 'SEM REDUÇÃO PROPORCIONAL PARA QUEM JÁ FAZ ATÉ 40h', W / 2, 1180, C.blue, ap(t, w('2027') + .4, .45), { s: 26, fill: false, ls: 1 });
  } },
  { id: 'salario', at: w('e', 3) - .35, draw(ctx, t) {
    pill(ctx, '⚠ ATENÇÃO', W / 2, 310, C.gold, ap(t, w('atencao') - .2, .45), { s: 46 });
    shield(ctx, W / 2, 640, 210, ap(t, w('reducao') - .1, .55), C.gold2);
    const p = ap(t, w('nao', 1) - .1, .45); if (p > 0) { ctx.save(); enter(ctx, p); card(ctx, 110, 920, 860, 260); text(ctx, 'Menos horas', W / 2, 990, { s: 58, w: 700, c: C.text }); text(ctx, '≠', W / 2, 1060, { s: 70, w: 800, c: C.gold });
      const q = ap(t, w('salario') - .1, .4); ctx.globalAlpha *= .3 + .7 * q; text(ctx, 'salário menor', W / 2, 1130, { s: 58, w: 800, c: C.red }); if (q > 0) { ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(300, 1132); ctx.lineTo(mix(300, 780, eo(q)), 1132); ctx.stroke(); } ctx.restore(); }
  } },
  { id: 'acordo', at: w('acordo') - .3, draw(ctx, t) {
    doc(ctx, W / 2, 430, 190, ap(t, w('acordo') - .15, .5));
    pill(ctx, 'ACORDO OU CONVENÇÃO COLETIVA', W / 2, 640, C.gold, ap(t, w('coletiva') - .2, .45), { s: 32 });
    const p = ap(t, w('reorganizar') - .1, .45); if (p > 0) { ctx.save(); enter(ctx, p); card(ctx, 110, 730, 860, 170); text(ctx, 'pode reorganizar', W / 2, 790, { s: 52, w: 700 }); text(ctx, 'as horas de cada dia', W / 2, 850, { s: 44, w: 600, c: C.mute }); ctx.restore(); }
    const q = ap(t, w('mas') - .1, .45); if (q > 0) { ctx.save(); enter(ctx, q); card(ctx, 110, 940, 860, 260, { stroke: 'rgba(74,222,128,.6)', fill: 'rgba(20,60,45,.85)' }); ctx.restore(); lock(ctx, 250, 1060, 120, ap(t, w('continuam') - .2, .45));
      ctx.save(); enter(ctx, q); text(ctx, '2 dias de descanso', 610, 1035, { s: 50, w: 800, c: C.text, max: 560 }); text(ctx, 'GARANTIDOS', 610, 1105, { s: 54, w: 800, c: C.green, ls: 4 }); ctx.restore(); }
  } },
  { id: 'extras', at: w('se') - .3, draw(ctx, t) {
    const p = ap(t, w('empresa') - .2); ctx.save(); enter(ctx, p); text(ctx, 'Empresa não se adaptou?', W / 2, 310, { s: 64, w: 800, c: C.text, max: 960 }); ctx.restore();
    // barra semanal: 42h base + excedente
    const bx = 140, bw = 800, by = 520, bh = 130; const g = ap(t, w('adaptou') - .1, .6); if (g > 0) { ctx.save(); ctx.globalAlpha *= eo(g); rr(ctx, bx, by, bw, bh, 24); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fill();
      const base = bw * 42 / 44 * .86; const f1 = eo(lin(t, w('adaptou'), w('acima'))); rr(ctx, bx, by, base * f1, bh, 24); ctx.fillStyle = C.gold; ctx.fill();
      const f2 = eo(lin(t, w('acima'), w('limite', 2) + .3)); if (f2 > 0) { ctx.fillStyle = C.red; rr(ctx, bx + base - 10, by, (bw - base + 10) * f2, bh, [0, 24, 24, 0]); ctx.fill(); }
      text(ctx, '42h', bx + base / 2, by + bh / 2, { s: 64, w: 800, c: '#0a1628', shadow: false }); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(bx + base, by - 40); ctx.lineTo(bx + base, by + bh + 40); ctx.stroke(); ctx.setLineDash([]);
      text(ctx, 'novo limite', bx + base, by - 66, { s: 30, w: 700, c: C.mute }); ctx.restore(); }
    const q = ap(t, w('pagamento') - .2, .45); if (q > 0) { ctx.save(); pop(ctx, q, W / 2, 870); text(ctx, '+ HORAS EXTRAS', W / 2, 870, { s: 96, w: 800, c: C.red, max: 960 }); ctx.restore(); }
    const r = ap(t, w('pagamento') + .4, .45); if (r > 0) { ctx.save(); enter(ctx, r); text(ctx, 'com adicional de, no mínimo, 50%', W / 2, 980, { s: 40, w: 600, c: C.mute }); text(ctx, '(CF, art. 7º, XVI)', W / 2, 1040, { s: 34, w: 500, c: C.mute }); ctx.restore(); }
  } },
  { id: 'cta', at: w('salve') - .3, draw(ctx, t) {
    const p = ap(t, w('salve') - .15, .5); ctx.save(); pop(ctx, p, W / 2, 520);
    ctx.translate(W / 2, 520); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-90, -130); ctx.lineTo(90, -130); ctx.lineTo(90, 130); ctx.lineTo(0, 60); ctx.lineTo(-90, 130); ctx.closePath(); ctx.shadowColor = 'rgba(227,181,91,.6)'; ctx.shadowBlur = 40; ctx.fill(); ctx.restore();
    const q = ap(t, w('salve'), .45); if (q > 0) { ctx.save(); enter(ctx, q); text(ctx, 'SALVE', W / 2, 760, { s: 110, w: 800, c: C.text, ls: 8 }); ctx.restore(); }
    const r = ap(t, w('mande') - .1, .45); if (r > 0) { ctx.save(); enter(ctx, r); text(ctx, 'e mande pra quem', W / 2, 880, { s: 56, w: 600, c: C.mute }); text(ctx, 'ainda trabalha na 6x1', W / 2, 950, { s: 60, w: 800, c: C.gold2 }); ctx.restore(); }
    const s = ap(t, VEND + .1, .6); if (s > 0) { ctx.save(); ctx.globalAlpha *= eo(s); card(ctx, 90, 1080, 900, 170, { r: 22 }); text(ctx, 'Conteúdo informativo. Base: EC 141/2026.', W / 2, 1140, { s: 31, w: 600, c: C.text, max: 840 }); text(ctx, 'Acompanhe eventuais decisões do STF sobre a transição.', W / 2, 1192, { s: 27, w: 500, c: C.mute, max: 840 }); ctx.restore(); }
  } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas (2–4 palavras, palavra ativa em dourado)
const GROUPS = []; { let g = []; WORDS.forEach(x => { g.push(x); if (/[.,:?!]$/.test(x.text) || g.length >= 4) { GROUPS.push(g); g = []; } }); if (g.length) GROUPS.push(g); }
function captions(ctx, t) { let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, b = GROUPS[i + 1] ? GROUPS[i + 1][0].a - .08 : GROUPS[i].at(-1).b + .5; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const p = ap(t, g[0].a - .08, .18); ctx.save(); ctx.font = F(800, 64); const sp = 18; const ws = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); const sc = Math.min(1, 940 / tw);
  ctx.translate(W / 2, 1420); ctx.scale(sc * mix(.85, 1, eob(p)), sc * mix(.85, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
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
