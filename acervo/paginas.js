// Med por Gen Z — páginas de navegação, progresso do aluno, questões, trilhas, revisão e plantão.
// Carregado ANTES do app.js; as funções só usam o app.js quando são chamadas.

// ───────── dados do aluno (progresso, favoritos, sequência, revisão, questões) ─────────
const hojeStr = (d = new Date()) => d.toLocaleDateString('sv');
const somaDias = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return hojeStr(d); };
const hashTxt = t => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
const SRS_INT = [0, 1, 3, 7, 15, 30, 60];

const EU = (() => {
  const vazio = () => ({ est: {}, fav: {}, dias: [], ult: null, srs: {}, q: {}, x: {} });
  let d = vazio(), uid = '', timer = 0;
  const chave = () => 'mpgz_eu_' + (uid || 'anon');
  const carrega = () => { try { d = { ...vazio(), ...JSON.parse(localStorage.getItem(chave()) || '{}') }; } catch { d = vazio(); } };
  const grava = () => {
    try { localStorage.setItem(chave(), JSON.stringify(d)); } catch { }
    clearTimeout(timer); if (uid && api.euSave) timer = setTimeout(() => api.euSave(d).catch(() => { }), 1500);
  };
  const porT = (a = {}, b = {}) => { const o = { ...a }; for (const k in b) if (!o[k] || (b[k].t || 0) > (o[k].t || 0)) o[k] = b[k]; return o; };
  const mescla = r => { if (!r || typeof r !== 'object') return;
    d.est = porT(d.est, r.est); d.fav = porT(d.fav, r.fav); d.srs = porT(d.srs, r.srs); d.q = porT(d.q, r.q); d.x = porT(d.x, r.x);
    d.dias = [...new Set([...(d.dias || []), ...(r.dias || [])])].sort().slice(-400);
    if (r.ult && (!d.ult || r.ult.t > d.ult.t)) d.ult = r.ult; };
  const estudouHoje = () => { const h = hojeStr(); if (!d.dias.includes(h)) { d.dias.push(h); d.dias = d.dias.slice(-400); }
    const hr = new Date().getHours(); if (hr < 7) d.x.cedo = { t: Date.now() }; if (hr >= 23) d.x.coruja = { t: Date.now() }; };
  const conta = k => { const c = 'cont:' + hojeStr(), o = d.x[c] || { fc: 0, q: 0, m: 0 }; o[k] = (o[k] || 0) + 1; o.t = Date.now(); d.x[c] = o; };
  return {
    async login(user) { const novo = user?.id || ''; if (novo === uid && uid) return; uid = novo; carrega();
      if (uid && api.euLoad) { const r = await api.euLoad().catch(() => null); mescla(r); grava(); } },
    dados: () => d,
    est: id => !!d.est[id]?.on, fav: id => !!d.fav[id]?.on,
    setEst(id, on) { d.est[id] = { on, t: Date.now() }; if (on) { estudouHoje(); conta('m'); } grava(); },
    setFav(id, on) { d.fav[id] = { on, t: Date.now() }; grava(); },
    abriu(m) { d.ult = { id: m.id, title: m.title, category: m.category, kind: m.kind, t: Date.now() }; grava(); },
    srsKey: (mid, c) => mid + ':' + hashTxt(c.f),
    srsMarca(mid, c, v) { const k = EU.srsKey(mid, c), a = d.srs[k] || { b: 0 };
      const b = v === 'ok' ? Math.min((a.b || 0) + 1, SRS_INT.length - 1) : 0;
      d.srs[k] = { b, due: somaDias(hojeStr(), v === 'ok' ? SRS_INT[b] : 0), m: mid, t: Date.now() }; estudouHoje(); conta('fc'); grava(); },
    pendentes(filtro) { const h = hojeStr(); return Object.entries(d.srs).filter(([, v]) => v.due <= h && (!filtro || filtro(v.m))); },
    responde(qid, ok, mid, cat) { d.q[qid] = { ok, m: mid, c: cat || '', t: Date.now() }; estudouHoje(); conta('q'); grava(); },
    // dados extras: anotações, grifos, metas, conquistas, modo prova (cada item com marca de tempo t)
    x: k => d.x[k], setX(k, v) { if (v == null) d.x[k] = { apagado: 1, t: Date.now() }; else d.x[k] = { ...v, t: Date.now() }; grava(); }, salvar: () => grava(),
    sequencia() { const s = new Set(d.dias); let n = 0, dia = hojeStr(); if (!s.has(dia)) dia = somaDias(dia, -1);
      while (s.has(dia)) { n++; dia = somaDias(dia, -1); } return n; },
    semana() { const s = new Set(d.dias); return [6, 5, 4, 3, 2, 1, 0].map(i => { const x = somaDias(hojeStr(), -i); return { x, on: s.has(x) }; }); }
  };
})();
window.EU = EU;

// ───────── selos, cartões e utilidades de navegação ─────────
const SELOS = { alto: ['🔥 Alto rendimento', '#ffd23f'], cai: ['🎯 Cai muito', '#ffb38a'], resid: ['🏥 Nível residência', '#cbb8ff'], agora: ['📈 Tá caindo agora', '#7fe3c2'] };
const selosHTML = s => (Array.isArray(s) ? s : []).filter(k => SELOS[k]).map(k => `<span class="selo" style="--sc:${SELOS[k][1]}">${SELOS[k][0]}</span>`).join('');
const cardHTML = (i, n = 0, anim = true) => { const feito = EU.est(i.id);
  return `<a class="card ${anim ? 'rv' : ''} k-${esc(i.kind)} ${feito ? 'feito' : ''}" href="#m-${esc(i.id)}" style="--cc:${corDe(i.category)};--i:${Math.min(n, 12)}">
    <span class="k">${ico(i.kind)} ${esc((KIND[i.kind] || KIND.resumo)[0])}${i.category ? ' · ' + esc(catLabel(i.category)) : ''}</span>
    ${i.kind === 'trilha' ? capaTrilha(i) : ''}<span class="cstk">${cardSticker(i)}</span>${EU.fav(i.id) ? '<span class="cfav" title="Favorito">♥</span>' : ''}
    <h3>${esc(i.title)}</h3>${i.description ? `<p>${esc(i.description)}</p>` : ''}
    ${i.selos && i.selos.length ? `<span class="selos">${selosHTML(i.selos)}</span>` : ''}
    <span class="foot"><span>${feito ? '<b class="ok">✓ estudado</b>' : fmtDate(i.created_at)}</span>${i.is_free ? '<span class="tag free">Grátis</span>' : (S.member ? '' : '<span class="tag lock">Alunos</span>')}</span></a>`; };
const gridHTML = (l, vazio = 'Nada por aqui ainda.') => l.length ? `<div class="grid">${l.map((i, n) => cardHTML(i, n)).join('')}</div>` : `<div class="empty"><span class="em-masc">${mascote('feliz')}</span>${vazio}</div>`;
const rotaCat = c => '#materia/' + encodeURIComponent(c);
const rotaArea = a => '#area/' + encodeURIComponent(a);
const migalha = partes => `<nav class="migalha" aria-label="Você está em">${partes.map(([t, h], n) => n === partes.length - 1 || !h ? `<span>${esc(t)}</span>` : `<a href="${h}">${esc(t)}</a>`).join('<i>›</i>')}</nav>`;
const temaDe = (a, d) => { const td = d ? themeOf(d) : null; return td && td.m ? td : themeOf(a); };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const barra = (p, cor = 'var(--lime)') => `<span class="pbar"><i style="width:${p}%;background:${cor}"></i></span>`;
const cabeca = (kick, titulo, texto, sks, bg, cc) => `<div class="areahero dochero enter" style="--d:1;--bgc:${bg};--cc:${cc}">
  <div class="ah-txt"><span class="ah-kick">${kick}</span><h3>${titulo}</h3><p>${texto}</p></div>
  <div class="ah-art">${sks.filter(k => STK[k]).slice(0, 5).map((k, n) => `<span class="ah-s ah${n}">${STK[k]}</span>`).join('')}</div>
  <span class="confete c1"></span><span class="confete c2"></span><span class="confete c3"></span></div>`;
