// Vídeo vertical 1080×1920 — caso clínico de pediatria com o visual do Med por Gen Z. window.grab(t) → JPEG.
const W = 1080, H = 1920;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const TL = window.TL;
const C = { ink: '#111111', ink2: '#3c3c46', mute: '#6e6e7a', bg: '#fbf8f1', soft: '#f1ecdf', card: '#ffffff', lime: '#c8ff3d', sky: '#5ad1ff', skyBg: '#d8f3ff', coral: '#ff7a66', sun: '#ffd23f', lilac: '#b59bff', red: '#e5484d', green: '#2fb36d' };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - cl(x), 3);
const eio = x => (x = cl(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eob = x => { x = cl(x); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const mix = (a, b, x) => a + (b - a) * x;
const rnd = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const HF = 'Bri', BF = 'DM';
const F = (w, s, f = BF) => `${w} ${s}px ${f}`;
const nrm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^0-9a-z]/g, '');
const ap = (lt, t0, d = .45) => lin(lt, t0, t0 + d);

// ── imagens (desenhos do site)
const IMG = {};
async function loadImgs() { const names = ['baby', 'bottle', 'steth', 'micro', 'ecg', 'heart', 'pill', 'chart', 'brain', 'shield', 'kid', 'syringe', 'cell', 'dna', 'star', 'sparkle', 'logo'];
  await Promise.all(names.map(k => new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = () => { console.error('img', k); r(); }; i.src = 'media/' + k + (k === 'logo' ? '.png' : '.svg'); }))); }

// ── desenho básico
function rr(ctx, x, y, w, h, r = 22) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function card(ctx, x, y, w, h, o = {}) { ctx.save(); const sh = o.sh ?? 10; rr(ctx, x + sh, y + sh, w, h, o.r ?? 28); ctx.fillStyle = C.ink; ctx.fill(); rr(ctx, x, y, w, h, o.r ?? 28); ctx.fillStyle = o.fill || C.card; ctx.fill(); ctx.lineWidth = o.lw || 5; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); }
function text(ctx, s, x, y, o = {}) { ctx.save(); let sz = o.s || 44; const fam = o.h ? HF : BF; ctx.font = F(o.w || 600, sz, fam); ctx.textAlign = o.a || 'left'; ctx.textBaseline = o.b || 'middle';
  if (o.ls) ctx.letterSpacing = o.ls + 'px'; if (o.max) while (ctx.measureText(s).width > o.max && sz > 12) { sz -= 1; ctx.font = F(o.w || 600, sz, fam); }
  ctx.globalAlpha *= o.alpha ?? 1; ctx.fillStyle = o.c || C.ink; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w; }
// texto com quebra; *trecho* ganha marca-texto (o.hl)
function wrap(ctx, s, x, y, maxW, o = {}) { const sz = o.s || 42, lh = o.lh || sz * 1.28; ctx.save(); ctx.textBaseline = 'top'; ctx.globalAlpha *= o.alpha ?? 1; const fam = o.h ? HF : BF;
  const toks = []; let hl = false; s.split(' ').forEach(w => { const st = w.startsWith('*'); if (st) hl = true; const en = /\*[.,:;!?]?$/.test(w); toks.push({ w: w.replace(/\*/g, ''), hl }); if (en) hl = false; });
  const lines = [[]]; let cx = 0; const sp = sz * .27;
  toks.forEach(tk => { ctx.font = F(tk.hl ? 800 : (o.w || 500), sz, fam); const tw = ctx.measureText(tk.w).width; if (cx + tw > maxW && cx > 0) { lines.push([]); cx = 0; } lines[lines.length - 1].push({ ...tk, tw, x: cx }); cx += tw + sp; });
  lines.forEach((ln, i) => { const lw = ln.length ? ln[ln.length - 1].x + ln[ln.length - 1].tw : 0; const ox = o.a === 'center' ? x - lw / 2 : x; const yy = y + i * lh;
    ln.forEach((tk, j) => { if (tk.hl) { ctx.fillStyle = o.hl || C.lime; const nx = ln[j + 1] && ln[j + 1].hl ? ln[j + 1].x - tk.x : tk.tw + 8; ctx.fillRect(ox + tk.x - 4, yy + sz * .12, nx, sz * 1.02); } });
    ln.forEach(tk => { ctx.font = F(tk.hl ? 800 : (o.w || 500), sz, fam); ctx.fillStyle = o.c || C.ink; ctx.fillText(tk.w, ox + tk.x, yy); }); });
  ctx.restore(); return lines.length * lh; }
function enter(ctx, p, dx = 0, dy = 40) { ctx.globalAlpha *= eo(p); ctx.translate((1 - eo(p)) * dx, (1 - eo(p)) * dy); }
function pop(ctx, p, x, y) { const s = eob(p); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); ctx.globalAlpha *= cl(p * 2.5); }
function chip(ctx, s, x, y, o = {}) { const p = o.p ?? 1; if (p <= 0) return 0; ctx.save(); const sz = o.s || 32; ctx.font = F(800, sz, o.h === false ? BF : HF); if (o.ls) ctx.letterSpacing = o.ls + 'px'; const tw = ctx.measureText(s).width; const w = tw + sz * 1.4, h = sz * 1.75;
  const x0 = o.a === 'left' ? x : o.a === 'right' ? x - w : x - w / 2; ctx.translate(x0 + w / 2, y); ctx.rotate((o.rot || 0) * Math.PI / 180); if (o.pop !== false) { const k = eob(p); ctx.scale(k, k); } ctx.globalAlpha *= cl(p * 2.5);
  rr(ctx, -w / 2 + 5, -h / 2 + 5, w, h, h / 2); ctx.fillStyle = C.ink; ctx.fill(); rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.fill || C.lime; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.fillStyle = o.c || C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 3); ctx.restore(); return w; }
