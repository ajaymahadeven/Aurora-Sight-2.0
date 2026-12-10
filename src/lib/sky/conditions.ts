export type Rating = 'good' | 'fair' | 'poor';

export interface NightScore {
    rating: Rating;
    /** Short headline, e.g. "A good night to look". */
    headline: string;
    /** Why, in plain words. */
    reasons: string[];
}

interface ScoreInput {
    /** Average cloud cover over the dark hours, if the forecast is available. */
    cloud?: number;
    /** 0 to 1. */
    moonIllumination: number;
    /** False when there is no true darkness, such as UK midsummer. */
    hasFullDarkness: boolean;
}

const HEADLINES: Record<Rating, string> = {
    good: 'A good night to look',
    fair: 'A fair night to look',
    poor: 'A poor night to look',
};

/**
 * A simple guide to how good tonight's sky is for seeing aurora, separate from
 * how active the aurora is. It is a rule of thumb, not a forecast.
 */
export function scoreNight({
    cloud,
    moonIllumination,
    hasFullDarkness,
}: ScoreInput): NightScore {
    const reasons: string[] = [];
    let penalty = 0;

    if (cloud === undefined) {
        reasons.push('Cloud forecast unavailable.');
    } else if (cloud < 30) {
        reasons.push(`Mostly clear skies (${cloud}% cloud).`);
    } else if (cloud < 60) {
        reasons.push(`Some cloud likely (${cloud}%). Gaps are possible.`);
        penalty += 1;
    } else {
        reasons.push(`Mostly cloudy (${cloud}%). Aurora may be hidden.`);
        penalty += 2;
    }

    if (moonIllumination > 0.75) {
        reasons.push('A bright moon will wash out faint aurora.');
        penalty += 1;
    } else if (moonIllumination < 0.25) {
        reasons.push('The moon is dim, which helps.');
    }

    if (!hasFullDarkness) {
        reasons.push('The sky never gets fully dark at this time of year.');
        penalty += 1;
    }

    const rating: Rating =
        penalty === 0 ? 'good' : penalty === 1 ? 'fair' : 'poor';
    return { rating, headline: HEADLINES[rating], reasons };
}
