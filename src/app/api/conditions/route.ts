import { NextResponse } from 'next/server';

import 'server-only';

import { REVALIDATE, WEATHER } from '@/config/api';
import { isInRange, roundCoordinate } from '@/data/places';
import { parseCloudForecast } from '@/lib/sky/cloud';

/**
 * Hourly cloud cover for a place, via Open-Meteo. Coordinates are rounded to
 * 0.1 degrees here as well, so a precise position is never forwarded.
 */
export async function GET(request: Request) {
    const params = new URL(request.url).searchParams;
    const latitude = roundCoordinate(Number(params.get('lat')));
    const longitude = roundCoordinate(Number(params.get('lon')));

    if (
        params.get('lat') === null ||
        params.get('lon') === null ||
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        !isInRange(latitude, longitude)
    ) {
        return NextResponse.json(
            { error: 'Provide lat and lon within the UK and Ireland' },
            { status: 400 },
        );
    }

    const url = new URL(WEATHER.forecast);
    url.search = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        hourly: 'cloud_cover',
        timezone: 'UTC',
        forecast_days: '2',
    }).toString();

    try {
        const res = await fetch(url, {
            next: { revalidate: REVALIDATE.weather },
            signal: AbortSignal.timeout(10_000),
        });
        if (!res.ok) throw new Error(`Open-Meteo responded with ${res.status}`);
        const hours = parseCloudForecast(await res.json());
        return NextResponse.json(hours, {
            headers: {
                'Cache-Control': `public, s-maxage=${REVALIDATE.weather}, stale-while-revalidate=${REVALIDATE.weather}`,
            },
        });
    } catch (error) {
        console.error('[conditions] cloud forecast failed', error);
        return NextResponse.json(
            { error: 'Unable to load the cloud forecast' },
            { status: 502 },
        );
    }
}
