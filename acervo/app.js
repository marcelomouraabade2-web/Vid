const C = window.CONFIG || {};
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DEMO = !C.supabaseUrl || C.supabaseUrl.includes('SEU-PROJETO') || !C.supabaseAnonKey || C.supabaseAnonKey.includes('COLE');
const KIND = {
  resumo: ['Resumo', '<path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7"/>'],
  texto: ['Texto', '<path d="M4 6h16 M4 10h16 M4 14h16 M4 18h10"/>'],
  flashcards: ['Flashcards', '<rect x="7" y="3" width="14" height="14" rx="3"/><path d="M4 7v11a3 3 0 0 0 3 3h11"/>'],
  dica: ['Dica', '<path d="M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'],
  video: ['Videoaula', '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'],
  pdf: ['PDF', '<path d="M6 3h9l4 4v14H6z M14 3v5h5"/><path d="M9 14h6 M9 17h4"/>'],
  link: ['Link', '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1 M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'],
  questoes: ['Questões', '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8l1.5 1.5L12 7 M8 14l1.5 1.5L12 13 M14 8.5h3 M14 14.5h3"/>'],
  trilha: ['Trilha', '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>'],
  caso: ['Caso clínico', '<path d="M6 4v6a5 5 0 0 0 10 0V4 M11 15v2a4 4 0 0 0 8 0v-2"/><circle cx="19" cy="13" r="2"/>'],
  glossario: ['Glossário', '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h11 M9 8h6"/>'],
  imagem: ['Imagem comentada', '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>']
};
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${(KIND[k] || KIND.resumo)[1]}</svg>`;
const heroTitle = t => { const m = t.match(/^(.*?)(Gen\s?Z)$/i); return m ? `${esc(m[1])}<mark>${esc(m[2])}</mark>` : esc(t); };
const PAL = ['var(--lime)', 'var(--pink)', 'var(--sky)', 'var(--lilac)', 'var(--sun)'];
const catColor = c => { let h = 0; for (const ch of String(c || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return PAL[h % PAL.length]; };
const SEP = ' › ';
// áreas: { 'Aba': { 'Grupo': [matérias] } } ou { 'Aba': [matérias] }
const GRUPOS = Object.fromEntries(Object.entries(C.areas || {}).map(([a, v]) => [a, Array.isArray(v) ? { '': v } : v]));
const AREAS = Object.fromEntries(Object.entries(GRUPOS).map(([a, g]) => [a, Object.values(g).flat()]));
const grupoDe = (a, d) => Object.entries(GRUPOS[a] || {}).find(([, l]) => l.includes(d))?.[0] ?? 'Outras';
const splitCat = c => { const [a, d] = String(c || '').split(SEP); return [a || '', d || '']; };
const catLabel = c => { const [a, d] = splitCat(c); return d || a; };
const AREA_COR = { 'Ciclo Básico': 'var(--lime)', 'Ciclo Clínico': 'var(--sun)', 'Internato': 'var(--sky)' };
// cor da matéria (cada disciplina tem a sua; sem disciplina, vale a cor da grande área)
const corDe = c => { const [a, d] = splitCat(c); const t = d ? themeOf(d) : null; return t && t.cor && t.m ? t.cor : areaColor(a); };
const areaColor = a => { if (AREA_COR[a]) return AREA_COR[a]; const i = Object.keys(AREAS).indexOf(a); return i >= 0 ? PAL[i % PAL.length] : catColor(a); };
// desenho fixo por matéria
const DISC_STK = [[/cardio/, 'heart'], [/pneumo|toracic/, 'lungs'], [/neuro|psiq|mental|psicolog/, 'brain'], [/obstet|pre-natal/, 'pregnant'], [/ginec|mastolog/, 'uterus'],
  [/imagem|radiolog|ultrass/, 'ultrasound'], [/neonat/, 'bottle'], [/pediat/, 'baby'], [/genet|embrio/, 'dna'], [/histolog|celular|patologia|hemato|onco/, 'cell'],
  [/microbio|parasito|infecto|imunolog|alergia/, 'micro'], [/farmaco|prescric/, 'pill'], [/semiolog|propedeut|clinica medica|habilidades/, 'steth'],
  [/cirurg|anestes|coloprocto|otorrino|oftalmo/, 'scalpel'], [/ortoped|trauma/, 'bone'], [/queimad/, 'bandaid'], [/urgenc|emergenc|socorro|intensiv|uti|plantao/, 'ambulance'], [/nefro|urolog/, 'kidney'],
  [/coletiva|epidemio|bioestat|evidenc|metodolog|laborator/, 'chart'], [/familia|primaria|trabalho|preventiv/, 'shield'], [/etic|legal|deontolog|antropolog|sociolog|residencia|eletivo/, 'chat'],
  [/anatomia|bioquim|biofis|fisiolog|gastro|hepato|endocr|reumato|dermato|geriatr|nutro|paliativ/, 'thermo']];
const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const discKey = d => { const n = norm(d); const h = DISC_STK.find(([r]) => r.test(n)); return h ? h[1] : ''; };
const discStk = d => { const k = discKey(d); return k ? STK[k] : ''; };
const cardSticker = i => { const [a, d] = splitCat(i.category); const fx = d && discStk(d); if (fx) return fx; let t = themeOf(d); if (!t.m) t = themeOf(a); let h = 0; for (const ch of String(i.id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return STK[t.sk[h % t.sk.length]]; };
const iniciais = n => String(n || '?').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase() || '?';
const semAtual = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() < 6 ? 1 : 2]; };
const periodo = ing => { const m = String(ing || '').match(/(\d{4})\.(\d)/); if (!m) return ''; const [y, s] = semAtual(); const p = (y - +m[1]) * 2 + (s - +m[2]) + 1; return p < 1 ? 'começa em breve' : p > 12 ? 'formado(a) 🎓' : `${p}º período`; };
const fmtSem = v => { const m = String(v || '').match(/(\d{4})\.(\d)/); return m ? `${m[2]}º sem. ${m[1]}` : ''; };
const maskTel = v => { const d = v.replace(/\D/g, '').slice(0, 11); if (d.length <= 2) return d ? `(${d}` : ''; if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`; if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`; return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`; };
const telWa = t => { const d = String(t || '').replace(/\D/g, ''); return d.length >= 10 ? `https://wa.me/55${d}` : ''; };
const semSelect = (id, val, from, to) => { const [vy, vs] = String(val || '').split('.'); const ys = []; for (let y = from; y <= to; y++) ys.push(y); return `<div class="semsel"><select id="${id}_s" aria-label="Semestre"><option value="">sem.</option><option value="1" ${vs === '1' ? 'selected' : ''}>1º sem.</option><option value="2" ${vs === '2' ? 'selected' : ''}>2º sem.</option></select><select id="${id}_y" aria-label="Ano"><option value="">ano</option>${ys.map(y => `<option ${String(y) === vy ? 'selected' : ''}>${y}</option>`).join('')}</select></div>`; };
const semVal = id => { const y = $('#' + id + '_y').value, s = $('#' + id + '_s').value; return y && s ? `${y}.${s}` : ''; };
const profileFields = (p = {}) => { const Y = new Date().getFullYear(); return `
    <label for="pn">Nome completo</label><input id="pn" type="text" autocomplete="name" required value="${esc(p.nome || '')}">
    <label for="pf">Onde você estuda (faculdade)</label><input id="pf" type="text" autocomplete="organization" required value="${esc(p.faculdade || '')}" placeholder="Ex.: Universidade Federal do Espírito Santo">
    <div class="row"><div><label>Ingresso</label>${semSelect('pi', p.ingresso, Y - 12, Y + 1)}</div><div><label>Formatura prevista</label>${semSelect('pg', p.formatura, Y - 2, Y + 9)}</div></div>
    <label for="pt">Telefone / WhatsApp</label><input id="pt" type="tel" inputmode="tel" autocomplete="tel" required value="${esc(p.telefone || '')}" placeholder="(27) 99999-9999">`; };
const readProfile = () => ({ nome: $('#pn').value.trim(), faculdade: $('#pf').value.trim(), ingresso: semVal('pi'), formatura: semVal('pg'), telefone: $('#pt').value.trim() });
const checkProfile = p => !p.nome ? 'Preencha seu nome.' : !p.faculdade ? 'Diga onde você estuda.' : !p.ingresso ? 'Escolha o semestre e o ano de ingresso.' : !p.formatura ? 'Escolha a formatura prevista.' : p.telefone.replace(/\D/g, '').length < 10 ? 'Confira o telefone com DDD.' : '';
const bindTel = () => $('#pt')?.addEventListener('input', e => { e.target.value = maskTel(e.target.value); });
const SND = k => window.SFX && window.SFX[k] && window.SFX[k]();
const primeiro = n => String(n || '').trim().split(/\s+/)[0] || '';
const EMP = C.empresa || {};
const fill = (v, rot) => v ? esc(v) : `<mark class="fillme">[PREENCHER: ${rot}]</mark>`;
const confete = (n = 60) => { const box = document.createElement('div'); box.className = 'confbox'; box.setAttribute('aria-hidden', 'true'); const cores = ['#c8ff3d', '#ff5a5f', '#5ad1ff', '#b59bff', '#ffd23f'];
  for (let i = 0; i < n; i++) { const p = document.createElement('i'); p.style.cssText = `left:${Math.random() * 100}%;background:${cores[i % 5]};--dx:${(Math.random() - .5) * 240}px;--rot:${Math.random() * 720 - 360}deg;animation-delay:${Math.random() * .35}s;animation-duration:${1.6 + Math.random() * 1.2}s;${i % 3 ? '' : 'border-radius:50%;'}`; box.appendChild(p); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3400); };
