// Motor de videoaula 1920×1080 — cenas sincronizadas com as palavras da narração. window.grab(t) → JPEG.
const W = 1920, H = 1080;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const TL = window.TL, CAP = window.CAP;
const C = { bg: '#0b1220', panel: '#121b2f', panel2: '#17223a', line: '#2a3a5c', text: '#e8eef8', mute: '#9fb0c8', teal: '#2dd4bf', amber: '#fbbf24', red: '#f87171', violet: '#a78bfa', green: '#4ade80', blue: '#60a5fa', pink: '#f472b6', orange: '#fb923c' };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - cl(x), 3);
const eio = x => (x = cl(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eob = x => { x = cl(x); const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const mix = (a, b, x) => a + (b - a) * x;
const rnd = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const F = (w, s, f = 'Inter') => `${w} ${s}px ${f}`;
const nrm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^0-9a-z-]/g, '');

// ── imagens
const IMGS = {
  nem_anat: 'slides/image5.png', ascaris_mf: 'slides/image18.png', asc_eggs: 'slides/image23.png', cest_diag: 'slides/image6.png', taenia_diag: 'slides/image3.png',
  solium_scolex: 'slides/image7.png', saginata_scolex: 'slides/image10.png', tape_whole: 'slides/image8.png', trem_diag: 'slides/image1.png', schisto_sem: 'slides/image22.png',
  schisto_mf: 'slides/image2.png', schisto_couple2: 'slides/image4.png', schisto_egg_cerc: 'slides/image16.png', schisto_mira_couple: 'slides/image21.png', ancylo_head: 'slides/image13.png',
  ancylo_sem: 'slides/image9.png', strongy_larvae: 'slides/image11.png', larva_green: 'slides/image12.png', entero_f: 'slides/image14.png', entero_m: 'slides/image15.png',
  cisticerco: 'slides/image17.png', taenia_egg_prog: 'slides/image19.png', trichuris_fm: 'slides/image20.png', ...(window.EXTRA_IMGS || {}),
};
const IMG = {};
async function loadImgs() { await Promise.all(Object.entries(IMGS).map(([k, p]) => new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = () => { console.error('img', p); r(); }; i.src = 'media/' + p; }))); }

// ── texto
function text(ctx, s, x, y, o = {}) {
  ctx.save(); let sz = o.s || 40; ctx.font = F(o.w || 600, sz, o.f); ctx.textAlign = o.a || 'left'; ctx.textBaseline = o.b || 'middle';
  if (o.ls) ctx.letterSpacing = o.ls + 'px'; if (o.max) while (ctx.measureText(s).width > o.max && sz > 10) { sz -= 1; ctx.font = F(o.w || 600, sz, o.f); }
  if (o.shadow) { ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 12; }
  ctx.globalAlpha *= o.alpha ?? 1; ctx.fillStyle = o.c || C.text; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w;
}
// texto com quebra; trechos entre *asteriscos* ficam destacados (cor o.hl)
function wrap(ctx, s, x, y, maxW, o = {}) {
  const sz = o.s || 36, lh = o.lh || sz * 1.32; ctx.save(); ctx.textBaseline = 'top'; ctx.globalAlpha *= o.alpha ?? 1;
  const toks = []; let hl = false; s.split(' ').forEach(w => { let ww = w; const st = ww.startsWith('*'); if (st) { hl = true; ww = ww.slice(1); } const en = ww.endsWith('*') || ww.endsWith('*,') || ww.endsWith('*.') || ww.endsWith('*:'); const clean = ww.replace('*', ''); toks.push({ w: clean, hl }); if (en) hl = false; });
  let cx = x, cy = y; const sp = sz * .28;
  toks.forEach(tk => { ctx.font = F(tk.hl ? (o.hw || 800) : (o.w || 500), sz, o.f); const tw = ctx.measureText(tk.w).width; if (cx + tw > x + maxW && cx > x) { cx = x; cy += lh; } ctx.fillStyle = tk.hl ? (o.hl || C.teal) : (o.c || C.text); ctx.fillText(tk.w, cx, cy); cx += tw + sp; });
  ctx.restore(); return cy + lh - y;
}
function rr(ctx, x, y, w, h, r = 18) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function panel(ctx, x, y, w, h, o = {}) { ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; if (o.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; } rr(ctx, x, y, w, h, o.r ?? 20); ctx.fillStyle = o.fill || C.panel; ctx.fill(); ctx.shadowColor = 'transparent'; if (o.stroke !== false) { ctx.lineWidth = o.lw || 2; ctx.strokeStyle = o.stroke || C.line; ctx.stroke(); } if (o.bar) { ctx.save(); rr(ctx, x, y, w, h, o.r ?? 20); ctx.clip(); ctx.fillStyle = o.bar; ctx.fillRect(x, y, o.barW || 10, h); ctx.restore(); } ctx.restore(); }
// entrada (fade + deslize)
function enter(ctx, p, dx = 0, dy = 30) { ctx.globalAlpha *= eo(p); ctx.translate((1 - eo(p)) * dx, (1 - eo(p)) * dy); }
const ap = (lt, t0, d = .45) => lin(lt, t0, t0 + d);

