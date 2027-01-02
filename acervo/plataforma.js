// Med por Gen Z — fase 5: páginas dos grupos, plantão (calculadoras, escores, ABCDE, modo plantão),
// sala vermelha (simulador com monitor e ranking), imagens comentadas, dúvidas, newsletter e acesso antecipado.

// ───────── acesso antecipado (membro fundador) ─────────
function fundadorHTML() {
  if (C.fundador === false || S.member) return '';
  return `<section class="fundador"><div class="wrap"><div class="fd">
    <span class="fd-s">🚀</span>
    <div><b>Acesso antecipado</b><p>${esc(C.fundadorTexto || 'A plataforma está crescendo toda semana. Quem entra agora é membro fundador e ajuda a decidir os próximos conteúdos.')}</p></div>
    <a class="btn pri" href="#planos">Quero ser fundador →</a></div></div></section>`;
}

// ───────── newsletter ─────────
function newsHTML() {
  return `<section class="news"><div class="wrap"><form class="newsbox" id="nf" novalidate>
    <div class="nb-t"><b>📬 Resumo da semana no seu e-mail</b><p>Os materiais novos, o caso da semana e um macete. Sem spam, e você sai quando quiser.</p></div>
    <div class="nb-f"><label class="sr" for="nfe">Seu e-mail</label><input id="nfe" type="email" autocomplete="email" placeholder="seu@email.com" required value="${esc(S.user?.email || '')}">
      <button class="btn dark" type="submit">Quero receber</button></div>
    <label class="nb-c"><input id="nfc" type="checkbox"> <span>Concordo em receber e-mails do ${esc(C.siteName || 'site')} e li a <a href="#privacidade">Política de Privacidade</a>.</span></label>
    <div id="nfm" role="status"></div></form></div></section>`;
}
function bindNews() {
  const f = document.getElementById('nf'); if (!f) return;
  f.addEventListener('submit', async e => { e.preventDefault(); const m = $('#nfm'), email = $('#nfe').value.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) { m.className = 'msg err'; m.textContent = 'Digite um e-mail válido.'; return; }
    if (!$('#nfc').checked) { m.className = 'msg err'; m.textContent = 'Marque a caixa de consentimento para continuar.'; return; }
    try { await api.inscrever({ email, nome: S.profile?.nome || null, consentimento: true }); m.className = 'msg'; m.textContent = '✅ Inscrição feita! Até o próximo resumo.'; SND('success'); f.querySelector('button').disabled = true; }
    catch (err) { m.className = 'msg err'; m.textContent = /relation|does not exist|schema/i.test(err.message || '') ? 'A newsletter ainda está sendo ativada. Tente mais tarde.' : traduz(err); } });
}

