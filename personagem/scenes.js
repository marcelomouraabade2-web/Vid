Object.assign(PAL, {
  marcelo: { skin: '#d9a47c', hair: '#141110', shirt: '#161616', suit: '#f7f9fb', tie: '#161616', pants: '#141414', shoe: '#111', style: 'short', stache: true, stub: .16 },
  paulo: { skin: '#d9a27c', hair: '#8a8a8a', shirt: '#4a6fa5', suit: '#f7f9fb', tie: '#a3141c', pants: '#2b3245', shoe: '#1b1b1f', style: 'short', glasses: true, beard: true },
});
const FOTO = new Image(); FOTO.src = '../carrossel/img/rosto.jpg'; await FOTO.decode();
function draw(t) { const ctx = X; ctx.fillStyle = '#f2f4f7'; ctx.fillRect(0, 0, W, H);
  text(ctx, 'PERSONAGEM', W / 2, 120, { s: 34, w: 800, c: '#6b7280', ls: 8, shadow: false });
  text(ctx, 'Marcelo · estudante de Medicina', W / 2, 190, { s: 54, w: 800, c: '#111', shadow: false });
  // referência
  ctx.save(); ctx.beginPath(); ctx.arc(200, 420, 140, 0, 7); ctx.clip(); ctx.drawImage(FOTO, 300, 120, 1000, 1000, 60, 280, 280, 280); ctx.restore(); ctx.lineWidth = 6; ctx.strokeStyle = '#1f4fd6'; ctx.beginPath(); ctx.arc(200, 420, 140, 0, 7); ctx.stroke();
  text(ctx, 'referência', 200, 600, { s: 28, w: 600, c: '#6b7280', shadow: false });
  // close do rosto
  ctx.save(); ctx.beginPath(); ctx.arc(820, 420, 140, 0, 7); ctx.clip(); ctx.fillStyle = '#dfe7f0'; ctx.fillRect(600, 200, 450, 450); fig(ctx, 'marcelo', 820, 1390, 1.25, { t, seed: 3, over: steth, face: { look: [0, 0], mouth: 'smile', brow: .1 } }); ctx.restore(); ctx.lineWidth = 6; ctx.strokeStyle = '#1f4fd6'; ctx.beginPath(); ctx.arc(820, 420, 140, 0, 7); ctx.stroke();
  text(ctx, 'animado', 820, 600, { s: 28, w: 600, c: '#6b7280', shadow: false });
  text(ctx, '→', 510, 420, { s: 70, w: 800, c: '#1f4fd6', shadow: false });
  // poses
  const Y = 1330; ctx.fillStyle = '#e4e8ee'; ctx.fillRect(0, Y - 10, W, H - Y + 10);
  fig(ctx, 'marcelo', 190, Y, .62, { t, seed: 1, over: steth, face: { look: [0, 0], mouth: 'smile' }, pose: 'idle' });
  fig(ctx, 'marcelo', 540, Y, .62, { t, seed: 2, over: steth, talk: .7, face: { look: [1, 0], brow: .2 }, pose: 'reach' });
  fig(ctx, 'marcelo', 890, Y, .62, { t, seed: 4, over: steth, face: { look: [-.6, -.7], brow: .7, worry: .4, mouth: 'flat' }, pose: { L: [.13, .1], R: [2.35, -2.9] } });
  [['tranquilo', 190], ['explicando', 540], ['raciocinando', 890]].forEach(([s, x]) => text(ctx, s, x, Y + 70, { s: 32, w: 700, c: '#374151', shadow: false }));
  // com preceptor
  text(ctx, '+ preceptor Dr. Paulo', W / 2, Y + 230, { s: 36, w: 800, c: '#1f4fd6', shadow: false });
  ctx.save(); ctx.translate(0, 0); fig(ctx, 'paulo', 630, 1880, .3, { t, seed: 5, flip: true, side: -1, over: steth, face: { look: [-1, 0], mouth: 'smile' } }); fig(ctx, 'marcelo', 450, 1880, .3, { t, seed: 6, over: steth, face: { look: [1, 0], mouth: 'smile' } }); ctx.restore();
}
window.grab = (t, q = .92) => { draw(t); return cv.toDataURL('image/jpeg', q); };
await Promise.all(['600','700','800'].map(w => document.fonts.load(w + ' 40px Inter'))); window.ready = true;