const toast = (html, ms = 2600) => { document.querySelector('.toast')?.remove(); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = html; document.body.appendChild(t); requestAnimationFrame(() => t.classList.add('in')); setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 400); }, ms); };
const boasVindasDeVolta = () => { const n = primeiro(S.profile?.nome); SND('brand'); confete(36); toast(`<span class="tstk">${STK.heart}</span><div><b>Bem-vindo(a) de volta${n ? ', ' + esc(n) : ''}! 💚</b><small>${S.admin ? 'Seu painel está pronto.' : 'Bora continuar de onde parou?'}</small></div>`); };
const mix = (hex, t = .42) => { const a = [0xfb, 0xf8, 0xf1], h = String(hex || '').replace('#', ''); if (h.length !== 6) return ''; const b = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const setTint = hex => document.documentElement.style.setProperty('--pagebg', (hex && mix(hex)) || '#fbf8f1');
// revela os cartões suavemente conforme entram na tela
const revealer = 'IntersectionObserver' in window ? new IntersectionObserver(es => { let n = 0; es.forEach(e => { if (e.isIntersecting) { e.target.style.setProperty('--j', (n++ * 70) + 'ms'); e.target.classList.add('in'); revealer.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' }) : null;
const reveal = root => root.querySelectorAll('.rv').forEach(el => revealer ? revealer.observe(el) : el.classList.add('in'));
// flashcards: "Pergunta :: Resposta" por linha, ou blocos P: / R:
const parseCards = txt => { const out = []; let tema = '', cur = null, campo = '';
  for (const raw of String(txt || '').split(/\r?\n/)) { const l = raw.trim();
    if (/^#{1,3}\s/.test(l)) { tema = l.replace(/^#+\s*/, ''); cur = null; continue; }
    if (l.includes('::')) { const [f, ...b] = l.split('::'); out.push({ f: f.trim(), b: b.join('::').trim(), tema }); cur = null; continue; }
    let m = l.match(/^(P|F|Pergunta|Frente)\s*[:.)-]\s*(.*)$/i); if (m) { cur = { f: m[2], b: '', tema }; out.push(cur); campo = 'f'; continue; }
    m = l.match(/^(R|V|Resposta|Verso)\s*[:.)-]\s*(.*)$/i); if (m && cur) { cur.b = m[2]; campo = 'b'; continue; }
    if (cur && l) cur[campo] += '\n' + l; }
  return out.filter(c => c.f && c.b); };
const md = t => DOMPurify.sanitize(marked.parse(String(t || '')));
const AVISO_EDU = 'Conteúdo exclusivamente educacional, voltado a estudantes de medicina. Não substitui livros-texto, diretrizes, a orientação de professores e preceptores nem a avaliação médica individual. Não use para autodiagnóstico ou automedicação.';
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
    material: async id => /^[0-9a-f-]{36}$/i.test(id) ? must(await sb.from('materials').select('*').eq('id', id).maybeSingle()) : null,
    allMaterials: async () => must(await sb.from('materials').select('*').order('created_at', { ascending: false })),
    saveMaterial: async (m, file) => {
      if (file) {
        const path = `${Date.now()}-${file.name.normalize('NFD').replace(/[^\w.-]+/g, '_')}`;
        must(await sb.storage.from('materiais').upload(path, file, { contentType: file.type || undefined }));
        m.file_path = path;
      }
      const { id, ...rest } = m;
      const grava = r => id ? sb.from('materials').update(r).eq('id', id).select().single() : sb.from('materials').insert(r).select().single();
      let res = await grava(rest);
      // banco ainda sem as colunas novas (rode o fase2.sql): salva sem elas
      if (res.error && /revisado_em|publish_at/i.test(res.error.message)) { const { revisado_em, publish_at, ...r2 } = rest; res = await grava(r2); }
      if (res.error && /selos|updated_at|schema cache/i.test(res.error.message)) { const { selos, updated_at, revisado_em, publish_at, ...velho } = rest; res = await grava(velho); }
      return must(res);
    },
    euLoad: async () => { const u = (await sb.auth.getUser()).data.user; if (!u) return null;
      const { data, error } = await sb.from('aluno_dados').select('dados').eq('user_id', u.id).maybeSingle(); return error ? null : data?.dados || null; },
    euSave: async dados => { const u = (await sb.auth.getUser()).data.user; if (!u) return;
      await sb.from('aluno_dados').upsert({ user_id: u.id, dados, updated_at: new Date().toISOString() }); },
    uploadImagem: async file => { const path = `${Date.now()}-${file.name.normalize('NFD').replace(/[^\w.-]+/g, '_')}`;
      must(await sb.storage.from('imagens').upload(path, file, { contentType: file.type || undefined, cacheControl: '31536000' })); return sb.storage.from('imagens').getPublicUrl(path).data.publicUrl; },
    buscar: async q => { const t = String(q).replace(/[%,()*\\"':]/g, ' ').trim(); if (t.length < 2) return [];
      return must(await sb.from('materials').select('id,title,category,kind,description,body,is_free').eq('published', true).or(`title.ilike.%${t}%,description.ilike.%${t}%,body.ilike.%${t}%`).limit(40)); },
    reportar: async r => must(await sb.from('reportes').insert(r)),
    inscrever: async r => { const { error } = await sb.from('newsletter').insert(r); if (error && !/duplicate|unique/i.test(error.message)) throw error; },
    newsletter: async () => must(await sb.from('newsletter').select('*').order('created_at', { ascending: false })),
    apagarInscrito: async id => must(await sb.from('newsletter').delete().eq('id', id)),
    duvida: async r => must(await sb.from('duvidas').insert(r)),
    duvidas: async () => must(await sb.from('duvidas').select('*').order('created_at', { ascending: false })),
    marcarDuvida: async (id, v) => must(await sb.from('duvidas').update({ respondida: v }).eq('id', id)),
    simSalvar: async r => must(await sb.from('sim_resultados').insert(r)),
    simRanking: async caso => must(await sb.from('sim_resultados').select('nome,pontos,segundos,created_at').eq('caso', caso).order('pontos', { ascending: false }).order('segundos', { ascending: true }).limit(50)),
    reportes: async () => must(await sb.from('reportes').select('*').order('created_at', { ascending: false })),
    resolverReporte: async (id, v) => must(await sb.from('reportes').update({ resolvido: v }).eq('id', id)),
    avisar: async cat => must(await sb.from('avisos').upsert({ categoria: cat }, { onConflict: 'user_id,categoria', ignoreDuplicates: true })),
    avisos: async () => must(await sb.from('avisos').select('*')),
    qdia: async (dia, ok) => { await sb.from('questao_dia').upsert({ dia, acertou: ok }, { onConflict: 'dia,user_id', ignoreDuplicates: true }); },
    qdiaStats: async dia => { const { data, error } = await sb.rpc('questao_dia_stats', { d: dia }); return error ? null : data; },
    alunosDados: async () => must(await sb.from('aluno_dados').select('user_id,dados,updated_at')),
    deleteMaterial: async m => {
      if (m.file_path) await sb.storage.from('materiais').remove([m.file_path]);
      must(await sb.from('materials').delete().eq('id', m.id));
    },
    members: async () => must(await sb.from('members').select('*').order('created_at', { ascending: false })),
    saveMember: async m => must(await sb.from('members').upsert(m)),
    deleteMember: async email => must(await sb.from('members').delete().eq('email', email)),
    equipe: async () => must(await sb.from('equipe').select('*').order('ordem', { ascending: true }).order('created_at', { ascending: true })),
    saveEquipe: async x => { const { id, created_at, ...r } = x; return must(id ? await sb.from('equipe').update(r).eq('id', id) : await sb.from('equipe').insert(r)); },
    deleteEquipe: async id => must(await sb.from('equipe').delete().eq('id', id)),
    fileUrl: async path => must(await sb.storage.from('materiais').createSignedUrl(path, 3600)).signedUrl,
    signIn: async (email, password) => must(await sb.auth.signInWithPassword({ email, password })),
    signUp: async (email, password, meta) => must(await sb.auth.signUp({ email, password, options: { data: meta || {}, emailRedirectTo: location.origin + location.pathname } })),
    profile: async () => {
      const u = (await sb.auth.getUser()).data.user; if (!u) return null;
      const { data, error } = await sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
      if (error) { if (/profiles|schema cache|does not exist/i.test(error.message)) return { ...(u.user_metadata || {}), email: u.email, _semTabela: true }; throw error; }
      return data || { ...(u.user_metadata || {}), email: u.email };
    },
    saveProfile: async p => {
      const u = (await sb.auth.getUser()).data.user;
      must(await sb.from('profiles').upsert({ ...p, id: u.id, email: u.email.toLowerCase(), updated_at: new Date().toISOString() }));
      await sb.auth.updateUser({ data: p });
    },
    myAccess: async () => { const u = (await sb.auth.getUser()).data.user; return must(await sb.from('members').select('*').eq('email', u.email.toLowerCase()).maybeSingle()); },
    profiles: async () => must(await sb.from('profiles').select('*').order('created_at', { ascending: false })),
    reset: async email => must(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname + '#senha' })),
    newPassword: async password => must(await sb.auth.updateUser({ password })),
    signOut: async () => sb.auth.signOut()
  };
} else {
  $('#demo').hidden = false;
  const now = Date.now();
  let mats = [
    { id: 'd1', title: 'Insuficiência cardíaca: classificação e manejo', category: 'Ciclo Clínico › Cardiologia', kind: 'resumo', description: 'Classificação NYHA e ACC/AHA, sinais clínicos e pilares do tratamento.', selos: ['agora', 'cai'], revisado_em: new Date(now).toLocaleDateString('sv'), body: '## Definição\nExemplo de resumo: síndrome em que o coração não consegue manter o débito adequado às necessidades do organismo.\n\n## Quadro clínico\n- Dispneia aos esforços e ortopneia.\n- Edema de membros inferiores e turgência jugular.\n\n| Classe NYHA | O que indica |\n|---|---|\n| I | Sem limitação |\n| II | Limitação leve |\n| III | Limitação acentuada |\n| IV | Sintomas em repouso |\n\n## Tratamento\n1. Exemplo de item.\n2. Outro item.\n\n## 🎯 Como cai na prova\n- Classificação funcional e sinais de congestão.\n\n## ⚠️ Pegadinhas\n- Não confundir classe funcional (NYHA) com estágio (ACC/AHA).\n\n> 💡 **Macete:** exemplo de macete em destaque.\n\n## 📚 Referências\n- Exemplo de referência (ano).', is_free: true, published: true, created_at: now },
    { id: 'd16', title: 'Caso clínico: dor torácica no PS', category: 'Internato › Urgência e Emergência', kind: 'caso', description: 'Você está de plantão. Decida a conduta.', selos: ['resid'], body: '[inicio]\n**Exemplo de caso.** Homem de 58 anos chega ao pronto-socorro com dor torácica em aperto há 40 minutos.\n\nQual é o primeiro passo?\n- Fazer um ECG em até 10 minutos -> ecg | ✅ Isso! O ECG deve ser feito rapidamente na dor torácica.\n- Dar analgésico e liberar -> alta | ❌ Dor torácica não se libera sem investigar.\n\n[ecg]\nO ECG mostra supradesnivelamento do segmento ST.\n- Acionar a reperfusão -> fim | ✅ Conduta correta: tempo é músculo.\n- Esperar o resultado da troponina -> espera | ❌ Não se aguarda troponina para indicar reperfusão neste cenário.\n\n[espera]\nO tempo passou e a dor piorou.\n- Voltar e acionar a reperfusão -> fim\n\n[alta]\n❌ O paciente volta horas depois, grave. Recomece e tente outra conduta.\n\n[fim]\n✅ **Caso concluído!** Resumo: ECG precoce e reperfusão sem atraso.', is_free: true, published: true, created_at: now - 600e3 },
    { id: 'd17', title: 'Glossário de semiologia', category: 'Ciclo Clínico › Semiologia e Propedêutica', kind: 'glossario', description: 'Termos do exame físico explicados em uma linha.', body: '# D\nDispneia :: Sensação de falta de ar.\n# E\nEdema :: Acúmulo de líquido no espaço intersticial.\n# O\nOrtopneia :: Falta de ar que piora ao deitar e melhora ao sentar ou elevar a cabeceira.\n# T\nTaquicardia :: Frequência cardíaca acima de 100 batimentos por minuto no adulto.\nTurgência jugular :: Distensão visível das veias jugulares, sinal de pressão venosa central elevada.', is_free: true, published: true, created_at: now - 700e3 },
    { id: 'd2', title: 'Semiologia do tórax', category: 'Ciclo Clínico › Semiologia e Propedêutica', kind: 'video', description: 'Inspeção, palpação, percussão e ausculta.', video_url: '', is_free: false, published: true, created_at: now - 864e5 },
    { id: 'd3', title: 'Antibióticos: mapa de espectro', category: 'Ciclo Básico › Farmacologia', kind: 'pdf', description: 'Tabela-resumo para revisão rápida.', is_free: false, published: true, created_at: now - 2 * 864e5 },
    { id: 'd4', title: 'Helmintíases: nematódeos e platelmintos', category: 'Ciclo Básico › Parasitologia', kind: 'resumo', description: 'Ciclos, clínica e tratamento.', body: 'Conteúdo de exemplo.', is_free: false, published: true, created_at: now - 3 * 864e5 },
    { id: 'd5', title: 'Fisiologia cardíaca: ciclo e débito', category: 'Ciclo Básico › Fisiologia', kind: 'video', description: 'Pré-carga, pós-carga e contratilidade sem decoreba.', is_free: true, published: true, created_at: now - 4 * 864e5 },
    { id: 'd6', title: 'Bronquiolite na emergência', category: 'Internato › Pediatria', kind: 'resumo', description: 'Quando internar, o que fazer e o que não fazer.', body: 'Conteúdo de exemplo.', is_free: false, published: true, created_at: now - 5 * 864e5 },
    { id: 'd7', title: 'Abdome agudo: como não se perder', category: 'Internato › Cirurgia Geral', kind: 'pdf', description: 'Fluxograma de abordagem.', is_free: false, published: true, created_at: now - 6 * 864e5 },
    { id: 'd8', title: 'Pré-natal de baixo risco', category: 'Ciclo Clínico › Obstetrícia', kind: 'resumo', description: 'Consultas, exames por trimestre e suplementação.', body: 'Conteúdo de exemplo.', is_free: true, published: true, created_at: now - 7 * 864e5 },
    { id: 'd9', title: 'Sangramento uterino anormal', category: 'Ciclo Clínico › Ginecologia', kind: 'video', description: 'PALM-COEIN sem decoreba.', is_free: false, published: true, created_at: now - 8 * 864e5 },
    { id: 'd11', title: 'Flashcards: insuficiência cardíaca', category: 'Ciclo Clínico › Cardiologia', kind: 'flashcards', description: 'Revisão rápida em cartões. Toque para virar.', selos: ['alto'], body: '# Classificação\nO que define a classe IV da NYHA? :: Sintomas mesmo em repouso.\nO que define a classe I da NYHA? :: Doença cardíaca sem limitação para atividades habituais.\n\n# Exame físico\nP: Qual é a tríade de Beck?\nR: **Hipotensão**, **turgência jugular** e **abafamento de bulhas** (tamponamento cardíaco).', is_free: true, published: true, created_at: now - 3600e3 },
    { id: 'd12', title: 'Macete: nervos cranianos', category: 'Ciclo Básico › Neuroanatomia', kind: 'dica', description: 'Uma frase que salva na prova prática.', body: '**Exemplo de dica.** Escreva aqui o macete em 1 ou 2 linhas.\n\n👉 Na prova: diga como o assunto costuma cair.', is_free: true, published: true, created_at: now - 7200e3 },
    { id: 'd13', title: 'Como estudar no internato sem surtar', category: 'Internato › Preparação para Residência', kind: 'texto', description: 'Texto corrido, para ler com calma.', body: 'Exemplo de **texto corrido**. Escreva em parágrafos, deixando uma linha em branco entre eles.\n\n## Subtítulo\n\nO site mostra o tempo de leitura e uma barrinha de progresso no topo.', is_free: false, published: true, created_at: now - 10800e3 },
    { id: 'd14', title: 'Questões: insuficiência cardíaca', category: 'Ciclo Clínico › Cardiologia', kind: 'questoes', description: 'Questões comentadas no estilo prova.', selos: ['cai', 'resid'], body: '# Diagnóstico\n1. Paciente de 68 anos com dispneia aos mínimos esforços, ortopneia e edema de membros inferiores. Qual é a classe funcional da NYHA?\na) I\nb) II\n*c) III\nd) IV\n> Sintomas com **atividade menor que a habitual** = classe III. Na classe IV há sintomas em repouso.\n\n2. Qual exame é o mais útil para avaliar a fração de ejeção?\na) Radiografia de tórax\n*b) Ecocardiograma\nc) Eletrocardiograma\nd) BNP\n> O ecocardiograma mede a FEVE e classifica a IC.\n\n# Tratamento\n3. Qual destas medicações NÃO reduz mortalidade na IC com fração de ejeção reduzida?\na) Betabloqueador\nb) Espironolactona\n*c) Furosemida\nd) iSGLT2\n> A furosemida alivia a congestão, mas não reduz mortalidade.', is_free: true, published: true, created_at: now - 1800e3 },
    { id: 'd15', title: 'Trilha: Cardio em 2 semanas', category: 'Ciclo Clínico › Cardiologia', kind: 'trilha', description: 'Do básico às questões, na ordem certa.', selos: ['alto'], body: '# Semana 1: base\n- @d5\n- @d11\nDica: faça os flashcards duas vezes na semana.\n\n# Semana 2: treino\n- @d14', is_free: true, published: true, created_at: now - 900e3 },
    { id: 'd10', title: 'Marcos do desenvolvimento', category: 'Ciclo Clínico › Pediatria', kind: 'pdf', description: 'Do sorriso social aos primeiros passos.', is_free: false, published: true, created_at: now - 9 * 864e5 }
  ];
  let mem = [{ email: 'ana.souza@exemplo.com', nome: 'Ana Souza', expires_at: '2027-03-30', created_at: now }];
  let profs = [
    { id: 'p0', email: 'admin@exemplo.com', nome: 'Admin Med por Gen Z', faculdade: 'Universidade de Exemplo', ingresso: '2022.1', formatura: '2027.2', telefone: '(27) 99999-0000', created_at: now },
    { id: 'p1', email: 'ana.souza@exemplo.com', nome: 'Ana Souza', faculdade: 'Faculdade de Medicina Exemplo', ingresso: '2024.1', formatura: '2029.2', telefone: '(27) 98888-1111', created_at: now - 864e5 },
    { id: 'p2', email: 'joao.lima@exemplo.com', nome: 'João Lima', faculdade: 'Universidade Federal Exemplo', ingresso: '2023.2', formatura: '2029.1', telefone: '(21) 97777-2222', created_at: now - 2 * 864e5 }
  ];
  let logged = false; const subs = []; let reps = [], avs = [], qd = {}, eqp = [], news = [], duvs = [], sims = [];
  const fire = () => subs.forEach(f => f());
  api = {
    onAuth: cb => subs.push(cb),
    user: async () => logged ? { id: 'demo-admin', email: 'admin@exemplo.com' } : null,
    isAdmin: async () => logged, isMember: async () => logged,
    euLoad: async () => null, euSave: async () => { },
    uploadImagem: async f => URL.createObjectURL(f),
    buscar: async q => { const n = norm(q); return mats.filter(m => m.published && (m.is_free || logged) && norm(m.title + ' ' + (m.body || '')).includes(n)); },
    reportar: async r => { reps.unshift({ ...r, id: 'r' + Date.now(), email: 'admin@exemplo.com', resolvido: false, created_at: new Date().toISOString() }); },
    inscrever: async r => { news.unshift({ ...r, id: 'n' + Date.now(), created_at: new Date().toISOString() }); }, newsletter: async () => news, apagarInscrito: async id => { news = news.filter(x => x.id !== id); },
    duvida: async r => { duvs.unshift({ ...r, id: 'd' + Date.now(), respondida: false, created_at: new Date().toISOString() }); }, duvidas: async () => duvs, marcarDuvida: async (id, v) => { duvs = duvs.map(x => x.id === id ? { ...x, respondida: v } : x); },
    simSalvar: async r => { sims.push({ ...r, created_at: new Date().toISOString() }); }, simRanking: async c => sims.filter(x => x.caso === c).sort((a, b) => b.pontos - a.pontos || a.segundos - b.segundos),
    reportes: async () => reps, resolverReporte: async (id, v) => { reps = reps.map(r => r.id === id ? { ...r, resolvido: v } : r); },
    avisar: async c => { avs.push({ categoria: c }); }, avisos: async () => avs,
    qdia: async (d, ok) => { qd[d] = ok; }, qdiaStats: async d => d in qd ? { total: 1, acertos: qd[d] ? 1 : 0 } : null,
    alunosDados: async () => [{ user_id: 'demo-admin', dados: window.EU ? EU.dados() : {} }],
    catalog: async () => mats.filter(m => m.published && !(m.publish_at && m.publish_at > new Date().toISOString())),
    material: async id => { const m = mats.find(x => x.id === id); return m && (m.is_free || logged) ? m : null; },
    allMaterials: async () => mats,
    saveMaterial: async (m, file) => { if (file) m.file_path = file.name; if (m.id) mats = mats.map(x => x.id === m.id ? { ...x, ...m } : x); else mats.unshift({ ...m, id: 'n' + Date.now(), created_at: Date.now() }); },
    deleteMaterial: async m => { mats = mats.filter(x => x.id !== m.id); },
    members: async () => mem,
    saveMember: async m => { mem = [m, ...mem.filter(x => x.email !== m.email)]; },
    deleteMember: async email => { mem = mem.filter(x => x.email !== email); },
    equipe: async () => [...eqp].sort((a, b) => (a.ordem || 0) - (b.ordem || 0)),
    saveEquipe: async x => { if (x.id) eqp = eqp.map(y => y.id === x.id ? { ...y, ...x } : y); else eqp.push({ ...x, id: 'e' + Date.now(), created_at: new Date().toISOString() }); },
    deleteEquipe: async id => { eqp = eqp.filter(x => x.id !== id); },
    fileUrl: async () => '',
    signIn: async () => { logged = true; fire(); }, signUp: async () => { logged = true; fire(); },
    profile: async () => logged ? profs[0] : null,
    saveProfile: async p => { profs[0] = { ...profs[0], ...p }; },
    myAccess: async () => null,
    profiles: async () => profs,
    reset: async () => {}, newPassword: async () => {}, signOut: async () => { logged = false; fire(); }
  };
}

// ───────── estado ─────────
const S = { user: null, admin: false, member: false, profile: null, area: 'Todas', disc: '', q: '' };
async function refreshAuth() {
  S.user = await api.user().catch(() => null);
  S.profile = S.user ? await api.profile().catch(() => null) : null;
  S.admin = S.user ? await api.isAdmin().catch(() => false) : false;
  S.member = S.user ? await api.isMember().catch(() => false) : false;
  if (window.EU) await EU.login(S.user).catch(() => { });
  renderNav();
}
function renderNav() {
  $('#brandName').innerHTML = esc(C.siteName || 'Acervo').replace(/(Gen\s?Z)$/i, '<b>$1</b>');
  document.title = C.siteName || 'Acervo';
  $('#nav').innerHTML = [
    `<button class="sndbtn" id="snd" type="button" data-snd="none" aria-label="${window.somLigado?.() ? 'Desligar sons' : 'Ligar sons'}" title="Sons do site">${window.somLigado?.() ? '🔊' : '🔇'}</button>`,
    botaoTema(), `<a class="sndbtn" href="#busca" aria-label="Buscar" title="Buscar">🔎</a>`,
    `<a class="btn sm" href="#">Materiais</a>`,
    S.admin ? `<a class="btn sm dark" href="#admin">Painel</a>` : '',
    S.user ? `<a class="avatar" href="#perfil" title="Meu perfil" style="--cc:${catColor(S.user.email)}"><span>${esc(iniciais(S.profile?.nome || S.user.email))}</span><b>Perfil</b></a>` : `<a class="btn sm pri" href="#entrar">Entrar</a>`
  ].join('');
  $('#snd').onclick = () => { const v = window.alternarSom(); $('#snd').textContent = v ? '🔊' : '🔇'; $('#snd').setAttribute('aria-label', v ? 'Desligar sons' : 'Ligar sons'); };
  $('#tema').onclick = alternarTema;
  document.querySelector('.brand').onclick = () => SND('brand');
  window.navSecoes && navSecoes();
  $('#foot').innerHTML = `<div class="flinks"><a href="#sobre">Quem faz</a><a href="#planos">Planos</a><a href="#literatura">Literatura</a><a href="#glossario">Glossário</a><a href="#contato">Contato</a><a href="#termos">Termos de Uso</a><a href="#privacidade">Política de Privacidade</a></div>
    ${C.email || EMP.email ? `<p>✉️ <a href="mailto:${esc(C.email || EMP.email)}">${esc(C.email || EMP.email)}</a>${C.whatsapp ? ` · 💬 <a href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</p>` : ''}
    <p>${AVISO_EDU}</p>
    <p>© ${new Date().getFullYear()} ${esc(C.siteName || '')}. Todos os direitos reservados. Proibida a reprodução, venda ou compartilhamento do conteúdo sem autorização (Lei 9.610/1998).${EMP.nome || EMP.documento ? ` · ${esc(EMP.nome || '')}${EMP.documento ? ' · ' + esc(EMP.documento) : ''}` : ''}</p>`;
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
  ${location.hash !== '#planos' ? '<p style="font-size:14px;margin:12px 0 0"><a href="#planos">Ver tudo o que vem no acesso →</a></p>' : ''}
  ${C.payLink ? '<p style="font-size:13px;color:var(--ink2);margin:12px 0 0">Compra on-line: você pode desistir em até 7 dias e receber o valor de volta (art. 49 do CDC). Veja os <a href="#termos">Termos de Uso</a>.</p>' : ''}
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
        ${S.member ? '<a class="btn pri" href="#lista">Bora estudar →</a>' : `<a class="btn pri" href="#planos">Quero acesso →</a>`}
        ${S.member ? '' : '<a class="btn ghost" href="#explorar">Ver o que é grátis</a>'}
        ${S.user ? '' : '<a class="btn ghost" href="#entrar">Já sou aluno</a>'}
      </div>
    </div>
    <div class="art" aria-hidden="true">
      <div class="stk s1"><svg viewBox="0 0 120 120"><path d="M60 102S14 74 14 42a24 24 0 0 1 46-10 24 24 0 0 1 46 10c0 32-46 60-46 60z" fill="#ff5a5f" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M30 52h16l7-14 10 28 8-18 4 4h15" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="stk s2"><svg viewBox="0 0 120 120"><g transform="rotate(-35 60 60)"><rect x="34" y="16" width="52" height="88" rx="26" fill="#fff" stroke="#111" stroke-width="6"/><path d="M34 60h52v18a26 26 0 0 1-52 0z" fill="#c8ff3d" stroke="#111" stroke-width="6" stroke-linejoin="round"/></g></svg></div>
      <div class="stk s3"><svg viewBox="0 0 120 120"><path d="M58 20c-14-6-30 2-32 16-12 2-18 16-12 26-6 10 0 24 12 26 4 12 18 16 28 10 4 4 8 4 10 2V20z" fill="#b59bff" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M62 20c14-6 30 2 32 16 12 2 18 16 12 26 6 10 0 24-12 26-4 12-18 16-28 10-4 4-8 4-10 2V20z" fill="#b59bff" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="M60 22v78M36 46c8 0 12 6 12 12M84 46c-8 0-12 6-12 12" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/></svg></div>
      <div class="stk s4"><svg viewBox="0 0 120 120"><path d="M30 18v30a30 30 0 0 0 60 0V18" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="16" r="7" fill="#111"/><circle cx="90" cy="16" r="7" fill="#111"/><path d="M60 78v10a16 16 0 0 0 32 0v-6" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="92" cy="74" r="13" fill="#5ad1ff" stroke="#111" stroke-width="6"/></svg></div>
      <div class="note">resumo <s>chato</s><br>que cola na mente ✨</div>
    </div>
  </div>
  <div class="marquee" aria-hidden="true"><div>${Array(2).fill(['Anatomia','Fisiologia','Farmaco','Semiologia','Cardio','Neuro','Pediatria','GO','Cirurgia','Internato','Plantão']).flat().map(t => `<span>${t}</span><i>✦</i>`).join('')}</div></div></section>
  ${window.fundadorHTML ? fundadorHTML() : ''}${atalhosHTML()}${extraHome(items)}
  <section class="cat" id="lista"><div class="wrap">
    <div class="bar"><h2>Bora <mark>estudar</mark></h2><input class="search" id="q" type="search" placeholder="🔎 Busca aí: IC, AVC, antibiótico…" aria-label="Buscar" value="${esc(S.q)}"></div>
    <div class="tabsbar" role="tablist" ${items.length ? '' : 'hidden'}>${areas.map(a => `<button class="atab" role="tab" type="button" data-a="${esc(a)}" aria-selected="${a === S.area}" style="--cc:${a === 'Todas' ? '#fff' : areaColor(a)}"><span class="mini">${STK[a === 'Todas' ? 'sparkle' : themeOf(a).sk[0]]}</span>${esc(a)}<small>${a === 'Todas' ? items.length : items.filter(i => splitCat(i.category)[0] === a).length}</small></button>`).join('')}</div>
    <div id="ahero"></div>
    <div class="chips" id="discs"></div>
    <div class="grid" id="grid"></div>
  </div></section>${window.newsHTML ? newsHTML() : ''}`;
  let dir = 0;
  const draw = (anim = true) => {
    const q = S.q.trim().toLowerCase();
    const discs = S.area === 'Todas' ? [] : [...new Set(items.filter(i => splitCat(i.category)[0] === S.area).map(i => splitCat(i.category)[1]).filter(Boolean))];
    const th = themeOf(S.area);
    setTint(S.area === 'Todas' ? '' : th.bg);
    $('#ahero').innerHTML = S.area === 'Todas' ? '' : `<div class="areahero ${anim ? 'enter' : ''}" style="--d:${dir < 0 ? -1 : 1};--bgc:${th.bg};--cc:${areaColor(S.area)}">
      <div class="ah-txt"><span class="ah-kick">aba</span><h3>${esc(S.area)}</h3><p>${esc(th.tag)}</p></div>
      <div class="ah-art">${th.sk.map((k, n) => `<span class="ah-s ah${n}">${STK[k]}</span>`).join('')}</div>
      <span class="confete c1"></span><span class="confete c2"></span><span class="confete c3"></span></div>`;
    const chip = d => `<button class="chip" type="button" data-d="${esc(d)}" aria-pressed="${d === S.disc}">${d ? `<span class="cmini">${cardSticker({ id: d, category: S.area + SEP + d })}</span>${esc(d)}` : 'Tudo de ' + esc(S.area)}</button>`;
    const ordemG = [...Object.keys(GRUPOS[S.area] || {}), 'Outras'];
    const porG = {}; discs.forEach(d => (porG[grupoDe(S.area, d)] ||= []).push(d));
    const gs = ordemG.filter(g => porG[g]);
    $('#discs').innerHTML = !discs.length ? '' : chip('') + (gs.length > 1 || (gs[0] && gs[0] !== '')
      ? gs.map(g => `<div class="cgrp"><span class="cglab">${esc(g || 'Matérias')}</span>${porG[g].map(chip).join('')}</div>`).join('')
      : discs.map(chip).join(''));
    $('#discs').querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => { S.disc = b.dataset.d; dir = 0; draw(); }));
    const list = items.filter(i => { const [a, d] = splitCat(i.category); return (S.area === 'Todas' || a === S.area) && (!S.disc || d === S.disc); }).filter(i => (!q || `${i.title} ${i.description || ''} ${i.category || ''}`.toLowerCase().includes(q)));
    $('#grid').className = 'grid';
    $('#grid').innerHTML = list.length ? list.map((i, n) => cardHTML(i, n, anim)).join('')
      : `<div class="empty">${items.length ? 'Nada encontrado com esse filtro.' : `<span class="em-ico">${STK.sparkle}</span><b>Os primeiros materiais estão chegando!</b><br>Resumos, videoaulas e flashcards aparecem aqui assim que forem publicados.`}</div>`;
    reveal($('#grid')); reveal(app.querySelector('.atalhos') || app);
    const ah = $('#ahero .areahero');
    if (ah && matchMedia('(hover:hover)').matches) ah.addEventListener('pointermove', e => { const r = ah.getBoundingClientRect(); ah.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); ah.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
  };
  draw();
  $('#q').addEventListener('input', e => { S.q = e.target.value; draw(false); });
  window.bindNews && bindNews();
  const tabs = [...app.querySelectorAll('.atab')];
  const palco = [$('#ahero'), $('#discs'), $('#grid')];
  let trocando = false;
  const go = a => { if (a === S.area || trocando) return; dir = areas.indexOf(a) - areas.indexOf(S.area); S.area = a; S.disc = ''; SND('tab');
    tabs.forEach(x => x.setAttribute('aria-selected', x.dataset.a === a));
    const bar = app.querySelector('.tabsbar'), t = tabs.find(x => x.dataset.a === a); if (bar && t) bar.scrollTo({ left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    // saída suave, depois entrada
    trocando = true; palco.forEach(el => { el.style.setProperty('--d', dir < 0 ? -1 : 1); el.classList.remove('drag'); el.style.removeProperty('--dx'); el.classList.add('saindo'); });
    setTimeout(() => { palco.forEach(el => el.classList.remove('saindo')); draw(); trocando = false; }, 260); };
  tabs.forEach(b => b.addEventListener('click', () => go(b.dataset.a)));
  // deslizar o dedo para trocar de aba (celular): o conteúdo acompanha o dedo
  let sx = 0, sy = 0, eixo = '', fora = false; const zona = $('#lista');
  const arrasta = dx => palco.forEach(el => { el.classList.add('drag'); el.style.setProperty('--dx', dx + 'px'); });
  const solta = () => palco.forEach(el => { el.classList.remove('drag'); el.style.removeProperty('--dx'); });
  zona.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; eixo = ''; fora = !!e.target.closest('.tabsbar, .chips, .search'); }, { passive: true });
  zona.addEventListener('touchmove', e => { if (fora || trocando) return; const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    if (!eixo && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) eixo = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y';
    if (eixo !== 'x') return; const i = areas.indexOf(S.area) + (dx < 0 ? 1 : -1); arrasta((i >= 0 && i < areas.length ? .45 : .15) * dx); }, { passive: true });
  zona.addEventListener('touchend', e => { if (eixo !== 'x' || fora) return; const dx = e.changedTouches[0].clientX - sx; const i = areas.indexOf(S.area) + (dx < 0 ? 1 : -1);
    if (Math.abs(dx) > 70 && i >= 0 && i < areas.length) go(areas[i]); else solta(); }, { passive: true });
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
  app.innerHTML = esqueleto();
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
      + (m.body && ['resumo', 'texto'].includes(m.kind) ? leitorHTML() : '')
      + (m.kind === 'caso' ? '<div id="casobox"></div>' : m.kind === 'glossario' ? '<div id="glossbox"></div>' : m.kind === 'questoes' ? '<div id="quizbox"></div>' : m.kind === 'trilha' ? '<div id="trilhabox"></div>' : m.kind === 'flashcards' ? '<div id="deck"></div>' : m.kind === 'dica' && m.body ? `<div class="dicabox"><span class="dstk">💡</span><span class="fita"></span><div class="prose">${md(m.body)}</div></div>` : m.body ? `<div class="prose" id="leitura">${md(m.body)}</div>` : '')
      + (fileUrl && !isVid ? `<p><a class="btn dark" href="${esc(fileUrl)}" target="_blank" rel="noopener">Abrir arquivo</a></p>${/\.pdf$/i.test(m.file_path) ? `<iframe class="pdf" src="${esc(fileUrl)}" title="PDF"></iframe>` : /\.(png|jpe?g|webp|gif)$/i.test(m.file_path) ? `<img src="${esc(fileUrl)}" alt="" style="max-width:100%;border-radius:12px">` : ''}` : '')
      + (DEMO && m.file_path === undefined && /video|pdf|link/.test(m.kind) ? '<div class="empty">No modo de demonstração não há arquivo nem vídeo.</div>' : '');
  }
  const [ha, hd] = splitCat(head.category); const hth = themeOf(ha);
  const dt = hd ? themeOf(hd) : {}; const th = dt.m ? dt : hth; setTint(th.bg);
  const sks = [...new Set([discKey(hd), ...(th.sk || []), ...(hth.sk || [])].filter(Boolean))].slice(0, 5);
  const mini = sks[0] ? `--mini:url(&quot;data:image/svg+xml,${encodeURIComponent(STK[sks[0]].includes('xmlns') ? STK[sks[0]] : STK[sks[0]].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'))}&quot;);` : '';
  const grp = ha && hd ? grupoDe(ha, hd) : '';
  const palavras = m && m.body && m.kind !== 'flashcards' ? m.body.split(/\s+/).length : 0;
  const wm = m && S.user ? `style="--wm:url(&quot;data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='320' height='180'><text x='10' y='110' transform='rotate(-24 160 90)' font-family='sans-serif' font-size='15' fill='rgba(17,17,17,0.07)'>${S.user.email.replace(/[<>&'"]/g, '')}</text></svg>`)}&quot;)"` : '';
  app.innerHTML = `<div class="wrap page matpage" style="--cc:${corDe(head.category)};--bgc:${th.bg};${mini}">${migalha([['Início', '#'], ...(ha ? [[ha, rotaArea(ha)]] : []), ...(hd ? [[hd, rotaCat(head.category)]] : []), [head.title]])}
    ${ha ? `<div class="areahero dochero enter" style="--d:1;--bgc:${th.bg};--cc:${corDe(head.category)}">
      <div class="ah-txt"><span class="ah-kick">${esc(ha)}${grp && grp !== 'Outras' ? ' › ' + esc(grp) : ''}</span><h3>${esc(hd || ha)}</h3><p>${esc(th.tag || '')}</p></div>
      <div class="ah-art">${sks.map((k, n) => `<span class="ah-s ah${n}">${STK[k]}</span>`).join('')}</div>
      <span class="confete c1"></span><span class="confete c2"></span><span class="confete c3"></span></div>` : ''}
    <div class="deco" aria-hidden="true">${sks.slice(0, 4).map((k, n) => `<span style="--r0:${n % 2 ? 8 : -8}deg;animation-delay:-${n * 1.5}s">${STK[k]}</span>`).join('')}</div>
    <article class="doc ${wm ? 'wm' : ''}" ${wm}>
    <span class="tag ${head.is_free ? 'free' : 'lock'}">${head.is_free ? 'Grátis' : 'Alunos'}</span>
    <h1>${esc(head.title)}</h1>
    ${head.selos && head.selos.length ? `<div class="selos">${selosHTML(head.selos)}</div>` : ''}
    <div class="meta">${esc((KIND[head.kind] || KIND.resumo)[0])}${head.category ? ' · ' + esc(splitCat(head.category).filter(Boolean).join(' · ')) : ''} · ${fmtDate(head.created_at)}${head.updated_at ? ' · atualizado em ' + fmtDate(head.updated_at) : ''}${head.revisado_em ? ' · <b class="revis">✔️ revisado em ' + fmtDate(head.revisado_em + 'T12:00') + '</b>' : ''}${palavras > 150 ? ` · ⏱️ ${Math.max(1, Math.round(palavras / 200))} min de leitura` : ''}</div>
    ${head.description ? `<p style="font-size:18px;color:var(--ink2)">${esc(head.description)}</p>` : ''}
    ${body}
    ${acoesMaterial(m)}
    <aside class="aviso">⚕️ ${AVISO_EDU} Material protegido por direitos autorais, de uso pessoal e intransferível: não compartilhe, revenda nem republique.</aside></article></div>`;
  if (m && m.kind === 'flashcards') deck($('#deck'), parseCards(m.body), 'fc_' + m.id, (c, v) => EU.srsMarca(m.id, c, v));
  if (m && m.kind === 'questoes') quiz($('#quizbox'), parseQuestoes(m.body), { mid: m.id, cat: m.category });
  const todos = await api.catalog().catch(() => []);
  if (m && m.kind === 'trilha') trilhaView($('#trilhabox'), m.body, todos);
  bindAcoes(m); posMaterial(m, head);
  const rel = todos.filter(i => i.category === head.category && String(i.id) !== String(head.id)).slice(0, 3);
  if (rel.length && app.querySelector('.matpage')) { app.querySelector('.matpage').insertAdjacentHTML('beforeend', `<h2 class="sec">Mais de ${esc(catLabel(head.category))}</h2>${gridHTML(rel)}<p style="text-align:center;margin-top:18px"><a class="btn" href="${rotaCat(head.category)}">Ver tudo de ${esc(catLabel(head.category))} →</a></p>`); reveal(app); }
  if ($('#leitura') && palavras > 80) progressoLeitura();
}

