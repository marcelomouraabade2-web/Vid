
// ══════════ elenco ══════════
Object.assign(PAL, {
  marcelo: { skin: '#d9a47c', hair: '#141110', shirt: '#161616', suit: '#f7f9fb', tie: '#161616', pants: '#141414', shoe: '#111', style: 'short', stache: true, stub: .16 },
  antonio: { skin: '#b97a56', hair: '#a7a7a7', shirt: '#c9a66b', pants: '#4a4a5a', shoe: '#3a2a1a', style: 'bald' },
  antonioP: { skin: '#c9a08a', hair: '#a7a7a7', shirt: '#c9a66b', pants: '#4a4a5a', shoe: '#3a2a1a', style: 'bald', blush: .04 },
  moca: { skin: '#f0c4a0', hair: '#5a3a22', shirt: '#e0567a', pants: '#2e3a5a', shoe: '#eee', style: 'long', lash: true },
});
const RED = '#e5484d', BLUE = '#3b82f6', GREEN = '#22a55a';
const tFr0 = SE('a1') + .45, tFr1 = S('m4') - .2, tFinal = SE('m7') + .35, tCut = S('a2') - 2.3;
const SICKF = { look: [.3, .2], worry: .8, brow: .2, lid: .45, sweat: true, mouth: 'flat' };
const anto = t => (t < tCut ? 'antonioP' : 'antonio');
const juice = (ctx, x, y) => { ctx.save(); ctx.translate(x, y - 40); ctx.rotate(-.1); rr(ctx, -26, -44, 52, 88, 6); ctx.fillStyle = '#ffb02e'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 4, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#ff7a00'; ctx.beginPath(); ctx.arc(0, 4, 9, 0, 7); ctx.fill(); ctx.strokeStyle = '#e33'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(10, -44); ctx.lineTo(18, -72); ctx.stroke(); ctx.restore(); };
const phone = (ctx, x, y) => { ctx.save(); ctx.translate(x, y - 20); rr(ctx, -16, -30, 32, 60, 6); ctx.fillStyle = '#222'; ctx.fill(); ctx.restore(); };

// ══════════ cenário: ponto de ônibus ══════════
function street(ctx, t, o = {}) { const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, o.dusk ? '#f59e6b' : '#ff9f6e'); g.addColorStop(1, '#ffe0b0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 1800);
  glow(ctx, 820, 520, 260, 'rgba(255,240,200,A)', .7); ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(820, 520, 70, 0, 7); ctx.fill();
  for (let L = 0; L < 2; L++) { ctx.fillStyle = L ? '#8f6f8a' : '#b98d97'; for (let i = -2; i < 10; i++) { const bw = 120 + hash(i + L * 9) * 90, bh = 300 + hash(i + 3 + L * 7) * 420 - L * 120, x = i * 130 + L * 50; ctx.fillRect(x, 1250 - bh, bw, bh + 10); if (L) { ctx.fillStyle = 'rgba(255,230,160,.55)'; for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) if (hash(i * 31 + r * 7 + c) > .5) ctx.fillRect(x + 18 + c * 34, 1250 - bh + 30 + r * 60, 18, 28); ctx.fillStyle = '#8f6f8a'; } } }
  ctx.fillStyle = '#c9c4bd'; ctx.fillRect(-400, 1250, W + 800, 450); ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let i = -4; i < 14; i++) ctx.fillRect(i * 110, 1250, 4, 450);
  ctx.fillStyle = '#8b8b8b'; ctx.fillRect(-400, 1690, W + 800, 26); ctx.fillStyle = '#4a4d55'; ctx.fillRect(-400, 1716, W + 800, 400); ctx.fillStyle = '#e8e2c8'; for (let i = -2; i < 8; i++) ctx.fillRect(i * 200 + ((t * 0) % 200), 1830, 110, 14);
  // abrigo
  ctx.save(); ctx.fillStyle = 'rgba(180,220,240,.35)'; ctx.fillRect(600, 840, 440, 470); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.strokeRect(600, 840, 440, 470); ctx.fillStyle = '#3d4b63'; for (const x of [592, 1032]) { ctx.fillRect(x, 800, 16, 520); } rr(ctx, 570, 780, 500, 50, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8a5a3a'; rr(ctx, 640, 1350, 380, 26, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3d4b63'; ctx.fillRect(660, 1376, 14, 90); ctx.fillRect(986, 1376, 14, 90); ctx.restore();
  // placa
  ctx.save(); ctx.fillStyle = '#555'; ctx.fillRect(110, 760, 14, 700); rr(ctx, 40, 700, 150, 110, 14); ctx.fillStyle = BLUE; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, 'PONTO', 115, 738, { s: 30, w: 800, c: '#fff', shadow: false }); text(ctx, 'ÔNIBUS', 115, 776, { s: 22, w: 800, c: '#fff', shadow: false }); ctx.restore(); }
