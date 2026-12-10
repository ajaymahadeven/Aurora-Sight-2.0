import { parseStringPromise } from 'xml2js';

import type { StatusData } from '@/types/interfaces/currentStatus';
import type {
    SiteActivityData,
    ThresholdTypes,
} from '@/types/interfaces/siteActivityData';
import type { StatusDescription } from '@/types/interfaces/statusDescriptions';

/* eslint-disable @typescript-eslint/no-explicit-any -- xml2js output is untyped */

async function parse(xml: string): Promise<any> {
    try {
        return await parseStringPromise(xml);
    } catch {
        throw new Error('Failed to parse XML data');
    }
}

function required<T>(value: T | undefined, what: string): T {
    if (value === undefined || value === null) {
        throw new Error(`Unexpected XML: missing ${what}`);
    }
    return value;
}

export async function parseCurrentStatus(xml: string): Promise<StatusData> {
    const root = required((await parse(xml)).current_status, 'current_status');
    const siteStatus = required(root.site_status?.[0]?.$, 'site_status');
    return {
        status_id: required(siteStatus.status_id, 'status_id'),
        datetime: required(root.updated?.[0]?.datetime?.[0], 'updated'),
    };
}

export async function parseSiteActivity(
    xml: string,
): Promise<SiteActivityData> {
    const root = required((await parse(xml)).site_activity, 'site_activity');

    const lower_threshold: ThresholdTypes[] = (root.lower_threshold ?? []).map(
        (t: any) => ({ color: t.$.status_id, value: Number(t._) }),
    );

    const graphData = (root.activity ?? []).map((a: any) => ({
        color: a.$.status_id,
        datetime: a.datetime[0],
        value: Number(a.value[0]),
    }));

    return {
        lower_threshold,
        updatedTime: required(root.updated?.[0]?.datetime?.[0], 'updated'),
        graphData,
    };
}

export async function parseStatusDescriptions(
    xml: string,
): Promise<StatusDescription[]> {
    const root = required((await parse(xml)).status_list, 'status_list');
    return (root.status ?? []).map((s: any) => ({
        id: s.$.id,
        color: s.color[0],
        description: {
            lang: s.description[0].$.lang,
            text: s.description[0]._,
        },
        meaning: { lang: s.meaning[0].$.lang, text: s.meaning[0]._ },
    }));
}
