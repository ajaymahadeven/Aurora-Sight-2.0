'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import CreditButton from '@/components/credit/CreditButton';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    /** Optional trailing control, such as a refresh button. */
    action?: ReactNode;
}

/**
 * Large title that collapses into a compact translucent bar on scroll,
 * like a navigation bar with a large title on iOS.
 */
export default function PageHeader({
    title,
    subtitle,
    action,
}: PageHeaderProps) {
    const sentinel = useRef<HTMLDivElement>(null);
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        const node = sentinel.current;
        if (!node) return;
        const observer = new IntersectionObserver(
            ([entry]) => setCollapsed(!entry!.isIntersecting),
            { threshold: 0 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div
                aria-hidden={!collapsed}
                inert={!collapsed}
                className={cn(
                    'material-regular border-separator pt-safe fixed inset-x-0 top-0 z-30 border-b transition-opacity duration-200 lg:left-64',
                    collapsed ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
            >
                <div className="relative flex min-h-11 items-center justify-center px-12">
                    <p className="text-headline text-center">{title}</p>
                    <div className="absolute right-1">
                        <CreditButton />
                    </div>
                </div>
            </div>

            <header className="mx-auto flex w-full max-w-3xl items-end justify-between gap-4 px-4 pt-6 pb-3">
                <div className="min-w-0">
                    <h1 className="text-large-title">{title}</h1>
                    {subtitle && (
                        <p className="text-subhead text-label-2 mt-1">
                            {subtitle}
                        </p>
                    )}
                </div>
                <div className="flex shrink-0 items-center">
                    {action}
                    <CreditButton />
                </div>
            </header>
            <div ref={sentinel} aria-hidden="true" className="h-px" />
        </>
    );
}