const catalogo = () => api.catalog().catch(() => []);
const precisaLogin = titulo => `<div class="wrap page">${migalha([['Início', '#'], [titulo]])}<div class="wall"><h2>Entre para ver ${esc(titulo.toLowerCase())} 💚</h2><p>Seu progresso fica salvo na sua conta, em qualquer aparelho.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn dark" href="#entrar">Entrar</a><a class="btn pri" href="#criar">Criar conta</a></div></div></div>`;
const AREA_ICO = { 'Ciclo Básico': 'micro', 'Ciclo Clínico': 'steth', 'Internato': 'syringe' };
const TIPO_TXT = { caso: 'Casos clínicos interativos: você decide a conduta.', glossario: 'Termos médicos explicados em uma linha.', resumo: 'Resumos em tópicos, direto ao ponto.', texto: 'Textos corridos para ler com calma.', flashcards: 'Cartões para fixar com revisão espaçada.', questoes: 'Questões com gabarito comentado.', dica: 'Macetes rápidos que salvam na prova.', video: 'Videoaulas para assistir e revisar.', pdf: 'PDFs, tabelas e mapas mentais.', link: 'Links selecionados para aprofundar.', trilha: 'Roteiros de estudo passo a passo.', imagem: 'ECG, raio-X e pele, com comentário.' };
const ORDEM_TIPOS = ['resumo', 'flashcards', 'questoes', 'caso', 'video', 'dica', 'texto', 'pdf', 'imagem', 'trilha', 'glossario', 'link'];

// ───────── navegação: 5 grupos (Início, Estudar, Praticar, Plantão, Minha área) ─────────
// Cada item: [rota, nome, emoji, tipo de material que precisa existir para aparecer (opcional)]
const MENU = [
  ['', 'Início', '🏠', []],
  ['estudar', 'Estudar', '📚', [['explorar', 'Explorar matérias', '🧭'], ['trilhas', 'Trilhas', '🗺️', 'trilha'], ['glossario', 'Glossário', '🔤', 'glossario'], ['imagens', 'Imagens comentadas', '🖼️', 'imagem'], ['literatura', 'Literatura', '📖'], ['novidades', 'Novidades', '✨', '*']]],
  ['praticar', 'Praticar', '✍️', [['questoes', 'Questões', '✍️', 'questoes'], ['simulador', 'Sala vermelha', '🚨'], ['tipo/caso', 'Casos clínicos', '🩺', 'caso'], ['revisao', 'Revisão', '🧠', 'flashcards'], ['erros', 'Caderno de erros', '📕', 'questoes']]],
  ['plantao', 'Plantão', '🚑', [['plantao', 'Calculadoras', '🧮'], ['plantao/escores', 'Escores', '📋'], ['abcde', 'Checklist ABCDE', '⏱️'], ['plantao/materiais', 'Materiais de urgência', '🩹']]],
  ['eu', 'Minha área', '⭐', [['eu', 'Meu progresso', '⭐'], ['prova', 'Modo prova', '📅'], ['notas', 'Anotações', '📝'], ['duvida', 'Mande sua dúvida', '💬']]]
];
let TEM = null; // tipos de material que existem no acervo (para esconder seções vazias)
const visivel = it => !it[3] || !TEM || (it[3] === '*' ? TEM.size > 0 : TEM.has(it[3]));
const filhos = g => (MENU.find(x => x[0] === g)?.[3] || []).filter(visivel);
// a que grupo pertence a rota atual
function grupoDaRota(h = location.hash.slice(1)) {
  const base = h.split('/')[0];
  if (h === 'tipo/caso' || ['questoes', 'simulado', 'erros', 'dia', 'simulador', 'revisao', 'praticar'].includes(base)) return 'praticar';
  if (['plantao', 'abcde'].includes(base)) return 'plantao';
  if (['eu', 'conquistas', 'prova', 'notas', 'duvida', 'perfil'].includes(base)) return 'eu';
  if (h.startsWith('m-') || ['estudar', 'explorar', 'area', 'materia', 'tipo', 'busca', 'glossario', 'imagens', 'literatura', 'novidades', 'trilhas'].includes(base)) return 'estudar';
  return '';
}
function navSecoes() {
  const sub = document.getElementById('subnav'), tb = document.getElementById('tabbar'), side = document.getElementById('side'); if (!sub || !tb) return;
  sub.innerHTML = `<div class="wrap">${MENU.map(([h, t, e]) => `<a href="#${h}" data-grp="${h}"><span>${e}</span>${t}</a>`).join('')}</div>`;
  tb.innerHTML = MENU.map(([h, t, e]) => `<a href="#${h}" data-grp="${h}"><span>${e}</span><b>${t === 'Minha área' ? 'Eu' : t}</b></a>`).join('');
  if (side) side.innerHTML = MENU.map(([h, t, e]) => `<div class="sd-g"><a class="sd-t" href="#${h}" data-grp="${h}"><span>${e}</span>${t}</a>${filhos(h).map(([r, n, em]) => `<a class="sd-i" href="#${r}" data-sec="${r}"><span>${em}</span>${n}</a>`).join('')}</div>`).join('')
    + `<div class="sd-pe"><a href="#planos">Planos</a> · <a href="#sobre">Quem faz</a> · <a href="#contato">Contato</a></div>`;
  marcaSecao();
  if (!TEM && window.api) api.catalog().then(l => { TEM = new Set(l.map(i => i.kind)); if (l.length) TEM.add('*'); navSecoes(); }).catch(() => { });
}
function marcaSecao() {
  const h = location.hash.slice(1), g = grupoDaRota(h), base = h.split('/')[0];
  document.querySelectorAll('[data-grp]').forEach(a => a.setAttribute('aria-current', a.dataset.grp === g ? 'page' : 'false'));
  const its = [...document.querySelectorAll('#side [data-sec]')], exato = its.some(a => a.dataset.sec === h);
  its.forEach(a => a.setAttribute('aria-current', (exato ? a.dataset.sec === h : a.dataset.sec === base) ? 'page' : 'false'));
}

// cartões dos grupos (usados na página inicial e nas páginas de cada grupo)
const GRP_COR = { estudar: 'var(--lime)', praticar: 'var(--pink)', plantao: 'var(--sun)', eu: 'var(--lilac)' };
const GRP_TXT = { estudar: 'Matérias, trilhas, glossário e leituras', praticar: 'Questões, casos e a sala vermelha', plantao: 'Calculadoras, escores e checklist ABCDE', eu: 'Progresso, modo prova e anotações' };
const gruposHTML = () => `<div class="grupos">${MENU.filter(m => m[0]).map(([h, t, e], n) => `<div class="grp rv" style="--cc:${GRP_COR[h]};--i:${n}">
  <a class="grp-h" href="#${h}"><span>${e}</span><b>${t}</b><small>${GRP_TXT[h]}</small></a>
  <div class="grp-l">${filhos(h).map(([r, nm, em]) => `<a href="#${r}"><span>${em}</span>${nm}</a>`).join('')}</div></div>`).join('')}</div>`;

