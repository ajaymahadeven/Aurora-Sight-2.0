'use client';

import { useSyncExternalStore } from 'react';

import { useTheme } from 'next-themes';

import { SegmentedControl } from '@/components/ui/segmented-control';

type ThemeChoice = 'system' | 'light' | 'dark';

const OPTIONS: { value: ThemeChoice; label: string }[] = [
    { value: 'system', label: 'System' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
];

/** System / Light / Dark appearance switch. */
export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    // The stored theme is unknown on the server, so only trust it on the client
    const mounted = useSyncExternalStore(
        () => () => undefined,
        () => true,
        () => false,
    );

    return (
        <SegmentedControl
            aria-label="Appearance"
            options={OPTIONS}
            value={mounted ? ((theme as ThemeChoice) ?? 'system') : 'system'}
            onValueChange={setTheme}
        />
    );
}
