import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import {
    parseCurrentStatus,
    parseSiteActivity,
    parseStatusDescriptions,
} from '@/lib/aurorawatch/parsers';

const fixture = (name: string) =>
    readFileSync(join(__dirname, '__fixtures__', name), 'utf-8');

describe('parseCurrentStatus', () => {
    it('extracts the status id and update time', async () => {
        const result = await parseCurrentStatus(fixture('current-status.xml'));
        expect(result).toEqual({
            status_id: 'green',
            datetime: '2026-12-07T00:09:32+0000',
        });
    });

    it('rejects malformed XML', async () => {
        await expect(parseCurrentStatus('<nope')).rejects.toThrow(
            'Failed to parse XML data',
        );
    });

    it('rejects XML missing the expected nodes', async () => {
        await expect(parseCurrentStatus('<other/>')).rejects.toThrow(
            /missing current_status/,
        );
        await expect(
            parseCurrentStatus('<current_status></current_status>'),
        ).rejects.toThrow(/missing site_status/);
    });
});

describe('parseSiteActivity', () => {
    it('parses thresholds as numbers in ascending order', async () => {
        const { lower_threshold } = await parseSiteActivity(
            fixture('alerting-site-activity.xml'),
        );
        expect(lower_threshold).toEqual([
            { color: 'green', value: 0 },
            { color: 'yellow', value: 50 },
            { color: 'amber', value: 100 },
            { color: 'red', value: 200 },
        ]);
    });

    it('parses hourly readings with numeric values', async () => {
        const { graphData, updatedTime } = await parseSiteActivity(
            fixture('alerting-site-activity.xml'),
        );
        expect(updatedTime).toBe('2026-12-07T00:09:32+0000');
        expect(graphData.length).toBeGreaterThan(0);
        expect(graphData[0]).toEqual({
            color: 'green',
            datetime: '2026-12-06T01:00:00+0000',
            value: 31.7,
        });
        for (const reading of graphData) {
            expect(typeof reading.value).toBe('number');
            expect(Number.isNaN(reading.value)).toBe(false);
        }
    });

    it('rejects malformed XML', async () => {
        await expect(parseSiteActivity('not xml <')).rejects.toThrow(
            'Failed to parse XML data',
        );
    });
});

describe('parseStatusDescriptions', () => {
    it('returns the four alert levels with colours', async () => {
        const result = await parseStatusDescriptions(
            fixture('status-descriptions.xml'),
        );
        expect(result.map((s) => s.id)).toEqual([
            'green',
            'yellow',
            'amber',
            'red',
        ]);
        expect(result[0]).toMatchObject({
            color: '#33ff33',
            description: { lang: 'en', text: 'No significant activity' },
        });
    });

    it('rejects XML without a status_list', async () => {
        await expect(parseStatusDescriptions('<x/>')).rejects.toThrow(
            /missing status_list/,
        );
    });
});