// página inicial: continuar de onde parou + os quatro grupos
const atalhosHTML = () => `<section class="atalhos"><div class="wrap">
  ${S.user ? (() => { const n = EU.sequencia(), pend = EU.pendentes().length, u = EU.dados().ult;
    return `<div class="eustrip"><a class="eu-fogo" href="#eu"><span>🔥</span><b>${n}</b><small>${n === 1 ? 'dia seguido' : 'dias seguidos'}</small></a>
      ${u ? `<a class="eu-cont" href="#m-${esc(u.id)}"><small>Continuar de onde parou</small><b>${esc(u.title)}</b></a>` : `<a class="eu-cont" href="#explorar"><small>Comece por aqui</small><b>Explorar as matérias →</b></a>`}
      <a class="eu-rev ${pend ? 'tem' : ''}" href="#revisao"><span>🧠</span><b>${pend}</b><small>${pend === 1 ? 'cartão para revisar' : 'cartões para revisar'}</small></a></div>`; })() : ''}
  <h2 class="sec">Por onde começar</h2>
  ${gruposHTML()}
</div></section>`;

// ───────── páginas ─────────
const PAG = {};

PAG.explorar = async () => {
  const items = await catalogo(); setTint('');
  const porCat = {}; items.forEach(i => { (porCat[i.category || ''] ||= []).push(i); });
  const nArea = a => items.filter(i => splitCat(i.category)[0] === a).length;
  const tipos = ORDEM_TIPOS.filter(k => KIND[k] && items.some(i => i.kind === k)); // só os tipos que já têm material
  const letras = {}; Object.entries(AREAS).forEach(([a, l]) => l.forEach(d => { const L = norm(d)[0].toUpperCase(); (letras[L] ||= []).push([a, d]); }));
  items.forEach(i => { const [a, d] = splitCat(i.category); if (d && !(AREAS[a] || []).includes(d)) { const L = norm(d)[0].toUpperCase(); (letras[L] ||= []).push([a, d]); } });
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Explorar']])}
    ${cabeca('🧭 explorar', 'Tudo o que tem no acervo', `${items.length} materiais · ${Object.values(AREAS).flat().length} matérias · do básico ao internato`, ['brain', 'heart', 'baby', 'scalpel', 'lungs'], '#efe7ff', 'var(--lilac)')}
    <h2 class="sec">Grandes áreas</h2>
    <div class="areacards">${Object.keys(GRUPOS).map((a, n) => { const th = themeOf(a); return `<a class="acard rv" href="${rotaArea(a)}" style="--cc:${areaColor(a)};--bgc:${th.bg};--i:${n}">
      <span class="acstk">${(th.sk || []).slice(0, 3).map(k => `<i>${STK[k]}</i>`).join('')}</span><b>${esc(a)}</b><small>${esc(th.tag || '')}</small>
      <span class="acmeta">${nArea(a)} materiais · ${(AREAS[a] || []).length} matérias</span>
      <span class="acg">${Object.keys(GRUPOS[a]).filter(Boolean).map(g => `<em>${esc(g)}</em>`).join('')}</span></a>`; }).join('')}</div>
    ${tipos.length ? '<h2 class="sec">Por tipo de material</h2>' : ''}
    <div class="tipos">${tipos.map((k, n) => `<a class="tipo rv" href="#tipo/${k}" style="--i:${n}"><span>${ico(k)}</span><b>${esc(KIND[k][0])}</b><small>${items.filter(i => i.kind === k).length} · ${esc(TIPO_TXT[k] || '')}</small></a>`).join('')}</div>
    <h2 class="sec">Todas as matérias de A a Z</h2>
    <div class="az-idx">${Object.keys(letras).sort().map(L => `<a href="#az-${L}" data-az="${L}">${L}</a>`).join('')}</div>
    <div class="az">${Object.keys(letras).sort().map(L => `<div class="azl" id="az-${L}"><b>${L}</b><div>${letras[L].sort((x, y) => x[1].localeCompare(y[1])).map(([a, d]) => { const n = (porCat[a + SEP + d] || []).length;
      return `<a class="azi ${n ? '' : 'breve'}" href="${rotaCat(a + SEP + d)}" style="--cc:${corDe(a + SEP + d)}"><span class="cmini">${cardSticker({ id: d, category: a + SEP + d })}</span>${esc(d)}<small>${n ? n : 'em breve'}</small><em>${esc(a.replace('Ciclo ', ''))}</em></a>`; }).join('')}</div></div>`).join('')}</div></div>`;
  app.querySelectorAll('.az-idx a').forEach(x => x.onclick = e => { e.preventDefault(); document.getElementById('az-' + x.dataset.az)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  reveal(app);
};

PAG.area = async a => {
  if (!GRUPOS[a]) { location.hash = 'explorar'; return; }
  const items = await catalogo(), th = themeOf(a); setTint(th.bg);
  const doa = items.filter(i => splitCat(i.category)[0] === a);
  const extras = [...new Set(doa.map(i => splitCat(i.category)[1]).filter(d => d && !(AREAS[a] || []).includes(d)))];
  const grupos = { ...GRUPOS[a], ...(extras.length ? { 'Outras': extras } : {}) };
  const tile = (d, n) => { const l = doa.filter(i => splitCat(i.category)[1] === d), f = l.filter(i => EU.est(i.id)).length;
    return `<a class="mtile rv ${l.length ? '' : 'breve'}" href="${rotaCat(a + SEP + d)}" style="--cc:${corDe(a + SEP + d)};--i:${n}"><span class="mtstk">${cardSticker({ id: d, category: a + SEP + d })}</span>
      <b>${esc(d)}</b><small>${l.length ? `${l.length} ${l.length === 1 ? 'material' : 'materiais'}` : 'em breve'}</small>${l.length && S.user ? barra(pct(f, l.length), areaColor(a)) : ''}</a>`; };
  const recentes = doa.slice(0, 6);
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Explorar', '#explorar'], [a]])}
    ${cabeca('grande área', esc(a), `${esc(th.tag || '')} · ${doa.length} materiais`, th.sk || [], th.bg, areaColor(a))}
    ${Object.entries(grupos).map(([g, l]) => `<h2 class="sec">${esc(g || 'Matérias')}</h2><div class="mtiles">${l.map(tile).join('')}</div>`).join('')}
    ${recentes.length ? `<h2 class="sec">Chegou agora em ${esc(a)}</h2>${gridHTML(recentes)}` : ''}</div>`;
  reveal(app);
};

