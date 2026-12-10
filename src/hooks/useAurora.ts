'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { getJson } from '@/api/client';
import type { Network } from '@/lib/aurorawatch/stations';
import type { StatusData } from '@/types/interfaces/currentStatus';
import type { SiteActivityData } from '@/types/interfaces/siteActivityData';

/** AuroraWatch refreshes about every 3 minutes. */
const LIVE_REFRESH_MS = 150_000;

const live = {
    refetchInterval: LIVE_REFRESH_MS,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    // Keep showing the last good reading if a refresh fails
    placeholderData: keepPreviousData,
    retry: 2,
} as const;

export function useStatus() {
    return useQuery({
        queryKey: ['status'],
        queryFn: () => getJson<StatusData>('/api/status'),
        ...live,
    });
}

export function useActivity() {
    return useQuery({
        queryKey: ['activity'],
        queryFn: () => getJson<SiteActivityData>('/api/activity'),
        ...live,
    });
}

export function useStations() {
    return useQuery({
        queryKey: ['stations'],
        queryFn: () => getJson<Network[]>('/api/stations'),
        staleTime: 60 * 60 * 1000,
        retry: 2,
    });
}