function progressoLeitura() {
  const bar = document.createElement('div'); bar.className = 'lerbar'; bar.innerHTML = '<i></i>'; document.body.appendChild(bar);
  const doc = $('#leitura'); const upd = () => { if (!doc.isConnected) { removeEventListener('scroll', upd); bar.remove(); return; } const r = doc.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .4 - r.top) / r.height)); bar.firstChild.style.transform = `scaleX(${p})`; };
  addEventListener('scroll', upd, { passive: true }); upd();
}

// ───────── flashcards ─────────
function deck(el, cards, key, onMark) {
  if (!el) return;
  if (!cards.length) { el.innerHTML = '<div class="empty">Este deck ainda não tem cartões.</div>'; return; }
  let res = {}; try { res = JSON.parse(localStorage.getItem(key) || '{}'); } catch {}
  let ordem = cards.map((_, i) => i), pos = 0, virado = false;
  const salva = () => { try { localStorage.setItem(key, JSON.stringify(res)); } catch {} };
  el.innerHTML = `<div class="deck">
    <div class="dk-top"><b id="dkc"></b><div class="dk-bar"><i id="dkb"></i></div><button class="btn sm" type="button" id="dksh" title="Embaralhar">🔀 <span>Embaralhar</span></button></div>
    <div class="dk-stage" id="dks"></div>
    <div class="dk-act"><button class="btn sm dk-nav" type="button" id="dkp" aria-label="Anterior">←</button><button class="btn dk-no" type="button" id="dkn">😅 Errei</button><button class="btn pri dk-ok" type="button" id="dko">😎 Acertei</button><button class="btn sm dk-nav" type="button" id="dkx" aria-label="Próximo">→</button></div>
    <p class="dk-kb">Toque no cartão para virar · arraste para a direita se acertou e para a esquerda se errou · no teclado: espaço, ← →, 1 errei, 2 acertei</p></div>`;
  const stage = el.querySelector('#dks');
  const card = (c, i) => `<div class="fc" tabindex="0" role="button" aria-label="Cartão ${i + 1}: toque para virar"><div class="fc-in">
      <div class="fc-f">${c.tema ? `<span class="fc-tema">${esc(c.tema)}</span>` : ''}<small>pergunta</small><div class="fc-t">${md(c.f)}</div><span class="fc-hint">toque para ver a resposta ↻</span></div>
      <div class="fc-b"><small>resposta</small><div class="fc-t">${md(c.b)}</div>${res[i] ? `<span class="fc-st ${res[i]}">${res[i] === 'ok' ? 'você acertou da última vez' : 'você errou da última vez'}</span>` : ''}</div></div></div>`;
  const placar = () => { el.querySelector('#dkc').textContent = `${Math.min(pos + 1, ordem.length)} / ${ordem.length}`; el.querySelector('#dkb').style.transform = `scaleX(${Math.min(pos, ordem.length) / ordem.length})`; };
  const troca = (novo, d) => { const velho = stage.querySelector('.fc-wrap:not(.sai)'); if (velho) { velho.style.setProperty('--d', d); velho.classList.add('sai'); setTimeout(() => velho.remove(), 500); }
    novo.style.setProperty('--d', d); stage.appendChild(novo); requestAnimationFrame(() => requestAnimationFrame(() => novo.classList.remove('entra'))); };
  const show = (d = 1) => {
    virado = false; placar();
    if (pos >= ordem.length) return fim();
    const novo = document.createElement('div'); novo.className = 'fc-wrap entra'; novo.innerHTML = card(cards[ordem[pos]], ordem[pos]); troca(novo, d);
    const fc = novo.querySelector('.fc'); fc.addEventListener('click', vira); fc.addEventListener('keydown', e => { if (e.key === 'Enter') vira(); });
    el.querySelector('.dk-act').classList.remove('off');
  };
  const vira = () => { const fc = stage.querySelector('.fc-wrap:not(.sai) .fc'); if (!fc) return; virado = !virado; fc.classList.toggle('flip', virado); SND('flip'); };
  const anda = d => { const p = pos + d; if (p < 0 || p > ordem.length) return; pos = p; show(d); };
  const marca = v => { if (pos >= ordem.length) return; try { navigator.vibrate?.(v === 'ok' ? 15 : [12, 50, 12]); } catch { } res[ordem[pos]] = v; salva(); if (onMark) onMark(cards[ordem[pos]], v); SND(v === 'ok' ? 'pop' : 'error'); stage.querySelector('.fc-wrap:not(.sai)')?.classList.add(v === 'ok' ? 'acertou' : 'errou'); setTimeout(() => anda(1), 260); };
  const fim = () => { const erros = ordem.filter(i => res[i] === 'no'); const ok = ordem.filter(i => res[i] === 'ok').length;
    el.querySelector('.dk-act').classList.add('off'); SND(ok === ordem.length ? 'success' : 'pop'); if (ok === ordem.length) confete(70);
    const f = document.createElement('div'); f.className = 'fc-wrap entra'; f.innerHTML = `<div class="dk-fim"><span class="dk-emoji">${ok === ordem.length ? '🏆' : ok >= ordem.length * .7 ? '🔥' : '💪'}</span><h3>Você acertou ${ok} de ${ordem.length}</h3><p>${ok === ordem.length ? 'Gabaritou! Volte amanhã para fixar.' : 'Revise agora os que errou e de novo amanhã: é a repetição espaçada que faz grudar.'}</p>
      <div class="dk-fbt">${erros.length ? `<button class="btn pri" type="button" id="dkre">${erros.length === 1 ? 'Rever o que errei' : `Rever os ${erros.length} que errei`}</button>` : ''}<button class="btn" type="button" id="dkag">Recomeçar tudo</button></div></div>`;
    troca(f, 1);
    f.querySelector('#dkre')?.addEventListener('click', () => { ordem = erros; pos = 0; show(1); });
    f.querySelector('#dkag').addEventListener('click', () => { ordem = cards.map((_, i) => i); pos = 0; show(1); }); };
  el.querySelector('#dkp').onclick = () => anda(-1); el.querySelector('#dkx').onclick = () => anda(1);
  el.querySelector('#dko').onclick = () => marca('ok'); el.querySelector('#dkn').onclick = () => marca('no');
  el.querySelector('#dksh').onclick = () => { for (let i = ordem.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ordem[i], ordem[j]] = [ordem[j], ordem[i]]; } pos = 0; show(1); };
  const kb = e => { if (!el.isConnected) return removeEventListener('keydown', kb); if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); vira(); } else if (e.key === 'ArrowRight') anda(1); else if (e.key === 'ArrowLeft') anda(-1); else if (e.key === '1') marca('no'); else if (e.key === '2') marca('ok'); };
  addEventListener('keydown', kb);
  // arrastar o cartão: direita = acertei, esquerda = errei
  let sx = 0, sy = 0, dx = 0, eixo = '';
  const atual = () => stage.querySelector('.fc-wrap:not(.sai)');
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; eixo = ''; }, { passive: true });
  stage.addEventListener('touchmove', e => { const w = atual(); if (!w || pos >= ordem.length) return; const x = e.touches[0].clientX - sx, y = e.touches[0].clientY - sy;
    if (!eixo && (Math.abs(x) > 8 || Math.abs(y) > 8)) eixo = Math.abs(x) > Math.abs(y) ? 'x' : 'y'; if (eixo !== 'x') return;
    dx = x; w.style.transition = 'none'; w.style.transform = `translateX(${dx}px) rotate(${dx / 16}deg)`; w.dataset.lado = dx > 50 ? 'ok' : dx < -50 ? 'no' : ''; }, { passive: true });
  stage.addEventListener('touchend', () => { const w = atual(); if (!w || eixo !== 'x') return; w.style.transition = ''; w.style.transform = ''; delete w.dataset.lado;
    if (Math.abs(dx) > 90) marca(dx > 0 ? 'ok' : 'no'); });
  show(1);
}

