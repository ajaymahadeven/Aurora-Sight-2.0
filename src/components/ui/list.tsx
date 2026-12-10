import type * as React from 'react';

import Link from 'next/link';

import { ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';

/** Grouped list section with an optional header and footer, as in iOS Settings. */
function ListSection({
    header,
    footer,
    className,
    children,
}: {
    header?: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <section className={cn('flex flex-col gap-1.5', className)}>
            {header && (
                <h2 className="text-footnote text-label-2 px-4 font-medium uppercase">
                    {header}
                </h2>
            )}
            <ul className="bg-card divide-separator divide-y overflow-hidden rounded-xl">
                {children}
            </ul>
            {footer && (
                <p className="text-footnote text-label-2 px-4">{footer}</p>
            )}
        </section>
    );
}

interface ListRowProps {
    title: React.ReactNode;
    detail?: React.ReactNode;
    icon?: React.ReactNode;
    /** When set the row is a link and shows a disclosure chevron. */
    href?: string;
    /** When set the row is a button (for opening a sheet) with a chevron. */
    onClick?: () => void;
    className?: string;
}

/** A single row: leading icon, title, trailing detail and an optional chevron. */
function ListRow({
    title,
    detail,
    icon,
    href,
    onClick,
    className,
}: ListRowProps) {
    const content = (
        <>
            {icon && (
                <span className="text-tint flex size-7 shrink-0 items-center justify-center">
                    {icon}
                </span>
            )}
            <span className="text-body min-w-0 flex-1">{title}</span>
            {detail && (
                <span className="text-body text-label-2 shrink-0">
                    {detail}
                </span>
            )}
            {(href ?? onClick) && (
                <ChevronRight
                    aria-hidden="true"
                    className="text-label-3 size-5 shrink-0"
                />
            )}
        </>
    );

    const base = 'flex min-h-11 items-center gap-3 px-4 py-2';

    return (
        <li>
            {onClick ? (
                <button
                    type="button"
                    onClick={onClick}
                    className={cn(
                        base,
                        'hover:bg-fill press w-full text-left',
                        className,
                    )}
                >
                    {content}
                </button>
            ) : href ? (
                <Link
                    href={href}
                    className={cn(base, 'hover:bg-fill press', className)}
                >
                    {content}
                </Link>
            ) : (
                <div className={cn(base, className)}>{content}</div>
            )}
        </li>
    );
}

export { ListSection, ListRow };
