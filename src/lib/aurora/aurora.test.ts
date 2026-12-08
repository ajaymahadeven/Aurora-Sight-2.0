import { describe, expect, it } from 'vitest';

import { LEVELS, getLevel } from '@/lib/aurora/levels';
import { ageInHours, isStale, parseApiDate } from '@/lib/aurora/time';

describe('parseApiDate', () => {
    it('handles the API offset without a colon', () => {
        expect(parseApiDate('2026-12-08T12:12:32+0000').toISOString()).toBe(
            '2026-12-08T12:12:32.000Z',
        );
    });
});

describe('freshness', () => {
    const now = new Date('2026-12-08T12:00:00Z');
    it('is fresh within three hours and stale after', () => {
        expect(isStale('2026-12-08T10:00:00+0000', now)).toBe(false);
        expect(isStale('2026-12-08T08:30:00+0000', now)).toBe(true);
        expect(ageInHours('2026-12-08T11:00:00+0000', now)).toBe(1);
    });
});

describe('levels', () => {
    it('knows the four statuses and rejects others', () => {
        expect(getLevel('amber')?.name).toBe('Possible aurora');
        expect(getLevel('purple')).toBeUndefined();
    });

    it('quotes the official AuroraWatch wording', () => {
        expect(LEVELS.green.official.description).toBe(
            'No significant activity',
        );
    });

    it('never claims more than the official text for green', () => {
        for (const region of Object.values(LEVELS.green.regions)) {
            expect(region).toEqual({ eye: 'unlikely', camera: 'unlikely' });
        }
    });

    it('red is likely everywhere, matching the official text', () => {
        for (const region of Object.values(LEVELS.red.regions)) {
            expect(region).toEqual({ eye: 'likely', camera: 'likely' });
        }
    });
});
