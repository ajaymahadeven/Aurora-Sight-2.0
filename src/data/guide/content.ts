/**
 * Copy for the Guide screen.
 *
 * Sourcing:
 *  - Statements about status levels come from AuroraWatch UK's own wording.
 *  - Anything marked REVIEW is general knowledge written by us and should be
 *    confirmed by a person before release.
 */

export interface GuideStep {
    title: string;
    body: string;
}

export const HOW_TO_SEE: GuideStep[] = [
    {
        title: 'Check the status',
        // Source: AuroraWatch status meanings.
        body: 'Amber or red gives you the best chance. Yellow is mostly for Scotland. Green means aurora is unlikely.',
    },
    {
        title: 'Get away from bright lights',
        // REVIEW: general advice.
        body: 'Street lights and town glow wash out faint aurora. A dark spot with a wide, open view works best.',
    },
    {
        title: 'Face north',
        // REVIEW: in the UK aurora is usually seen towards the northern horizon.
        body: 'From the UK, aurora usually shows up low on the northern horizon.',
    },
    {
        title: 'Check for cloud',
        // REVIEW: general advice.
        body: 'Aurora happens high above the clouds, but cloud will still block your view. Look at a local forecast.',
    },
    {
        title: 'Give your eyes time to adjust',
        // REVIEW: the "20 minutes" figure is a rule of thumb.
        body: 'Your eyes need around 20 minutes to adjust to the dark. Try night-vision mode in Settings so your phone does not spoil it.',
    },
    {
        title: 'Try your camera',
        // Source: AuroraWatch says aurora may be visible to a camera before the eye.
        // REVIEW: the night-mode tip.
        body: 'Cameras can pick up aurora that your eyes cannot. A phone on night mode, held steady, is a good start.',
    },
];

export interface GlossaryItem {
    term: string;
    meaning: string;
}

export const GLOSSARY: GlossaryItem[] = [
    {
        term: 'Aurora',
        // REVIEW: general science summary.
        meaning:
            'Light in the night sky caused by charged particles from the Sun hitting the upper atmosphere.',
    },
    {
        term: 'Geomagnetic activity',
        // REVIEW: general science summary.
        meaning:
            "How disturbed Earth's magnetic field is. Aurora is more likely when activity is higher.",
    },
    {
        term: 'Magnetometer',
        meaning:
            'A sensor that measures the strength of the magnetic field. AuroraWatch uses them to spot geomagnetic activity.',
    },
    {
        term: 'nT (nanotesla)',
        meaning: 'The unit used to measure magnetic field strength.',
    },
    {
        term: 'AuroraWatch UK',
        // Source: attribution in the AuroraWatch project data (Lancaster University).
        meaning:
            'A service run by Lancaster University that raises alerts based on magnetometer readings.',
    },
];

export interface FaqItem {
    question: string;
    answer: string;
}

export const FAQ: FaqItem[] = [
    {
        question: 'Is this a forecast?',
        answer: 'No. It shows the current level reported by AuroraWatch UK. It does not predict what will happen later.',
    },
    {
        question: 'How often does it update?',
        answer: 'The app checks every few minutes. AuroraWatch itself sometimes updates in bursts, so a reading can be delayed. When it is, we tell you.',
    },
    {
        question: 'Why does it say "quiet" when I saw aurora?',
        // REVIEW: single-station caveat, our wording.
        answer: 'The live status comes from one magnetometer in Shetland. Conditions can differ across the UK, and faint aurora can appear at low activity levels.',
    },
    {
        question: 'Why is the same status shown for the whole UK?',
        answer: "AuroraWatch gives one status for the UK. We show their guidance for each region, but we don't have separate readings for each place.",
    },
];

export const ABOUT = {
    attribution:
        'Data from AuroraWatch UK, a service of the Space and Plasma Physics group at Lancaster University. This app is independent and is not affiliated with or endorsed by them.',
    locationPrivacy: [
        'The place you choose is stored only on your device. Darkness and moon times are calculated on your device too, so nothing is sent for those.',
        'For the cloud forecast, your location is rounded to about 10 km and sent through our server to Open-Meteo, a weather service. We do not store it or link it to you. If you have not chosen a place, nothing is sent.',
    ],
    // REVIEW: confirm this is the correct public address.
    auroraWatchUrl: 'https://aurorawatch.lancs.ac.uk/',
    sourceUrl: 'https://github.com/ajaymahadeven/Aurora-Sight-2.0',
};