// ───────── páginas dos grupos ─────────
function paginaGrupo(g, kick, titulo, texto, sks, bg, extra = '') {
  const [, nome, emoji] = MENU.find(m => m[0] === g);
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], [nome]])}
    ${cabeca(`${emoji} ${kick}`, titulo, texto, sks, bg, GRP_COR[g])}
    <div class="hub">${filhos(g).map(([r, n, em], i) => `<a class="hubc rv" href="#${r}" style="--cc:${GRP_COR[g]};--i:${i}"><span>${em}</span><b>${esc(n)}</b><small>${esc(HUB_TXT[r] || '')}</small></a>`).join('')}</div>
    ${extra}</div>`;
  reveal(app);
}
const HUB_TXT = {
  explorar: 'Todas as matérias do básico ao internato', trilhas: 'Roteiros prontos, passo a passo', glossario: 'Termos médicos em uma linha', imagens: 'ECG, raio-X e pele, com comentário',
  literatura: 'Livros e fontes indicados', novidades: 'O que chegou no acervo', questoes: 'Treine e veja seu desempenho', simulador: 'Paciente grave, monitor ligado: você decide',
  'tipo/caso': 'Casos clínicos para ler e decidir', revisao: 'Flashcards no dia certo', erros: 'Refaça o que você errou', plantao: 'Gasometria, P/F, ânion gap, IMC, função renal',
  'plantao/escores': 'Glasgow, CURB-65, Wells, CHA₂DS₂-VASc', abcde: 'O primeiro minuto do paciente grave, cronometrado', 'plantao/materiais': 'Resumos de urgência e emergência',
  eu: 'Sequência, meta, conquistas e semana', prova: 'Cronograma até o dia da prova', notas: 'Tudo o que você anotou', duvida: 'Pergunte e vire pauta de conteúdo'
};
PAG.estudar = async () => {
  setTint('#eef9d8');
  paginaGrupo('estudar', 'estudar', 'Estudar', 'Conteúdo organizado do ciclo básico ao internato. Comece pelas matérias ou siga uma trilha pronta.', ['brain', 'heart', 'micro', 'lungs'], '#eef9d8',
    S.user && EU.dados().ult ? `<h2 class="sec">Continuar</h2><a class="eu-cont solo" href="#m-${esc(EU.dados().ult.id)}"><small>De onde você parou</small><b>${esc(EU.dados().ult.title)}</b></a>` : '');
};
PAG.praticar = async () => {
  setTint('#ffe6e0'); const c = casoDaSemana();
  paginaGrupo('praticar', 'praticar', 'Praticar', 'Questões comentadas, casos e a sala vermelha. Errou? Vai para o caderno de erros e volta na revisão.', ['steth', 'heart', 'syringe', 'thermo'], '#ffe6e0',
    `<h2 class="sec">🚨 Caso da semana</h2><a class="semana" href="#simulador/${c.id}"><span class="sm-mon">${monitorMini(c.v0)}</span><div><small>Sala vermelha</small><b>${esc(c.t)}</b><p>${esc(c.resumo)}</p><span class="btn pri">Entrar na sala →</span></div></a>`);
};

// ───────── plantão ─────────
const num = id => { const v = parseFloat(String(document.getElementById(id)?.value || '').replace(',', '.')); return isFinite(v) ? v : null; };
const br = (v, d = 1) => v == null || !isFinite(v) ? '–' : Number(v.toFixed(d)).toLocaleString('pt-BR');
const NUMCALCS = [
  { id: 'gaso', t: 'Gasometria arterial em 5 passos', s: 'pH, distúrbio primário, compensação, ânion gap e P/F',
    campos: [['ph', 'pH', '7,25'], ['pco2', 'PaCO₂ (mmHg)', '26'], ['hco3', 'HCO₃⁻ (mEq/L)', '12'], ['na', 'Na⁺ (mEq/L)', '138'], ['cl', 'Cl⁻ (mEq/L)', '100'], ['alb', 'Albumina (g/dL, opcional)', '4'], ['po2', 'PaO₂ (mmHg)', '98'], ['fio2', 'FiO₂ (%)', '21']],
    calc: () => {
      const ph = num('ph'), pc = num('pco2'), hc = num('hco3'), na = num('na'), cl = num('cl'), alb = num('alb'), po = num('po2'), fi = num('fio2');
      if (ph == null || pc == null || hc == null) return 'Preencha pelo menos pH, PaCO₂ e HCO₃⁻.';
      const p = [];
      const acid = ph < 7.35, alc = ph > 7.45;
      p.push(`<b>1. pH ${br(ph, 2)}:</b> ${acid ? 'acidemia' : alc ? 'alcalemia' : 'dentro da faixa (7,35 a 7,45)'}.`);
      let prim = '';
      if (acid) prim = hc < 22 && pc > 45 ? 'mista' : hc < 22 ? 'acmet' : pc > 45 ? 'acresp' : '';
      else if (alc) prim = hc > 26 && pc < 35 ? 'mistalc' : hc > 26 ? 'almet' : pc < 35 ? 'alresp' : '';
      const NOME = { acmet: 'acidose metabólica', acresp: 'acidose respiratória', almet: 'alcalose metabólica', alresp: 'alcalose respiratória', mista: 'acidose mista (metabólica e respiratória)', mistalc: 'alcalose mista (metabólica e respiratória)' };
      p.push(`<b>2. Distúrbio primário:</b> ${prim ? NOME[prim] : ph >= 7.35 && ph <= 7.45 && (hc < 22 || hc > 26 || pc < 35 || pc > 45) ? 'pH normal com PaCO₂ ou HCO₃⁻ alterados: suspeite de distúrbio misto' : 'não identificado com esses valores'}.`);
      let c3 = '';
      if (prim === 'acmet') { const e = 1.5 * hc + 8; c3 = `Winter: PaCO₂ esperada ${br(e)} (${br(e - 2)} a ${br(e + 2)}). ${pc > e + 2 ? 'Medida acima: <b>acidose respiratória associada</b>.' : pc < e - 2 ? 'Medida abaixo: <b>alcalose respiratória associada</b>.' : 'Compensação adequada.'}`; }
      else if (prim === 'almet') { const e = 0.7 * hc + 21; c3 = `PaCO₂ esperada ≈ ${br(e)} (± 2). ${pc > e + 2 ? 'Medida acima: <b>acidose respiratória associada</b>.' : pc < e - 2 ? 'Medida abaixo: <b>alcalose respiratória associada</b>.' : 'Compensação adequada.'}`; }
      else if (prim === 'acresp') { const d = (pc - 40) / 10; c3 = `HCO₃⁻ esperado: ${br(24 + d)} se aguda, ${br(24 + 3.5 * d)} se crônica. Medido: ${br(hc)}.`; }
      else if (prim === 'alresp') { const d = (40 - pc) / 10; c3 = `HCO₃⁻ esperado: ${br(24 - 2 * d)} se aguda, ${br(24 - 4 * d)} a ${br(24 - 5 * d)} se crônica. Medido: ${br(hc)}.`; }
      else c3 = 'Sem compensação a calcular para esse padrão.';
      p.push(`<b>3. Compensação:</b> ${c3}`);
      if (na != null && cl != null) { const ag = na - (cl + hc), agc = alb != null && alb < 4 ? ag + 2.5 * (4 - alb) : ag;
        let t = `AG = ${br(ag)}${agc !== ag ? `, corrigido pela albumina: <b>${br(agc)}</b>` : ''}. ${agc > 12 ? '<b>Elevado</b>' : agc < 8 ? 'Baixo' : 'Normal'} (referência ≈ 8 a 12).`;
        if (agc > 12 && hc < 24) { const dd = (agc - 12) / (24 - hc); t += ` Delta/delta ${br(dd, 2)}: ${dd < 1 ? 'sugere <b>acidose de AG normal associada</b>' : dd > 2 ? 'sugere <b>alcalose metabólica associada</b>' : 'acidose de AG alto isolada'}.`; }
        p.push(`<b>4. Ânion gap:</b> ${t}`); } else p.push('<b>4. Ânion gap:</b> informe Na⁺ e Cl⁻.');
      if (po != null && fi) { const pf = po / (fi / 100); p.push(`<b>5. Oxigenação:</b> P/F = ${br(pf, 0)}. ${pf <= 100 ? '≤ 100' : pf <= 200 ? '≤ 200' : pf <= 300 ? '≤ 300' : '> 300'}${pf <= 300 ? ` (faixa de SDRA ${pf <= 100 ? 'grave' : pf <= 200 ? 'moderada' : 'leve'} pelos critérios de Berlim, <i>se</i> os demais critérios estiverem presentes)` : ': sem hipoxemia relevante por esse índice'}.`); }
      else p.push('<b>5. Oxigenação:</b> informe PaO₂ e FiO₂.');
      return p.map(x => `<li>${x}</li>`).join('');
    },
    nota: 'Fórmulas: Winter; PaCO₂ ≈ 0,7 × HCO₃⁻ + 21 na alcalose metabólica; regras de compensação respiratória; AG corrigido + 2,5 por g/dL de albumina abaixo de 4; Berlim (JAMA, 2012). Referências variam entre laboratórios.' },
  { id: 'pf', t: 'Relação P/F', s: 'Oxigenação: PaO₂ ÷ FiO₂', campos: [['pf_po', 'PaO₂ (mmHg)', '90'], ['pf_fi', 'FiO₂ (%)', '50']],
    calc: () => { const po = num('pf_po'), fi = num('pf_fi'); if (po == null || !fi) return 'Preencha PaO₂ e FiO₂.'; const pf = po / (fi / 100);
      return `<li><b>P/F = ${br(pf, 0)}</b>. ${pf <= 100 ? 'Faixa grave' : pf <= 200 ? 'Faixa moderada' : pf <= 300 ? 'Faixa leve' : 'Acima de 300'}${pf <= 300 ? ' (Berlim, com PEEP ≥ 5 e demais critérios de SDRA)' : ''}.</li>`; },
    nota: 'FiO₂ em ar ambiente = 21%. A classificação de SDRA exige também início agudo, opacidades bilaterais e origem não explicada só por insuficiência cardíaca.' },
  { id: 'ag', t: 'Ânion gap corrigido', s: 'Na⁺ − (Cl⁻ + HCO₃⁻), ajustado pela albumina', campos: [['ag_na', 'Na⁺', '140'], ['ag_cl', 'Cl⁻', '108'], ['ag_hc', 'HCO₃⁻', '22'], ['ag_alb', 'Albumina (g/dL)', '2']],
    calc: () => { const na = num('ag_na'), cl = num('ag_cl'), hc = num('ag_hc'), alb = num('ag_alb'); if (na == null || cl == null || hc == null) return 'Preencha Na⁺, Cl⁻ e HCO₃⁻.';
      const ag = na - (cl + hc), c = alb != null ? ag + 2.5 * (4 - alb) : ag; return `<li>AG = <b>${br(ag)}</b>${alb != null ? ` · corrigido: <b>${br(c)}</b>` : ''} → ${c > 12 ? 'elevado' : c < 8 ? 'baixo' : 'normal'} (≈ 8 a 12).</li>`; },
    nota: 'Alguns laboratórios incluem o potássio ou usam outra faixa de referência. Confira a do seu serviço.' },
  { id: 'imc', t: 'IMC e superfície corporal', s: 'Adulto: classificação da OMS e fórmula de Mosteller', campos: [['im_p', 'Peso (kg)', '70'], ['im_a', 'Altura (cm)', '170']],
    calc: () => { const p = num('im_p'), a = num('im_a'); if (!p || !a) return 'Preencha peso e altura.'; const imc = p / (a / 100) ** 2, sc = Math.sqrt(a * p / 3600);
      const cl = imc < 18.5 ? 'baixo peso' : imc < 25 ? 'eutrofia' : imc < 30 ? 'sobrepeso' : imc < 35 ? 'obesidade grau I' : imc < 40 ? 'obesidade grau II' : 'obesidade grau III';
      return `<li>IMC = <b>${br(imc)}</b> kg/m² → ${cl}.</li><li>Superfície corporal (Mosteller) = <b>${br(sc, 2)}</b> m².</li>`; },
    nota: 'IMC: peso ÷ altura². Classificação da OMS para adultos (não vale para crianças, gestantes e idosos sem ajuste). Mosteller: √(altura em cm × peso em kg ÷ 3600).' },
  { id: 'rim', t: 'Função renal', s: 'Clearance de creatinina (Cockcroft-Gault) e TFG (CKD-EPI 2021)', campos: [['rn_i', 'Idade (anos)', '60'], ['rn_p', 'Peso (kg)', '70'], ['rn_c', 'Creatinina (mg/dL)', '1,2']], sexo: true,
    calc: () => { const i = num('rn_i'), p = num('rn_p'), cr = num('rn_c'), f = document.querySelector('input[name="rn_s"]:checked')?.value === 'f'; if (!i || !cr) return 'Preencha idade e creatinina.';
      const k = f ? 0.7 : 0.9, al = f ? -0.241 : -0.302, tfg = 142 * Math.min(cr / k, 1) ** al * Math.max(cr / k, 1) ** -1.2 * 0.9938 ** i * (f ? 1.012 : 1);
      const cg = p ? (140 - i) * p / (72 * cr) * (f ? 0.85 : 1) : null;
      return `<li>TFG estimada (CKD-EPI 2021) = <b>${br(tfg, 0)}</b> mL/min/1,73 m².</li>${cg != null ? `<li>Clearance de creatinina (Cockcroft-Gault) = <b>${br(cg, 0)}</b> mL/min.</li>` : '<li>Informe o peso para o Cockcroft-Gault.</li>'}`; },
    nota: 'CKD-EPI 2021 (sem fator de raça) para estadiar a DRC. Cockcroft-Gault estima o clearance, ainda usado em bulas para ajuste de doses. Nenhuma fórmula vale para função renal instável (lesão renal aguda).' }
];
const EXEMPLO = { 'Caso do carrossel (cetoacidose)': { ph: '7,25', pco2: '26', hco3: '12', na: '138', cl: '100', alb: '', po2: '98', fio2: '21' } };
function modoPlantaoBtn() { return `<button class="btn sm ${document.body.classList.contains('mplantao') ? 'dark' : ''}" type="button" id="mpl" aria-pressed="${document.body.classList.contains('mplantao')}">🔠 Modo plantão ${document.body.classList.contains('mplantao') ? 'ligado' : ''}</button>`; }
function ligaModoPlantao() { const b = $('#mpl'); if (!b) return; b.onclick = () => { const on = document.body.classList.toggle('mplantao'); try { localStorage.setItem('mpgz_plantao', on ? '1' : ''); } catch (e) { } b.outerHTML = modoPlantaoBtn(); ligaModoPlantao(); SND('click'); }; }
try { if (localStorage.getItem('mpgz_plantao')) document.body.classList.add('mplantao'); } catch (e) { }

PAG.plantao = async (aba = '') => {
  aba = ['escores', 'materiais'].includes(aba) ? aba : 'calc'; setTint('#ffe9d6');
  const ABAS = [['calc', '', '🧮 Calculadoras'], ['escores', '/escores', '📋 Escores'], ['abcde', 'abcde', '⏱️ Checklist ABCDE'], ['materiais', '/materiais', '🩹 Materiais']];
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Plantão', '#plantao'], [ABAS.find(a => a[0] === aba)[2].slice(3)]])}
    <div class="pl-top"><div><h1 class="pl-h">🚑 Plantão</h1><p class="pl-s">Ferramentas rápidas para estudar e treinar o raciocínio.</p></div>${modoPlantaoBtn()}</div>
    <nav class="abas" aria-label="Plantão">${ABAS.map(([k, r, t]) => `<a href="#${k === 'abcde' ? 'abcde' : 'plantao' + r}" aria-current="${k === aba ? 'page' : 'false'}">${t}</a>`).join('')}</nav>
    <aside class="aviso">⚕️ Ferramentas educacionais, para estudo e treino. Não substituem o julgamento clínico, os protocolos da instituição nem a diretriz vigente. Confira critérios e pontos de corte na fonte oficial.</aside>
    <div id="plc"></div></div>`;
  const el = $('#plc');
  if (aba === 'calc') {
    el.innerHTML = `<div class="calcs">${NUMCALCS.map((c, n) => `<details class="calc ncalc" ${n === 0 ? 'open' : ''}><summary><b>${esc(c.t)}</b><small>${esc(c.s)}</small></summary><form data-c="${c.id}" novalidate>
      ${c.id === 'gaso' ? `<div class="chips">${Object.keys(EXEMPLO).map(k => `<button class="chip" type="button" data-ex="${esc(k)}">Preencher: ${esc(k)}</button>`).join('')}<button class="chip" type="button" data-lp="1">Limpar</button></div>` : ''}
      <div class="campos">${c.campos.map(([id, l, ph]) => `<label for="${id}">${esc(l)}<input id="${id}" inputmode="decimal" autocomplete="off" placeholder="ex.: ${esc(ph)}"></label>`).join('')}
      ${c.sexo ? `<fieldset class="sexo"><legend>Sexo</legend><label><input type="radio" name="rn_s" value="m" checked> Masculino</label><label><input type="radio" name="rn_s" value="f"> Feminino</label></fieldset>` : ''}</div>
      <ul class="cout"></ul><p class="cnota">${esc(c.nota)}</p></form></details>`).join('')}</div>`;
    el.querySelectorAll('form[data-c]').forEach(f => { const c = NUMCALCS.find(x => x.id === f.dataset.c); const go = () => { const r = c.calc(); f.querySelector('.cout').innerHTML = r.startsWith('<li') ? r : `<li class="cvazio">${esc(r)}</li>`; };
      f.addEventListener('input', go); f.addEventListener('change', go); go();
      f.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { Object.entries(EXEMPLO[b.dataset.ex]).forEach(([k, v]) => { const i = document.getElementById(k); if (i) i.value = v; }); go(); SND('pop'); });
      f.querySelector('[data-lp]')?.addEventListener('click', () => { f.querySelectorAll('input[inputmode]').forEach(i => i.value = ''); go(); }); });
  } else if (aba === 'escores') {
    el.innerHTML = `<div class="calcs">${CALCS.map(c => `<details class="calc" ${c.id === 'glasgow' ? 'open' : ''}><summary><b>${esc(c.t)}</b><small>${esc(c.s)}</small><span class="cres" id="r-${c.id}"></span></summary><form data-c="${c.id}">
      ${c.itens ? c.itens.map((it, n) => `<fieldset><legend>${esc(it.n)}</legend>${it.r.map(([v, t], j) => `<label><input type="radio" name="${c.id}${n}" value="${v}" ${(!it.opc && j === 0) || (it.opc && v === 0) ? 'checked' : ''}> <span>${esc(t)}</span><em>${v > 0 ? v : v < 0 ? v : ''}</em></label>`).join('')}</fieldset>`).join('')
        : c.chk.map(([t, v], n) => `<label class="ck"><input type="checkbox" name="${c.id}${n}" value="${v}"> <span>${esc(t)}</span><em>+${String(v).replace('.', ',')}</em></label>`).join('')}
      <div class="cout2" id="o-${c.id}"></div><p class="cnota">${esc(c.nota)}</p></form></details>`).join('')}</div>`;
    el.querySelectorAll('.calc form').forEach(f => { const c = CALCS.find(x => x.id === f.dataset.c);
      const calc = () => { let v = 0; f.querySelectorAll('input:checked').forEach(i => v += +i.value); v = Math.round(v * 10) / 10;
        f.querySelector('.cout2').innerHTML = `<b>${String(v).replace('.', ',')} pontos</b> · ${esc(c.res(v))}`; $('#r-' + c.id).textContent = String(v).replace('.', ','); };
      f.addEventListener('change', () => { SND('click'); calc(); }); calc(); });
  } else {
    const items = await catalogo();
    const pl = items.filter(i => /urgenc|emergenc|intensiv|plantao|trauma|toxicolog|terapia intensiva/.test(norm(i.category)));
    el.innerHTML = gridHTML(pl, 'Os materiais de Urgência, Emergência e Medicina Intensiva aparecem aqui.');
  }
  ligaModoPlantao(); reveal(app);
};

