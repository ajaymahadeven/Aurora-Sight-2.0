/**
 * Plain-English layer over the four AuroraWatch status levels.
 *
 * `official` text comes from the AuroraWatch API (status-descriptions) and is
 * shown as theirs. Everything else here is our wording of the same facts: the
 * region guidance is derived strictly from the official "meaning" text.
 */
import { STATUS_DESCRIPTIONS } from '@/data/status-descriptions/status-descriptions';

export type StatusId = 'green' | 'yellow' | 'amber' | 'red';
export type Likelihood = 'unlikely' | 'possible' | 'likely';
export type RegionId = 'scotland' | 'north' | 'south';

export const STATUS_ORDER: StatusId[] = ['green', 'yellow', 'amber', 'red'];

export const REGIONS: { id: RegionId; name: string }[] = [
    { id: 'scotland', name: 'Scotland' },
    { id: 'north', name: 'Northern England and Northern Ireland' },
    { id: 'south', name: 'Rest of the UK' },
];

interface RegionGuidance {
    eye: Likelihood;
    camera: Likelihood;
}

export interface Level {
    id: StatusId;
    /** Short name used on badges and chart bands. */
    name: string;
    /** The verdict, in a sentence. */
    headline: string;
    /** One line of advice. */
    advice: string;
    /** AuroraWatch's own wording, shown as a quotation. */
    official: { description: string; meaning: string };
    regions: Record<RegionId, RegionGuidance>;
}

const q = (id: StatusId) => ({
    description: STATUS_DESCRIPTIONS[id]!.description.text,
    meaning: STATUS_DESCRIPTIONS[id]!.meaning.text,
});

const none: RegionGuidance = { eye: 'unlikely', camera: 'unlikely' };

export const LEVELS: Record<StatusId, Level> = {
    green: {
        id: 'green',
        name: 'Quiet',
        headline: 'Aurora is unlikely tonight',
        advice: 'Nothing to see right now. Check back later.',
        official: q('green'),
        regions: { scotland: none, north: none, south: none },
    },
    yellow: {
        id: 'yellow',
        name: 'Minor activity',
        headline: 'A little activity, mostly for the far north',
        advice: 'Worth a look if you are in Scotland with a clear, dark sky.',
        official: q('yellow'),
        regions: {
            scotland: { eye: 'possible', camera: 'possible' },
            north: { eye: 'unlikely', camera: 'possible' },
            south: none,
        },
    },
    amber: {
        id: 'amber',
        name: 'Possible aurora',
        headline: 'Aurora is possible. Worth going out.',
        advice: 'Find a dark spot with a clear view to the north.',
        official: q('amber'),
        regions: {
            scotland: { eye: 'likely', camera: 'likely' },
            north: { eye: 'likely', camera: 'likely' },
            south: { eye: 'possible', camera: 'likely' },
        },
    },
    red: {
        id: 'red',
        name: 'Aurora likely',
        headline: 'Aurora is likely across the UK',
        advice: 'Get out now. Head somewhere dark with a view north.',
        official: q('red'),
        regions: {
            scotland: { eye: 'likely', camera: 'likely' },
            north: { eye: 'likely', camera: 'likely' },
            south: { eye: 'likely', camera: 'likely' },
        },
    },
};

export function isStatusId(value: string): value is StatusId {
    return (STATUS_ORDER as string[]).includes(value);
}

/** Returns undefined for a status the app does not know. */
export function getLevel(id: string): Level | undefined {
    return isStatusId(id) ? LEVELS[id] : undefined;
}

export const LIKELIHOOD_LABEL: Record<Likelihood, string> = {
    unlikely: 'Unlikely',
    possible: 'Possible',
    likely: 'Likely',
};
