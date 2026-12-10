import { getMoonIllumination, getTimes } from 'suncalc';

export interface Moon {
    /** 0 to 1: how much of the disc is lit. */
    illumination: number;
    name: string;
    waxing: boolean;
}

export interface NightInfo {
    /** Undefined where the Sun does not set, which can happen far north in summer. */
    sunset?: Date;
    /** The next sunrise after `sunset`. */
    sunrise?: Date;
    /**
     * Start and end of astronomical night, when the sky is fully dark.
     * Undefined in UK summer, when the Sun never gets far enough below the horizon.
     */
    darkFrom?: Date;
    darkUntil?: Date;
    moon: Moon;
}

const valid = (d: Date | null | undefined): d is Date =>
    d instanceof Date && !Number.isNaN(d.getTime());

/** suncalc takes the day from the date, so anchor to noon UTC for stable results. */
const noonUtc = (date: Date, dayOffset = 0) =>
    new Date(
        Date.UTC(
            date.getUTCFullYear(),
            date.getUTCMonth(),
            date.getUTCDate() + dayOffset,
            12,
        ),
    );

export function moonPhaseName(phase: number): string {
    if (phase < 0.03 || phase >= 0.97) return 'New moon';
    if (phase < 0.22) return 'Waxing crescent';
    if (phase < 0.28) return 'First quarter';
    if (phase < 0.47) return 'Waxing gibbous';
    if (phase < 0.53) return 'Full moon';
    if (phase < 0.72) return 'Waning gibbous';
    if (phase < 0.78) return 'Last quarter';
    return 'Waning crescent';
}

/**
 * The night that "tonight" refers to. Before sunrise we are still in the
 * previous evening's night, so that evening's sunset is returned.
 */
export function getNightInfo(now: Date, lat: number, lon: number): NightInfo {
    const today = getTimes(noonUtc(now), lat, lon);
    const beforeSunrise = valid(today.sunrise) && now < today.sunrise;
    const eveningDay = beforeSunrise ? noonUtc(now, -1) : noonUtc(now);

    const evening = getTimes(eveningDay, lat, lon);
    const morning = getTimes(noonUtc(eveningDay, 1), lat, lon);

    const moon = getMoonIllumination(now);

    return {
        sunset: valid(evening.sunset) ? evening.sunset : undefined,
        sunrise: valid(morning.sunrise) ? morning.sunrise : undefined,
        darkFrom: valid(evening.night) ? evening.night : undefined,
        darkUntil: valid(morning.nightEnd) ? morning.nightEnd : undefined,
        moon: {
            illumination: moon.fraction,
            name: moonPhaseName(moon.phase),
            waxing: moon.phase < 0.5,
        },
    };
}
