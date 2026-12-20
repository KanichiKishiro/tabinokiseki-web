const version = "922b44d26d7c55a2";
const publicFiles = ["_expo/static/css/journal-7be7758f35e6d9aa7968507cede925ca.css","_expo/static/css/leaflet-df687fead8c4838a4e6b8bcb2f176a0e.css","_expo/static/js/web/index-89c35bd0b925e6726da1f15e0389cf3d.js","assets/assets/paper.3e117e067c258f9049ee4be8851db980.png","assets/assets/sample0.ef7a5fe9ed3db87e5f6a184148b654ce.jpg","assets/assets/sample1.67f48dcb58864a8f991e678f8da4fac8.jpg","assets/assets/sample2.34cca11fc5aa17c4c49244476dac18cd.jpg","assets/assets/sample3.75d42dec3b18d554cfbe141c1ac89d33.jpg","assets/assets/sample4.a1e7c6b4684149a5ea112ccdd12b24cd.jpg","assets/assets/sample5.c0ef4195d76747001adc63a8c061428b.jpg","assets/assets/setouchi.d7b3116e50e241b5c510dc39cf32a000.png","assets/node_modules/@expo-google-fonts/yusei-magic/400Regular/YuseiMagic_400Regular.9adccdbba0ce2480ef25f9769bcc5b4f.ttf","assets/node_modules/@expo-google-fonts/zen-maru-gothic/500Medium/ZenMaruGothic_500Medium.416b8693a548b04c6868a66340e303ce.ttf","favicon.ico","icon-180.png","icon-192.png","icon-512.png","index.html","licenses.txt","manifest.webmanifest","register.js"];
// The build prepends the content digest and an allow-list of public files.
// Keep the current version until all of its open windows have closed.
const prefix = 'tabinoki:' + self.registration.scope + ':';
const cacheName = prefix + version;
const url = file => new URL(file, self.registration.scope).href;
const files = new Set(publicFiles.map(url));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll([...files].map(href => new Request(href, {cache:'reload'})))
  ));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cacheName).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const key = req.mode === 'navigate' && new URL(req.url).pathname === new URL(self.registration.scope).pathname
    ? url('index.html') : req.url;
  if (!files.has(key)) return;
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(key)) || fetch(req)));
});
