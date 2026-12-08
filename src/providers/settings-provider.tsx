'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useSyncExternalStore,
} from 'react';
import type { ReactNode } from 'react';

export interface Settings {
    /** Bigger text across the app. */
    largeText: boolean;
    /** Dim red palette that preserves night vision. */
    nightVision: boolean;
}

const KEY = 'aurora-settings';
const DEFAULTS: Settings = { largeText: false, nightVision: false };

const listeners = new Set<() => void>();
let cache: { raw: string | null; value: Settings } | undefined;

function read(): Settings {
    const raw = localStorage.getItem(KEY);
    if (cache?.raw === raw) return cache.value;
    let value = DEFAULTS;
    try {
        value = { ...DEFAULTS, ...(raw ? JSON.parse(raw) : {}) };
    } catch {
        // Ignore a corrupted value and fall back to the defaults
    }
    cache = { raw, value };
    return value;
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    window.addEventListener('storage', listener);
    return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', listener);
    };
}

const SettingsContext = createContext<{
    settings: Settings;
    update: (patch: Partial<Settings>) => void;
}>({ settings: DEFAULTS, update: () => undefined });

export function SettingsProvider({ children }: { children: ReactNode }) {
    const settings = useSyncExternalStore(subscribe, read, () => DEFAULTS);

    const update = useCallback((patch: Partial<Settings>) => {
        localStorage.setItem(KEY, JSON.stringify({ ...read(), ...patch }));
        listeners.forEach((l) => l());
    }, []);

    // Mirror the settings onto <html> so CSS can react to them
    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle('large-text', settings.largeText);
        root.classList.toggle('night', settings.nightVision);
    }, [settings]);

    const value = useMemo(() => ({ settings, update }), [settings, update]);
    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

export const useSettings = () => useContext(SettingsContext);

/**
 * Runs before first paint (inlined in <head>) so saved settings do not flash.
 * Keep it in sync with the class names used above.
 */
export const SETTINGS_BOOT_SCRIPT = `try{var s=JSON.parse(localStorage.getItem('${KEY}')||'{}'),c=document.documentElement.classList;if(s.largeText)c.add('large-text');if(s.nightVision)c.add('night')}catch(e){}`;
