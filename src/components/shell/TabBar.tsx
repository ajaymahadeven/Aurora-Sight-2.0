'use client';

import Link from 'next/link';

import { useIsActive } from '@/components/shell/useActiveTab';
import { navConfig } from '@/data/navbar/data';
import { cn } from '@/lib/utils';

/** Bottom tab bar for phones and tablets. Hidden on large screens. */
export default function TabBar() {
    const isActive = useIsActive();

    return (
        <nav
            aria-label="Primary"
            className="material-regular border-separator pb-safe pl-safe pr-safe fixed inset-x-0 bottom-0 z-40 border-t lg:hidden"
        >
            <ul className="mx-auto flex max-w-xl">
                {navConfig.mainNav.map((item) => {
                    const active = isActive(item.href);
                    return (
                        <li key={item.href} className="flex-1">
                            <Link
                                href={item.href}
                                aria-current={active ? 'page' : undefined}
                                className={cn(
                                    'press flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 pt-1.5 pb-1 [&_svg]:size-6',
                                    active ? 'text-tint' : 'text-label-2',
                                )}
                            >
                                {item.icon}
                                <span className="text-caption font-medium">
                                    {item.title}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
