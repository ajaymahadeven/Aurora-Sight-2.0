'use client';

import { useState } from 'react';

import { LocateFixed, MapPin } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ListRow, ListSection } from '@/components/ui/list';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { PLACES, isInRange, roundCoordinate } from '@/data/places';
import { useSavedLocation } from '@/providers/location-provider';

interface LocationPickerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

/** Choose a place from a list, or share your location once. */
export default function LocationPicker({
    open,
    onOpenChange,
}: LocationPickerProps) {
    const [, setLocation] = useSavedLocation();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string>();

    function choose(name: string, latitude: number, longitude: number) {
        setLocation({ name, latitude, longitude });
        onOpenChange(false);
    }

    function useMyLocation() {
        setError(undefined);
        if (!('geolocation' in navigator)) {
            setError('This device cannot share its location. Pick a place.');
            return;
        }
        setBusy(true);
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                setBusy(false);
                const latitude = roundCoordinate(coords.latitude);
                const longitude = roundCoordinate(coords.longitude);
                if (!isInRange(latitude, longitude)) {
                    setError(
                        'That looks like it is outside the UK. Pick a place.',
                    );
                    return;
                }
                choose('Your location', latitude, longitude);
            },
            () => {
                setBusy(false);
                setError(
                    'We could not get your location. Allow location access, or pick a place.',
                );
            },
            { timeout: 10_000, maximumAge: 10 * 60_000 },
        );
    }

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="mx-auto max-w-xl">
                <div className="flex max-h-[75dvh] flex-col gap-4 overflow-y-auto">
                    <SheetHeader>
                        <SheetTitle>Where are you?</SheetTitle>
                        <SheetDescription>
                            Used for darkness, moon and cloud. Your position is
                            rounded to about 10 km and stays on this device.
                        </SheetDescription>
                    </SheetHeader>

                    <Button
                        variant="tinted"
                        onClick={useMyLocation}
                        disabled={busy}
                    >
                        <LocateFixed aria-hidden="true" />
                        {busy ? 'Finding you…' : 'Use my location'}
                    </Button>
                    {error && (
                        <p
                            role="alert"
                            className="text-subhead text-destructive-text"
                        >
                            {error}
                        </p>
                    )}

                    <ListSection header="Or choose a place">
                        {PLACES.map((place) => (
                            <ListRow
                                key={place.name}
                                icon={<MapPin className="size-5" />}
                                title={place.name}
                                detail={place.darkSky ? 'Dark sky' : undefined}
                                onClick={() =>
                                    choose(
                                        place.name,
                                        place.latitude,
                                        place.longitude,
                                    )
                                }
                            />
                        ))}
                    </ListSection>
                </div>
            </SheetContent>
        </Sheet>
    );
}
