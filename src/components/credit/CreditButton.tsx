'use client';

import AuthorLinks from '@/components/credit/AuthorLinks';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { author } from '@/data/site/author';

/** Small avatar button that opens a sheet crediting the developer. */
export default function CreditButton() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <button
                    type="button"
                    aria-label={`About the developer, ${author.name}`}
                    className="press flex size-11 shrink-0 items-center justify-center"
                >
                    <span
                        aria-hidden="true"
                        className="bg-tint/15 text-tint text-footnote flex size-8 items-center justify-center rounded-full font-semibold"
                    >
                        {author.initials}
                    </span>
                </button>
            </SheetTrigger>
            <SheetContent className="mx-auto max-w-xl">
                <div className="flex flex-col gap-4">
                    <SheetHeader>
                        <SheetTitle>Built by {author.name}</SheetTitle>
                        <SheetDescription>{author.role}</SheetDescription>
                    </SheetHeader>
                    <AuthorLinks />
                </div>
            </SheetContent>
        </Sheet>
    );
}
