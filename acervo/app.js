{
const C = window.CONFIG || {};
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DEMO = !C.supabaseUrl || C.supabaseUrl.includes('SEU-PROJETO') || !C.supabaseAnonKey || C.supabaseAnonKey.includes('COLE');
const KIND = {
  resumo: ['Resumo', '<path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7"/>'],
  video: ['Videoaula', '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'],
  pdf: ['PDF', '<path d="M6 3h9l4 4v14H6z M14 3v5h5"/><path d="M9 14h6 M9 17h4"/>'],
  link: ['Link', '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1 M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>']
};
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${(KIND[k] || KIND.resumo)[1]}</svg>`;
const heroTitle = t => { const m = t.match(/^(.*?)(Gen\s?Z)$/i); return m ? `${esc(m[1])}<mark>${esc(m[2])}</mark>` : esc(t); };
const PAL = ['var(--lime)', 'var(--pink)', 'var(--sky)', 'var(--lilac)', 'var(--sun)'];
const catColor = c => { let h = 0; for (const ch of String(c || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return PAL[h % PAL.length]; };
const SEP = ' › ';
const AREAS = C.areas || {};
const splitCat = c => { const [a, d] = String(c || '').split(SEP); return [a || '', d || '']; };
const catLabel = c => { const [a, d] = splitCat(c); return d || a; };
const areaColor = a => { const i = Object.keys(AREAS).indexOf(a); return i >= 0 ? PAL[i % PAL.length] : catColor(a); };
const cardSticker = i => { const [a, d] = splitCat(i.category); let t = themeOf(d); if (!t.m) t = themeOf(a); let h = 0; for (const ch of String(i.id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return STK[t.sk[h % t.sk.length]]; };
const fmtDate = d => d ? new Date(d).toLocaleDateString('pt-BR') : '';
const waLink = () => C.whatsapp ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(C.whatsMsg || '')}` : '';

// ───────── acesso aos dados: Supabase ou demonstração ─────────
let api;
if (!DEMO) {
  const sb = supabase.createClient(C.supabaseUrl, C.supabaseAnonKey);
  const must = ({ data, error }) => { if (error) throw error; return data; };
  api = {
    onAuth: cb => sb.auth.onAuthStateChange(ev => { setTimeout(() => cb(ev), 0); }),
    user: async () => (await sb.auth.getUser()).data.user,
    isAdmin: async () => !!must(await sb.rpc('is_admin')),
    isMember: async () => !!must(await sb.rpc('is_member')),
    catalog: async () => must(await sb.from('catalog').select('*').order('created_at', { ascending: false })),
    material: async id => must(await sb.from('materials').select('*').eq('id', id).maybeSingle()),
    allMaterials: async () => must(await sb.from('materials').select('*').order('created_at', { ascending: false })),
    saveMaterial: async (m, file) => {
      if (file) {
        const path = `${Date.now()}-${file.name.normalize('NFD').replace(/[^\w.-]+/g, '_')}`;
        must(await sb.storage.from('materiais').upload(path, file, { contentType: file.type || undefined }));
        m.file_path = path;
      }
      const { id, ...rest } = m;
      return id ? must(await sb.from('materials').update(rest).eq('id', id).select().single())
                : must(await sb.from('materials').insert(rest).select().single());
    },
    deleteMaterial: async m => {
      if (m.file_path) await sb.storage.from('materiais').remove([m.file_path]);
      must(await sb.from('materials').delete().eq('id', m.id));
    },
    members: async () => must(await sb.from('members').select('*').order('created_at', { ascending: false })),
    saveMember: async m => must(await sb.from('members').upsert(m)),
    deleteMember: async email => must(await sb.from('members').delete().eq('email', email)),
    fileUrl: async path => must(await sb.storage.from('materiais').createSignedUrl(path, 3600)).signedUrl,
    signIn: async (email, password) => must(await sb.auth.signInWithPassword({ email, password })),
    signUp: async (email, password) => must(await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })),
    reset: async email => must(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname + '#senha' })),
    newPassword: async password => must(await sb.auth.updateUser({ password })),
    signOut: async () => sb.auth.signOut()
  };
} else {
  $('#demo').hidden = false;
  const now = Date.now();
  let mats = [
    { id: 'd1', title: 'Insuficiência cardíaca: classificação e manejo', category: 'Clínica Médica › Cardiologia', kind: 'resumo', description: 'Classificação NYHA e ACC/AHA, sinais clínicos e pilares do tratamento.', body: '## Pontos-chave\n\n- Exemplo de resumo em texto.\n- Aceita **negrito**, listas, tabelas e imagens.\n\n> Dica: escreva em Markdown no painel do administrador.', is_free: true, published: true, created_at: now },
    { id: 'd2', title: 'Semiologia do tórax', category: 'Clínica Médica › Semiologia', kind: 'video', description: 'Inspeção, palpação, percussão e ausculta.', video_url: '', is_free: false, published: true, created_at: now - 864e5 },
    { id: 'd3', title: 'Antibióticos: mapa de espectro', category: 'Ciclo Básico › Farmacologia', kind: 'pdf', description: 'Tabela-resumo para revisão rápida.', is_free: false, published: true, created_at: now - 2 * 864e5 },
    { id: 'd4', title: 'Helmintíases: nematódeos e platelmintos', category: 'Ciclo Básico › Parasitologia', kind: 'resumo', description: 'Ciclos, clínica e tratamento.', body: 'Conteúdo de exemplo.', is_free: false, published: true, created_at: now - 3 * 864e5 },
    { id: 'd5', title: 'Fisiologia cardíaca: ciclo e débito', category: 'Ciclo Básico › Fisiologia', kind: 'video', description: 'Pré-carga, pós-carga e contratilidade sem decoreba.', is_free: true, published: true, created_at: now - 4 * 864e5 },
    { id: 'd6', title: 'Bronquiolite na emergência', category: 'Pediatria › Pneumopediatria', kind: 'resumo', description: 'Quando internar, o que fazer e o que não fazer.', body: 'Conteúdo de exemplo.', is_free: false, published: true, created_at: now - 5 * 864e5 },
    { id: 'd7', title: 'Abdome agudo: como não se perder', category: 'Cirurgia › Cirurgia Geral', kind: 'pdf', description: 'Fluxograma de abordagem.', is_free: false, published: true, created_at: now - 6 * 864e5 },
    { id: 'd8', title: 'Pré-natal de baixo risco', category: 'Ginecologia e Obstetrícia › Obstetrícia', kind: 'resumo', description: 'Consultas, exames por trimestre e suplementação.', body: 'Conteúdo de exemplo.', is_free: true, published: true, created_at: now - 7 * 864e5 },
    { id: 'd9', title: 'Sangramento uterino anormal', category: 'Ginecologia e Obstetrícia › Ginecologia', kind: 'video', description: 'PALM-COEIN sem decoreba.', is_free: false, published: true, created_at: now - 8 * 864e5 },
    { id: 'd10', title: 'Marcos do desenvolvimento', category: 'Pediatria › Puericultura', kind: 'pdf', description: 'Do sorriso social aos primeiros passos.', is_free: false, published: true, created_at: now - 9 * 864e5 }
  ];
  let mem = [{ email: 'aluno@exemplo.com', nome: 'Aluno de exemplo', expires_at: null, created_at: now }];
  let logged = false; const subs = [];
  const fire = () => subs.forEach(f => f());
  api = {
    onAuth: cb => subs.push(cb),
    user: async () => logged ? { email: 'admin@exemplo.com' } : null,
    isAdmin: async () => logged, isMember: async () => logged,
    catalog: async () => mats.filter(m => m.published),
    material: async id => { const m = mats.find(x => x.id === id); return m && (m.is_free || logged) ? m : null; },
    allMaterials: async () => mats,
    saveMaterial: async (m, file) => { if (file) m.file_path = file.name; if (m.id) mats = mats.map(x => x.id === m.id ? { ...x, ...m } : x); else mats.unshift({ ...m, id: 'n' + Date.now(), created_at: Date.now() }); },
    deleteMaterial: async m => { mats = mats.filter(x => x.id !== m.id); },
    members: async () => mem,
    saveMember: async m => { mem = [m, ...mem.filter(x => x.email !== m.email)]; },
    deleteMember: async email => { mem = mem.filter(x => x.email !== email); },
    fileUrl: async () => '',
    signIn: async () => { logged = true; fire(); }, signUp: async () => { logged = true; fire(); },
    reset: async () => {}, newPassword: async () => {}, signOut: async () => { logged = false; fire(); }
  };
}

