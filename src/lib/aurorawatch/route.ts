import { NextResponse } from 'next/server';

import 'server-only';

import { fetchXml } from '@/lib/aurorawatch/fetchXml';

/** Builds a GET handler that proxies one upstream XML document as typed JSON. */
export function proxyRoute<T>(
    url: string,
    revalidate: number,
    parser: (xml: string) => Promise<T>,
    fallback?: () => T,
) {
    return async function GET() {
        try {
            const data = await parser(await fetchXml(url, revalidate));
            return NextResponse.json(data, {
                headers: {
                    'Cache-Control': `public, s-maxage=${revalidate}, stale-while-revalidate=${revalidate}`,
                },
            });
        } catch (error) {
            console.error('[aurorawatch proxy]', url, error);
            if (fallback) {
                return NextResponse.json(fallback(), {
                    headers: { 'Cache-Control': 'no-store' },
                });
            }
            return NextResponse.json(
                { error: 'Unable to load data from AuroraWatch' },
                { status: 502 },
            );
        }
    };
}
