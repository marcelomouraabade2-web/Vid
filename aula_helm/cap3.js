// Capítulo 3 — Platelmintos
const { W, H, C, cl, lin, eo, eob, mix, rnd, text, wrap, panel, enter, ap, title, bullets, chip, photo, pointer, callout, node, arrow, lab, caseCard, table } = window.K;
const ATLAS = 'Imagem: Atlas Virtual de Parasitologia – UNIFESP (slides da disciplina)';
const SLIDE = 'Imagem: slides da disciplina';
const WIKI_BY = 'Imagem: Wikimedia Commons (CC BY 4.0)';
const fadeWin = (lt, a, b, d = .35) => Math.min(lin(lt, a, a + d), b == null ? 1 : 1 - lin(lt, b - d, b));
function tile(ctx, x, y, w, h, head, sub, col, p) { if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); panel(ctx, x, y, w, h, { fill: C.panel2, stroke: col, lw: 2.5, bar: col }); text(ctx, head, x + 36, y + 50, { w: 800, s: 31, c: col, max: w - 60 }); wrap(ctx, sub, x + 36, y + 86, w - 60, { s: 26, c: C.text, hl: col }); ctx.restore(); }
function check(ctx, s, x, y, col, p) { if (p <= 0) return; ctx.save(); enter(ctx, p, -20, 0); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 18, y, 18, 0, 7); ctx.fill(); text(ctx, '✓', x + 18, y + 2, { w: 800, s: 24, c: '#0b1220', a: 'center' }); text(ctx, s, x + 52, y, { w: 600, s: 28, c: C.text }); ctx.restore(); }
function cyc(ctx, lt, N, w = 280) { N.forEach(n => node(ctx, { w, c: C.teal, ...n }, lt)); for (let i = 1; i < N.length; i++) { const a = N[i - 1], b = N[i]; const p = ap(lt, b.at - .3, .5); const aw = (a.w || w) / 2, bw = (b.w || w) / 2;
  if (Math.abs(a.y - b.y) < 5) { const s = Math.sign(b.x - a.x); arrow(ctx, a.x + s * (aw + 6), a.y, b.x - s * (bw + 8), b.y, p, C.mute); } else if (Math.abs(a.x - b.x) < 5) { const s = Math.sign(b.y - a.y); arrow(ctx, a.x, a.y + s * 58, b.x, b.y - s * 60, p, C.mute); } else arrow(ctx, a.x + (b.x > a.x ? aw - 10 : 0), a.y + 55 * Math.sign(b.y - a.y), b.x + (b.x > a.x ? 0 : bw - 10), b.y - 55 * Math.sign(b.y - a.y), p, C.mute, { bend: b.x > a.x ? .3 : -.3 }); } }