PAG.materia = async cat => {
  const [a, d] = splitCat(cat); if (!a || !d) { location.hash = 'explorar'; return; }
  const items = await catalogo(), th = temaDe(a, d); setTint(th.bg);
  const l = items.filter(i => i.category === cat), grp = grupoDe(a, d);
  const tipos = ORDEM_TIPOS.filter(k => l.some(i => i.kind === k));
  const feitos = l.filter(i => EU.est(i.id)).length;
  const sks = [...new Set([discKey(d), ...(th.sk || [])].filter(Boolean))];
  let filtro = '';
  app.innerHTML = `<div class="wrap page matpage" style="--cc:${corDe(a + SEP + d)};--bgc:${th.bg}">${migalha([['Início', '#'], ['Explorar', '#explorar'], [a, rotaArea(a)], [d]])}
    ${cabeca(`${esc(a)}${grp && grp !== 'Outras' ? ' › ' + esc(grp) : ''}`, esc(d), esc(th.tag || ''), sks, th.bg, corDe(a + SEP + d))}
    ${l.length ? `<div class="mstats">${tipos.map(k => `<span><b>${l.filter(i => i.kind === k).length}</b>${esc(KIND[k][0])}</span>`).join('')}
      ${S.user ? `<div class="mprog"><small>Você estudou <b>${feitos}</b> de <b>${l.length}</b></small>${barra(pct(feitos, l.length), areaColor(a))}</div>` : ''}</div>
    <div class="macts">${l.some(i => i.kind === 'flashcards') ? `<a class="btn" href="#revisao/${encodeURIComponent(cat)}">🧠 Revisar flashcards</a>` : ''}${l.some(i => i.kind === 'questoes') ? `<a class="btn pri" href="#simulado/${encodeURIComponent(cat)}">✍️ Treinar questões</a>` : ''}</div>
    ${tipos.length > 1 ? `<div class="chips" id="mfilt"><button class="chip" type="button" data-k="" aria-pressed="true">Tudo</button>${tipos.map(k => `<button class="chip" type="button" data-k="${k}" aria-pressed="false">${esc(KIND[k][0])}</button>`).join('')}</div>` : ''}
    <div id="mgrid"></div>` : `<div class="empty breve-box"><span class="em-ico">${STK[sks[0]] || STK.sparkle}</span><b>${esc(d)} chega em breve!</b><br>Enquanto isso, explore outras matérias de ${esc(a)}.<br><br><span class="breve-bt">${botaoAvise(cat)}<a class="btn" href="${rotaArea(a)}">Ver ${esc(a)}</a></span></div>`}
    ${(() => { const viz = items.filter(i => splitCat(i.category)[0] === a && i.category !== cat).slice(0, 3); return viz.length ? `<h2 class="sec">Também em ${esc(a)}</h2>${gridHTML(viz)}` : ''; })()}</div>`;
  const desenha = () => { const g = $('#mgrid'); if (!g) return; g.innerHTML = gridHTML(l.filter(i => !filtro || i.kind === filtro)); reveal(g); };
  $('#mfilt')?.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; filtro = b.dataset.k; SND('tab');
    $('#mfilt').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); desenha(); });
  desenha(); reveal(app); bindAvise();
};

PAG.tipo = async k => {
  if (!KIND[k]) { location.hash = 'explorar'; return; }
  const items = (await catalogo()).filter(i => i.kind === k); setTint('');
  const areas = [...new Set(items.map(i => splitCat(i.category)[0]).filter(Boolean))];
  let filtro = '';
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Explorar', '#explorar'], [KIND[k][0]]])}
    <div class="tipohead"><span>${ico(k)}</span><div><h1>${esc(KIND[k][0])}</h1><p>${esc(TIPO_TXT[k] || '')} · ${items.length} no acervo</p></div></div>
    ${areas.length > 1 ? `<div class="chips" id="tfilt"><button class="chip" type="button" data-a="" aria-pressed="true">Todas as áreas</button>${areas.map(a => `<button class="chip" type="button" data-a="${esc(a)}" aria-pressed="false">${esc(a)}</button>`).join('')}</div>` : ''}
    <div id="tgrid"></div></div>`;
  const desenha = () => { $('#tgrid').innerHTML = gridHTML(items.filter(i => !filtro || splitCat(i.category)[0] === filtro), `Ainda não há ${esc(KIND[k][0].toLowerCase())} publicados.`); reveal($('#tgrid')); };
  $('#tfilt')?.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; filtro = b.dataset.a; SND('tab'); $('#tfilt').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); desenha(); });
  desenha();
};

PAG.trilhas = async () => {
  const items = await catalogo(), tr = items.filter(i => i.kind === 'trilha'); setTint('#dcf3ff');
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Trilhas']])}
    ${cabeca('🗺️ trilhas', 'Roteiros de estudo', 'Sequências prontas: siga o passo a passo e marque o que já estudou.', ['chart', 'star', 'steth', 'brain'], '#dcf3ff', 'var(--sky)')}
    ${gridHTML(tr, '<b>As primeiras trilhas estão sendo montadas!</b><br>Em breve: roteiros por semana para provas, internato e residência.')}</div>`;
  reveal(app);
};

