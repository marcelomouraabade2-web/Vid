// Capítulo 4 — Revisão e questões comentadas
const { W, H, C, cl, lin, eo, eob, mix, rnd, text, wrap, panel, enter, ap, title, bullets, chip, photo, pointer, callout, node, arrow, lab, caseCard, table } = window.K;
const Q = [
  { stem: 'Criança, *7 anos*, área sem saneamento: *tosse seca e sibilos* há 10 dias. RX: *infiltrados que mudam de lugar*. Eosinófilos *22%*. EPF *negativo*. Qual a explicação mais provável?',
    alt: ['Teníase intestinal', 'Migração larvária pulmonar de Ascaris (síndrome de Löffler)', 'Enterobíase', 'Neurocisticercose'], ok: 1,
    com: '*Löffler*: larvas passando pelo pulmão. EPF negativo porque ainda *não há adultos pondo ovos* (leva 2–3 meses). Teníase e enterobíase não passam pelo pulmão.' },
  { stem: 'Homem, *60 anos*, nascido na zona rural do Nordeste, em uma capital há décadas. Vai iniciar *prednisona em dose alta*. Eosinófilos *normais*. Conduta quanto aos helmintos?',
    alt: ['Nenhuma: eosinófilos normais excluem helmintíase', 'Pesquisar Strongyloides (larvas/sorologia) ou tratar empiricamente com ivermectina', 'Pedir apenas a fita de Graham', 'Pesquisar ovos com espícula lateral'], ok: 1,
    com: '*Autoinfecção*: persiste por décadas. Com corticoide → *hiperinfecção* e sepse por Gram-negativos. Eosinófilos normais *não excluem*. Graham = oxiúro; espícula lateral = Schistosoma.' },
  { stem: 'Mulher, *35 anos*, de *Minas Gerais*: *esplenomegalia volumosa* e *varizes de esôfago*. Sem icterícia, *albumina normal*. US: *fibrose periportal*. Mecanismo da hipertensão portal?',
    alt: ['Cirrose, com lesão difusa dos hepatócitos', 'Bloqueio pós-sinusoidal por trombose das veias hepáticas', 'Bloqueio pré-sinusoidal: fibrose periportal pelos granulomas em torno dos ovos', 'Obstrução biliar por vermes adultos'], ok: 2,
    com: 'Ovos → granuloma → *fibrose periportal*: bloqueio *pré-sinusoidal*, hepatócitos preservados (sem icterícia, albumina normal). O adulto vive nas *veias*, não nas vias biliares.' },
  { stem: 'Sobre *teníase* e *cisticercose* por *Taenia solium*, qual afirmativa está correta?',
    alt: ['Cisticercose vem da ingestão de carne de porco mal cozida com cisticercos', 'Na cisticercose, o homem é hospedeiro intermediário, após ingerir os ovos', 'Ovos de T. solium e T. saginata são facilmente distinguíveis ao microscópio', 'T. saginata é a principal causa de neurocisticercose'], ok: 1,
    com: 'Ovos de *T. solium* → homem no papel do porco: *hospedeiro intermediário*. Carne mal cozida = *teníase*. Ovos das duas espécies são *iguais*.' },
  { stem: 'Sobre a *resposta imune típica* contra helmintos, qual associação está correta?',
    alt: ['IL-5 → recrutamento e ativação de eosinófilos', 'IFN-γ → produção de IgE', 'IL-13 → redução da produção de muco', 'T reguladoras → mais inflamação e expulsão do verme'], ok: 0,
    com: '*IL-5* → eosinófilos. IgE depende da *IL-4* (IFN-γ é Th1). IL-13 *aumenta* muco e contração. Treg/IL-10 *freiam* a inflamação, e o verme explora isso.' }];
const L = 'ABCD';

function stemCard(ctx, q, n, lt, big) { const p = ap(lt, .2); if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 20); const s = big ? 42 : 28; ctx.save(); ctx.globalAlpha = 0; const h = wrap(ctx, q.stem, 0, 0, 1620, { s }); ctx.restore();
  panel(ctx, 110, 230, 1700, h + 100, { fill: C.panel2, stroke: C.pink, bar: C.pink, lw: 2.5 }); text(ctx, `QUESTÃO ${n}`, 150, 275, { w: 800, s: 26, c: C.pink, ls: 4 }); wrap(ctx, q.stem, 150, 305, 1620, { s, hl: C.amber }); ctx.restore(); return h + 100; }
