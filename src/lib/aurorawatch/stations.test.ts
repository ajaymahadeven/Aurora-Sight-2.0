import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { parseNetwork } from '@/lib/aurorawatch/stations';

const fixture = (name: string) =>
    readFileSync(join(__dirname, '__fixtures__', name), 'utf-8');

describe('parseNetwork', () => {
    it('parses the AWN network and its stations', async () => {
        const awn = await parseNetwork(fixture('project-awn.xml'));
        expect(awn).toMatchObject({
            id: 'project:AWN',
            abbreviation: 'AWN',
        });
        const sumburgh = awn.stations.find((s) => s.abbreviation === 'SUM');
        expect(sumburgh).toMatchObject({
            name: 'Sumburgh Head',
            latitude: 59.853,
            longitude: -1.276,
            active: true,
        });
    });

    it('skips test sites and marks ended stations inactive', async () => {
        const awn = await parseNetwork(fixture('project-awn.xml'));
        expect(awn.stations.some((s) => /^TEST/i.test(s.abbreviation))).toBe(
            false,
        );
        const orm = awn.stations.find((s) => s.abbreviation === 'ORM');
        expect(orm?.active).toBe(false);
        expect(orm?.endedAt).toBeTruthy();
    });

    it('parses every network fixture with numeric coordinates', async () => {
        for (const file of [
            'project-awn.xml',
            'project-bgs_sch.xml',
            'project-samnet.xml',
        ]) {
            const network = await parseNetwork(fixture(file));
            expect(network.stations.length).toBeGreaterThan(0);
            for (const s of network.stations) {
                expect(Number.isFinite(s.latitude)).toBe(true);
                expect(Number.isFinite(s.longitude)).toBe(true);
            }
        }
    });

    it('rejects malformed XML and unexpected documents', async () => {
        await expect(parseNetwork('<nope')).rejects.toThrow(
            'Failed to parse XML data',
        );
        await expect(parseNetwork('<other/>')).rejects.toThrow(
            /missing project/,
        );
    });
});
