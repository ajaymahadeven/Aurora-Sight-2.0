import { Eye, Moon, Sparkles } from 'lucide-react';

import { STATUS_STYLES } from '@/components/aurora/status-styles';
import { Badge } from '@/components/ui/badge';
import type { Level } from '@/lib/aurora/levels';
import { cn } from '@/lib/utils';

interface VerdictCardProps {
    level: Level;
    /** Dims the card and labels it when the reading may be out of date. */
    stale?: boolean;
}

/** The answer to "can I see the aurora?", in one big card. */
export default function VerdictCard({ level, stale }: VerdictCardProps) {
    const Icon = level.id === 'green' ? Moon : Sparkles;

    return (
        <section
            aria-labelledby="verdict-heading"
            className={cn(
                'text-on-status flex flex-col gap-4 rounded-2xl p-6 shadow-[0_1px_2px_rgb(0_0_0/0.08)] transition-opacity',
                STATUS_STYLES[level.id].fill,
                stale && 'opacity-60',
            )}
        >
            <div className="flex items-center justify-between gap-3">
                <span className="bg-on-status/10 text-callout inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-semibold">
                    <Icon className="size-5" aria-hidden="true" />
                    {level.name}
                </span>
                {stale && <Badge variant="secondary">May be out of date</Badge>}
            </div>

            <div className="flex flex-col gap-2">
                <h2 id="verdict-heading" className="text-title-1">
                    {level.headline}
                </h2>
                <p className="text-body">{level.advice}</p>
            </div>

            <p className="text-subhead border-on-status/20 flex gap-2 border-t pt-4">
                <Eye className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                    <span className="font-semibold">AuroraWatch says: </span>
                    {level.official.meaning}
                </span>
            </p>
        </section>
    );
}