PAG.novidades = async () => {
  const items = await catalogo(); setTint('');
  const grupo = t => { const dias = Math.floor((Date.now() - new Date(t)) / 864e5); return dias < 1 ? 'Hoje' : dias < 2 ? 'Ontem' : dias < 7 ? 'Nesta semana' : dias < 31 ? 'Neste mês' : new Date(t).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }); };
  const gs = []; items.slice(0, 60).forEach(i => { const g = grupo(i.updated_at || i.created_at); let x = gs.find(y => y[0] === g); if (!x) gs.push(x = [g, []]); x[1].push(i); });
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Novidades']])}
    ${cabeca('✨ novidades', 'O que chegou no acervo', 'Os materiais mais recentes, do mais novo para o mais antigo.', ['sparkle', 'star', 'flower', 'chat'], '#fff1b8', 'var(--sun)')}
    ${gs.length ? gs.map(([g, l]) => `<h2 class="sec tl">${esc(g[0].toUpperCase() + g.slice(1))}</h2>${gridHTML(l)}`).join('') : gridHTML([], '<b>Os primeiros materiais estão chegando!</b>')}</div>`;
  reveal(app);
};

PAG.eu = async () => {
  if (!S.user) { app.innerHTML = precisaLogin('Minha área'); return; }
  const items = await catalogo(), D = EU.dados(); setTint('#efe7ff');
  const favs = items.filter(i => EU.fav(i.id)), feitos = items.filter(i => EU.est(i.id));
  const qs = Object.values(D.q), qok = qs.filter(x => x.ok).length;
  const pend = EU.pendentes().length, n = EU.sequencia();
  const porDisc = {}; items.forEach(i => { if (!i.category) return; const x = porDisc[i.category] ||= { t: 0, f: 0 }; x.t++; if (EU.est(i.id)) x.f++; });
  const qDisc = {}; qs.forEach(x => { const k = x.c || 'Sem matéria'; const y = qDisc[k] ||= { t: 0, ok: 0 }; y.t++; if (x.ok) y.ok++; });
  const nome = primeiro(S.profile?.nome);
  app.innerHTML = `<div class="wrap page eupage">${migalha([['Início', '#'], ['Minha área']])}
    <div class="euhead enter"><div><span class="ah-kick">⭐ minha área</span><h1>${nome ? 'E aí, ' + esc(nome) + '!' : 'Seu painel de estudos'}</h1>
      <p>${n ? `Você está há <b>${n} ${n === 1 ? 'dia' : 'dias'}</b> estudando sem parar. Não quebra a sequência! 🔥` : 'Estude hoje para começar sua sequência de dias. 🔥'}</p>
      <div class="semana">${EU.semana().map(x => `<span class="${x.on ? 'on' : ''}" title="${x.x}">${new Date(x.x + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'narrow' })}</span>`).join('')}</div></div>
      <div class="eufogo"><span>🔥</span><b>${n}</b><small>${n === 1 ? 'dia' : 'dias'}</small></div></div>
    <div class="eustats"><a href="#eu-feitos"><b>${feitos.length}</b>estudados</a><a href="#eu-favs"><b>${favs.length}</b>favoritos</a><a href="#questoes"><b>${qs.length}</b>questões feitas</a><a href="#questoes"><b>${qs.length ? pct(qok, qs.length) + '%' : '–'}</b>de acerto</a><a href="#revisao" class="${pend ? 'tem' : ''}"><b>${pend}</b>para revisar hoje</a></div>
    ${euExtras(items)}
    ${D.ult ? `<h2 class="sec">Continuar de onde parou</h2><a class="contcard" href="#m-${esc(D.ult.id)}" style="--cc:${corDe(D.ult.category)}"><span class="cstk">${cardSticker(D.ult)}</span><div><small>${esc((KIND[D.ult.kind] || KIND.resumo)[0])} · ${esc(catLabel(D.ult.category))}</small><b>${esc(D.ult.title)}</b></div><i>→</i></a>` : ''}
    <h2 class="sec" id="eu-favs">♥ Meus favoritos</h2>${gridHTML(favs, 'Toque em <b>♡ Favoritar</b> dentro de um material para montar sua lista da véspera da prova.')}
    <h2 class="sec">📈 Progresso por matéria</h2>
    ${(() => { const l = Object.entries(porDisc).filter(([, x]) => x.f).sort((x, y) => pct(y[1].f, y[1].t) - pct(x[1].f, x[1].t));
      return l.length ? `<div class="progs">${l.map(([c, x]) => `<a class="prog" href="${rotaCat(c)}"><span class="cmini">${cardSticker({ id: c, category: c })}</span><b>${esc(catLabel(c))} <em>${esc(splitCat(c)[0].replace('Ciclo ', ''))}</em></b><small>${x.f}/${x.t}</small>${barra(pct(x.f, x.t), areaColor(splitCat(c)[0]))}</a>`).join('')}</div>` : '<div class="empty">Seu progresso por matéria aparece aqui conforme você marca materiais como estudados.</div>'; })()}
    <h2 class="sec">🎯 Desempenho em questões</h2>
    ${Object.keys(qDisc).length ? `<div class="progs">${Object.entries(qDisc).sort((x, y) => pct(x[1].ok, x[1].t) - pct(y[1].ok, y[1].t)).map(([c, x]) => { const p = pct(x.ok, x.t); return `<div class="prog"><b>${esc(catLabel(c))} <em>${esc(splitCat(c)[0].replace('Ciclo ', ''))}</em></b><small>${x.ok}/${x.t} · ${p}%</small>${barra(p, p >= 70 ? '#7bd389' : p >= 50 ? 'var(--sun)' : '#ff8a7a')}</div>`; }).join('')}</div><p class="dica-p">As matérias com menor acerto aparecem primeiro: é por elas que vale começar a revisão.</p>` : `<div class="empty">Responda questões para ver onde você vai bem e onde precisa reforçar. <br><br><a class="btn pri" href="#questoes">Ir para as questões</a></div>`}
    <h2 class="sec" id="eu-feitos">✓ Já estudados</h2>${gridHTML(feitos, 'Use <b>✓ Marcar como estudado</b> no fim de cada material.')}
    <a class="appcta" href="#app"><span>📲</span><div><b>Instale o ${esc(C.siteName || 'site')} no celular</b><small>Abre como aplicativo, direto da tela inicial.</small></div><i>→</i></a></div>`;
  reveal(app); bindEuExtras();
};

// ───────── revisão espaçada ─────────
PAG.revisao = async cat => {
  if (!S.user) { app.innerHTML = precisaLogin('Revisão'); return; }
  setTint('#efe7ff');
  const items = await catalogo(), mats = items.filter(i => i.kind === 'flashcards' && (!cat || i.category === cat));
  const ids = new Set(mats.map(i => String(i.id)));
  const pend = EU.pendentes(m => ids.has(String(m)));
  const base = [['Início', '#'], ['Revisão', cat ? '#revisao' : '']]; if (cat) base.push([catLabel(cat)]);
  app.innerHTML = `<div class="wrap page">${migalha(base)}
    ${cabeca('🧠 revisão espaçada', cat ? 'Revisão de ' + esc(catLabel(cat)) : 'Revisões de hoje', 'Cada cartão volta no momento certo: errou, revê hoje; acertou, volta em 1, 3, 7, 15, 30 e 60 dias.', ['brain', 'star', 'sparkle', 'chart'], '#efe7ff', 'var(--lilac)')}
    <div id="rev"><p>Carregando seus cartões…</p></div></div>`;
  const box = $('#rev');
  const lista = mats.length ? `<h2 class="sec">Decks de flashcards${cat ? '' : ' do acervo'}</h2>${gridHTML(mats)}` : '';
  if (!pend.length) {
    const prox = Object.values(EU.dados().srs).filter(v => ids.has(String(v.m))).map(v => v.due).sort()[0];
    box.innerHTML = `<div class="empty"><span class="em-ico">${STK.star}</span><b>${Object.keys(EU.dados().srs).length ? 'Tudo em dia! ✅' : 'Nenhum cartão na sua revisão ainda.'}</b><br>${prox ? `Próxima revisão: <b>${new Date(prox + 'T12:00').toLocaleDateString('pt-BR')}</b>.` : 'Abra um deck de flashcards e responda <b>Errei</b> ou <b>Acertei</b>: os cartões entram aqui automaticamente.'}</div>${lista}`;
    reveal(box); return;
  }
  const porMat = {}; pend.forEach(([k, v]) => (porMat[v.m] ||= new Set()).add(k));
  const cards = [];
  for (const mid of Object.keys(porMat)) {
    const m = await api.material(mid).catch(() => null); if (!m || !m.body) continue;
    parseCards(m.body).forEach(c => { if (porMat[mid].has(EU.srsKey(m.id, c))) cards.push({ ...c, tema: c.tema || m.title, _m: m.id }); });
  }
  if (!cards.length) { box.innerHTML = `<div class="empty">Os cartões pendentes foram alterados ou removidos pelo autor. ✅</div>${lista}`; return; }
  box.innerHTML = `<p class="dica-p"><b>${cards.length}</b> ${cards.length === 1 ? 'cartão' : 'cartões'} para hoje, de ${Object.keys(porMat).length} ${Object.keys(porMat).length === 1 ? 'deck' : 'decks'}.</p><div id="deck"></div>`;
  deck($('#deck'), cards, 'rev_tmp', (c, v) => EU.srsMarca(c._m, c, v));
};

// ───────── banco de questões ─────────
// Formato: "1. Enunciado" / "a) alternativa" / "*c) correta" (ou "Gabarito: C") / "> comentário" / "# Tema"
function parseQuestoes(txt) {
  const out = []; let tema = '', q = null, campo = '';
  const fecha = () => { if (q && q.en.trim() && q.alts.length >= 2) { if (q.gab != null) q.alts.forEach((a, i) => a.ok = i === q.gab); if (q.alts.some(a => a.ok)) out.push(q); } q = null; };
  String(txt || '').split(/\r?\n/).forEach(l => {
    let m;
    if ((m = l.match(/^\s*#{1,3}\s+(.+)/))) { fecha(); tema = m[1].trim(); return; }
    if ((m = l.match(/^\s*(?:\d+\s*[.)-]|Q\d+[.:)-]?)\s+(.+)/i))) { fecha(); q = { tema, en: m[1], alts: [], com: '', gab: null }; campo = 'en'; return; }
    if (!q) return;
    if ((m = l.match(/^\s*(\*)?\s*\(?([a-eA-E])[).]\s+(.+)/)) && campo !== 'com') { q.alts.push({ t: m[3].trim(), ok: !!m[1] }); campo = 'alt'; return; }
    if ((m = l.match(/^\s*gabarito\s*:?\s*\(?([a-eA-E])\)?/i))) { q.gab = 'abcde'.indexOf(m[1].toLowerCase()); return; }
    if ((m = l.match(/^\s*>\s?(.*)/))) { q.com += (q.com ? '\n' : '') + m[1]; campo = 'com'; return; }
    if (!l.trim()) { if (campo === 'en') q.en += '\n'; return; }
    if (campo === 'en') q.en += '\n' + l; else if (campo === 'com') q.com += '\n' + l; else if (campo === 'alt' && q.alts.length) q.alts[q.alts.length - 1].t += ' ' + l.trim();
  });
  fecha(); return out;
}
window.parseQuestoes = parseQuestoes;

function quiz(el, qs, opt = {}) {
  if (!el) return;
  if (!qs.length) { el.innerHTML = '<div class="empty">Nenhuma questão por aqui ainda.</div>'; return; }
  const sim = !!opt.simulado; let pos = 0, resp = {}, t0 = Date.now(), tick = 0;
  const L = 'ABCDE';
  const fimQ = () => {
    clearInterval(tick);
    const ok = qs.filter((q, i) => resp[i] != null && q.alts[resp[i]].ok).length;
    const temas = {}; qs.forEach((q, i) => { const k = q.tema || q._cat || 'Geral'; const x = temas[k] ||= { t: 0, ok: 0 }; x.t++; if (resp[i] != null && q.alts[resp[i]].ok) x.ok++; });
    const p = pct(ok, qs.length); SND(p >= 70 ? 'success' : 'pop'); if (p >= 80) confete(70);
    const erradas = qs.map((q, i) => i).filter(i => resp[i] == null || !qs[i].alts[resp[i]].ok);
    el.innerHTML = `<div class="qz-fim"><span class="dk-emoji">${p >= 80 ? '🏆' : p >= 60 ? '🔥' : '💪'}</span><h3>Você acertou ${ok} de ${qs.length} (${p}%)</h3>
      ${sim ? `<p>Tempo: <b>${Math.round((Date.now() - t0) / 60000)} min</b></p>` : ''}
      <div class="progs">${Object.entries(temas).map(([k, x]) => `<div class="prog"><b>${esc(k)}</b><small>${x.ok}/${x.t}</small>${barra(pct(x.ok, x.t), pct(x.ok, x.t) >= 70 ? '#7bd389' : '#ff8a7a')}</div>`).join('')}</div>
      <div class="dk-fbt">${erradas.length ? `<button class="btn pri" type="button" id="qzre">Refazer as ${erradas.length} que errei</button>` : ''}<button class="btn" type="button" id="qzag">Refazer tudo</button></div>
      ${sim ? `<h3 class="sec">Gabarito comentado</h3>${qs.map((q, i) => cartao(q, i, true)).join('')}` : ''}</div>`;
    el.querySelector('#qzre')?.addEventListener('click', () => quiz(el, erradas.map(i => qs[i]), opt));
    el.querySelector('#qzag').addEventListener('click', () => quiz(el, qs, opt));
    if (opt.onFim) opt.onFim(ok, qs.length);
  };
  const cartao = (q, i, revela) => { const r = resp[i];
    return `<div class="qz-q ${revela ? 'rev' : ''}"><div class="qz-top">${q.tema ? `<span class="fc-tema">${esc(q.tema)}</span>` : ''}${q._cat ? `<span class="fc-tema">${esc(catLabel(q._cat))}</span>` : ''}<b>Questão ${i + 1}${revela ? '' : ' de ' + qs.length}</b></div>
      <div class="prose qz-en">${md(q.en)}</div>
      <div class="qz-alts">${q.alts.map((a, j) => `<button type="button" class="qz-a ${revela ? (a.ok ? 'certa' : j === r ? 'errada' : '') : (j === r ? 'marcada' : '')}" data-j="${j}" ${revela ? 'disabled' : ''}><span>${L[j]}</span><div>${md(a.t)}</div></button>`).join('')}</div>
      ${revela && q.com ? `<div class="qz-com"><b>💬 Comentário</b><div class="prose">${md(q.com)}</div></div>` : ''}</div>`; };
  const registra = i => { const q = qs[i]; if (resp[i] == null || !opt.mid && !q._m) return;
    EU.responde((q._m || opt.mid) + '#' + hashTxt(q.en), q.alts[resp[i]].ok, q._m || opt.mid, q._cat || opt.cat); };
  const mostra = () => {
    if (pos >= qs.length) return fimQ();
    const revelada = !sim && resp[pos] != null;
    el.innerHTML = `<div class="qz">${sim ? `<div class="qz-sim"><span>⏱️ <b id="qzt">0:00</b></span><span>${Object.keys(resp).length}/${qs.length} respondidas</span><button class="btn sm dark" type="button" id="qzent">Entregar</button></div>` : ''}
      <div class="dk-bar"><i style="transform:scaleX(${pos / qs.length})"></i></div>
      ${cartao(qs[pos], pos, revelada)}
      <div class="qz-nav"><button class="btn sm" type="button" id="qzp" ${pos ? '' : 'disabled'}>← Anterior</button>${sim || revelada ? `<button class="btn ${pos === qs.length - 1 ? 'pri' : ''}" type="button" id="qzn">${pos === qs.length - 1 ? (sim ? 'Revisar e entregar' : 'Ver resultado') : 'Próxima →'}</button>` : '<span class="qz-dica">Escolha uma alternativa</span>'}</div>
      ${sim ? `<div class="qz-mapa">${qs.map((_, i) => `<button type="button" data-i="${i}" class="${resp[i] != null ? 'ok' : ''} ${i === pos ? 'at' : ''}">${i + 1}</button>`).join('')}</div>` : ''}</div>`;
    el.querySelectorAll('.qz-a:not([disabled])').forEach(b => b.onclick = () => {
      resp[pos] = +b.dataset.j;
      if (sim) { SND('click'); mostra(); return; }
      registra(pos); SND(qs[pos].alts[resp[pos]].ok ? 'success' : 'error'); if (opt.onResp) opt.onResp(qs[pos].alts[resp[pos]].ok); mostra();
      el.querySelector('.qz-com, .qz-nav')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    el.querySelector('#qzp').onclick = () => { pos--; mostra(); };
    const nx = el.querySelector('#qzn'); if (nx) nx.onclick = () => { if (sim && pos === qs.length - 1) return entrega(); pos++; mostra(); };
    el.querySelectorAll('.qz-mapa button').forEach(b => b.onclick = () => { pos = +b.dataset.i; mostra(); });
    el.querySelector('#qzent')?.addEventListener('click', entrega);
    if (sim) atualizaT();
  };
  const atualizaT = () => { const s = Math.floor((Date.now() - t0) / 1000), x = el.querySelector('#qzt'); if (x) x.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const entrega = () => { const falta = qs.length - Object.keys(resp).length; if (falta && !confirm(`Faltam ${falta} questões sem resposta. Entregar mesmo assim?`)) return; qs.forEach((_, i) => registra(i)); pos = qs.length; fimQ(); };
  if (sim) tick = setInterval(() => { if (!el.isConnected) return clearInterval(tick); atualizaT(); }, 1000);
  mostra();
}
window.quiz = quiz;

PAG.questoes = async () => {
  const items = await catalogo(), ql = items.filter(i => i.kind === 'questoes'); setTint('#fff1d6');
  const qs = Object.values(EU.dados().q), ok = qs.filter(x => x.ok).length;
  const porArea = {}; ql.forEach(i => (porArea[splitCat(i.category)[0] || 'Outras'] ||= []).push(i));
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Questões']])}
    ${cabeca('✍️ banco de questões', 'Treine como na prova', 'Gabarito comentado, simulado cronometrado e estatística de acertos por matéria.', ['chart', 'brain', 'star', 'pill'], '#fff1d6', 'var(--pink)')}
    ${S.user && qs.length ? `<div class="eustats"><span><b>${qs.length}</b>respondidas</span><span><b>${pct(ok, qs.length)}%</b>de acerto</span><a href="#eu"><b>📈</b>ver por matéria</a></div>` : ''}
    ${ql.length ? `<div class="simcta"><div><b>🎲 Simulado misto</b><small>Até 20 questões sorteadas de todo o banco, com cronômetro e gabarito comentado no final.</small></div><a class="btn pri" href="#simulado">Começar simulado</a></div>` : ''}
    ${ql.length ? Object.entries(porArea).map(([a, l]) => `<h2 class="sec">${esc(a)}</h2>${gridHTML(l)}`).join('') : gridHTML([], '<b>O banco de questões está sendo montado!</b><br>Em breve: questões comentadas por matéria e simulados.')}</div>`;
  reveal(app);
};

