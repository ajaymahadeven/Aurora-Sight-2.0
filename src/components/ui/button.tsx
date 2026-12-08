import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
    'press inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg text-headline font-semibold select-none disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-5 [&_svg]:shrink-0',
    {
        variants: {
            variant: {
                // Filled: the primary action
                default: 'bg-primary text-primary-foreground hover:opacity-90',
                // Tinted: a softer primary action
                tinted: 'bg-tint/15 text-tint hover:bg-tint/20',
                // Gray: neutral secondary action
                secondary:
                    'bg-secondary text-secondary-foreground hover:bg-fill-strong',
                // Plain: text only
                ghost: 'text-tint hover:bg-fill',
                outline:
                    'border border-input bg-card text-foreground hover:bg-fill',
                destructive:
                    'bg-destructive text-destructive-foreground hover:opacity-90',
                link: 'text-tint underline-offset-4 hover:underline',
            },
            // Every size meets the 44px minimum touch target
            size: {
                default: 'min-h-11 px-5',
                sm: 'min-h-11 px-4 text-subhead',
                lg: 'min-h-12 px-6',
                icon: 'size-11',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

export interface ButtonProps
    extends
        React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
