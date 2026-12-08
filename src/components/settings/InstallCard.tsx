'use client';

import { Download, Share, SquarePlus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useInstall } from '@/hooks/useInstall';

/** Offers to install the app, with manual steps on iOS. Hidden when not possible. */
export default function InstallCard() {
    const state = useInstall();

    if (state.kind === 'unavailable') return null;

    return (
        <section className="flex flex-col gap-1.5">
            <h2 className="text-footnote text-label-2 px-4 font-medium uppercase">
                Install
            </h2>
            <div className="bg-card flex flex-col gap-3 rounded-xl p-4">
                {state.kind === 'installed' && (
                    <p className="text-body">
                        Aurora Sight is installed on this device.
                    </p>
                )}
                {state.kind === 'prompt' && (
                    <>
                        <p className="text-callout text-label-2">
                            Add Aurora Sight to your home screen to open it like
                            an app. It also works offline, showing the last
                            readings it saved.
                        </p>
                        <Button onClick={() => void state.install()}>
                            <Download aria-hidden="true" />
                            Install app
                        </Button>
                    </>
                )}
                {state.kind === 'ios' && (
                    <>
                        <p className="text-callout text-label-2">
                            To add Aurora Sight to your home screen:
                        </p>
                        <ol className="text-body flex flex-col gap-2">
                            <li className="flex items-center gap-3">
                                <Share
                                    className="text-tint size-5 shrink-0"
                                    aria-hidden="true"
                                />
                                Tap the Share button in Safari
                            </li>
                            <li className="flex items-center gap-3">
                                <SquarePlus
                                    className="text-tint size-5 shrink-0"
                                    aria-hidden="true"
                                />
                                Choose &ldquo;Add to Home Screen&rdquo;
                            </li>
                        </ol>
                    </>
                )}
            </div>
        </section>
    );
}
