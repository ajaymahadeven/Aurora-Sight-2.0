/** Places to choose from, with coordinates rounded to 0.1 degrees (about 10 km). */
export interface Place {
    name: string;
    latitude: number;
    longitude: number;
    /** Dark-sky areas are good places to go and look. */
    darkSky?: boolean;
}

export const PLACES: Place[] = [
    { name: 'Lerwick, Shetland', latitude: 60.2, longitude: -1.1 },
    { name: 'Kirkwall, Orkney', latitude: 59.0, longitude: -3.0 },
    { name: 'Inverness', latitude: 57.5, longitude: -4.2 },
    { name: 'Aberdeen', latitude: 57.1, longitude: -2.1 },
    { name: 'Glasgow', latitude: 55.9, longitude: -4.3 },
    { name: 'Edinburgh', latitude: 55.9, longitude: -3.2 },
    { name: 'Newcastle', latitude: 55.0, longitude: -1.6 },
    { name: 'Carlisle', latitude: 54.9, longitude: -2.9 },
    { name: 'Belfast', latitude: 54.6, longitude: -5.9 },
    { name: 'Manchester', latitude: 53.5, longitude: -2.2 },
    { name: 'Leeds', latitude: 53.8, longitude: -1.5 },
    { name: 'Norwich', latitude: 52.6, longitude: 1.3 },
    { name: 'Birmingham', latitude: 52.5, longitude: -1.9 },
    { name: 'Cardiff', latitude: 51.5, longitude: -3.2 },
    { name: 'Bristol', latitude: 51.5, longitude: -2.6 },
    { name: 'London', latitude: 51.5, longitude: -0.1 },
    {
        name: 'Isle of Skye',
        latitude: 57.4,
        longitude: -6.2,
        darkSky: true,
    },
    {
        name: 'Galloway Forest Park',
        latitude: 55.1,
        longitude: -4.4,
        darkSky: true,
    },
    {
        name: 'Northumberland Dark Sky Park',
        latitude: 55.2,
        longitude: -2.6,
        darkSky: true,
    },
    { name: 'Snowdonia', latitude: 53.1, longitude: -3.8, darkSky: true },
];

/** Rounds to 0.1 degrees so precise positions never leave the device. */
export const roundCoordinate = (value: number) => Math.round(value * 10) / 10;

/** Roughly the UK and Ireland. Used to reject nonsense coordinates. */
export const isInRange = (latitude: number, longitude: number) =>
    latitude >= 48 && latitude <= 62 && longitude >= -12 && longitude <= 4;
