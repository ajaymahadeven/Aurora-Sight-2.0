'use client';

import { cn } from '@/lib/utils';

interface SwitchProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    'aria-labelledby': string;
    'aria-describedby'?: string;
}

/** iOS-style toggle. Wrap it in a row so the whole row is the touch target. */
export function Switch({ checked, onCheckedChange, ...aria }: SwitchProps) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onCheckedChange(!checked)}
            className={cn(
                'relative h-8 w-13 shrink-0 rounded-full transition-colors duration-200',
                checked ? 'bg-tint-fill' : 'bg-fill-strong',
            )}
            {...aria}
        >
            <span
                aria-hidden="true"
                className={cn(
                    'bg-on-tint absolute top-0.5 left-0.5 size-7 rounded-full shadow-[0_2px_4px_rgb(0_0_0/0.3)] transition-transform duration-200',
                    checked && 'translate-x-5',
                )}
            />
        </button>
    );
}