// ovo de esquistossomo estilizado
function egg(ctx, x, y, s, a = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#e8c77a'; ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, s, s * .45, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(s * .2, -s * .4); ctx.lineTo(s * .45, -s * .85); ctx.lineTo(s * .5, -s * .35); ctx.fill(); ctx.restore(); }

export default {
  sch_caso: { draw(ctx, lt, S) {
    caseCard(ctx, 110, 160, 900, [{ t: 'Homem, *38 anos*, interior de *Minas Gerais*; nadava em *córregos e lagoas*', at: S.w('Homem') }, { t: '*Hematêmese* volumosa', at: S.w('Chega') }, { t: 'Fígado sem grande aumento; *baço palpável*, bem abaixo do rebordo', at: S.w('fígado') }, { t: '*Sem icterícia*; função hepática quase normal', at: S.w('icterícia') }], lt, { title: 'CASO CLÍNICO · PRONTO-SOCORRO' });
    chip(ctx, 'HEMORRAGIA DIGESTIVA ALTA', 1440, 280, C.red, ap(lt, S.w('vômitos')), { s: 30, fill: true }); chip(ctx, 'ESPLENOMEGALIA', 1440, 380, C.amber, ap(lt, S.w('baço')), { s: 30, fill: true }); chip(ctx, 'FUNÇÃO HEPÁTICA PRESERVADA', 1440, 480, C.green, ap(lt, S.w('exames')), { s: 30, fill: true });
    const tQ = S.w('Por'); if (lt > tQ) { chip(ctx, 'Varizes de esôfago… sem cirrose?', 1440, 700, C.amber, ap(lt, tQ), { s: 38 }); }
  } },
  intro: { draw(ctx, lt, S) {
    const p = ap(lt, 0, .8); ctx.save(); enter(ctx, p, 0, 40); text(ctx, 'PLATELMINTOS', W / 2, 300, { w: 800, s: 120, a: 'center', ls: 6 }); ctx.fillStyle = C.violet; ctx.fillRect(W / 2 - 160, 380, 320 * eo(lin(lt, .3, 1.2)), 8);
    text(ctx, 'Capítulo 3 · os vermes achatados', W / 2, 445, { w: 500, s: 40, c: C.mute, a: 'center' }); ctx.restore();
    node(ctx, { x: 560, y: 620, t: 'TREMATÓDEO', sub: 'Schistosoma mansoni → esquistossomose', c: C.violet, w: 640, at: S.w('trematódeo') }, lt);
    node(ctx, { x: 1360, y: 620, t: 'CESTÓDEOS', sub: 'Taenia solium / T. saginata → teníase e cisticercose', c: C.violet, w: 700, at: S.w('cestódeos') }, lt);
    chip(ctx, '↩ começamos pelo homem que sangra', W / 2, 800, C.pink, ap(lt, S.w('Começamos')), { s: 30 });
  } },
  sch_ciclo: { draw(ctx, lt, S) {
    title(ctx, 'Schistosoma mansoni: ciclo', lt, { ac: C.violet });
    const tE = S.w('espícula'), tM = S.w('miracídio'), tC = S.w('cercárias');
    photo(ctx, 'schisto_couple2', 110, 250, 520, 420, fadeWin(lt, .4, tE), { cap: 'Casal adulto', credit: SLIDE });
    photo(ctx, 'schisto_egg_cerc', 110, 250, 520, 420, fadeWin(lt, tE, tM), { src: [0, 0, .5, .86], cap: 'Ovo: espícula lateral', credit: ATLAS });
    photo(ctx, 'schisto_mira_couple', 110, 250, 520, 420, fadeWin(lt, tM, tC), { src: [0, 0, .5, .86], cap: 'Miracídio', credit: ATLAS });
    photo(ctx, 'schisto_egg_cerc', 110, 250, 520, 420, ap(lt, tC), { src: [.5, 0, .5, .86], cap: 'Cercária (cauda bifurcada)', credit: ATLAS });
    const N = [{ x: 850, y: 300, t: 'CASAL NO SISTEMA PORTA', sub: 'mesentérica inferior', at: S.w('casal'), c: C.violet }, { x: 1170, y: 300, t: 'OVOS NAS FEZES', sub: 'atravessam o intestino', at: S.w('Parte') }, { x: 1490, y: 300, t: 'ÁGUA DOCE', sub: 'ovo libera o miracídio', at: tM },
      { x: 1700, y: 460, t: 'CARAMUJO', sub: 'Biomphalaria', at: S.w('caramujo'), w: 230, c: C.amber, hl: true }, { x: 1490, y: 620, t: 'CERCÁRIAS NA ÁGUA', sub: 'milhares', at: tC }, { x: 1170, y: 620, t: 'PENETRAM NA PELE', sub: 'perdem a cauda', at: S.w('penetra'), c: C.red }, { x: 850, y: 620, t: 'ESQUISTOSSÔMULO', sub: 'pulmão → sistema porta', at: S.w('esquistossômulo') }];
    cyc(ctx, lt, N); arrow(ctx, 850, 565, 850, 358, ap(lt, S.w('amadurece') - .3, .5), C.mute);
    chip(ctx, 'mais cercárias nas horas quentes do dia', 1330, 720, C.amber, ap(lt, S.w('quentes')), { s: 24 });
    callout(ctx, 'pratica', 'Pergunta obrigatória na anamnese: *já entrou em rio, lagoa ou córrego* de área endêmica?', 110, 790, 1700, ap(lt, S.w('pergunta')), { s: 30 });
  } },
  sch_aguda: { draw(ctx, lt, S) {
    title(ctx, 'Esquistossomose aguda', lt, { ac: C.violet });
    photo(ctx, 'schisto_egg_cerc', 110, 250, 480, 420, ap(lt, .4), { src: [.5, 0, .5, .86], cap: 'Cercária', credit: ATLAS });
    tile(ctx, 650, 250, 560, 200, 'Dermatite cercariana', 'prurido no local de *penetração*', C.pink, ap(lt, S.w('dermatite')));
    tile(ctx, 1250, 250, 560, 200, 'Forma aguda toxêmica', '“*febre de Katayama*”, semanas depois', C.red, ap(lt, S.w('toxêmica')));
    ['febre', 'mal-estar', 'tosse', 'diarreia', 'hepatoesplenomegalia dolorosa', 'eosinofilia intensa'].forEach((s, i) => { const k = ['febre', 'mal-estar', 'tosse', 'diarreia', 'hepatoesplenomegalia', 'eosinofilia'][i]; chip(ctx, s, [700, 820, 990, 1120, 700, 1180][i], i < 4 ? 520 : 600, i === 5 ? C.violet : C.red, ap(lt, S.w(k, S.w('Katayama'))), { s: 26, a: 'left', pop: true }); });
    callout(ctx, 'imuno', '*Hipersensibilidade* aos antígenos dos ovos e dos vermes.', 650, 680, 560, ap(lt, S.w('hipersensibilidade')), { s: 27 });
    callout(ctx, 'pratica', '*Viajante* voltando de área endêmica com *febre + eosinofilia*: pense nela.', 1250, 680, 560, ap(lt, S.w('viajante')), { s: 27 });
  } },
  sch_granu: { draw(ctx, lt, S) {
    title(ctx, 'Fase crônica: o granuloma', lt, { ac: C.violet });
    const tP = S.w('presos'), tG = S.w('granuloma', tP), tF = S.w('fibrose');
    const pp = ap(lt, .3); if (pp > 0) { ctx.save(); enter(ctx, pp, 0, 30); panel(ctx, 110, 250, 800, 660, { fill: '#160f1f', stroke: '#4a2a3a' }); text(ctx, 'RAMO DA VEIA PORTA NO FÍGADO', 150, 295, { w: 800, s: 22, c: C.mute, ls: 2 });
      // vaso afunilando
      ctx.fillStyle = '#5b1d2a'; ctx.beginPath(); ctx.moveTo(140, 420); ctx.lineTo(560, 520); ctx.lineTo(560, 560); ctx.lineTo(140, 660); ctx.closePath(); ctx.fill();
      ctx.restore();
      // ovos descendo
      for (let i = 0; i < 6; i++) { const u = cl(((lt - .5) * .25 + i * .17) % 1.2); const stuck = lt > tP; const x = stuck ? mix(150, 540, Math.min(u, .98)) : mix(150, 560, u); if (u >= 1 && !stuck) continue; egg(ctx, x, 540 + (1 - u) * (i % 3 - 1) * 60, 18, .2); }
      const gx = 640, gy = 540; egg(ctx, gx, gy, 30, .3);
      const pg = lin(lt, tG, tG + 3); for (let i = 0; i < 40 * pg; i++) { const a = rnd(i) * 6.283, d = 55 + rnd(i + 9) * 120; const col = [C.orange, C.blue, C.violet][i % 3]; ctx.save(); ctx.globalAlpha = .85; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(gx + Math.cos(a) * d, gy + Math.sin(a) * d * .8, 13, 0, 7); ctx.fill(); ctx.restore(); }
      if (lt > tG) { ['eosinófilos', 'macrófagos', 'linfócitos'].forEach((s, i) => chip(ctx, s, 250 + i * 230, 820, [C.orange, C.blue, C.violet][i], ap(lt, S.w(s.slice(0, 7), tG)), { s: 24 })); }
      const pf = lin(lt, tF, tF + 2); if (pf > 0) { ctx.save(); ctx.globalAlpha = pf * .8; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; ctx.beginPath(); ctx.arc(gx, gy, 150 + (i % 3) * 14, a, a + .35); ctx.stroke(); } ctx.restore(); text(ctx, 'FIBROSE', gx, gy + 215, { w: 800, s: 28, c: '#e2e8f0', a: 'center', alpha: pf }); } }
    bullets(ctx, [{ t: 'Ovos *presos* nos ramos portais *intra-hepáticos*', at: tP }, { t: 'Granuloma comandado pela resposta *Th2*', at: S.w('Th2') }, { t: '*Protege* o fígado das toxinas do ovo…', at: S.w('protege') }, { t: '…mas cicatriza com *fibrose*', at: tF }, { t: 'Anos depois: *fibrose periportal de Symmers* (“haste de cachimbo”)', at: S.w('Symmers') }], 970, 270, 840, lt, { c: C.violet, s: 32 });
    callout(ctx, 'imuno', 'Quem lesa o fígado não é o verme adulto: é a *resposta do hospedeiro contra os ovos*.', 970, 730, 840, ap(lt, S.w('Repare')), { s: 28 });
  } },
  sch_hp: { draw(ctx, lt, S) {
    title(ctx, 'Hipertensão portal pré-sinusoidal', lt, { ac: C.violet });
    const tO = S.w('obstrui');
    node(ctx, { x: 290, y: 300, t: 'VEIA PORTA', w: 300, c: C.blue, at: .4 }, lt); node(ctx, { x: 730, y: 300, t: 'RAMOS PORTAIS', sub: 'fibrose = bloqueio', w: 340, c: C.red, hl: lt > S.w('pré-sinusoidal'), at: tO }, lt);
    node(ctx, { x: 1190, y: 300, t: 'SINUSOIDES', sub: 'hepatócitos preservados', w: 340, c: C.green, at: tO + .6 }, lt); node(ctx, { x: 1630, y: 300, t: 'VEIAS HEPÁTICAS', w: 320, c: C.blue, at: tO + .9 }, lt);
    arrow(ctx, 445, 300, 552, 300, ap(lt, tO), C.mute); arrow(ctx, 905, 300, 1012, 300, ap(lt, tO + .5), C.mute, { dash: true }); arrow(ctx, 1365, 300, 1462, 300, ap(lt, tO + .8), C.mute, { dash: true });
    if (lt > tO) { ctx.save(); ctx.globalAlpha = ap(lt, tO + .3); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(940, 270); ctx.lineTo(980, 330); ctx.moveTo(980, 270); ctx.lineTo(940, 330); ctx.stroke(); ctx.restore(); }
    node(ctx, { x: 200, y: 460, t: 'VARIZES DE ESÔFAGO', w: 340, c: C.red, at: S.w('varizes') }, lt); node(ctx, { x: 590, y: 460, t: 'ESPLENOMEGALIA', w: 300, c: C.amber, at: S.w('esplenomegalia') }, lt);
    arrow(ctx, 260, 352, 220, 418, ap(lt, S.w('varizes') - .2), C.mute); arrow(ctx, 330, 352, 560, 418, ap(lt, S.w('esplenomegalia') - .2), C.mute);
    table(ctx, 1000, 420, [{ t: '', w: 250 }, { t: 'ESQUISTOSSOMOSE', w: 280, c: C.violet }, { t: 'CIRROSE', w: 280, c: C.mute }], [
      { v: ['Bloqueio', 'pré-sinusoidal', 'sinusoidal'], at: S.w('cirrose') }, { v: ['Hepatócitos', 'preservados', 'lesados'], at: S.w('cirrose') + .4 }, { v: ['Icterícia / ascite', 'raras', 'comuns'], at: S.w('cirrose') + .8 }], lt, { at: S.w('hepatócitos') - .2, rh: 62, s: 26 });
    callout(ctx, 'atencao', 'Forma *hepatoesplênica*: complicação mais temida = *hemorragia digestiva alta* por ruptura de varizes.', 110, 560, 830, ap(lt, S.w('temida')), { s: 28 });
    chip(ctx, 'ovos no pulmão → hipertensão pulmonar', 560, 840, C.blue, ap(lt, S.w('pulmão')), { s: 26 }); chip(ctx, 'medula → mielorradiculopatia', 1330, 840, C.blue, ap(lt, S.w('medula')), { s: 26 });
  } },
  sch_dx: { draw(ctx, lt, S) {
    title(ctx, 'Esquistossomose: diagnóstico e conduta', lt, { ac: C.violet });
    photo(ctx, 'schisto_egg_cerc', 110, 250, 480, 400, ap(lt, .4), { src: [0, 0, .5, .86], cap: 'Ovo com espícula lateral', credit: ATLAS });
    table(ctx, 640, 250, [{ t: 'EXAME', w: 400, c: C.violet }, { t: 'O QUE MOSTRA', w: 770, c: C.violet }], [
      { v: ['Kato-Katz', 'ovo com espícula · quantifica · repetir amostras'], c: C.amber, at: S.w('Kato') }, { v: ['Biópsia retal', 'ovos quando as fezes são negativas'], at: S.w('biópsia') },
      { v: ['US de abdome', 'fibrose periportal e esplenomegalia'], at: S.w('ultrassom') }, { v: ['Endoscopia', 'avalia as varizes'], at: S.w('endoscopia') }], lt, { at: S.w('Kato') - .4, rh: 64, s: 26 });
    callout(ctx, 'pratica', 'Antiparasitário: *praziquantel*.', 640, 610, 500, ap(lt, S.w('praziquantel')), { s: 30, label: 'TRATAMENTO' });
    callout(ctx, 'caso', 'No sangramento, prioridade é a *hemorragia*: estabilizar, *controle endoscópico*, depois prevenir *ressangramento*.', 1180, 610, 630, ap(lt, S.w('prioridade')), { s: 27, label: 'NO NOSSO PACIENTE' });
    ['saneamento', 'água tratada', 'controle dos caramujos'].forEach((s, i) => chip(ctx, s, 400 + i * 400, 880, C.green, ap(lt, S.w(['saneamento', 'água', 'caramujos'][i], S.w('prevenção'))), { s: 28 }));
    if (lt > S.w('prevenção')) text(ctx, 'PREVENÇÃO', 110, 830, { w: 800, s: 22, c: C.green, ls: 3, alpha: ap(lt, S.w('prevenção')) });
  } },
  ten_caso: { draw(ctx, lt, S) {
    caseCard(ctx, 110, 170, 860, [{ t: 'Mulher, *32 anos*, criada em *zona rural*', at: S.w('Mulher') }, { t: '*Primeira crise convulsiva* da vida', at: S.w('primeira') }, { t: 'Porcos *criados soltos*; carne *sem inspeção*', at: S.w('porcos') }, { t: 'TC: *lesões císticas* e *calcificações*', at: S.w('tomografia') }], lt, { title: 'CASO CLÍNICO · NEUROLOGIA' });
    const tT = S.w('tomografia'), tQ = S.w('relação');
    photo(ctx, 'ncc_ct', 1040, 160, 780, 640, ap(lt, tT), { dark: true, src: [.5, 0, .5, .5], cap: 'TC de crânio: cistos e calcificações (exemplo real)', credit: WIKI_BY });
    if (lt > tQ) chip(ctx, 'porco → cérebro?', 1430, 880, C.amber, ap(lt, tQ), { s: 40, fill: true });
  } },
  ten_ciclo: { draw(ctx, lt, S) {
    title(ctx, 'Teníase × cisticercose', lt, { ac: C.violet });
    const tT = S.w('teníase', 3), tC = S.w('cisticercose', S.w('definitivo'));
    const col = (x, head, c, p) => { if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); panel(ctx, x, 240, 820, 520, { fill: C.panel, stroke: c, lw: 2.5 }); ctx.fillStyle = c; ctx.fillRect(x, 240, 820, 10); text(ctx, head, x + 410, 295, { w: 800, s: 36, c, a: 'center', ls: 3 }); ctx.restore(); };
    col(110, 'TENÍASE', C.green, ap(lt, tT)); col(990, 'CISTICERCOSE', C.red, ap(lt, tC));
    const L = [['Come CARNE DE PORCO mal cozida', 'com cisticercos (larvas)', 'carne'], ['Tênia adulta no intestino', '“solitária”', 'adulta'], ['Homem = hospedeiro DEFINITIVO', '', 'definitivo'], ['Doença geralmente leve', '', 'leve']];
    const R = [['Ingere OVOS de T. solium', 'água/alimento com fezes humanas', 'ovos'], ['ou AUTOINFECÇÃO', 'quem já tem a tênia', 'autoinfecção'], ['Embrião atravessa o intestino', 'cisticercos: músculo, olho, SNC', 'embrião'], ['Homem = hospedeiro INTERMEDIÁRIO', 'como o porco', 'intermediário']];
    [[L, 520, C.green, tT], [R, 1400, C.red, tC]].forEach(([A, x, c, t0]) => A.forEach(([a, b, w], i) => { node(ctx, { x, y: 380 + i * 105, t: a, sub: b || undefined, w: 740, c, s: 26, h: 90, at: S.w(w, t0) }, lt); }));
    callout(ctx, 'prova', 'Cisticercose vem dos *ovos*, isto é, das *fezes de outro ser humano* (ou de si mesmo), *não da carne*.', 110, 790, 1700, ap(lt, S.w('Ou')), { s: 32 });
  } },
  ten_dx: { draw(ctx, lt, S) {
    title(ctx, 'Teníase: clínica e diagnóstico', lt, { ac: C.violet });
    const tO = S.w('ovos');
    photo(ctx, 'tape_whole', 110, 250, 560, 330, fadeWin(lt, .4, tO), { dark: true, cap: 'Tênia adulta (metros de comprimento)', credit: SLIDE });
    photo(ctx, 'taenia_egg_prog', 110, 620, 560, 300, ap(lt, S.w('proglotes') - .2), { src: [.5, 0, .5, .9], cap: 'Proglote grávida', credit: ATLAS });
    photo(ctx, 'taenia_egg_prog', 110, 250, 560, 330, ap(lt, tO), { src: [0, 0, .5, .9], cap: 'Ovo de Taenia sp.: iguais nas duas espécies', credit: ATLAS });
    bullets(ctx, [{ t: 'Pouco sintomática: desconforto, *náuseas*', at: S.w('sintomática') }, { t: '*Proglotes* nas fezes ou na roupa íntima', at: S.w('proglotes') }, { t: '*T. saginata*: proglotes com *movimento ativo*, saem sozinhas pelo ânus', at: S.w('saginata') },
      { t: 'Diagnóstico: proglotes na *tamisação* das fezes', at: S.w('tamisação') }, { t: 'Ovos *iguais* → espécie pela *proglote ou escólex*', at: S.w('iguais') }], 730, 270, 1080, lt, { c: C.violet, s: 31 });
    callout(ctx, 'pratica', 'Portador de *T. solium* = risco de *cisticercose* para si e para a família → *tratar* (em geral, *praziquantel*).', 730, 700, 1080, ap(lt, S.w('portador')), { s: 29 });
  } },
  ncc: { draw(ctx, lt, S) {
    title(ctx, 'Neurocisticercose', lt, { ac: C.red });
    bullets(ctx, [{ t: 'Uma das principais causas de *epilepsia adquirida* em países em desenvolvimento', at: S.w('epilepsia') }, { t: 'Depende do *número*, da *localização* e da *fase* dos cistos', at: S.w('número') }, { t: '*Crises epilépticas*: manifestação mais comum', at: S.w('Crises') }, { t: 'Ventrículos / base: *hidrocefalia* e hipertensão intracraniana', at: S.w('hidrocefalia') }], 110, 270, 800, lt, { c: C.red, s: 31 });
    [['cisto com ponto = escólex (viável)', 'ponto', C.teal], ['realce em anel = cisto inflamado', 'anel', C.amber], ['calcificação = fase final', 'calcificações', C.mute]].forEach(([s, w, c], i) => chip(ctx, s, 110, 720 + i * 80, c, ap(lt, S.w(w, S.w('tomografia'))), { s: 28, a: 'left' }));
    const r = photo(ctx, 'ncc_ct', 960, 250, 860, 680, ap(lt, S.w('tomografia') - .3), { dark: true, cap: 'TC: múltiplos cistos e calcificações', credit: WIKI_BY });
  } },
  ncc_tto: { draw(ctx, lt, S) {
    title(ctx, 'Neurocisticercose: tratamento individualizado', lt, { ac: C.red });
    chip(ctx, 'confira as diretrizes atuais', 1640, 212, C.red, ap(lt, S.w('diretrizes')), { s: 24 });
    const T6 = [['Antiepilépticos', 'controle das *crises*', 'antiepilépticos', C.blue], ['Corticoide', 'reduz a *inflamação*', 'corticoide', C.violet], ['Antiparasitário', 'cistos *viáveis*: albendazol ± praziquantel', 'antiparasitários', C.amber],
      ['Só calcificações', '*sem* benefício do antiparasitário', 'calcificadas', C.mute], ['Hidrocefalia', 'prioridade *neurocirúrgica*', 'hidrocefalia', C.red], ['Fundo de olho antes', 'cisticerco *intraocular* pode piorar', 'fundo', C.orange]];
    T6.forEach(([a, b, w, c], i) => tile(ctx, 110 + (i % 3) * 580, 250 + Math.floor(i / 3) * 240, 550, 210, a, b, c, ap(lt, S.w(w))));
    const tV = S.w('Voltando'); const pv = ap(lt, tV); if (pv > 0) { ctx.save(); enter(ctx, pv, 0, 20); panel(ctx, 110, 740, 1700, 200, { bar: C.pink }); text(ctx, 'DE VOLTA À PACIENTE', 150, 785, { w: 800, s: 24, c: C.pink, ls: 3 }); ctx.restore();
      check(ctx, '1ª crise na vida adulta', 150, 840, C.pink, ap(lt, S.w('primeira', tV))); check(ctx, 'origem rural', 640, 840, C.pink, ap(lt, S.w('origem', tV))); check(ctx, 'cistos + calcificações na TC', 960, 840, C.pink, ap(lt, S.w('cistos', tV)));
      chip(ctx, 'NEUROCISTICERCOSE', 330, 900, C.red, ap(lt, S.w('Neurocisticercose', tV)), { s: 28, fill: true }); chip(ctx, 'avaliar a família: portador da tênia?', 1180, 900, C.amber, ap(lt, S.w('família', tV)), { s: 26 }); }
  } },
  fecho: { draw(ctx, lt, S) {
    title(ctx, 'Platelmintos: 3 ideias para levar', lt, { ac: C.violet });
    const K3 = [['1', 'ESQUISTOSSOMOSE', 'granuloma aos *ovos* → *fibrose periportal* → HP *pré-sinusoidal*, função hepática preservada', C.violet, 'esquistossomose'], ['2', 'TAENIA SOLIUM', '*carne* mal cozida → *teníase* · *ovos* da tênia → *cisticercose*', C.amber, 'Taenia'], ['3', 'EPILEPSIA TARDIA', 'veio de área endêmica? Pense em *neurocisticercose*', C.red, 'epilepsia']];
    K3.forEach(([n, a, b, col, w], i) => { const p = ap(lt, S.w(w)); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 30); const x = 110 + i * 580; panel(ctx, x, 270, 550, 520, { fill: C.panel2, stroke: col, lw: 2.5 }); ctx.fillStyle = col; ctx.fillRect(x, 270, 550, 10);
      text(ctx, n, x + 275, 390, { w: 800, s: 100, c: col, a: 'center' }); text(ctx, a, x + 275, 480, { w: 800, s: 30, c: col, a: 'center', max: 500 }); wrap(ctx, b, x + 40, 530, 470, { s: 30, hl: col }); ctx.restore(); });
    chip(ctx, 'Próximo: Cap. 4 · Revisão com questões comentadas', W / 2, 870, C.pink, ap(lt, S.w('próximo')), { s: 30 });
  } },
};
