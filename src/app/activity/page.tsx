'use client';

import { useState } from 'react';

import { TriangleAlert } from 'lucide-react';

import ActivityChart from '@/components/aurora/ActivityChart';
import LoadError from '@/components/aurora/LoadError';
import PageHeader from '@/components/shell/PageHeader';
import { Badge } from '@/components/ui/badge';
import { ListRow, ListSection } from '@/components/ui/list';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Skeleton } from '@/components/ui/skeleton';
import { LIVE_STATION } from '@/data/site/station';
import { useActivity } from '@/hooks/useAurora';
import { STATUS_ORDER, type StatusId, getLevel } from '@/lib/aurora/levels';
import { clockTime, dayAndTime, isStale, timeAgo } from '@/lib/aurora/time';

type Range = '24' | '48';
type View = 'simple' | 'detail';

export default function ActivityPage() {
    const { data, isPending, isError, refetch } = useActivity();
    const [range, setRange] = useState<Range>('24');
    const [view, setView] = useState<View>('simple');

    const all = data?.graphData ?? [];
    const canShow48 = all.length > 30;
    const readings = all.slice(-Number(canShow48 ? range : '24'));

    const peak = readings.reduce(
        (a, b) => (b.value > a.value ? b : a),
        readings[0]!,
    );
    const now = readings.at(-1);
    const rank = (id: string) => STATUS_ORDER.indexOf(id as StatusId);
    const highest = readings.reduce(
        (top, r) => (rank(r.color) > rank(top) ? r.color : top),
        'green',
    );

    return (
        <>
            <PageHeader
                title="Activity"
                subtitle={`Geomagnetic activity at ${LIVE_STATION.name}`}
            />
            <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pb-8">
                {isPending ? (
                    <div aria-busy="true" className="flex flex-col gap-4">
                        <Skeleton className="h-12 rounded-lg" />
                        <Skeleton className="h-72 rounded-2xl" />
                    </div>
                ) : isError && !data ? (
                    <LoadError onRetry={() => void refetch()} what="activity" />
                ) : data && now ? (
                    <>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <SegmentedControl<View>
                                aria-label="Level of detail"
                                options={[
                                    { value: 'simple', label: 'Simple' },
                                    { value: 'detail', label: 'Detail' },
                                ]}
                                value={view}
                                onValueChange={setView}
                            />
                            {canShow48 && (
                                <SegmentedControl<Range>
                                    aria-label="Time range"
                                    options={[
                                        { value: '24', label: '24 hours' },
                                        { value: '48', label: '48 hours' },
                                    ]}
                                    value={range}
                                    onValueChange={setRange}
                                />
                            )}
                        </div>

                        {isStale(now.datetime) && (
                            <p
                                role="status"
                                className="bg-status-amber-soft text-subhead flex gap-2 rounded-xl p-3"
                            >
                                <TriangleAlert
                                    className="mt-0.5 size-4 shrink-0"
                                    aria-hidden="true"
                                />
                                <span>
                                    The newest reading AuroraWatch has published
                                    is from {timeAgo(now.datetime)}. Activity
                                    since then isn&apos;t shown.
                                </span>
                            </p>
                        )}

                        <section className="bg-card rounded-2xl p-4">
                            <ActivityChart
                                readings={readings}
                                thresholds={data.lower_threshold}
                            />
                        </section>

                        <p className="text-subhead text-label-2 px-1">
                            Taller bars mean more disturbance to Earth&apos;s
                            magnetic field. The dashed lines mark where
                            AuroraWatch raises the alert level. Touch or drag
                            across the chart to read each hour. Showing the last{' '}
                            {readings.length} hours AuroraWatch has published.
                        </p>

                        <ListSection header="Summary">
                            <ListRow
                                title="Latest reading"
                                detail={
                                    <span className="flex items-center gap-2">
                                        {now.value.toFixed(1)} nT
                                        <LevelBadge id={now.color} />
                                    </span>
                                }
                            />
                            <ListRow
                                title="Highest in this period"
                                detail={`${peak.value.toFixed(1)} nT at ${clockTime(peak.datetime)}`}
                            />
                            <ListRow
                                title="Highest level reached"
                                detail={<LevelBadge id={highest} />}
                            />
                            <ListRow
                                title="Data last updated"
                                detail={timeAgo(data.updatedTime)}
                            />
                        </ListSection>

                        {view === 'detail' && (
                            <>
                                <ListSection
                                    header="Alert thresholds"
                                    footer="nT (nanotesla) is the unit used to measure magnetic field strength. A level starts when the reading passes its value."
                                >
                                    {data.lower_threshold.map((t) => (
                                        <ListRow
                                            key={t.color}
                                            title={<LevelBadge id={t.color} />}
                                            detail={`from ${t.value} nT`}
                                        />
                                    ))}
                                </ListSection>

                                <details className="bg-card rounded-xl">
                                    <summary className="text-body flex min-h-11 cursor-pointer items-center px-4 font-medium">
                                        Data table
                                    </summary>
                                    <div className="overflow-x-auto px-4 pb-4">
                                        <table className="text-subhead w-full">
                                            <thead>
                                                <tr className="text-label-2 text-left">
                                                    <th className="py-2 font-medium">
                                                        Time
                                                    </th>
                                                    <th className="py-2 font-medium">
                                                        nT
                                                    </th>
                                                    <th className="py-2 font-medium">
                                                        Level
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[...readings]
                                                    .reverse()
                                                    .map((r) => (
                                                        <tr
                                                            key={r.datetime}
                                                            className="border-separator border-t"
                                                        >
                                                            <td className="py-2">
                                                                {dayAndTime(
                                                                    r.datetime,
                                                                )}
                                                            </td>
                                                            <td className="py-2">
                                                                {r.value.toFixed(
                                                                    1,
                                                                )}
                                                            </td>
                                                            <td className="py-2">
                                                                {getLevel(
                                                                    r.color,
                                                                )?.name ??
                                                                    r.color}
                                                            </td>
                                                        </tr>
                                                    ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </details>
                            </>
                        )}
                    </>
                ) : (
                    <LoadError onRetry={() => void refetch()} what="activity" />
                )}
            </div>
        </>
    );
}

function LevelBadge({ id }: { id: string }) {
    const level = getLevel(id);
    if (!level) return <Badge variant="secondary">{id}</Badge>;
    return <Badge variant={level.id}>{level.name}</Badge>;
}
