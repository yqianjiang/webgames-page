const home = new URL(self.registration.scope);
const cacheKey = `chunk-crush-shell:v1:${home.pathname}`;
const imagePath = '/images/games/chunk-crush/';
const asset = url => url.origin === home.origin && (
  url.pathname.startsWith('/_astro/') || url.pathname.startsWith(imagePath) ||
  url.pathname === `${home.pathname}manifest.webmanifest`
);

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

let preparing;
self.addEventListener('message', event => {
  if (event.data?.type !== 'prepare' || !event.source || !event.ports[0]) return;
  const client = new URL(event.source.url);
  if (client.origin !== home.origin || client.pathname.replace(/\/?$/, '/') !== home.pathname) return;
  preparing ??= prepare().finally(() => { preparing = undefined; });
  event.waitUntil(preparing.then(
    () => event.ports[0].postMessage('ready'),
    () => caches.open(cacheKey).then(cache => cache.match(home.href))
      .then(response => event.ports[0].postMessage(response ? 'ready' : 'unavailable')),
  ));
});

async function prepare() {
  const shell = await fetch(home.href, { cache: 'no-cache' });
  if (!shell.ok) throw new Error('Game page unavailable');
  const html = await shell.clone().text();
  const entries = [...html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))[^>]*>/gi)]
    .map(match => new URL(match[1] ?? match[2] ?? match[3], home)).filter(asset);
  if (!entries.some(url => url.pathname.startsWith('/_astro/') && url.pathname.endsWith('.js'))) throw new Error('Game bundle unavailable');
  entries.push(new URL(`${imagePath}icon-512.png`, home));
  const cache = await caches.open(cacheKey);
  const seen = new Set();
  async function store(url) {
    if (seen.has(url.href) || !asset(url)) return;
    seen.add(url.href);
    const response = await fetch(url.href);
    if (!response.ok) throw new Error('Game asset unavailable');
    if (url.pathname.endsWith('.js')) {
      const js = await response.clone().text();
      const imports = [...js.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)["']((?:\.\/|\/\_astro\/)[^"']+\.(?:js|css))["']/g)];
      await Promise.all(imports.map(match => store(new URL(match[1], url))));
    }
    await cache.put(url.href, response);
  }
  await Promise.all(entries.map(store));
  await cache.put(home.href, shell);
  for (const request of await cache.keys()) {
    if (request.url !== home.href && !seen.has(request.url)) await cache.delete(request);
  }
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (event.request.mode === 'navigate' && url.origin === home.origin && url.pathname === home.pathname) {
    event.respondWith(fetch(event.request).catch(async () => (await (await caches.open(cacheKey)).match(home.href)) ??
      new Response('Open Chunk Crush online once to prepare offline play.', { status: 503 })));
  } else if (asset(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheKey);
      // Same-origin modules may send Origin while the precache request doesn't.
      // These public build assets are identical for both request variants.
      const cached = await cache.match(url.href, { ignoreVary: true });
      if (cached && url.pathname.startsWith('/_astro/')) return cached;
      try {
        const response = await fetch(event.request);
        return !response.ok && cached ? cached : response;
      } catch {
        return cached ?? Response.error();
      }
    })());
  }
});
