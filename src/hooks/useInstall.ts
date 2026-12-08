'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export type InstallState =
    | { kind: 'installed' }
    | { kind: 'prompt'; install: () => Promise<void> }
    | { kind: 'ios' }
    | { kind: 'unavailable' };

const subscribe = () => () => undefined;

function isStandalone() {
    return (
        window.matchMedia('(display-mode: standalone)').matches ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true
    );
}

function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

/**
 * How the app can be installed on this device. Browsers that support it fire
 * `beforeinstallprompt`; iOS has no prompt, so we show the manual steps.
 */
export function useInstall(): InstallState {
    const [event, setEvent] = useState<BeforeInstallPromptEvent>();
    const [installed, setInstalled] = useState(false);

    // Device facts are only known on the client
    const standalone = useSyncExternalStore(
        subscribe,
        isStandalone,
        () => false,
    );
    const ios = useSyncExternalStore(subscribe, isIos, () => false);

    useEffect(() => {
        const onPrompt = (e: Event) => {
            e.preventDefault();
            setEvent(e as BeforeInstallPromptEvent);
        };
        const onInstalled = () => setInstalled(true);
        window.addEventListener('beforeinstallprompt', onPrompt);
        window.addEventListener('appinstalled', onInstalled);
        return () => {
            window.removeEventListener('beforeinstallprompt', onPrompt);
            window.removeEventListener('appinstalled', onInstalled);
        };
    }, []);

    const install = useCallback(async () => {
        if (!event) return;
        await event.prompt();
        const { outcome } = await event.userChoice;
        if (outcome === 'accepted') setInstalled(true);
        setEvent(undefined);
    }, [event]);

    if (standalone || installed) return { kind: 'installed' };
    if (event) return { kind: 'prompt', install };
    if (ios) return { kind: 'ios' };
    return { kind: 'unavailable' };
}
