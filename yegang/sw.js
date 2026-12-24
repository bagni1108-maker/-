/* 예강 공부방 — 오프라인 캐시 서비스 워커
   범위: /-/yegang/ (이 파일이 있는 폴더) 안의 파일만 다룹니다.
   - 허브 화면 자체(index.html · manifest · 아이콘)를 미리 받아 두어 인터넷이 없어도 첫 화면이 열립니다.
   - 진도표(../study.html)와 문제은행(../math-bank/)은 이 범위 밖이라 손대지 않고 그대로 브라우저에 맡깁니다. */
const CACHE = 'yegang-hub-v2';
const SCOPE = self.registration.scope; // 예: https://…/-/yegang/
const PRECACHE = [
  '',
  'index.html',
  'rational.html',
  'manifest.webmanifest',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png'
];
const abs = (path) => new URL(path, SCOPE).href;

const timeout = (ms) => new Promise((resolve) => setTimeout(() => resolve(null), ms));

/* 한 파일 받기 — 실패해도 설치는 계속 진행 */
async function grab(cache, path) {
  const url = abs(path);
  try {
    const res = await Promise.race([fetch(url, { cache: 'reload' }), timeout(10000)]);
    if (res && res.ok) {
      await cache.put(url, res.clone());
      return url;
    }
  } catch (_) { /* 오프라인이거나 실패 — 다음 기회에 */ }
  return null;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const done = await Promise.all(PRECACHE.map((path) => grab(cache, path)));
    // 하나도 못 받았으면(오프라인 설치 등) 이번 설치는 접고 다음 기회에 다시 받는다
    if (!done.some(Boolean)) throw new Error('precache failed');
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => k.startsWith('yegang-hub-') && k !== CACHE).map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(SCOPE)) return; // 진도표·문제은행 등 범위 밖은 건드리지 않음

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });

    if (cached) {
      // 캐시로 바로 보여 주고, 온라인일 때만 뒤에서 조용히 최신본으로 갱신
      event.waitUntil(
        fetch(req).then((res) => {
          if (res && res.ok) return cache.put(req, res.clone());
        }).catch(() => {})
      );
      return cached;
    }

    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (_) {
      if (req.mode === 'navigate') {
        const fallback = await cache.match(abs(''));
        if (fallback) return fallback;
      }
      return new Response('오프라인이라 열 수 없어요. 와이파이를 켜고 다시 열어 주세요.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
