// Capítulo 1 — Fundamentos e imunologia
const { W, H, C, cl, lin, eo, eob, mix, rnd, text, wrap, panel, enter, ap, title, bullets, chip, photo, pointer, callout, node, arrow, lab, caseCard, table } = window.K;
const ATLAS = 'Imagem: Atlas Virtual de Parasitologia – UNIFESP (slides da disciplina)';
const SLIDE = 'Imagem: slides da disciplina';
// troca de visual no tempo: mostra o item i entre cues[i] e cues[i+1]
const phase = (lt, cues) => { let k = -1; cues.forEach((c, i) => { if (lt >= c) k = i; }); return k; };
const fadeWin = (lt, a, b, d = .35) => Math.min(lin(lt, a, a + d), b == null ? 1 : 1 - lin(lt, b - d, b));

// radiografia estilizada com infiltrados migratórios
function xray(ctx, x, y, w, h, lt, p) { if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 20); panel(ctx, x, y, w, h, { fill: '#05070b', stroke: '#334155' });
  ctx.save(); ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, h - 70, 12); ctx.clip(); const cx = x + w / 2, cy = y + h * .45;
  const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, w * .6); g.addColorStop(0, '#2b3442'); g.addColorStop(1, '#0a0d12'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#05070b'; [[-1], [1]].forEach(([s]) => { ctx.beginPath(); ctx.ellipse(cx + s * w * .2, cy, w * .16, h * .32, s * .08, 0, 7); ctx.fill(); });
  ctx.strokeStyle = 'rgba(220,230,240,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 7; i++) { const yy = cy - h * .28 + i * h * .085; [-1, 1].forEach(s => { ctx.beginPath(); ctx.ellipse(cx + s * w * .02, yy, w * .34, h * .05, 0, s > 0 ? -1.4 : Math.PI + 1.4 - 1.74, s > 0 ? .34 : Math.PI + 1.4); ctx.stroke(); }); }
  ctx.fillStyle = 'rgba(230,235,240,.55)'; ctx.fillRect(cx - 14, cy - h * .36, 28, h * .7); ctx.beginPath(); ctx.ellipse(cx + w * .05, cy + h * .14, w * .12, h * .12, 0, 0, 7); ctx.fill();
  const k = cl(lt / 2.5); const spots = [[-.22, -.12, 1 - k], [.2, .08, 1 - k], [.18, -.15, k], [-.17, .12, k]]; spots.forEach(([dx, dy, a]) => { const gg = ctx.createRadialGradient(cx + dx * w, cy + dy * h, 2, cx + dx * w, cy + dy * h, w * .1); gg.addColorStop(0, `rgba(235,240,245,${.55 * a})`); gg.addColorStop(1, 'rgba(235,240,245,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(cx + dx * w, cy + dy * h, w * .1, 0, 7); ctx.fill(); });
  ctx.restore(); text(ctx, 'RX de tórax: infiltrados que mudam de lugar', x + w / 2, y + h - 30, { w: 600, s: 24, c: C.text, a: 'center', max: w - 30 }); ctx.restore(); }
function card3(ctx, x, y, w, h, head, col, items, lt, at) { const p = ap(lt, at); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); panel(ctx, x, y, w, h, { fill: C.panel2, stroke: col, lw: 2.5 }); ctx.fillStyle = col; ctx.fillRect(x, y, w, 10);
  text(ctx, head, x + w / 2, y + 60, { w: 800, s: 34, c: col, a: 'center', ls: 2 }); let cy = y + 110; items.forEach(it => { const q = ap(lt, it.at); ctx.save(); ctx.globalAlpha *= q > 0 ? eo(q) : 0; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 38, cy + 20, 7, 0, 7); ctx.fill(); cy += wrap(ctx, it.t, x + 60, cy, w - 85, { s: 30 }) + 14; ctx.restore(); }); ctx.restore(); }
function tile(ctx, x, y, w, h, head, sub, col, p) { if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); panel(ctx, x, y, w, h, { fill: C.panel2, stroke: col, lw: 2.5, bar: col }); text(ctx, head, x + 36, y + 50, { w: 800, s: 32, c: col, max: w - 60 }); wrap(ctx, sub, x + 36, y + 86, w - 60, { s: 26, c: C.text }); ctx.restore(); }
// célula estilizada
function cell(ctx, x, y, r, col, label, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const s = eob(p); ctx.scale(s, s); ctx.globalAlpha *= cl(p * 2);
  const g = ctx.createRadialGradient(-r * .3, -r * .3, 4, 0, 0, r); g.addColorStop(0, col + 'ee'); g.addColorStop(1, col + '66'); ctx.fillStyle = g; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, rr = r * (1 + .05 * Math.sin(a * 5 + (o.t || 0) * 2)); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.stroke();
  ctx.fillStyle = 'rgba(11,18,32,.55)'; ctx.beginPath(); ctx.ellipse(r * .1, r * .05, r * .42, r * .36, .4, 0, 7); ctx.fill();
  if (o.gran) { ctx.fillStyle = o.gran; for (let i = 0; i < 18; i++) { const a = rnd(i) * 6.283, d = r * (.5 + rnd(i + 3) * .35); ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 5, 0, 7); ctx.fill(); } }
  text(ctx, label, 0, r + 34, { w: 800, s: 28, c: col, a: 'center' }); if (o.sub) text(ctx, o.sub, 0, r + 66, { w: 500, s: 22, c: C.mute, a: 'center' }); ctx.restore(); }
