'use client';

import type { Network, Station } from '@/lib/aurorawatch/stations';

/*
 * A schematic map drawn in SVG. It uses no map tiles, so no request leaves
 * the device and it works offline. Outlines are deliberately coarse.
 */
const BOUNDS = { west: -10.8, east: 2.4, south: 49.6, north: 60.9 };
const LAT_MID = (BOUNDS.north + BOUNDS.south) / 2;
const X_SCALE = Math.cos((LAT_MID * Math.PI) / 180);
const WIDTH = (BOUNDS.east - BOUNDS.west) * X_SCALE;
const HEIGHT = BOUNDS.north - BOUNDS.south;

type Point = [lon: number, lat: number];

const GREAT_BRITAIN: Point[] = [
    [-5.7, 50.05],
    [-5.0, 50.1],
    [-3.5, 50.3],
    [-2.5, 50.55],
    [-1.3, 50.75],
    [0.3, 50.75],
    [1.4, 51.15],
    [1.4, 51.4],
    [0.7, 51.5],
    [1.3, 51.8],
    [1.75, 52.5],
    [1.3, 52.95],
    [0.3, 52.95],
    [0.3, 53.3],
    [0.1, 53.6],
    [-0.1, 54.1],
    [-0.6, 54.5],
    [-1.3, 54.65],
    [-1.6, 55.3],
    [-1.9, 55.8],
    [-2.4, 56.0],
    [-3.0, 56.0],
    [-2.5, 56.4],
    [-2.1, 57.0],
    [-1.8, 57.5],
    [-3.0, 57.7],
    [-4.0, 57.6],
    [-3.9, 57.9],
    [-3.1, 58.6],
    [-5.0, 58.6],
    [-5.2, 58.0],
    [-5.6, 57.4],
    [-5.8, 57.0],
    [-5.7, 56.3],
    [-5.6, 55.8],
    [-4.8, 55.9],
    [-4.9, 55.5],
    [-5.1, 55.0],
    [-4.9, 54.65],
    [-3.5, 54.9],
    [-3.6, 54.5],
    [-2.9, 54.1],
    [-3.0, 53.6],
    [-3.1, 53.3],
    [-4.5, 53.4],
    [-4.7, 52.8],
    [-4.1, 52.5],
    [-4.1, 52.1],
    [-5.2, 51.9],
    [-4.3, 51.7],
    [-3.2, 51.45],
    [-2.7, 51.55],
    [-3.2, 51.2],
    [-4.7, 51.0],
    [-5.0, 50.4],
];

const IRELAND: Point[] = [
    [-6.0, 52.2],
    [-6.1, 53.3],
    [-5.7, 54.5],
    [-6.2, 55.2],
    [-7.3, 55.4],
    [-8.5, 54.9],
    [-8.5, 54.3],
    [-10.0, 53.8],
    [-9.8, 53.0],
    [-10.4, 52.1],
    [-9.7, 51.5],
    [-8.0, 51.8],
    [-6.4, 52.2],
];

const SHETLAND: Point[] = [
    [-1.35, 59.85],
    [-1.25, 60.2],
    [-1.15, 60.6],
    [-0.85, 60.4],
    [-1.1, 60.0],
];

const project = ([lon, lat]: Point) => ({
    x: ((lon - BOUNDS.west) * X_SCALE) / WIDTH,
    y: (BOUNDS.north - lat) / HEIGHT,
});

const path = (points: Point[]) =>
    points
        .map((p, i) => {
            const { x, y } = project(p);
            return `${i ? 'L' : 'M'}${(x * WIDTH).toFixed(3)} ${(y * HEIGHT).toFixed(3)}`;
        })
        .join('') + 'Z';

export const isOnMap = (s: Station) =>
    s.longitude >= BOUNDS.west &&
    s.longitude <= BOUNDS.east &&
    s.latitude >= BOUNDS.south &&
    s.latitude <= BOUNDS.north;

interface StationMapProps {
    networks: Network[];
    liveId: string;
    selectedId?: string;
    onSelect: (station: Station, network: Network) => void;
}

export default function StationMap({
    networks,
    liveId,
    selectedId,
    onSelect,
}: StationMapProps) {
    const markers = networks.flatMap((network) =>
        network.stations.filter(isOnMap).map((station) => ({
            station,
            network,
            ...project([station.longitude, station.latitude]),
        })),
    );
    // Draw ended stations first so active ones sit on top and stay tappable.
    markers.sort((a, b) => Number(a.station.active) - Number(b.station.active));

    return (
        <figure className="flex flex-col gap-2">
            <div
                className="bg-surface relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl"
                style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
            >
                <svg
                    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                    className="absolute inset-0 size-full"
                    aria-hidden="true"
                >
                    {[GREAT_BRITAIN, IRELAND, SHETLAND].map((shape, i) => (
                        <path
                            key={i}
                            d={path(shape)}
                            className="fill-fill stroke-separator"
                            strokeWidth={0.04}
                            strokeLinejoin="round"
                        />
                    ))}
                </svg>
                <ul className="absolute inset-0">
                    {markers.map(({ station, network, x, y }) => {
                        const live = station.id === liveId;
                        const selected = station.id === selectedId;
                        return (
                            <li
                                key={station.id}
                                className="absolute"
                                style={{
                                    left: `${x * 100}%`,
                                    top: `${y * 100}%`,
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={() => onSelect(station, network)}
                                    aria-label={`${station.name}${live ? ', live station' : ''}${station.active ? '' : ', no longer recording'}`}
                                    className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                                >
                                    <span
                                        className={[
                                            'block rounded-full border-2',
                                            live ? 'size-4' : 'size-3',
                                            station.active
                                                ? 'bg-tint-fill border-surface'
                                                : 'bg-surface border-label-3',
                                            selected || live
                                                ? 'ring-tint ring-2 ring-offset-1'
                                                : '',
                                        ].join(' ')}
                                    />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
            <figcaption className="text-footnote text-label-2 flex flex-wrap items-center gap-x-4 gap-y-1 px-1">
                <span className="flex items-center gap-1.5">
                    <span className="bg-tint-fill size-2.5 rounded-full" />{' '}
                    Recording
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="border-label-3 size-2.5 rounded-full border-2" />{' '}
                    Ended
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="bg-tint-fill ring-tint size-2.5 rounded-full ring-2 ring-offset-1" />{' '}
                    Live status
                </span>
                <span className="text-label-3">Outline is simplified.</span>
            </figcaption>
        </figure>
    );
}
