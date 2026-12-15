// Capítulo 2 — Nematódeos
const { W, H, C, cl, lin, eo, eob, mix, rnd, text, wrap, panel, enter, ap, title, bullets, chip, photo, pointer, callout, node, arrow, lab, caseCard, table } = window.K;
const ATLAS = 'Imagem: Atlas Virtual de Parasitologia – UNIFESP (slides da disciplina)';
const WIKI_SA = 'Imagem: Wikimedia Commons (CC BY-SA 4.0)';
const WIKI_0 = 'Imagem: Wikimedia Commons (CC0)';
const fadeWin = (lt, a, b, d = .35) => Math.min(lin(lt, a, a + d), b == null ? 1 : 1 - lin(lt, b - d, b));

function tile(ctx, x, y, w, h, head, sub, col, p) { if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); panel(ctx, x, y, w, h, { fill: C.panel2, stroke: col, lw: 2.5, bar: col }); text(ctx, head, x + 36, y + 50, { w: 800, s: 32, c: col, max: w - 60 }); wrap(ctx, sub, x + 36, y + 86, w - 60, { s: 26, c: C.text, hl: col }); ctx.restore(); }
function worm(ctx, x, y, len, t, col = '#f1d6a4', th = 16) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = th; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; ctx.lineTo(x + u * len, y + Math.sin(u * 7 + t * 3) * th * 1.1); } ctx.stroke(); ctx.restore(); }
function bigQ(ctx, lt, t0, x = 1440, y = 470) { if (lt < t0) return; ctx.save(); ctx.globalAlpha = eo(ap(lt, t0)); text(ctx, '?', x, y, { w: 800, s: 260, c: C.amber, a: 'center' }); ctx.restore(); }
// fluxo genérico: lista de nós com setas na ordem
function flow(ctx, lt, S, N, o = {}) { N.forEach((n, i) => { node(ctx, { w: o.w || 300, c: o.c || C.teal, ...n }, lt); if (i) { const a = N[i - 1]; const hor = Math.abs(a.y - n.y) < 5; const hw = (o.w || 300) / 2 + 8, hh = 60;
  if (hor) arrow(ctx, a.x + Math.sign(n.x - a.x) * hw, a.y, n.x - Math.sign(n.x - a.x) * hw, n.y, ap(lt, n.at - .3, .5), C.mute); else arrow(ctx, a.x, a.y + Math.sign(n.y - a.y) * hh, n.x, n.y - Math.sign(n.y - a.y) * hh, ap(lt, n.at - .3, .5), C.mute); } }); }
function check(ctx, s, x, y, col, p) { if (p <= 0) return; ctx.save(); enter(ctx, p, -20, 0); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 18, y, 18, 0, 7); ctx.fill(); text(ctx, '✓', x + 18, y + 2, { w: 800, s: 24, c: '#0b1220', a: 'center' }); wrap(ctx, s, x + 52, y - 20, 760, { s: 30, hl: col }); ctx.restore(); }

