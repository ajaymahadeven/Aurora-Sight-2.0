import { NextResponse } from 'next/server';

import 'server-only';

import { AURORAWATCH, REVALIDATE } from '@/config/api';
import { fetchXml } from '@/lib/aurorawatch/fetchXml';
import { parseNetwork } from '@/lib/aurorawatch/stations';

export async function GET() {
    try {
        const networks = await Promise.all(
            Object.values(AURORAWATCH.projects).map(async (url) =>
                parseNetwork(await fetchXml(url, REVALIDATE.static)),
            ),
        );
        return NextResponse.json(networks, {
            headers: {
                'Cache-Control': `public, s-maxage=${REVALIDATE.static}, stale-while-revalidate=${REVALIDATE.static}`,
            },
        });
    } catch (error) {
        console.error('[aurorawatch proxy] stations', error);
        return NextResponse.json(
            { error: 'Unable to load stations from AuroraWatch' },
            { status: 502 },
        );
    }
}
