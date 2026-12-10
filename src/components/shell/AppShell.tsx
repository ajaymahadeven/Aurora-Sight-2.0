import type { ReactNode } from 'react';

import BetaNote from '@/components/shell/BetaNote';
import ConnectionBanner from '@/components/shell/ConnectionBanner';
import PullToRefresh from '@/components/shell/PullToRefresh';
import Sidebar from '@/components/shell/Sidebar';
import TabBar from '@/components/shell/TabBar';

/**
 * App frame: skip link, sidebar (large screens), tab bar (phones/tablets).
 * Content leaves room for whichever navigation is showing and for safe areas.
 */
export default function AppShell({ children }: { children: ReactNode }) {
    return (
        <>
            <a
                href="#main"
                className="bg-tint-fill text-on-tint fixed top-2 left-2 z-50 -translate-y-20 rounded-lg px-4 py-2 focus:translate-y-0"
            >
                Skip to content
            </a>
            <PullToRefresh />
            <Sidebar />
            <div className="pt-safe pl-safe pr-safe flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0 lg:pl-64">
                <ConnectionBanner />
                <BetaNote />
                <main id="main" tabIndex={-1} className="flex-1 outline-none">
                    {children}
                </main>
            </div>
            <TabBar />
        </>
    );
}
