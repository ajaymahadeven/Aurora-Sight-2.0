'use client';

import Link from 'next/link';

import { Construction } from 'lucide-react';

import { Button } from '@/components/ui/button';

/**
 * Renders the Under-Construction  page.
 *
 * The component is centered both vertically and horizontally .
 *
 * @returns {JSX.Element}
 */

/* !Issue : The component actually overflows because the Layout is being used here (navbar and demo Banner) this is a issue that is not fixed yet. (https://github.com/vercel/next.js/discussions/50034)
 *  !Issue (Contd.) : It's not a bug, it's a feature.
 */

export default function Page() {
    return (
        <div className="flex min-h-[70dvh] w-full flex-col items-center justify-center">
            <div className="space-y-2 text-center">
                <Construction size={100} className="inline-block" />

                <div className="h-1"></div>
                <div className="mx-2 text-center">
                    <p className="font-medium/relaxed text-foreground mx-auto max-w-[600px] md:text-3xl md:font-semibold">
                        This feature is under construction. Please check back
                        soon!
                    </p>
                </div>
            </div>
            <div className="mt-4">
                <Link href="/">
                    <Button
                        variant="outline"
                        className="text-base font-semibold"
                    >
                        Home
                    </Button>
                </Link>
            </div>
        </div>
    );
}