// ── componentes
function title(ctx, s, lt, o = {}) { const p = ap(lt, o.at ?? 0, .6); if (p <= 0) return; ctx.save(); enter(ctx, p, -40, 0); const x = o.x ?? 110, y = o.y ?? 165;
  text(ctx, s, x, y, { w: 800, s: o.s || 60, c: o.c || C.text, max: o.max || 1500 }); ctx.fillStyle = o.ac || C.teal; ctx.fillRect(x, y + 42, 120 * eo(lin(lt, (o.at ?? 0) + .2, (o.at ?? 0) + .8)), 7); if (o.sub) text(ctx, o.sub, x, y + 88, { w: 500, s: 30, c: C.mute }); ctx.restore(); }
function bullets(ctx, items, x, y, w, lt, o = {}) { let cy = y; const sz = o.s || 34;
  items.forEach((it, i) => { const p = ap(lt, it.at ?? 0); const col = it.c || o.c || C.teal; ctx.save(); if (p <= 0) { ctx.globalAlpha = 0; } else enter(ctx, p, 30, 0);
    ctx.fillStyle = col; if (o.num) { ctx.beginPath(); ctx.arc(x + 20, cy + sz * .62, 22, 0, 7); ctx.fill(); text(ctx, String(i + 1), x + 20, cy + sz * .64, { w: 800, s: 26, c: '#0b1220', a: 'center' }); } else { ctx.beginPath(); ctx.arc(x + 12, cy + sz * .64, 9, 0, 7); ctx.fill(); }
    const hgt = wrap(ctx, it.t, x + (o.num ? 60 : 40), cy, w - (o.num ? 60 : 40), { s: sz, hl: col, c: C.text, w: 500 }); ctx.restore(); cy += hgt + (o.gap ?? 22); });
  return cy; }
function chip(ctx, s, x, y, col, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const sc = o.pop === false ? 1 : eob(p); ctx.scale(sc, sc); ctx.globalAlpha *= cl(p * 2); const sz = o.s || 28; ctx.font = F(o.w || 700, sz, o.f); const tw = ctx.measureText(s).width; const w = tw + sz * 1.3, h = sz * 1.7;
  const ax = o.a === 'left' ? 0 : -w / 2; rr(ctx, ax, -h / 2, w, h, h / 2); ctx.fillStyle = o.fill ? col : 'rgba(255,255,255,.04)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = col; ctx.stroke(); ctx.fillStyle = o.fill ? (o.tc || '#0b1220') : col; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(s, ax + w / 2, 2); ctx.restore(); return w; }
// foto real em cartão claro; o.src = recorte [x,y,w,h] em frações; o.cap legenda; o.credit
function photo(ctx, key, x, y, w, h, p, o = {}) { const im = IMG[key]; if (!im || p <= 0) return null; ctx.save(); enter(ctx, p, 0, 30);
  const capH = o.cap ? 56 : 0; panel(ctx, x, y, w, h, { fill: o.dark ? '#05080f' : '#f6f7f9', stroke: o.dark ? C.line : '#d9dee7', r: 18 });
  const [sx, sy, sw, sh] = (o.src || [0, 0, 1, 1]).map((v, i) => v * (i % 2 ? im.height : im.width)); const pad = o.pad ?? 14; const bw = w - pad * 2, bh = h - pad * 2 - capH;
  const k = Math.min(bw / sw, bh / sh) * (o.zoom || 1) * (o.kb ? 1 + .04 * cl((o.lt || 0) / 12) : 1); const dw = sw * k, dh = sh * k; const dx = x + pad + (bw - dw) / 2, dy = y + pad + (bh - dh) / 2;
  ctx.save(); rr(ctx, x + pad, y + pad, bw, bh, 10); ctx.clip(); ctx.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh); ctx.restore();
  if (o.cap) text(ctx, o.cap, x + w / 2, y + h - capH / 2 - 4, { w: 600, s: 26, c: o.dark ? C.text : '#1e293b', a: 'center', max: w - 30, f: o.capf });
  if (o.credit) text(ctx, o.credit, x + w - 14, y + h + 18, { w: 400, s: 17, c: C.mute, a: 'right' });
  ctx.restore(); return { x: dx, y: dy, w: dw, h: dh }; }
