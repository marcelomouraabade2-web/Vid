// Med por Gen Z — extras: modo escuro, leitura, índice, mascote, conquistas, meta, pomodoro, questão do dia,
// caderno de erros, anotações, grifos, modo prova, busca, glossário, casos clínicos, literatura, vendas e painel de números.
// Carregado depois do paginas.js e ANTES do app.js: só usa o app.js quando as funções são chamadas.

// ───────── mascote (Pulsinho) ─────────
const mascote = (h = 'feliz') => {
  const O = 'stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  const olhos = h === 'dorme' ? `<path d="M40 54q6 5 12 0M68 54q6 5 12 0" fill="none" ${O}/>`
    : h === 'pisca' ? `<circle cx="46" cy="54" r="6.5" fill="#111"/><path d="M68 55q6-6 12 0" fill="none" ${O}/>`
    : `<circle cx="46" cy="54" r="6.5" fill="#111"/><circle cx="74" cy="54" r="6.5" fill="#111"/><circle cx="48.5" cy="51.5" r="2.2" fill="#fff"/><circle cx="76.5" cy="51.5" r="2.2" fill="#fff"/>`;
  const boca = { feliz: `<path d="M49 67q11 11 22 0" fill="none" ${O}/>`, pisca: `<path d="M49 67q11 11 22 0" fill="none" ${O}/>`, uau: '<ellipse cx="60" cy="72" rx="6" ry="8" fill="#111"/>',
    triste: `<path d="M49 75q11-9 22 0" fill="none" ${O}/>`, dorme: `<path d="M54 71h12" fill="none" ${O}/>` }[h] || '';
  return `<svg class="masc" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 104S14 76 14 44a24 24 0 0 1 46-10 24 24 0 0 1 46 10c0 32-46 60-46 60z" fill="#ff5a5f" ${O}/>
    <ellipse cx="35" cy="66" rx="7" ry="4.5" fill="#e5484d" opacity=".55"/><ellipse cx="85" cy="66" rx="7" ry="4.5" fill="#e5484d" opacity=".55"/>${olhos}${boca}
    ${h === 'dorme' ? '<text x="90" y="30" font-size="20" font-weight="800" fill="#111">z</text><text x="103" y="16" font-size="14" font-weight="800" fill="#111">z</text>' : ''}
    ${h === 'uau' ? '<path d="M18 18l6 6M102 18l-6 6M60 6v8" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>' : ''}</svg>`;
};
window.mascote = mascote;

const esqueleto = () => `<div class="wrap page" aria-busy="true"><div class="sk sk-mig"></div><div class="sk sk-hero"></div><div class="grid">${'<div class="sk sk-card"></div>'.repeat(6)}</div></div>`;
const pagina404 = () => { setTint('#eef2f5');
  app.innerHTML = `<div class="wrap page"><div class="p404"><span class="p404m">${mascote('uau')}</span><span class="pill">erro 404</span>
    <h1>Esse link teve uma parada…</h1><p>…mas a gente reanimou! 🫀 A página que você procurou não existe ou mudou de lugar.</p>
    <div class="cta" style="justify-content:center"><a class="btn pri" href="#">Voltar ao início</a><a class="btn" href="#explorar">Explorar matérias</a><a class="btn ghost" href="#busca">🔎 Buscar</a></div></div></div>`; };

// capa das trilhas
const capaTrilha = i => { const [a, d] = splitCat(i.category); const th = temaDe(a, d); const sks = [...new Set([discKey(d), ...(th.sk || [])].filter(Boolean))].slice(0, 3);
  return `<span class="capa" style="--bgc:${th.bg || '#dcf3ff'}"><em>🗺️ trilha</em>${sks.map(k => `<i>${STK[k]}</i>`).join('')}</span>`; };

// ───────── modo escuro ─────────
const temaAtual = () => document.documentElement.dataset.tema === 'escuro' ? 'escuro' : 'claro';
function alternarTema() {
  const novo = temaAtual() === 'escuro' ? 'claro' : 'escuro';
  document.documentElement.dataset.tema = novo === 'escuro' ? 'escuro' : '';
  try { localStorage.setItem('mpgz_tema', novo); } catch { }
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', novo === 'escuro' ? '#141318' : '#c8ff3d');
  const b = document.getElementById('tema'); if (b) { b.textContent = novo === 'escuro' ? '☀️' : '🌙'; b.setAttribute('aria-label', novo === 'escuro' ? 'Usar modo claro' : 'Usar modo escuro'); }
  SND('click');
}
const botaoTema = () => `<button class="sndbtn" id="tema" type="button" aria-label="${temaAtual() === 'escuro' ? 'Usar modo claro' : 'Usar modo escuro'}" title="Modo escuro">${temaAtual() === 'escuro' ? '☀️' : '🌙'}</button>`;
if (temaAtual() === 'escuro') document.querySelector('meta[name=theme-color]')?.setAttribute('content', '#141318');

// ───────── indicação: guarda o código de quem indicou ─────────
try { const ref = new URLSearchParams(location.search).get('ref'); if (ref && /^[\w-]{4,40}$/.test(ref)) localStorage.setItem('mpgz_ref', ref); } catch { }
const codigoIndicacao = () => S.user ? String(S.user.id || '').replace(/-/g, '').slice(0, 8) : '';
const linkIndicacao = () => `${location.origin}${location.pathname}?ref=${codigoIndicacao()}`;

// ───────── conquistas ─────────
const temX = p => Object.entries(EU.dados().x || {}).some(([k, v]) => k.startsWith(p) && !v.apagado);
const somaCont = k => Object.entries(EU.dados().x || {}).filter(([c]) => c.startsWith('cont:')).reduce((s, [, v]) => s + (v[k] || 0), 0);
const CONQ = [
  ['primeiro', '🌱', 'Primeiro passo', 'Marcou o primeiro material como estudado', D => Object.values(D.est).filter(v => v.on).length >= 1],
  ['seq3', '🔥', 'Pegando fogo', '3 dias seguidos de estudo', () => EU.sequencia() >= 3],
  ['seq7', '🔥', 'Semana completa', '7 dias seguidos de estudo', () => EU.sequencia() >= 7],
  ['seq30', '🌋', 'Imparável', '30 dias seguidos de estudo', () => EU.sequencia() >= 30],
  ['est10', '📚', 'Rato de biblioteca', '10 materiais estudados', D => Object.values(D.est).filter(v => v.on).length >= 10],
  ['est50', '🎓', 'Meio caminho andado', '50 materiais estudados', D => Object.values(D.est).filter(v => v.on).length >= 50],
  ['q10', '✍️', 'Aquecendo', '10 questões respondidas', D => Object.keys(D.q).length >= 10],
  ['q100', '💯', 'Centenário', '100 questões respondidas', D => Object.keys(D.q).length >= 100],
  ['q500', '🏹', 'Atirador de elite', '500 questões respondidas', D => Object.keys(D.q).length >= 500],
  ['acerto', '🎯', 'Mira certeira', '80% de acerto em 20 questões ou mais', D => { const q = Object.values(D.q); return q.length >= 20 && q.filter(x => x.ok).length / q.length >= .8; }],
  ['fc50', '🧠', 'Memória de elefante', '50 revisões de flashcards', () => somaCont('fc') >= 50],
  ['fc300', '🐘', 'Memória de aço', '300 revisões de flashcards', () => somaCont('fc') >= 300],
  ['fav5', '♥', 'Colecionador', '5 materiais nos favoritos', D => Object.values(D.fav).filter(v => v.on).length >= 5],
  ['nota', '📝', 'Anotador', 'Escreveu a primeira anotação', () => temX('nota:')],
  ['grifo', '🖍️', 'Marca-texto', 'Fez o primeiro grifo num resumo', () => temX('grifo:')],
  ['trilha', '🗺️', 'Trilheiro', 'Concluiu uma trilha inteira', () => temX('trilhaok')],
  ['caso', '🩺', 'Plantonista', 'Chegou ao fim de um caso clínico', () => temX('casook')],
  ['simul', '⏱️', 'Simulado entregue', 'Terminou um simulado', () => temX('simok')],
  ['zerou', '🏆', 'Matéria zerada', 'Estudou todos os materiais de uma matéria', () => temX('zerou:')],
  ['meta', '🏁', 'Meta batida', 'Bateu a meta do dia', () => temX('metaok:')],
  ['dia', '☀️', 'Bom dia, doutor(a)', 'Respondeu a questão do dia', () => temX('qdia:')],
  ['pomo', '🍅', 'Foco total', 'Completou um pomodoro', () => temX('pomo')],
  ['cedo', '🌅', 'Madrugador', 'Estudou antes das 7h', () => temX('cedo')],
  ['coruja', '🦉', 'Coruja', 'Estudou depois das 23h', () => temX('coruja')]
];
const metaDe = () => { const m = EU.x('meta'); return { fc: m && !m.apagado ? m.fc : 20, q: m && !m.apagado ? m.q : 10 }; };
const hojeCont = () => EU.x('cont:' + hojeStr()) || {};
const metaPct = () => { const m = metaDe(), h = hojeCont(); return Math.min(1, ((Math.min(1, (h.fc || 0) / (m.fc || 1)) + Math.min(1, (h.q || 0) / (m.q || 1))) / 2)); };
let checando = false;
function checaConquistas() {
  if (checando || !S.user) return; checando = true;
  try {
    const D = EU.dados(), novas = [];
    if (metaPct() >= 1 && !EU.x('metaok:' + hojeStr())) { setXorig('metaok:' + hojeStr(), { v: 1 }); setTimeout(() => celebra('Meta de hoje batida! 🏁', 'Você cumpriu a meta de flashcards e questões. Orgulho!', 'pisca', 60), 600); }
    CONQ.forEach(([id, e, t, d, f]) => { if (!EU.x('conq:' + id) && f(D)) { setXorig('conq:' + id, { v: 1 }); novas.push([e, t, d]); } });
    if (novas.length === 1) setTimeout(() => { SND('success'); toast(`<span class="tstk">${mascote('uau')}</span><div><b>Conquista: ${novas[0][0]} ${esc(novas[0][1])}</b><small>${esc(novas[0][2])}</small></div>`, 3600); }, 900);
    else if (novas.length > 1) setTimeout(() => { SND('success'); toast(`<span class="tstk">${mascote('uau')}</span><div><b>${novas.length} conquistas desbloqueadas! 🏅</b><small>Veja em Minha área.</small></div>`, 3600); }, 900);
  } finally { checando = false; }
}
// liga as conquistas às ações do aluno
const setXorig = EU.setX;
['setEst', 'setFav', 'srsMarca', 'responde', 'setX'].forEach(k => { const f = EU[k]; EU[k] = (...a) => { const r = f.apply(EU, a); setTimeout(checaConquistas, 50); return r; }; });
const setEstBase = EU.setEst;
EU.setEst = (id, on) => { setEstBase(id, on); if (on) materiaZerada(id); };
async function materiaZerada(id) {
  const items = await api.catalog().catch(() => []); const i = items.find(x => String(x.id) === String(id)); if (!i || !i.category) return;
  const l = items.filter(x => x.category === i.category && !['trilha', 'glossario'].includes(x.kind));
  if (l.length >= 2 && l.every(x => EU.est(x.id)) && !EU.x('zerou:' + i.category)) { setXorig('zerou:' + i.category, { v: 1 }); setTimeout(() => celebra(`${catLabel(i.category)} zerada! 🏆`, `Você estudou todos os ${l.length} materiais desta matéria.`, 'uau', 160), 700); }
}
function celebra(titulo, sub, humor = 'uau', n = 120) {
  document.querySelector('.celebra')?.remove(); SND('success'); setTimeout(() => SND('brand'), 400); confete(n);
  const d = document.createElement('div'); d.className = 'celebra'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', titulo);
  d.innerHTML = `<div class="celin"><span class="celm">${mascote(humor)}</span><h2>${esc(titulo)}</h2><p>${esc(sub)}</p><button class="btn pri" type="button">Bora! 💚</button></div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
  const fecha = () => { d.classList.remove('in'); setTimeout(() => d.remove(), 350); };
  d.querySelector('button').onclick = fecha; d.onclick = e => { if (e.target === d) fecha(); };
  try { navigator.vibrate?.([20, 60, 20]); } catch { }
}
window.celebra = celebra;

// ───────── meta diária (anel) ─────────
const anel = (p, cor = 'var(--lime)') => `<svg class="anel" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="16" fill="none" stroke="#11111118" stroke-width="6"/><circle cx="21" cy="21" r="16" fill="none" stroke="${cor}" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.max(.1, p * 100)} 100" transform="rotate(-90 21 21)"/></svg>`;
const metaHTML = (editar = false) => { const m = metaDe(), h = hojeCont(), p = metaPct();
  return `<div class="meta"><div class="meta-r">${anel(p, p >= 1 ? '#7bd389' : 'var(--lime)')}<b>${Math.round(p * 100)}%</b></div>
    <div class="meta-t"><small>Meta de hoje ${p >= 1 ? '✅' : ''}</small><span><b>${h.fc || 0}</b>/${m.fc} flashcards</span><span><b>${h.q || 0}</b>/${m.q} questões</span>
    ${editar ? `<details class="metaed"><summary>ajustar meta</summary><form id="metaf"><label>Flashcards por dia<input type="number" id="mfc" min="0" max="500" value="${m.fc}"></label><label>Questões por dia<input type="number" id="mq" min="0" max="300" value="${m.q}"></label><button class="btn sm pri" type="submit">Salvar meta</button></form></details>` : ''}</div></div>`; };