function sticker(ctx, k, x, y, sz, p, o = {}) { const im = IMG[k]; if (!im || p <= 0) return; ctx.save(); const bob = o.bob === false ? 0 : Math.sin((o.t || 0) * 2 + x * .01) * 8; ctx.translate(x, y + bob); ctx.rotate(((o.rot || 0) + (o.t !== undefined ? Math.sin(o.t * 1.3 + y) * 2 : 0)) * Math.PI / 180); const s = eob(p); ctx.scale(s, s); ctx.globalAlpha *= cl(p * 2.5); ctx.drawImage(im, -sz / 2, -sz / 2, sz, sz); ctx.restore(); }
function title(ctx, s, lt, o = {}) { const p = ap(lt, o.at ?? 0, .6); if (p <= 0) return; ctx.save(); enter(ctx, p, -60, 0); const y = o.y ?? 330, sz = o.s || 84;
  if (o.kick) chip(ctx, o.kick, 90, y - 92, { a: 'left', s: 28, fill: o.kc || C.sky, p: ap(lt, (o.at ?? 0) + .1), rot: -2, ls: 2 });
  ctx.font = F(800, sz, HF); const w = Math.min(900, ctx.measureText(s).width); ctx.fillStyle = o.ac || C.lime; ctx.fillRect(84, y + 6, (w + 14) * eo(lin(lt, (o.at ?? 0) + .2, (o.at ?? 0) + .9)), sz * .42);
  text(ctx, s, 90, y, { h: 1, w: 800, s: sz, max: 900 }); ctx.restore(); }
function arrowV(ctx, x, y1, y2, p) { if (p <= 0) return; const y = mix(y1, y2, eo(p)); ctx.save(); ctx.strokeStyle = C.ink; ctx.fillStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y - 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x - 16, y - 18); ctx.lineTo(x + 16, y - 18); ctx.closePath(); ctx.fill(); ctx.restore(); }
// hemácia (disco bicôncavo)
function rbc(ctx, x, y, r, p = 1, col = '#e5484d') { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const s = eob(p); ctx.scale(s, s); ctx.globalAlpha *= cl(p * 2.5);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = Math.max(3, r * .08); ctx.strokeStyle = C.ink; ctx.stroke();
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * .55); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * .6, 0, 7); ctx.fill(); ctx.restore(); }
function check(ctx, x, y, ok, p) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const s = eob(p); ctx.scale(s, s); ctx.globalAlpha *= cl(p * 2.5); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fillStyle = ok ? C.lime : '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); if (ok) { ctx.moveTo(-13, 1); ctx.lineTo(-3, 12); ctx.lineTo(15, -11); } else { ctx.moveTo(-11, -11); ctx.lineTo(11, 11); ctx.moveTo(11, -11); ctx.lineTo(-11, 11); } ctx.stroke(); ctx.restore(); }

function bg(ctx, t, o = {}) { ctx.fillStyle = o.fill || C.bg; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.fillStyle = 'rgba(17,17,17,.07)'; for (let y = 30; y < H; y += 54) for (let x = 30; x < W; x += 54) { ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); } ctx.restore();
  ctx.save(); ctx.globalAlpha = .55; ctx.fillStyle = o.blob || C.skyBg; const bx = 900 + Math.sin(t * .4) * 30, by = 520 + Math.cos(t * .3) * 30; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2, r = 300 + Math.sin(a * 3 + t * .8) * 26 + Math.cos(a * 2 - t * .5) * 18; const px = bx + Math.cos(a) * r, py = by + Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.fill();
  const cx = 120 + Math.cos(t * .35) * 30, cy = 1380 + Math.sin(t * .3) * 30; ctx.fillStyle = o.blob2 || '#efe9da'; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2, r = 240 + Math.sin(a * 3 - t * .7) * 22; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.fill(); ctx.restore(); }