function ambulance(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -260, -230, 520, 230, 24); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = RED; ctx.fillRect(-260, -110, 520, 30); text(ctx, 'SAMU 192', -60, -170, { s: 54, w: 800, c: RED, shadow: false }); ctx.fillStyle = '#bfe3ff'; rr(ctx, 150, -205, 90, 80, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = Math.sin(t * 14) > 0 ? '#ff3b3b' : '#3b8bff'; rr(ctx, -40, -270, 80, 40, 8); ctx.fill(); ctx.stroke(); for (const k of [-160, 160]) { ctx.beginPath(); ctx.arc(k, 10, 50, 0, 7); ctx.fillStyle = '#222'; ctx.fill(); ctx.fillStyle = '#999'; ctx.beginPath(); ctx.arc(k, 10, 20, 0, 7); ctx.fill(); } ctx.restore(); }
function cast(ctx, t, o = {}) { street(ctx, t, o);
  if (o.amb) ambulance(ctx, o.ambX ?? 880, 1640, .75, t);
  const ax = o.antX ?? 790, sway = o.sit ? 0 : Math.sin(t * 2.2) * .07;
  fig(ctx, 'moca', o.mocaX ?? 1050, 1640, .78, { t, seed: 7, flip: true, side: -1, talk: talk('moca', t), face: o.moca || { look: [-1, 0], brow: -.1, mouth: 'flat' }, pose: o.mpose || 'idle', item: o.mphone ? phone : null });
  fig(ctx, anto(t), ax, o.sit ? 1575 : 1620, .8, { t, seed: 3, sit: o.sit, legs: true, lean: sway, talk: talk('antonio', t), face: o.ant || SICKF, pose: o.apose || 'idle', item: o.ajuice ? juice : null });
  if (!o.noM) fig(ctx, 'marcelo', o.mx ?? 360, 1660, .82, { t, seed: 1, walk: o.walk, lean: o.lean, talk: o.mtalk ?? talk('marcelo', t), over: steth, face: o.marc || { look: [1, 0], brow: .2, mouth: 'flat' }, pose: o.pose || 'idle', item: o.mjuice ? juice : null }); }

