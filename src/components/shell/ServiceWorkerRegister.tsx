'use client';

import { useEffect } from 'react';

/** Registers the offline service worker in production builds only. */
export default function ServiceWorkerRegister() {
    useEffect(() => {
        if (
            process.env.NODE_ENV !== 'production' ||
            !('serviceWorker' in navigator)
        ) {
            return;
        }
        navigator.serviceWorker
            .register('/sw.js', { scope: '/' })
            .catch((error: unknown) =>
                console.error('Service worker registration failed', error),
            );
    }, []);

    return null;
}
