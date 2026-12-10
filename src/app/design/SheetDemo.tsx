'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { SegmentedControl } from '@/components/ui/segmented-control';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

export default function DesignSheetDemo() {
    const [range, setRange] = useState<'24h' | '7d'>('24h');

    return (
        <div className="flex flex-col gap-3">
            <SegmentedControl
                aria-label="Range"
                options={[
                    { value: '24h', label: '24 hours' },
                    { value: '7d', label: '7 days' },
                ]}
                value={range}
                onValueChange={setRange}
            />
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="tinted">Open bottom sheet</Button>
                </SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Sheet</SheetTitle>
                        <SheetDescription>
                            Slides up from the bottom with a grabber and
                            respects the safe area.
                        </SheetDescription>
                    </SheetHeader>
                </SheetContent>
            </Sheet>
        </div>
    );
}
