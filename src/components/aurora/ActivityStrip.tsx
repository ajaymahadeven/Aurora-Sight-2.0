import { STATUS_STYLES } from '@/components/aurora/status-styles';
import { getLevel } from '@/lib/aurora/levels';
import { clockTime } from '@/lib/aurora/time';
import type { ActivityReading } from '@/types/interfaces/siteActivityData';

/** A thin strip of recent readings, one segment per hour, coloured by status. */
export default function ActivityStrip({
    readings,
}: {
    readings: ActivityReading[];
}) {
    if (readings.length === 0) return null;

    const peak = readings.reduce((a, b) => (b.value > a.value ? b : a));
    const peakLevel = getLevel(peak.color)?.name ?? peak.color;

    return (
        <section className="flex flex-col gap-2">
            <h2 className="text-footnote text-label-2 px-4 font-medium uppercase">
                Recent activity
            </h2>
            <div className="bg-card flex flex-col gap-3 rounded-xl p-4">
                <div
                    role="img"
                    aria-label={`Activity over the last ${readings.length} hours. Highest reading ${peak.value} nanotesla at ${clockTime(peak.datetime)}, level: ${peakLevel}.`}
                    className="flex h-10 gap-px overflow-hidden rounded-md"
                >
                    {readings.map((r) => (
                        <div
                            key={r.datetime}
                            className={`${STATUS_STYLES[r.color as keyof typeof STATUS_STYLES]?.fill ?? 'bg-fill'} min-w-0 flex-1`}
                        />
                    ))}
                </div>
                <div className="text-caption text-label-2 flex justify-between">
                    <span>{clockTime(readings[0]!.datetime)}</span>
                    <span>Now</span>
                </div>
            </div>
        </section>
    );
}
