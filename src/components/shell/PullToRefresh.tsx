'use client';

import { useEffect, useRef, useState } from 'react';

import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { ArrowDown, RefreshCw } from 'lucide-react';

const THRESHOLD = 64;
const MAX_PULL = 96;

/**
 * Pull down from the top of the page on a touch screen to refresh the data.
 * It refreshes queries in place (no page reload), so it works in the
 * installed app, where the browser's own gesture is not available.
 */
export default function PullToRefresh() {
    const queryClient = useQueryClient();
    const fetching = useIsFetching() > 0;
    const [pull, setPull] = useState(0);
    const [triggered, setTriggered] = useState(false);
    const start = useRef<{ x: number; y: number } | null>(null);
    const pullRef = useRef(0);

    useEffect(() => {
        const set = (value: number) => {
            pullRef.current = value;
            setPull(value);
        };

        const onStart = (e: TouchEvent) => {
            const touch = e.touches[0];
            const blocked =
                window.scrollY > 0 ||
                e.touches.length > 1 ||
                document.querySelector('[role="dialog"]');
            start.current =
                blocked || !touch
                    ? null
                    : { x: touch.clientX, y: touch.clientY };
        };

        const onMove = (e: TouchEvent) => {
            const touch = e.touches[0];
            if (!start.current || !touch) return;
            const dy = touch.clientY - start.current.y;
            const dx = Math.abs(touch.clientX - start.current.x);
            if (dy <= 0 || dx > dy) {
                if (pullRef.current) set(0);
                return;
            }
            set(Math.min(MAX_PULL, dy * 0.5));
        };

        const onEnd = () => {
            const reached = pullRef.current >= THRESHOLD;
            start.current = null;
            set(0);
            if (reached) {
                setTriggered(true);
                void queryClient.invalidateQueries();
            }
        };

        window.addEventListener('touchstart', onStart, { passive: true });
        window.addEventListener('touchmove', onMove, { passive: true });
        window.addEventListener('touchend', onEnd);
        window.addEventListener('touchcancel', onEnd);
        return () => {
            window.removeEventListener('touchstart', onStart);
            window.removeEventListener('touchmove', onMove);
            window.removeEventListener('touchend', onEnd);
            window.removeEventListener('touchcancel', onEnd);
        };
    }, [queryClient]);

    useEffect(() => {
        if (triggered && !fetching) {
            const timer = setTimeout(() => setTriggered(false), 400);
            return () => clearTimeout(timer);
        }
    }, [triggered, fetching]);

    const refreshing = triggered;
    const visible = refreshing || pull > 8;
    if (!visible) return null;

    const offset = refreshing ? 56 : pull;
    const ready = pull >= THRESHOLD;

    return (
        <div
            className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center"
            style={{ paddingTop: 'env(safe-area-inset-top)' }}
            role="status"
            aria-live="polite"
        >
            <div
                className="material-regular text-label-2 flex size-10 items-center justify-center rounded-full shadow-md"
                style={{ transform: `translateY(${offset - 24}px)` }}
            >
                {refreshing ? (
                    <RefreshCw
                        className="size-5 animate-spin"
                        aria-hidden="true"
                    />
                ) : (
                    <ArrowDown
                        className="size-5 transition-transform"
                        style={{
                            transform: ready ? 'rotate(180deg)' : undefined,
                        }}
                        aria-hidden="true"
                    />
                )}
                <span className="sr-only">
                    {refreshing
                        ? 'Refreshing'
                        : ready
                          ? 'Release to refresh'
                          : 'Pull to refresh'}
                </span>
            </div>
        </div>
    );
}