// ───────── estado ─────────
const S = { user: null, admin: false, member: false, area: 'Todas', disc: '', q: '' };
async function refreshAuth() {
  S.user = await api.user().catch(() => null);
  S.admin = S.user ? await api.isAdmin().catch(() => false) : false;
  S.member = S.user ? await api.isMember().catch(() => false) : false;
  renderNav();
}
function renderNav() {
  $('#brandName').innerHTML = esc(C.siteName || 'Acervo').replace(/(Gen\s?Z)$/i, '<b>$1</b>');
  document.title = C.siteName || 'Acervo';
  $('#nav').innerHTML = [
    `<a class="btn sm" href="#">Materiais</a>`,
    S.admin ? `<a class="btn sm dark" href="#admin">Painel</a>` : '',
    S.user ? `<button class="btn sm" id="out" type="button">Sair</button>` : `<a class="btn sm pri" href="#entrar">Entrar</a>`
  ].join('');
  $('#out')?.addEventListener('click', async () => { await api.signOut(); location.hash = ''; });
  $('#foot').innerHTML = `${esc(C.siteName || 'Acervo')} · Material de estudo · não substitui livros-texto, diretrizes nem a avaliação médica individual.`;
}
const paywall = () => `<div class="wall">
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ff5d4a" stroke-width="2"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
  <h2>Conteúdo exclusivo da galera 💚</h2>
  <p>${S.user ? 'Sua conta ainda não tem acesso liberado.' : 'Entre na sua conta ou peça seu acesso.'}${C.price ? ` Acesso: <b>${esc(C.price)}</b>.` : ''}</p>
  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
    ${S.user ? '' : '<a class="btn dark" href="#entrar">Entrar</a>'}
    ${C.payLink ? `<a class="btn pri" href="${esc(C.payLink)}" target="_blank" rel="noopener">Pagar acesso</a>` : ''}
    ${waLink() ? `<a class="btn" href="${esc(waLink())}" target="_blank" rel="noopener">${C.payLink ? 'Enviar comprovante' : 'Pedir acesso'} no WhatsApp</a>` : ''}
  </div>
  ${S.user ? `<p style="font-size:14px;color:var(--mute);margin-bottom:0">Informe o e-mail da sua conta: <b>${esc(S.user.email)}</b></p>` : ''}
</div>`;

