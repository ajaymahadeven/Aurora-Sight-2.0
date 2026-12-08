'use client';

import { useQuery } from '@tanstack/react-query';

import { getJson } from '@/api/client';
import { getNightInfo } from '@/lib/sky/astronomy';
import { averageCloud } from '@/lib/sky/cloud';
import type { CloudHour } from '@/lib/sky/cloud';
import { scoreNight } from '@/lib/sky/conditions';
import type { SavedLocation } from '@/providers/location-provider';

/**
 * Tonight's sky for a place. Darkness and moon are calculated on the device and
 * always available; the cloud forecast is optional and may fail.
 */
export function useConditions(location: SavedLocation | null) {
    const cloud = useQuery({
        queryKey: ['cloud', location?.latitude, location?.longitude],
        queryFn: () =>
            getJson<CloudHour[]>(
                `/api/conditions?lat=${location!.latitude}&lon=${location!.longitude}`,
            ),
        enabled: !!location,
        staleTime: 30 * 60 * 1000,
        refetchInterval: 30 * 60 * 1000,
        retry: 1,
    });

    if (!location) return { cloud };

    const now = new Date();
    const night = getNightInfo(now, location.latitude, location.longitude);

    // Cloud over the dark hours still to come
    const from = night.sunset && night.sunset > now ? night.sunset : now;
    const to = night.sunrise ?? new Date(now.getTime() + 12 * 3_600_000);
    const averageOverNight = cloud.data
        ? averageCloud(cloud.data, from, to)
        : undefined;

    const score = scoreNight({
        cloud: averageOverNight,
        moonIllumination: night.moon.illumination,
        hasFullDarkness: !!night.darkFrom,
    });

    return { cloud, night, averageCloud: averageOverNight, score };
}
