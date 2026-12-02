// FluxoPro — service worker
// Estratégia "stale-while-revalidate": abre na hora com a cópia guardada (funciona offline)
// e, em segundo plano, busca a versão publicada mais recente para a próxima abertura.
// Não é preciso mudar nenhum número de versão ao publicar alterações.
const CACHE = 'fluxopro-app';

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];
const INDEX_URL = new URL('./index.html', self.location).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Remove caches de versões anteriores do app.
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('fluxopro-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // só arquivos do próprio site

  const isPage = req.mode === 'navigate';
  // Toda navegação do app usa o mesmo index.html (ignora ?parâmetros).
  const key = isPage ? INDEX_URL : req;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(key, { ignoreSearch: isPage });

    // 'no-cache' revalida com o servidor (resposta 304 é leve) em vez de usar o cache HTTP.
    const network = fetch(isPage ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : new Request(req, { cache: 'no-cache' }))
      .then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();               // clona ANTES de devolver a resposta
          event.waitUntil(cache.put(key, copy));
        }
        return res;
      });

    if (cached) {
      event.waitUntil(network.catch(() => {}));   // atualiza em segundo plano
      return cached;
    }
    try {
      return await network;
    } catch (err) {
      if (isPage) { const fallback = await cache.match(INDEX_URL); if (fallback) return fallback; }
      throw err;
    }
  })());
});