// ───────── checklist ABCDE cronometrado ─────────
const ABCDE = [
  ['A', 'Vias aéreas', '#ff5d4a', [['Avaliar', 'Fala? Ronco, estridor, secreção ou corpo estranho?'], ['Tratar', 'Aspirar e posicionar (elevação do mento / tração da mandíbula)'], ['Tratar', 'Via aérea definitiva, se necessário'], ['Trauma', 'Proteger a coluna cervical']]],
  ['B', 'Respiração', '#ff9f1c', [['Avaliar', 'FR, SpO₂, expansibilidade e ausculta'], ['Avaliar', 'Traqueia desviada? Turgência jugular?'], ['Tratar', 'Oxigênio conforme a saturação'], ['Tratar', 'Pneumotórax hipertensivo? Descompressão']]],
  ['C', 'Circulação', '#ffd23f', [['Avaliar', 'Pulso, PA, enchimento capilar e pele'], ['Avaliar', 'Procurar sangramentos'], ['Tratar', 'Controlar hemorragias'], ['Tratar', 'Dois acessos calibrosos e volume conforme protocolo']]],
  ['D', 'Neurológico', '#5ad1ff', [['Avaliar', 'Escala de Coma de Glasgow'], ['Avaliar', 'Pupilas'], ['Nunca esqueça', 'Glicemia capilar']]],
  ['E', 'Exposição', '#b59bff', [['Avaliar', 'Retirar a roupa e examinar o corpo todo'], ['Tratar', 'Prevenir hipotermia (cobertor, fluidos aquecidos)']]]
];
let abTimer = null;
PAG.abcde = async () => {
  setTint('#ffe9d6'); clearInterval(abTimer);
  let t0 = 0, acum = 0, rodando = false, ciclos = 1; const feito = {};
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Plantão', '#plantao'], ['Checklist ABCDE']])}
    <div class="pl-top"><div><h1 class="pl-h">⏱️ Checklist ABCDE</h1><p class="pl-s">Treine o primeiro minuto do paciente grave. Avalie e trate <b>na ordem</b>; piorou, volte ao A.</p></div>${modoPlantaoBtn()}</div>
    <nav class="abas" aria-label="Plantão"><a href="#plantao">🧮 Calculadoras</a><a href="#plantao/escores">📋 Escores</a><a href="#abcde" aria-current="page">⏱️ Checklist ABCDE</a><a href="#plantao/materiais">🩹 Materiais</a></nav>
    <div class="ab-painel"><div class="ab-rel" id="abr" aria-live="off">00:00</div>
      <div class="ab-bt"><button class="btn pri" type="button" id="abgo">▶ Iniciar</button><button class="btn" type="button" id="abrev">↺ Reavaliar (voltar ao A)</button><button class="btn ghost" type="button" id="abzero">Zerar</button></div>
      <div class="ab-prog" id="abp"></div></div>
    <div class="ab-l" id="abl"></div>
    <aside class="aviso">⚕️ Roteiro educacional baseado no ATLS e na abordagem ABCDE do Resuscitation Council UK. Em atendimento real, siga o protocolo da sua instituição.</aside></div>`;
  const tempo = () => acum + (rodando ? Date.now() - t0 : 0);
  const mmss = ms => { const s = Math.floor(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  const tick = () => { const r = $('#abr'); if (!r) return clearInterval(abTimer); r.textContent = mmss(tempo()); r.classList.toggle('passou', tempo() > 60000); };
  const draw = () => {
    const prox = ABCDE.findIndex(([L, , , its]) => !its.every((_, i) => feito[L + i]));
    $('#abl').innerHTML = ABCDE.map(([L, n, cor, its], k) => { const ok = its.every((_, i) => feito[L + i]); return `<section class="ab-c ${ok ? 'ok' : ''} ${k === prox ? 'agora' : ''} ${k > prox && prox >= 0 ? 'depois' : ''}" style="--cc:${cor}">
      <header><b class="ab-L">${L}</b><div><h3>${esc(n)}</h3>${ok ? `<small>✓ concluído em ${esc(feito[L] || '')}</small>` : k === prox ? '<small>Agora</small>' : ''}</div></header>
      <ul>${its.map(([tp, tx], i) => `<li><label><input type="checkbox" data-k="${L + i}" ${feito[L + i] ? 'checked' : ''} ${k > prox && prox >= 0 ? 'disabled' : ''}> <span><em>${esc(tp)}</em> ${esc(tx)}</span></label></li>`).join('')}</ul></section>`; }).join('');
    const n = ABCDE.filter(([L, , , its]) => its.every((_, i) => feito[L + i])).length;
    $('#abp').innerHTML = `<span>${ABCDE.map(([L]) => `<i class="${ABCDE.findIndex(x => x[0] === L) < n ? 'on' : ''}">${L}</i>`).join('')}</span><small>Ciclo ${ciclos}${n === 5 ? ` · ✅ ABCDE completo em ${mmss(tempo())}` : ''}</small>`;
    $('#abl').querySelectorAll('input[data-k]').forEach(c => c.onchange = () => {
      if (!rodando && !acum) { t0 = Date.now(); rodando = true; $('#abgo').textContent = '⏸ Pausar'; clearInterval(abTimer); abTimer = setInterval(tick, 250); }
      feito[c.dataset.k] = c.checked; const L = c.dataset.k[0], its = ABCDE.find(x => x[0] === L)[3];
      if (its.every((_, i) => feito[L + i])) { feito[L] = mmss(tempo()); SND('pop'); } else delete feito[L];
      if (ABCDE.every(([L2, , , it]) => it.every((_, i) => feito[L2 + i]))) { SND('success'); if (tempo() <= 60000) confete(60); }
      draw(); });
  };
  $('#abgo').onclick = () => { if (rodando) { acum = tempo(); rodando = false; $('#abgo').textContent = '▶ Continuar'; } else { t0 = Date.now(); rodando = true; $('#abgo').textContent = '⏸ Pausar'; clearInterval(abTimer); abTimer = setInterval(tick, 250); } SND('click'); };
  $('#abrev').onclick = () => { Object.keys(feito).forEach(k => delete feito[k]); ciclos++; SND('tab'); draw(); };
  $('#abzero').onclick = () => { Object.keys(feito).forEach(k => delete feito[k]); acum = 0; rodando = false; ciclos = 1; $('#abgo').textContent = '▶ Iniciar'; tick(); draw(); };
  draw(); tick(); ligaModoPlantao();
};

// ───────── sala vermelha: simulador com monitor ─────────
// Cada opção muda os sinais vitais (dv). Opção errada: fica na mesma etapa, o paciente piora e você perde pontos.
const SIMS = [
  { id: 'pneumotorax', semana: '2026-12-28', t: 'Motociclista com falta de ar e pressão caindo', resumo: 'Trauma torácico, SpO₂ despencando. Você tem poucos minutos.',
    v0: { fc: 128, pa: [84, 50], fr: 34, spo2: 84, gcs: 14 },
    et: {
      inicio: { txt: 'Homem de 28 anos, motociclista, colisão com carro há 30 minutos. Chega em prancha rígida, com colar cervical, agitado, com dor no tórax à direita e muita falta de ar.', q: 'Por onde você começa?',
        op: [['Sequência ABCDE, começando pela via aérea', 'a', 1, 'Isso. Paciente grave: ABCDE, na ordem.', { fc: -2 }],
             ['Pedir um raio-X de tórax antes de examinar', '', 0, 'Não espere exame de imagem num paciente instável. Comece pelo exame clínico em ABCDE.', { spo2: -4, pa: -6, fc: 6 }],
             ['Começar volume rápido por causa da pressão baixa', '', 0, 'A ordem importa: A e B antes do C. Volume não resolve o problema que está matando esse paciente.', { spo2: -4, fc: 4 }]] },
      a: { txt: 'Ele fala frases curtas, sem ruídos de via aérea. Colar cervical mantido. No B: murmúrio vesicular abolido à direita, hipertimpanismo à percussão, traqueia desviada para a esquerda e turgência jugular.', q: 'Qual é a sua hipótese?',
        op: [['Pneumotórax hipertensivo à direita', 'b', 1, 'Exato. Diagnóstico clínico: não espere imagem.', {}],
             ['Tamponamento cardíaco', '', 0, 'Tamponamento dá turgência jugular e hipotensão, mas não abole o murmúrio nem desvia a traqueia.', { spo2: -5, pa: -6, fc: 6 }],
             ['Hemotórax maciço', '', 0, 'No hemotórax a percussão é maciça e as jugulares costumam estar colabadas. Aqui há hipertimpanismo e turgência.', { spo2: -5, pa: -6, fc: 6 }]] },
      b: { txt: 'SpO₂ caindo, pressão em queda. O tempo está contra você.', q: 'Qual é a conduta imediata?',
        op: [['Descompressão torácica imediata e, em seguida, drenagem em selo d’água', 'c', 1, 'Isso. No adulto, o ATLS (10ª edição) indica a punção no 4º ou 5º espaço intercostal, logo à frente da linha axilar média. Confira a edição vigente.', { spo2: 11, pa: 20, fc: -18, fr: -10 }],
             ['Intubar primeiro e depois pensar no tórax', '', 0, 'A ventilação com pressão positiva pode piorar o pneumotórax hipertensivo e levar à parada. Descomprima antes.', { spo2: -8, pa: -10, fc: 10 }],
             ['Pedir tomografia de tórax', '', 0, 'Paciente instável não vai para a tomografia. O tratamento é imediato.', { spo2: -8, pa: -10, fc: 10 }]] },
      c: { txt: 'Após a descompressão: saída de ar, SpO₂ subindo, pressão melhorando.', q: 'E agora?',
        op: [['Reavaliar o B e seguir para o C: controlar sangramentos e dois acessos calibrosos', 'd', 1, 'Isso. Reavalie após cada intervenção e siga a ordem.', { fc: -4, pa: 4 }],
             ['Considerar resolvido e mandar para a enfermaria', '', 0, 'Ainda falta terminar o ABCDE e fazer a drenagem definitiva.', { pa: -6, fc: 6 }]] },
      d: { txt: 'Sem sangramento externo. Acessos calibrosos instalados. No D: Glasgow 15, pupilas isocóricas e fotorreagentes.', q: 'O que não pode faltar no D?',
        op: [['Glicemia capilar', 'e', 1, 'Nunca esqueça a glicemia capilar no D.', {}],
             ['Tomografia de crânio antes de tudo', '', 0, 'Com o paciente estável, a imagem vem depois. No D, glicemia capilar é obrigatória.', { fc: 4 }]] },
      e: { txt: 'Glicemia 112 mg/dL. No E: escoriações no braço direito, sem outras lesões. Pele fria.', q: 'O que fazer no E?',
        op: [['Expor, examinar e prevenir hipotermia', 'fim', 1, 'Perfeito. Hipotermia piora a coagulação.', { fc: -4 }],
             ['Deixar o paciente descoberto para facilitar o exame', '', 0, 'Exponha para examinar, mas cubra em seguida: hipotermia piora o prognóstico.', { fc: 4 }]] },
      fim: { fim: 'ok', txt: 'Paciente estabilizado, com dreno de tórax, acessos e reavaliações seriadas. Segue a avaliação secundária e a investigação do trauma.' }
    } },
  { id: 'cetoacidose', semana: '2026-12-21', t: 'Jovem com diabetes, vômitos e respiração rápida', resumo: 'O caso do carrossel de gasometria, agora com o monitor ligado.',
    v0: { fc: 118, pa: [104, 66], fr: 32, spo2: 97, gcs: 14 },
    et: {
      inicio: { txt: 'Mulher de 19 anos, diabetes tipo 1, vômitos há 1 dia e dor abdominal. Sonolenta, mucosas secas, respiração profunda e rápida.', q: 'Primeiro passo?',
        op: [['ABCDE: via aérea e respiração', 'a', 1, 'Isso. A respiração profunda e rápida (Kussmaul) já chama atenção.', {}],
             ['Aplicar insulina imediatamente, antes de qualquer avaliação', '', 0, 'Insulina antes de avaliar e antes de saber o potássio é perigoso. Comece pelo ABCDE.', { fc: 6, pa: -4 }]] },
      a: { txt: 'Via aérea pérvia. SpO₂ 97% em ar ambiente. No C: taquicardia, enchimento capilar de 3 segundos, mucosas secas.', q: 'Conduta no C?',
        op: [['Acesso venoso e hidratação com cristaloide isotônico, conforme protocolo', 'd', 1, 'Isso. A reposição volêmica é o primeiro tratamento da cetoacidose.', { fc: -8, pa: 6 }],
             ['Restringir líquidos para não causar edema', '', 0, 'A paciente está desidratada. Restringir líquidos piora a perfusão.', { fc: 8, pa: -6 }]] },
      d: { txt: 'Glasgow 14. Glicemia capilar: "HI" (acima do limite do aparelho). Gasometria: pH 7,25 · PaCO₂ 26 · HCO₃⁻ 12 · Na 138 · Cl 100.', q: 'Como você interpreta?',
        op: [['Acidose metabólica de ânion gap elevado (26), compensada', 'k', 1, 'Winter: 1,5 × 12 + 8 = 26 ± 2. AG = 138 − 112 = 26. Compatível com cetoacidose diabética.', {}],
             ['Acidose respiratória', '', 0, 'A PaCO₂ está baixa: é compensação. O distúrbio primário é metabólico.', { fc: 4 }]] },
      k: { txt: 'Cetonas positivas. Potássio ainda não disponível.', q: 'Antes de iniciar a insulina contínua, o que checar?',
        op: [['O potássio sérico', 'fim', 1, 'Isso. Pelas diretrizes da ADA, com potássio abaixo de 3,3 mEq/L a insulina é adiada até repor o potássio.', { fc: -6, fr: -6, pa: 4 }],
             ['Nada: bicarbonato de rotina resolve a acidose', '', 0, 'Bicarbonato não é rotina na cetoacidose: fica reservado para acidose muito grave, conforme a diretriz. E o potássio precisa ser checado.', { fc: 6 }]] },
      fim: { fim: 'ok', txt: 'Hidratação em curso, potássio checado, insulina iniciada conforme protocolo e monitorização seriada de glicemia, eletrólitos e gasometria.' }
    } }
];
const hojeISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const casoDaSemana = () => SIMS.filter(s => s.semana <= hojeISO()).sort((a, b) => b.semana.localeCompare(a.semana))[0] || SIMS[0];
const vitalRuim = v => ({ fc: v.fc > 120 || v.fc < 50, pa: v.pa[0] < 90, fr: v.fr > 28 || v.fr < 10, spo2: v.spo2 < 90 });
function monitorMini(v) { return `<b class="${v.fc > 120 ? 'r' : ''}">♥ ${v.fc}</b><b class="${v.spo2 < 90 ? 'r' : ''}">SpO₂ ${v.spo2}</b>`; }
let simRaf = 0;
PAG.simulador = async id => {
  cancelAnimationFrame(simRaf); setTint('#ffe9e5');
  const sim = SIMS.find(s => s.id === id);
  if (!sim) {
    const c = casoDaSemana();
    app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Praticar', '#praticar'], ['Sala vermelha']])}
      ${cabeca('🚨 sala vermelha', 'Sala vermelha', 'Um paciente grave, o monitor ligado e você decidindo. Cada escolha muda os sinais vitais. Errou? O paciente piora.', ['heart', 'syringe', 'steth', 'thermo'], '#ffe0db', 'var(--pink)')}
      <h2 class="sec">Caso da semana</h2>
      <a class="semana" href="#simulador/${c.id}"><span class="sm-mon">${monitorMini(c.v0)}</span><div><small>Desde ${new Date(c.semana + 'T12:00').toLocaleDateString('pt-BR')}</small><b>${esc(c.t)}</b><p>${esc(c.resumo)}</p><span class="btn pri">Entrar na sala →</span></div></a>
      <h2 class="sec">Casos anteriores</h2><div class="hub">${SIMS.filter(s => s !== c && s.semana <= hojeISO()).map((s, i) => `<a class="hubc rv" href="#simulador/${s.id}" style="--cc:var(--pink);--i:${i}"><span>🩺</span><b>${esc(s.t)}</b><small>${esc(s.resumo)}</small></a>`).join('') || '<div class="empty">Os casos das semanas anteriores aparecem aqui.</div>'}</div>
      <aside class="aviso">⚕️ Simulação educacional. As condutas seguem as diretrizes citadas em cada caso; em atendimento real, siga o protocolo da sua instituição.</aside></div>`;
    reveal(app); return;
  }
  let v = JSON.parse(JSON.stringify(sim.v0)), no = 'inicio', erros = 0, acertos = 0; const t0 = Date.now(); const log = [];
  app.innerHTML = `<div class="sala"><div class="wrap page">${migalha([['Início', '#'], ['Praticar', '#praticar'], ['Sala vermelha', '#simulador'], [sim.t]])}
    <div class="mon" aria-label="Monitor multiparamétrico"><canvas id="ecg" height="120"></canvas><div class="mon-n" id="monn"></div></div>
    <div class="sim-b" id="simb"></div></div></div>`;
  const cv = $('#ecg'), cx = cv.getContext('2d'); let x = 0, ult = performance.now(), fase = 0;
  const onda = f => { f %= 1; if (f < .08) return Math.sin(f / .08 * Math.PI) * .12; if (f < .16) return 0; if (f < .18) return -.15; if (f < .21) return 1; if (f < .24) return -.3; if (f < .32) return 0; if (f < .45) return Math.sin((f - .32) / .13 * Math.PI) * .22; return 0; };
  const desenha = agora => { if (!document.body.contains(cv)) return; const w = cv.clientWidth; if (cv.width !== w) { cv.width = w; cx.fillStyle = '#05070a'; cx.fillRect(0, 0, w, cv.height); }
    const dt = (agora - ult) / 1000; ult = agora; const passos = Math.max(1, Math.round(dt * 160));
    for (let i = 0; i < passos; i++) { fase += (v.fc / 60) / 160; const y = 70 - onda(fase) * 50; cx.fillStyle = '#05070a'; cx.fillRect(x, 0, 8, cv.height);
      cx.fillStyle = vitalRuim(v).fc ? '#ff5d4a' : '#3dff8a'; cx.fillRect(x, y, 2, 2); x = (x + 1) % w; }
    simRaf = requestAnimationFrame(desenha); };
  simRaf = requestAnimationFrame(desenha);
  const mostraV = () => { const r = vitalRuim(v); $('#monn').innerHTML = `<div class="${r.fc ? 'al' : ''}" style="--c:#3dff8a"><small>FC</small><b>${v.fc}</b></div><div class="${r.spo2 ? 'al' : ''}" style="--c:#5ad1ff"><small>SpO₂</small><b>${v.spo2}%</b></div><div class="${r.pa ? 'al' : ''}" style="--c:#ff7a66"><small>PA</small><b>${v.pa[0]}/${v.pa[1]}</b></div><div class="${r.fr ? 'al' : ''}" style="--c:#ffd23f"><small>FR</small><b>${v.fr}</b></div><div style="--c:#b59bff"><small>Glasgow</small><b>${v.gcs}</b></div>`; };
  const aplica = dv => { v.fc = Math.max(30, Math.min(180, v.fc + (dv.fc || 0))); v.spo2 = Math.max(50, Math.min(100, v.spo2 + (dv.spo2 || 0))); v.fr = Math.max(6, Math.min(50, v.fr + (dv.fr || 0)));
    v.pa = [Math.max(40, Math.min(200, v.pa[0] + (dv.pa || 0))), Math.max(20, Math.min(120, v.pa[1] + Math.round((dv.pa || 0) * .6)))]; };
  const fim = async ok => { cancelAnimationFrame(simRaf);
    const seg = Math.round((Date.now() - t0) / 1000), pts = ok ? Math.max(0, 100 - 15 * erros) + Math.max(0, 30 - Math.floor(seg / 10)) : 0;
    $('#simb').innerHTML = `<div class="sim-fim ${ok ? 'ok' : 'x'}"><h2>${ok ? '✅ Paciente estabilizado' : '❌ O paciente parou'}</h2><p>${esc(ok ? sim.et.fim.txt : 'A demora na conduta certa levou à parada cardiorrespiratória. Revise o caso e tente de novo.')}</p>
      <div class="sim-pl"><div><small>Pontos</small><b>${pts}</b></div><div><small>Tempo</small><b>${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}</b></div><div><small>Erros</small><b>${erros}</b></div></div>
      <details class="sim-log"><summary>Revisar as decisões</summary><ol>${log.map(l => `<li class="${l.ok ? 'ok' : 'x'}"><b>${esc(l.t)}</b><span>${esc(l.fb)}</span></li>`).join('')}</ol></details>
      <div class="cta"><a class="btn pri" href="#simulador/${sim.id}" id="simde">↺ Jogar de novo</a><a class="btn" href="#simulador">Outros casos</a></div>
      <h3>🏆 Ranking deste caso</h3><div id="rank"><div class="empty">Carregando…</div></div></div>`;
    $('#simde').onclick = e => { e.preventDefault(); PAG.simulador(sim.id); };
    SND(ok ? 'success' : 'error'); if (ok && !erros) confete(80);
    if (ok && S.user) await api.simSalvar({ caso: sim.id, nome: primeiro(S.profile?.nome || '') || 'Anônimo', pontos: pts, segundos: seg }).catch(() => { });
    const l = await api.simRanking(sim.id).catch(() => null);
    $('#rank') && ($('#rank').innerHTML = (l && l.length ? `<ol class="rank">${l.slice(0, 10).map(r => `<li><b>${esc(r.nome || 'Anônimo')}</b><span>${r.pontos} pts · ${Math.floor(r.segundos / 60)}:${String(r.segundos % 60).padStart(2, '0')}</span></li>`).join('')}</ol>` : '<div class="empty">Ainda ninguém no ranking. Seja o primeiro!</div>')
      + (S.user ? '' : '<p class="dica-p"><a href="#entrar">Entre na sua conta</a> para aparecer no ranking (só o primeiro nome).</p>'));
  };
  const etapa = (fb = '', ok = true) => { const e = sim.et[no]; mostraV();
    if (v.spo2 <= 70 || v.pa[0] <= 60) return fim(false);
    if (e.fim) return fim(true);
    const ops = e.op.map((o, i) => [o, i]).sort(() => Math.random() - .5);
    $('#simb').innerHTML = `${fb ? `<div class="sim-fb ${ok ? 'ok' : 'x'}">${ok ? '✅' : '⚠️'} ${esc(fb)}</div>` : ''}<div class="sim-c"><p>${esc(e.txt)}</p><h3>${esc(e.q)}</h3><div class="sim-op">${ops.map(([o, i]) => `<button class="btn" type="button" data-i="${i}">${esc(o[0])}</button>`).join('')}</div></div>`;
    $('#simb').querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const [t, d, certo, f, dv] = e.op[+b.dataset.i]; aplica(dv || {}); log.push({ t, fb: f, ok: !!certo });
      if (certo) { acertos++; no = d; SND('pop'); } else { erros++; SND('error'); document.querySelector('.mon')?.classList.add('alarme'); setTimeout(() => document.querySelector('.mon')?.classList.remove('alarme'), 900); }
      etapa(f, !!certo); });
  };
  etapa();
};

