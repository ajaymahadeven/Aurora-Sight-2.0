import { Camera, Eye } from 'lucide-react';

import { ListSection } from '@/components/ui/list';
import {
    LIKELIHOOD_LABEL,
    type Level,
    type Likelihood,
    REGIONS,
} from '@/lib/aurora/levels';
import { cn } from '@/lib/utils';

function Chance({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value: Likelihood;
}) {
    return (
        <span
            className={cn(
                'text-subhead flex items-center gap-1.5',
                value === 'unlikely' ? 'text-label-3' : 'text-label',
            )}
        >
            {icon}
            <span className="sr-only">{label}: </span>
            <span className="font-medium">{LIKELIHOOD_LABEL[value]}</span>
        </span>
    );
}

/** Where in the UK it might be seen, by eye and by camera. */
export default function RegionList({ level }: { level: Level }) {
    return (
        <ListSection
            header="Where you might see it"
            footer="Based on AuroraWatch's guidance for this status level."
        >
            {REGIONS.map((region) => {
                const chance = level.regions[region.id];
                return (
                    <li
                        key={region.id}
                        className="flex flex-col gap-1.5 px-4 py-3"
                    >
                        <span className="text-body font-medium">
                            {region.name}
                        </span>
                        <span className="flex flex-wrap gap-x-5 gap-y-1">
                            <Chance
                                icon={
                                    <Eye
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                }
                                label="By eye"
                                value={chance.eye}
                            />
                            <Chance
                                icon={
                                    <Camera
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                }
                                label="By camera"
                                value={chance.camera}
                            />
                        </span>
                    </li>
                );
            })}
        </ListSection>
    );
}