// ───────── telas ─────────
async function home() {
  const items = await api.catalog().catch(e => { app.innerHTML = errBox(e); return null; });
  if (!items) return;
  const used = [...new Set(items.map(i => splitCat(i.category)[0]).filter(Boolean))];
  const areas = ['Todas', ...Object.keys(AREAS).filter(a => used.includes(a)), ...used.filter(a => !(a in AREAS))];
  if (!areas.includes(S.area)) { S.area = 'Todas'; S.disc = ''; }
  const count = k => items.filter(i => i.kind === k).length;
  app.innerHTML = `
  <section class="hero"><div class="wrap">
    <div class="hero-txt">
      <span class="pill">🩺 feito por estudante, pra estudante</span>
      <h1>${heroTitle(C.siteName || 'Acervo')}</h1>
      <p>${esc(C.tagline || '')}</p>
      <div class="cta">
        ${S.member ? '<a class="btn pri" href="#lista">Bora estudar →</a>' : `<a class="btn pri" href="#acesso">Quero acesso →</a>`}
        ${S.user ? '' : '<a class="btn ghost" href="#entrar">Já sou aluno</a>'}
      </div>
      <div class="stats"><div style="--c:var(--lime)"><b>${count('resumo')}</b><span>resumos</span></div><div style="--c:var(--pink)"><b>${count('video')}</b><span>videoaulas</span></div><div style="--c:var(--sky)"><b>${count('pdf') + count('link')}</b><span>PDFs e links</span></div></div>
    </div>
    <div class="art" aria-hidden="true">
      <div class="stk s1"><svg viewBox="0 0 120 120"><path d="M60 102S14 74 14 42a24 24 0 0 1 46-10 24 24 0 0 1 46 10c0 32-46 60-46 60z" fill="#ff6fb5" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M30 52h16l7-14 10 28 8-18 4 4h15" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="stk s2"><svg viewBox="0 0 120 120"><g transform="rotate(-35 60 60)"><rect x="34" y="16" width="52" height="88" rx="26" fill="#fff" stroke="#111" stroke-width="6"/><path d="M34 60h52v18a26 26 0 0 1-52 0z" fill="#c8ff3d" stroke="#111" stroke-width="6" stroke-linejoin="round"/></g></svg></div>
      <div class="stk s3"><svg viewBox="0 0 120 120"><path d="M58 20c-14-6-30 2-32 16-12 2-18 16-12 26-6 10 0 24 12 26 4 12 18 16 28 10 4 4 8 4 10 2V20z" fill="#b59bff" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M62 20c14-6 30 2 32 16 12 2 18 16 12 26 6 10 0 24-12 26-4 12-18 16-28 10-4 4-8 4-10 2V20z" fill="#b59bff" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M60 22v78M36 46c8 0 12 6 12 12M84 46c-8 0-12 6-12 12" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/></svg></div>
      <div class="stk s4"><svg viewBox="0 0 120 120"><path d="M30 18v30a30 30 0 0 0 60 0V18" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="16" r="7" fill="#111"/><circle cx="90" cy="16" r="7" fill="#111"/><path d="M60 78v10a16 16 0 0 0 32 0v-6" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="92" cy="74" r="13" fill="#5ad1ff" stroke="#111" stroke-width="6"/></svg></div>
      <div class="note">resumo <s>chato</s><br>que cola na mente ✨</div>
    </div>
  </div>
  <div class="marquee" aria-hidden="true"><div>${Array(2).fill(['Cardio','Neuro','Farmaco','Semiologia','Pediatria','Parasito','Clínica Médica','Cirurgia','Imuno','GO']).flat().map(t => `<span>${t}</span><i>✦</i>`).join('')}</div></div></section>
  <section class="cat" id="lista"><div class="wrap">
    <div class="bar"><h2>Bora <mark>estudar</mark></h2><input class="search" id="q" type="search" placeholder="🔎 Busca aí: IC, AVC, antibiótico…" aria-label="Buscar" value="${esc(S.q)}"></div>
    <div class="tabsbar" role="tablist">${areas.map(a => `<button class="atab" role="tab" type="button" data-a="${esc(a)}" aria-selected="${a === S.area}" style="--cc:${a === 'Todas' ? '#fff' : areaColor(a)}"><span class="mini">${STK[a === 'Todas' ? 'sparkle' : themeOf(a).sk[0]]}</span>${esc(a)}<small>${a === 'Todas' ? items.length : items.filter(i => splitCat(i.category)[0] === a).length}</small></button>`).join('')}</div>
    <div id="ahero"></div>
    <div class="chips" id="discs"></div>
    <div class="grid" id="grid"></div>
  </div></section>`;
  const draw = () => {
    const q = S.q.trim().toLowerCase();
    const discs = S.area === 'Todas' ? [] : [...new Set(items.filter(i => splitCat(i.category)[0] === S.area).map(i => splitCat(i.category)[1]).filter(Boolean))];
    const th = themeOf(S.area);
    $('#ahero').innerHTML = S.area === 'Todas' ? '' : `<div class="areahero" style="--bgc:${th.bg};--cc:${areaColor(S.area)}">
      <div class="ah-txt"><span class="ah-kick">aba</span><h3>${esc(S.area)}</h3><p>${esc(th.tag)}</p></div>
      <div class="ah-art">${th.sk.map((k, n) => `<span class="ah-s ah${n}">${STK[k]}</span>`).join('')}</div>
      <span class="confete c1"></span><span class="confete c2"></span><span class="confete c3"></span></div>`;
    $('#discs').innerHTML = discs.length ? ['', ...discs].map(d => `<button class="chip" type="button" data-d="${esc(d)}" aria-pressed="${d === S.disc}">${d ? esc(d) : 'Tudo de ' + esc(S.area)}</button>`).join('') : '';
    $('#discs').querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => { S.disc = b.dataset.d; draw(); }));
    const list = items.filter(i => { const [a, d] = splitCat(i.category); return (S.area === 'Todas' || a === S.area) && (!S.disc || d === S.disc); }).filter(i => (!q || `${i.title} ${i.description || ''} ${i.category || ''}`.toLowerCase().includes(q)));
    $('#grid').innerHTML = list.length ? list.map(i => `<a class="card" href="#m-${esc(i.id)}" style="--cc:${areaColor(splitCat(i.category)[0])}">
      <span class="k">${ico(i.kind)} ${esc((KIND[i.kind] || KIND.resumo)[0])}${i.category ? ' · ' + esc(catLabel(i.category)) : ''}</span>
      <span class="cstk">${cardSticker(i)}</span>
      <h3>${esc(i.title)}</h3>${i.description ? `<p>${esc(i.description)}</p>` : ''}
      <span class="foot"><span>${fmtDate(i.created_at)}</span>${i.is_free ? '<span class="tag free">Grátis</span>' : (S.member ? '' : '<span class="tag lock">Alunos</span>')}</span></a>`).join('')
      : `<div class="empty">${items.length ? 'Nada encontrado com esse filtro.' : 'Nenhum material publicado ainda.'}</div>`;
  };
  draw();
  $('#q').addEventListener('input', e => { S.q = e.target.value; draw(); });
  app.querySelectorAll('.atab').forEach(b => b.addEventListener('click', () => { S.area = b.dataset.a; S.disc = ''; app.querySelectorAll('.atab').forEach(x => x.setAttribute('aria-selected', x === b)); draw(); }));
}

