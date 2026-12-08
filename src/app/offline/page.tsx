import Link from 'next/link';

import { WifiOff } from 'lucide-react';

import { Button } from '@/components/ui/button';

export const metadata = {
    title: 'Offline',
    robots: { index: false, follow: false },
};

/** Shown when a page that was never visited is opened without a connection. */
export default function OfflinePage() {
    return (
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-24 text-center">
            <WifiOff className="text-label-3 size-14" aria-hidden="true" />
            <h1 className="text-title-1">You&apos;re offline</h1>
            <p className="text-callout text-label-2">
                This page isn&apos;t saved on your device yet. Reconnect and try
                again. Pages you&apos;ve already opened still work, and show the
                last reading we saved.
            </p>
            <Button asChild variant="tinted">
                <Link href="/">Go to Tonight</Link>
            </Button>
        </div>
    );
}
