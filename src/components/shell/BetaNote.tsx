'use client';

import { X } from 'lucide-react';
import { useLocalStorage } from 'usehooks-ts';

/** A small, dismissible note that the app is still being built. */
export default function BetaNote() {
    const [dismissed, setDismissed] = useLocalStorage(
        'beta-note-dismissed',
        false,
        { initializeWithValue: false },
    );

    if (dismissed) return null;

    return (
        <div className="bg-fill text-subhead flex items-center justify-between gap-2 pl-4">
            <p>
                <strong className="font-semibold">Beta.</strong> Things may
                change while we finish building.
            </p>
            <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss"
                className="text-label-2 flex size-11 shrink-0 items-center justify-center"
            >
                <X className="size-5" />
            </button>
        </div>
    );
}