function access() {
  app.innerHTML = `<div class="wrap page"><a class="back" href="#">← Voltar</a><div class="doc">${paywall()}
  <h2 style="margin-top:32px">Como funciona</h2>
  <ol class="prose"><li>Crie sua conta em <a href="#entrar">Entrar</a> com seu e-mail.</li>
  ${C.payLink ? '<li>Faça o pagamento pelo botão acima.</li><li>Envie o comprovante e o e-mail da conta pelo WhatsApp.</li>' : '<li>Peça seu acesso pelo WhatsApp informando o e-mail da conta.</li>'}
  <li>Assim que o acesso for liberado, todos os materiais abrem para você.</li></ol></div></div>`;
}

function signup() {
  app.innerHTML = `<div class="wrap"><form class="box wide" id="f" novalidate>
    <span class="pill">✨ bem-vindo(a) à galera</span>
    <h1 style="margin-top:12px">Criar conta</h1>
    ${profileFields()}
    <label for="em">E-mail</label><input id="em" type="email" autocomplete="email" required>
    <label for="pw">Senha (mínimo 6 caracteres)</label><input id="pw" type="password" autocomplete="new-password" minlength="6" required>
    <label class="check"><input id="pc" type="checkbox"> <span>Tenho 18 anos ou mais, li e aceito os <a href="#termos" target="_blank">Termos de Uso</a> e a <a href="#privacidade" target="_blank">Política de Privacidade</a>. <b>(obrigatório)</b></span></label>
    <label class="check"><input id="pmk" type="checkbox"> <span>Quero receber novidades e avisos do ${esc(C.siteName || 'site')} por WhatsApp e e-mail. (opcional, pode cancelar quando quiser)</span></label>
    <button class="btn pri" style="width:100%;margin-top:18px" type="submit">Criar conta</button>
    <div id="m"></div>
    <p style="font-size:15px;margin-bottom:0"><a href="#entrar">Já tenho conta</a></p>
  </form></div>`;
  bindTel();
  $('#f').addEventListener('submit', async e => {
    e.preventDefault(); const m = $('#m'); const p = readProfile(); const email = $('#em').value.trim().toLowerCase(); const pw = $('#pw').value;
    const erro = checkProfile(p) || (!/^\S+@\S+\.\S+$/.test(email) ? 'Digite um e-mail válido.' : pw.length < 6 ? 'A senha precisa ter pelo menos 6 caracteres.' : !$('#pc').checked ? 'Para criar a conta, confirme que tem 18 anos ou mais e aceite os Termos e a Política de Privacidade.' : '');
    if (erro) { SND('error'); m.className = 'msg err'; m.textContent = erro; return; }
    e.submitter.disabled = true; m.className = 'msg'; m.textContent = 'Criando sua conta…';
    try { await api.signUp(email, pw, { ...p, consent: true, marketing: $('#pmk').checked, termos_versao: C.termosVersao || '', aceite_em: new Date().toISOString(), indicado_por: (() => { try { return localStorage.getItem('mpgz_ref') || null; } catch { return null; } })() }); boasVindas(p, email); }
    catch (err) { e.submitter.disabled = false; SND('error'); m.className = 'msg err'; m.textContent = traduz(err); }
  });
}