export default {
  intro: { draw(ctx, lt, S) {
    const p = ap(lt, 0, .8); ctx.save(); enter(ctx, p, 0, 40); text(ctx, 'NEMATÓDEOS', W / 2, 300, { w: 800, s: 120, a: 'center', ls: 6 }); ctx.fillStyle = C.amber; ctx.fillRect(W / 2 - 160, 380, 320 * eo(lin(lt, .3, 1.2)), 8);
    text(ctx, 'Capítulo 2 · os vermes cilíndricos', W / 2, 445, { w: 500, s: 40, c: C.mute, a: 'center' }); ctx.restore();
    ['Ascaris', 'Ancilostomídeos', 'Strongyloides', 'Trichuris', 'Enterobius'].forEach((s, i) => chip(ctx, s, 300 + i * 330, 560, C.amber, ap(lt, S.w('cinco') + i * .25), { s: 30, f: 'Inter' }));
    const R = [['CASO', 'caso', C.pink], ['CICLO', 'ciclo', C.teal], ['PATOGENIA', 'verme', C.orange], ['DIAGNÓSTICO', 'diagnóstico', C.blue], ['PRÁTICA', 'prática', C.green]];
    R.forEach(([s, w, col], i) => { node(ctx, { x: 300 + i * 330, y: 720, t: s, c: col, w: 250, at: S.w(w) }, lt); if (i) arrow(ctx, 300 + (i - 1) * 330 + 133, 720, 300 + i * 330 - 133, 720, ap(lt, S.w(w) - .2, .4), C.mute); });
    chip(ctx, '↩ começamos pelo Ascaris, o verme do menino do Cap. 1', W / 2, 870, C.pink, ap(lt, S.w('Começamos')), { s: 30 });
  } },
  asc_ciclo: { draw(ctx, lt, S) {
    title(ctx, 'Ascaris lumbricoides: ciclo', lt, { ac: C.amber });
    photo(ctx, 'ascaris_mf', 110, 250, 560, 420, ap(lt, .4), { cap: 'Adultos: ♀ (acima) e ♂ (abaixo)', credit: ATLAS });
    chip(ctx, 'fêmea > 20 cm', 220, 730, C.pink, ap(lt, S.w('fêmea')), { s: 30 }); chip(ctx, '~200 mil ovos/dia', 520, 730, C.amber, ap(lt, S.w('duzentos')), { s: 30 });
    const N = [{ x: 860, y: 320, t: 'OVO NAS FEZES', sub: 'ainda não infecta', at: S.w('ovo', 3) }, { x: 1170, y: 320, t: 'SOLO', sub: 'semanas → larva no ovo', at: S.w('semanas'), c: C.amber }, { x: 1480, y: 320, t: 'INGESTÃO', sub: 'água, alimento, mão', at: S.w('ingere') },
      { x: 1730, y: 470, t: 'ECLOSÃO', sub: 'intestino delgado', at: S.w('eclode'), w: 240 }, { x: 1480, y: 620, t: 'FÍGADO → CORAÇÃO', sub: 'via sangue', at: S.w('fígado') }, { x: 1170, y: 620, t: 'PULMÃO', sub: 'capilar → alvéolo', at: S.w('pulmão'), c: C.red }, { x: 860, y: 620, t: 'TRAQUEIA → DEGLUTIÇÃO', sub: 'sobe e é engolida', at: S.w('traqueia'), w: 300 }];
    N.forEach((n, i) => { node(ctx, { w: 280, c: C.teal, ...n }, lt); });
    for (let i = 1; i < N.length; i++) { const a = N[i - 1], b = N[i]; const p = ap(lt, b.at - .3, .5); if (Math.abs(a.y - b.y) < 5) { const s = Math.sign(b.x - a.x); arrow(ctx, a.x + s * 148, a.y, b.x - s * (b.w || 280) / 2 - s * 8, b.y, p, C.mute); } else arrow(ctx, a.x + (b.x > a.x ? 140 : 0), a.y + 55, b.x + (b.x > a.x ? 0 : 128), b.y - 55, p, C.mute, { bend: b.x > a.x ? .3 : -.3 }); }
    const tA = S.w('adulta'); node(ctx, { x: 1170, y: 790, t: 'ADULTO NO INTESTINO DELGADO', w: 520, c: C.amber, hl: true, at: tA }, lt); arrow(ctx, 860, 680, 960, 790, ap(lt, tA - .3, .5), C.mute, { bend: .3 });
    callout(ctx, 'prova', 'Ovo ingerido → ovos nas fezes: *~2 a 3 meses*. Na fase pulmonar, o *EPF é negativo*.', 110, 790, 760, ap(lt, S.w('dois')), { s: 28 });
  } },
  asc_clin: { draw(ctx, lt, S) {
    title(ctx, 'Ascaridíase: clínica e complicações', lt, { ac: C.amber });
    const T = [['Assintomática', 'a *maioria* das infecções', 'assintomática', C.green], ['Fase larvária', '*síndrome de Löffler*: tosse, chiado, eosinofilia', 'larvária', C.blue], ['Fase adulta', 'dor abdominal, náuseas; *desnutrição* em crianças', 'adulta', C.amber],
      ['Obstrução intestinal', '*bolo de áscaris*: cólica, vômitos, distensão', 'obstrução', C.red], ['Migração errática', 'colédoco / ducto pancreático → *colangite*, *abscesso hepático*, *pancreatite*', 'errática', C.orange]];
    T.forEach(([a, b, w, col], i) => tile(ctx, 110 + (i % 3) * 580, 260 + Math.floor(i / 3) * 320, 550, 290, a, b, col, ap(lt, S.w(w))));
    callout(ctx, 'atencao', '*Febre* e alguns *medicamentos* podem estimular a migração dos vermes.', 1270, 580, 550, ap(lt, S.w('Febre')), { s: 28 });
  } },
  asc_dx: { draw(ctx, lt, S) {
    title(ctx, 'Ascaris: diagnóstico e conduta', lt, { ac: C.amber });
    photo(ctx, 'asc_eggs', 110, 250, 560, 560, ap(lt, S.w('ovos') - .3), { src: [0, 0, .5, .86], cap: 'Ovo fértil: casca grossa e mamilonada', credit: ATLAS });
    bullets(ctx, [{ t: '*EPF*: ovos nas fezes (muitos ovos → fácil achar)', at: S.w('exame') }, { t: 'Sedimentação: *Hoffman, Pons e Janer* (HPJ)', at: S.w('Hoffman') }, { t: '*Kato-Katz*: estima a carga (ovos/g)', at: S.w('Kato') },
      { t: 'Fase de *Löffler*: EPF *negativo*', at: S.w('Löffler') }, { t: 'Às vezes: verme no *US de vias biliares*', at: S.w('ultrassom') }], 730, 270, 1080, lt, { c: C.amber, s: 32 });
    callout(ctx, 'pratica', '*Albendazol* em dose única ou *mebendazol*.', 730, 640, 500, ap(lt, S.w('albendazol')), { s: 28, label: 'TRATAMENTO' });
    callout(ctx, 'atencao', 'Obstrução: início *clínico* (jejum, SNG, hidratação); *cirurgia* se complicar.', 1270, 640, 540, ap(lt, S.w('obstrução')), { s: 28 });
  } },
  anc_caso: { draw(ctx, lt, S) {
    caseCard(ctx, 110, 170, 860, [{ t: 'Lavrador, *42 anos*, trabalha *descalço* na roça', at: S.w('Lavrador') }, { t: '*Cansaço* progressivo, dispneia aos esforços', at: S.w('Queixa') }, { t: '*Geofagia* (vontade de comer terra)', at: S.w('vontade') }, { t: '*Palidez* e edema discreto nas pernas', at: S.w('pálido') }], lt, { title: 'CASO CLÍNICO · CLÍNICA MÉDICA' });
    const tH = S.w('Hemoglobina'), tQ = S.w('onde');
    lab(ctx, 1060, 200, 760, [{ k: 'Hemoglobina', v: '6,8', ref: 'g/dL', flag: 'down', at: tH }, { k: 'VCM / HCM', v: 'baixos', ref: 'micro / hipo', flag: 'down', at: S.w('microcítica') }, { k: 'Ferritina', v: 'baixa', ref: '', flag: 'down', at: S.w('ferritina') }, { k: 'Albumina', v: 'baixa', ref: '', flag: 'down', at: S.w('albumina') }, { k: 'Eosinófilos', v: 'discreto', ref: '', flag: 'up', at: S.w('eosinofilia') }], lt, { at: tH, title: 'EXAMES' });
    if (lt > tQ) { chip(ctx, 'De onde vem essa anemia?', 1440, 720, C.amber, ap(lt, tQ), { s: 40, fill: true }); }
  } },
  anc_ciclo: { draw(ctx, lt, S) {
    title(ctx, 'Ancilostomíase: o “amarelão”', lt, { ac: C.amber });
    chip(ctx, 'A. duodenale', 220, 300, C.amber, ap(lt, S.w('Ancylostoma')), { s: 30, f: 'Inter' }); chip(ctx, 'N. americanus', 500, 300, C.amber, ap(lt, S.w('Necator')), { s: 30, f: 'Inter' });
    photo(ctx, 'hook_egg', 110, 370, 540, 360, ap(lt, S.w('ovos') - .2), { src: [.3, .2, .5, .6], cap: 'Ovo de ancilostomídeo', credit: WIKI_SA });
    const N = [{ x: 1000, y: 330, t: 'OVO → SOLO', sub: 'eclode', at: S.w('ovos') }, { x: 1440, y: 330, t: 'LARVA RABDITOIDE', sub: 'vida livre no solo', at: S.w('rabditoides') }, { x: 1440, y: 480, t: 'LARVA FILARIOIDE', sub: 'forma infectante', at: S.w('filarioides'), c: C.red, hl: true },
      { x: 1000, y: 480, t: 'PENETRA NA PELE', sub: 'pés descalços', at: S.w('penetra') }, { x: 1000, y: 630, t: 'CICLO PULMONAR', sub: 'sangue → pulmão → deglutição', at: S.w('ciclo') }, { x: 1440, y: 630, t: 'DUODENO / JEJUNO', sub: 'adulto fixado na mucosa', at: S.w('duodeno'), c: C.amber }];
    flow(ctx, lt, S, N, { w: 380 });
    callout(ctx, 'pratica', '*Dermatite pruriginosa* no local de entrada da larva (“coceira da terra”).', 110, 770, 840, ap(lt, S.w('dermatite')), { s: 28 });
    callout(ctx, 'info', '*A. duodenale* também infecta por *via oral*.', 1000, 760, 820, ap(lt, S.w('oral')), { s: 28 });
  } },
  anc_pato: { draw(ctx, lt, S) {
    title(ctx, 'Como o ancilostomídeo causa anemia', lt, { ac: C.red });
    const r = photo(ctx, 'ancylo_sem', 110, 250, 640, 560, ap(lt, S.w('microscopia') - .3), { dark: true, cap: 'Cápsula bucal com dentes (Ancylostoma), MEV', credit: ATLAS });
    if (r) chip(ctx, 'Necator: lâminas cortantes', 430, 880, C.amber, ap(lt, S.w('Necator')), { s: 26 });
    const N = [{ x: 1000, y: 300, t: 'MORDE A MUCOSA', at: S.w('morde'), c: C.red }, { x: 1400, y: 300, t: 'ANTICOAGULANTES', at: S.w('anticoagulantes'), c: C.red }, { x: 1720, y: 300, t: 'SUGA SANGUE', at: S.w('suga'), c: C.red, w: 220 }];
    N.forEach((n, i) => { node(ctx, { w: 330, ...n }, lt); if (i) arrow(ctx, N[i - 1].x + (i === 2 ? 173 : 173), 300, n.x - (n.w || 330) / 2 - 8, 300, ap(lt, n.at - .3, .5), C.mute); });
    chip(ctx, 'mecanismo ESPOLIATIVO', 1360, 390, C.red, ap(lt, S.w('espoliativo')), { s: 26, fill: true });
    tile(ctx, 830, 450, 480, 200, 'Anemia ferropriva', '*microcítica e hipocrômica*', C.red, ap(lt, S.w('anemia')));
    tile(ctx, 1340, 450, 480, 200, 'Perda de proteínas', '*hipoalbuminemia* → edema', C.orange, ap(lt, S.w('proteínas')));
    callout(ctx, 'info', '*Jeca Tatu* (Monteiro Lobato): pálido, cansado, desanimado = o retrato do amarelão.', 830, 690, 480, ap(lt, S.w('Jeca')), { s: 26 });
    callout(ctx, 'pratica', '*Geofagia* é uma forma de *pica* ligada à deficiência de ferro.', 1340, 690, 480, ap(lt, S.w('geofagia')), { s: 26 });
    if (lt > S.w('crianças') && lt < S.w('Jeca')) chip(ctx, 'Crianças: ↓ crescimento e ↓ aprendizado', 1325, 690, C.amber, ap(lt, S.w('crianças')), { s: 30 });
  } },
  anc_dx: { draw(ctx, lt, S) {
    title(ctx, 'Ancilostomíase: diagnóstico e conduta', lt, { ac: C.amber });
    const tV = S.w('Voltando');
    photo(ctx, 'hook_egg', 110, 250, 640, 460, ap(lt, .3), { src: [.22, .12, .6, .76], cap: 'Casca fina, blastômeros em divisão', credit: WIKI_SA });
    bullets(ctx, [{ t: 'Ovos de *Ancylostoma* e *Necator* são *indistinguíveis*', at: S.w('indistinguíveis') }, { t: 'Flutuação: *método de Willis*', at: S.w('Willis') }, { t: '*Kato-Katz*: quantifica a carga', at: S.w('Kato') }], 810, 270, 1000, lt, { c: C.amber, s: 32 });
    const pv = ap(lt, tV); if (pv > 0) { ctx.save(); enter(ctx, pv, 0, 20); panel(ctx, 810, 500, 1000, 230, { bar: C.pink }); text(ctx, 'DE VOLTA AO LAVRADOR', 850, 545, { w: 800, s: 24, c: C.pink, ls: 3 }); ctx.restore();
      check(ctx, 'anemia ferropriva + *hipoalbuminemia*', 850, 600, C.pink, ap(lt, S.w('anemia', tV))); check(ctx, 'pés descalços no solo', 850, 650, C.pink, ap(lt, S.w('exposição', tV))); check(ctx, 'EPF: *ovos de ancilostomídeo*', 850, 700, C.pink, ap(lt, S.w('mostra', tV))); }
    callout(ctx, 'pratica', '*Albendazol* + *reposição de ferro*. Prevenção: *calçados* e *saneamento*.', 110, 780, 820, ap(lt, S.w('tratamento')), { s: 28 });
    callout(ctx, 'atencao', 'Adulto com anemia ferropriva: achar o verme *não dispensa* investigar *sangramento digestivo* quando indicado.', 970, 780, 840, ap(lt, S.w('ressalva')), { s: 28 });
  } },
  str_caso: { draw(ctx, lt, S) {
    caseCard(ctx, 110, 150, 900, [{ t: 'Mulher, *55 anos*, nasceu no *interior da Bahia*; em SP há 20 anos', at: S.w('Mulher') }, { t: '*Transplante renal* há 3 meses + *corticoide em dose alta*', at: S.w('Recebeu') }, { t: 'Dor abdominal, vômitos, *tosse*, piora respiratória, febre', at: S.w('Evolui') }, { t: 'Hemocultura: *Escherichia coli*', at: S.w('hemocultura') }, { t: 'Eosinófilos: *normais*', at: S.w('eosinófilos') }], lt, { title: 'CASO CLÍNICO · ENFERMARIA' });
    const tP = S.w('Por');
    chip(ctx, 'IMUNOSSUPRESSÃO', 1440, 300, C.violet, ap(lt, S.w('corticoide')), { s: 34, fill: true });
    chip(ctx, 'BACTÉRIA INTESTINAL NO SANGUE', 1440, 400, C.red, ap(lt, S.w('Escherichia')), { s: 30, fill: true });
    bigQ(ctx, lt, tP, 1440, 720); if (lt > S.w('verme')) chip(ctx, 'e o verme?', 1440, 820, C.amber, ap(lt, S.w('verme')), { s: 34 });
  } },
  str_ciclo: { draw(ctx, lt, S) {
    title(ctx, 'Strongyloides stercoralis: autoinfecção', lt, { ac: C.red });
    const r = photo(ctx, 'strongy_larvae', 110, 250, 760, 360, ap(lt, .4), { cap: 'Larvas: filarioide (esq.) e rabditoide (dir.)', credit: ATLAS });
    const N = [{ x: 1250, y: 290, t: 'L3 FILARIOIDE PENETRA A PELE', at: S.w('penetra') }, { x: 1250, y: 420, t: 'CICLO PULMONAR', at: S.w('pulmonar') }, { x: 1250, y: 550, t: 'FÊMEAS NA MUCOSA DO DELGADO', at: S.w('fêmeas') },
      { x: 1250, y: 680, t: 'OVOS ECLODEM NO INTESTINO', at: S.w('eclodem') }, { x: 1250, y: 810, t: 'FEZES: LARVAS RABDITOIDES', at: S.w('larvas', S.w('eclodem')), c: C.amber }];
    flow(ctx, lt, S, N, { w: 560 });
    const tA = S.w('autoinfecção'), tK = S.w('ponto-chave');
    if (lt > tK) { arrow(ctx, 1560, 680, 1560, 420, ap(lt, tK + .5, 1), C.red, { bend: -.5, lw: 6 }); chip(ctx, 'AUTOINFECÇÃO', 1720, 530, C.red, ap(lt, tA), { s: 26, fill: true }); text(ctx, 'larva vira L3 no próprio paciente', 1765, 580, { w: 600, s: 19, c: C.red, a: 'center', alpha: ap(lt, tA) }); }
    callout(ctx, 'prova', 'Nas fezes: *LARVAS*, e não ovos.', 110, 650, 760, ap(lt, S.w('nas', S.w('Por'))), { s: 30 });
    callout(ctx, 'atencao', 'Infecção pode durar *décadas*, mesmo *longe da área endêmica*.', 110, 790, 760, ap(lt, S.w('décadas')), { s: 28 });
  } },
  str_hiper: { draw(ctx, lt, S) {
    title(ctx, 'Do assintomático à hiperinfecção', lt, { ac: C.red });
    const p1 = ap(lt, .3); if (p1 > 0) { ctx.save(); enter(ctx, p1, 0, 30); panel(ctx, 110, 250, 720, 660, { bar: C.green }); text(ctx, 'IMUNIDADE PRESERVADA', 150, 300, { w: 800, s: 30, c: C.green, ls: 2 }); ctx.restore(); }
    bullets(ctx, [{ t: 'Autoinfecção *controlada*', at: S.w('controlada') }, { t: 'Leve ou assintomática', at: S.w('leve') }, { t: 'Dor epigástrica, diarreia, *urticária*', at: S.w('epigástrica') }, { t: '*Larva currens*: lesão linear, serpiginosa, pruriginosa, *rápida*', at: S.w('currens') }], 150, 350, 640, lt, { c: C.green, s: 30 });
    const tC = S.w('cai'); const p2 = ap(lt, tC); if (p2 > 0) { ctx.save(); enter(ctx, p2, 0, 30); panel(ctx, 880, 250, 930, 660, { bar: C.red }); text(ctx, 'IMUNIDADE CELULAR ↓', 920, 300, { w: 800, s: 30, c: C.red, ls: 2 }); ctx.restore(); }
    ['Corticoide', 'Transplante', 'HTLV-1'].forEach((s, i) => chip(ctx, s, 1010 + i * 250, 370, C.violet, ap(lt, S.w(['corticoide', 'transplante', 'HTLV'][i], tC)), { s: 28, fill: true }));
    tile(ctx, 920, 430, 420, 170, 'Hiperinfecção', 'milhares de larvas: *intestino e pulmão*', C.red, ap(lt, S.w('hiperinfecção')));
    tile(ctx, 1360, 430, 420, 170, 'Disseminada', 'larvas em *outros órgãos*', C.orange, ap(lt, S.w('disseminada')));
    const tB = S.w('carregam'); if (lt > tB) { const pb = ap(lt, tB); ctx.save(); ctx.globalAlpha = pb; node(ctx, { x: 1050, y: 690, t: 'INTESTINO', w: 220, c: C.amber }, lt + 5); node(ctx, { x: 1650, y: 690, t: 'SANGUE / LCR', w: 220, c: C.red }, lt + 5); arrow(ctx, 1165, 690, 1535, 690, pb, C.mute);
      for (let i = 0; i < 7; i++) { const u = ((lt - tB) * .35 + i / 7) % 1; const x = mix(1170, 1530, u); worm(ctx, x - 25, 660, 50, lt + i, '#fde68a', 5); ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(x + 10, 715 + Math.sin(i + lt * 3) * 5, 9, 5, .4, 0, 7); ctx.fill(); } ctx.restore();
      text(ctx, 'larvas levam bactérias Gram-negativas', 1350, 760, { w: 600, s: 22, c: C.mute, a: 'center', alpha: pb }); }
    callout(ctx, 'atencao', '*Sepse* e *meningite* por Gram-negativos (ex.: *E. coli*). Mortalidade *alta*.', 920, 790, 860, ap(lt, S.w('sepse')), { s: 26 });
  } },
  str_dx: { draw(ctx, lt, S) {
    title(ctx, 'Strongyloides: diagnóstico e prevenção', lt, { ac: C.red });
    table(ctx, 110, 250, [{ t: 'MÉTODO', w: 700, c: C.red }, { t: 'POR QUÊ / QUANDO', w: 1000, c: C.red }], [
      { v: ['EPF comum', 'falha muito: larvas escassas e intermitentes'], at: S.w('escassa') },
      { v: ['Baermann-Moraes · Rugai', 'larvas atraídas por calor e umidade · 3 amostras'], c: C.amber, at: S.w('Baermann') },
      { v: ['Cultura em placa de ágar', 'larvas deixam trilhas no ágar'], at: S.w('cultura') }, { v: ['Sorologia', 'anticorpos (apoio)'], at: S.w('sorologia') },
      { v: ['Hiperinfecção', 'muitas larvas: fezes, escarro, lavado broncoalveolar'], c: C.red, at: S.w('hiperinfecção') }], lt, { at: S.w('larvas') - .4, rh: 64, s: 26 });
    callout(ctx, 'pratica', 'Tratamento: *ivermectina*.', 110, 690, 480, ap(lt, S.w('ivermectina')), { s: 30, label: 'TRATAMENTO' });
    callout(ctx, 'prova', 'Antes de *corticoide* ou *imunossupressão* em quem viveu em área endêmica: *pesquise ou trate empiricamente*.', 630, 690, 700, ap(lt, S.w('antes', S.w('ivermectina'))), { s: 28, label: 'LIÇÃO DO CAPÍTULO' });
    callout(ctx, 'atencao', 'Eosinófilos *normais não excluem*.', 1370, 690, 440, ap(lt, S.w('eosinófilos')), { s: 30 });
  } },
  tri_caso: { draw(ctx, lt, S) {
    caseCard(ctx, 110, 170, 900, [{ t: 'Menina, *4 anos*, comunidade *sem saneamento*', at: S.w('Menina') }, { t: 'Diarreia com *muco e sangue* há semanas', at: S.w('Diarreia') }, { t: '*Tenesmo*: dor e esforço constante para evacuar', at: S.w('dor') }, { t: '“O intestino sai para fora” → *prolapso retal*', at: S.w('mãe') }, { t: '*Palidez* e baixo peso', at: S.w('criança') }], lt, { title: 'CASO CLÍNICO · PS INFANTIL' });
    ['DISENTERIA CRÔNICA', 'TENESMO', 'PROLAPSO RETAL', 'ANEMIA + DESNUTRIÇÃO'].forEach((s, i) => chip(ctx, s, 1440, 300 + i * 110, [C.orange, C.amber, C.red, C.violet][i], ap(lt, S.w(['Diarreia', 'esforço', 'intestino', 'pálida'][i])), { s: 30 }));
    bigQ(ctx, lt, S.w('peso'), 1440, 860);
  } },
  tri: { draw(ctx, lt, S) {
    title(ctx, 'Trichuris trichiura: o verme-chicote', lt, { ac: C.amber });
    const tD = S.w('diagnóstico');
    photo(ctx, 'trichuris_fm', 110, 250, 560, 540, fadeWin(lt, .4, tD), { cap: 'Adultos: extremidade anterior fina (“chicote”)', credit: ATLAS });
    photo(ctx, 'trich_egg', 110, 250, 560, 540, ap(lt, tD), { src: [.28, .05, .5, .8], cap: 'Ovo em barril com tampões polares', credit: WIKI_SA });
    bullets(ctx, [{ t: 'Transmissão: *ingestão de ovos* embrionados', at: S.w('transmissão') }, { t: '*Sem ciclo pulmonar*', at: S.w('pulmonar') }, { t: 'Adulto no *ceco e cólon*, parte fina na mucosa', at: S.w('ceco') },
      { t: 'Carga alta: *colite* (disenteria, tenesmo), *anemia*, déficit de crescimento', at: S.w('carga', S.w('ceco')) }, { t: 'Criança: *prolapso retal*, às vezes com vermes visíveis', at: S.w('prolapso') }], 730, 270, 1080, lt, { c: C.amber, s: 31 });
    callout(ctx, 'prova', 'Ovo em *barril* / *limão*, com *tampões nos polos*. Kato-Katz quantifica.', 730, 750, 520, ap(lt, S.w('barril')), { s: 27 });
    callout(ctx, 'pratica', '*Albendazol* ou *mebendazol*, em geral por *3 dias* nas infecções intensas.', 1290, 750, 520, ap(lt, S.w('tratamento')), { s: 27, label: 'TRATAMENTO' });
  } },
  ent_caso: { draw(ctx, lt, S) {
    caseCard(ctx, 110, 200, 900, [{ t: 'Menino, *5 anos*, frequenta *creche*', at: S.w('Menino') }, { t: 'Acorda à noite com *prurido anal*', at: S.w('acorda') }, { t: 'Irmã com a *mesma coceira*', at: S.w('irmã') }, { t: 'EPF: *negativo*', at: S.w('exame'), c: C.red }], lt, { title: 'CASO CLÍNICO · PEDIATRIA' });
    // lua
    const pm = ap(lt, S.w('noite')); if (pm > 0) { ctx.save(); ctx.globalAlpha = eo(pm); ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(1440, 400, 110, 0, 7); ctx.fill(); ctx.fillStyle = '#0f1830'; ctx.beginPath(); ctx.arc(1490, 370, 105, 0, 7); ctx.fill(); ctx.restore(); text(ctx, 'prurido NOTURNO', 1440, 580, { w: 800, s: 40, c: C.amber, a: 'center', alpha: pm }); }
    chip(ctx, 'EPF NEGATIVO… e agora?', 1440, 760, C.red, ap(lt, S.w('negativo')), { s: 36, fill: true });
  } },
  ent: { draw(ctx, lt, S) {
    title(ctx, 'Enterobius vermicularis: o oxiúro', lt, { ac: C.amber });
    photo(ctx, 'entero_f', 110, 250, 400, 470, ap(lt, .4), { cap: 'Fêmea', credit: '' }); photo(ctx, 'entero_m', 530, 250, 400, 470, ap(lt, .8), { cap: 'Macho' });
    text(ctx, ATLAS, 930, 740, { w: 400, s: 17, c: C.mute, a: 'right', alpha: ap(lt, .8) });
    const N = [{ x: 1380, y: 290, t: 'ADULTO NO CECO / APÊNDICE', at: S.w('ceco') }, { x: 1380, y: 410, t: 'À NOITE: ♀ MIGRA AO ÂNUS', at: S.w('noite'), c: C.violet }, { x: 1380, y: 530, t: 'MILHARES DE OVOS NA PELE', at: S.w('deposita'), c: C.amber },
      { x: 1380, y: 650, t: 'PRURIDO → COÇA', at: S.w('prurido'), c: C.red }, { x: 1380, y: 770, t: 'UNHAS → BOCA', at: S.w('unhas'), c: C.red }];
    flow(ctx, lt, S, N, { w: 560 }); const tR = S.w('reinfecta');
    if (lt > tR) { arrow(ctx, 1670, 770, 1670, 290, ap(lt, tR, 1), C.red, { bend: -.35, lw: 6 }); chip(ctx, 'REINFECÇÃO', 1790, 530, C.red, ap(lt, tR), { s: 24, fill: true }); }
    chip(ctx, 'ovo infectante em poucas horas', 1380, 880, C.amber, ap(lt, S.w('horas')), { s: 26 });
    ['roupa de cama', 'poeira', 'família'].forEach((s, i) => chip(ctx, s, 230 + i * 250, 790, C.blue, ap(lt, S.w(['roupa', 'poeira', 'família'][i])), { s: 26 }));
    callout(ctx, 'atencao', 'Em meninas: migração para a vulva → *vulvovaginite*.', 110, 840, 820, ap(lt, S.w('meninas')), { s: 26 });
  } },
  ent_dx: { draw(ctx, lt, S) {
    title(ctx, 'Por que o EPF veio negativo?', lt, { ac: C.amber });
    callout(ctx, 'prova', 'Os ovos são postos na *PELE perianal*, e não na luz do intestino.', 110, 250, 1700, ap(lt, S.w('postos')), { s: 34 });
    const st = [['1', 'De manhã', 'antes do banho e de evacuar', 'manhã'], ['2', 'Fita adesiva', 'transparente, na região perianal', 'cola-se'], ['3', 'Microscópio', 'fita colada na lâmina', 'microscópio']];
    st.forEach(([n, a, b, w], i) => { const p = ap(lt, S.w(w)); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); const x = 110 + i * 580; panel(ctx, x, 445, 550, 170, { fill: C.panel2, bar: C.teal }); text(ctx, n, x + 60, 530, { w: 800, s: 70, c: C.teal, a: 'center' }); text(ctx, a, x + 120, 505, { w: 800, s: 32, c: C.text }); text(ctx, b, x + 120, 555, { w: 500, s: 24, c: C.mute, max: 410 }); ctx.restore(); });
    if (lt > S.w('fita')) text(ctx, 'MÉTODO DE GRAHAM (fita adesiva)', W / 2, 425, { w: 800, s: 24, c: C.teal, a: 'center', ls: 3, alpha: ap(lt, S.w('fita')) });
    photo(ctx, 'ent_egg', 110, 655, 520, 300, ap(lt, S.w('lado')), { cap: 'Ovo: um lado achatado (“D”)', credit: WIKI_0 });
    callout(ctx, 'pratica', '*Albendazol* ou *mebendazol* em dose única, *repetir em 2 semanas*, e tratar os *contatos da casa*.', 680, 655, 1130, ap(lt, S.w('tratamento')), { s: 28, label: 'TRATAMENTO' });
    ['mãos limpas', 'unhas curtas', 'lavar roupa de cama'].forEach((s, i) => chip(ctx, s, 860 + i * 330, 880, C.green, ap(lt, S.w(['mãos', 'unhas', 'lavagem'][i])), { s: 28 }));
  } },
  fecho: { draw(ctx, lt, S) {
    title(ctx, 'Nematódeos: 3 ideias para levar', lt, { ac: C.amber });
    const K3 = [['1', 'CICLO PULMONAR', '*Ascaris*, *ancilostomídeos* e *Strongyloides* → síndrome de *Löffler*', C.blue, 'Primeiro'], ['2', 'MÉTODO CERTO', '*Kato-Katz*: ovos · *Baermann-Moraes / Rugai*: larvas · *Graham*: oxiúro', C.teal, 'Segundo'], ['3', 'ANTES DE IMUNOSSUPRIMIR', 'pense em *Strongyloides*: pesquise ou trate', C.red, 'Terceiro']];
    K3.forEach(([n, a, b, col, w], i) => { const p = ap(lt, S.w(w)); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); const x = 110 + i * 580; panel(ctx, x, 270, 550, 520, { fill: C.panel2, stroke: col, lw: 2.5 }); ctx.fillStyle = col; ctx.fillRect(x, 270, 550, 10);
      text(ctx, n, x + 275, 390, { w: 800, s: 100, c: col, a: 'center' }); text(ctx, a, x + 275, 480, { w: 800, s: 30, c: col, a: 'center', max: 500 }); wrap(ctx, b, x + 40, 530, 470, { s: 30, hl: col }); ctx.restore(); });
    chip(ctx, 'Próximo: Cap. 3 · Platelmintos (esquistossomose, teníase, cisticercose)', W / 2, 870, C.violet, ap(lt, S.w('próximo')), { s: 30 });
  } },
};