// ───────── pomodoro (modo foco) ─────────
const POMO_K = 'mpgz_pomo';
const pomoEstado = () => { try { return JSON.parse(localStorage.getItem(POMO_K) || 'null'); } catch { return null; } };
function pomoInit() {
  if (document.getElementById('pomo')) return;
  const b = document.createElement('button'); b.id = 'pomo'; b.type = 'button'; b.className = 'pomo'; b.setAttribute('aria-label', 'Modo foco (pomodoro)'); b.innerHTML = '🍅';
  const p = document.createElement('div'); p.id = 'pomop'; p.className = 'pomop'; p.hidden = true;
  document.body.append(b, p);
  const desenha = () => { const s = pomoEstado(); const rest = s ? Math.max(0, Math.round((s.fim - Date.now()) / 1000)) : 0;
    const mmss = `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}`;
    const bh = s ? `🍅 <b>${mmss}</b>` : '🍅'; if (b.innerHTML !== bh) b.innerHTML = bh; b.classList.toggle('on', !!s); b.classList.toggle('pausa', s?.tipo === 'pausa');
    p.innerHTML = `<b>${s ? (s.tipo === 'foco' ? '🎯 Foco' : '☕ Pausa') : '🍅 Modo foco'}</b><div class="pomot">${s ? mmss : '25:00'}</div>
      <p>${s ? (s.tipo === 'foco' ? 'Celular de lado, só você e o resumo.' : 'Levanta, bebe água, alonga.') : 'Estude 25 minutos sem distração, depois descanse 5.'}</p>
      <div class="pomob">${s ? '<button class="btn sm" type="button" data-p="parar">Parar</button>' : '<button class="btn sm pri" type="button" data-p="foco">Começar 25 min</button><button class="btn sm" type="button" data-p="pausa">Pausa 5 min</button>'}</div>`;
    if (s && rest <= 0) termina(s); };
  const termina = s => { localStorage.removeItem(POMO_K); SND('success'); try { navigator.vibrate?.([200, 100, 200]); } catch { }
    if (s.tipo === 'foco') { const n = (EU.x('pomo')?.n || 0) + 1; if (S.user) EU.setX('pomo', { n }); toast(`<span class="tstk">${mascote('pisca')}</span><div><b>Pomodoro concluído! 🍅</b><small>Hora de uma pausa de 5 minutos.</small></div>`, 4000); }
    else toast(`<span class="tstk">${mascote('feliz')}</span><div><b>Pausa encerrada</b><small>Bora para mais um foco?</small></div>`, 3500);
    desenha(); };
  b.onclick = () => { p.hidden = !p.hidden; desenha(); SND('click'); };
  p.addEventListener('click', e => { const x = e.target.closest('[data-p]'); if (!x) return; const t = x.dataset.p;
    if (t === 'parar') localStorage.removeItem(POMO_K); else localStorage.setItem(POMO_K, JSON.stringify({ tipo: t, fim: Date.now() + (t === 'foco' ? 25 : 5) * 60000 }));
    SND('pop'); desenha(); if (t !== 'parar') p.hidden = true; });
  document.addEventListener('click', e => { const cam = e.composedPath(); if (!p.hidden && !cam.includes(p) && !cam.includes(b)) p.hidden = true; });
  setInterval(() => { if (pomoEstado() || !p.hidden) desenha(); }, 1000); desenha();
}

// ───────── modo leitura, tamanho da letra, índice, caixas de destaque ─────────
const leitorHTML = () => `<div class="leitor"><button class="btn sm" type="button" id="lmod">📖 Modo leitura</button><button class="btn sm" type="button" id="lmenos" aria-label="Diminuir letra">A−</button><button class="btn sm" type="button" id="lmais" aria-label="Aumentar letra">A+</button></div>`;
const FSZ = () => { const v = +localStorage.getItem('mpgz_fsz'); return v >= 15 && v <= 24 ? v : 17.5; };
function bindLeitor() {
  const doc = document.querySelector('.doc'); if (!doc || !$('#lmod')) return;
  const aplica = v => { doc.style.setProperty('--fsz', v + 'px'); try { localStorage.setItem('mpgz_fsz', v); } catch { } };
  aplica(FSZ());
  $('#lmenos').onclick = () => { aplica(Math.max(15, FSZ() - 1.5)); SND('click'); };
  $('#lmais').onclick = () => { aplica(Math.min(24, FSZ() + 1.5)); SND('click'); };
  $('#lmod').onclick = () => { document.body.classList.add('leitura'); SND('pop');
    if (!document.querySelector('.sairleitura')) { const x = document.createElement('button'); x.type = 'button'; x.className = 'btn sm dark sairleitura'; x.textContent = '✕ Sair do modo leitura';
      x.onclick = () => { document.querySelectorAll('.enter').forEach(e => e.style.animation = 'none'); document.body.classList.remove('leitura'); x.remove(); }; document.body.appendChild(x); } };
}
function indice(el) {
  const hs = [...el.querySelectorAll('h2, h3')]; if (hs.length < 3) return;
  hs.forEach((h, n) => h.id = 'sec-' + n);
  const nav = document.createElement('details'); nav.className = 'toc'; if (matchMedia('(min-width:900px)').matches) nav.open = true;
  nav.innerHTML = `<summary>📑 Neste material</summary><div>${hs.map((h, n) => `<button type="button" class="${h.tagName === 'H3' ? 'sub' : ''}" data-s="${n}">${esc(h.textContent.replace(/^[\p{Extended_Pictographic}\s]+/u, ''))}</button>`).join('')}</div>`;
  const box = document.createElement('div'); box.className = 'comtoc'; el.before(box); box.append(nav, el);
  nav.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; document.getElementById('sec-' + b.dataset.s)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (!matchMedia('(min-width:900px)').matches) nav.open = false; });
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { nav.querySelectorAll('button').forEach(b => b.classList.toggle('at', b.dataset.s === e.target.id.slice(4))); } }), { rootMargin: '-20% 0px -70% 0px' }); hs.forEach(h => io.observe(h)); }
}
function destaques(el) {
  el.querySelectorAll(':scope > h2').forEach(h => {
    const t = norm(h.textContent);
    const tipo = /pegadinha|cuidado|atencao|erro comum|nao confunda/.test(t) ? 'peg' : /como cai|na prova|cai muito/.test(t) ? 'cai' : /macete|dica/.test(t) ? 'mac' : /referenc|bibliograf/.test(t) ? 'ref' : '';
    if (!tipo) return;
    const nodes = [h]; let n = h.nextElementSibling; while (n && n.tagName !== 'H2') { nodes.push(n); n = n.nextElementSibling; }
    const box = document.createElement('div'); box.className = 'callout ' + tipo; h.before(box); nodes.forEach(x => box.appendChild(x));
  });
  el.querySelectorAll('blockquote').forEach(b => { if (/^\s*💡|macete/i.test(b.textContent)) b.classList.add('macete'); else if (/^\s*⚠️|aten[cç][aã]o|cuidado/i.test(b.textContent)) b.classList.add('alerta'); });
}

// ───────── marca-texto (grifos) ─────────
function aplicaGrifos(el, lista) {
  lista.forEach(txt => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('mark.grifo, .toc') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let n; while ((n = w.nextNode())) { const i = n.nodeValue.indexOf(txt); if (i < 0) continue;
      const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + txt.length); const mk = document.createElement('mark'); mk.className = 'grifo'; mk.dataset.g = txt; r.surroundContents(mk); break; }
  });
}
function bindGrifos(m) {
  const el = $('#leitura'); if (!el || !S.user) return;
  const k = 'grifo:' + m.id; const lista = () => { const x = EU.x(k); return x && !x.apagado ? x.v || [] : []; };
  aplicaGrifos(el, lista());
  const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'grifabt'; bt.textContent = '🖍️ Grifar'; bt.hidden = true; document.body.appendChild(bt);
  const limpa = () => { if (!el.isConnected) { bt.remove(); document.removeEventListener('selectionchange', mostra); } };
  const mostra = () => { limpa(); if (!el.isConnected) return; const s = getSelection(); if (!s.rangeCount || s.isCollapsed) { bt.hidden = true; return; }
    const r = s.getRangeAt(0); if (!el.contains(r.commonAncestorContainer)) { bt.hidden = true; return; }
    const t = s.toString().trim(); if (t.length < 3 || t.length > 400) { bt.hidden = true; return; }
    const rc = r.getBoundingClientRect(); bt.style.left = Math.max(8, Math.min(innerWidth - 120, rc.left + rc.width / 2 - 55)) + 'px'; bt.style.top = Math.max(70, rc.top - 46) + 'px'; bt.hidden = false; };
  document.addEventListener('selectionchange', mostra);
  bt.addEventListener('mousedown', e => e.preventDefault());
  bt.onclick = () => { const s = getSelection(); const t = s.toString().trim(); if (!t) return;
    const antes = el.querySelectorAll('mark.grifo').length; aplicaGrifos(el, [t]);
    if (el.querySelectorAll('mark.grifo').length === antes) { toast('<div><b>Não deu para grifar esse trecho</b><small>Selecione um pedaço dentro do mesmo parágrafo, sem negrito ou link no meio.</small></div>', 3600); }
    else { EU.setX(k, { v: [...lista(), t].slice(-200) }); SND('pop'); }
    s.removeAllRanges(); bt.hidden = true; };
  el.addEventListener('click', e => { const mk = e.target.closest('mark.grifo'); if (!mk) return;
    if (!confirm('Apagar este grifo?')) return; const t = mk.dataset.g; mk.replaceWith(...mk.childNodes); el.normalize();
    const nova = lista().filter(x => x !== t); EU.setX(k, nova.length ? { v: nova } : null); SND('click'); });
}

