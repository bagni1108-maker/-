/* 번호판 10 만들기 — 오프라인 캐시 서비스 워커
   범위: /plate-ten/  (이 파일이 있는 폴더)
   방식: install 때 모든 게임 파일을 미리 받아 두고, cache-first 로 응답.
         온라인일 때는 뒤에서 조용히 최신 파일로 바꿔 두어 다음에 열 때 반영. */
const CACHE = 'np10-47b81db493';
const PRECACHE = [
  './',
  'index.html',
  'logic.js',
  'manifest.webmanifest',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'cars/compact.png',
  'cars/pickup.png',
  'cars/sedan.png',
  'cars/sport.png',
  'cars/suv.png',
  'cars/truck.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // 한 파일이 실패해도 나머지는 살린다 (addAll 은 하나만 실패해도 전체 실패)
    await Promise.all(PRECACHE.map(async url => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res && res.ok) await cache.put(url, res);
      } catch (_) { /* 오프라인이면 다음에 채워진다 */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith('np10-') && n !== CACHE)
      .map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          // 외부 자원은 그냥 통과
  if (!url.pathname.startsWith(new URL('./', self.location).pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cacheKey = req.mode === 'navigate' ? 'index.html' : req;
    const cached = await cache.match(cacheKey, { ignoreSearch: true });

    // 캐시에 있으면 바로 내보내고, 네트워크는 뒤에서 갱신용으로만 쓴다.
    const network = fetch(req).then(async res => {
      if (res && res.ok && res.type === 'basic') {
        try { await cache.put(cacheKey, res.clone()); } catch (_) {}
      }
      return res;
    }).catch(() => null);

    if (cached) {
      event.waitUntil(network.catch(() => {}));
      return cached;
    }
    const res = await network;
    if (res) return res;
    // 오프라인 + 캐시 없음 → 게임 첫 화면이라도 보여 준다
    return (await cache.match('index.html', { ignoreSearch: true })) ||
      new Response('오프라인 상태예요. 인터넷이 될 때 한 번 열어 두면 다음부터는 열려요.',
        { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
