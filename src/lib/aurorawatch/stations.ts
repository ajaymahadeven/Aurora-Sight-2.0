import { parseStringPromise } from 'xml2js';

export interface Station {
    id: string;
    name: string;
    abbreviation: string;
    latitude: number;
    longitude: number;
    /** ISO-like start date, when the station began recording. */
    startedAt?: string;
    /** Set when the station has stopped recording. */
    endedAt?: string;
    active: boolean;
}

export interface Network {
    id: string;
    name: string;
    abbreviation: string;
    url?: string;
    attribution?: string;
    stations: Station[];
}

/* eslint-disable @typescript-eslint/no-explicit-any -- xml2js output is untyped */

/** Parses one `project/<network>.xml` document. Test sites are skipped. */
export async function parseNetwork(xml: string): Promise<Network> {
    let root: any;
    try {
        root = (await parseStringPromise(xml)).project;
    } catch {
        throw new Error('Failed to parse XML data');
    }
    if (!root) throw new Error('Unexpected XML: missing project');

    const stations: Station[] = (root.site ?? [])
        .filter((s: any) => !/^TEST/i.test(String(s.abbreviation?.[0] ?? '')))
        .map((s: any): Station => {
            const endedAt = s.end_datetime?.[0]?.datetime?.[0];
            return {
                id: s.$.id,
                name: String(s.location?.[0] ?? s.abbreviation[0]).replace(
                    /, UK$/,
                    '',
                ),
                abbreviation: s.abbreviation[0],
                latitude: Number(s.latitude[0]),
                longitude: Number(s.longitude[0]),
                startedAt: s.start_datetime?.[0]?.datetime?.[0],
                endedAt,
                active: !endedAt,
            };
        });

    const attribution = root.site?.[0]?.attribution?.[0];

    return {
        id: root.$.id,
        name: root.name[0],
        abbreviation: root.abbreviation[0],
        url: root.url?.[0],
        attribution: typeof attribution === 'string' ? attribution : undefined,
        stations,
    };
}