// ── cenas
const S = {
  gancho: { draw(ctx, lt, h, t) {
    chip(ctx, 'AMBULATÓRIO DE PEDIATRIA', W / 2, 380, { s: 34, fill: C.sky, p: ap(lt, .1), ls: 2 });
    ctx.save(); const p = ap(lt, .3, .7); enter(ctx, p, 0, 60); text(ctx, 'Caso clínico', W / 2, 540, { h: 1, w: 800, s: 150, a: 'center' }); ctx.restore();
    ctx.save(); const p2 = ap(lt, .55, .7); enter(ctx, p2, 0, 60); ctx.fillStyle = C.lime; const ww = 640; ctx.fillRect(W / 2 - ww / 2, 612, ww * eo(lin(lt, .7, 1.3)), 96); text(ctx, 'do dia a dia', W / 2, 662, { h: 1, w: 800, s: 110, a: 'center' }); ctx.restore();
    sticker(ctx, 'baby', W / 2, 1010, 380, ap(lt, .8, .6), { t, rot: -6 }); sticker(ctx, 'steth', 230, 880, 200, ap(lt, 1.1, .6), { t, rot: 10 }); sticker(ctx, 'bottle', 860, 900, 210, ap(lt, 1.3, .6), { t, rot: -12 });
    chip(ctx, 'CAI MUITO EM PROVA', W / 2, 1290, { s: 44, fill: C.sun, p: ap(lt, h.w('prova') - .1, .5), rot: -4 });
    ctx.save(); const p3 = ap(lt, h.w('tente') - .1); enter(ctx, p3); card(ctx, 140, 1380, 800, 130, { fill: C.card }); text(ctx, 'Tente resolver antes de mim', W / 2, 1446, { h: 1, w: 800, s: 50, a: 'center', max: 740 }); ctx.restore(); } },

  historia: { draw(ctx, lt, h, t) {
    title(ctx, 'O paciente', lt, { kick: 'HISTÓRIA', y: 330 });
    const p = ap(lt, .1, .6); ctx.save(); enter(ctx, p); card(ctx, 90, 430, 900, 300); ctx.save(); rr(ctx, 90, 430, 900, 300, 28); ctx.clip(); ctx.fillStyle = C.skyBg; ctx.fillRect(90, 430, 300, 300); ctx.restore(); ctx.beginPath(); ctx.moveTo(390, 430); ctx.lineTo(390, 730); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke();
    sticker(ctx, 'baby', 240, 580, 230, ap(lt, .3, .6), { t, bob: false }); text(ctx, 'Pedro', 430, 520, { h: 1, w: 800, s: 86 }); text(ctx, '1 ano e 6 meses', 432, 600, { w: 600, s: 44, c: C.ink2 }); chip(ctx, 'Puericultura', 432, 676, { a: 'left', s: 30, fill: C.sky, p: ap(lt, h.w('puericultura') - .1), pop: true }); ctx.restore();
    // fala da mãe
    const pm = ap(lt, h.w('mae') - .1); if (pm > 0) { ctx.save(); enter(ctx, pm, 0, 30); card(ctx, 90, 790, 900, 160, { fill: '#fff' }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(180, 790); ctx.lineTo(205, 760); ctx.lineTo(230, 790); ctx.fill(); text(ctx, 'Mãe:', 140, 870, { w: 800, s: 40, c: C.mute }); wrap(ctx, '"Ele está *pálido* e *cansado*."', 260, 842, 700, { s: 48, w: 600 }); ctx.restore(); }
    const pc = ap(lt, h.w('come') - .1); if (pc > 0) { ctx.save(); enter(ctx, pc, 0, 30); card(ctx, 90, 1010, 420, 380, { fill: '#fff' });
      ctx.save(); ctx.translate(300, 1160); ctx.beginPath(); ctx.ellipse(0, 0, 120, 70, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 76, 42, 0, 0, 7); ctx.stroke(); ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.arc(-10, -4, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#7bc96f'; ctx.beginPath(); ctx.arc(18, 6, 10, 0, 7); ctx.fill(); ctx.restore();
      text(ctx, 'Come pouca', 300, 1290, { h: 1, w: 800, s: 46, a: 'center' }); text(ctx, 'comida', 300, 1340, { h: 1, w: 800, s: 46, a: 'center' }); ctx.restore(); }
    const pl = ap(lt, h.w('leite') - .3); if (pl > 0) { ctx.save(); enter(ctx, pl, 0, 30); card(ctx, 560, 1010, 430, 380, { fill: C.sun }); sticker(ctx, 'bottle', 775, 1125, 190, pl, { t, rot: -10 });
      const v = mix(0, 1.5, eo(lin(lt, h.w('leite') - .2, h.w('leite') + 1.2))); text(ctx, v.toFixed(1).replace('.', ',') + ' L/dia', 775, 1280, { h: 1, w: 800, s: 64, a: 'center' }); text(ctx, 'de leite de vaca', 775, 1340, { w: 700, s: 36, a: 'center' }); ctx.restore();
      chip(ctx, 'ATENÇÃO A ISSO', 775, 990, { s: 28, fill: C.coral, p: ap(lt, h.w('mamadeira') - .1), rot: 4 }); } } },

  exame: { draw(ctx, lt, h, t) {
    title(ctx, 'Exame físico', lt, { kick: 'EXAME', y: 330 });
    const rows = [['Palidez cutânea e de mucosas', 'palidez', 'SIM', C.coral], ['Icterícia', 'ictericia', 'não', '#fff'], ['Fígado ou baço aumentados', 'figado', 'não', '#fff'], ['Gânglios palpáveis', 'ganglios', 'não', '#fff'], ['Crescimento', 'crescimento', 'adequado', C.lime]];
    rows.forEach((r, i) => { const p = ap(lt, h.w(r[1]) - .15); if (p <= 0) return; const y = 460 + i * 190; ctx.save(); enter(ctx, p, 50, 0); card(ctx, 90, y, 900, 150, { fill: i === 0 ? '#fff2ee' : '#fff' }); wrap(ctx, r[0], 130, y + 75 - (r[0].length > 22 ? 52 : 26), 560, { s: 44, w: 700, h: 1 }); chip(ctx, r[2], 860, y + 75, { s: 34, fill: r[3], p: ap(lt, h.w(r[1]) + .25), h: false }); ctx.restore(); });
    sticker(ctx, 'steth', 900, 320, 170, ap(lt, .3), { t, rot: 12 }); } },

  lab: { draw(ctx, lt, h, t) {
    title(ctx, 'Exames', lt, { kick: 'LABORATÓRIO', y: 330 });
    const p = ap(lt, .1, .6); ctx.save(); enter(ctx, p); card(ctx, 70, 430, 940, 1010, { fill: '#fff' }); text(ctx, 'HEMOGRAMA E FERRO', 120, 500, { w: 800, s: 32, ls: 3, c: C.mute }); text(ctx, 'ref. 6 meses–5 anos', 960, 500, { w: 500, s: 26, a: 'right', c: C.mute }); ctx.fillStyle = C.ink; ctx.fillRect(110, 540, 860, 4); ctx.restore();
    const rows = [['Hemoglobina', '9,0 g/dL', 'dn', '≥ 11', 'hemoglobina'], ['VCM', '64 fL', 'dn', '≥ 70', 'vcm'], ['RDW', '19%', 'up', '≤ 14,5', 'rdw'], ['Plaquetas', 'normais', '', '', 'plaquetas'], ['Ferritina', '6 ng/mL', 'dn', '≥ 12', 'ferritina']];
    rows.forEach((r, i) => { const q = ap(lt, h.w(r[4]) - .15, .4); if (q <= 0) return; const y = 640 + i * 168; ctx.save(); ctx.globalAlpha *= eo(q); ctx.translate((1 - eo(q)) * 40, 0);
      if (r[2]) { ctx.fillStyle = r[2] === 'dn' ? '#ffe3dd' : '#fff4c2'; rr(ctx, 100, y - 66, 880, 132, 20); ctx.fill(); }
      text(ctx, r[0], 130, y, { h: 1, w: 800, s: 50 }); text(ctx, r[1], 800, y, { h: 1, w: 800, s: 56, a: 'right', c: r[2] ? C.red : C.ink }); if (r[2]) text(ctx, r[2] === 'dn' ? '▼' : '▲', 818, y + 2, { w: 800, s: 40, c: C.red }); text(ctx, r[3], 950, y, { w: 600, s: 34, a: 'right', c: C.mute }); ctx.restore(); });
    sticker(ctx, 'micro', 920, 330, 170, ap(lt, .3), { t, rot: -10 }); } },

  pergunta: { bg: { fill: C.sky, blob: '#8fe0ff', blob2: '#8fe0ff' }, draw(ctx, lt, h, t) {
    const ve = h.words[h.words.length - 1].end + h.off; const p = ap(lt, 0, .6);
    ctx.save(); pop(ctx, p, W / 2, 560); card(ctx, 340, 360, 400, 400, { fill: C.lime, r: 200 }); text(ctx, '?', W / 2, 575, { h: 1, w: 800, s: 300, a: 'center' }); ctx.restore();
    ctx.save(); enter(ctx, ap(lt, h.w('qual') - .1)); card(ctx, 90, 860, 900, 150); text(ctx, 'Qual o diagnóstico?', W / 2, 935, { h: 1, w: 800, s: 66, a: 'center', max: 820 }); ctx.restore();
    ctx.save(); enter(ctx, ap(lt, h.w('conduta') - .3)); card(ctx, 90, 1060, 900, 150); text(ctx, 'E a conduta?', W / 2, 1135, { h: 1, w: 800, s: 66, a: 'center' }); ctx.restore();
    const cp = ap(lt, ve - .2); if (cp > 0) { const rem = Math.max(0, h.dur - .3 - lt); const n = Math.ceil(rem); ctx.save(); pop(ctx, cp, W / 2, 1360);
      ctx.beginPath(); ctx.arc(W / 2, 1360, 90, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
      ctx.beginPath(); ctx.arc(W / 2, 1360, 90, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (rem / (h.dur - .3 - ve))); ctx.lineWidth = 16; ctx.strokeStyle = C.coral; ctx.stroke();
      text(ctx, n > 0 ? String(n) : '!', W / 2, 1366, { h: 1, w: 800, s: 96, a: 'center' }); ctx.restore(); chip(ctx, 'PAUSE E PENSE', W / 2, 1520, { s: 36, fill: C.sun, p: cp, rot: -3 }); } } },

  anemia: { draw(ctx, lt, h, t) {
    title(ctx, 'Existe anemia?', lt, { kick: 'PASSO 1', y: 330 });
    const p = ap(lt, h.w('existe') - .1); if (p > 0) { ctx.save(); enter(ctx, p); card(ctx, 90, 430, 900, 430, { fill: '#fff' }); text(ctx, 'Hemoglobina (g/dL)', 130, 490, { w: 700, s: 36, c: C.mute });
      const x0 = 150, x1 = 930, v2x = v => mix(x0, x1, (v - 6) / 8); ctx.fillStyle = '#ffe3dd'; ctx.fillRect(x0, 600, v2x(11) - x0, 60); ctx.fillStyle = '#e6f8c4'; ctx.fillRect(v2x(11), 600, x1 - v2x(11), 60); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.strokeRect(x0, 600, x1 - x0, 60);
      [6, 8, 10, 12, 14].forEach(v => text(ctx, String(v), v2x(v), 700, { w: 600, s: 30, a: 'center', c: C.mute }));
      const pl = ap(lt, h.w('abaixo') - .1); if (pl > 0) { ctx.save(); ctx.globalAlpha *= eo(pl); ctx.fillStyle = C.ink; ctx.fillRect(v2x(11) - 4, 570, 8, 120); text(ctx, 'limite: 11', v2x(11), 552, { w: 800, s: 34, a: 'center' }); ctx.restore(); }
      const pp = ap(lt, h.w('anemia', h.w('abaixo')) - .2, .6); if (pp > 0) { const x = mix(x1, v2x(9), eo(pp)); ctx.save(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(x, 600); ctx.lineTo(x - 20, 570); ctx.lineTo(x + 20, 570); ctx.fill(); ctx.beginPath(); ctx.arc(x, 630, 20, 0, 7); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); text(ctx, 'Pedro: 9', x, 790, { h: 1, w: 800, s: 46, a: 'center', c: C.red, alpha: eo(pp) }); } ctx.restore(); }
    chip(ctx, 'SIM: ANEMIA', W / 2, 920, { s: 44, fill: C.coral, p: ap(lt, h.w('anemia', h.w('abaixo')) + .3), rot: -2 });
    const pm = ap(lt, h.w('microcitica') - .2); if (pm > 0) { ctx.save(); enter(ctx, pm); card(ctx, 90, 1010, 900, 430, { fill: '#fff' });
      rbc(ctx, 310, 1190, 110, ap(lt, h.w('microcitica')), '#ef6a6e'); text(ctx, 'normal', 310, 1360, { w: 700, s: 38, a: 'center', c: C.mute });
      rbc(ctx, 760, 1210, 66, ap(lt, h.w('microcitica') + .3)); text(ctx, 'Pedro', 760, 1360, { w: 800, s: 38, a: 'center', c: C.red });
      chip(ctx, 'MICROCÍTICA (VCM 64)', W / 2, 1060, { s: 32, fill: C.lime, p: ap(lt, h.w('pequenas') - .1) }); ctx.restore(); } } },

  ferro: { draw(ctx, lt, h, t) {
    title(ctx, 'De onde vem?', lt, { kick: 'PASSO 2', y: 330 });
    const pr = ap(lt, h.w('rdw') - .1); if (pr > 0) { ctx.save(); enter(ctx, pr); card(ctx, 90, 430, 900, 450, { fill: '#fff' }); text(ctx, 'RDW alto', 130, 495, { h: 1, w: 800, s: 54 }); text(ctx, '= hemácias de tamanhos variados', 130, 555, { w: 600, s: 36, c: C.ink2 });
      const sizes = [44, 70, 32, 58, 38, 78, 48, 30, 64]; sizes.forEach((r, i) => rbc(ctx, 170 + i * 92 + (i % 2) * 8, 730 + (i % 2 ? 40 : -20), r * .78, ap(lt, h.w('tamanhos') - .3 + i * .07, .4))); ctx.restore(); }
    const pf = ap(lt, h.w('ferritina') - .1); if (pf > 0) { ctx.save(); enter(ctx, pf); card(ctx, 90, 940, 900, 440, { fill: '#fff' }); text(ctx, 'Ferritina baixa', 130, 1005, { h: 1, w: 800, s: 54 }); text(ctx, '= estoque de ferro vazio', 130, 1065, { w: 600, s: 36, c: C.ink2 });
      // tanque
      const tx = 620, ty = 1110, tw = 300, th = 230; ctx.lineWidth = 6; ctx.strokeStyle = C.ink; rr(ctx, tx, ty, tw, th, 26); ctx.fillStyle = '#f4f1e8'; ctx.fill(); const lv = mix(.85, .06, eo(lin(lt, h.w('estoque') - .2, h.w('estoque') + 1))); ctx.save(); rr(ctx, tx, ty, tw, th, 26); ctx.clip(); ctx.fillStyle = '#b5674a'; ctx.fillRect(tx, ty + th * (1 - lv), tw, th * lv); ctx.restore(); rr(ctx, tx, ty, tw, th, 26); ctx.stroke(); text(ctx, 'Fe', tx + tw / 2, ty + th / 2, { h: 1, w: 800, s: 70, a: 'center', c: 'rgba(17,17,17,.25)' });
      text(ctx, '6 ng/mL', 360, 1240, { h: 1, w: 800, s: 70, a: 'center', c: C.red }); ctx.restore(); }
    chip(ctx, 'FALTA DE FERRO', W / 2, 1470, { s: 54, fill: C.lime, p: ap(lt, h.w('falta') - .1), rot: -3 }); } },

  causa: { draw(ctx, lt, h, t) {
    title(ctx, 'A causa', lt, { kick: 'PASSO 3', y: 330 }); text(ctx, 'está na história', 92, 430, { w: 600, s: 44, c: C.ink2, alpha: eo(ap(lt, .4)) });
    sticker(ctx, 'bottle', 850, 380, 230, ap(lt, .3, .6), { t, rot: 14 });
    const items = [['pouco', 'Tem *pouco ferro*'], ['atrapalha', '*Atrapalha a absorção* do ferro dos alimentos'], ['excesso', 'Em excesso, *toma o lugar* da comida']];
    items.forEach((it, i) => { const p = ap(lt, h.w(it[0]) - .15); if (p <= 0) return; const y = 540 + i * 300; ctx.save(); enter(ctx, p, 60, 0); card(ctx, 90, y, 900, 250, { fill: '#fff' }); ctx.beginPath(); ctx.arc(170, y + 125, 46, 0, 7); ctx.fillStyle = C.sky; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); text(ctx, String(i + 1), 170, y + 129, { h: 1, w: 800, s: 54, a: 'center' }); wrap(ctx, it[1], 250, y + 125 - (it[1].length > 30 ? 56 : 30), 700, { s: 48, w: 600 }); ctx.restore(); }); } },

  mentzer: { draw(ctx, lt, h, t) {
    chip(ctx, 'PEGADINHA DE PROVA', 90, 250, { a: 'left', s: 32, fill: C.sun, p: ap(lt, 0), rot: -2, ls: 2 });
    ctx.save(); enter(ctx, ap(lt, .2, .6)); wrap(ctx, 'Nem toda *microcitose* é falta de ferro', 90, 310, 900, { h: 1, s: 66, w: 800 }); ctx.restore();
    chip(ctx, 'Diferencial: traço talassêmico', W / 2, 560, { s: 38, fill: C.lilac, p: ap(lt, h.w('traco') - .2), h: false });
    const pf = ap(lt, h.w('mentzer') - .2); if (pf > 0) { ctx.save(); enter(ctx, pf); card(ctx, 90, 650, 900, 280, { fill: '#fff' }); text(ctx, 'ÍNDICE DE MENTZER', W / 2, 715, { w: 800, s: 32, ls: 3, a: 'center', c: C.mute });
      text(ctx, 'VCM', 330, 830, { h: 1, w: 800, s: 80, a: 'center' }); text(ctx, '÷', W / 2, 830, { h: 1, w: 800, s: 80, a: 'center' }); text(ctx, 'hemácias', 750, 812, { h: 1, w: 800, s: 64, a: 'center' }); text(ctx, '(milhões/mm³)', 750, 870, { w: 600, s: 28, a: 'center', c: C.mute }); ctx.restore(); }
    const pa = ap(lt, h.w('acima') - .15), pb = ap(lt, h.w('abaixo') - .15), tp = h.w('pedro'); const hiA = ap(lt, h.w('16') - .2);
    if (pa > 0) { ctx.save(); enter(ctx, pa, -40, 0); card(ctx, 90, 990, 430, 220, { fill: hiA > 0 ? C.lime : '#fff' }); text(ctx, '> 13', 305, 1065, { h: 1, w: 800, s: 76, a: 'center' }); text(ctx, 'ferropriva', 305, 1150, { w: 700, s: 42, a: 'center' }); ctx.restore(); }
    if (pb > 0) { ctx.save(); enter(ctx, pb, 40, 0); card(ctx, 560, 990, 430, 220, { fill: '#fff' }); ctx.globalAlpha *= hiA > 0 ? mix(1, .45, eo(hiA)) : 1; text(ctx, '< 13', 775, 1065, { h: 1, w: 800, s: 76, a: 'center' }); text(ctx, 'talassemia', 775, 1150, { w: 700, s: 42, a: 'center' }); ctx.restore(); }
    const pp = ap(lt, tp - .15); if (pp > 0) { ctx.save(); enter(ctx, pp); card(ctx, 90, 1270, 900, 200, { fill: C.sun }); text(ctx, 'Pedro: hemácias 4,0 milhões', W / 2, 1325, { w: 700, s: 36, a: 'center' });
      text(ctx, '64 ÷ 4,0 = ' + (hiA > 0 ? '16' : '…'), W / 2, 1405, { h: 1, w: 800, s: 72, a: 'center' }); ctx.restore(); } } },

  diag: { bg: { blob: '#ffd9d1', blob2: '#e6f8c4' }, draw(ctx, lt, h, t) {
    chip(ctx, 'DIAGNÓSTICO', W / 2, 520, { s: 40, fill: C.sky, p: ap(lt, 0), ls: 3 });
    const p = ap(lt, h.w('anemia') - .2, .55); if (p > 0) { ctx.save(); ctx.translate(W / 2, 800); ctx.rotate(-4 * Math.PI / 180); const s = mix(1.6, 1, eob(p)); ctx.scale(s, s); ctx.globalAlpha *= cl(p * 3); card(ctx, -440, -170, 880, 340, { fill: '#fff', lw: 7, sh: 14 });
      ctx.lineWidth = 6; ctx.strokeStyle = C.coral; rr(ctx, -410, -140, 820, 280, 20); ctx.stroke(); text(ctx, 'ANEMIA', 0, -48, { h: 1, w: 800, s: 120, a: 'center', c: C.coral }); text(ctx, 'FERROPRIVA', 0, 70, { h: 1, w: 800, s: 120, a: 'center', c: C.coral, max: 760 }); ctx.restore(); }
    ctx.save(); enter(ctx, ap(lt, h.w('dieta') - .2)); wrap(ctx, 'por dieta inadequada: *excesso de leite de vaca*', W / 2, 1080, 860, { s: 54, w: 600, a: 'center' }); ctx.restore();
    sticker(ctx, 'star', 190, 520, 130, ap(lt, h.w('anemia')), { t, rot: -10 }); sticker(ctx, 'sparkle', 900, 1000, 120, ap(lt, h.w('anemia') + .2), { t }); sticker(ctx, 'bottle', 850, 1380, 200, ap(lt, h.w('leite') - .2), { t, rot: 12 }); } },

  conduta: { draw(ctx, lt, h, t) {
    title(ctx, 'Conduta', lt, { kick: 'TRATAMENTO', y: 330 });
    const cs = [['um', 'Ferro elementar VO', '*3 a 5 mg/kg/dia*, longe do leite', 'pill', C.sky], ['dois', 'Ajustar a dieta', 'Leite de vaca até *~500 mL/dia*. Carne, feijão, folhas verde-escuras e vitamina C', 'heart', C.lime], ['tres', 'Orientar a família', 'Fezes escuras são *esperadas*', 'shield', C.sun]];
    let y = 440; cs.forEach((c, i) => { const p = ap(lt, h.w(c[0]) - .15); const hh = i === 1 ? 400 : 300; if (p > 0) { ctx.save(); enter(ctx, p, 60, 0); card(ctx, 90, y, 900, hh, { fill: '#fff' }); ctx.save(); rr(ctx, 90, y, 900, 90, 28); ctx.clip(); ctx.fillStyle = c[4]; ctx.fillRect(90, y, 900, 90); ctx.restore(); ctx.fillStyle = C.ink; ctx.fillRect(90, y + 88, 900, 5);
      text(ctx, (i + 1) + '. ' + c[1], 130, y + 47, { h: 1, w: 800, s: 50, max: 680 }); sticker(ctx, c[3], 905, y + 40, 120, ap(lt, h.w(c[0]) + .2), { t, rot: 10, bob: false }); wrap(ctx, c[2], 130, y + 122, 820, { s: 44, w: 500 }); ctx.restore(); } y += hh + 40; }); } },

  seguimento: { draw(ctx, lt, h, t) {
    title(ctx, 'Seguimento', lt, { kick: 'REAVALIAÇÃO', y: 330 });
    const n1 = ap(lt, h.w('reavalie') - .1), n2 = ap(lt, h.w('depois') - .15), n3 = ap(lt, h.w('melhorar') - .4);
    ctx.save(); ctx.fillStyle = C.ink; ctx.fillRect(146, 530, 8, 500 * eo(lin(lt, h.w('reavalie'), h.w('melhorar')))); ctx.restore();
    const node = (y, p, col, a, b, hh = 190) => { if (p <= 0) return; ctx.save(); ctx.beginPath(); ctx.arc(150, y + 80, 34 * eob(p), 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); enter(ctx, p, 40, 0); card(ctx, 220, y, 770, hh, { fill: '#fff' }); text(ctx, a, 260, y + 58, { h: 1, w: 800, s: 46, max: 700 }); wrap(ctx, b, 260, y + 98, 700, { s: 38, w: 500 }); ctx.restore(); };
    node(450, n1, C.sky, '~4 semanas', 'A *hemoglobina deve subir*'); node(700, n2, C.lime, 'Normalizou', 'Ferro por *mais alguns meses* para repor o estoque'); node(950, n3, C.coral, 'Não melhorou?', 'Pense em:', 360);
    chip(ctx, 'Adesão', 260, 1135, { a: 'left', s: 36, fill: '#fff', p: ap(lt, h.w('adesao') - .1), h: false }); chip(ctx, 'Perda de sangue', 472, 1135, { a: 'left', s: 36, fill: '#fff', p: ap(lt, h.w('perda') - .1), h: false }); chip(ctx, 'Outro diagnóstico', 260, 1230, { a: 'left', s: 36, fill: '#fff', p: ap(lt, h.w('outro') - .1), h: false }); } },

  resumo: { draw(ctx, lt, h, t) {
    title(ctx, 'Resumindo', lt, { kick: 'GUARDE', y: 300 });
    const steps = [['crianca', 'Criança pequena', '#fff'], ['leite', 'Muito leite de vaca', C.sun], ['palidez', 'Palidez', '#fff'], ['microcitose', 'Microcitose + RDW alto', '#fff'], ['ferritina', 'Ferritina baixa', '#fff']];
    steps.forEach((s, i) => { const p = ap(lt, h.w(s[0]) - .15); const y = 450 + i * 180; if (i) arrowV(ctx, W / 2, y - 62, y - 10, p); if (p <= 0) return; ctx.save(); pop(ctx, p, W / 2, y + 50); card(ctx, 190, y, 700, 100, { fill: s[2], r: 50, sh: 7 }); text(ctx, s[1], W / 2, y + 52, { h: 1, w: 800, s: 46, a: 'center', max: 640 }); ctx.restore(); });
    const pa = ap(lt, h.w('anemia') - .15); arrowV(ctx, W / 2, 1338, 1390, pa); if (pa > 0) { ctx.save(); pop(ctx, pa, W / 2, 1460); card(ctx, 110, 1400, 860, 130, { fill: C.coral, r: 65 }); text(ctx, 'ANEMIA FERROPRIVA', W / 2, 1468, { h: 1, w: 800, s: 64, a: 'center', max: 800 }); ctx.restore(); } } },

  cta: { bg: { blob: '#e6f8c4', blob2: C.skyBg }, draw(ctx, lt, h, t) {
    const p = ap(lt, 0, .6); ctx.save(); pop(ctx, p, W / 2, 380); if (IMG.logo) { ctx.save(); ctx.translate(W / 2, 330); ctx.rotate(-6 * Math.PI / 180); rr(ctx, -95, -95, 190, 190, 40); ctx.clip(); ctx.drawImage(IMG.logo, -95, -95, 190, 190); ctx.restore(); }
    ctx.font = F(800, 92, HF); const w1 = ctx.measureText('Med por ').width, w2 = ctx.measureText('Gen Z').width; const x0 = W / 2 - (w1 + w2 + 30) / 2; text(ctx, 'Med por', x0, 520, { h: 1, w: 800, s: 92 }); const bx = x0 + w1; rr(ctx, bx, 462, w2 + 30, 116, 18); ctx.fillStyle = C.lime; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); text(ctx, 'Gen Z', bx + 15, 520, { h: 1, w: 800, s: 92 }); ctx.restore();
    const fs = [['resumos', 'Resumos', 'chart', C.sky], ['flashcards', 'Flashcards com revisão espaçada', 'brain', C.lilac], ['questoes', 'Questões comentadas', 'steth', C.sun], ['casos', 'Casos clínicos interativos', 'baby', C.coral]];
    fs.forEach((f, i) => { const q = ap(lt, h.w(f[0]) - .15); if (q <= 0) return; const y = 650 + i * 150; ctx.save(); enter(ctx, q, 60, 0); card(ctx, 90, y, 900, 118, { fill: '#fff', sh: 7 }); ctx.save(); rr(ctx, 90, y, 130, 118, 28); ctx.clip(); ctx.fillStyle = f[3]; ctx.fillRect(90, y, 130, 118); ctx.restore(); ctx.fillStyle = C.ink; ctx.fillRect(218, y, 5, 118); sticker(ctx, f[2], 155, y + 59, 92, q, { bob: false }); text(ctx, f[1], 260, y + 61, { h: 1, w: 800, s: 44, max: 700 }); ctx.restore(); });
    const pp = ap(lt, h.w('plano') - .15); if (pp > 0) { ctx.save(); ctx.translate(W / 2, 1330); ctx.rotate(-3 * Math.PI / 180); const s = eob(pp); ctx.scale(s, s); ctx.globalAlpha *= cl(pp * 3); card(ctx, -330, -105, 660, 210, { fill: C.sun, r: 34 }); text(ctx, 'PLANO MENSAL', 0, -48, { w: 800, s: 34, a: 'center', ls: 3 }); text(ctx, 'R$ 5', 0, 34, { h: 1, w: 800, s: 110, a: 'center' }); ctx.restore(); }
    chip(ctx, 'medporgenz.netlify.app', W / 2, 1530, { s: 42, fill: C.lime, p: ap(lt, h.w('link') - .3), h: false }); } },
};

// ── tempo e legendas
const SC = TL.scenes; const TOTAL = TL.total; window.TOTAL = TOTAL;
function helper(s) { const off = s.vstart - s.start; return { dur: s.dur, words: s.words, off, w(word, after = 0) { const k = nrm(String(word)); for (const x of s.words) if (x.start + off >= after && nrm(x.text).startsWith(k)) return x.start + off; console.error('palavra', s.id, word); return 0; } }; }
const HS = SC.map(helper);
function sceneAt(t) { for (let i = SC.length - 1; i >= 0; i--) if (t >= SC[i].start) return i; return 0; }
function drawScene(ctx, i, t) { const s = SC[i]; const lt = t - s.start; const f = S[s.id]; bg(ctx, t, f && f.bg ? f.bg : {}); if (f) { ctx.save(); f.draw(ctx, lt, HS[i], t); ctx.restore(); } }
const GROUPS = []; SC.forEach(s => { let g = []; const off = s.vstart; s.words.forEach(w => { g.push({ ...w, a: w.start + off, b: w.end + off }); const end = /[.?!:;]$/.test(w.text) || (/,$/.test(w.text) && g.length >= 4) || g.length >= 7; if (end) { GROUPS.push(g); g = []; } }); if (g.length) GROUPS.push(g); });
function captions(ctx, t) { let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, b = GROUPS[i + 1] ? Math.min(GROUPS[i + 1][0].a - .08, GROUPS[i][GROUPS[i].length - 1].b + .7) : GROUPS[i][GROUPS[i].length - 1].b + .7; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  ctx.save(); const sz = 46; ctx.font = F(800, sz, HF); const sp = 13; const ws = g.map(w => ctx.measureText(w.text).width); const lines = [[]]; let lw = 0; const maxW = 900;
  g.forEach((w, k) => { if (lw + ws[k] > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(k); lw += ws[k] + sp; });
  const lh = 62, bh = lines.length * lh + 34, y0 = 1650 - bh / 2; const bw = Math.max(...lines.map(l => l.reduce((a, k) => a + ws[k] + sp, -sp))) + 60;
  rr(ctx, W / 2 - bw / 2 + 6, y0 + 6, bw, bh, 22); ctx.fillStyle = C.ink; ctx.fill(); rr(ctx, W / 2 - bw / 2, y0, bw, bh, 22); ctx.fillStyle = C.ink; ctx.fill();
  ctx.textBaseline = 'middle'; lines.forEach((l, li) => { const tw = l.reduce((a, k) => a + ws[k] + sp, -sp); let x = W / 2 - tw / 2; const y = y0 + 17 + lh / 2 + li * lh; l.forEach(k => { const w = g[k]; const on = t >= w.a - .03 && t < w.b + .05; ctx.fillStyle = on ? C.lime : (t >= w.a ? '#fff' : 'rgba(255,255,255,.6)'); ctx.fillText(w.text, x, y + 2); x += ws[k] + sp; }); }); ctx.restore(); }
function hud(ctx, t) { ctx.save(); ctx.fillStyle = 'rgba(17,17,17,.12)'; rr(ctx, 90, 140, 900, 12, 6); ctx.fill(); ctx.fillStyle = C.ink; rr(ctx, 90, 140, 900 * cl(t / TOTAL), 12, 6); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = .9; text(ctx, 'Med por Gen Z', 990, 1800, { h: 1, w: 800, s: 30, a: 'right', c: C.ink2 }); text(ctx, 'Caso clínico · Pediatria', 90, 1800, { w: 600, s: 28, c: C.mute }); ctx.restore(); }
const A = document.createElement('canvas'); A.width = W; A.height = H; const a = A.getContext('2d');
const TR = .4;
function draw(t) { const i = sceneAt(t), lt = t - SC[i].start; X.clearRect(0, 0, W, H);
  if (i > 0 && lt < TR) { drawScene(X, i - 1, t); a.clearRect(0, 0, W, H); drawScene(a, i, t); X.save(); const k = eio(lt / TR); X.globalAlpha = k; X.translate(0, (1 - k) * 60); X.drawImage(A, 0, 0); X.restore(); } else drawScene(X, i, t);
  hud(X, t); captions(X, t); const fi = 1 - lin(t, 0, .5), fo = lin(t, TOTAL - .7, TOTAL); const k = Math.max(fi, fo); if (k > 0) { X.fillStyle = `rgba(251,248,241,${k})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.SCENES = SC.map(s => [s.id, s.start, s.dur]);
await loadImgs();
await Promise.all(['700', '800'].map(w => document.fonts.load(`${w} 40px Bri`, 'ÁÉÍÓÚÃÕÇáéíóúãõç'))); await Promise.all(['400', '500', '600', '700'].map(w => document.fonts.load(`${w} 40px DM`, 'ÁÉÍÓÚÃÕÇáéíóúãõç')));
window.ready = true;
