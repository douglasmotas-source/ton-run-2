// Uso sem internet. Só mexe nos caches do Ton Run 2: o primeiro jogo pode estar no mesmo endereço.
const C = 'tonrun2-1ea90c4b';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tonrun2-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// rede primeiro, sempre perguntando ao servidor se há versão nova (sem isso o navegador repete a antiga por até 10 minutos); cache quando estiver sem internet
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) { const cp = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, cp))); } return r; }).catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }))));
});
