'use client';

import { useEffect, useState } from 'react';

import { Check, WifiOff } from 'lucide-react';

import { useOnlineStatus } from '@/hooks/useOnlineStatus';

/** Tells people when they are offline, and confirms when they are back. */
export default function ConnectionBanner() {
    const online = useOnlineStatus();
    const [justReconnected, setJustReconnected] = useState(false);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        const onOnline = () => {
            setJustReconnected(true);
            timer = setTimeout(() => setJustReconnected(false), 3000);
        };
        const onOffline = () => setJustReconnected(false);
        window.addEventListener('online', onOnline);
        window.addEventListener('offline', onOffline);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('online', onOnline);
            window.removeEventListener('offline', onOffline);
        };
    }, []);

    if (online && !justReconnected) return null;

    return (
        <div
            role="status"
            className={`text-subhead flex items-center gap-2 px-4 py-2 ${online ? 'bg-status-green-soft' : 'bg-status-amber-soft'}`}
        >
            {online ? (
                <>
                    <Check className="size-4 shrink-0" aria-hidden="true" />
                    Back online. Refreshing the latest readings.
                </>
            ) : (
                <>
                    <WifiOff className="size-4 shrink-0" aria-hidden="true" />
                    You&apos;re offline. Showing the last readings we saved,
                    with their age.
                </>
            )}
        </div>
    );
}
