'use client';

import { useState } from 'react';

import { MapPin } from 'lucide-react';

import LoadError from '@/components/aurora/LoadError';
import StationSheet from '@/components/aurora/StationSheet';
import StationMap, { isOnMap } from '@/components/map/StationMap';
import PageHeader from '@/components/shell/PageHeader';
import { ListRow, ListSection } from '@/components/ui/list';
import { Skeleton } from '@/components/ui/skeleton';
import { LIVE_STATION } from '@/data/site/station';
import { useStations } from '@/hooks/useAurora';
import type { Network, Station } from '@/lib/aurorawatch/stations';

export default function StationsPage() {
    const { data, isPending, isError, refetch } = useStations();
    const [selected, setSelected] = useState<{
        station: Station;
        network: Network;
    }>();

    return (
        <>
            <PageHeader
                title="Stations"
                subtitle="The magnetometers behind the readings"
            />
            <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pb-8">
                <p className="text-callout text-label-2 px-1">
                    AuroraWatch measures tiny changes in Earth&apos;s magnetic
                    field with sensors called magnetometers. The status shown on
                    the Tonight screen comes from one station,{' '}
                    <strong className="text-label">
                        {LIVE_STATION.name}, {LIVE_STATION.area}
                    </strong>
                    .
                </p>

                {isPending ? (
                    <div aria-busy="true" className="flex flex-col gap-4">
                        <Skeleton className="h-48 rounded-xl" />
                        <Skeleton className="h-48 rounded-xl" />
                    </div>
                ) : isError || !data ? (
                    <LoadError
                        onRetry={() => void refetch()}
                        what="the stations"
                    />
                ) : (
                    <>
                        <StationMap
                            networks={data}
                            liveId={LIVE_STATION.id}
                            selectedId={selected?.station.id}
                            onSelect={(station, network) =>
                                setSelected({ station, network })
                            }
                        />
                        {(() => {
                            const off = data
                                .flatMap((n) => n.stations)
                                .filter((s) => !isOnMap(s)).length;
                            return off > 0 ? (
                                <p className="text-footnote text-label-3 px-1">
                                    {off} station{off === 1 ? ' is' : 's are'}{' '}
                                    outside this map and listed below.
                                </p>
                            ) : null;
                        })()}
                        {data.map((network) => {
                            const stations = [...network.stations].sort(
                                (a, b) =>
                                    Number(b.active) - Number(a.active) ||
                                    a.name.localeCompare(b.name),
                            );
                            const active = stations.filter(
                                (s) => s.active,
                            ).length;
                            const duplicate = (name: string) =>
                                stations.filter((s) => s.name === name).length >
                                1;
                            return (
                                <ListSection
                                    key={network.id}
                                    header={network.name}
                                    footer={`${active} of ${stations.length} stations currently recording.`}
                                >
                                    {stations.map((station) => (
                                        <ListRow
                                            key={station.id}
                                            icon={<MapPin className="size-5" />}
                                            title={
                                                duplicate(station.name)
                                                    ? `${station.name} (${station.abbreviation})`
                                                    : station.name
                                            }
                                            detail={
                                                station.active
                                                    ? station.id ===
                                                      LIVE_STATION.id
                                                        ? 'Live'
                                                        : undefined
                                                    : `Ended ${station.endedAt?.slice(0, 4) ?? ''}`
                                            }
                                            onClick={() =>
                                                setSelected({
                                                    station,
                                                    network,
                                                })
                                            }
                                        />
                                    ))}
                                </ListSection>
                            );
                        })}
                    </>
                )}
            </div>

            <StationSheet
                station={selected?.station}
                network={selected?.network}
                onClose={() => setSelected(undefined)}
            />
        </>
    );
}
