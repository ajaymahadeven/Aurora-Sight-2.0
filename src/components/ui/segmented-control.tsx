'use client';

import { cn } from '@/lib/utils';

interface SegmentedControlProps<T extends string> {
    options: { value: T; label: string }[];
    value: T;
    onValueChange: (value: T) => void;
    'aria-label': string;
    className?: string;
}

/** iOS-style segmented control, built as an accessible radio group. */
export function SegmentedControl<T extends string>({
    options,
    value,
    onValueChange,
    className,
    ...props
}: SegmentedControlProps<T>) {
    return (
        <div
            role="radiogroup"
            aria-label={props['aria-label']}
            className={cn(
                'bg-fill inline-flex w-full rounded-lg p-0.5',
                className,
            )}
        >
            {options.map((option) => {
                const selected = option.value === value;
                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onValueChange(option.value)}
                        className={cn(
                            'text-subhead min-h-10 flex-1 rounded-md px-3 font-medium transition-all duration-200',
                            selected
                                ? 'bg-card text-foreground shadow-[0_1px_3px_rgb(0_0_0/0.15)]'
                                : 'text-label-2 hover:text-foreground',
                        )}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}