// ───────── imagens comentadas ─────────
PAG.imagens = async () => {
  const items = (await catalogo()).filter(i => i.kind === 'imagem'); setTint('#eaf4ff');
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Estudar', '#estudar'], ['Imagens comentadas']])}
    ${cabeca('🖼️ imagens', 'Imagens comentadas', 'ECG, raio-X, lesões de pele e mais, cada uma com o que observar e como cai na prova.', ['lungs', 'heart', 'micro'], '#eaf4ff', 'var(--sky)')}
    <aside class="aviso">📷 Usamos apenas imagens próprias (com consentimento e sem identificar pacientes) ou com licença que permite o uso, sempre com a fonte indicada.</aside>
    ${gridHTML(items, 'As primeiras imagens comentadas chegam em breve.')}</div>`;
  reveal(app);
};

// ───────── mande sua dúvida ─────────
function duvidaForm() {
  const mats = Object.values(AREAS).flat().sort((a, b) => a.localeCompare(b));
  return `<form class="panel duvf" id="dvf" novalidate><h2>💬 Mande sua dúvida</h2><p class="dica-p">Sobre qualquer matéria. As melhores viram resumo, post ou caso, sem identificar você.</p>
    <label for="dvm">Matéria</label><select id="dvm"><option value="">Escolha (opcional)</option>${mats.map(m => `<option>${esc(m)}</option>`).join('')}</select>
    <label for="dvt">Sua dúvida</label><textarea id="dvt" rows="5" maxlength="3000" required placeholder="Ex.: não entendi quando usar a fórmula de Winter…"></textarea>
    <label for="dvn">Nome (opcional)</label><input id="dvn" type="text" autocomplete="given-name" value="${esc(S.profile?.nome || '')}">
    <label for="dve">E-mail para resposta (opcional)</label><input id="dve" type="email" autocomplete="email" value="${esc(S.user?.email || '')}">
    <p class="cnota">Usamos esses dados só para responder. Veja a <a href="#privacidade">Política de Privacidade</a>.</p>
    <button class="btn pri" type="submit">Enviar dúvida</button><div id="dvmsg" role="status"></div></form>`;
}
function bindDuvida() {
  const f = $('#dvf'); if (!f) return;
  f.addEventListener('submit', async e => { e.preventDefault(); const m = $('#dvmsg'), t = $('#dvt').value.trim(), em = $('#dve').value.trim();
    if (t.length < 5) { m.className = 'msg err'; m.textContent = 'Escreva a sua dúvida.'; return; }
    if (em && !/^\S+@\S+\.\S+$/.test(em)) { m.className = 'msg err'; m.textContent = 'Confira o e-mail.'; return; }
    try { await api.duvida({ texto: t, materia: $('#dvm').value || null, nome: $('#dvn').value.trim() || null, email: em || null }); m.className = 'msg'; m.textContent = '✅ Recebido! Obrigado pela pergunta.'; SND('success'); f.reset(); }
    catch (err) { m.className = 'msg err'; m.textContent = /relation|does not exist|schema/i.test(err.message || '') ? 'O envio de dúvidas ainda está sendo ativado. Use o contato por enquanto.' : traduz(err); } });
}
PAG.duvida = async () => {
  setTint('#f3edff');
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Minha área', '#eu'], ['Mande sua dúvida']])}<div class="duvwrap">${duvidaForm()}</div></div>`;
  bindDuvida();
};
const _contato = PAG.contato;
PAG.contato = async () => { await _contato(); const d = document.createElement('div'); d.className = 'duvwrap'; d.innerHTML = duvidaForm(); app.querySelector('.page').appendChild(d); bindDuvida(); };

