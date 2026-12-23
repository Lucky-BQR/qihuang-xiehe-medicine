// 岐黄 · 协和 医学全科图文典藏 — PWA 离线加速缓存引擎（仅在 HTTP/HTTPS 线上模式启用，本地双击 file:// 自动跳过）
const CACHE_NAME = 'qihuang-xiehe-v311';
const CORE_SHELL = [
  './',
  './index.html',
  './styles.css',
  './data-loader.js',
  './audio-wellness.js',
  './mindmap-engine.js',
  './guide-engine.js',
  './muscle-bodymap.js',
  './biomechanics-sim.js',
  './rehab-engine.js',
  './classics-engine.js',
  './extensions-engine.js',
  './app.js',
  './manifest.json',
  './assets/icon-app.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Stale-While-Revalidate：二次访问 0.1 秒瞬间秒开，后台静默更新，断网时无缝离线读全站 285.6 万字与 94 幅高清彩图
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req).then((cached) => {
        const netPromise = fetch(req)
          .then((res) => {
            if (res && res.status === 200) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || netPromise;
      })
    )
  );
});
