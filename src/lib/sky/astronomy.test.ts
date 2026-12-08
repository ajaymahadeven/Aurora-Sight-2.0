import { describe, expect, it } from 'vitest';

import { getNightInfo, moonPhaseName } from '@/lib/sky/astronomy';

const EDINBURGH = { lat: 55.9, lon: -3.2 };
const LERWICK = { lat: 60.2, lon: -1.1 };

describe('getNightInfo', () => {
    it('finds a December night in Edinburgh', () => {
        const info = getNightInfo(
            new Date('2026-12-08T12:00:00Z'),
            EDINBURGH.lat,
            EDINBURGH.lon,
        );
        expect(info.darkFrom).toBeDefined();
        expect(info.darkUntil).toBeDefined();
        expect(info.sunset!.getTime()).toBeLessThan(info.darkFrom!.getTime());
        expect(info.darkFrom!.getTime()).toBeLessThan(
            info.darkUntil!.getTime(),
        );
        expect(info.darkUntil!.getTime()).toBeLessThan(info.sunrise!.getTime());
        // Winter nights in Edinburgh are long
        const hours =
            (info.darkUntil!.getTime() - info.darkFrom!.getTime()) / 3_600_000;
        expect(hours).toBeGreaterThan(9);
    });

    it('still refers to the previous evening in the small hours', () => {
        const evening = getNightInfo(
            new Date('2026-12-08T21:00:00Z'),
            EDINBURGH.lat,
            EDINBURGH.lon,
        );
        const smallHours = getNightInfo(
            new Date('2026-12-09T03:00:00Z'),
            EDINBURGH.lat,
            EDINBURGH.lon,
        );
        expect(smallHours.sunset?.getTime()).toBe(evening.sunset?.getTime());
        expect(smallHours.darkFrom?.getTime()).toBe(
            evening.darkFrom?.getTime(),
        );
    });

    it('reports no astronomical night in midsummer in Shetland', () => {
        const info = getNightInfo(
            new Date('2026-06-21T12:00:00Z'),
            LERWICK.lat,
            LERWICK.lon,
        );
        expect(info.darkFrom).toBeUndefined();
        expect(info.darkUntil).toBeUndefined();
        expect(info.sunrise!.getTime()).toBeGreaterThan(info.sunset!.getTime());
    });

    it('reports a new moon on 8 December 2026', () => {
        const { moon } = getNightInfo(
            new Date('2026-12-08T12:00:00Z'),
            EDINBURGH.lat,
            EDINBURGH.lon,
        );
        expect(moon.name).toBe('New moon');
        expect(moon.illumination).toBeLessThan(0.05);
    });
});

describe('moonPhaseName', () => {
    it.each([
        [0, 'New moon'],
        [0.12, 'Waxing crescent'],
        [0.25, 'First quarter'],
        [0.5, 'Full moon'],
        [0.75, 'Last quarter'],
        [0.9, 'Waning crescent'],
        [0.99, 'New moon'],
    ])('names phase %s as %s', (phase, name) => {
        expect(moonPhaseName(phase)).toBe(name);
    });
});
