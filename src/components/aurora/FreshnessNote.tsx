import { TriangleAlert } from 'lucide-react';

import { LIVE_STATION } from '@/data/site/station';
import { isStale, timeAgo } from '@/lib/aurora/time';

/** Where the reading comes from and how old it is, with a warning if delayed. */
export default function FreshnessNote({ updated }: { updated: string }) {
    const stale = isStale(updated);

    return (
        <div className="flex flex-col gap-2 px-1">
            {stale && (
                <p
                    role="status"
                    className="bg-status-amber-soft text-label text-subhead flex gap-2 rounded-xl p-3"
                >
                    <TriangleAlert
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                    />
                    <span>
                        AuroraWatch last updated {timeAgo(updated)}. This
                        reading may be delayed.
                    </span>
                </p>
            )}
            <p className="text-footnote text-label-2">
                Live reading from {LIVE_STATION.name}, {LIVE_STATION.area}.
                {!stale && ` Updated ${timeAgo(updated)}.`}
            </p>
        </div>
    );
}