function boasVindas(p, email) {
  SND('success'); setTimeout(() => SND('brand'), 450); confete(90);
  app.innerHTML = `<div class="wrap"><div class="box wide welcome">
    <div class="wstk">${['baby', 'heart', 'steth', 'pill', 'brain'].map(k => `<span>${STK[k]}</span>`).join('')}</div>
    <span class="pill">🎉 conta criada</span>
    <h1>Bem-vindo(a) ao <mark>${esc(C.siteName || '')}</mark>, ${esc(primeiro(p.nome))}!</h1>
    <p class="lead">Que bom ter você na galera. Falta só um passo:</p>
    <ol class="wsteps">
      <li><b>Abra seu e-mail</b><span>${esc(email)} · confira também o spam e as promoções</span></li>
      <li><b>Toque no link de confirmação</b><span>que acabamos de enviar</span></li>
      <li><b>Pronto!</b><span>você volta para cá já logado(a) e pode começar a estudar</span></li>
    </ol>
    <a class="btn pri" href="#entrar" style="width:100%">Já confirmei, quero entrar →</a>
  </div></div>`;
}

async function perfil() {
  if (!S.user) { location.hash = 'entrar'; return; }
  app.innerHTML = `<div class="wrap page"><p>Carregando…</p></div>`;
  const p = await api.profile().catch(() => ({})) || {};
  const acc = S.admin ? null : await api.myAccess().catch(() => null);
  const hoje = new Date().toISOString().slice(0, 10);
  const ativo = S.admin || (acc && (!acc.expires_at || acc.expires_at >= hoje));
  const status = S.admin ? '<span class="tag draft">👑 Administrador</span>'
    : ativo ? `<span class="tag free">✅ Acesso ativo${acc.expires_at ? ' até ' + new Date(acc.expires_at + 'T12:00').toLocaleDateString('pt-BR') : ''}</span>`
    : '<a class="tag lock" href="#acesso" style="text-decoration:none">Sem acesso · liberar →</a>';
  app.innerHTML = `<div class="wrap page"><div class="profile">
    <div class="pcard" style="--cc:${catColor(S.user.email)}">
      <div class="pavatar">${esc(iniciais(p.nome || S.user.email))}</div>
      <div class="pinfo"><h1>${esc(p.nome || 'Seu perfil')}</h1>
        <p>${p.faculdade ? '🏫 ' + esc(p.faculdade) : 'Complete seu perfil 👇'}</p>
        <div class="pbadges">${p.ingresso ? `<span>📚 ${esc(periodo(p.ingresso))}</span>` : ''}${p.formatura ? `<span>🎓 formatura ${esc(fmtSem(p.formatura))}</span>` : ''}${status}</div>
      </div>
      <span class="pstk">${STK.steth}</span>
    </div>
    <form class="panel" id="pfm" novalidate>
      <h2>Meus dados</h2>
      ${p._semTabela ? '<div class="msg err">O administrador ainda precisa ativar os perfis no banco (perfil.sql). Seus dados ficam salvos na sua conta enquanto isso.</div>' : ''}
      ${profileFields(p)}
      <label for="pe">E-mail</label><input id="pe" type="email" value="${esc(S.user.email)}" disabled>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn pri" type="submit">Salvar</button><a class="btn" href="#senha">Trocar senha</a><button class="btn danger" type="button" id="out">Sair</button></div>
      <div id="pm"></div>
    </form></div></div>`;
  bindTel();
  $('#out').addEventListener('click', async () => { await api.signOut(); navigator.serviceWorker?.controller?.postMessage('limpar-dados'); location.hash = ''; });
  $('#pfm').addEventListener('submit', async e => {
    e.preventDefault(); const m = $('#pm'); const np = readProfile(); const erro = checkProfile(np);
    if (erro) { SND('error'); m.className = 'msg err'; m.textContent = erro; return; }
    try { await api.saveProfile(np); await refreshAuth(); SND('success'); toast('<div><b>Perfil salvo ✅</b></div>', 1800); perfil(); } catch (err) { SND('error'); m.className = 'msg err'; m.textContent = traduz(err); }
  });
}

