'use client';

import { useCallback, useSyncExternalStore } from 'react';

export interface SavedLocation {
    name: string;
    latitude: number;
    longitude: number;
}

const KEY = 'aurora-location';
const listeners = new Set<() => void>();
let cache: { raw: string | null; value: SavedLocation | null } | undefined;

function read(): SavedLocation | null {
    const raw = localStorage.getItem(KEY);
    if (cache?.raw === raw) return cache.value;
    let value: SavedLocation | null = null;
    try {
        value = raw ? (JSON.parse(raw) as SavedLocation) : null;
    } catch {
        // Ignore a corrupted value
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

/** The place the user chose, saved only on this device. */
export function useSavedLocation() {
    const location = useSyncExternalStore(subscribe, read, () => null);

    const setLocation = useCallback((next: SavedLocation | null) => {
        if (next) localStorage.setItem(KEY, JSON.stringify(next));
        else localStorage.removeItem(KEY);
        listeners.forEach((l) => l());
    }, []);

    return [location, setLocation] as const;
}