function alts(ctx, q, lt, S, y0, hh, gap, o = {}) { q.alt.forEach((a, i) => { const at = o.at ? o.at[i] : 0; const p = ap(lt, at); if (p <= 0) return; ctx.save(); enter(ctx, p, -30, 0); const y = y0 + i * gap; const ok = o.reveal && i === q.ok, bad = o.reveal && i !== q.ok;
  if (bad) ctx.globalAlpha *= mix(1, .45, ap(lt, o.revealAt)); const col = ok ? C.green : C.blue; const rv = o.reveal ? ap(lt, o.revealAt) : 0;
  panel(ctx, 110, y, 1700, hh, { fill: ok && rv > 0 ? 'rgba(74,222,128,.14)' : C.panel2, stroke: ok && rv > 0 ? C.green : C.line, lw: ok && rv > 0 ? 3.5 : 2 });
  ctx.fillStyle = ok && rv > 0 ? C.green : col; ctx.beginPath(); ctx.arc(170, y + hh / 2, hh * .32, 0, 7); ctx.fill(); text(ctx, L[i], 170, y + hh / 2 + 2, { w: 800, s: hh * .36, c: '#0b1220', a: 'center' });
  text(ctx, a, 225, y + hh / 2, { w: 600, s: o.s || 32, c: C.text, max: 1480 });
  if (ok && rv > 0) chip(ctx, '✓ CORRETA', 1700, y + hh / 2, C.green, rv, { s: 24, fill: true }); ctx.restore(); }); }
function countdown(ctx, lt, t0, x, y) { if (lt < t0) return; const u = cl((lt - t0) / 6); ctx.save(); ctx.globalAlpha = ap(lt, t0) * (1 - lin(lt, t0 + 6, t0 + 6.4)); ctx.lineWidth = 9; ctx.strokeStyle = C.line; ctx.beginPath(); ctx.arc(x, y, 46, 0, 7); ctx.stroke();
  ctx.strokeStyle = C.amber; ctx.beginPath(); ctx.arc(x, y, 46, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - u)); ctx.stroke(); text(ctx, String(Math.max(1, Math.ceil(6 - (lt - t0)))), x, y + 3, { w: 800, s: 44, c: C.amber, a: 'center' }); text(ctx, 'pense…', x + 75, y + 2, { w: 700, s: 32, c: C.mute }); ctx.restore(); }