function privacidade() {
  const nome = esc(C.siteName || 'este site');
  app.innerHTML = `<div class="wrap page"><a class="back" href="#">← Voltar</a><article class="doc prose legal">
    <h1>Política de Privacidade</h1>
    <p class="meta">Versão ${esc(C.termosVersao || '')}</p>
    <h2>1. Quem é o responsável pelos seus dados</h2>
    <p>O controlador dos dados é ${fill(EMP.nome, 'nome completo ou razão social')}, ${fill(EMP.documento, 'CPF ou CNPJ')}, com endereço em ${fill(EMP.endereco, 'endereço')}. Canal para assuntos de privacidade: ${fill(EMP.email, 'e-mail de contato')}.</p>
    <h2>2. Quais dados coletamos</h2>
    <ul><li><b>Cadastro:</b> nome, e-mail, faculdade, semestre de ingresso, formatura prevista e telefone.</li><li><b>Conta e acesso:</b> data de cadastro, aceite destes termos (data e versão), situação do acesso e registros técnicos de login.</li><li><b>Preferências no seu aparelho:</b> o site guarda no navegador a sua sessão de login e se os sons estão ligados. Não usamos cookies de publicidade.</li></ul>
    <h2>3. Para que usamos e com qual base legal (LGPD, Lei 13.709/2018)</h2>
    <ul><li><b>Criar a conta, liberar e controlar o acesso aos materiais:</b> execução do contrato (art. 7º, V).</li><li><b>Atendimento, avisos sobre a conta e cobrança:</b> execução do contrato e legítimo interesse (art. 7º, V e IX).</li><li><b>Novidades e divulgação por WhatsApp/e-mail:</b> somente se você marcar essa opção, com base no seu consentimento (art. 7º, I), que pode ser retirado a qualquer momento.</li><li><b>Cumprir obrigações legais e exercer direitos em processos:</b> art. 7º, II e VI.</li></ul>
    <h2>3.1 Newsletter, dúvidas e ranking</h2>
    <ul><li><b>Newsletter:</b> guardamos o e-mail (e o nome, se informado) para enviar novidades do site, com base no seu <b>consentimento</b> (art. 7º, I). Você pode sair a qualquer momento pelo link do próprio e-mail ou pelo contato.</li><li><b>Mande sua dúvida:</b> guardamos o texto e, se você informar, nome e e-mail, só para responder e para sugerir novos conteúdos. As dúvidas podem virar material do site <b>sem identificar você</b>.</li><li><b>Ranking da sala vermelha:</b> mostramos apenas o <b>primeiro nome</b>, a pontuação e o tempo de quem está logado e termina o caso.</li><li><b>Uso offline:</b> o app instalado guarda no seu aparelho uma cópia dos materiais abertos, para ler sem internet. A cópia é apagada quando você sai da conta.</li></ul>
    <h2>4. Com quem compartilhamos</h2>
    <p>Com fornecedores necessários para o site funcionar, como hospedagem, banco de dados e, se houver, plataforma de pagamento, que podem armazenar dados em servidores fora do Brasil, com salvaguardas contratuais. Não vendemos seus dados nem os cedemos para publicidade de terceiros. Podemos fornecê-los a autoridades quando a lei exigir.</p>
    <h2>5. Por quanto tempo guardamos</h2>
    <p>Enquanto a conta estiver ativa e, depois, pelo prazo necessário para cumprir obrigações legais e para a defesa em eventuais processos. Registros de acesso podem ser guardados pelo prazo previsto no Marco Civil da Internet (Lei 12.965/2014).</p>
    <h2>6. Seus direitos (art. 18 da LGPD)</h2>
    <p>Você pode confirmar se tratamos seus dados, acessá-los, corrigi-los (inclusive pela página <b>Perfil</b>), pedir anonimização, portabilidade ou eliminação, saber com quem compartilhamos e revogar o consentimento. Basta escrever para ${fill(EMP.email, 'e-mail de contato')}${C.whatsapp ? ' ou chamar no WhatsApp de contato' : ''}. Você também pode reclamar à ANPD.</p>
    <h2>7. Segurança</h2>
    <p>Usamos login com senha, conexão criptografada e regras de acesso no servidor. Nenhum sistema é 100% invulnerável; se houver incidente relevante, avisaremos você e a ANPD na forma da lei.</p>
    <h2>8. Alterações</h2>
    <p>Esta política pode ser atualizada. Mudanças relevantes serão avisadas no site ou por e-mail.</p>
  </article></div>`;
}

function termos() {
  const nome = esc(C.siteName || 'este site');
  app.innerHTML = `<div class="wrap page"><a class="back" href="#">← Voltar</a><article class="doc prose legal">
    <h1>Termos de Uso</h1>
    <p class="meta">Versão ${esc(C.termosVersao || '')}</p>
    <h2>1. Quem somos</h2>
    <p>O ${nome} é oferecido por ${fill(EMP.nome, 'nome completo ou razão social')}, ${fill(EMP.documento, 'CPF ou CNPJ')}, ${fill(EMP.endereco, 'endereço')}, contato ${fill(EMP.email, 'e-mail de contato')}${C.whatsapp ? ' e WhatsApp de contato' : ''}.</p>
    <h2>2. O que é o serviço</h2>
    <p>Plataforma de <b>materiais de estudo</b> (resumos, videoaulas, PDFs e links) para estudantes de medicina. O conteúdo é <b>educacional</b>: não é consulta, não substitui livros-texto, diretrizes, protocolos oficiais, a orientação de professores e preceptores nem a avaliação médica individual. Não o utilize para autodiagnóstico, automedicação ou como única base para condutas com pacientes. Buscamos manter o conteúdo correto e atualizado, mas a medicina muda; confira sempre as fontes oficiais. Não garantimos aprovação em provas, residência ou concursos.</p>
    <h2>3. Cadastro e conta</h2>
    <p>Para se cadastrar é preciso ter 18 anos ou mais e informar dados verdadeiros. A conta é <b>pessoal e intransferível</b>: não compartilhe login e senha. Você é responsável pelo uso da sua conta.</p>
    <h2>4. Acesso, preço e pagamento</h2>
    <p>Parte do conteúdo é gratuita; o restante exige acesso liberado, pelo prazo contratado. Preço, prazo e forma de pagamento são informados antes da compra${C.price ? ` (atualmente: ${esc(C.price)})` : ''}. O acesso pode levar algum tempo para ser liberado após a confirmação do pagamento.</p>
    <h2>5. Direito de arrependimento</h2>
    <p>Como a contratação é feita pela internet, você pode desistir em até <b>7 dias</b> a contar da contratação ou da liberação do acesso e receber de volta os valores pagos (art. 49 do Código de Defesa do Consumidor). Basta pedir pelos canais de contato.</p>
    <h2>6. Direitos autorais e uso permitido</h2>
    <p>Todo o conteúdo (textos, resumos, vídeos, imagens, ilustrações, marca e layout) é protegido pela Lei 9.610/1998 e pertence ao ${nome} ou a seus autores. O acesso é uma <b>licença de uso pessoal, não exclusiva e intransferível</b>, só para os seus estudos. É proibido copiar, gravar a tela, baixar para redistribuir, revender, compartilhar em grupos, drives ou redes sociais ou republicar o conteúdo, no todo ou em parte. Os materiais podem exibir o seu e-mail como marca d'água para coibir vazamentos.</p>
    <h2>7. Condutas proibidas e suspensão</h2>
    <p>É proibido compartilhar a conta, tentar burlar o controle de acesso, usar robôs para extrair conteúdo e publicar dados de pacientes. Havendo violação, o acesso pode ser suspenso ou cancelado, depois de aviso e oportunidade de explicação, salvo em caso de violação grave, sem prejuízo das medidas legais cabíveis.</p>
    <h2>8. Disponibilidade</h2>
    <p>Trabalhamos para manter o site no ar, mas podem ocorrer interrupções para manutenção ou por falhas de terceiros, como hospedagem e internet. Conteúdos podem ser atualizados, reorganizados ou substituídos.</p>
    <h2>9. Privacidade</h2>
    <p>O tratamento de dados pessoais segue a <a href="#privacidade">Política de Privacidade</a>.</p>
    <h2>10. Alterações e foro</h2>
    <p>Estes termos podem ser atualizados, com aviso no site; a versão vigente fica sempre nesta página. Aplica-se a lei brasileira, inclusive o Código de Defesa do Consumidor. Fica assegurado ao consumidor o foro do seu domicílio.</p>
  </article></div>`;
}