// ───────── glossário ─────────
function parseGlossario(txt) {
  const out = [];
  String(txt || '').split(/\r?\n/).forEach(l => { if (/^\s*#/.test(l)) return; const m = l.match(/^\s*[-*]?\s*\**([^:*]{2,60}?)\**\s*(?:::|:|—|–)\s*(.{3,})$/); if (m) out.push({ t: m[1].trim(), d: m[2].trim() }); });
  return out;
}
let glossCache = null;
const carregaGlossario = () => glossCache ||= (async () => {
  const items = (await api.catalog().catch(() => [])).filter(i => i.kind === 'glossario');
  let l = []; for (const i of items.slice(0, 20)) { const m = await api.material(i.id).catch(() => null); if (m && m.body) l = l.concat(parseGlossario(m.body).map(x => ({ ...x, m: m.id, cat: m.category }))); }
  const vistos = new Set(); return l.filter(x => { const k = norm(x.t); if (vistos.has(k)) return false; vistos.add(k); return true; }).sort((a, b) => a.t.localeCompare(b.t, 'pt-BR'));
})();
async function dicasGlossario(el) {
  const termos = (await carregaGlossario().catch(() => [])).filter(x => x.t.length >= 3).sort((a, b) => b.t.length - a.t.length).slice(0, 300);
  if (!termos.length || !el.isConnected) return; let usados = 0;
  for (const g of termos) { if (usados >= 40) break;
    const re = new RegExp(`(^|[^\\p{L}])(${g.t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}])`, 'iu');
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('h1,h2,h3,a,code,button,.gl,.toc,mark.grifo') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let n; while ((n = w.nextNode())) { const m = n.nodeValue.match(re); if (!m) continue; const i = m.index + m[1].length;
      const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + m[2].length); const b = document.createElement('button'); b.type = 'button'; b.className = 'gl'; b.dataset.d = g.d; b.dataset.t = g.t; r.surroundContents(b); usados++; break; } }
  el.addEventListener('click', e => { const b = e.target.closest('.gl'); document.querySelector('.glpop')?.remove(); if (!b) return;
    const p = document.createElement('div'); p.className = 'glpop'; p.innerHTML = `<b>${esc(b.dataset.t)}</b><p>${esc(b.dataset.d)}</p><a href="#glossario">Ver glossário →</a>`;
    document.body.appendChild(p); const rc = b.getBoundingClientRect(); p.style.left = Math.max(8, Math.min(innerWidth - p.offsetWidth - 8, rc.left)) + 'px'; p.style.top = (rc.bottom + 8 + scrollY) + 'px'; SND('click');
    setTimeout(() => document.addEventListener('click', function f(ev) { if (!p.contains(ev.target)) { p.remove(); document.removeEventListener('click', f); } }), 0); });
}

// ───────── casos clínicos ─────────
// Formato: [id] abre uma etapa; "- opção -> destino | comentário" cria as escolhas; etapa sem opções é o fim (use ✅ ou ❌).
function parseCaso(txt) {
  const et = {}, ordem = []; let cur = null;
  String(txt || '').split(/\r?\n/).forEach(raw => { const l = raw.trim(); let m;
    if ((m = l.match(/^\[([\w-]+)\]\s*(.*)$/))) { cur = { id: m[1], t: m[2] ? m[2] + '\n' : '', op: [] }; et[cur.id] = cur; ordem.push(cur.id); return; }
    if (!cur) return;
    if ((m = l.match(/^[-*]\s*(.+?)\s*->\s*([\w-]+)\s*(?:\|\s*(.*))?$/))) { cur.op.push({ t: m[1], d: m[2], fb: m[3] || '' }); return; }
    cur.t += raw + '\n'; });
  return { et, ordem };
}
window.parseCaso = parseCaso;
const validaCaso = txt => { const c = parseCaso(txt); if (c.ordem.length < 2) return 'Crie pelo menos duas etapas com [nome-da-etapa].';
  const falta = c.ordem.flatMap(id => c.et[id].op.map(o => o.d)).filter(d => !c.et[d]); return falta.length ? `Etapa não encontrada: [${falta[0]}]. Confira o nome depois da seta ->.` : ''; };
function casoView(el, body) {
  if (!el) return; const c = parseCaso(body);
  if (!c.ordem.length) { el.innerHTML = '<div class="empty">Este caso ainda não tem etapas.</div>'; return; }
  let passos = 0;
  el.innerHTML = `<div class="caso"><div class="cs-top"><span>🩺 Caso clínico interativo</span><button class="btn sm" type="button" id="csre">↺ Recomeçar</button></div><div id="cslog"></div></div>`;
  const log = el.querySelector('#cslog');
  const etapa = id => { const e = c.et[id]; if (!e) return; passos++;
    const fim = !e.op.length, bom = /✅/.test(e.t), ruim = /❌/.test(e.t);
    const d = document.createElement('div'); d.className = `cs-step ${fim ? 'fim ' + (bom ? 'bom' : ruim ? 'ruim' : '') : ''}`;
    d.innerHTML = `<span class="cs-n">${fim ? (bom ? '🏁' : ruim ? '⚠️' : '🏁') : 'Etapa ' + passos}</span><div class="prose">${md(e.t.trim())}</div>
      ${e.op.length ? `<div class="cs-ops">${e.op.map((o, j) => `<button type="button" class="cs-op" data-j="${j}">${md(o.t).replace(/^<p>|<\/p>\s*$/g, '')}</button>`).join('')}</div>` : ''}
      ${fim ? `<div class="dk-fbt"><button class="btn ${bom ? 'pri' : ''}" type="button" data-re>↺ Jogar de novo</button></div>` : ''}`;
    log.appendChild(d); requestAnimationFrame(() => d.classList.add('in'));
    if (passos > 1) setTimeout(() => d.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    if (fim) { if (bom) { confete(80); SND('success'); } else SND(ruim ? 'error' : 'pop'); if (S.user) EU.setX('casook', { v: 1 }); }
    d.querySelectorAll('.cs-op').forEach(b => b.onclick = () => { const o = e.op[+b.dataset.j];
      d.querySelectorAll('.cs-op').forEach(x => { x.disabled = true; x.classList.toggle('esc', x === b); });
      const fb = o.fb ? `<div class="cs-fb ${/❌/.test(o.fb) ? 'ruim' : /✅/.test(o.fb) ? 'bom' : ''}">${md(o.fb)}</div>` : '';
      if (fb) d.insertAdjacentHTML('beforeend', fb); SND(/❌/.test(o.fb) ? 'error' : 'pop'); etapa(o.d); });
    d.querySelector('[data-re]')?.addEventListener('click', () => casoView(el, body)); };
  el.querySelector('#csre').onclick = () => casoView(el, body);
  etapa(c.ordem[0]);
}
window.casoView = casoView;

// ───────── anotações e reportar erro (dentro do material) ─────────
const notasHTML = m => { if (!m || !S.user) return ''; const x = EU.x('nota:' + m.id); const v = x && !x.apagado ? x.v : '';
  return `<details class="notas" ${v ? 'open' : ''}><summary>📝 Minhas anotações <small>só você vê · salva sozinho</small></summary><textarea id="nota" placeholder="Escreva aqui o que quiser lembrar deste material…">${esc(v)}</textarea><small id="notast">${v ? 'Salvo ✓' : ''}</small></details>`; };
function bindExtrasAcoes(m) {
  const ta = $('#nota'); let t = 0;
  ta && ta.addEventListener('input', () => { $('#notast').textContent = 'Salvando…'; clearTimeout(t); t = setTimeout(() => { const v = ta.value.trim();
    EU.setX('nota:' + m.id, v ? { v, title: m.title, category: m.category } : null); $('#notast').textContent = 'Salvo ✓'; }, 800); });
  $('#aimp') && ($('#aimp').onclick = () => { document.querySelectorAll('details.toc, details.notas').forEach(d => d.open = true); setTimeout(() => print(), 100); });
  $('#arep') && ($('#arep').onclick = () => reportarErro(m));
}
function reportarErro(m) {
  const d = document.createElement('div'); d.className = 'celebra in modal';
  d.innerHTML = `<form class="celin" id="repf"><h2>🚩 Reportar um erro</h2><p>Encontrou algo errado ou desatualizado em <b>${esc(m.title)}</b>? Conte para a gente. Obrigado por ajudar!</p>
    <textarea id="rept" required placeholder="Ex.: na seção de tratamento, a dose está diferente da diretriz de 2024…"></textarea>
    <div class="dk-fbt"><button class="btn pri" type="submit">Enviar</button><button class="btn" type="button" id="repx">Cancelar</button></div><div id="repm"></div></form>`;
  document.body.appendChild(d); $('#rept').focus();
  const fecha = () => d.remove(); $('#repx').onclick = fecha; d.onclick = e => { if (e.target === d) fecha(); };
  $('#repf').onsubmit = async e => { e.preventDefault(); const texto = $('#rept').value.trim(); if (texto.length < 5) return;
    try { await api.reportar({ material_id: m.id, titulo: m.title, texto }); fecha(); SND('success'); toast(`<span class="tstk">${mascote('feliz')}</span><div><b>Recebido! Obrigado 💚</b><small>Vamos conferir e corrigir.</small></div>`, 3200); }
    catch (err) { $('#repm').className = 'msg err'; $('#repm').textContent = traduz(err); } };
}

// chamado pelo app.js depois de desenhar um material
function posMaterial(m, head) {
  if (!m) return;
  const el = $('#leitura');
  if (el) { destaques(el); indice(el); bindGrifos(m); }
  document.querySelectorAll('.doc .prose').forEach(p => { if (!p.closest('.caso')) dicasGlossario(p); });
  if (m.kind === 'caso') casoView($('#casobox'), m.body);
  if (m.kind === 'glossario') { const l = parseGlossario(m.body); $('#glossbox') && ($('#glossbox').innerHTML = l.length ? `<dl class="gloss">${l.map(x => `<dt>${esc(x.t)}</dt><dd>${md(x.d)}</dd>`).join('')}</dl>` : '<div class="empty">Nenhum termo ainda.</div>'); }
  bindLeitor();
}

// ───────── "me avise quando sair" ─────────
const botaoAvise = cat => { if (!S.user) return `<a class="btn pri" href="#entrar">🔔 Entre para ser avisado(a)</a>`;
  const ja = EU.x('avise:' + cat); return `<button class="btn pri" type="button" id="avise" data-c="${esc(cat)}" ${ja ? 'disabled' : ''}>${ja ? '✅ Você será avisado(a)' : '🔔 Me avise quando sair'}</button>`; };
function bindAvise() { const b = $('#avise'); if (!b) return; b.onclick = async () => { b.disabled = true;
  try { await api.avisar(b.dataset.c); EU.setX('avise:' + b.dataset.c, { v: 1 }); b.textContent = '✅ Você será avisado(a)'; SND('success'); toast('<div><b>Anotado! 🔔</b><small>Assim que sair material, a gente te avisa.</small></div>'); }
  catch (err) { b.disabled = false; toast(`<div><b>Não deu certo</b><small>${esc(traduz(err))}</small></div>`); } }; }

// ───────── início: painel de hoje e "tá caindo agora" ─────────
function extraHome(items) {
  const agora = items.filter(i => (i.selos || []).includes('agora')).slice(0, 6);
  const prova = S.user ? EU.x('prova') : null, dprova = prova && !prova.apagado ? Math.ceil((new Date(prova.data + 'T12:00') - new Date(hojeStr() + 'T12:00')) / 864e5) : null;
  const qd = EU.x('qdia:' + hojeStr());
  const temQ = items.some(i => i.kind === 'questoes');
  return `${S.user || temQ ? `<section class="hoje"><div class="wrap"><div class="hojegrid">
    ${S.user ? `<a class="hjc meta-c" href="#eu">${metaHTML()}</a>` : ''}
    ${temQ ? `<a class="hjc qd" href="#dia"><span class="hjm">${mascote(qd ? 'pisca' : 'feliz')}</span><div><small>🎯 Questão do dia</small><b>${qd ? (qd.ok ? 'Você acertou hoje! ✅' : 'Respondida hoje. Veja o comentário') : 'Uma questão por dia. Topa?'}</b><span>${qd ? 'Veja quantos acertaram →' : 'Responder agora →'}</span></div></a>` : ''}
    ${dprova != null && dprova >= 0 ? `<a class="hjc pv" href="#prova"><b class="pvn">${dprova}</b><div><small>📅 Modo prova</small><b>${dprova === 0 ? 'A prova é hoje! Boa sorte 🍀' : dprova === 1 ? 'dia para a prova' : 'dias para a prova'}</b><span>Ver o plano de hoje →</span></div></a>`
      : S.user ? `<a class="hjc pv" href="#prova"><b class="pvn">📅</b><div><small>Modo prova</small><b>Tem prova chegando?</b><span>Monte seu cronograma →</span></div></a>` : ''}
  </div></div></section>` : ''}
  ${agora.length ? `<section class="agora"><div class="wrap"><h2 class="sec">📈 Tá caindo agora</h2><p class="dica-p">Os temas que mais estão aparecendo nas provas recentes, escolhidos a dedo.</p>${gridHTML(agora)}</div></section>` : ''}`;
}

// ───────── Minha área: meta, semana, conquistas, indicação ─────────
function semanaDados() {
  const D = EU.dados(), lim = Date.now() - 7 * 864e5;
  const q = Object.values(D.q).filter(x => x.t >= lim);
  const fc = Object.entries(D.x || {}).filter(([k]) => k.startsWith('cont:') && k.slice(5) >= somaDias(hojeStr(), -6)).reduce((s, [, v]) => s + (v.fc || 0), 0);
  return { dias: EU.semana().filter(x => x.on).length, est: Object.values(D.est).filter(x => x.on && x.t >= lim).length, q: q.length, ok: q.length ? pct(q.filter(x => x.ok).length, q.length) : 0, fc, seq: EU.sequencia() };
}
function euExtras() {
  const s = semanaDados(), D = EU.dados();
  const feitas = CONQ.filter(([id]) => EU.x('conq:' + id));
  const erros = Object.values(D.q).filter(x => !x.ok).length;
  const notas = Object.entries(D.x || {}).filter(([k, v]) => k.startsWith('nota:') && !v.apagado).length;
  return `<div class="eugrid">
    <div class="eubox">${metaHTML(true)}</div>
    <div class="eubox wrapped"><small>📊 Sua semana</small><div class="wrn"><span><b>${s.dias}</b>/7 dias</span><span><b>${s.est}</b>materiais</span><span><b>${s.fc}</b>flashcards</span><span><b>${s.q}</b>questões${s.q ? ` · ${s.ok}%` : ''}</span></div>
      <button class="btn sm pri" type="button" id="story">📸 Compartilhar nos stories</button></div></div>
    <div class="eulinks"><a href="#erros"><span>📕</span><b>Caderno de erros</b><small>${erros} ${erros === 1 ? 'questão' : 'questões'} para refazer</small></a><a href="#notas"><span>📝</span><b>Minhas anotações</b><small>${notas} ${notas === 1 ? 'material' : 'materiais'}</small></a><a href="#prova"><span>📅</span><b>Modo prova</b><small>Cronograma até a prova</small></a><a href="#busca"><span>🔎</span><b>Buscar</b><small>Dentro de todos os textos</small></a></div>
    <h2 class="sec" id="conq">🏅 Conquistas <small class="cnt">${feitas.length} de ${CONQ.length}</small></h2>
    <div class="conqs">${CONQ.map(([id, e, t, d]) => { const ok = EU.x('conq:' + id); return `<div class="conq ${ok ? 'ok' : ''}" title="${esc(d)}"><span>${ok ? e : '🔒'}</span><b>${esc(t)}</b><small>${esc(d)}</small></div>`; }).join('')}</div>
    <div class="indica"><span class="indm">${mascote('pisca')}</span><div><b>Indique um colega 💌</b><small>Quando alguém assinar pelo seu link, você ganha ${esc(C.bonusIndicacao || 'um bônus')}.</small>
      <div class="indl"><input readonly id="indl" value="${esc(linkIndicacao())}" aria-label="Seu link de indicação"><button class="btn sm" type="button" id="indc">Copiar</button><a class="btn sm pri" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`Tô estudando pelo ${C.siteName || 'Med por Gen Z'}: resumos, flashcards e questões sem enrolação. Dá uma olhada: ${linkIndicacao()}`)}">WhatsApp</a></div></div></div>`;
}
function bindEuExtras() {
  $('#metaf')?.addEventListener('submit', e => { e.preventDefault(); EU.setX('meta', { fc: Math.max(0, +$('#mfc').value || 0), q: Math.max(0, +$('#mq').value || 0) }); SND('success'); toast('<div><b>Meta salva ✅</b></div>', 1600); PAG.eu(); });
  $('#indc')?.addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#indl').value); } catch { $('#indl').select(); document.execCommand('copy'); } SND('pop'); toast('<div><b>Link copiado 📋</b></div>', 1600); });
  $('#story')?.addEventListener('click', gerarStory);
}
async function gerarStory() {
  const s = semanaDados(), W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  try { await document.fonts.ready; } catch { }
  const F = (w, z) => `${w} ${z}px "Bricolage Grotesque", "DM Sans", sans-serif`;
  x.fillStyle = '#efe7ff'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#11111118'; for (let i = 0; i < W; i += 36) for (let j = 0; j < H; j += 36) { x.beginPath(); x.arc(i, j, 3, 0, 7); x.fill(); }
  const caixa = (X, Y, w, h, cor, r = 40) => { x.fillStyle = '#111'; x.beginPath(); x.roundRect(X + 14, Y + 14, w, h, r); x.fill(); x.fillStyle = cor; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); x.lineWidth = 8; x.strokeStyle = '#111'; x.stroke(); };
  caixa(90, 150, 900, 150, '#c8ff3d', 75); x.fillStyle = '#111'; x.font = F(800, 64); x.textAlign = 'center'; x.fillText(C.siteName || 'Med por Gen Z', W / 2, 250);
  x.font = F(800, 96); x.fillText('Minha semana', W / 2, 460); x.font = F(600, 44); x.fillStyle = '#3c3c46'; x.fillText('de estudos 📚', W / 2, 530);
  const its = [[s.dias + '/7', 'dias estudando', '#ffd23f'], [s.est, 'materiais estudados', '#ff5a5f'], [s.fc, 'flashcards revisados', '#5ad1ff'], [s.q + (s.q ? ` · ${s.ok}%` : ''), 'questões · acerto', '#ffffff']];
  its.forEach(([n, t, cor], i) => { const X = 90 + (i % 2) * 465, Y = 620 + Math.floor(i / 2) * 420; caixa(X, Y, 435, 370, cor); x.fillStyle = '#111'; x.textAlign = 'center'; x.font = F(800, String(n).length > 6 ? 86 : 130); x.fillText(String(n), X + 217, Y + 210); x.font = F(600, 40); x.fillText(t, X + 217, Y + 290); });
  caixa(90, 1500, 900, 170, '#ffe1c4', 85); x.fillStyle = '#111'; x.font = F(800, 66); x.fillText(`🔥 ${s.seq} ${s.seq === 1 ? 'dia seguido' : 'dias seguidos'}`, W / 2, 1610);
  x.font = F(600, 38); x.fillStyle = '#3c3c46'; x.fillText(location.host, W / 2, 1800);
  c.toBlob(async b => { const f = new File([b], 'minha-semana.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'Minha semana de estudos' }); return; } catch { } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'minha-semana.png'; a.click(); toast('<div><b>Imagem baixada 📸</b><small>Poste nos stories e marque a gente!</small></div>', 3000); }, 'image/png');
}

// ───────── páginas novas ─────────
PAG.dia = async () => {
  setTint('#fff1b8');
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Questões', '#questoes'], ['Questão do dia']])}
    ${cabeca('☀️ questão do dia', 'Uma por dia, a mesma para todo mundo', `${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}`, ['star', 'brain', 'sparkle', 'chart'], '#fff1b8', 'var(--sun)')}<div id="qdbox"><p>Escolhendo a questão de hoje…</p></div><div id="qdst"></div></div>`;
  const mats = (await catalogo()).filter(i => i.kind === 'questoes').sort((a, b) => String(a.id).localeCompare(String(b.id)));
  let todas = []; for (const i of mats.slice(0, 30)) { const m = await api.material(i.id).catch(() => null); if (m && m.body) todas = todas.concat(parseQuestoes(m.body).map(q => ({ ...q, _m: m.id, _cat: m.category }))); }
  if (!todas.length) { $('#qdbox').innerHTML = `<div class="empty"><span class="em-masc">${mascote('dorme')}</span><b>Ainda não há questões disponíveis${S.member ? '' : ' para você'}.</b>${S.member ? '' : '<br>Com o acesso liberado, a questão do dia sorteia de todo o banco.'}</div>`; return; }
  const h = hojeStr(), q = todas[parseInt(hashTxt('dia' + h), 36) % todas.length], ja = EU.x('qdia:' + h);
  const stats = async () => { const st = await api.qdiaStats(h).catch(() => null); if (st && st.total) $('#qdst').innerHTML = `<div class="qdst"><span class="hjm">${mascote(pct(st.acertos, st.total) >= 50 ? 'feliz' : 'uau')}</span><div><b>${pct(st.acertos, st.total)}% acertaram hoje</b><small>${st.total} ${st.total === 1 ? 'pessoa respondeu' : 'pessoas responderam'} até agora.</small></div></div>`; };
  quiz($('#qdbox'), [q], { mid: q._m, cat: q._cat, onResp: async ok => { if (EU.x('qdia:' + h)) return; if (S.user) EU.setX('qdia:' + h, { ok }); await api.qdia(h, ok).catch(() => { }); stats(); } });
  if (ja) stats();
};

PAG.erros = async () => {
  if (!S.user) { app.innerHTML = precisaLogin('Caderno de erros'); return; }
  setTint('#ffe0dc');
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Questões', '#questoes'], ['Caderno de erros']])}
    ${cabeca('📕 caderno de erros', 'Tudo o que você errou, num lugar só', 'Refaça até acertar: quando acertar, a questão sai daqui sozinha.', ['chart', 'brain', 'bandaid', 'star'], '#ffe0dc', '#ff8a7a')}<div id="erbox"><p>Juntando suas questões…</p></div></div>`;
  const D = EU.dados(), errs = Object.entries(D.q).filter(([, v]) => !v.ok);
  if (!errs.length) { $('#erbox').innerHTML = `<div class="empty"><span class="em-masc">${mascote('feliz')}</span><b>Nenhum erro pendente! 🎉</b><br>Quando errar uma questão, ela aparece aqui para você refazer.<br><br><a class="btn pri" href="#questoes">Ir para as questões</a></div>`; return; }
  const porM = {}; errs.forEach(([k, v]) => (porM[v.m] ||= new Set()).add(k.split('#')[1]));
  let qs = []; for (const mid of Object.keys(porM)) { const m = await api.material(mid).catch(() => null); if (!m || !m.body) continue;
    parseQuestoes(m.body).forEach(q => { if (porM[mid].has(hashTxt(q.en))) qs.push({ ...q, _m: m.id, _cat: m.category, _t: m.title }); }); }
  if (!qs.length) { $('#erbox').innerHTML = '<div class="empty">As questões que você errou foram alteradas ou removidas pelo autor. ✅</div>'; return; }
  const porCat = {}; qs.forEach(q => (porCat[q._cat || ''] ||= []).push(q));
  $('#erbox').innerHTML = `<div class="simcta"><div><b>${qs.length} ${qs.length === 1 ? 'questão para refazer' : 'questões para refazer'}</b><small>${Object.keys(porCat).map(c => `${esc(catLabel(c))} (${porCat[c].length})`).join(' · ')}</small></div><button class="btn pri" type="button" id="errfaz">Refazer agora</button></div>
    ${Object.entries(porCat).map(([c, l]) => `<h2 class="sec">${esc(catLabel(c) || 'Outras')}</h2><div class="errl">${l.map(q => `<div class="erri"><small>${esc(q._t)}</small><div>${esc(q.en.replace(/\s+/g, ' ').slice(0, 180))}${q.en.length > 180 ? '…' : ''}</div></div>`).join('')}</div>`).join('')}`;
  $('#errfaz').onclick = () => { $('#erbox').innerHTML = '<div id="errqz"></div>'; quiz($('#errqz'), qs, {}); };
};

PAG.notas = async () => {
  if (!S.user) { app.innerHTML = precisaLogin('Minhas anotações'); return; }
  setTint('#fff8c9');
  const l = Object.entries(EU.dados().x || {}).filter(([k, v]) => k.startsWith('nota:') && !v.apagado).sort((a, b) => b[1].t - a[1].t);
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Minha área', '#eu'], ['Minhas anotações']])}
    ${cabeca('📝 anotações', 'Minhas anotações', 'Tudo o que você escreveu nos materiais. Só você vê.', ['chat', 'star', 'sparkle'], '#fff8c9', 'var(--sun)')}
    ${l.length ? `<div class="notasl">${l.map(([k, v]) => `<a class="notac" href="#m-${esc(k.slice(5))}"><small>${esc(catLabel(v.category || ''))} · ${new Date(v.t).toLocaleDateString('pt-BR')}</small><b>${esc(v.title || 'Material')}</b><p>${esc(String(v.v).slice(0, 220))}${String(v.v).length > 220 ? '…' : ''}</p></a>`).join('')}</div>`
      : `<div class="empty"><span class="em-masc">${mascote('pisca')}</span><b>Nenhuma anotação ainda.</b><br>Abra um material e use <b>📝 Minhas anotações</b> no final.</div>`}</div>`;
};

PAG.conquistas = async () => { location.hash = 'eu'; setTimeout(() => document.getElementById('conq')?.scrollIntoView({ behavior: 'smooth' }), 600); };

PAG.prova = async () => {
  if (!S.user) { app.innerHTML = precisaLogin('Modo prova'); return; }
  setTint('#ffe9d6');
  const items = await catalogo(), plano = EU.x('prova'), ativo = plano && !plano.apagado;
  const cats = [...new Set(items.map(i => i.category).filter(Boolean))].sort((a, b) => catLabel(a).localeCompare(catLabel(b)));
  const form = () => `<form class="panel provaf" id="pvf"><h2>${ativo ? 'Editar plano' : 'Monte seu plano'}</h2>
    <label for="pvd">Data da prova</label><input id="pvd" type="date" required min="${somaDias(hojeStr(), 1)}" value="${ativo ? plano.data : ''}">
    <label>Matérias que caem</label><div class="pvcats">${cats.map(c => `<label class="check"><input type="checkbox" value="${esc(c)}" ${ativo && plano.cats.includes(c) ? 'checked' : ''}> ${esc(catLabel(c))} <small>${items.filter(i => i.category === c).length}</small></label>`).join('') || '<small>Ainda não há materiais publicados.</small>'}</div>
    <button class="btn pri" type="submit">📅 Gerar cronograma</button>${ativo ? '<button class="btn danger" type="button" id="pvx">Apagar plano</button>' : ''}<div id="pvm"></div></form>`;
  let html = '';
  if (ativo) {
    const hoje = hojeStr(), dias = Math.ceil((new Date(plano.data + 'T12:00') - new Date(hoje + 'T12:00')) / 864e5);
    const ORD = ['resumo', 'texto', 'video', 'flashcards', 'questoes', 'caso', 'dica', 'pdf', 'link'];
    const mats = items.filter(i => plano.cats.includes(i.category) && ORD.includes(i.kind)).sort((a, b) => plano.cats.indexOf(a.category) - plano.cats.indexOf(b.category) || ORD.indexOf(a.kind) - ORD.indexOf(b.kind));
    const pend = mats.filter(i => !EU.est(i.id)), feitos = mats.length - pend.length;
    const revisao = dias >= 5 ? 2 : dias >= 2 ? 1 : 0, uteis = Math.max(1, dias - revisao);
    const porDia = Math.ceil(pend.length / uteis);
    const cron = []; for (let d = 0; d < Math.max(dias, 1); d++) { const dt = somaDias(hoje, d); cron.push({ dt, rev: d >= uteis, l: d < uteis ? pend.slice(d * porDia, (d + 1) * porDia) : [] }); }
    const li = i => `<li class="${EU.est(i.id) ? 'ok' : ''}"><button type="button" class="tr-ck" data-id="${esc(i.id)}" aria-label="Marcar como estudado">${EU.est(i.id) ? '✓' : ''}</button><a href="#m-${esc(i.id)}"><small>${esc((KIND[i.kind] || KIND.resumo)[0])} · ${esc(catLabel(i.category))}</small><b>${esc(i.title)}</b></a></li>`;
    const revTxt = `<li class="nota"><p>🧠 Faça as <a href="#revisao">revisões de hoje</a> e um <a href="#simulado">simulado</a>. Releia seus <a href="#notas">grifos e anotações</a> e o <a href="#erros">caderno de erros</a>.</p></li>`;
    html = dias < 0 ? `<div class="msg">A prova de ${new Date(plano.data + 'T12:00').toLocaleDateString('pt-BR')} já passou. Como foi? Monte um novo plano abaixo. 💪</div>`
      : `<div class="pvhead"><div class="pvbig"><b>${dias}</b><small>${dias === 1 ? 'dia' : 'dias'} para a prova</small></div><div class="mprog"><small>Você estudou <b>${feitos}</b> de <b>${mats.length}</b> materiais do plano</small>${barra(pct(feitos, mats.length), '#ff9a3d')}<small>${new Date(plano.data + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })} · ${plano.cats.map(catLabel).map(esc).join(', ')}</small></div></div>
      <h2 class="sec">Hoje</h2><ol class="tr-l">${cron[0].rev ? revTxt : cron[0].l.length ? cron[0].l.map(li).join('') : '<li class="nota"><p>✅ Nada pendente para hoje. Aproveite para revisar!</p></li>'}</ol>
      ${cron.length > 1 ? `<details class="pvprox"><summary>Ver os próximos dias</summary>${cron.slice(1).map(c => `<h3 class="tr-sec">${new Date(c.dt + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}${c.rev ? ' · revisão final' : ''}</h3><ol class="tr-l">${c.rev ? revTxt : c.l.length ? c.l.map(li).join('') : '<li class="nota"><p>Folga ou revisão livre.</p></li>'}</ol>`).join('')}</details>` : ''}
      <p class="dica-p">O plano se reorganiza sozinho: o que você não estudar hoje é redistribuído nos próximos dias.</p>`;
  }
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Minha área', '#eu'], ['Modo prova']])}
    ${cabeca('📅 modo prova', 'Cronograma até a prova', 'Escolha a data e as matérias: o site divide os materiais pelos dias e guarda os últimos para revisão.', ['chart', 'star', 'brain', 'pill'], '#ffe9d6', '#ff9a3d')}
    ${html}${form()}</div>`;
  app.querySelectorAll('.tr-ck').forEach(b => b.onclick = () => { EU.setEst(b.dataset.id, !EU.est(b.dataset.id)); SND('pop'); PAG.prova(); });
  $('#pvx')?.addEventListener('click', () => { if (!confirm('Apagar o plano de prova?')) return; EU.setX('prova', null); PAG.prova(); });
  $('#pvf').onsubmit = e => { e.preventDefault(); const data = $('#pvd').value, sel = [...app.querySelectorAll('.pvcats input:checked')].map(x => x.value);
    if (!data || data <= hojeStr()) { $('#pvm').className = 'msg err'; $('#pvm').textContent = 'Escolha uma data a partir de amanhã.'; return; }
    if (!sel.length) { $('#pvm').className = 'msg err'; $('#pvm').textContent = 'Marque pelo menos uma matéria.'; return; }
    EU.setX('prova', { data, cats: sel }); SND('success'); confete(40); PAG.prova(); scrollTo({ top: 0, behavior: 'smooth' }); };
};

PAG.busca = async q0 => {
  setTint('');
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Buscar']])}<h1 class="pgt">🔎 Buscar no acervo</h1>
    <input class="search big" id="bq" type="search" placeholder="Ex.: insuficiência cardíaca, Beck, bronquiolite…" value="${esc(q0 || '')}" aria-label="Buscar" autofocus>
    <p class="dica-p">${S.member ? 'A busca procura nos títulos e <b>dentro do texto</b> de todos os materiais.' : 'A busca procura nos títulos e descrições. Com o acesso liberado, procura também dentro dos textos.'}</p><div id="bres"></div></div>`;
  const items = await catalogo(); let t = 0, seq = 0;
  const trecho = (txt, q) => { const s = String(txt || '').replace(/[#*>_`|\[\]]/g, ' ').replace(/\s+/g, ' '); const i = norm(s).indexOf(norm(q)); if (i < 0) return '';
    const a = Math.max(0, i - 70), b = Math.min(s.length, i + q.length + 90); return (a ? '…' : '') + esc(s.slice(a, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length, b)) + (b < s.length ? '…' : ''); };
  const busca = async () => { const q = $('#bq').value.trim(), my = ++seq; const box = $('#bres');
    if (q.length < 2) { box.innerHTML = `<div class="empty"><span class="em-masc">${mascote('pisca')}</span>Digite pelo menos 2 letras.</div>`; return; }
    const nq = norm(q);
    const cat = items.filter(i => norm(`${i.title} ${i.description || ''} ${i.category || ''} ${(KIND[i.kind] || [''])[0]}`).includes(nq));
    const gl = (await carregaGlossario().catch(() => [])).filter(g => norm(g.t).includes(nq)).slice(0, 6);
    let txt = []; if (S.user) txt = await api.buscar(q).catch(() => []);
    if (my !== seq) return;
    const ids = new Set(cat.map(i => String(i.id))); const dentro = txt.filter(m => !ids.has(String(m.id)) && norm(m.body || '').includes(nq));
    box.innerHTML = (gl.length ? `<h2 class="sec">🔤 No glossário</h2><dl class="gloss">${gl.map(g => `<dt>${esc(g.t)}</dt><dd>${esc(g.d)}</dd>`).join('')}</dl>` : '')
      + `<h2 class="sec">Materiais (${cat.length + dentro.length})</h2>`
      + (cat.length ? gridHTML(cat) : '')
      + (dentro.length ? `<div class="bres-l">${dentro.map(m => `<a class="bri" href="#m-${esc(m.id)}"><small>${esc((KIND[m.kind] || KIND.resumo)[0])} · ${esc(catLabel(m.category))}</small><b>${esc(m.title)}</b><p>${trecho(m.body, q)}</p></a>`).join('')}</div>` : '')
      + (!cat.length && !dentro.length ? `<div class="empty"><span class="em-masc">${mascote('triste')}</span><b>Nada encontrado para “${esc(q)}”.</b><br>Tente outra palavra ou <a href="#explorar">explore as matérias</a>.</div>` : '');
    reveal(box); };
  $('#bq').addEventListener('input', () => { clearTimeout(t); t = setTimeout(busca, 300); });
  if (q0) busca(); else $('#bres').innerHTML = `<div class="empty"><span class="em-masc">${mascote('feliz')}</span>O que você quer estudar hoje?</div>`;
};

PAG.glossario = async () => {
  setTint('#f3edff');
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Explorar', '#explorar'], ['Glossário']])}
    ${cabeca('🔤 glossário', 'Glossário médico', 'Termos explicados em uma linha. Nos resumos, toque nas palavras sublinhadas para ver o significado.', ['chat', 'brain', 'sparkle', 'star'], '#f3edff', 'var(--lilac)')}
    <input class="search big" id="gq" type="search" placeholder="Filtrar termos…" aria-label="Filtrar termos"><div id="gbox"><p>Carregando termos…</p></div></div>`;
  const l = await carregaGlossario().catch(() => []);
  const desenha = () => { const q = norm($('#gq').value); const f = l.filter(g => !q || norm(g.t + ' ' + g.d).includes(q));
    if (!l.length) { $('#gbox').innerHTML = `<div class="empty"><span class="em-masc">${mascote('dorme')}</span><b>O glossário está sendo escrito!</b><br>Em breve, os termos mais usados explicados de forma simples.</div>`; return; }
    const porL = {}; f.forEach(g => (porL[norm(g.t)[0].toUpperCase()] ||= []).push(g));
    $('#gbox').innerHTML = f.length ? `<div class="az-idx">${Object.keys(porL).sort().map(L => `<a href="#gl-${L}" data-az="${L}">${L}</a>`).join('')}</div>${Object.keys(porL).sort().map(L => `<div class="azl" id="gl-${L}"><b>${L}</b><dl class="gloss">${porL[L].map(g => `<dt>${esc(g.t)}</dt><dd>${md(g.d)}</dd>`).join('')}</dl></div>`).join('')}` : '<div class="empty">Nenhum termo com esse filtro.</div>';
    $('#gbox').querySelectorAll('.az-idx a').forEach(x => x.onclick = e => { e.preventDefault(); document.getElementById('gl-' + x.dataset.az)?.scrollIntoView({ behavior: 'smooth' }); }); };
  $('#gq').addEventListener('input', desenha); desenha();
};

PAG.literatura = async () => {
  setTint('#efffcc'); const L = C.literatura || [];
  const link = t => /^[\w.-]+\.(org|gov\.br|br|com|gov)(\/[\w/.-]*)?$/i.test(t.split(',').pop().trim()) ? `<a href="https://${esc(t.split(',').pop().trim())}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t);
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Literatura recomendada']])}
    ${cabeca('📚 literatura', 'Literatura recomendada', 'Os livros clássicos e as fontes oficiais que valem a pena ter por perto em cada fase do curso.', ['brain', 'steth', 'micro', 'heart', 'chart'], '#efffcc', 'var(--lime)')}
    <aside class="aviso">📌 Indicações de estudo, sem vínculo comercial com editoras. Prefira sempre a <b>edição mais recente</b>, confira se a sua faculdade tem acesso na biblioteca (física ou digital) e siga a bibliografia indicada pelos seus professores. Diretrizes e protocolos mudam: confira sempre a versão vigente no site oficial.</aside>
    ${L.map(s => `<h2 class="sec">${esc(s.area)}</h2><div class="livros">${s.itens.map(([t, a, o], n) => `<div class="livro rv" style="--i:${n};--cc:${PAL[n % PAL.length]}"><span class="lvl" aria-hidden="true"></span><div><b>${esc(t)}</b><small>${esc(a)}</small>${o ? `<em>${link(o)}</em>` : ''}</div></div>`).join('')}</div>`).join('')}
    <p class="dica-p" style="margin-top:28px">Sentiu falta de algum livro? <a href="#contato">Fale com a gente</a>.</p></div>`;
  reveal(app);
};

const LINKS_EQ = [['instagram', 'Instagram'], ['linkedin', 'LinkedIn'], ['lattes', 'Currículo Lattes'], ['site', 'Site']];
const urlSegura = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || '').trim()) ? String(u).trim() : '';
const fotoSegura = u => urlSegura(u) || (/^blob:https?:\/\/[^\s"'<>]+$/i.test(String(u || '')) ? String(u) : '');
const pessoaHTML = p => {
  const foto = fotoSegura(p.foto_url);
  const links = LINKS_EQ.map(([k, t]) => urlSegura(p[k]) ? `<a href="${esc(urlSegura(p[k]))}" target="_blank" rel="noopener">${t}</a>` : '').filter(Boolean).join('');
  const linha = [p.formacao, p.instituicao].filter(Boolean).map(esc).join(' · ');
  return `<article class="pessoa">${foto ? `<img class="pfoto" src="${esc(foto)}" alt="Foto de ${esc(p.nome)}" loading="lazy">` : `<span class="pav">${esc(iniciais(p.nome))}</span>`}
    <div><b class="pnome">${esc(p.nome)}</b>${p.papel ? `<small class="ppapel">${esc(p.papel)}</small>` : ''}${linha ? `<small class="pform">${linha}</small>` : ''}${p.registro ? `<small class="pform">${esc(p.registro)}</small>` : ''}
    ${p.bio ? `<p>${esc(p.bio).replace(/\n/g, '<br>')}</p>` : ''}${links ? `<div class="plinks">${links}</div>` : ''}</div></article>`;
};
PAG.sobre = async () => {
  setTint('#eef2f5'); const so = C.sobre || {};
  let eq = await api.equipe().catch(() => null);
  if (!eq || !eq.length) eq = (so.equipe || []);
  app.innerHTML = `<div class="wrap page sobre">${migalha([['Início', '#'], ['Quem faz']])}
    ${cabeca('quem faz', `Quem faz o ${esc(C.siteName || 'site')}`, esc(so.texto || ''), ['steth', 'micro', 'chart'], '#e6ecf1', '#9fb3c4')}
    ${eq.length ? `<h2 class="sec">${eq.length === 1 ? 'Responsável' : 'Equipe'}</h2><div class="equipe">${eq.map(pessoaHTML).join('')}</div>` : ''}
    <h2 class="sec">Como o conteúdo é produzido</h2>
    <div class="passos"><div class="passo"><b>Fontes</b><p>Cada resumo traz a seção de referências, com os livros e as diretrizes consultadas.</p></div>
      <div class="passo"><b>Atualização</b><p>Os materiais informam a data da última atualização${so.revisao ? ' e da revisão' : ''}. Diretrizes mudam, e o acervo acompanha.</p></div>
      <div class="passo"><b>Correções</b><p>Todo material tem o botão <b>Reportar erro</b>. Cada aviso é analisado e, se procedente, corrigido.</p></div></div>
    ${so.revisao ? `<p class="dica-p">${esc(so.revisao)}</p>` : ''}
    <aside class="aviso">${AVISO_EDU}</aside>
    <p style="text-align:center;margin-top:24px"><a class="btn" href="#contato">Entrar em contato</a></p></div>`;
};

// painel: cadastro de quem faz o site (foto + informações)
async function adminEquipe(editId) {
  const l = await api.equipe().catch(e => { $('#adm').innerHTML = `<div class="msg err">${esc(traduz(e))} · Rode o fase4.sql no Supabase.</div>`; return null; }); if (!l) return;
  const x = l.find(y => String(y.id) === String(editId)) || {};
  const campo = (id, rot, ph = '', tipo = 'text') => `<div><label for="eq_${id}">${rot}</label><input id="eq_${id}" type="${tipo}" value="${esc(x[id] ?? '')}" placeholder="${esc(ph)}"></div>`;
  $('#adm').innerHTML = `<div class="panel"><h2>${x.id ? 'Editar pessoa' : 'Adicionar pessoa'}</h2>
    <p class="dica-p">Aparece na página <a href="#sobre">Quem faz</a>. Use só informações verdadeiras e com autorização da pessoa.</p>
    <form id="eqf"><div class="eqfoto"><span id="eqprev">${fotoSegura(x.foto_url) ? `<img src="${esc(x.foto_url)}" alt="">` : `<span class="pav">${esc(iniciais(x.nome || '?'))}</span>`}</span>
      <div><button class="btn sm" type="button" id="eqimg">📷 ${x.foto_url ? 'Trocar foto' : 'Enviar foto'}</button><input type="file" id="eqimgf" accept="image/*" hidden>
      ${x.foto_url ? '<button class="btn sm ghost" type="button" id="eqsem">Remover foto</button>' : ''}<small>Foto quadrada, de rosto, até 5 MB.</small></div></div>
      <input type="hidden" id="eq_foto_url" value="${esc(x.foto_url || '')}">
      <div class="row">${campo('nome', 'Nome *', 'Ex.: Ana Souza')}${campo('papel', 'Função no site', 'Ex.: Fundador e autor dos resumos')}</div>
      <div class="row">${campo('formacao', 'Formação', 'Ex.: Estudante de Medicina (8º período)')}${campo('instituicao', 'Instituição', 'Ex.: Universidade X')}</div>
      <div class="row">${campo('registro', 'Registro profissional (se houver)', 'Ex.: CRM-ES 00000')}${campo('ordem', 'Ordem na página', '1', 'number')}</div>
      <label for="eq_bio">Sobre a pessoa</label><textarea id="eq_bio" rows="4" placeholder="Duas ou três linhas: trajetória, áreas de interesse, o que faz no site.">${esc(x.bio || '')}</textarea>
      <div class="row">${campo('instagram', 'Instagram (link)', 'https://instagram.com/...')}${campo('linkedin', 'LinkedIn (link)', 'https://linkedin.com/in/...')}</div>
      <div class="row">${campo('lattes', 'Currículo Lattes (link)', 'https://lattes.cnpq.br/...')}${campo('site', 'Site (link)', 'https://...')}</div>
      <div class="dk-fbt"><button class="btn pri" type="submit">${x.id ? 'Salvar alterações' : 'Adicionar'}</button>${x.id ? '<button class="btn" type="button" id="eqcanc">Cancelar</button>' : ''}</div><div id="eqm"></div></form></div>
    <div class="panel"><h2>Na página (${l.length})</h2><div class="list">${l.map(p => `<div class="li"><span class="eqmini">${fotoSegura(p.foto_url) ? `<img src="${esc(p.foto_url)}" alt="">` : esc(iniciais(p.nome))}</span><span class="t"><b>${esc(p.nome)}</b><small>${esc(p.papel || '')}</small></span>
      <button class="btn sm" type="button" data-eqe="${esc(p.id)}">Editar</button><button class="btn sm danger" type="button" data-eqx="${esc(p.id)}">Remover</button></div>`).join('') || '<div class="empty">Ninguém cadastrado ainda. Enquanto isso, a página mostra só o texto de apresentação.</div>'}</div></div>`;
  const prev = () => { const u = $('#eq_foto_url').value; $('#eqprev').innerHTML = u ? `<img src="${esc(u)}" alt="">` : `<span class="pav">${esc(iniciais($('#eq_nome').value || '?'))}</span>`; };
  $('#eqimg').onclick = () => $('#eqimgf').click();
  $('#eqimgf').onchange = async () => { const f = $('#eqimgf').files[0]; if (!f) return;
    if (!/^image\//.test(f.type) || f.size > 5 * 1024 * 1024) { toast('<div><b>Use uma imagem de até 5 MB</b></div>'); return; }
    $('#eqimg').disabled = true; $('#eqimg').textContent = 'Enviando…';
    try { $('#eq_foto_url').value = await api.uploadImagem(f); prev(); SND('success'); } catch (err) { toast(`<div><b>Não deu para enviar</b><small>${esc(traduz(err))}</small></div>`, 4000); }
    finally { $('#eqimg').disabled = false; $('#eqimg').textContent = '📷 Trocar foto'; } };
  $('#eqsem')?.addEventListener('click', () => { $('#eq_foto_url').value = ''; prev(); });
  $('#eqcanc')?.addEventListener('click', () => adminEquipe());
  $('#adm').querySelectorAll('[data-eqe]').forEach(b => b.onclick = () => { adminEquipe(b.dataset.eqe); scrollTo({ top: 0, behavior: 'smooth' }); });
  $('#adm').querySelectorAll('[data-eqx]').forEach(b => b.onclick = async () => { if (!confirm('Remover esta pessoa da página?')) return; await api.deleteEquipe(b.dataset.eqx).catch(() => { }); SND('pop'); adminEquipe(); });
  $('#eqf').onsubmit = async e => { e.preventDefault(); const v = k => $('#eq_' + k).value.trim(); const m = $('#eqm');
    if (!v('nome')) { m.className = 'msg err'; m.textContent = 'Informe o nome.'; return; }
    const ruim = LINKS_EQ.map(([k, t]) => v(k) && !urlSegura(v(k)) ? t : '').filter(Boolean);
    if (ruim.length) { m.className = 'msg err'; m.textContent = `O link de ${ruim.join(', ')} precisa começar com https://`; return; }
    const d = { nome: v('nome'), papel: v('papel'), formacao: v('formacao'), instituicao: v('instituicao'), registro: v('registro'), bio: v('bio'), foto_url: v('foto_url') || null, ordem: +v('ordem') || 0 };
    LINKS_EQ.forEach(([k]) => d[k] = v(k) || null); if (x.id) d.id = x.id;
    try { await api.saveEquipe(d); SND('success'); toast('<div><b>Salvo ✅</b><small>Já aparece em Quem faz.</small></div>', 2000); adminEquipe(); }
    catch (err) { m.className = 'msg err'; m.textContent = traduz(err); } };
}
window.adminEquipe = adminEquipe;

PAG.contato = async () => {
  setTint('#dcf3ff'); const em = C.email || EMP.email;
  app.innerHTML = `<div class="wrap page">${migalha([['Início', '#'], ['Contato']])}
    ${cabeca('💬 contato', 'Fale com a gente', 'Dúvidas, acesso, sugestões de conteúdo ou parcerias.', ['chat', 'heart', 'sparkle'], '#dcf3ff', 'var(--sky)')}
    <div class="contatos">
      ${C.whatsapp ? `<a class="contc" href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener" style="--cc:#7bd389"><span>💬</span><div><small>WhatsApp</small><b>${esc(String(C.whatsapp).replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3'))}</b></div></a>` : ''}
      ${em ? `<a class="contc" href="mailto:${esc(em)}" style="--cc:var(--lilac)"><span>✉️</span><div><small>E-mail</small><b>${esc(em)}</b></div></a>` : ''}</div>
    <div class="passos" style="margin-top:22px"><div class="passo"><b>🔓 Acesso e pagamento</b><p>Mande o e-mail da sua conta junto com a mensagem. Veja também os <a href="#planos">planos</a>.</p></div>
      <div class="passo"><b>🚩 Erro em um material</b><p>Use o botão <b>Reportar erro</b> no fim do material: chega direto para a gente.</p></div>
      <div class="passo"><b>🔒 Seus dados</b><p>Pedidos sobre dados pessoais (LGPD): veja a <a href="#privacidade">Política de Privacidade</a>.</p></div></div></div>`;
};

PAG.planos = async () => {
  setTint('#f1f3f5');
  const items = await catalogo(), n = k => items.filter(i => i.kind === k).length;
  const gratis = ['resumo', 'flashcards', 'questoes', 'caso'].map(k => items.find(i => i.kind === k && i.is_free)).filter(Boolean);
  const dep = (C.depoimentos || []).filter(d => d.texto);
  const planos = (C.planos || []).filter(p => p && p.nome);
  const wa = plano => C.whatsapp ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(`Olá! Quero o plano ${plano} do ${C.siteName || 'Med por Gen Z'}.${S.user ? ' E-mail da minha conta: ' + S.user.email : ''}`)}` : '';
  const dur = m => !m ? '' : m === 1 ? '1 mês de acesso' : m === 12 ? '12 meses de acesso' : `${m} meses de acesso`;
  const INCLUI = ['Todos os resumos, textos e PDFs', 'Flashcards com revisão espaçada', 'Banco de questões comentadas e simulados', 'Casos clínicos interativos e trilhas', 'Caderno de erros, anotações, grifos e modo prova', 'Novos materiais que forem publicados no período'];
  const card = p => { const link = urlSegura(p.link) || ''; const alvo = link || wa(p.nome);
    return `<div class="plano ${p.destaque ? 'dest' : ''}">${p.destaque ? '<span class="pl-sel">Mais escolhido</span>' : ''}<h3>${esc(p.nome)}</h3><small>${esc(dur(+p.meses))}</small>
      <div class="pl-preco">${p.preco ? esc(p.preco) : '<span>Consulte o valor</span>'}</div>${p.detalhe ? `<small class="pl-det">${esc(p.detalhe)}</small>` : ''}
      <ul>${INCLUI.map(t => `<li>✓ ${t}</li>`).join('')}</ul>
      ${S.member ? '<span class="btn" aria-disabled="true">Você já tem acesso</span>' : alvo ? `<a class="btn ${p.destaque ? 'pri' : ''}" href="${esc(alvo)}" target="_blank" rel="noopener">${link ? 'Assinar' : 'Pedir pelo WhatsApp'}</a>` : ''}</div>`; };
  const CMP = [['Materiais marcados como grátis', 1, 1], ['Todos os resumos, PDFs e videoaulas', 0, 1], ['Flashcards com revisão espaçada', 0, 1], ['Questões comentadas e simulados', 0, 1], ['Casos clínicos e trilhas', 0, 1], ['Progresso salvo em qualquer aparelho', 1, 1], ['Glossário, literatura e kit de plantão', 1, 1]];
  const FAQ = [['Como recebo o acesso?', `Crie sua conta com seu e-mail e faça o pagamento${C.payLink || planos.some(p => p.link) ? ' pelo link do plano' : ''}. ${planos.some(p => p.link) ? '' : 'Envie o comprovante pelo WhatsApp com o e-mail da conta. '}O acesso é liberado no e-mail da sua conta ${esc(C.liberacao || 'assim que o pagamento for confirmado')}.`],
    ['O que acontece quando o plano termina?', 'O acesso ao conteúdo exclusivo é pausado. Sua conta, seu progresso, anotações e conquistas continuam guardados e voltam quando você renovar.'],
    ['A renovação é automática?', 'Não. Avisamos quando o acesso estiver perto de vencer e você escolhe se quer renovar.'],
    ['Posso desistir?', 'Sim. Na compra pela internet, você pode desistir em até 7 dias da contratação ou da liberação do acesso e receber o valor de volta (art. 49 do Código de Defesa do Consumidor).'],
    ['Funciona no celular?', 'Sim, e dá para instalar como aplicativo na tela inicial, de graça.'],
    ['Substitui os livros e as aulas?', 'Não. É material de apoio para estudar e revisar. Veja nossa <a href="#literatura">literatura recomendada</a>.'],
    ['Posso dividir a conta?', 'Não. A conta é pessoal e intransferível, e os materiais trazem o seu e-mail como marca d’água.']];
  app.innerHTML = `<div class="planos">
    <section class="pl-hero"><div class="wrap"><span class="pill">acesso completo</span><h1>Estude medicina <mark>sem enrolação</mark></h1>
      <p>Resumos, flashcards com revisão espaçada, questões comentadas, casos clínicos e trilhas, do ciclo básico ao internato, no computador e no celular.</p>
      <div class="cta">${S.member ? '<a class="btn pri" href="#">Você já tem acesso. Bora estudar →</a>' : '<a class="btn pri" href="#pl-planos">Ver planos</a><a class="btn ghost" href="#explorar">Ver o acervo</a>'}</div><span class="pl-stk" aria-hidden="true"><i>${STK.steth}</i><i>${STK.ecg}</i><i>${STK.micro}</i><i>${STK.brain}</i></span></div></section>
    <div class="wrap page">
      <h2 class="sec">Como funciona</h2>
      <div class="pl-passos"><div><b>1</b><span>Crie sua conta</span><small>Grátis, com seu e-mail. ${S.user ? '✓ Feito' : '<a href="#criar">Criar conta</a>'}</small></div>
        <div><b>2</b><span>Escolha o plano e pague</span><small>${planos.some(p => p.link) ? 'Pelo link do plano, com segurança.' : 'Pelo WhatsApp: você recebe os dados para pagamento e envia o comprovante.'}</small></div>
        <div><b>3</b><span>Acesso liberado</span><small>No e-mail da sua conta, ${esc(C.liberacao || 'assim que o pagamento for confirmado')}.</small></div></div>
      ${planos.length && !S.member ? `<h2 class="sec" id="pl-planos">${planos.length === 1 ? 'Plano' : 'Planos'}</h2><p class="dica-p">${planos.length === 1 ? 'No momento, apenas o plano mensal está disponível. Ele dá acesso a <b>todo o conteúdo</b>' : 'Todos os planos dão acesso a <b>todo o conteúdo</b>; muda só o tempo de acesso'}. Sem renovação automática.</p><div class="pl-grid">${planos.map(card).join('')}</div>` : !S.member ? `<div id="pl-planos">${paywall()}</div>` : ''}
      <h2 class="sec">Grátis x acesso completo</h2>
      <div class="pl-cmp"><table><thead><tr><th></th><th>Conta grátis</th><th>Acesso completo</th></tr></thead><tbody>${CMP.map(([t, g, a]) => `<tr><td>${t}</td><td>${g ? '✓' : '—'}</td><td>${a ? '✓' : '—'}</td></tr>`).join('')}</tbody></table></div>
      <div class="stats pl-stats">${[['resumo', 'resumos', 'var(--lime)'], ['flashcards', 'decks de flashcards', 'var(--sky)'], ['questoes', 'listas de questões', 'var(--sun)'], ['caso', 'casos clínicos', '#7fe3c2'], ['video', 'videoaulas', 'var(--lilac)']].filter(([k]) => n(k)).map(([k, t, c]) => `<div style="--c:${c}"><b>${n(k)}</b><span>${t}</span></div>`).join('')}<div style="--c:#e3eaf0"><b>${Object.values(AREAS).flat().length}</b><span>matérias organizadas</span></div></div>
      ${gratis.length ? `<h2 class="sec">Experimente antes</h2><p class="dica-p">Abra um material grátis de cada tipo e veja como funciona.</p>${gridHTML(gratis)}` : ''}
      ${dep.length ? `<h2 class="sec">Quem estuda aqui</h2><div class="deps">${dep.map(d => `<blockquote class="dep"><p>“${esc(d.texto)}”</p><cite>${esc(d.nome)}${d.info ? ' · ' + esc(d.info) : ''}</cite></blockquote>`).join('')}</div>` : ''}
      <h2 class="sec">Perguntas frequentes</h2><div class="faq">${FAQ.map(([p, r]) => `<details><summary>${p}</summary><p>${r}</p></details>`).join('')}</div>
      <p class="dica-p" style="text-align:center;margin-top:24px"><a href="#termos">Termos de Uso</a> · <a href="#privacidade">Privacidade</a> · <a href="#contato">Contato</a></p></div></div>`;
  $('a[href="#pl-planos"]')?.addEventListener('click', e => { e.preventDefault(); document.getElementById('pl-planos')?.scrollIntoView({ behavior: 'smooth' }); });
  reveal(app);
};

// ───────── painel do administrador: números e reportes ─────────
async function adminNumeros() {
  $('#adm').innerHTML = '<p>Calculando…</p>';
  const [mem, profs, mats, reps, avs, alun] = await Promise.all([api.members().catch(() => []), api.profiles().catch(() => []), api.allMaterials().catch(() => []), api.reportes().catch(() => []), api.avisos().catch(() => []), api.alunosDados().catch(() => [])]);
  const hoje = hojeStr(), em = d => Math.ceil((new Date(d + 'T12:00') - new Date(hoje + 'T12:00')) / 864e5);
  const ativos = mem.filter(x => !x.expires_at || x.expires_at >= hoje), venc = mem.filter(x => x.expires_at && em(x.expires_at) >= 0 && em(x.expires_at) <= 7).sort((a, b) => a.expires_at.localeCompare(b.expires_at));
  const vencidos = mem.filter(x => x.expires_at && em(x.expires_at) < 0 && em(x.expires_at) >= -30);
  const pOf = e => profs.find(p => (p.email || '').toLowerCase() === e);
  const agora = new Date().toISOString(), agend = mats.filter(m => m.publish_at && m.publish_at > agora), pub = mats.filter(m => m.published && !(m.publish_at && m.publish_at > agora));
  const sete = new Set(Array.from({ length: 7 }, (_, i) => somaDias(hoje, -i)));
  const ativos7 = alun.filter(a => (a.dados?.dias || []).some(d => sete.has(d))).length;
  const cont = (f) => { const o = {}; alun.forEach(a => Object.entries(f(a.dados || {}) || {}).forEach(([id, v]) => { if (v && v.on) o[id] = (o[id] || 0) + 1; })); return Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 8); };
  const tit = id => mats.find(m => String(m.id) === String(id))?.title || '(material removido)';
  const maisEst = cont(d => d.est), maisFav = cont(d => d.fav);
  const qm = {}; alun.forEach(a => Object.values(a.dados?.q || {}).forEach(v => { const x = qm[v.m] ||= { t: 0, e: 0 }; x.t++; if (!v.ok) x.e++; }));
  const dif = Object.entries(qm).filter(([, x]) => x.t >= 3).sort((a, b) => b[1].e / b[1].t - a[1].e / a[1].t).slice(0, 8);
  const avC = {}; avs.forEach(a => avC[a.categoria] = (avC[a.categoria] || 0) + 1);
  const ind = {}; profs.forEach(p => { if (p.indicado_por) ind[p.indicado_por] = (ind[p.indicado_por] || 0) + 1; });
  const indicador = code => profs.find(p => String(p.id || '').replace(/-/g, '').startsWith(code));
  const renova = x => { const p = pOf(x.email), tel = p?.telefone; const msg = `Oi${p?.nome ? ', ' + primeiro(p.nome) : ''}! Seu acesso ao ${C.siteName || 'site'} vence em ${new Date(x.expires_at + 'T12:00').toLocaleDateString('pt-BR')}. Quer renovar? 💚`;
    return tel ? `${telWa(tel)}?text=${encodeURIComponent(msg)}` : `mailto:${x.email}?subject=${encodeURIComponent('Seu acesso ao ' + (C.siteName || 'site'))}&body=${encodeURIComponent(msg)}`; };
  const bar = (n, max) => `<span class="nbar"><i style="width:${pct(n, max || 1)}%"></i></span>`;
  const lista = (l, f) => l.length ? `<div class="nlist">${l.map(f).join('')}</div>` : '<small class="mute">Sem dados ainda.</small>';
  $('#adm').innerHTML = `<div class="kpis">${[['Alunos ativos', ativos.length, 'var(--lime)'], ['Cadastrados', profs.length, 'var(--sky)'], ['Estudaram nos últimos 7 dias', ativos7, 'var(--pink)'], ['Vencem em 7 dias', venc.length, 'var(--sun)'], ['Materiais publicados', pub.length, 'var(--lilac)'], ['Agendados', agend.length, '#ffe1c4'], ['Erros reportados (abertos)', reps.filter(r => !r.resolvido).length, '#ffb3a8'], ['Pedidos “me avise”', avs.length, '#7fe3c2']].map(([t, v, c]) => `<div class="kpi" style="--cc:${c}"><b>${v}</b><small>${t}</small></div>`).join('')}</div>
    <div class="ngrid">
    <div class="panel"><h2>⏰ Vencendo em 7 dias</h2>${lista(venc, x => `<div class="nli"><span><b>${esc(pOf(x.email)?.nome || x.nome || x.email)}</b><small>${esc(x.email)} · ${em(x.expires_at) === 0 ? 'vence hoje' : 'em ' + em(x.expires_at) + (em(x.expires_at) === 1 ? ' dia' : ' dias')}</small></span><a class="btn sm" href="${esc(renova(x))}" target="_blank" rel="noopener">💬 Avisar</a><button class="btn sm pri" type="button" data-r30="${esc(x.email)}">+30 dias</button></div>`)}
      ${vencidos.length ? `<h3>Venceram nos últimos 30 dias</h3>${lista(vencidos, x => `<div class="nli"><span><b>${esc(pOf(x.email)?.nome || x.nome || x.email)}</b><small>venceu em ${new Date(x.expires_at + 'T12:00').toLocaleDateString('pt-BR')}</small></span><a class="btn sm" href="${esc(renova(x))}" target="_blank" rel="noopener">💬 Chamar</a></div>`)}` : ''}</div>
    <div class="panel"><h2>📚 Mais estudados</h2>${lista(maisEst, ([id, n]) => `<div class="nli"><span><b>${esc(tit(id))}</b>${bar(n, maisEst[0][1])}</span><em>${n}</em></div>`)}
      <h3>♥ Mais favoritados</h3>${lista(maisFav, ([id, n]) => `<div class="nli"><span><b>${esc(tit(id))}</b>${bar(n, maisFav[0][1])}</span><em>${n}</em></div>`)}</div>
    <div class="panel"><h2>🎯 Questões em que mais erram</h2><p class="dica-p">Ótimo tema para post, aula ou revisão.</p>${lista(dif, ([id, x]) => `<div class="nli"><span><b>${esc(tit(id))}</b>${bar(x.e, x.t)}</span><em>${pct(x.e, x.t)}% de erro · ${x.t}</em></div>`)}</div>
    <div class="panel"><h2>🔔 Matérias mais pedidas</h2><p class="dica-p">Alunos pediram aviso quando sair material.</p>${lista(Object.entries(avC).sort((a, b) => b[1] - a[1]).slice(0, 10), ([c, n]) => `<div class="nli"><span><b>${esc(catLabel(c))}</b><small>${esc(splitCat(c)[0])}</small></span><em>${n}</em></div>`)}</div>
    <div class="panel"><h2>💌 Indicações</h2><p class="dica-p">Quem trouxe novos cadastros pelo link de indicação. Libere o bônus em Alunos.</p>${lista(Object.entries(ind).sort((a, b) => b[1] - a[1]), ([code, n]) => { const p = indicador(code); return `<div class="nli"><span><b>${esc(p?.nome || p?.email || 'código ' + code)}</b><small>${esc(p?.email || '')}</small></span><em>${n} ${n === 1 ? 'cadastro' : 'cadastros'}</em></div>`; })}</div>
    <div class="panel"><h2>⏰ Publicações agendadas</h2>${lista(agend.sort((a, b) => a.publish_at.localeCompare(b.publish_at)), m => `<div class="nli"><span><b>${esc(m.title)}</b><small>${new Date(m.publish_at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</small></span></div>`)}</div>
    </div>`;
  $('#adm').querySelectorAll('[data-r30]').forEach(b => b.onclick = async () => { const x = mem.find(y => y.email === b.dataset.r30); const base = new Date(x.expires_at + 'T12:00'); base.setDate(base.getDate() + 30);
    try { await api.saveMember({ ...x, expires_at: base.toLocaleDateString('sv') }); SND('success'); adminNumeros(); } catch (err) { toast(`<div><b>Erro</b><small>${esc(traduz(err))}</small></div>`); } });
}
async function adminReportes() {
  const l = await api.reportes().catch(e => { $('#adm').innerHTML = `<div class="msg err">${esc(traduz(e))} · Rode o fase3.sql no Supabase.</div>`; return null; }); if (!l) return;
  const abertos = l.filter(r => !r.resolvido), feitos = l.filter(r => r.resolvido);
  const li = r => `<div class="li"><span class="t"><b>${esc(r.titulo || 'Material')}</b><small>${new Date(r.created_at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}${r.email ? ' · ' + esc(r.email) : ''}</small><span class="reptxt">${esc(r.texto)}</span></span>
    <a class="btn sm" href="#m-${esc(r.material_id)}">Abrir</a><button class="btn sm ${r.resolvido ? '' : 'pri'}" type="button" data-rs="${esc(r.id)}" data-v="${r.resolvido ? '' : '1'}">${r.resolvido ? 'Reabrir' : '✓ Resolvido'}</button></div>`;
  $('#adm').innerHTML = `<div class="panel"><h2>🚩 Erros reportados (${abertos.length} abertos)</h2><div class="list">${abertos.map(li).join('') || '<div class="empty">Nenhum aviso aberto. 🎉</div>'}</div>
    ${feitos.length ? `<details style="margin-top:16px"><summary>Resolvidos (${feitos.length})</summary><div class="list">${feitos.map(li).join('')}</div></details>` : ''}</div>`;
  $('#adm').querySelectorAll('[data-rs]').forEach(b => b.onclick = async () => { await api.resolverReporte(b.dataset.rs, !!b.dataset.v).catch(() => { }); SND('pop'); adminReportes(); });
}

// envio de imagens no painel (flashcards, resumos…)
function bindImagemAdmin() {
  const bt = $('#mimg'), inp = $('#mimgf'); if (!bt || !inp) return;
  bt.onclick = () => inp.click();
  inp.onchange = async () => { const f = inp.files[0]; if (!f) return; const ta = $('#mb');
    if (!/^image\//.test(f.type)) { toast('<div><b>Escolha uma imagem</b><small>JPG, PNG, WEBP ou GIF.</small></div>'); return; }
    if (f.size > 5 * 1024 * 1024) { toast('<div><b>Imagem muito grande</b><small>Use uma de até 5 MB.</small></div>'); return; }
    bt.disabled = true; bt.textContent = 'Enviando…';
    try { const url = await api.uploadImagem(f); const pos = ta.selectionStart ?? ta.value.length;
      const tag = `![${f.name.replace(/\.[^.]+$/, '').replace(/[[\]]/g, '')}](${url})`;
      ta.value = ta.value.slice(0, pos) + tag + ta.value.slice(pos); ta.focus(); ta.selectionStart = ta.selectionEnd = pos + tag.length; ta.dispatchEvent(new Event('input'));
      SND('success'); toast('<div><b>Imagem inserida 📷</b><small>Ela entra onde o cursor estava.</small></div>', 2400); }
    catch (err) { toast(`<div><b>Não deu para enviar</b><small>${esc(traduz(err))}</small></div>`, 4000); }
    finally { bt.disabled = false; bt.textContent = '📷 Inserir imagem'; inp.value = ''; } };
}

Object.assign(window, { esqueleto, pagina404, extraHome, posMaterial, leitorHTML, botaoTema, alternarTema, pomoInit, adminNumeros, adminReportes, bindImagemAdmin, validaCaso, parseGlossario, codigoIndicacao });
