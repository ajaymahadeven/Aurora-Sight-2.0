import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { averageCloud, parseCloudForecast } from '@/lib/sky/cloud';
import { scoreNight } from '@/lib/sky/conditions';

const fixture = JSON.parse(
    readFileSync(
        join(__dirname, '__fixtures__/open-meteo-cloud.json'),
        'utf-8',
    ),
);

describe('parseCloudForecast', () => {
    it('parses the real Open-Meteo response into UTC hours', () => {
        const hours = parseCloudForecast(fixture);
        expect(hours).toHaveLength(48);
        expect(hours[0]).toEqual({ time: '2026-12-08T00:00:00Z', cloud: 100 });
        expect(Number.isNaN(new Date(hours[0]!.time).getTime())).toBe(false);
    });

    it('rejects an unexpected response', () => {
        expect(() => parseCloudForecast({})).toThrow(/missing hourly/);
        expect(() => parseCloudForecast(null)).toThrow(/missing hourly/);
    });

    it('skips hours without a reading', () => {
        const hours = parseCloudForecast({
            hourly: {
                time: ['2026-12-08T00:00', '2026-12-08T01:00'],
                cloud_cover: [40, null],
            },
        });
        expect(hours).toEqual([{ time: '2026-12-08T00:00:00Z', cloud: 40 }]);
    });
});

describe('averageCloud', () => {
    const hours = [
        { time: '2026-12-08T18:00:00Z', cloud: 10 },
        { time: '2026-12-08T19:00:00Z', cloud: 30 },
        { time: '2026-12-08T20:00:00Z', cloud: 80 },
    ];

    it('averages only the hours inside the window', () => {
        expect(
            averageCloud(
                hours,
                new Date('2026-12-08T18:00:00Z'),
                new Date('2026-12-08T20:00:00Z'),
            ),
        ).toBe(20);
    });

    it('returns undefined when no hours fall in the window', () => {
        expect(
            averageCloud(
                hours,
                new Date('2026-12-09T00:00:00Z'),
                new Date('2026-12-09T06:00:00Z'),
            ),
        ).toBeUndefined();
    });
});

describe('scoreNight', () => {
    it('is good with clear skies and a dim moon', () => {
        const score = scoreNight({
            cloud: 10,
            moonIllumination: 0.05,
            hasFullDarkness: true,
        });
        expect(score.rating).toBe('good');
        expect(score.headline).toBe('A good night to look');
    });

    it('is fair with some cloud', () => {
        expect(
            scoreNight({
                cloud: 45,
                moonIllumination: 0.5,
                hasFullDarkness: true,
            }).rating,
        ).toBe('fair');
    });

    it('is poor when mostly cloudy', () => {
        expect(
            scoreNight({
                cloud: 90,
                moonIllumination: 0.1,
                hasFullDarkness: true,
            }).rating,
        ).toBe('poor');
    });

    it('downgrades for a bright moon', () => {
        expect(
            scoreNight({
                cloud: 10,
                moonIllumination: 0.95,
                hasFullDarkness: true,
            }).rating,
        ).toBe('fair');
    });

    it('downgrades when there is no full darkness', () => {
        expect(
            scoreNight({
                cloud: 10,
                moonIllumination: 0.1,
                hasFullDarkness: false,
            }).rating,
        ).toBe('fair');
    });

    it('works without a cloud forecast and says so', () => {
        const score = scoreNight({
            moonIllumination: 0.1,
            hasFullDarkness: true,
        });
        expect(score.rating).toBe('good');
        expect(score.reasons.join(' ')).toMatch(/unavailable/);
    });
});