function emit(ctx, x1, y1, x2, y2, lt, t0, col, label) { if (lt < t0) return; for (let i = 0; i < 6; i++) { const u = ((lt - t0) * .6 + i / 6) % 1; const x = mix(x1, x2, u), y = mix(y1, y2, u) + Math.sin(u * 9 + i) * 10; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); ctx.restore(); }
  if (label) chip(ctx, label, (x1 + x2) / 2, (y1 + y2) / 2 - 34, col, lin(lt, t0, t0 + .4), { s: 22, fill: true }); }
function worm(ctx, x, y, len, t, col = '#f1d6a4', th = 16) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = th; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; ctx.lineTo(x + u * len, y + Math.sin(u * 7 + t * 3) * 18); } ctx.stroke(); ctx.restore(); }

export default {
  caso: { draw(ctx, lt, S) {
    caseCard(ctx, 110, 150, 860, [
      { t: 'Menino, *6 anos*, área *sem rede de esgoto*', at: S.w('Menino') },
      { t: '*Tosse seca*, chiado e febre baixa há 1 semana', at: S.w('tosse') },
      { t: 'RX: *infiltrados migratórios*', at: S.w('radiografia') },
      { t: 'Hemograma: *eosinófilos 25%*', at: S.w('hemograma') },
      { t: 'Semanas depois: *verme cilíndrico ~20 cm* nas fezes', at: S.w('Algumas') }], lt, { title: 'CASO CLÍNICO · PEDIATRIA' });
    const tX = S.w('radiografia'), tH = S.w('hemograma'), tV = S.w('Algumas'), tQ = S.w('liga');
    xray(ctx, 1080, 190, 720, 620, lt - tX, fadeWin(lt, tX, tH));
    ctx.save(); ctx.globalAlpha = 1 - lin(lt, tV - .4, tV); lab(ctx, 1080, 260, 720, [{ k: 'Hemoglobina', v: '11,8', ref: 'g/dL' }, { k: 'Leucócitos', v: '13.400', ref: '/mm³', flag: 'up' }, { k: 'Eosinófilos', v: '25 %', ref: 'ref. ~1–5%', flag: 'up' }], lt, { at: tH }); ctx.restore();
    if (lt >= tH && lt < tV) {} // lab permanece até o verme
    photo(ctx, 'ascaris_mf', 1120, 170, 640, 640, fadeWin(lt, tV, tQ), { cap: 'Verme adulto (imagem real)', credit: ATLAS });
    if (lt >= tQ) { const p = ap(lt, tQ); ctx.save(); ctx.globalAlpha = eo(p); text(ctx, '?', 1440, 420, { w: 800, s: 260, c: C.amber, a: 'center' }); ctx.restore();
      chip(ctx, 'TOSSE', 1200, 690, C.blue, ap(lt, S.w('tosse', tQ - .1)), { s: 30 }); chip(ctx, 'EOSINOFILIA', 1440, 760, C.violet, ap(lt, S.w('eosinófilos', tQ)), { s: 30 }); chip(ctx, 'VERME', 1680, 690, C.amber, ap(lt, S.w('verme', tQ)), { s: 30 }); }
  } },
  intro: { draw(ctx, lt, S) {
    const p = ap(lt, 0, .8); ctx.save(); enter(ctx, p, 0, 40); text(ctx, 'HELMINTÍASES', W / 2, 330, { w: 800, s: 120, a: 'center', ls: 6 }); ctx.fillStyle = C.teal; ctx.fillRect(W / 2 - 160, 410, 320 * eo(lin(lt, .3, 1.2)), 8);
    text(ctx, 'Capítulo 1 · Fundamentos, ciclos e imunologia', W / 2, 475, { w: 500, s: 40, c: C.mute, a: 'center' }); ctx.restore();
    const items = [['O que são', 'helmintos'], ['Classificação', 'classificam'], ['Epidemiologia', 'saúde'], ['Ciclos', 'ciclos'], ['Etiopatogênese', 'doença'], ['Imunidade', 'sistema'], ['Imunopatologia', 'lesando']];
    items.forEach(([s, w], i) => chip(ctx, s, 250 + (i % 4) * 470, 640 + Math.floor(i / 4) * 110 + (i >= 4 ? 0 : 0) , [C.teal, C.blue, C.green, C.amber, C.orange, C.violet, C.red][i], ap(lt, S.w(w, 3)), { s: 32 }));
    const tc = S.w('caso'); if (lt > tc) chip(ctx, '↩ e voltamos ao caso do menino', W / 2, 880, C.pink, ap(lt, tc), { s: 30 });
  } },
  oque: { draw(ctx, lt, S) {
    title(ctx, 'O que são helmintos?', lt);
    bullets(ctx, [{ t: 'Organismos *multicelulares*, em geral *macroscópicos*', at: S.w('organismos') }, { t: 'Ciclos complexos: *ovo → larva → adulto*', at: S.w('ciclos') },
      { t: '*Não se multiplicam* no hospedeiro definitivo: carga = *reinfecções*', at: S.w('regra') }, { t: 'Infecções *crônicas*: resposta imune pouco eficaz', at: S.w('crônicas') }], 110, 280, 820, lt, { s: 36 });
    const tO = S.w('ovo'), tC = S.w('carga'), tE = S.w('exceção');
    const st = [['asc_eggs', [0, 0, .5, .86], 'Ovo', S.w('ovo')], ['larva_green', null, 'Larva', S.w('larva')], ['ascaris_mf', [0, 0, 1, .5], 'Adulto', S.w('adulto')]];
    st.forEach(([k, src, cap, at], i) => photo(ctx, k, 1010 + i * 290, 300, 270, 300, fadeWin(lt, at, tC), { src, cap }));
    if (lt > tO && lt < tC) text(ctx, ATLAS, 1860, 630, { w: 400, s: 17, c: C.mute, a: 'right' });
    const gp = fadeWin(lt, tC, null); if (gp > 0) { ctx.save(); enter(ctx, gp, 0, 30); panel(ctx, 1010, 270, 820, 360, {}); text(ctx, 'Carga parasitária × doença', 1050, 315, { w: 800, s: 30 });
      [[.15, 'poucos vermes', 'poucos sintomas', C.green], [.45, '', '', C.amber], [.95, 'muitos vermes', 'doença grave', C.red]].forEach(([v, a1, a2, col], i) => { const bh = 210 * v * eo(lin(lt, tC + .3 + i * .3, tC + 1 + i * .3)); ctx.fillStyle = col; ctx.fillRect(1100 + i * 250, 590 - bh, 150, bh); if (a1) { text(ctx, a1, 1175 + i * 250, 365 + (i ? 0 : 140), { w: 700, s: 22, c: col, a: 'center' }); text(ctx, a2, 1175 + i * 250, 392 + (i ? 0 : 140), { w: 500, s: 22, c: C.mute, a: 'center' }); } }); ctx.restore(); }
    callout(ctx, 'atencao', 'Exceção: *Strongyloides stercoralis* faz *autoinfecção* e pode se multiplicar dentro do paciente.', 1010, 670, 820, ap(lt, tE), { label: 'EXCEÇÃO · GUARDE ESTE NOME' });
  } },
  geo: { draw(ctx, lt, S) {
    title(ctx, 'Geo-helmintos', lt, { sub: 'precisam de um período no solo para se tornar infectantes' });
    const tN = S.w('Eles'), tCl = S.w('clássicos'), tP = S.w('Na', 10), tO = S.w('oxiúro');
    node(ctx, { x: 260, y: 420, t: 'FEZES', sub: 'ovos / larvas', c: C.orange, at: .8 }, lt); node(ctx, { x: 700, y: 420, t: 'SOLO', sub: 'calor + umidade', c: C.amber, at: 1.6 }, lt);
    node(ctx, { x: 1140, y: 420, t: 'INFECTANTE', sub: 'dias a semanas', c: C.green, at: 2.6 }, lt); node(ctx, { x: 1580, y: 420, t: 'NOVO HOSPEDEIRO', sub: 'boca ou pele', c: C.teal, w: 320, at: 3.4 }, lt);
    arrow(ctx, 395, 420, 565, 420, ap(lt, 1.2)); arrow(ctx, 835, 420, 1005, 420, ap(lt, 2.2)); arrow(ctx, 1275, 420, 1415, 420, ap(lt, 3.1));
    [['sem hospedeiro intermediário', S.w('precisam', tN)], ['não passa direto de pessoa a pessoa', S.w('infecção', tN)]].forEach(([s, at], i) => chip(ctx, s, 520 + i * 640, 560, C.mute, ap(lt, at), { s: 26 }));
    ['Ascaris', 'Trichuris', 'Ancilostomídeos', 'Strongyloides'].forEach((s, i) => chip(ctx, s, 330 + i * 420, 660, C.amber, ap(lt, S.w(i < 3 ? s.slice(0, 6) : 'Strongyloides', tCl - .5)), { s: 30, f: 'Inter' }));
    callout(ctx, 'pratica', 'O ovo de hoje *não infecta amanhã*: precisa amadurecer no solo. O problema é o *saneamento*, não o contato com o doente.', 110, 740, 860, ap(lt, tP), { s: 29 });
    callout(ctx, 'prova', '*Oxiúro* é diferente: ovo infectante *em poucas horas* na pele perianal → transmissão *dentro de casa*.', 1010, 740, 800, ap(lt, tO), { s: 29 });
  } },
  class: { draw(ctx, lt, S) {
    title(ctx, 'Classificação', lt);
    const tN = S.w('nematelmintos'), tP = S.w('platelmintos');
    node(ctx, { x: 500, y: 300, t: 'NEMATELMINTOS', sub: 'corpo cilíndrico', c: C.amber, w: 420, hl: true, at: tN }, lt);
    const nem = [['Ascaris lumbricoides', 'ascaridíase · lombriga', 'Ascaris'], ['Ancylostoma / Necator', 'ancilostomíase · amarelão', 'Ancylostoma'], ['Strongyloides stercoralis', 'estrongiloidíase', 'Strongyloides'], ['Trichuris trichiura', 'tricuríase · verme-chicote', 'Trichuris'], ['Enterobius vermicularis', 'enterobíase · oxiúro', 'Enterobius']];
    nem.forEach(([sp, d, w], i) => { const p = ap(lt, S.w(w)); if (p <= 0) return; ctx.save(); enter(ctx, p, -20, 0); const y = 420 + i * 98; panel(ctx, 140, y - 40, 760, 82, { fill: C.panel2, stroke: C.line, bar: C.amber, r: 14 }); text(ctx, sp, 175, y - 10, { w: 700, s: 30, f: 'Inter', c: C.text }); text(ctx, d, 175, y + 22, { w: 500, s: 23, c: C.mute }); ctx.restore(); });
    node(ctx, { x: 1400, y: 300, t: 'PLATELMINTOS', sub: 'corpo achatado', c: C.violet, w: 420, hl: true, at: tP }, lt);
    node(ctx, { x: 1160, y: 450, t: 'TREMATÓDEOS', sub: 'corpo foliáceo', c: C.violet, w: 330, at: S.w('trematódeos') }, lt); node(ctx, { x: 1640, y: 450, t: 'CESTÓDEOS', sub: 'em fita, segmentado', c: C.violet, w: 330, at: S.w('cestódeos') }, lt);
    arrow(ctx, 1330, 345, 1220, 395, ap(lt, S.w('trematódeos'))); arrow(ctx, 1470, 345, 1580, 395, ap(lt, S.w('cestódeos')));
    [[1160, 610, 'Schistosoma mansoni', 'esquistossomose · barriga d\'água', S.w('Schistosoma')], [1640, 610, 'Taenia solium / T. saginata', 'teníase · solitária', S.w('Taenia')], [1640, 760, 'T. solium (larva = cisticerco)', 'cisticercose', S.w('larvária')]].forEach(([x, y, a, b, at]) => { const p = ap(lt, at); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 20); panel(ctx, x - 230, y - 50, 460, 100, { fill: C.panel2, stroke: C.line, bar: C.violet, r: 14 }); text(ctx, a, x - 200, y - 14, { w: 700, s: 26, max: 410 }); text(ctx, b, x - 200, y + 20, { w: 500, s: 22, c: C.mute, max: 410 }); ctx.restore(); });
  } },
  nemat: { draw(ctx, lt, S) {
    title(ctx, 'Nematódeos: anatomia', lt);
    bullets(ctx, [{ t: 'Corpo *cilíndrico* com *cutícula*', at: S.w('cilíndrico') }, { t: 'Tubo digestivo *completo*: boca e ânus', at: S.w('tubo') }, { t: 'Cavidade primária: *pseudoceloma*', at: S.w('cavidade') }, { t: '*Sexos separados*; macho menor, cauda *enrolada*', at: S.w('sexos') }], 110, 290, 640, lt, { c: C.amber, s: 34 });
    photo(ctx, 'nem_anat', 780, 240, 470, 700, ap(lt, .6), { src: [.2, 0, .6, 1], cap: 'Nematódeo (esquema)', credit: SLIDE });
    const tA = S.w('Ascaris'); const r = photo(ctx, 'ascaris_mf', 1290, 240, 560, 700, ap(lt, tA - .4), { cap: 'Ascaris lumbricoides: ♀ e ♂', credit: ATLAS });
    if (r) { pointer(ctx, r.x + r.w * .55, r.y + r.h * .1, 1700, 330, 'fêmea', ap(lt, S.w('fêmea')), C.pink); pointer(ctx, r.x + r.w * .85, r.y + r.h * .62, 1700, 830, 'macho: cauda enrolada', ap(lt, S.w('macho')), C.blue); }
  } },
  cest: { draw(ctx, lt, S) {
    title(ctx, 'Cestódeos: as tênias', lt);
    const tSo = S.w('solium'); const p1 = fadeWin(lt, .4, tSo);
    const r = photo(ctx, 'cest_diag', 110, 260, 1000, 660, p1, { cap: 'Tênia adulta (esquema)', credit: SLIDE });
    [['ESCÓLEX', 'fixação: ventosas ± ganchos', S.w('escólex')], ['COLO', 'região de crescimento', S.w('colo')], ['ESTRÓBILO', 'cadeia de proglotes', S.w('estróbilo')], ['PROGLOTES GRÁVIDAS', 'cheias de ovos', S.w('grávidas')]].forEach(([a, b, at], i) => { const p = Math.min(ap(lt, at), p1); if (p <= 0) return; ctx.save(); enter(ctx, p, 30, 0); panel(ctx, 1170, 280 + i * 150, 640, 120, { fill: C.panel2, bar: C.violet }); text(ctx, a, 1210, 322 + i * 150, { w: 800, s: 32, c: C.violet }); text(ctx, b, 1210, 362 + i * 150, { w: 500, s: 26, c: C.mute }); ctx.restore(); });
    const p2 = ap(lt, tSo - .2); if (p2 > 0) { photo(ctx, 'solium_scolex', 160, 270, 760, 560, p2, { cap: 'Taenia solium', credit: SLIDE }); photo(ctx, 'saginata_scolex', 1000, 270, 760, 560, ap(lt, S.w('saginata', tSo + 1)), { src: [.08, 0, .84, .93], cap: 'Taenia saginata', credit: 'Imagem: slides da disciplina (banco de imagens)' });
      chip(ctx, 'escólex globoso · DUPLA COROA DE ACÚLEOS', 540, 880, C.red, ap(lt, S.w('globoso')), { s: 26, fill: true }); chip(ctx, 'escólex quadrangular · SEM ACÚLEOS (inerme)', 1380, 880, C.teal, ap(lt, S.w('quadrangular')), { s: 26, fill: true }); }
  } },
  trem: { draw(ctx, lt, S) {
    title(ctx, 'Trematódeos: Schistosoma', lt);
    photo(ctx, 'trem_diag', 110, 250, 430, 700, ap(lt, .4), { cap: 'Trematódeo (esquema)', credit: SLIDE });
    const r = photo(ctx, 'schisto_sem', 580, 250, 760, 520, ap(lt, S.w('Nesta') - .3), { dark: true, cap: 'Microscopia eletrônica: casal de S. mansoni', credit: SLIDE });
    if (r) { pointer(ctx, r.x + r.w * .62, r.y + r.h * .3, 1180, 330, 'macho', ap(lt, S.w('macho', S.w('Nesta'))), C.blue); pointer(ctx, r.x + r.w * .3, r.y + r.h * .68, 760, 700, 'fêmea', ap(lt, S.w('fêmea', S.w('Nesta'))), C.pink); }
    bullets(ctx, [{ t: '*Sexos separados*', at: S.w('sexos') }, { t: 'Fêmea no *canal ginecóforo* do macho', at: S.w('canal') }, { t: 'Vivem nas *veias do sistema porta*', at: S.w('veias') }], 1380, 300, 470, lt, { c: C.violet, s: 32 });
    photo(ctx, 'schisto_mf', 1380, 640, 470, 300, ap(lt, S.w('acoplados')), { cap: 'Casal adulto (microscopia óptica)' });
  } },
  epi: { draw(ctx, lt, S) {
    title(ctx, 'Epidemiologia e importância', lt);
    bullets(ctx, [{ t: 'Doenças *negligenciadas*: pobreza, saneamento precário, baixa escolaridade', at: S.w('negligenciadas') }, { t: 'Regiões *tropicais e subtropicais*', at: S.w('tropicais') }, { t: 'Mais afetadas: *crianças em idade escolar*', at: S.w('crianças') }, { t: 'Brasil: esquistossomose endêmica no *Nordeste* e em parte do *Sudeste* (MG)', at: S.w('Brasil') }], 110, 280, 880, lt, { c: C.green, s: 33 });
    const imp = ['Desnutrição', 'Anemia', 'Crescimento', 'Aprendizado', 'Produtividade']; imp.forEach((s, i) => tile(ctx, 1060 + (i % 2) * 400, 270 + Math.floor(i / 2) * 150, 370, 120, s, ['ingestão e absorção', 'perda de sangue e ferro', 'déficit de crescimento', 'déficit cognitivo e escolar', 'queda no trabalho'][i], [C.orange, C.red, C.amber, C.blue, C.violet][i], ap(lt, S.w(['desnutrição', 'anemia', 'crescimento', 'aprendizado', 'produtividade'][i]))));
    const tC = S.w('controle'); ['SANEAMENTO', 'EDUCAÇÃO EM SAÚDE', 'TRATAMENTO EM MASSA'].forEach((s, i) => { const p = ap(lt, S.w(['saneamento', 'educação', 'tratamento'][i], tC)); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); panel(ctx, 160 + i * 560, 800, 500, 110, { fill: C.green, stroke: C.green }); text(ctx, s, 410 + i * 560, 856, { w: 800, s: 32, c: '#062014', a: 'center' }); ctx.restore(); });
    if (lt > tC) text(ctx, 'PILARES DO CONTROLE', W / 2, 770, { w: 800, s: 24, c: C.green, a: 'center', ls: 4, alpha: ap(lt, tC) });
  } },
  ciclo: { draw(ctx, lt, S) {
    title(ctx, 'Ciclos biológicos', lt);
    const tM = S.w('monoxenos'), tH = S.w('heteroxenos'), tV = S.w('vias');
    const p1 = ap(lt, tM); if (p1 > 0) { ctx.save(); enter(ctx, p1, 0, 30); panel(ctx, 110, 260, 820, 300, { bar: C.amber }); text(ctx, 'MONOXENOS · 1 hospedeiro', 150, 310, { w: 800, s: 32, c: C.amber }); ctx.restore();
      ['Ascaris', 'Trichuris', 'Ancilostomídeos', 'Enterobius', 'Strongyloides'].forEach((s, i) => chip(ctx, s, 160 + (i % 3) * 250, 400 + Math.floor(i / 3) * 90, C.amber, ap(lt, S.w(s.slice(0, 6), tM)), { a: 'left', s: 26 })); }
    const p2 = ap(lt, tH); if (p2 > 0) { ctx.save(); enter(ctx, p2, 0, 30); panel(ctx, 990, 260, 820, 300, { bar: C.violet }); text(ctx, 'HETEROXENOS · hospedeiro intermediário', 1030, 310, { w: 800, s: 32, c: C.violet, max: 760 }); ctx.restore();
      [['Schistosoma → caramujo Biomphalaria', 'Schistosoma'], ['Taenia → porco (T. solium) ou boi (T. saginata)', 'Taenia']].forEach(([s, w], i) => { const q = ap(lt, S.w(w, tH)); if (q <= 0) return; ctx.save(); enter(ctx, q, 20, 0); wrap(ctx, s, 1040, 370 + i * 90, 740, { s: 30 }); ctx.restore(); }); }
    const tO = S.w('oral'), tP = S.w('percutânea');
    photo(ctx, 'asc_eggs', 110, 600, 330, 330, ap(lt, tO), { src: [0, 0, .5, .86], cap: 'ovo (Ascaris)' }); callout(ctx, 'info', '*VIA ORAL*: ingestão de *ovos* ou *cisticercos*', 460, 640, 440, ap(lt, tO), { label: 'ENTRADA 1', s: 30 });
    photo(ctx, 'schisto_egg_cerc', 990, 600, 330, 330, ap(lt, S.w('cercárias')), { src: [.5, 0, .5, .86], cap: 'cercária (Schistosoma)' }); callout(ctx, 'info', '*VIA PERCUTÂNEA*: *larvas* ou *cercárias* atravessam a pele', 1340, 640, 470, ap(lt, tP), { label: 'ENTRADA 2', s: 30 });
    if (lt > tO) text(ctx, ATLAS, 1810, 950, { w: 400, s: 17, c: C.mute, a: 'right' });
  } },
  loss: { draw(ctx, lt, S) {
    title(ctx, 'Migração tecidual: o ciclo pulmonar', lt);
    const N = [['PELE / INTESTINO', 'entrada', 'larva'], ['SANGUE', 'circulação', 'sangue'], ['FÍGADO → CORAÇÃO', '', 'fígado'], ['PULMÃO', 'capilar → alvéolo', 'pulmão'], ['TRAQUEIA', 'sobe', 'traqueia'], ['DEGLUTIÇÃO', 'faringe', 'deglutida'], ['INTESTINO DELGADO', 'vira adulto', 'adulta']];
    const pos = [[260, 330], [700, 330], [1140, 330], [1580, 330], [1580, 560], [1140, 560], [700, 560]];
    N.forEach(([t, sub, w], i) => node(ctx, { x: pos[i][0], y: pos[i][1], t, sub, w: 360, c: i === 3 ? C.red : C.teal, hl: i === 3 && lt > S.w('pulmão'), at: S.w(w) }, lt));
    for (let i = 0; i < 6; i++) { const [x1, y1] = pos[i], [x2, y2] = pos[i + 1]; const at = S.w(N[i + 1][2]) - .3; if (y1 === y2) arrow(ctx, x1 + (x2 > x1 ? 185 : -185), y1, x2 + (x2 > x1 ? -185 : 185), y2, ap(lt, at, .5), C.mute); else arrow(ctx, x1, y1 + 55, x2, y2 - 55, ap(lt, at, .5), C.mute); }
    // larva viajando
    const cues = N.map(n => S.w(n[2])); let k = 0; cues.forEach((c, i) => { if (lt >= c) k = i; }); const u = cl((lt - cues[k]) / .8); const [ax, ay] = pos[k], [bx, by] = pos[Math.min(6, k + 1)]; if (lt > cues[0]) worm(ctx, mix(ax, bx, k < 6 ? eo(u) * .5 : 0) - 40, mix(ay, by, k < 6 ? eo(u) * .5 : 0) - 80, 80, lt, '#fde68a', 8);
    ['Ascaris', 'Ancilostomídeos', 'Strongyloides'].forEach((s, i) => chip(ctx, s, 380 + i * 420, 700, C.amber, ap(lt, S.w(i === 1 ? 'ancilostomídeos' : s)), { s: 30 }));
    callout(ctx, 'prova', 'Migração pulmonar = *tosse + chiado + eosinofilia* (síndrome de Löffler)', 310, 780, 1300, ap(lt, S.w('regra')), { label: 'REGRA DE OURO', s: 34 });
  } },
  fatores: { draw(ctx, lt, S) {
    title(ctx, 'Infecção ≠ doença: o que decide?', lt);
    const tP = S.w('Do'), tH = S.w('Do', tP + 1), tA = S.w('ambiente');
    card3(ctx, 110, 270, 540, 650, 'PARASITO', C.amber, ['espécie', 'carga parasitária', 'localização', 'fase evolutiva', 'evasão imune'].map((t, i) => ({ t, at: S.w(['espécie', 'carga', 'localização', 'fase', 'capacidade'][i], tP) })), lt, tP);
    card3(ctx, 690, 270, 540, 650, 'HOSPEDEIRO', C.blue, ['idade', 'estado nutricional', 'imunidade', 'genética', 'coinfecções'].map((t, i) => ({ t, at: S.w(['idade', 'estado', 'imunidade', 'genética', 'coinfecções'][i], tH) })), lt, tH);
    card3(ctx, 1270, 270, 540, 650, 'AMBIENTE', C.green, ['saneamento', 'clima', 'condições socioeconômicas'].map((t, i) => ({ t, at: S.w(['saneamento', 'clima', 'condições'][i], tA) })), lt, tA);
  } },
  mecan: { draw(ctx, lt, S) {
    title(ctx, 'Mecanismos de lesão', lt);
    const M = [['Espoliativo', 'consome nutrientes e sangue → *anemia ferropriva* (ancilostomíase)', 'Espoliativo', C.red], ['Mecânico / obstrutivo', 'massa de vermes obstrui a alça → *bolo de áscaris*', 'Mecânico', C.orange], ['Traumático / irritativo', 'lesão de mucosa e *migração tecidual*', 'Traumático', C.amber], ['Tóxico-alérgico', 'produtos de *excreção e secreção*', 'Tóxico', C.pink], ['Inflamatório', 'resposta contra *ovos, larvas ou vermes mortos*', 'inflamatório', C.violet]];
    M.forEach(([a, b, w, col], i) => { const p = ap(lt, S.w(w)); if (p <= 0) return; ctx.save(); enter(ctx, p, -30, 0); panel(ctx, 110, 260 + i * 126, 1000, 108, { fill: C.panel2, bar: col }); text(ctx, a, 150, 296 + i * 126, { w: 800, s: 30, c: col }); wrap(ctx, b, 150, 318 + i * 126, 930, { s: 25, hl: col }); ctx.restore(); });
    const cues = M.map(m => S.w(m[2])); const k = phase(lt, cues); const pics = [['ancylo_sem', null, 'Cápsula bucal com dentes (Ancylostoma)', true], ['ascaris_mf', null, 'Ascaris adulto', false], ['strongy_larvae', [0, 0, .5, .86], 'Larva filarioide (Strongyloides)', false], ['larva_green', null, 'Larva de nematódeo', false], ['schisto_egg_cerc', [0, 0, .5, .86], 'Ovo de S. mansoni → granuloma', false]];
    pics.forEach(([key, src, cap, dark], i) => photo(ctx, key, 1170, 260, 640, 500, k === i ? fadeWin(lt, cues[i], cues[i + 1] ?? null) : 0, { src, cap, dark }));
    callout(ctx, 'imuno', 'Em muitas helmintíases, quem mais lesa é a *nossa própria resposta inflamatória*.', 1170, 840 - 30, 640, ap(lt, S.w('Repare')), { s: 26 });
  } },
  inata: { bg: { tint: '#1a1433' }, draw(ctx, lt, S) {
    title(ctx, 'Imunidade inata: o alarme', lt, { ac: C.violet });
    const tL = S.w('lesa'), tA = S.w('alarminas'), tI = S.w('ILC2'), tP = S.w('ILC2', tI + 1);
    // lúmen + epitélio
    ctx.save(); ctx.globalAlpha = ap(lt, .5); text(ctx, 'LÚMEN INTESTINAL', 160, 300, { w: 700, s: 24, c: C.mute, ls: 3 }); for (let i = 0; i < 11; i++) { const x = 160 + i * 150, dam = i === 5 && lt > tL; panel(ctx, x, 380, 140, 150, { fill: dam ? '#4c1d24' : '#1e2f4f', stroke: dam ? C.red : '#3b5683', r: 14, shadow: false }); ctx.fillStyle = dam ? C.red : '#5b7bb5'; ctx.beginPath(); ctx.ellipse(x + 70, 470, 22, 18, 0, 0, 7); ctx.fill(); } text(ctx, 'EPITÉLIO (barreira: pele, muco, epitélio)', 160, 565, { w: 700, s: 24, c: C.mute, ls: 1 }); ctx.restore();
    if (lt > .5) worm(ctx, mix(-200, 700, eo(lin(lt, .5, tL))), 340, 260, lt, '#f1d6a4', 18);
    ['IL-25', 'IL-33', 'TSLP'].forEach((s, i) => { const at = S.w(['vinte', 'trinta', 'TSLP'][i], tA); emit(ctx, 985, 530, 600 + i * 380, 760, lt, at, C.red, null); chip(ctx, s, 600 + i * 380, 700, C.red, ap(lt, at), { s: 30, fill: true }); });
    cell(ctx, 1500, 800, 80, '#a78bfa', 'ILC2', ap(lt, tI), { t: lt, sub: 'célula linfoide inata tipo 2' });
    if (lt > tP) { emit(ctx, 1590, 780, 1800, 640, lt, tP, C.violet); chip(ctx, 'IL-5', 1720, 700, C.violet, ap(lt, S.w('cinco', tP)), { s: 28, fill: true }); chip(ctx, 'IL-13', 1720, 860, C.violet, ap(lt, S.w('treze', tP)), { s: 28, fill: true }); }
    callout(ctx, 'imuno', 'ILC2 produz IL-5 e IL-13 *antes* dos linfócitos T', 110, 800, 620, ap(lt, S.w('antes')), { s: 28 });
  } },
  th2: { bg: { tint: '#1a1433' }, draw(ctx, lt, S) {
    title(ctx, 'Imunidade adaptativa: resposta Th2', lt, { ac: C.violet });
    cell(ctx, 960, 420, 90, '#a78bfa', 'Th2', ap(lt, S.w('Th2')), { t: lt });
    const t4 = S.w('quatro', S.w('quatro') + 1), t5 = S.w('cinco', S.w('cinco') + 1), t13 = S.w('treze', S.w('treze') + 1);
    arrow(ctx, 870, 460, 560, 560, ap(lt, t4), C.blue, { label: 'IL-4', lw: 5 }); cell(ctx, 440, 640, 70, '#60a5fa', 'Linfócito B', ap(lt, t4 + .3), { t: lt });
    arrow(ctx, 520, 640, 300, 700, ap(lt, S.w('IgE')), C.blue, { lw: 4 }); chip(ctx, 'IgE', 230, 700, C.blue, ap(lt, S.w('IgE')), { s: 30, fill: true }); cell(ctx, 230, 840, 56, '#f472b6', 'Mastócito', ap(lt, S.w('mastócitos')), { t: lt, gran: '#fbcfe8' });
    arrow(ctx, 960, 575, 960, 655, ap(lt, t5), C.orange, { label: 'IL-5', lx: 60, ly: 0, lw: 5 }); cell(ctx, 960, 740, 70, '#fb923c', 'Eosinófilo', ap(lt, t5 + .3), { t: lt, gran: '#fed7aa' });
    if (lt > S.w('atacam')) { worm(ctx, 1080, 860, 160, lt, '#fde68a', 10); emit(ctx, 1010, 780, 1140, 860, lt, S.w('atacam'), C.orange); chip(ctx, 'proteínas dos grânulos', 1200, 930, C.orange, ap(lt, S.w('proteínas')), { s: 22 }); }
    arrow(ctx, 1050, 460, 1360, 560, ap(lt, t13), C.green, { label: 'IL-13', lw: 5 });
    const pm = ap(lt, t13 + .3); if (pm > 0) { ctx.save(); enter(ctx, pm, 30, 0); panel(ctx, 1380, 540, 430, 230, { bar: C.green }); text(ctx, 'Epitélio e músculo', 1420, 585, { w: 800, s: 28, c: C.green }); wrap(ctx, '↑ *muco* (células caliciformes) · ↑ *contração* intestinal', 1420, 620, 370, { s: 26, hl: C.green }); ctx.restore(); }
    callout(ctx, 'imuno', 'Estratégia de *expulsão*: mais muco + mais peristaltismo → o verme é *empurrado para fora*', 1290, 800, 560, ap(lt, S.w('resultado')), { s: 26 });
  } },
  eos: { draw(ctx, lt, S) {
    title(ctx, 'Na prática: eosinofilia', lt, { ac: C.green });
    lab(ctx, 110, 260, 640, [{ k: 'Leucócitos', v: '12.000', ref: '/mm³' }, { k: 'Eosinófilos', v: '18 %', ref: '~1–5%', flag: 'up' }, { k: 'Eosinófilos abs.', v: '2.160', ref: '< 500/mm³', flag: 'up' }], lt, { at: .6, title: 'HEMOGRAMA · EXEMPLO' });
    table(ctx, 820, 270, [{ t: 'FASE / LOCAL', w: 520, c: C.teal }, { t: 'EOSINOFILIA', w: 470, c: C.teal }], [
      { v: ['Migração tecidual (Löffler)', 'ALTA'], c: C.red, at: S.w('migração') }, { v: ['Só na luz intestinal (oxiúro)', 'pouca ou nenhuma'], at: S.w('oxiúro') }, { v: ['Tênia adulta (luminal)', 'pouca ou nenhuma'], at: S.w('tênia') }], lt, { at: S.w('intensa') - .5, rh: 80, s: 28 });
    callout(ctx, 'atencao', 'Eosinófilos *normais não excluem* helmintíase. Em uso de *corticoide*, a estrongiloidíase grave pode cursar *sem eosinofilia*.', 110, 640, 1700, ap(lt, S.w('atenção')), { s: 34 });
  } },
  evasao: { draw(ctx, lt, S) {
    title(ctx, 'Evasão imune: por que a infecção fica crônica?', lt);
    const E = [['Imunomodulação', 'estimula *T reguladoras* e *IL-10* → freia a inflamação', 'imunomodulação', C.violet], ['Camuflagem antigênica', 'o esquistossomo incorpora *moléculas do hospedeiro*', 'camuflagem', C.teal], ['Variação de estágio', 'cada fase expõe *antígenos diferentes*', 'Trocam', C.amber], ['Migração tecidual', 'fica *um passo à frente* da resposta', 'migram', C.orange]];
    E.forEach(([a, b, w, col], i) => tile(ctx, 110 + (i % 2) * 560, 270 + Math.floor(i / 2) * 290, 530, 260, a, b, col, ap(lt, S.w(w))));
    photo(ctx, 'schisto_couple2', 1250, 270, 600, 400, ap(lt, S.w('camuflagem')), { cap: 'S. mansoni: camuflagem com antígenos do hospedeiro', credit: SLIDE });
    callout(ctx, 'info', 'Alguns permanecem no organismo *mesmo com resposta imune ativa*.', 1250, 720, 600, ap(lt, S.w('Alguns')), { s: 28 });
  } },
  imunopat: { draw(ctx, lt, S) {
    title(ctx, 'Imunopatologia: quando a defesa lesa', lt, { ac: C.red });
    const T6 = [['Alergia / hipersensibilidade', 'urticária, broncoespasmo, *síndrome de Löffler*', 'Alergia', C.pink], ['Granulomas', 'ao redor dos ovos do esquistossomo → *fibrose e hipertensão portal*', 'Granulomas', C.violet], ['Inflamação tecidual', '*neurocisticercose* → convulsões', 'Inflamação', C.orange], ['Eosinofilia', 'no sangue e nos tecidos', 'Eosinofilia', C.amber], ['Infecções graves', '*hiperinfecção e disseminação* em imunossuprimidos', 'Infecções', C.red], ['Efeitos sistêmicos', '*anemia* e *desnutrição*', 'efeitos', C.teal]];
    T6.forEach(([a, b, w, col], i) => tile(ctx, 110 + (i % 3) * 580, 280 + Math.floor(i / 3) * 330, 550, 290, a, b, col, ap(lt, S.w(w))));
  } },
  volta: { draw(ctx, lt, S) {
    title(ctx, 'De volta ao caso', lt, { ac: C.pink });
    const y = 420; ctx.save(); ctx.globalAlpha = ap(lt, .3); ctx.fillStyle = C.line; ctx.fillRect(160, y, 1600, 6); ctx.restore();
    const steps = [[200, 'Ingestão de ovos', 'solo contaminado', 'ingeriu', C.amber], [620, 'Larvas no pulmão', '~1–2 semanas', 'pulmão', C.red], [1100, 'Traqueia → deglutição', '', 'traqueia', C.teal], [1560, 'Adultos no intestino', 'ovos nas fezes ~2–3 meses', 'intestino', C.green]];
    steps.forEach(([x, a, b, w, col]) => { const p = ap(lt, S.w(w)); if (p <= 0) return; ctx.save(); ctx.globalAlpha *= eo(p); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y + 3, 18 * eob(p), 0, 7); ctx.fill(); text(ctx, a, x, y - 60, { w: 800, s: 30, c: col, a: 'center' }); if (b) text(ctx, b, x, y - 25, { w: 500, s: 23, c: C.mute, a: 'center' }); ctx.restore(); });
    const tE = S.w('eosinófilos'); [['Eosinófilos 25%', C.violet], ['Infiltrados migratórios', C.blue], ['Tosse e chiado', C.blue]].forEach(([s, col], i) => chip(ctx, s, 620, 500 + i * 70, col, ap(lt, tE + i * .4), { s: 26 }));
    callout(ctx, 'prova', 'Na fase pulmonar, o *exame de fezes é NEGATIVO*: ainda não há vermes adultos produzindo ovos.', 860, 480, 950, ap(lt, S.w('detalhe')), { s: 30 });
    const tD = S.w('Diagnóstico'); const p = ap(lt, tD); if (p > 0) { ctx.save(); enter(ctx, p, 0, 30); panel(ctx, 210, 720, 1500, 120, { fill: C.pink, stroke: C.pink }); text(ctx, 'ASCARIDÍASE + SÍNDROME DE LÖFFLER (fase larvária)', W / 2, 780, { w: 800, s: 44, c: '#2a0a1a', a: 'center', max: 1440 }); ctx.restore(); }
    chip(ctx, 'Próximo: Capítulo 2 · Nematódeos →', W / 2, 900, C.amber, ap(lt, S.w('próximo')), { s: 30 });
  } },
};
