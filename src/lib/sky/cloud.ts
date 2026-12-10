export interface CloudHour {
    /** ISO time in UTC. */
    time: string;
    /** Cloud cover, 0 to 100 percent. */
    cloud: number;
}

/** Turns an Open-Meteo hourly response (requested in UTC) into cloud hours. */
export function parseCloudForecast(json: unknown): CloudHour[] {
    const hourly = (
        json as { hourly?: { time?: unknown; cloud_cover?: unknown } }
    )?.hourly;
    const times = hourly?.time;
    const clouds = hourly?.cloud_cover;
    if (!Array.isArray(times) || !Array.isArray(clouds)) {
        throw new Error('Unexpected forecast: missing hourly cloud cover');
    }
    const hours: CloudHour[] = [];
    times.forEach((time: unknown, i) => {
        const cloud = clouds[i] as unknown;
        if (typeof time === 'string' && typeof cloud === 'number') {
            // Open-Meteo omits the zone when timezone=UTC
            hours.push({ time: `${time}:00Z`, cloud });
        }
    });
    return hours;
}

/** Average cloud cover for the hours that start inside [from, to). */
export function averageCloud(
    hours: CloudHour[],
    from: Date,
    to: Date,
): number | undefined {
    const inside = hours.filter((h) => {
        const t = new Date(h.time).getTime();
        return t >= from.getTime() && t < to.getTime();
    });
    if (inside.length === 0) return undefined;
    return Math.round(
        inside.reduce((sum, h) => sum + h.cloud, 0) / inside.length,
    );
}