// ══════════ cenas ══════════
const SC = [
  { id: 'rua', at: 0, draw(ctx, t) { const wi = eo(lin(t, .2, 2.6));
    ctx.save(); camera(ctx, t, [[0, 1.0, 540, 1000], [S('x1') - .3, 1.05, 560, 1000], [S('x1'), 1.4, 900, 1080], [SE('x1') + .3, 1.42, 900, 1080]]); cast(ctx, t, { mx: mix(-150, 360, wi), walk: t < 2.6 ? t * 5 : null, marc: t > S('x1') ? { look: [1, 0], brow: .5, worry: .3, mouth: 'flat' } : { look: [1, .1], mouth: 'smile' }, moca: t > S('x1') - .2 ? { look: [-1, 0], brow: -.2, mouth: 'flat', lid: .3 } : undefined }); ctx.restore();
    title(ctx, 'PRIMEIROS SOCORROS', W / 2, 880, 84, '#fff', ap(t, .25, .6) * (1 - ap(t, 2.3, .4)), { ls: 5, glow: 'rgba(10,20,40,.9)', blur: 30 }); chip(ctx, 'Saindo da faculdade · 18h', W / 2, 990, '#ffd23f', ap(t, .6) * (1 - ap(t, 2.3, .4)), { s: 36 });
    chip(ctx, 'Cambaleando', 820, 640, '#ffe9a6', ap(t, ws('m1', 'cambaleando') - .1) * (1 - ap(t, S('x1') - .2, .3)), { s: 40, rot: -3 }); } },

  { id: 'pensa', at: S('m2') - .35, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('m2') - .35, 1.45, 570, 1000], [SE('m2'), 1.55, 580, 980]]); cast(ctx, t, { mtalk: 0, marc: { look: [.8, -.4], brow: .7, worry: .4, mouth: 'flat' } }); ctx.restore();
    ctx.fillStyle = 'rgba(10,16,30,.62)'; ctx.fillRect(0, 0, W, H); text(ctx, 'Marcelo pensando…', W / 2, 300, { s: 40, w: 700, c: '#9fb0c4', ls: 4, alpha: ap(t, S('m2')) });
    [['Suado', 'suado', '#cde9ff'], ['Tremendo', 'tremendo', '#ffe9a6'], ['Confuso', 'confuso', '#e7dcff']].forEach(([s, w, c], i) => chip(ctx, s, [290, 790, 540][i], [460, 460, 600][i], c, ap(t, ws('m2', w) - .1), { s: 52, rot: [-3, 3, -2][i] }));
    const pb = ap(t, ws('m2', 'cheiro') - .2); if (pb > 0) { chip(ctx, 'Cheiro de bebida?', W / 2, 780, '#ffd0cc', pb, { s: 48 }); if (t > ws('m2', 'bebida') + .2) { const q = ap(t, ws('m2', 'bebida') + .2, .3); ctx.save(); ctx.globalAlpha = q; ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(320, 780); ctx.lineTo(760, 780); ctx.stroke(); ctx.restore(); text(ctx, 'NÃO', 860, 790, { s: 52, w: 800, c: RED, alpha: q }); } }
    const pq = ap(t, ws('m2', 'outra') - .2, .5); if (pq > 0) { ctx.save(); pop(ctx, pq, W / 2, 1060); text(ctx, '?', W / 2, 1040, { s: 260, w: 800, c: '#ffd23f', glow: 'rgba(255,210,63,.6)', blur: 40 }); ctx.restore(); text(ctx, 'E se for outra coisa?', W / 2, 1250, { s: 58, w: 800, c: '#fff', alpha: pq }); } } },

  { id: 'pergunta', at: S('m3') - .35, tr: 'fade', draw(ctx, t) { const ap1 = eo(lin(t, S('m3') - .3, S('m3') + .8));
    ctx.save(); camera(ctx, t, [[S('m3') - .35, 1.3, 640, 1060], [S('a1'), 1.45, 740, 1000], [SE('a1') + .5, 1.5, 760, 990]]); cast(ctx, t, { sit: true, mx: mix(360, 560, ap1), walk: t < S('m3') + .8 ? t * 5 : null, marc: { look: [1, .2], brow: .4, worry: .2, mouth: 'flat' }, pose: t > S('m3') + .8 ? 'reach' : 'idle', ant: { look: [-1, .3], worry: .9, lid: .55, sweat: true, mouth: 'flat' } }); ctx.restore();
    chip(ctx, 'Diabético', 760, 560, '#cde9ff', ap(t, ws('a1', 'tenho') - .1), { s: 44, rot: -3 }); chip(ctx, 'Tomou insulina', 760, 670, '#e7dcff', ap(t, ws('a1', 'insulina') - .1), { s: 44, rot: 2 }); chip(ctx, 'Não almoçou', 760, 780, '#ffd0cc', ap(t, ws('a1', 'almocei') - .1), { s: 44, rot: -2 }); } },

  { id: 'diag', at: tFr0 - .2, tr: 'fade', draw(ctx, t) { ctx.fillStyle = '#121b2b'; ctx.fillRect(0, 0, W, H); dust(ctx, t, 'rgba(160,200,255,A)', 20);
    const fr = ap(t, tFr0, .3) * (1 - ap(t, tFr1, .3)); const rv = ap(t, ws('m4', 'hipoglicemia') - .1, .4);
    text(ctx, 'Seu Antônio · suado, tremendo, confuso', W / 2, 330, { s: 36, w: 700, c: '#9fb0c4' }); text(ctx, 'diabético · insulina · sem almoço', W / 2, 390, { s: 36, w: 700, c: '#9fb0c4' });
    [['Embriaguez?', '#ffe9a6'], ['AVC?', '#e7dcff'], ['Hipoglicemia?', '#cde9ff']].forEach(([s, c], i) => { const on = i === 2; const a = ap(t, tFr0 + .2 + i * .25) * (on ? 1 : 1 - rv * .8); chip(ctx, s, W / 2, 560 + i * 130, c, a, { s: 54 }); if (!on && rv > 0) { ctx.save(); ctx.globalAlpha = rv; ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(W / 2 - 170, 560 + i * 130); ctx.lineTo(W / 2 + 170, 560 + i * 130); ctx.stroke(); ctx.restore(); } });
    if (fr > 0) { ctx.save(); ctx.globalAlpha = fr; chip(ctx, 'PAUSE', W / 2, 1000, '#ffd23f', fr, { s: 44 }); text(ctx, 'Qual é a suspeita?', W / 2, 1120, { s: 72, w: 800, c: '#fff' }); const rem = Math.max(0, tFr1 - t); ctx.beginPath(); ctx.arc(W / 2, 1300, 80, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.arc(W / 2, 1300, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rem / (tFr1 - tFr0)); ctx.lineWidth = 14; ctx.strokeStyle = BLUE; ctx.stroke(); text(ctx, String(Math.max(1, Math.ceil(rem))), W / 2, 1306, { s: 90, w: 800, c: OUT, shadow: false }); ctx.restore(); }
    if (rv > 0) { ctx.save(); ctx.translate(W / 2, 1110); ctx.rotate(-.05); const s = mix(1.7, 1, eob(rv)); ctx.scale(s, s); ctx.globalAlpha = cl(rv * 3); card(ctx, -420, -110, 840, 220); ctx.lineWidth = 7; ctx.strokeStyle = BLUE; rr(ctx, -395, -85, 790, 170, 14); ctx.stroke(); text(ctx, 'HIPOGLICEMIA', 0, -22, { s: 76, w: 800, c: '#1f4fd6', shadow: false }); text(ctx, 'açúcar baixo no sangue', 0, 48, { s: 42, w: 700, c: OUT, shadow: false }); ctx.restore();
      // medidor
      const q = ap(t, ws('m4', 'acucar') - .2, .5); if (q > 0) { ctx.save(); ctx.globalAlpha = q; ctx.translate(W / 2, 1420); ctx.lineWidth = 26; ctx.lineCap = 'butt'; [[RED, Math.PI, Math.PI * 1.33], ['#ffd23f', Math.PI * 1.33, Math.PI * 1.66], [GREEN, Math.PI * 1.66, Math.PI * 2]].forEach(([c, a0, a1]) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(0, 0, 130, a0, a1); ctx.stroke(); }); const ang = Math.PI * mix(1.75, 1.12, eo(q)); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * 110, Math.sin(ang) * 110); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); text(ctx, 'BAIXA', -150, 40, { s: 32, w: 800, c: RED }); ctx.restore(); }
      chip(ctx, 'Pode parecer embriaguez', W / 2, 1530, '#ffe9a6', ap(t, ws('m4', 'parecer') - .1), { s: 44 }); } } },

  { id: 'acao', at: S('m5') - .35, tr: 'fade', draw(ctx, t) { const give = t > ws('m5', 'aqui') + .1;
    ctx.save(); camera(ctx, t, [[S('m5') - .35, 1.2, 640, 1080], [ws('m5', 'senhor'), 1.35, 700, 1040], [SE('m5') + .5, 1.38, 700, 1040]]); cast(ctx, t, { sit: true, mx: 560, lean: .05, marc: { look: t < ws('m5', 'senhor') ? [1, 0] : [1, .2], brow: .4, mouth: 'flat' }, pose: give ? 'idle' : 'reach', mjuice: t > ws('m5', 'toma') - .3 && !give, ajuice: give, apose: give ? 'phone' : 'idle', mpose: t > ws('m5', 'liga') + .3 ? 'phone' : 'idle', mphone: t > ws('m5', 'liga') + .3, moca: { look: [-1, 0], brow: .5, worry: .5, mouth: 'flat' }, ant: { look: [-1, .2], worry: .7, lid: .45, sweat: true, mouth: 'flat' } }); ctx.restore();
    chip(ctx, 'Ligar 192', 940, 560, '#ffd0cc', ap(t, ws('m5', '192') - .1), { s: 48 }); chip(ctx, 'Consegue engolir?', 540, 420, '#cde9ff', ap(t, ws('m5', 'engolir') - .1), { s: 46 }); } },

  { id: 'card', at: S('m6') - .35, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('m6') - .35, 1.1, 640, 1100], [SE('m6'), 1.15, 650, 1100]]); cast(ctx, t, { sit: true, mx: 560, ajuice: true, apose: 'phone', mpose: 'phone', mphone: true, ant: { look: [-1, .2], worry: .5, lid: .3, mouth: 'flat' }, marc: { look: [-1, 0], mouth: 'smile', brow: .2 }, pose: 'open' }); ctx.restore();
    ov(ctx, ap(t, S('m6') - .1), () => { card(ctx, 70, 270, 940, 1150, { fill: '#fffaf0' }); text(ctx, 'O QUE FAZER', W / 2, 340, { s: 46, w: 800, c: '#1f4fd6', ls: 4, shadow: false });
      const pA = ap(t, ws('m6', 'acordada') - .2); ctx.save(); ctx.globalAlpha *= pA; rr(ctx, 110, 400, 860, 450, 26); ctx.fillStyle = '#e6f6ec'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = GREEN; ctx.stroke(); text(ctx, 'ACORDADO E ENGOLE', W / 2, 455, { s: 40, w: 800, c: '#167a3f', shadow: false }); text(ctx, 'Açúcar rápido', W / 2, 530, { s: 52, w: 800, c: OUT, shadow: false }); ctx.restore();
      [['Suco', 'suco'], ['Refrigerante comum', 'refrigerante'], ['Açúcar na água', 'agua']].forEach(([s, w], i) => chip(ctx, s, W / 2, 630 + i * 85, ['#ffe9a6', '#ffd0cc', '#cde9ff'][i], ap(t, ws('m6', w) - .1), { s: 38 }));
      const pB = ap(t, ws('m6', 'desmaiar') - .2); ctx.save(); ctx.globalAlpha *= pB; rr(ctx, 110, 880, 860, 500, 26); ctx.fillStyle = '#fdeaea'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = RED; ctx.stroke(); text(ctx, 'DESMAIADO', W / 2, 935, { s: 40, w: 800, c: '#b42318', shadow: false }); ctx.restore();
      [['Nada pela boca', 'boca'], ['Deite de lado', 'lado'], ['Ligue 192', '192']].forEach(([s, w], i) => { const q = ap(t, ws('m6', w, w === '192' ? 1 : 1) - .15, .4); if (q <= 0) return; const y = 1030 + i * 110; ctx.save(); ctx.globalAlpha *= eo(q); ctx.translate((1 - eo(q)) * 40, 0); ctx.beginPath(); ctx.arc(230, y, 28, 0, 7); ctx.fillStyle = i ? '#ffd23f' : RED; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, String(i + 1), 230, y + 2, { s: 34, w: 800, c: OUT, shadow: false }); text(ctx, s, 285, y + 2, { s: 48, w: 800, c: OUT, a: 'left', shadow: false }); ctx.restore(); }); }); } },

  { id: 'depois', at: tCut, tr: 'fade', draw(ctx, t) { cut(ctx, 'MINUTOS', 'DEPOIS', t, tCut); } },

  { id: 'melhora', at: S('a2') - .8, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('a2') - .8, 1.0, 540, 1000], [S('a2') + .7, 1.3, 760, 1040], [S('x2'), 1.35, 900, 1060], [S('m7') - .1, 1.35, 900, 1060], [S('m7') + .4, 1.5, 420, 1000], [TOTAL, 1.55, 420, 990]]);
    cast(ctx, t, { sit: true, amb: true, ambX: 190, mx: 560, ajuice: true, apose: 'phone', ant: { look: [-1, 0], mouth: 'smile', brow: .1 }, marc: { look: t > S('m7') ? [0, 0] : [1, 0], mouth: 'smile', brow: .1 }, mpose: t > S('x2') - .1 ? 'head' : 'idle', moca: { look: [-1, .3], brow: .4, worry: .6, mouth: 'smile', lid: .2 } }); ctx.restore();
    chip(ctx, 'Melhorou ✓', 820, 560, '#c9f2d6', ap(t, ws('a2', 'voltando') - .1) * (1 - ap(t, S('m7') - .2, .3)), { s: 46 });
    chip(ctx, 'Mesmo melhorando: avaliação médica', W / 2, 400, '#ffd0cc', ap(t, S('x2') + .2) * (1 - ap(t, tFinal - .3, .3)), { s: 38 });
    const pf = ap(t, tFinal, .6); if (pf > 0) { ctx.save(); ctx.fillStyle = `rgba(8,14,26,${.78 * eo(pf)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); ov(ctx, pf, () => { card(ctx, 80, 330, 920, 1060, { fill: '#fffaf0' }); text(ctx, 'NEM TODO CONFUSO', W / 2, 420, { s: 56, w: 800, c: '#1f4fd6', shadow: false }); text(ctx, 'ESTÁ BÊBADO', W / 2, 490, { s: 56, w: 800, c: '#1f4fd6', shadow: false });
      ['Suor frio, tremor e confusão', 'Diabético? Pense em hipoglicemia', 'Acordado e engole: açúcar rápido', 'Desmaiado: nada pela boca, de lado', 'Ligue 192'].forEach((s, i) => { const q = ap(t, tFinal + .4 + i * .3, .4); if (q <= 0) return; const y = 620 + i * 125; ctx.save(); ctx.globalAlpha *= eo(q); ctx.fillStyle = BLUE; ctx.beginPath(); ctx.arc(170, y, 16, 0, 7); ctx.fill(); text(ctx, s, 210, y + 2, { s: 42, w: 700, c: OUT, a: 'left', shadow: false, max: 760 }); ctx.restore(); });
      text(ctx, 'Siga @marceloeduardo.med', W / 2, 1320, { s: 44, w: 800, c: OUT, shadow: false, alpha: ap(t, tFinal + 2.2) }); }); } } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!…]$/.test(x.text) || g.length >= 4 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
const STY = { marcelo: { on: '#b4ccff', lab: 'MARCELO · ESTUDANTE DE MEDICINA', col: '#1f4fd6' }, moca: { on: '#ffc2d0', lab: 'PASSAGEIRA', col: '#c2416a' }, antonio: { on: '#ffe2a8', lab: 'SEU ANTÔNIO · 58 ANOS', col: '#a8772c' } };
function captions(ctx, t) { if (t > tFinal - .1) return; let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .35; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const st = { ...STY[g[0].who] }; if (g[0].seg === 'm2') st.lab = 'MARCELO · PENSAMENTO'; const p = ap(t, g[0].a - .08, .18); const Y = 1690; ctx.save(); ctx.font = F(800, 62); const sp = 18; const wds = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, 960 / tw);
  ctx.save(); ctx.font = F(800, 28); ctx.letterSpacing = '3px'; const lw = ctx.measureText(st.lab).width + 40; rr(ctx, W / 2 - lw / 2, Y - 116, lw, 46, 23); ctx.fillStyle = st.col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#05080f'; ctx.stroke(); ctx.restore(); text(ctx, st.lab, W / 2, Y - 92, { s: 28, w: 800, c: '#fff', ls: 3, shadow: false });
  ctx.translate(W / 2, Y); ctx.scale(sc * mix(.88, 1, eob(p)), sc * mix(.88, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (g[0].seg === 'm2') ctx.font = 'italic ' + F(800, 62);
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 15; ctx.strokeStyle = '#05080f'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? st.on : '#fff'; ctx.fillText(s, x, 0); x += wds[k] + sp; }); ctx.restore(); }
function mark(ctx, t) { const a = .9 * ap(t, .6, .8) * (1 - ap(t, tFinal, .4)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, 30); const s = '@marceloeduardo.med', tw = ctx.measureText(s).width, x = W - 40 - tw, y = 200;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; rr(ctx, x - 52, y - 19, 38, 38, 11); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 33, y, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 23, y - 10, 2.6, 0, 7); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }
function hud(ctx, t) { mark(ctx, t); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = BLUE; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8); ctx.restore();
  if (t > 2.6 && t < tFinal) text(ctx, 'DRAMATIZAÇÃO · URGÊNCIA', 40, 200, { s: 24, w: 800, c: 'rgba(255,255,255,.85)', a: 'left', ls: 4, glow: 'rgba(0,0,0,.7)', blur: 10, alpha: ap(t, 2.6, .5) * .9 }); }
const GR = [...Array(4)].map(() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); return c; });
function post(ctx, t) { const vg = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .85); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const top = ctx.createLinearGradient(0, 0, 0, 300); top.addColorStop(0, 'rgba(0,0,0,.35)'); top.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = top; ctx.fillRect(0, 0, W, 300);
  const bot = ctx.createLinearGradient(0, 1450, 0, H); bot.addColorStop(0, 'rgba(0,0,0,0)'); bot.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = bot; ctx.fillRect(0, 1450, W, H - 1450);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .05; const p = ctx.createPattern(GR[Math.floor(t * 24) % 4], 'repeat'); ctx.translate(hash(Math.floor(t * 24)) * 256, hash(Math.floor(t * 24) + 7) * 256); ctx.fillStyle = p; ctx.fillRect(-256, -256, W + 512, H + 512); ctx.restore(); }
const A = document.createElement('canvas'); A.width = W; A.height = H; const a = A.getContext('2d'); const TR = .45;
function scene(ctx, i, t) { ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); SC[i].draw(ctx, t); ctx.restore(); }
function draw(t) { const i = sceneAt(t), sc = SC[i], lt = t - sc.at; X.clearRect(0, 0, W, H);
  if (i > 0 && sc.tr === 'fade' && lt < TR) { scene(X, i - 1, t); a.clearRect(0, 0, W, H); scene(a, i, t); X.save(); X.globalAlpha = eio(lt / TR); X.drawImage(A, 0, 0); X.restore(); } else scene(X, i, t);
  post(X, t); hud(X, t); captions(X, t); const k = Math.max(1 - lin(t, 0, .3), lin(t, TOTAL - .8, TOTAL)); if (k > 0) { X.fillStyle = `rgba(0,0,0,${k})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.CUTS = SC.map(s => [s.id, +s.at.toFixed(2)]);
window.CUES = { total: TOTAL, off: OFF, cuts: SC.map(s => s.at), steps: [.2, 2.6], tense: [S('x1'), SE('m6')], freeze: [tFr0, tFr1], stamp: ws('m4', 'hipoglicemia') + .1, happy: tCut, final: tFinal,
  pops: [ws('m1', 'cambaleando'), ws('m2', 'suado'), ws('m2', 'tremendo'), ws('m2', 'confuso'), ws('m2', 'cheiro'), ws('a1', 'tenho'), ws('a1', 'insulina'), ws('a1', 'almocei'), ws('m5', '192'), ws('m5', 'engolir'), ws('m6', 'suco'), ws('m6', 'refrigerante'), ws('m6', 'agua')],
  checks: [ws('m6', 'boca'), ws('m6', 'lado'), ws('m6', '192')], dial: ws('m5', 'liga') + .3, siren: [tCut + .3, S('a2') + 1], cross: ws('m2', 'bebida') + .2, q: ws('m2', 'outra') };
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')).concat([document.fonts.load('400 40px Marker', 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')]));
window.ready = true;