PAG.simulado = async cat => {
  if (!S.user) { app.innerHTML = precisaLogin('Simulado'); return; }
  if (!(S.member || S.admin)) { app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Questões', '#questoes'], ['Simulado']])}${paywall()}</div>`; return; }
  setTint('#fff1d6');
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Questões', '#questoes'], [cat ? 'Treino: ' + catLabel(cat) : 'Simulado']])}<h1 class="pgt">${cat ? '✍️ Treino de ' + esc(catLabel(cat)) : '🎲 Simulado misto'}</h1><div id="qz"><p>Sorteando questões…</p></div></div>`;
  const mats = (await catalogo()).filter(i => i.kind === 'questoes' && (!cat || i.category === cat));
  let todas = [];
  for (const i of mats) { const m = await api.material(i.id).catch(() => null); if (m && m.body) todas = todas.concat(parseQuestoes(m.body).map(q => ({ ...q, _m: m.id, _cat: m.category }))); }
  for (let i = todas.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [todas[i], todas[j]] = [todas[j], todas[i]]; }
  quiz($('#qz'), todas.slice(0, 20), { simulado: !cat, onFim: () => { if (!cat) EU.setX('simok', { v: 1 }); } });
};

// ───────── trilha (lista de materiais com checklist) ─────────
function trilhaView(el, body, items) {
  const porId = Object.fromEntries(items.map(i => [String(i.id), i]));
  const secs = []; let cur = { t: '', l: [] }; secs.push(cur);
  String(body || '').split(/\r?\n/).forEach(l => { let m;
    if ((m = l.match(/^\s*#{1,3}\s+(.+)/))) { cur = { t: m[1].trim(), l: [] }; secs.push(cur); return; }
    if ((m = l.match(/@([0-9a-zA-Z-]{2,36})/)) && porId[m[1]]) { cur.l.push(porId[m[1]]); return; }
    if (l.trim() && !/@/.test(l)) cur.l.push({ nota: l.replace(/^\s*[-*]\s*/, '') });
  });
  const todos = secs.flatMap(s => s.l.filter(x => x.id)), f = todos.filter(x => EU.est(x.id)).length;
  el.innerHTML = `<div class="trilha"><div class="mprog"><small>Você concluiu <b>${f}</b> de <b>${todos.length}</b> etapas</small>${barra(pct(f, todos.length), 'var(--sky)')}</div>
    ${secs.filter(s => s.l.length).map(s => `${s.t ? `<h3 class="tr-sec">${esc(s.t)}</h3>` : ''}<ol class="tr-l">${s.l.map(x => x.id
      ? `<li class="${EU.est(x.id) ? 'ok' : ''}"><button type="button" class="tr-ck" data-id="${esc(x.id)}" aria-label="Marcar como estudado">${EU.est(x.id) ? '✓' : ''}</button><a href="#m-${esc(x.id)}"><small>${esc((KIND[x.kind] || KIND.resumo)[0])} · ${esc(catLabel(x.category))}</small><b>${esc(x.title)}</b></a></li>`
      : `<li class="nota">${md(x.nota)}</li>`).join('')}</ol>`).join('')}</div>`;
  el.querySelectorAll('.tr-ck').forEach(b => b.onclick = () => { const id = b.dataset.id, on = !EU.est(id); EU.setEst(id, on); SND(on ? 'pop' : 'click'); trilhaView(el, body, items); if (on && todos.every(x => EU.est(x.id))) { EU.setX('trilhaok', { v: 1 }); confete(90); SND('success'); toast('<div><b>Trilha concluída! 🏆</b><small>Mandou bem demais.</small></div>'); } });
}
window.trilhaView = trilhaView;

// ───────── ações dentro do material ─────────
function acoesMaterial(m) {
  if (!m || !S.user) return '';
  return `<div class="macoes"><button type="button" class="btn ${EU.fav(m.id) ? 'on' : ''}" id="afav">${EU.fav(m.id) ? '♥ Favorito' : '♡ Favoritar'}</button>
    <button type="button" class="btn ${EU.est(m.id) ? 'pri' : ''}" id="aest">${EU.est(m.id) ? '✓ Estudado' : '○ Marcar como estudado'}</button>
    <button type="button" class="btn" id="aimp">🖨️ Imprimir / PDF</button><button type="button" class="btn ghost" id="arep">🚩 Reportar erro</button></div>${notasHTML(m)}`;
}
function bindAcoes(m) {
  if (!m || !S.user) return; EU.abriu(m);
  const f = $('#afav'), e = $('#aest');
  bindExtrasAcoes(m);
  f && (f.onclick = () => { const on = !EU.fav(m.id); EU.setFav(m.id, on); SND(on ? 'pop' : 'click'); f.classList.toggle('on', on); f.textContent = on ? '♥ Favorito' : '♡ Favoritar'; if (on) toast('<div><b>Salvo nos favoritos ♥</b><small>Veja em Minha área.</small></div>'); });
  e && (e.onclick = () => { const on = !EU.est(m.id); EU.setEst(m.id, on); SND(on ? 'success' : 'click'); e.classList.toggle('pri', on); e.textContent = on ? '✓ Estudado' : '○ Marcar como estudado'; if (on) { confete(30); toast(`<div><b>Mais um! 🔥 ${EU.sequencia()} ${EU.sequencia() === 1 ? 'dia seguido' : 'dias seguidos'}</b><small>Seu progresso foi salvo.</small></div>`); } });
}
window.acoesMaterial = acoesMaterial; window.bindAcoes = bindAcoes;

// ───────── plantão: escores (uso educacional) ─────────
const CALCS = [
  { id: 'glasgow', t: 'Escala de Coma de Glasgow', s: 'Nível de consciência', itens: [
    { n: 'Abertura ocular', r: [[4, 'Espontânea'], [3, 'Ao som / à voz'], [2, 'À pressão (dor)'], [1, 'Nenhuma']] },
    { n: 'Resposta verbal', r: [[5, 'Orientada'], [4, 'Confusa'], [3, 'Palavras'], [2, 'Sons'], [1, 'Nenhuma']] },
    { n: 'Resposta motora', r: [[6, 'Obedece comandos'], [5, 'Localiza estímulo'], [4, 'Flexão normal (retirada)'], [3, 'Flexão anormal'], [2, 'Extensão'], [1, 'Nenhuma']] },
    { n: 'Reatividade pupilar (opcional: ECG-P)', r: [[0, 'Ambas reagem'], [-1, 'Uma não reage'], [-2, 'Nenhuma reage']], opc: true }],
    res: v => v >= 13 ? 'Leve (13–15)' : v >= 9 ? 'Moderado (9–12)' : 'Grave (≤ 8): avaliar proteção de via aérea',
    nota: 'Some os três componentes (3 a 15). Na versão ECG-P, subtrai-se a reatividade pupilar (resultado de 1 a 15).' },
  { id: 'curb', t: 'CURB-65', s: 'Gravidade da pneumonia comunitária', chk: [['Confusão mental (nova)', 1], ['Ureia > 7 mmol/L (≈ 42 mg/dL)', 1], ['Frequência respiratória ≥ 30 irpm', 1], ['PAS < 90 ou PAD ≤ 60 mmHg', 1], ['Idade ≥ 65 anos', 1]],
    res: v => v <= 1 ? 'Baixo risco: considerar tratamento ambulatorial' : v === 2 ? 'Risco intermediário: considerar internação' : 'Alto risco: internação; 4–5, avaliar UTI',
    nota: 'Cada critério vale 1 ponto (0 a 5).' },
  { id: 'wells', t: 'Wells para TEP', s: 'Probabilidade clínica de embolia pulmonar', chk: [['Sinais clínicos de TVP', 3], ['TEP é o diagnóstico mais provável', 3], ['FC > 100 bpm', 1.5], ['Imobilização ≥ 3 dias ou cirurgia nas últimas 4 semanas', 1.5], ['TVP ou TEP prévios', 1.5], ['Hemoptise', 1], ['Câncer ativo', 1]],
    res: v => (v > 4 ? 'TEP provável (> 4)' : 'TEP improvável (≤ 4)') + ' · três níveis: ' + (v > 6 ? 'alta' : v >= 2 ? 'intermediária' : 'baixa'),
    nota: 'Modelo de dois níveis (≤ 4 / > 4) e de três níveis (< 2 baixa, 2–6 intermediária, > 6 alta).' },
  { id: 'cha', t: 'CHA₂DS₂-VASc', s: 'Risco de AVC na fibrilação atrial', chk: [['Insuficiência cardíaca / disfunção de VE', 1], ['Hipertensão', 1], ['Idade ≥ 75 anos', 2], ['Diabetes', 1], ['AVC, AIT ou tromboembolismo prévio', 2], ['Doença vascular (IAM, DAP, placa aórtica)', 1], ['Idade 65–74 anos', 1], ['Sexo feminino', 1]],
    res: v => `Escore ${v}: conferir a indicação de anticoagulação na diretriz vigente`,
    nota: 'Diretrizes mais recentes (como a europeia de 2024) passaram a usar o CHA₂DS₂-VA, sem o critério de sexo. Confira a recomendação atual.' }
];
PAG.plantao = async () => {
  const items = await catalogo(); setTint('#ffe9d6');
  const pl = items.filter(i => /urgenc|emergenc|intensiv|plantao|trauma|toxicolog|terapia intensiva/.test(norm(i.category)));
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Plantão']])}
    ${cabeca('🚑 plantão', 'Kit de plantão', 'Escores clássicos para estudar e treinar o raciocínio, e os materiais de urgência do acervo.', ['syringe', 'heart', 'thermo', 'bandaid', 'mask'], '#ffe9d6', 'var(--sun)')}
    <aside class="aviso">⚕️ Ferramentas exclusivamente educacionais, para estudo e treino. Não substituem o julgamento clínico, os protocolos da instituição nem a diretriz vigente. Confira sempre os critérios e pontos de corte na fonte oficial.</aside>
    <div class="calcs">${CALCS.map(c => `<details class="calc" ${c.id === 'glasgow' ? 'open' : ''}><summary><b>${esc(c.t)}</b><small>${esc(c.s)}</small><span class="cres" id="r-${c.id}"></span></summary><form data-c="${c.id}">
      ${c.itens ? c.itens.map((it, n) => `<fieldset><legend>${esc(it.n)}</legend>${it.r.map(([v, t], j) => `<label><input type="radio" name="${c.id}${n}" value="${v}" ${(!it.opc && j === 0) || (it.opc && v === 0) ? 'checked' : ''}> <span>${esc(t)}</span><em>${v > 0 ? v : v < 0 ? v : ''}</em></label>`).join('')}</fieldset>`).join('')
        : c.chk.map(([t, v], n) => `<label class="ck"><input type="checkbox" name="${c.id}${n}" value="${v}"> <span>${esc(t)}</span><em>+${String(v).replace('.', ',')}</em></label>`).join('')}
      <div class="cout" id="o-${c.id}"></div><p class="cnota">${esc(c.nota)}</p></form></details>`).join('')}</div>
    <h2 class="sec">Materiais de urgência e emergência</h2>${gridHTML(pl, 'Os materiais de Urgência, Emergência e Medicina Intensiva aparecem aqui.')}</div>`;
  app.querySelectorAll('.calc form').forEach(f => { const c = CALCS.find(x => x.id === f.dataset.c);
    const calc = () => { let v = 0; f.querySelectorAll('input:checked').forEach(i => v += +i.value); v = Math.round(v * 10) / 10;
      const txt = `<b>${String(v).replace('.', ',')} pontos</b> · ${esc(c.res(v))}`; f.querySelector('.cout').innerHTML = txt; $('#r-' + c.id).textContent = String(v).replace('.', ','); };
    f.addEventListener('change', () => { SND('click'); calc(); }); calc(); });
  reveal(app);
};

// ───────── instalar como aplicativo ─────────
let pedidoInstalar = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedidoInstalar = e; });
PAG.app = async () => {
  setTint('#efffcc');
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), inst = matchMedia('(display-mode: standalone)').matches;
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Instalar app']])}
    ${cabeca('📲 aplicativo', `${esc(C.siteName || 'Site')} no seu celular`, 'Instale grátis: abre direto da tela inicial, em tela cheia, como um app.', ['sparkle', 'heart', 'star', 'brain'], '#efffcc', 'var(--lime)')}
    ${inst ? '<div class="msg">✅ Você já está usando o app instalado.</div>' : ''}
    <div class="passos">
      <div class="passo ${ios ? 'dest' : ''}"><b>iPhone / iPad (Safari)</b><ol><li>Abra o site no <b>Safari</b>.</li><li>Toque em <b>Compartilhar</b> (quadrado com seta ↑).</li><li>Escolha <b>Adicionar à Tela de Início</b> → <b>Adicionar</b>.</li></ol></div>
      <div class="passo ${!ios ? 'dest' : ''}"><b>Android (Chrome)</b><ol><li>Toque no botão abaixo, ou no menu <b>⋮</b> → <b>Instalar app</b>.</li><li>Confirme em <b>Instalar</b>.</li></ol>
        <button class="btn pri" type="button" id="inst" ${pedidoInstalar ? '' : 'hidden'}>📲 Instalar agora</button></div>
      <div class="passo"><b>Computador (Chrome ou Edge)</b><ol><li>Clique no ícone de instalar na barra de endereço (monitor com seta).</li><li>Confirme em <b>Instalar</b>.</li></ol></div></div></div>`;
  $('#inst')?.addEventListener('click', async () => { if (!pedidoInstalar) return; pedidoInstalar.prompt(); await pedidoInstalar.userChoice.catch(() => { }); pedidoInstalar = null; $('#inst').hidden = true; });
};

window.PAG = PAG;
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
