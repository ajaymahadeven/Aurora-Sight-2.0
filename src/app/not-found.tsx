import Link from 'next/link';

import { Frown } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default function NotFound() {
    return (
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-24 text-center">
            <Frown className="text-label-3 size-14" aria-hidden="true" />
            <h1 className="text-title-1">Page not found</h1>
            <p className="text-callout text-label-2">
                We couldn&apos;t find that page. It may have moved, or the
                address may be wrong.
            </p>
            <Button asChild variant="tinted">
                <Link href="/">Go to Tonight</Link>
            </Button>
        </div>
    );
}
