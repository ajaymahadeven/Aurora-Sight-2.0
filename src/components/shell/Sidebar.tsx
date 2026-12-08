'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useIsActive } from '@/components/shell/useActiveTab';
import ThemeToggle from '@/components/theme-toggle/ThemeToggle';
import { navConfig } from '@/data/navbar/data';
import { siteConfig } from '@/data/site/site';
import { cn } from '@/lib/utils';

/** Translucent sidebar for large screens. Hidden on phones and tablets. */
export default function Sidebar() {
    const isActive = useIsActive();

    return (
        <aside className="material-regular border-separator fixed inset-y-0 left-0 z-40 hidden w-64 flex-col gap-6 border-r p-4 lg:flex">
            <Link href="/" className="flex items-center gap-3 px-2 pt-2">
                <Image
                    src="/aurora-sight.png"
                    alt=""
                    width={36}
                    height={36}
                    className="size-9"
                />
                <span className="text-headline">{siteConfig.title}</span>
            </Link>

            <nav aria-label="Primary" className="flex-1">
                <ul className="flex flex-col gap-1">
                    {navConfig.mainNav.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={cn(
                                        'press text-body flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium [&_svg]:size-5',
                                        active
                                            ? 'bg-tint/15 text-tint'
                                            : 'text-label hover:bg-fill',
                                    )}
                                >
                                    {item.icon}
                                    {item.title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <ul className="flex flex-col gap-1">
                {navConfig.secondaryNav.map((item) => {
                    const active = isActive(item.href);
                    return (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                aria-current={active ? 'page' : undefined}
                                className={cn(
                                    'press text-body flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium [&_svg]:size-5',
                                    active
                                        ? 'bg-tint/15 text-tint'
                                        : 'text-label hover:bg-fill',
                                )}
                            >
                                {item.icon}
                                {item.title}
                            </Link>
                        </li>
                    );
                })}
            </ul>

            <div className="flex flex-col gap-2">
                <p className="text-footnote text-label-2 px-1 font-medium uppercase">
                    Appearance
                </p>
                <ThemeToggle />
            </div>
        </aside>
    );
}
