// Med por Gen Z — funcionamento offline.
// Arquivos do site: sempre tenta a internet primeiro (para pegar a versão nova); sem internet, usa a cópia salva.
// Materiais (Supabase, só leitura) e fontes: também ficam guardados para abrir sem internet. A cópia dos materiais é apagada ao sair da conta.
const CACHE = 'mpgz-v3', DADOS = 'mpgz-dados-v1';
const BASE = ['./', 'index.html', 'config.js', 'paginas.js', 'extras.js', 'plataforma.js', 'app.js', 'sound.js', 'stickers.js', 'lib/supabase.js', 'lib/marked.min.js', 'lib/purify.min.js', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== DADOS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'limpar-dados') caches.delete(DADOS); });
const redeDepoisCopia = (req, nome) => fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(nome).then(x => x.put(req, c)); } return r; })
  .catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())));
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET') return;
  if (u.origin === location.origin) return e.respondWith(redeDepoisCopia(req, CACHE));
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return e.respondWith(caches.match(req).then(r => r || redeDepoisCopia(req, CACHE)));
  // leitura de materiais no Supabase (catálogo, materiais e glossário); login, gravações e arquivos seguem direto
  if (/\.supabase\.co$/.test(u.hostname) && /\/rest\/v1\/(catalog|materials)\b/.test(u.pathname)) return e.respondWith(redeDepoisCopia(req, DADOS));
});
