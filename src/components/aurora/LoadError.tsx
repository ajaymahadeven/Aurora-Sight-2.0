import { WifiOff } from 'lucide-react';

import { Button } from '@/components/ui/button';

/** Friendly failure state with a retry. */
export default function LoadError({
    onRetry,
    what = 'the latest data',
}: {
    onRetry: () => void;
    what?: string;
}) {
    return (
        <div
            role="alert"
            className="bg-card flex flex-col items-center gap-3 rounded-2xl p-8 text-center"
        >
            <WifiOff className="text-label-3 size-10" aria-hidden="true" />
            <h2 className="text-title-3">We couldn&apos;t load {what}</h2>
            <p className="text-subhead text-label-2">
                Check your connection, or AuroraWatch may be having a moment.
            </p>
            <Button variant="tinted" onClick={onRetry}>
                Try again
            </Button>
        </div>
    );
}
