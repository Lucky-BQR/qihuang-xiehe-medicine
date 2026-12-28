// 岐黄 · 协和 医学全科图文典藏 — PWA 离线加速缓存引擎（v3.60：新增舌诊全图谱总馆，代码网络优先永不吐旧版）
const CACHE_NAME = 'qihuang-xiehe-v407';
const CORE_SHELL = [
  './',
  './index.html',
  './styles.css',
  './data-loader.js',
  './audio-wellness.js',
  './mindmap-engine.js',
  './guide-engine.js',
  './muscle-bodymap.js',
  './neuro-school-visuals.js',
  './biomechanics-sim.js',
  './rehab-engine.js',
  './tongue-visuals.js',
  './tongue-engine.js',
  './classics-engine.js',
  './extensions-engine.js',
  './qbank-engine.js',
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

// 关键修复：HTML / JS / CSS / JSON 采用 Network-First（网络优先、断网才回退缓存），彻底杜绝上线新版后浏览器吐出旧缓存页面！
// 静态高清图片采用 Cache-First 兼顾 0.1 秒秒开与离线畅读。
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrDoc =
    req.mode === 'navigate' ||
    /\.(html|js|css|json)$/i.test(url.pathname) ||
    url.pathname.endsWith('/');

  if (isCodeOrDoc) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.open(CACHE_NAME).then((cache) =>
            cache.match(req, { ignoreSearch: true }).then((m) => m || cache.match('./index.html'))
          )
        )
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((res) => {
            if (res && res.status === 200) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
      })
    )
  );
});