function login(mode = 'in') {
  const t = { in: ['Entrar', 'Entrar'], up: ['Criar conta', 'Criar conta'], reset: ['Recuperar senha', 'Enviar link'] }[mode];
  app.innerHTML = `<div class="wrap"><form class="box" id="f" novalidate>
    ${mode === 'in' ? `<div class="wstk sm">${['heart', 'steth', 'pill'].map(k => `<span>${STK[k]}</span>`).join('')}</div><span class="pill">👋 que bom te ver de novo</span>` : ''}
    <h1 ${mode === 'in' ? 'style="margin-top:12px"' : ''}>${mode === 'in' ? 'Bem-vindo(a) de volta!' : t[0]}</h1>
    <label for="em">E-mail</label><input id="em" type="email" autocomplete="email" required>
    ${mode === 'reset' ? '' : `<label for="pw">Senha</label><input id="pw" type="password" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}" minlength="6" required>`}
    <button class="btn pri" style="width:100%;margin-top:18px" type="submit">${t[1]}</button>
    <div id="m"></div>
    <p style="font-size:15px;margin-bottom:0">${mode === 'in' ? '<a href="#criar">Criar conta</a> · <a href="#recuperar">Esqueci a senha</a>' : '<a href="#entrar">Já tenho conta</a>'}</p>
  </form></div>`;
  $('#f').addEventListener('submit', async e => {
    e.preventDefault(); const m = $('#m'); const email = $('#em').value.trim(); const pw = $('#pw')?.value;
    try {
      if (mode === 'in') { await api.signIn(email, pw); await refreshAuth(); boasVindasDeVolta(); location.hash = S.admin ? 'admin' : ''; }
      else if (mode === 'up') { await api.signUp(email, pw); m.className = 'msg'; m.textContent = 'Conta criada. Confirme pelo link enviado ao seu e-mail e depois entre.'; }
      else { await api.reset(email); m.className = 'msg'; m.textContent = 'Se o e-mail estiver cadastrado, você vai receber um link para criar uma nova senha.'; }
    } catch (err) { SND('error'); m.className = 'msg err'; m.textContent = traduz(err); }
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
    <div class="tabs"><a class="btn sm ${tab === 'materiais' ? 'dark' : ''}" href="#admin">Materiais</a><a class="btn sm ${tab === 'alunos' ? 'dark' : ''}" href="#alunos">Alunos</a><a class="btn sm ${tab === 'equipe' ? 'dark' : ''}" href="#equipe">👥 Quem faz</a><a class="btn sm ${tab === 'numeros' ? 'dark' : ''}" href="#numeros">📊 Números</a><a class="btn sm ${tab === 'contatos' ? 'dark' : ''}" href="#contatos">📬 Dúvidas e newsletter</a><a class="btn sm ${tab === 'reportes' ? 'dark' : ''}" href="#reportes">🚩 Erros reportados</a></div>
    <div id="adm"></div></div>`;
  tab === 'alunos' ? adminMembers() : tab === 'equipe' ? adminEquipe() : tab === 'numeros' ? adminNumeros() : tab === 'reportes' ? adminReportes() : tab === 'contatos' ? adminContatos() : adminMaterials();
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
      <label>1. Grande área</label><input id="ma" type="hidden" value="${esc(ma)}">
      <div class="apick">${areaList.map(a => `<button type="button" class="apk" data-a="${esc(a)}" aria-pressed="${a === ma}" style="--cc:${areaColor(a)}"><span>${STK[themeOf(a).sk?.[0]] || STK.sparkle}</span>${esc(a)}</button>`).join('')}</div>
      <label for="msel">2. Matéria</label><select id="msel"></select>
      <input id="mc" type="text" value="${esc(md)}" placeholder="Digite o nome da nova matéria" hidden>
      <div class="prevwrap"><span class="prevlab">Assim vai aparecer no site:</span><div id="mprev"></div></div>
      <div class="row">
      <div><label for="mk">Tipo</label><select id="mk">${Object.entries(KIND).map(([k, v]) => `<option value="${k}" ${k === m.kind ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></div></div>
      <label for="md">Descrição curta (aparece na vitrine)</label><input id="md" type="text" value="${esc(m.description || '')}">
      <label for="mv">Link do vídeo (YouTube, Vimeo) ou link externo</label><input id="mv" type="url" value="${esc(m.video_url || '')}" placeholder="https://">
      <label for="mf2">Arquivo (PDF, imagem ou vídeo)${m.file_path ? ` · atual: ${esc(m.file_path)}` : ''}</label><input id="mf2" type="file" accept=".pdf,image/*,video/*">
      <div class="mbhead"><label for="mb" id="mbl"></label><button class="btn sm" type="button" id="mimg">📷 Inserir imagem</button><input type="file" id="mimgf" accept="image/*" hidden><button class="btn sm" type="button" id="mmod">✍️ Usar modelo</button></div>
      <div class="mbhelp" id="mbh"></div>
      <textarea id="mb">${esc(m.body || '')}</textarea>
      <div class="mbinfo" id="mbi"></div>
      <div class="trpick" id="trp" hidden><b>Adicionar materiais à trilha</b><input id="trq" type="search" placeholder="🔎 Buscar material pelo título"><div class="trlist" id="trl"></div></div>
      <label>Selos (opcional)</label><div class="selopick">${Object.entries(SELOS).map(([k, v]) => `<label class="check"><input type="checkbox" class="msel" value="${k}" ${(m.selos || []).includes(k) ? 'checked' : ''}> ${v[0]}</label>`).join('')}</div>
      <div class="row"><div><label for="mrev">Revisado em (opcional)</label><input id="mrev" type="date" value="${esc(m.revisado_em || '')}"></div>
        <div><label for="mpa">Agendar publicação (opcional)</label><input id="mpa" type="datetime-local" value="${m.publish_at ? new Date(new Date(m.publish_at).getTime() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16) : ''}"></div></div>
      <label class="check"><input id="mfree" type="checkbox" ${m.is_free ? 'checked' : ''}> Grátis (qualquer pessoa vê)</label>
      <label class="check"><input id="mpub" type="checkbox" ${m.published ? 'checked' : ''}> Publicado</label>
      <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap"><button class="btn pri" type="submit">${m.id ? 'Salvar alterações' : 'Publicar material'}</button>${m.id ? '<button class="btn" type="button" id="cancel">Cancelar</button>' : ''}</div>
      <div id="mm"></div>
    </form>
    <div class="panel"><h2>Publicados (${all.length})</h2><div class="list">${all.map(x => `<div class="li"><span class="t"><b>${esc(x.title)}</b><small>${esc((KIND[x.kind] || KIND.resumo)[0])}${x.category ? ' · ' + esc(splitCat(x.category).filter(Boolean).join(' › ')) : ''} · ${fmtDate(x.created_at)}</small></span>
      ${x.published ? '' : '<span class="tag draft">Rascunho</span>'}${x.publish_at && x.publish_at > new Date().toISOString() ? `<span class="tag draft">⏰ ${new Date(x.publish_at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</span>` : ''}${x.is_free ? '<span class="tag free">Grátis</span>' : ''}
      <button class="btn sm" type="button" data-e="${esc(x.id)}">Editar</button><button class="btn sm" type="button" data-c="${esc(x.id)}" title="Criar uma cópia para editar">Duplicar</button><button class="btn sm danger" type="button" data-d="${esc(x.id)}">Apagar</button></div>`).join('') || '<div class="empty">Nenhum material ainda.</div>'}</div></div>
  </div>`;
  const MOD = {
    resumo: ['Texto do resumo', 'Siga o padrão do site: <b>## seções</b>, <b>**negrito**</b>, <b>- listas</b>, tabelas e <b>&gt; caixa</b> para destaques. Clique em <b>Usar modelo</b> para o esqueleto completo.', '## Definição\nEscreva aqui em 2 ou 3 linhas.\n\n## Fisiopatologia\n- Ponto 1\n- Ponto 2\n\n## Quadro clínico\n| Sinal ou sintoma | O que indica |\n|---|---|\n| Exemplo | Explicação |\n\n## Diagnóstico\n- Exame de escolha:\n- Critérios:\n\n## Tratamento\n1. Primeira linha\n2. Alternativas\n\n## 🎯 Como cai na prova\n- O que as bancas mais cobram sobre o tema.\n\n## ⚠️ Pegadinhas\n- Erro comum 1\n\n> 💡 **Macete:** uma frase que gruda na cabeça.\n\n## 📚 Referências\n- Livro ou diretriz consultada (ano).'],
    texto: ['Texto corrido', 'Escreva em parágrafos, com uma linha em branco entre eles. Textos longos ganham tempo de leitura e barra de progresso.', 'Escreva o primeiro parágrafo aqui.\n\nDeixe uma linha em branco para começar outro parágrafo.\n\n## Use subtítulos assim\n\nDestaque com **negrito** e termos técnicos em *itálico*.\n\n> Uma observação importante fica numa caixa assim.'],
    caso: ['Caso clínico', 'Cada etapa começa com <b>[nome]</b>. As escolhas são linhas <b>- opção -&gt; nome-da-próxima-etapa | comentário</b>. Uma etapa sem escolhas é o final: comece com ✅ (deu certo) ou ❌ (deu errado). Clique em <b>Usar modelo</b>.', '[inicio]\nDescreva o paciente: idade, queixa, tempo de evolução, sinais vitais.\n\nQual é a sua conduta?\n- Primeira opção -> etapa2 | ✅ Por que está certa.\n- Segunda opção -> errou | ❌ Por que está errada.\n\n[etapa2]\nO que aconteceu depois (exame, evolução).\n- Opção correta -> fim | ✅ Comentário.\n- Opção arriscada -> errou | ❌ Comentário.\n\n[errou]\n❌ Conte a consequência e convide a tentar de novo.\n\n[fim]\n✅ **Caso concluído!** Resumo da conduta correta.'],
    glossario: ['Termos do glossário', 'Um termo por linha: <b>Termo :: definição</b>. <b># Letra</b> organiza (opcional). Os termos aparecem sublinhados nos resumos de todo o site.', '# A\nAnasarca :: Edema generalizado, que acomete o corpo todo.\n# B\nBradicardia :: Frequência cardíaca abaixo de 60 batimentos por minuto no adulto.'],
    flashcards: ['Cartões', 'Um cartão por linha: <b>Pergunta :: Resposta</b>. Para textos longos use <b>P:</b> e <b>R:</b> em linhas separadas. <b># Tema</b> agrupa os cartões. Para pôr <b>imagem</b> na pergunta ou na resposta, deixe o cursor no lugar e clique em <b>📷 Inserir imagem</b>.', '# Tema 1\nPergunta curta? :: Resposta curta.\nOutra pergunta? :: Outra resposta, pode ter **negrito**.\n\n# Tema 2\nP: Pergunta mais longa,\nque ocupa mais de uma linha?\nR: Resposta também longa,\ncom quantas linhas precisar.'],
    dica: ['Texto da dica', 'Curta e marcante: 1 macete + por que funciona + como cai na prova. Ela aparece como um post-it.', '**Macete:** escreva a frase que gruda na cabeça.\n\nPor que funciona: explique em 1 ou 2 linhas.\n\n👉 Na prova: como isso costuma ser cobrado.'],
    video: ['Texto de apoio (opcional)', 'Aparece abaixo do vídeo: tópicos da aula, minutos importantes, links. <b>Aula grátis:</b> YouTube como <i>não listado</i>. <b>Aula de alunos:</b> Vimeo com privacidade &quot;só no meu domínio&quot; (o link do Vimeo vai no campo de vídeo).', '## Nesta aula\n- 00:00 Introdução\n- 05:30 Tema principal\n- 15:00 Casos clínicos\n\n> 💡 Assista com o resumo aberto ao lado.'],
    pdf: ['Texto de apoio (opcional)', 'Aparece acima do PDF.', 'Resumo em 1 página para revisar antes da prova.'],
    link: ['Texto de apoio (opcional)', 'Explique o que a pessoa vai encontrar no link.', 'Neste link você encontra ...'],
    questoes: ['Questões', 'Numere cada questão (<b>1.</b>), alternativas <b>a)</b> a <b>e)</b> e marque a correta com <b>*</b> antes da letra (<b>*c)</b>) ou escreva <b>Gabarito: C</b>. Comentário em linhas começando com <b>&gt;</b>. <b># Tema</b> agrupa.', '# Tema 1\n1. Escreva o enunciado da questão aqui. Pode ter várias linhas.\na) Alternativa A\nb) Alternativa B\n*c) Alternativa correta\nd) Alternativa D\n> Comentário: por que a C está certa e as outras erradas.\n\n2. Segunda questão?\na) Opção\nb) Opção\nc) Opção\nd) Opção\nGabarito: B\n> Comentário da questão 2.'],
    imagem: ['Comentário da imagem', 'Envie a imagem no campo de arquivo. No texto: o que observar, o diagnóstico e, <b>obrigatoriamente</b>, a fonte e a licença (ex.: foto própria, com consentimento e sem identificar o paciente; ou Wikimedia Commons, CC BY-SA, autor).', '## O que observar\n- Achado 1\n- Achado 2\n\n## Diagnóstico\nEscreva aqui.\n\n## 🎯 Como cai na prova\nEscreva aqui.\n\n## 📚 Fonte e licença\nFoto própria, com consentimento, sem identificar o paciente.'],
    trilha: ['Roteiro da trilha', 'Use <b># Semana 1</b> (ou Dia 1, Etapa 1) para as etapas e adicione materiais pela busca abaixo: eles entram como <b>@código</b>. Linhas sem @ viram dicas.', '# Semana 1: base\n(use a busca abaixo para adicionar materiais)\n\n# Semana 2: treino\nDica: faça as questões depois dos flashcards.']
  };
  const tipo = () => MOD[$('#mk').value] || MOD.resumo;
  const trl = () => { const q = norm($('#trq').value), na = $('#mb').value; const l = all.filter(x => x.kind !== 'trilha' && (!q || norm(x.title + ' ' + (x.category || '')).includes(q))).slice(0, 30);
    $('#trl').innerHTML = l.map(x => `<button type="button" class="tri ${na.includes('@' + x.id) ? 'in' : ''}" data-t="${esc(x.id)}"><small>${esc((KIND[x.kind] || KIND.resumo)[0])} · ${esc(catLabel(x.category))}</small>${esc(x.title)}<b>${na.includes('@' + x.id) ? '✓' : '+'}</b></button>`).join('') || '<small>Nenhum material encontrado.</small>'; };
  $('#trq').addEventListener('input', trl);
  $('#trl').addEventListener('click', e => { const b = e.target.closest('.tri'); if (!b || b.classList.contains('in')) return; const x = all.find(y => String(y.id) === b.dataset.t), ta = $('#mb');
    const linha = `- @${x.id} ${x.title}`; const pos = ta.selectionStart || ta.value.length; const antes = ta.value.slice(0, pos), depois = ta.value.slice(pos);
    ta.value = antes + (antes && !antes.endsWith('\n') ? '\n' : '') + linha + '\n' + depois.replace(/^\n/, ''); SND('pop'); info(); });
  const info = () => { const k = $('#mk').value; $('#trp').hidden = k !== 'trilha'; if (k === 'trilha') trl();
    if (k === 'questoes') { const n = parseQuestoes($('#mb').value).length; $('#mbi').innerHTML = n ? `✅ <b>${n}</b> questão(ões) reconhecida(s)` : '⚠️ Nenhuma questão reconhecida ainda: numere (1.), use a) b) c) e marque a correta com *'; return; }
    if (k === 'trilha') { const n = ($('#mb').value.match(/@[0-9a-zA-Z-]{2,36}/g) || []).length; $('#mbi').innerHTML = n ? `✅ <b>${n}</b> material(is) na trilha` : '⚠️ Adicione materiais pela busca abaixo.'; return; }
    if (k === 'caso') { const e = validaCaso($('#mb').value); $('#mbi').innerHTML = e ? '⚠️ ' + esc(e) : `✅ <b>${parseCaso($('#mb').value).ordem.length}</b> etapas reconhecidas`; return; }
    if (k === 'glossario') { const n = parseGlossario($('#mb').value).length; $('#mbi').innerHTML = n ? `✅ <b>${n}</b> termo(s) reconhecido(s)` : '⚠️ Use uma linha por termo: <b>Termo :: definição</b>'; return; }
    if (k !== 'flashcards') { $('#mbi').textContent = ''; return; } const n = parseCards($('#mb').value).length; $('#mbi').innerHTML = n ? `✅ <b>${n}</b> cartão(ões) reconhecido(s)` : '⚠️ Nenhum cartão reconhecido ainda: use <b>Pergunta :: Resposta</b>'; };
  const ajusta = () => { const t = tipo(); $('#mbl').textContent = t[0]; $('#mbh').innerHTML = t[1]; $('#mb').placeholder = t[2]; info(); };
  ajusta(); $('#mk').addEventListener('change', ajusta); $('#mb').addEventListener('input', info); bindImagemAdmin();
  $('#mmod').addEventListener('click', () => { const ta = $('#mb'); if (ta.value.trim() && !confirm('Substituir o texto atual pelo modelo?')) return; ta.value = tipo()[2]; ta.focus(); info(); SND('pop'); });
  const OUTRA = '__outra__';
  const fillDiscs = keep => { const a = $('#ma').value, cur = keep ?? $('#mc').value; const g = GRUPOS[a] || {};
    const extras = discsOf(a).filter(d => !(AREAS[a] || []).includes(d));
    const opt = d => `<option value="${esc(d)}" ${d === cur ? 'selected' : ''}>${esc(d)}</option>`;
    $('#msel').disabled = !a;
    $('#msel').innerHTML = !a ? '<option>Escolha primeiro a grande área ↑</option>' : '<option value="">Escolha a matéria…</option>'
      + Object.entries(g).map(([gn, l]) => gn ? `<optgroup label="${esc(gn)}">${l.map(opt).join('')}</optgroup>` : l.map(opt).join('')).join('')
      + (extras.length ? `<optgroup label="Criadas por você">${extras.map(opt).join('')}</optgroup>` : '')
      + `<option value="${OUTRA}">➕ Outra matéria (digitar)</option>`;
    if (a && cur && ![...$('#msel').options].some(o => o.value === cur)) { $('#msel').value = OUTRA; }
    $('#mc').hidden = $('#msel').value !== OUTRA; if ($('#msel').value !== OUTRA) $('#mc').value = $('#msel').value; prev(); };
  const prev = () => { const a = $('#ma').value, d = $('#mc').value.trim(), k = $('#mk').value;
    $('#mprev').innerHTML = !a ? '<div class="empty" style="padding:16px">Escolha a grande área e a matéria para ver o desenho.</div>'
      : `<div class="card k-${esc(k)}" style="--cc:${corDe(a + (d ? SEP + d : ''))};max-width:320px"><span class="k">${ico(k)} ${esc((KIND[k] || KIND.resumo)[0])}${d ? ' · ' + esc(d) : ''}</span><span class="cstk">${cardSticker({ id: $('#mt').value || d || a, category: a + (d ? SEP + d : '') })}</span><h3>${esc($('#mt').value || 'Título do material')}</h3>${$('#md').value ? `<p>${esc($('#md').value)}</p>` : ''}<span class="foot"><span>${esc(a)}${d ? ' › ' + esc(grupoDe(a, d) !== 'Outras' && grupoDe(a, d) ? grupoDe(a, d) + ' › ' : '') + esc(d) : ''}</span></span></div>`; };
  $('#adm').querySelectorAll('.apk').forEach(b => b.addEventListener('click', () => { $('#ma').value = b.dataset.a; $('#adm').querySelectorAll('.apk').forEach(x => x.setAttribute('aria-pressed', x === b)); SND('tab'); fillDiscs(''); $('#msel').focus(); }));
  $('#msel').addEventListener('change', () => { const v = $('#msel').value; $('#mc').hidden = v !== OUTRA; $('#mc').value = v === OUTRA ? '' : v; if (v === OUTRA) $('#mc').focus(); prev(); });
  ['#mc', '#mt', '#md'].forEach(id => $(id).addEventListener('input', prev)); $('#mk').addEventListener('change', prev);
  fillDiscs(md);
  $('#cancel')?.addEventListener('click', () => adminMaterials());
  $('#adm').querySelectorAll('[data-e]').forEach(b => b.addEventListener('click', () => adminMaterials(all.find(x => String(x.id) === b.dataset.e))));
  $('#adm').querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { const { id, created_at, updated_at, file_path, publish_at, ...c } = all.find(x => String(x.id) === b.dataset.c); adminMaterials({ ...c, title: c.title + ' (cópia)', published: false }); scrollTo({ top: 0, behavior: 'smooth' }); }));
  $('#adm').querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', async () => {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Confirmar?'; return; }
    try { await api.deleteMaterial(all.find(x => String(x.id) === b.dataset.d)); adminMaterials(); } catch (err) { $('#mm').className = 'msg err'; $('#mm').textContent = traduz(err); }
  }));
  $('#mf').addEventListener('submit', async e => {
    e.preventDefault(); const msg = $('#mm'); const btn = e.submitter;
    const data = { title: $('#mt').value.trim(), category: [$('#ma').value.trim(), $('#mc').value.trim()].filter(Boolean).join(SEP) || null, kind: $('#mk').value, description: $('#md').value.trim() || null, video_url: $('#mv').value.trim() || null, body: $('#mb').value || null, is_free: $('#mfree').checked, published: $('#mpub').checked, selos: [...app.querySelectorAll('.msel:checked')].map(x => x.value), revisado_em: $('#mrev').value || null, publish_at: $('#mpa').value ? new Date($('#mpa').value).toISOString() : null };
    if (m.id) data.updated_at = new Date().toISOString();
    if (m.id) data.id = m.id;
    if (!data.title) { msg.className = 'msg err'; msg.textContent = 'Dê um título ao material.'; return; }
    if (!$('#ma').value || !$('#mc').value.trim()) { SND('error'); msg.className = 'msg err'; msg.textContent = 'Escolha a grande área e a matéria.'; return; }
    if (data.kind === 'questoes' && !parseQuestoes(data.body).length) { SND('error'); msg.className = 'msg err'; msg.innerHTML = 'Nenhuma questão reconhecida. Numere (1.), use a) b) c) d) e marque a correta com * antes da letra.'; return; }
    if (data.kind === 'trilha' && !/@[0-9a-zA-Z-]{2,36}/.test(data.body || '')) { SND('error'); msg.className = 'msg err'; msg.textContent = 'Adicione ao menos um material à trilha pela busca.'; return; }
    if (data.kind === 'caso' && validaCaso(data.body || '')) { SND('error'); msg.className = 'msg err'; msg.textContent = validaCaso(data.body || ''); return; }
    if (data.kind === 'glossario' && !parseGlossario(data.body).length) { SND('error'); msg.className = 'msg err'; msg.innerHTML = 'Nenhum termo reconhecido. Use <b>Termo :: definição</b>.'; return; }
    if (data.kind === 'flashcards' && !parseCards(data.body).length) { SND('error'); msg.className = 'msg err'; msg.innerHTML = 'Nenhum cartão reconhecido. Use uma linha por cartão: <b>Pergunta :: Resposta</b>.'; return; }
    btn.disabled = true; msg.className = 'msg'; msg.textContent = $('#mf2').files[0] ? 'Enviando arquivo…' : 'Salvando…';
    try { await api.saveMaterial(data, $('#mf2').files[0]); adminMaterials(); }
    catch (err) { btn.disabled = false; msg.className = 'msg err'; msg.textContent = traduz(err); }
  });
}
async function adminMembers() {
  const list = await api.members().catch(e => { $('#adm').innerHTML = `<div class="msg err">${esc(traduz(e))}</div>`; return null; });
  if (!list) return;
  let profs = await api.profiles().catch(() => null);
  const semPerfis = profs === null; profs = profs || [];
  const pOf = email => profs.find(p => (p.email || '').toLowerCase() === email);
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
    <div class="panel"><h2>Com acesso (${list.filter(active).length} ativos)</h2><div class="list">${list.map(x => `<div class="li"><span class="t"><b>${esc(pOf(x.email)?.nome || x.nome || x.email)}</b><small>${esc(x.email)} · ${x.expires_at ? (active(x) ? 'até ' : 'venceu em ') + new Date(x.expires_at + 'T12:00').toLocaleDateString('pt-BR') : 'sem prazo'}${x.expires_at && active(x) && x.expires_at <= plus(7) ? ' · <b style="color:#c4121b">⚠️ vence em breve</b>' : ''}</small></span>
      <span class="tag ${active(x) ? 'free' : 'lock'}">${active(x) ? 'Ativo' : 'Vencido'}</span>
      <button class="btn sm" type="button" data-r="${esc(x.email)}">+30 dias</button><button class="btn sm danger" type="button" data-x="${esc(x.email)}">Remover</button></div>`).join('') || '<div class="empty">Nenhum aluno liberado ainda.</div>'}</div></div>
  </div>
  <div class="panel" style="margin-top:24px"><div class="bar" style="margin-bottom:10px"><h2 style="margin:0 auto 0 0">Cadastrados (${profs.length})</h2><input class="search" id="cq" type="search" placeholder="Buscar nome, faculdade, telefone…" aria-label="Buscar cadastrados"></div>
    ${semPerfis ? '<div class="msg err">Para ver os cadastros, rode o arquivo perfil.sql no Supabase (SQL Editor).</div>' : ''}
    <div class="cads" id="cads"></div></div>`;
  const drawCads = () => {
    const q = ($('#cq').value || '').toLowerCase();
    const rows = profs.filter(p => !q || `${p.nome} ${p.email} ${p.faculdade} ${p.telefone}`.toLowerCase().includes(q));
    $('#cads').innerHTML = rows.map(p => { const em = (p.email || '').toLowerCase(); const mm = list.find(x => x.email === em); const on = mm && active(mm); return `<div class="cad">
      <span class="cav" style="--cc:${catColor(em)}">${esc(iniciais(p.nome || em))}</span>
      <span class="t"><b>${esc(p.nome || '(sem nome)')}</b><small>${esc(em)}</small><small>${p.faculdade ? '🏫 ' + esc(p.faculdade) : ''}${p.ingresso ? ' · 📚 ' + esc(periodo(p.ingresso)) : ''}${p.formatura ? ' · 🎓 ' + esc(fmtSem(p.formatura)) : ''}</small></span>
      ${p.telefone ? `<a class="btn sm" href="${esc(telWa(p.telefone))}" target="_blank" rel="noopener">💬 ${esc(p.telefone)}</a>` : ''}
      ${on ? '<span class="tag free">Ativo</span>' : `<button class="btn sm pri" type="button" data-l="${esc(em)}">Liberar 30 dias</button>`}</div>`; }).join('') || '<div class="empty">Ninguém cadastrado ainda.</div>';
    $('#cads').querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', async () => {
      const p = pOf(b.dataset.l);
      try { await api.saveMember({ email: b.dataset.l, nome: p?.nome || null, expires_at: plus(30) }); adminMembers(); } catch (err) { $('#am').className = 'msg err'; $('#am').textContent = traduz(err); }
    }));
  };
  drawCads(); $('#cq').addEventListener('input', drawCads);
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
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.body.classList.remove('leitura'); document.querySelector('.sairleitura')?.remove(); document.querySelectorAll('.grifabt, .glpop').forEach(x => x.remove());
  if (!h.startsWith('m-') && h !== '' && h !== 'lista') setTint('');
  app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
  window.marcaSecao && marcaSecao();
  if (h.startsWith('m-')) return material(h.slice(2));
  const pg = h.split('/')[0];
  if (window.PAG && PAG[pg]) { app.innerHTML = esqueleto(); return PAG[pg](decodeURIComponent(h.slice(pg.length + 1))); }
  if (h === 'entrar') return S.user ? perfil() : login('in');
  if (h === 'criar') return signup();
  if (h === 'perfil') return perfil();
  if (h === 'privacidade') return privacidade();
  if (h === 'termos') return termos();
  if (h === 'recuperar') return login('reset');
  if (h === 'senha') return newPassword();
  if (h === 'acesso') return access();
  if (h === 'admin') return admin('materiais');
  if (h === 'alunos') return admin('alunos');
  if (h === 'numeros') return admin('numeros');
  if (h === 'equipe') return admin('equipe');
  if (h === 'reportes') return admin('reportes');
  if (h === 'contatos') return admin('contatos');
  if (h && h !== 'lista' && !/access_token|type=|error/.test(h)) return pagina404();
  await home();
  if (h === 'lista') $('#lista')?.scrollIntoView();
}
addEventListener('hashchange', route);
const veioDaConfirmacao = /type=(signup|magiclink|email)/.test(location.hash);
api.onAuth(async ev => { await refreshAuth(); if (ev === 'PASSWORD_RECOVERY') location.hash = 'senha';
  else if (/access_token|type=/.test(location.hash)) { location.hash = ''; if (veioDaConfirmacao && S.user) { SND('success'); confete(90); toast(`<span class="tstk">${STK.baby}</span><div><b>E-mail confirmado! Bem-vindo(a)${S.profile?.nome ? ', ' + esc(primeiro(S.profile.nome)) : ''} 🎉</b><small>Sua conta está pronta. Bora estudar!</small></div>`, 4200); } } });
refreshAuth().then(route);
pomoInit();
