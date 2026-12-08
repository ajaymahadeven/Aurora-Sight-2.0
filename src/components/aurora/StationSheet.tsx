'use client';

import { ExternalLink } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { ListRow, ListSection } from '@/components/ui/list';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { LIVE_STATION } from '@/data/site/station';
import type { Network, Station } from '@/lib/aurorawatch/stations';

const year = (iso?: string) => (iso ? iso.slice(0, 4) : undefined);

export function formatCoordinates(lat: number, lon: number) {
    const ns = lat >= 0 ? 'N' : 'S';
    const ew = lon >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(2)}°${ns}, ${Math.abs(lon).toFixed(2)}°${ew}`;
}

interface StationSheetProps {
    station?: Station;
    network?: Network;
    onClose: () => void;
}

/** Bottom sheet with the details of one magnetometer station. */
export default function StationSheet({
    station,
    network,
    onClose,
}: StationSheetProps) {
    const isLive = station?.id === LIVE_STATION.id;

    return (
        <Sheet open={!!station} onOpenChange={(open) => !open && onClose()}>
            <SheetContent className="mx-auto max-w-xl">
                {station && network && (
                    <div className="flex flex-col gap-4">
                        <SheetHeader>
                            <SheetTitle>{station.name}</SheetTitle>
                            <SheetDescription className="flex flex-wrap gap-2">
                                <Badge
                                    variant={
                                        station.active ? 'green' : 'secondary'
                                    }
                                >
                                    {station.active ? 'Recording' : 'Ended'}
                                </Badge>
                                {isLive && (
                                    <Badge variant="tinted">
                                        Used for the live status
                                    </Badge>
                                )}
                            </SheetDescription>
                        </SheetHeader>

                        <ListSection>
                            <ListRow title="Network" detail={network.name} />
                            <ListRow
                                title="Location"
                                detail={formatCoordinates(
                                    station.latitude,
                                    station.longitude,
                                )}
                            />
                            {year(station.startedAt) && (
                                <ListRow
                                    title="Recording since"
                                    detail={year(station.startedAt)}
                                />
                            )}
                            {year(station.endedAt) && (
                                <ListRow
                                    title="Stopped"
                                    detail={year(station.endedAt)}
                                />
                            )}
                        </ListSection>

                        <a
                            href={`https://www.openstreetmap.org/?mlat=${station.latitude}&mlon=${station.longitude}#map=8/${station.latitude}/${station.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-tint press text-body flex min-h-11 items-center justify-center gap-2 font-medium"
                        >
                            View on a map
                            <ExternalLink
                                className="size-4"
                                aria-hidden="true"
                            />
                        </a>

                        {network.attribution && (
                            <p className="text-footnote text-label-2">
                                {network.attribution}
                            </p>
                        )}
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}
