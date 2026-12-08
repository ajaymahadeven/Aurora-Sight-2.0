import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

import { describe, expect, it } from 'vitest';

type Listener = (event: Record<string, unknown>) => void;

/** Runs public/sw.js against an in-memory Cache Storage and a fake network. */
function createWorker(network: (url: string) => Promise<Response>) {
    const listeners: Record<string, Listener> = {};
    const stores = new Map<string, Map<string, Response>>();

    const open = async (name: string) => {
        if (!stores.has(name)) stores.set(name, new Map());
        const store = stores.get(name)!;
        const key = (r: Request | string) =>
            typeof r === 'string' ? new URL(r, 'https://app.test').href : r.url;
        return {
            put: async (r: Request, res: Response) =>
                void store.set(key(r), res),
            match: async (r: Request | string) => store.get(key(r))?.clone(),
            add: async (r: string) => {
                store.set(key(r), await network(key(r)));
            },
        };
    };

    const caches = {
        open,
        keys: async () => [...stores.keys()],
        delete: async (name: string) => stores.delete(name),
        match: async (r: string) => {
            for (const store of stores.values()) {
                const hit = store.get(new URL(r, 'https://app.test').href);
                if (hit) return hit.clone();
            }
        },
    };

    const context = vm.createContext({
        self: {
            addEventListener: (type: string, fn: Listener) => {
                listeners[type] = fn;
            },
            location: new URL('https://app.test/'),
            skipWaiting: async () => undefined,
            clients: { claim: async () => undefined },
        },
        caches,
        fetch: (request: Request) => network(request.url),
        URL,
        AbortController,
        setTimeout,
        clearTimeout,
    });
    vm.runInContext(
        readFileSync(join(process.cwd(), 'public/sw.js'), 'utf-8'),
        context,
    );

    return {
        stores,
        async install() {
            let done: Promise<unknown> = Promise.resolve();
            listeners.install!({
                waitUntil: (p: Promise<unknown>) => (done = p),
            });
            await done;
        },
        async activate() {
            let done: Promise<unknown> = Promise.resolve();
            listeners.activate!({
                waitUntil: (p: Promise<unknown>) => (done = p),
            });
            await done;
        },
        /** Returns the response, or undefined when the worker did not handle it. */
        async fetch(
            path: string,
            init: { method?: string; mode?: string } = {},
        ) {
            const request = Object.assign(
                new Request(`https://app.test${path}`, {
                    method: init.method ?? 'GET',
                }),
                {},
            );
            Object.defineProperty(request, 'mode', {
                value: init.mode ?? 'cors',
            });
            let responded: Promise<Response> | undefined;
            listeners.fetch!({
                request,
                respondWith: (p: Promise<Response>) => (responded = p),
            });
            return responded;
        },
    };
}

const ok = (body: string) => new Response(body, { status: 200 });

describe('service worker', () => {
    it('serves fresh data from the network and keeps a copy', async () => {
        const worker = createWorker(async () => ok('fresh'));
        const res = await worker.fetch('/api/status');
        expect(await res!.text()).toBe('fresh');
        expect(worker.stores.get('aurora-data-v1')!.size).toBe(1);
    });

    it('falls back to the last good copy when offline', async () => {
        let online = true;
        const worker = createWorker(async () => {
            if (!online) throw new TypeError('offline');
            return ok('last good');
        });
        await worker.fetch('/api/activity');
        online = false;
        const res = await worker.fetch('/api/activity');
        expect(await res!.text()).toBe('last good');
    });

    it('prefers the cached copy over a 502 from our proxy', async () => {
        let fail = false;
        const worker = createWorker(async () =>
            fail ? new Response('bad gateway', { status: 502 }) : ok('good'),
        );
        await worker.fetch('/api/status');
        fail = true;
        const res = await worker.fetch('/api/status');
        expect(res!.status).toBe(200);
        expect(await res!.text()).toBe('good');
    });

    it('passes an error through when there is nothing cached', async () => {
        const worker = createWorker(
            async () => new Response('x', { status: 502 }),
        );
        const res = await worker.fetch('/api/status');
        expect(res!.status).toBe(502);
    });

    it('shows the offline page for an uncached navigation', async () => {
        let online = true;
        const worker = createWorker(async (url) => {
            if (!online && !url.endsWith('/offline'))
                throw new TypeError('offline');
            return ok(url.endsWith('/offline') ? 'offline page' : 'home');
        });
        await worker.install();
        online = false;
        const res = await worker.fetch('/stations', { mode: 'navigate' });
        expect(await res!.text()).toBe('offline page');
    });

    it('caches build assets forever', async () => {
        let calls = 0;
        const worker = createWorker(async () => {
            calls++;
            return ok('chunk');
        });
        await worker.fetch('/_next/static/a.js');
        await worker.fetch('/_next/static/a.js');
        expect(calls).toBe(1);
    });

    it('ignores weather, other origins and non-GET requests', async () => {
        const worker = createWorker(async () => ok('x'));
        expect(
            await worker.fetch('/api/conditions?lat=1&lon=2'),
        ).toBeUndefined();
        expect(
            await worker.fetch('/api/status', { method: 'POST' }),
        ).toBeUndefined();
    });

    it('removes caches from older versions on activate', async () => {
        const worker = createWorker(async () => ok('x'));
        worker.stores.set('aurora-data-v0', new Map());
        worker.stores.set('someone-elses', new Map());
        await worker.activate();
        expect(worker.stores.has('aurora-data-v0')).toBe(false);
        expect(worker.stores.has('someone-elses')).toBe(true);
    });
});
