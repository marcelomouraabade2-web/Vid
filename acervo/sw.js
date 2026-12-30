// Med por Gen Z — funcionamento offline básico.
// Sempre tenta a internet primeiro (para pegar a versão nova); sem internet, usa a cópia salva.
const CACHE = 'mpgz-v2';
const BASE = ['./', 'index.html', 'config.js', 'paginas.js', 'extras.js', 'app.js', 'sound.js', 'stickers.js', 'lib/supabase.js', 'lib/marked.min.js', 'lib/purify.min.js', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Supabase e vídeos: sempre direto da internet
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
