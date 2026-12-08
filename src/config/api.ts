import { env } from '@/env.js';

/**
 * AuroraWatch UK API endpoints.
 *
 * The API is split across two versions:
 *  - 0.2   publishes the live data (current status, site activity).
 *  - 0.3.0 is a frozen (Sept 2017) snapshot with no live status endpoints.
 *          It is used for static metadata: status descriptions, networks, sites.
 *
 * If AuroraWatch ever publishes live 0.3.x endpoints, only this file changes.
 */
const HOST = env.AURORAWATCH_API_HOST;

export const AURORAWATCH = {
    currentStatus: `${HOST}/0.2/status/current-status.xml`,
    siteActivity: `${HOST}/0.2/status/alerting-site-activity.xml`,
    allSiteStatus: `${HOST}/0.2/status/all-site-status.xml`,
    statusDescriptions: `${HOST}/0.3.0/status-descriptions.xml`,
    projectList: `${HOST}/0.3.0/project-list.xml`,
    projects: {
        awn: `${HOST}/0.3.0/project/awn.xml`,
        bgsSchools: `${HOST}/0.3.0/project/bgs_sch.xml`,
        samnet: `${HOST}/0.3.0/project/samnet.xml`,
    },
    stackplotList: `${HOST}/0.3.0/stackplot-list.xml`,
} as const;

/** Open-Meteo: free, key-less weather forecasts. Used for cloud cover only. */
export const WEATHER = {
    forecast: 'https://api.open-meteo.com/v1/forecast',
} as const;

/** Seconds the proxy may serve a cached upstream response. */
export const REVALIDATE = {
    live: 120, // upstream refreshes roughly every 3 minutes
    static: 60 * 60 * 24, // 0.3.0 data has not changed since 2017
    weather: 60 * 30, // forecasts change slowly
} as const;