// seta com rótulo apontando para (tx,ty)
function pointer(ctx, tx, ty, lx, ly, s, p, col = C.amber, o = {}) { if (p <= 0) return; ctx.save(); const q = eo(p); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 4;
  const ex = mix(lx, tx, q), ey = mix(ly, ty, q); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(ex, ey); ctx.stroke(); if (q > .95) { ctx.beginPath(); ctx.arc(tx, ty, 9, 0, 7); ctx.fill(); ctx.globalAlpha = .35; ctx.beginPath(); ctx.arc(tx, ty, 18 + 4 * Math.sin(p * 9), 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  chip(ctx, s, lx, ly, col, p, { fill: true, s: o.s || 26 }); ctx.restore(); }
const KIND = { pratica: [C.green, 'NA PRÁTICA'], atencao: [C.red, 'ATENÇÃO'], prova: [C.amber, 'CAI NA PROVA'], imuno: [C.violet, 'IMUNOLOGIA'], info: [C.blue, 'SAIBA MAIS'], caso: [C.pink, 'CASO CLÍNICO'] };
function callout(ctx, kind, body, x, y, w, p, o = {}) { if (p <= 0) return 0; const [col, lab] = KIND[kind]; ctx.save(); enter(ctx, p, 0, 24);
  ctx.save(); ctx.globalAlpha = 0; const hb = wrap(ctx, body, x + 36, y + 70, w - 64, { s: o.s || 32 }); ctx.restore(); const h = hb + 96;
  panel(ctx, x, y, w, h, { fill: C.panel2, stroke: col, bar: col, lw: 2.5 }); text(ctx, o.label || lab, x + 36, y + 40, { w: 800, s: 24, c: col, ls: 3 }); wrap(ctx, body, x + 36, y + 70, w - 64, { s: o.s || 32, hl: col }); ctx.restore(); return h; }
function bg(ctx, t, o = {}) { const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0b1220'); g.addColorStop(1, o.tint || '#101a33'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = 'rgba(148,163,184,.05)'; ctx.lineWidth = 1; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore();
  ctx.save(); for (let i = 0; i < 14; i++) { const x = (rnd(i) * W + t * (6 + rnd(i + 3) * 10)) % (W + 200) - 100, y = rnd(i + 7) * H + Math.sin(t * .3 + i) * 20, r = 30 + rnd(i + 1) * 60; const gg = ctx.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, 'rgba(45,212,191,.05)'); gg.addColorStop(1, 'rgba(45,212,191,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.restore(); }
// caixa de fluxo + seta animada
function node(ctx, n, lt) { const p = ap(lt, n.at ?? 0); if (p <= 0) return; ctx.save(); ctx.translate(n.x, n.y); const s = eob(p); ctx.scale(s, s); ctx.globalAlpha *= cl(p * 2); const w = n.w || 260, h = n.h || (n.sub ? 104 : 76), col = n.c || C.teal;
  panel(ctx, -w / 2, -h / 2, w, h, { fill: n.hl ? col : C.panel2, stroke: col, lw: 3, r: 16 }); text(ctx, n.t, 0, n.sub ? -16 : 2, { w: 800, s: n.s || 28, c: n.hl ? '#0b1220' : C.text, a: 'center', max: w - 24 }); if (n.sub) text(ctx, n.sub, 0, 24, { w: 500, s: 21, c: n.hl ? '#0b1220' : C.mute, a: 'center', max: w - 20 }); ctx.restore(); }
function arrow(ctx, x1, y1, x2, y2, p, col = C.mute, o = {}) { if (p <= 0) return; const q = eo(p); const mx = (x1 + x2) / 2 + (o.bend || 0) * (y2 - y1) / 2, my = (y1 + y2) / 2 - (o.bend || 0) * (x2 - x1) / 2;
  const pt = u => [(1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2, (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2];
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = o.lw || 4; if (o.dash) ctx.setLineDash([12, 10]); ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = pt(q * i / 30); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
  const [ax, ay] = pt(q), [bx, by] = pt(Math.max(0, q - .03)); const an = Math.atan2(ay - by, ax - bx); ctx.translate(ax, ay); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-16, -10); ctx.lineTo(-16, 10); ctx.closePath(); ctx.fill(); ctx.restore();
  if (o.label && q > .6) { const [lx, ly] = pt(.5); text(ctx, o.label, lx + (o.lx || 0), ly + (o.ly || -22), { w: 600, s: 22, c: col, a: 'center' }); } }
function lab(ctx, x, y, w, rows, lt, o = {}) { const h = 80 + rows.length * 62; const p = ap(lt, o.at ?? 0); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 24); panel(ctx, x, y, w, h, { fill: '#f8fafc', stroke: '#cbd5e1' });
  text(ctx, o.title || 'HEMOGRAMA', x + 28, y + 40, { w: 800, s: 24, c: '#334155', ls: 3 }); ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x + 20, y + 66, w - 40, 2);
  rows.forEach((r, i) => { const q = ap(lt, r.at ?? o.at ?? 0); if (q <= 0) return; const yy = y + 104 + i * 62; ctx.save(); ctx.globalAlpha *= q; text(ctx, r.k, x + 28, yy, { w: 600, s: 28, c: '#1e293b' }); text(ctx, r.v, x + w * .58, yy, { w: 800, s: 30, c: r.flag ? '#dc2626' : '#0f172a', a: 'right' }); if (r.flag) text(ctx, r.flag === 'up' ? '▲' : '▼', x + w * .58 + 14, yy, { w: 800, s: 22, c: '#dc2626' }); text(ctx, r.ref || '', x + w - 28, yy, { w: 500, s: 22, c: '#64748b', a: 'right' }); ctx.restore(); });
  ctx.restore(); }
function caseCard(ctx, x, y, w, rows, lt, o = {}) { const p = ap(lt, o.at ?? 0); if (p <= 0) return; ctx.save(); enter(ctx, p, -30, 0); let h = 100; ctx.save(); ctx.globalAlpha = 0; rows.forEach(r => h += wrap(ctx, r.t, 0, 0, w - 110, { s: 32 }) + 18); ctx.restore();
  panel(ctx, x, y, w, h, { fill: C.panel2, stroke: C.pink, bar: C.pink, lw: 2.5 }); text(ctx, o.title || 'CASO CLÍNICO', x + 40, y + 46, { w: 800, s: 26, c: C.pink, ls: 4 });
  let cy = y + 86; rows.forEach(r => { const q = ap(lt, r.at ?? 0); ctx.save(); ctx.globalAlpha *= q > 0 ? eo(q) : .0; ctx.fillStyle = r.c || C.pink; ctx.beginPath(); ctx.arc(x + 52, cy + 20, 8, 0, 7); ctx.fill(); const hh = wrap(ctx, r.t, x + 76, cy, w - 110, { s: 32, hl: r.c || C.amber }); ctx.restore(); cy += hh + 18; });
  ctx.restore(); }
// tabela simples
function table(ctx, x, y, cols, rows, lt, o = {}) { const rh = o.rh || 70; const tw = cols.reduce((a, c) => a + c.w, 0); const p = ap(lt, o.at ?? 0); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 20);
  panel(ctx, x, y, tw, rh * (rows.length + 1), { fill: C.panel, r: 16 }); let cx = x; cols.forEach(c => { text(ctx, c.t, cx + 20, y + rh / 2, { w: 800, s: o.hs || 24, c: c.c || C.teal, ls: 1, max: c.w - 30 }); cx += c.w; });
  rows.forEach((r, i) => { const q = ap(lt, r.at ?? o.at ?? 0); if (q <= 0) return; const yy = y + rh * (i + 1); ctx.save(); ctx.globalAlpha *= eo(q); ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.02)' : 'rgba(255,255,255,.05)'; ctx.fillRect(x + 2, yy, tw - 4, rh); let cx2 = x; r.v.forEach((v, j) => { text(ctx, v, cx2 + 20, yy + rh / 2, { w: j ? 500 : 700, s: o.s || 26, c: j ? C.text : (r.c || C.text), max: cols[j].w - 30, f: (j === 0 && o.italic0) ? 'Inter' : undefined }); cx2 += cols[j].w; }); ctx.restore(); });
  ctx.restore(); }
const K = { W, H, C, cl, lin, eo, eio, eob, mix, rnd, F, text, wrap, rr, panel, enter, ap, title, bullets, chip, photo, pointer, callout, bg, node, arrow, lab, caseCard, table, IMG };
window.K = K;

// ── cenas e tempo
const SCN = (await import(`./${CAP.id}.js?v=${Date.now()}`)).default;
const SC = TL.scenes; const TOTAL = TL.total; window.TOTAL = TOTAL;
function helper(s) { const off = s.vstart - s.start; return { dur: s.dur, words: s.words, w(word, after = 0) { const k = nrm(word); for (const x of s.words) if (x.start + off >= after && nrm(x.text).startsWith(k)) return x.start + off; console.error('palavra', s.id, word); return 0; } }; }
const HS = SC.map(helper);
function sceneAt(t) { for (let i = SC.length - 1; i >= 0; i--) if (t >= SC[i].start) return i; return 0; }
function drawScene(ctx, i, t) { const s = SC[i]; const lt = t - s.start; const f = SCN[s.id]; bg(ctx, t, f && f.bg ? f.bg : {}); if (f) { ctx.save(); f.draw(ctx, lt, HS[i], t); ctx.restore(); } else text(ctx, s.id, W / 2, H / 2, { a: 'center', s: 80 }); }
// legendas por frase
const GROUPS = []; SC.forEach(s => { let g = []; const off = s.vstart; s.words.forEach((w, i) => { g.push({ ...w, a: w.start + off, b: w.end + off }); const end = /[.?!:;]$/.test(w.text) || (/,$/.test(w.text) && g.length >= 5) || g.length >= 10; if (end) { GROUPS.push(g); g = []; } }); if (g.length) GROUPS.push(g); });
function captions(ctx, t) { let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .1, b = GROUPS[i + 1] ? Math.min(GROUPS[i + 1][0].a - .1, GROUPS[i][GROUPS[i].length - 1].b + .8) : GROUPS[i][GROUPS[i].length - 1].b + .8; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  ctx.save(); ctx.font = F(600, 34); const sp = 10; const ws = g.map(w => ctx.measureText(w.text).width); const tw = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); const x0 = W / 2 - tw / 2, y = 1012;
  rr(ctx, x0 - 26, y - 30, tw + 52, 62, 14); ctx.fillStyle = 'rgba(5,8,15,.78)'; ctx.fill(); let x = x0; ctx.textBaseline = 'middle';
  g.forEach((w, k) => { const on = t >= w.a - .03 && t < w.b + .05; ctx.fillStyle = on ? C.amber : (t >= w.a ? '#fff' : 'rgba(255,255,255,.7)'); ctx.fillText(w.text, x, y + 2); x += ws[k] + sp; }); ctx.restore(); }
function hud(ctx, t) { ctx.save(); chip(ctx, CAP.tag, 40, 52, CAP.color || C.teal, 1, { a: 'left', s: 22, fill: true, pop: false }); text(ctx, 'Helmintíases · Agressão e Defesa II', W - 40, 52, { w: 500, s: 22, c: C.mute, a: 'right' });
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, H - 6, W, 6); ctx.fillStyle = CAP.color || C.teal; ctx.fillRect(0, H - 6, W * cl(t / TOTAL), 6); ctx.restore(); }
const A = document.createElement('canvas'); A.width = W; A.height = H; const a = A.getContext('2d');
const TR = .45;
function draw(t) { const i = sceneAt(t), lt = t - SC[i].start; X.clearRect(0, 0, W, H);
  if (i > 0 && lt < TR) { drawScene(X, i - 1, t); a.clearRect(0, 0, W, H); drawScene(a, i, t); X.save(); X.globalAlpha = eio(lt / TR); X.drawImage(A, 0, 0); X.restore(); } else drawScene(X, i, t);
  hud(X, t); captions(X, t); const fi = 1 - lin(t, 0, .6), fo = lin(t, TOTAL - .8, TOTAL); const k = Math.max(fi, fo); if (k > 0) { X.fillStyle = `rgba(0,0,0,${k})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.SCENES = SC.map(s => [s.id, s.start, s.dur]);
await loadImgs();
await Promise.all(['400', '500', '600', '700', '800'].map(w => document.fonts.load(`${w} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç')));
window.ready = true;