function embed(url) {
  if (!url) return '';
  let m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (m) return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}?rel=0" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Videoaula"></iframe></div>`;
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (m) return `<div class="video"><iframe src="https://player.vimeo.com/video/${m[1]}${m[2] ? '?h=' + m[2] : ''}" allow="fullscreen; picture-in-picture" allowfullscreen title="Videoaula"></iframe></div>`;
  return `<div class="video"><video src="${esc(url)}" controls controlslist="nodownload" preload="metadata"></video></div>`;
}

async function material(id) {
  app.innerHTML = `<div class="wrap page"><p>Carregando…</p></div>`;
  const cat = (await api.catalog().catch(() => [])).find(i => String(i.id) === id);
  const m = await api.material(id).catch(() => null);
  const head = m || cat;
  if (!head) { app.innerHTML = `<div class="wrap page"><a class="back" href="#">← Voltar</a><div class="empty">Material não encontrado.</div></div>`; return; }
  let body = '';
  if (!m) body = paywall();
  else {
    let fileUrl = '';
    if (m.file_path) fileUrl = await api.fileUrl(m.file_path).catch(() => '');
    const isVid = /\.(mp4|webm|mov)$/i.test(m.file_path || '');
    const isLink = m.kind === 'link' && m.video_url && !/youtu|vimeo/.test(m.video_url);
    body = (m.video_url && !isLink ? embed(m.video_url) : '') + (isLink ? `<p><a class="btn pri" href="${esc(m.video_url)}" target="_blank" rel="noopener">Abrir link</a></p>` : '') + (isVid && fileUrl ? embed(fileUrl) : '')
      + (m.body ? `<div class="prose">${DOMPurify.sanitize(marked.parse(m.body))}</div>` : '')
      + (fileUrl && !isVid ? `<p><a class="btn dark" href="${esc(fileUrl)}" target="_blank" rel="noopener">Abrir arquivo</a></p>${/\.pdf$/i.test(m.file_path) ? `<iframe class="pdf" src="${esc(fileUrl)}" title="PDF"></iframe>` : /\.(png|jpe?g|webp|gif)$/i.test(m.file_path) ? `<img src="${esc(fileUrl)}" alt="" style="max-width:100%;border-radius:12px">` : ''}` : '')
      + (DEMO && m.file_path === undefined && m.kind !== 'resumo' ? '<div class="empty">No modo de demonstração não há arquivo nem vídeo.</div>' : '');
  }
  const [ha] = splitCat(head.category); const hth = themeOf(ha);
  app.innerHTML = `<div class="wrap page"><a class="back" href="#">← Todos os materiais</a><article class="doc">
    ${ha ? `<div class="docband" style="--bgc:${hth.bg}"><span>${esc(ha)}</span>${hth.sk.slice(0, 3).map(k => `<i>${STK[k]}</i>`).join('')}</div>` : ''}
    <span class="tag ${head.is_free ? 'free' : 'lock'}">${head.is_free ? 'Grátis' : 'Alunos'}</span>
    <h1>${esc(head.title)}</h1>
    <div class="meta">${esc((KIND[head.kind] || KIND.resumo)[0])}${head.category ? ' · ' + esc(splitCat(head.category).filter(Boolean).join(' · ')) : ''} · ${fmtDate(head.created_at)}</div>
    ${head.description ? `<p style="font-size:18px;color:var(--ink2)">${esc(head.description)}</p>` : ''}
    ${body}</article></div>`;
}

function access() {
  app.innerHTML = `<div class="wrap page"><a class="back" href="#">← Voltar</a><div class="doc">${paywall()}
  <h2 style="margin-top:32px">Como funciona</h2>
  <ol class="prose"><li>Crie sua conta em <a href="#entrar">Entrar</a> com seu e-mail.</li>
  ${C.payLink ? '<li>Faça o pagamento pelo botão acima.</li><li>Envie o comprovante e o e-mail da conta pelo WhatsApp.</li>' : '<li>Peça seu acesso pelo WhatsApp informando o e-mail da conta.</li>'}
  <li>Assim que o acesso for liberado, todos os materiais abrem para você.</li></ol></div></div>`;
}

function login(mode = 'in') {
  const t = { in: ['Entrar', 'Entrar'], up: ['Criar conta', 'Criar conta'], reset: ['Recuperar senha', 'Enviar link'] }[mode];
  app.innerHTML = `<div class="wrap"><form class="box" id="f" novalidate>
    <h1>${t[0]}</h1>
    <label for="em">E-mail</label><input id="em" type="email" autocomplete="email" required>
    ${mode === 'reset' ? '' : `<label for="pw">Senha</label><input id="pw" type="password" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}" minlength="6" required>`}
    <button class="btn pri" style="width:100%;margin-top:18px" type="submit">${t[1]}</button>
    <div id="m"></div>
    <p style="font-size:15px;margin-bottom:0">${mode === 'in' ? '<a href="#criar">Criar conta</a> · <a href="#recuperar">Esqueci a senha</a>' : '<a href="#entrar">Já tenho conta</a>'}</p>
  </form></div>`;
  $('#f').addEventListener('submit', async e => {
    e.preventDefault(); const m = $('#m'); const email = $('#em').value.trim(); const pw = $('#pw')?.value;
    try {
      if (mode === 'in') { await api.signIn(email, pw); await refreshAuth(); location.hash = S.admin ? 'admin' : ''; }
      else if (mode === 'up') { await api.signUp(email, pw); m.className = 'msg'; m.textContent = 'Conta criada. Confirme pelo link enviado ao seu e-mail e depois entre.'; }
      else { await api.reset(email); m.className = 'msg'; m.textContent = 'Se o e-mail estiver cadastrado, você vai receber um link para criar uma nova senha.'; }
    } catch (err) { m.className = 'msg err'; m.textContent = traduz(err); }
  });
}
function newPassword() {
  app.innerHTML = `<div class="wrap"><form class="box" id="f"><h1>Nova senha</h1><label for="pw">Nova senha</label><input id="pw" type="password" autocomplete="new-password" minlength="6" required><button class="btn pri" style="width:100%;margin-top:18px">Salvar</button><div id="m"></div></form></div>`;
  $('#f').addEventListener('submit', async e => { e.preventDefault(); const m = $('#m'); try { await api.newPassword($('#pw').value); m.className = 'msg'; m.textContent = 'Senha alterada.'; } catch (err) { m.className = 'msg err'; m.textContent = traduz(err); } });
}
const traduz = e => { const s = e?.message || String(e); if (/Invalid login/i.test(s)) return 'E-mail ou senha incorretos.'; if (/not confirmed/i.test(s)) return 'Confirme seu e-mail pelo link que enviamos antes de entrar.'; if (/already registered/i.test(s)) return 'Este e-mail já tem conta. Use Entrar.'; if (/at least 6/i.test(s)) return 'A senha precisa ter pelo menos 6 caracteres.'; if (/rate limit/i.test(s)) return 'Muitas tentativas. Aguarde alguns minutos.'; return s; };
const errBox = e => `<div class="wrap page"><div class="msg err">Não foi possível carregar: ${esc(traduz(e))}</div></div>`;

// ───────── painel do administrador ─────────
async function admin(tab = 'materiais') {
  if (!S.admin) { app.innerHTML = `<div class="wrap page"><div class="wall"><h2>Área do administrador</h2><p>Entre com o e-mail de administrador.</p><a class="btn dark" href="#entrar">Entrar</a></div></div>`; return; }
  app.innerHTML = `<div class="wrap page"><h1 style="margin:0;font-size:36px;line-height:1.1">Painel</h1>
    <div class="tabs"><a class="btn sm ${tab === 'materiais' ? 'dark' : ''}" href="#admin">Materiais</a><a class="btn sm ${tab === 'alunos' ? 'dark' : ''}" href="#alunos">Alunos</a></div>
    <div id="adm"></div></div>`;
  tab === 'alunos' ? adminMembers() : adminMaterials();
}
async function adminMaterials(edit) {
  const all = await api.allMaterials().catch(e => { $('#adm').innerHTML = `<div class="msg err">${esc(traduz(e))}</div>`; return null; });
  if (!all) return;
  const m = edit || { title: '', category: '', kind: 'resumo', description: '', body: '', video_url: '', is_free: false, published: true };
  const [ma, md] = splitCat(m.category);
  const areaList = [...new Set([...Object.keys(AREAS), ...all.map(x => splitCat(x.category)[0]).filter(Boolean)])];
  const discsOf = a => [...new Set([...(AREAS[a] || []), ...all.filter(x => splitCat(x.category)[0] === a).map(x => splitCat(x.category)[1]).filter(Boolean)])];
  $('#adm').innerHTML = `<div class="admin">
    <form class="panel" id="mf" novalidate>
      <h2>${m.id ? 'Editar material' : 'Novo material'}</h2>
      <label for="mt">Título</label><input id="mt" type="text" required value="${esc(m.title)}">
      <div class="row"><div><label for="ma">Aba (grande área)</label><input id="ma" type="text" list="areasdl" value="${esc(ma)}" placeholder="Ex.: Clínica Médica"><datalist id="areasdl">${areaList.map(c => `<option value="${esc(c)}">`).join('')}</datalist></div>
      <div><label for="mc">Disciplina</label><input id="mc" type="text" list="discsdl" value="${esc(md)}" placeholder="Ex.: Cardiologia"><datalist id="discsdl"></datalist></div></div>
      <div class="row">
      <div><label for="mk">Tipo</label><select id="mk">${Object.entries(KIND).map(([k, v]) => `<option value="${k}" ${k === m.kind ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></div></div>
      <label for="md">Descrição curta (aparece na vitrine)</label><input id="md" type="text" value="${esc(m.description || '')}">
      <label for="mv">Link do vídeo (YouTube, Vimeo) ou link externo</label><input id="mv" type="url" value="${esc(m.video_url || '')}" placeholder="https://">
      <label for="mf2">Arquivo (PDF, imagem ou vídeo)${m.file_path ? ` · atual: ${esc(m.file_path)}` : ''}</label><input id="mf2" type="file" accept=".pdf,image/*,video/*">
      <label for="mb">Texto do resumo (aceita Markdown: ## título, **negrito**, - listas)</label><textarea id="mb">${esc(m.body || '')}</textarea>
      <label class="check"><input id="mfree" type="checkbox" ${m.is_free ? 'checked' : ''}> Grátis (qualquer pessoa vê)</label>
      <label class="check"><input id="mpub" type="checkbox" ${m.published ? 'checked' : ''}> Publicado</label>
      <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap"><button class="btn pri" type="submit">${m.id ? 'Salvar alterações' : 'Publicar material'}</button>${m.id ? '<button class="btn" type="button" id="cancel">Cancelar</button>' : ''}</div>
      <div id="mm"></div>
    </form>
    <div class="panel"><h2>Publicados (${all.length})</h2><div class="list">${all.map(x => `<div class="li"><span class="t"><b>${esc(x.title)}</b><small>${esc((KIND[x.kind] || KIND.resumo)[0])}${x.category ? ' · ' + esc(splitCat(x.category).filter(Boolean).join(' › ')) : ''} · ${fmtDate(x.created_at)}</small></span>
      ${x.published ? '' : '<span class="tag draft">Rascunho</span>'}${x.is_free ? '<span class="tag free">Grátis</span>' : ''}
      <button class="btn sm" type="button" data-e="${esc(x.id)}">Editar</button><button class="btn sm danger" type="button" data-d="${esc(x.id)}">Apagar</button></div>`).join('') || '<div class="empty">Nenhum material ainda.</div>'}</div></div>
  </div>`;
  const fillDiscs = () => { $('#discsdl').innerHTML = discsOf($('#ma').value.trim()).map(d => `<option value="${esc(d)}">`).join(''); };
  fillDiscs(); $('#ma').addEventListener('input', fillDiscs);
  $('#cancel')?.addEventListener('click', () => adminMaterials());
  $('#adm').querySelectorAll('[data-e]').forEach(b => b.addEventListener('click', () => adminMaterials(all.find(x => String(x.id) === b.dataset.e))));
  $('#adm').querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', async () => {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Confirmar?'; return; }
    try { await api.deleteMaterial(all.find(x => String(x.id) === b.dataset.d)); adminMaterials(); } catch (err) { $('#mm').className = 'msg err'; $('#mm').textContent = traduz(err); }
  }));
  $('#mf').addEventListener('submit', async e => {
    e.preventDefault(); const msg = $('#mm'); const btn = e.submitter;
    const data = { title: $('#mt').value.trim(), category: [$('#ma').value.trim(), $('#mc').value.trim()].filter(Boolean).join(SEP) || null, kind: $('#mk').value, description: $('#md').value.trim() || null, video_url: $('#mv').value.trim() || null, body: $('#mb').value || null, is_free: $('#mfree').checked, published: $('#mpub').checked };
    if (m.id) data.id = m.id;
    if (!data.title) { msg.className = 'msg err'; msg.textContent = 'Dê um título ao material.'; return; }
    btn.disabled = true; msg.className = 'msg'; msg.textContent = $('#mf2').files[0] ? 'Enviando arquivo…' : 'Salvando…';
    try { await api.saveMaterial(data, $('#mf2').files[0]); adminMaterials(); }
    catch (err) { btn.disabled = false; msg.className = 'msg err'; msg.textContent = traduz(err); }
  });
}
async function adminMembers() {
  const list = await api.members().catch(e => { $('#adm').innerHTML = `<div class="msg err">${esc(traduz(e))}</div>`; return null; });
  if (!list) return;
  const today = new Date(); const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const plus = n => { const d = new Date(today); d.setDate(d.getDate() + n); return iso(d); };
  const active = x => !x.expires_at || x.expires_at >= iso(today);
  $('#adm').innerHTML = `<div class="admin">
    <form class="panel" id="af" novalidate><h2>Liberar acesso</h2>
      <p style="margin:0;color:var(--ink2);font-size:15px">O aluno cria a conta com este mesmo e-mail e passa a ver tudo enquanto o acesso valer.</p>
      <label for="ae">E-mail do aluno</label><input id="ae" type="email" required>
      <label for="an">Nome (opcional)</label><input id="an" type="text">
      <label for="ax">Acesso até</label><input id="ax" type="date" value="${plus(30)}">
      <div class="chips" style="margin:10px 0 0">${[[30, '30 dias'], [90, '3 meses'], [365, '1 ano']].map(([n, l]) => `<button class="chip" type="button" data-n="${n}">${l}</button>`).join('')}<button class="chip" type="button" data-n="0">Sem prazo</button></div>
      <button class="btn pri" style="margin-top:18px" type="submit">Liberar</button><div id="am"></div></form>
    <div class="panel"><h2>Alunos (${list.filter(active).length} ativos)</h2><div class="list">${list.map(x => `<div class="li"><span class="t"><b>${esc(x.nome || x.email)}</b><small>${esc(x.email)} · ${x.expires_at ? (active(x) ? 'até ' : 'venceu em ') + new Date(x.expires_at + 'T12:00').toLocaleDateString('pt-BR') : 'sem prazo'}</small></span>
      <span class="tag ${active(x) ? 'free' : 'lock'}">${active(x) ? 'Ativo' : 'Vencido'}</span>
      <button class="btn sm" type="button" data-r="${esc(x.email)}">+30 dias</button><button class="btn sm danger" type="button" data-x="${esc(x.email)}">Remover</button></div>`).join('') || '<div class="empty">Nenhum aluno liberado ainda.</div>'}</div></div>
  </div>`;
  $('#adm').querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { $('#ax').value = +b.dataset.n ? plus(+b.dataset.n) : ''; }));
  $('#adm').querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', async () => {
    const x = list.find(y => y.email === b.dataset.r); const base = x.expires_at && x.expires_at > iso(today) ? new Date(x.expires_at + 'T12:00') : new Date(today); base.setDate(base.getDate() + 30);
    try { await api.saveMember({ ...x, expires_at: iso(base) }); adminMembers(); } catch (err) { $('#am').className = 'msg err'; $('#am').textContent = traduz(err); }
  }));
  $('#adm').querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', async () => {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Confirmar?'; return; }
    try { await api.deleteMember(b.dataset.x); adminMembers(); } catch (err) { $('#am').className = 'msg err'; $('#am').textContent = traduz(err); }
  }));
  $('#af').addEventListener('submit', async e => {
    e.preventDefault(); const msg = $('#am'); const email = $('#ae').value.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) { msg.className = 'msg err'; msg.textContent = 'Digite um e-mail válido.'; return; }
    try { await api.saveMember({ email, nome: $('#an').value.trim() || null, expires_at: $('#ax').value || null }); adminMembers(); }
    catch (err) { msg.className = 'msg err'; msg.textContent = traduz(err); }
  });
}

// ───────── rotas ─────────
async function route() {
  const h = location.hash.slice(1);
  window.scrollTo(0, 0);
  if (h.startsWith('m-')) return material(h.slice(2));
  if (h === 'entrar') return login('in');
  if (h === 'criar') return login('up');
  if (h === 'recuperar') return login('reset');
  if (h === 'senha') return newPassword();
  if (h === 'acesso') return access();
  if (h === 'admin') return admin('materiais');
  if (h === 'alunos') return admin('alunos');
  await home();
  if (h === 'lista') $('#lista')?.scrollIntoView();
}
addEventListener('hashchange', route);
api.onAuth(async ev => { await refreshAuth(); if (ev === 'PASSWORD_RECOVERY') location.hash = 'senha'; else if (/access_token|type=/.test(location.hash)) location.hash = ''; });
refreshAuth().then(route);
}
