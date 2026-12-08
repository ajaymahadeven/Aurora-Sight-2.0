'use client';

import { usePathname } from 'next/navigation';

/** True when `href` is the current section (the root only matches exactly). */
export function useIsActive() {
    const pathname = usePathname();
    return (href: string) =>
        href === '/' ? pathname === '/' : pathname.startsWith(href);
}
