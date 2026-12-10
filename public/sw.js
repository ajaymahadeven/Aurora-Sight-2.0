/* Aurora Sight service worker.
 *
 * Deliberately narrow:
 *  - build assets (/_next/static, /icons): cache-first, they never change
 *  - AuroraWatch data routes and page navigations: network-first, falling
 *    back to the last good copy. The app labels the age of what it shows.
 *  - everything else (weather, other origins, non-GET): left to the network
 *
 * Bump VERSION to invalidate every cache.
 */
const VERSION = 'v1';
const STATIC = `aurora-static-${VERSION}`;
const PAGES = `aurora-pages-${VERSION}`;
const DATA = `aurora-data-${VERSION}`;
const OFFLINE_URL = '/offline';
const DATA_PATHS = [
    '/api/status',
    '/api/activity',
    '/api/stations',
    '/api/status-descriptions',
];
const NETWORK_TIMEOUT_MS = 6000;

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(PAGES)
            .then((cache) => cache.add(OFFLINE_URL))
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter(
                            (key) =>
                                key.startsWith('aurora-') &&
                                ![STATIC, PAGES, DATA].includes(key),
                        )
                        .map((key) => caches.delete(key)),
                ),
            )
            .then(() => self.clients.claim()),
    );
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    if (
        url.pathname.startsWith('/_next/static/') ||
        url.pathname.startsWith('/icons/')
    ) {
        event.respondWith(cacheFirst(request, STATIC));
    } else if (DATA_PATHS.includes(url.pathname)) {
        event.respondWith(networkFirst(request, DATA));
    } else if (request.mode === 'navigate') {
        event.respondWith(
            networkFirst(request, PAGES).then(
                (response) => response ?? caches.match(OFFLINE_URL),
            ),
        );
    }
});

async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
}

/**
 * Tries the network, keeping a copy of good responses. If the network fails,
 * is slow, or answers with an error (our proxy returns 502 when AuroraWatch is
 * down), the last good copy is used. Resolves undefined when there is neither.
 */
async function networkFirst(request, cacheName) {
    const cache = await caches.open(cacheName);

    try {
        const response = await fetchWithTimeout(request, NETWORK_TIMEOUT_MS);
        if (response.ok && !response.redirected) {
            await cache.put(request, response.clone());
            return response;
        }
        const cached = await cache.match(request);
        return cached ?? response;
    } catch {
        return cache.match(request);
    }
}

function fetchWithTimeout(request, ms) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    return fetch(request, { signal: controller.signal }).finally(() =>
        clearTimeout(timer),
    );
}
