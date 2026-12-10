import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

/** The API sends offsets like `+0000`, which Safari cannot parse. Add the colon. */
export function parseApiDate(value: string): Date {
    return new Date(value.replace(/([+-]\d{2})(\d{2})$/, '$1:$2'));
}

/**
 * AuroraWatch rewrites its status files in bursts, so a feed can lag by
 * hours. Past this age we tell people the reading may be delayed.
 */
export const STALE_AFTER_HOURS = 3;

export function ageInHours(value: string, now: Date = new Date()): number {
    return (now.getTime() - parseApiDate(value).getTime()) / 3_600_000;
}

export function isStale(value: string, now: Date = new Date()): boolean {
    return ageInHours(value, now) > STALE_AFTER_HOURS;
}

/** "4 minutes ago", "about 2 hours ago". */
export function timeAgo(value: string, now: Date = new Date()): string {
    return dayjs(parseApiDate(value)).from(now);
}

/** 24-hour local clock time, e.g. "02:00". */
export function clockTime(value: string): string {
    return dayjs(parseApiDate(value)).format('HH:mm');
}

export function dayAndTime(value: string): string {
    return dayjs(parseApiDate(value)).format('ddd HH:mm');
}
