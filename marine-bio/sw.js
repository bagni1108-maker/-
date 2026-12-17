/* 해양·민물 생물 아카이브 — 설치형(PWA) 요건용 서비스 워커
   버전: 2026-12-17.2 (🐟 어종 도감 뷰 추가)
   캐시는 하지 않는다. 매주 새 항목이 올라오므로 항상 네트워크의 최신 목록을 보여 준다. */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  /* 아무것도 가로채지 않고 브라우저가 평소처럼 요청하게 둔다(캐시로 낡은 목록을 보여 주지 않기 위해). */
});