const SC = {
  intro: { draw(ctx, lt, S) {
    const p = ap(lt, 0, .8); ctx.save(); enter(ctx, p, 0, 40); text(ctx, 'REVISÃO', W / 2, 300, { w: 800, s: 120, a: 'center', ls: 8 }); ctx.fillStyle = C.pink; ctx.fillRect(W / 2 - 160, 380, 320 * eo(lin(lt, .3, 1.2)), 8);
    text(ctx, 'Capítulo 4 · tabela-resumo e questões comentadas', W / 2, 445, { w: 500, s: 40, c: C.mute, a: 'center' }); ctx.restore();
    chip(ctx, 'TABELA-RESUMO', 700, 600, C.teal, ap(lt, S.w('tabela')), { s: 34 }); chip(ctx, '5 QUESTÕES · CASOS CLÍNICOS', 1220, 600, C.amber, ap(lt, S.w('cinco')), { s: 34 });
    callout(ctx, 'info', '*Pause o vídeo* antes de cada resposta e tente resolver sozinho.', 460, 720, 1000, ap(lt, S.w('Pause')), { s: 32, label: 'DICA' });
  } },
  tab_nem: { draw(ctx, lt, S) {
    title(ctx, 'Resumo: nematódeos', lt, { ac: C.amber });
    table(ctx, 110, 240, [{ t: 'PARASITA', w: 290, c: C.amber }, { t: 'TRANSMISSÃO', w: 330, c: C.amber }, { t: 'PULMÃO?', w: 170, c: C.amber }, { t: 'DIAGNÓSTICO', w: 420, c: C.amber }, { t: 'MARCA CLÍNICA', w: 490, c: C.amber }], [
      { v: ['Ascaris', 'ingestão de ovos', 'sim', 'ovos no EPF', 'obstrução · vias biliares'], at: S.w('Ascaris') },
      { v: ['Ancilostomídeos', 'larva penetra a pele', 'sim', 'ovos de casca fina', 'anemia ferropriva'], at: S.w('Ancilostomídeos') },
      { v: ['Strongyloides', 'larva penetra a pele', 'sim', 'LARVAS: Baermann · Rugai', 'hiperinfecção (imunossupr.)'], c: C.red, at: S.w('Strongyloides') },
      { v: ['Trichuris', 'ingestão de ovos', 'não', 'ovo em barril', 'colite · prolapso retal'], at: S.w('Trichuris') },
      { v: ['Enterobius', 'ingestão de ovos', 'não', 'fita de Graham', 'prurido anal noturno'], at: S.w('Enterobius') }], lt, { at: .4, rh: 110, s: 27, italic0: true });
  } },
  tab_pla: { draw(ctx, lt, S) {
    title(ctx, 'Resumo: platelmintos', lt, { ac: C.violet });
    table(ctx, 110, 240, [{ t: 'DOENÇA', w: 330, c: C.violet }, { t: 'TRANSMISSÃO', w: 470, c: C.violet }, { t: 'DIAGNÓSTICO', w: 420, c: C.violet }, { t: 'MARCA CLÍNICA', w: 480, c: C.violet }], [
      { v: ['Esquistossomose', 'cercária na pele (água doce)', 'Kato-Katz: espícula lateral', 'fibrose periportal · HP'], at: S.w('Schistosoma') },
      { v: ['Teníase', 'carne mal cozida (cisticercos)', 'proglotes na tamisação', 'geralmente leve'], at: S.w('Teníase') },
      { v: ['Cisticercose', 'OVOS de T. solium', 'imagem (TC / RM)', 'neurocisticercose · epilepsia'], c: C.red, at: S.w('Cisticercose') }], lt, { at: .4, rh: 120, s: 28 });
    chip(ctx, 'hospedeiro intermediário: caramujo Biomphalaria', 640, 800, C.amber, ap(lt, S.w('Biomphalaria')), { s: 26 });
  } },
};
Q.forEach((q, k) => { const n = k + 1;
  SC[`q${n}`] = { draw(ctx, lt, S) { stemCard(ctx, q, n, lt, true); } };
  SC[`q${n}_alt`] = { draw(ctx, lt, S) { const h = stemCard(ctx, q, n, lt, false) || 160; const y0 = 230 + h + 40;
    alts(ctx, q, lt, S, y0, 92, 106, { at: [...L].map((c, i) => { const w = S.words.find(x => x.text.replace(/[^A-Za-z]/g, '') === c); return w ? w.start + .45 : i * .5; }) }); countdown(ctx, lt, S.dur - .7 - 6, W / 2 - 60, 915); } };
  SC[`q${n}_r`] = { draw(ctx, lt, S) { const h = stemCard(ctx, q, n, lt, false) || 160; const y0 = 230 + h + 30; const tr = S.w('Resposta');
    alts(ctx, q, lt, S, y0, 70, 80, { reveal: true, revealAt: tr + .3, s: 28 });
    callout(ctx, 'prova', q.com, 110, y0 + 4 * 80 + 20, 1700, ap(lt, S.w('letra') + 1.2), { s: 28, label: 'COMENTÁRIO' }); } };
});
SC.fim = { draw(ctx, lt, S) {
  const p = ap(lt, 0, .8); ctx.save(); enter(ctx, p, 0, 40); text(ctx, 'Bons estudos!', W / 2, 330, { w: 800, s: 110, a: 'center' }); ctx.restore();
  ['Ciclos', 'Método diagnóstico certo', 'Situações de risco'].forEach((s, i) => chip(ctx, s, [520, 960, 1420][i], 480, [C.teal, C.blue, C.red][i], ap(lt, S.w(['ciclos', 'métodos', 'situações'][i])), { s: 32 }));
  callout(ctx, 'atencao', 'Condutas e doses: conferir na *bibliografia da disciplina* e nas *diretrizes atuais*. Imagens: Atlas Virtual de Parasitologia (UNIFESP) via slides da disciplina e Wikimedia Commons, para *estudo pessoal*.', 260, 600, 1400, ap(lt, S.w('condutas')), { s: 28, label: 'IMPORTANTE' });
} };
export default SC;
