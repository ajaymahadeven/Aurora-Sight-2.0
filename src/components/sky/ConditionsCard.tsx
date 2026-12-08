'use client';

import { useState } from 'react';

import { Cloud, MapPin, Moon, Sunset } from 'lucide-react';

import LocationPicker from '@/components/sky/LocationPicker';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ListRow, ListSection } from '@/components/ui/list';
import { useConditions } from '@/hooks/useConditions';
import { clockTime } from '@/lib/aurora/time';
import { useSavedLocation } from '@/providers/location-provider';

const time = (d?: Date) => (d ? clockTime(d.toISOString()) : undefined);

const RATING_BADGE = { good: 'green', fair: 'amber', poor: 'red' } as const;

/** Tonight's sky for the user's place: darkness, moon and cloud. */
export default function ConditionsCard() {
    const [location] = useSavedLocation();
    const [picking, setPicking] = useState(false);
    const { night, score, averageCloud, cloud } = useConditions(location);

    return (
        <>
            {!location || !night || !score ? (
                <section className="bg-card flex flex-col gap-3 rounded-xl p-4">
                    <h2 className="text-title-3">Check tonight&apos;s sky</h2>
                    <p className="text-callout text-label-2">
                        Add your location to see when it gets dark, how bright
                        the moon is, and how cloudy it will be.
                    </p>
                    <Button variant="tinted" onClick={() => setPicking(true)}>
                        <MapPin aria-hidden="true" />
                        Choose your location
                    </Button>
                </section>
            ) : (
                <section className="flex flex-col gap-3">
                    <div className="bg-card flex flex-col gap-2 rounded-xl p-4">
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-footnote text-label-2 font-medium uppercase">
                                Tonight&apos;s sky
                            </p>
                            <Badge variant={RATING_BADGE[score.rating]}>
                                {score.rating === 'good'
                                    ? 'Good'
                                    : score.rating === 'fair'
                                      ? 'Fair'
                                      : 'Poor'}
                            </Badge>
                        </div>
                        <h2 className="text-title-2">{score.headline}</h2>
                        <ul className="text-callout text-label-2 flex flex-col gap-1">
                            {score.reasons.map((reason) => (
                                <li key={reason}>{reason}</li>
                            ))}
                        </ul>
                    </div>

                    <ListSection footer="Darkness and moon are calculated on your device. Cloud is a forecast from Open-Meteo, sent your location rounded to about 10 km.">
                        <ListRow
                            icon={<MapPin className="size-5" />}
                            title={location.name}
                            detail="Change"
                            onClick={() => setPicking(true)}
                        />
                        <ListRow
                            icon={<Sunset className="size-5" />}
                            title="Sunset"
                            detail={time(night.sunset) ?? 'No sunset'}
                        />
                        <ListRow
                            icon={<Moon className="size-5" />}
                            title="Fully dark"
                            detail={
                                night.darkFrom && night.darkUntil
                                    ? `${time(night.darkFrom)} to ${time(night.darkUntil)}`
                                    : 'Not at this time of year'
                            }
                        />
                        <ListRow
                            icon={<Moon className="size-5" />}
                            title="Moon"
                            detail={`${night.moon.name}, ${Math.round(night.moon.illumination * 100)}% lit`}
                        />
                        <ListRow
                            icon={<Cloud className="size-5" />}
                            title="Cloud overnight"
                            detail={
                                averageCloud !== undefined
                                    ? `${averageCloud}%`
                                    : cloud.isPending
                                      ? 'Loading…'
                                      : 'Unavailable'
                            }
                        />
                    </ListSection>
                </section>
            )}
            <LocationPicker open={picking} onOpenChange={setPicking} />
        </>
    );
}