// ───────── painel: dúvidas e newsletter ─────────
async function adminContatos() {
  const [dv, nw] = await Promise.all([api.duvidas().catch(e => e), api.newsletter().catch(e => e)]);
  const erro = x => x instanceof Error ? `<div class="msg err">${/relation|does not exist|schema/i.test(x.message) ? 'Rode o arquivo fase5.sql no Supabase para ativar.' : esc(traduz(x))}</div>` : '';
  $('#adm').innerHTML = `<div class="admin">
    <div class="panel"><h2>💬 Dúvidas (${Array.isArray(dv) ? dv.filter(x => !x.respondida).length : 0} abertas)</h2>${erro(dv)}<div class="list">${Array.isArray(dv) ? dv.map(x => `<div class="li"><span class="t"><b>${esc(x.materia || 'Sem matéria')}</b><small>${esc(x.nome || 'Anônimo')}${x.email ? ' · ' + esc(x.email) : ''} · ${fmtDate(x.created_at)}</small><span class="dvtx">${esc(x.texto)}</span></span>
      ${x.email ? `<a class="btn sm" href="mailto:${esc(x.email)}?subject=${encodeURIComponent('Sua dúvida no ' + (C.siteName || 'site'))}">Responder</a>` : ''}<button class="btn sm ${x.respondida ? '' : 'pri'}" type="button" data-dv="${esc(x.id)}" data-v="${x.respondida ? '' : '1'}">${x.respondida ? '↺ Reabrir' : '✓ Respondida'}</button></div>`).join('') || '<div class="empty">Nenhuma dúvida ainda.</div>' : ''}</div></div>
    <div class="panel"><h2>📬 Newsletter (${Array.isArray(nw) ? nw.length : 0})</h2>${erro(nw)}${Array.isArray(nw) && nw.length ? `<button class="btn sm dark" type="button" id="cpe">Copiar todos os e-mails</button><span id="cpm"></span>` : ''}
      <div class="list">${Array.isArray(nw) ? nw.map(x => `<div class="li"><span class="t"><b>${esc(x.email)}</b><small>${esc(x.nome || '')} · ${fmtDate(x.created_at)}</small></span><button class="btn sm danger" type="button" data-nx="${esc(x.id)}">Remover</button></div>`).join('') || '<div class="empty">Ninguém inscrito ainda.</div>' : ''}</div>
      <p class="cnota">Envie pelo seu e-mail em cópia oculta (Cco) ou por uma ferramenta de newsletter, sempre com link para sair da lista.</p></div></div>`;
  $('#adm').querySelectorAll('[data-dv]').forEach(b => b.onclick = async () => { await api.marcarDuvida(b.dataset.dv, !!b.dataset.v).catch(() => { }); adminContatos(); });
  $('#adm').querySelectorAll('[data-nx]').forEach(b => b.onclick = async () => { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Confirmar?'; return; } await api.apagarInscrito(b.dataset.nx).catch(() => { }); adminContatos(); });
  $('#cpe')?.addEventListener('click', async () => { try { await navigator.clipboard.writeText(nw.map(x => x.email).join(', ')); $('#cpm').textContent = ' Copiado ✓'; } catch (e) { $('#cpm').textContent = ' Não foi possível copiar.'; } });
}

// ───────── videoaula com anotações lado a lado (tablet e computador) ─────────
const _posMaterial = posMaterial;
posMaterial = function (m, head) {
  const r = _posMaterial.apply(this, arguments);
  try { const vid = document.querySelector('.doc .video'), nota = document.querySelector('.doc details.notas');
    if (m && m.kind === 'video' && vid && nota) { const w = document.createElement('div'); w.className = 'aulanota'; vid.before(w); w.append(vid, nota); if (matchMedia('(min-width:900px)').matches) nota.open = true; } } catch (e) { }
  return r;
};

// a barra lateral começa logo abaixo do cabeçalho (que pode ter a faixa de aviso acima)
const ajustaTopo = () => { const h = document.querySelector('header.top'); if (h) document.documentElement.style.setProperty('--topo', Math.max(0, h.getBoundingClientRect().bottom) + 'px'); };
addEventListener('scroll', ajustaTopo, { passive: true }); addEventListener('resize', ajustaTopo); addEventListener('load', ajustaTopo); setTimeout(ajustaTopo, 300);

Object.assign(window, { fundadorHTML, newsHTML, bindNews, adminContatos, casoDaSemana });
