'use client';

import { useState } from 'react';

import { Check, Share } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { Level } from '@/lib/aurora/levels';

/** Shares the current status with the device's share sheet, or copies the link. */
export default function ShareButton({ level }: { level: Level }) {
    const [copied, setCopied] = useState(false);

    async function share() {
        const url = window.location.origin;
        const text = `${level.headline}. AuroraWatch UK level: ${level.name}.`;
        try {
            if (navigator.share) {
                await navigator.share({ title: 'Aurora Sight', text, url });
                return;
            }
            await navigator.clipboard.writeText(`${text} ${url}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // The person closed the share sheet, or the browser blocked copying
        }
    }

    return (
        <Button variant="tinted" onClick={() => void share()}>
            {copied ? (
                <Check aria-hidden="true" />
            ) : (
                <Share aria-hidden="true" />
            )}
            <span aria-live="polite">
                {copied ? 'Link copied' : 'Share this status'}
            </span>
        </Button>
    );
}
