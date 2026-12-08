'use client';

import { useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

import { useElementWidth } from '@/hooks/useElementWidth';
import { getLevel } from '@/lib/aurora/levels';
import { clockTime, dayAndTime } from '@/lib/aurora/time';
import type {
    ActivityReading,
    ThresholdTypes,
} from '@/types/interfaces/siteActivityData';

const HEIGHT = 220;
const PAD = { top: 12, right: 8, bottom: 26, left: 40 };
const Y_STEPS = [60, 100, 150, 200, 300, 400, 600, 1000];

function statusVar(color: string) {
    return `var(--status-${color}, var(--fill-strong))`;
}

interface ActivityChartProps {
    readings: ActivityReading[];
    thresholds: ThresholdTypes[];
}

/**
 * Hourly bar chart coloured by status, with threshold lines.
 * Touch or hover to read a bar; arrow keys move through the hours.
 */
export default function ActivityChart({
    readings,
    thresholds,
}: ActivityChartProps) {
    const [ref, width] = useElementWidth<HTMLDivElement>();
    const [picked, setPicked] = useState<number | null>(null);

    const n = readings.length;
    const active = Math.min(picked ?? n - 1, n - 1);
    const reading = readings[active];

    const peak = Math.max(...readings.map((r) => r.value), 0);
    const yMax = Y_STEPS.find((s) => s >= peak * 1.2) ?? Math.ceil(peak * 1.2);

    const innerW = Math.max(width - PAD.left - PAD.right, 0);
    const innerH = HEIGHT - PAD.top - PAD.bottom;
    const slot = n > 0 ? innerW / n : 0;
    const barW = Math.max(slot - Math.min(2, slot * 0.2), 1);
    const y = (v: number) => PAD.top + innerH - (v / yMax) * innerH;

    // Show a time label roughly every 64px
    const every = Math.max(1, Math.ceil(64 / Math.max(slot, 1)));

    function indexAt(clientX: number, el: SVGSVGElement) {
        const x = clientX - el.getBoundingClientRect().left - PAD.left;
        return Math.min(n - 1, Math.max(0, Math.floor(x / slot)));
    }

    function onPointer(e: PointerEvent<SVGSVGElement>) {
        if (slot > 0) setPicked(indexAt(e.clientX, e.currentTarget));
    }

    function onKey(e: KeyboardEvent<HTMLDivElement>) {
        const step: Record<string, number> = {
            ArrowLeft: -1,
            ArrowRight: 1,
        };
        if (e.key === 'Home') setPicked(0);
        else if (e.key === 'End') setPicked(n - 1);
        else if (step[e.key]) {
            e.preventDefault();
            setPicked(Math.min(n - 1, Math.max(0, active + step[e.key]!)));
        }
    }

    if (!reading) return null;
    const level = getLevel(reading.color);

    return (
        <div className="flex flex-col gap-3">
            <div
                aria-live="polite"
                className="flex items-baseline justify-between gap-3"
            >
                <p className="text-title-2">
                    {reading.value.toFixed(1)}{' '}
                    <span className="text-callout text-label-2 font-normal">
                        nT
                    </span>
                </p>
                <p className="text-subhead text-label-2 text-right">
                    {dayAndTime(reading.datetime)}
                    {level && ` · ${level.name}`}
                </p>
            </div>

            <div
                ref={ref}
                tabIndex={0}
                role="group"
                aria-label="Activity chart. Use the left and right arrow keys to move between hours."
                onKeyDown={onKey}
                className="rounded-lg"
            >
                {width > 0 && (
                    <svg
                        width={width}
                        height={HEIGHT}
                        role="presentation"
                        className="touch-pan-y select-none"
                        onPointerDown={onPointer}
                        onPointerMove={onPointer}
                    >
                        {/* y axis */}
                        {[0, yMax / 2, yMax].map((t) => (
                            <g key={t}>
                                <line
                                    x1={PAD.left}
                                    x2={width - PAD.right}
                                    y1={y(t)}
                                    y2={y(t)}
                                    stroke="var(--separator)"
                                    strokeWidth={1}
                                />
                                <text
                                    x={PAD.left - 6}
                                    y={y(t)}
                                    textAnchor="end"
                                    dominantBaseline="middle"
                                    fontSize={11}
                                    fill="var(--label-2)"
                                >
                                    {Math.round(t)}
                                </text>
                            </g>
                        ))}

                        {/* status thresholds */}
                        {thresholds
                            .filter((t) => t.value > 0 && t.value <= yMax)
                            .map((t) => (
                                <g key={t.color}>
                                    <line
                                        x1={PAD.left}
                                        x2={width - PAD.right}
                                        y1={y(t.value)}
                                        y2={y(t.value)}
                                        stroke={statusVar(t.color)}
                                        strokeWidth={1.5}
                                        strokeDasharray="4 4"
                                    />
                                    <text
                                        x={width - PAD.right - 2}
                                        y={y(t.value) - 4}
                                        textAnchor="end"
                                        fontSize={11}
                                        fontWeight={600}
                                        fill="var(--label-2)"
                                    >
                                        {getLevel(t.color)?.name ?? t.color}{' '}
                                        from {t.value} nT
                                    </text>
                                </g>
                            ))}

                        {/* bars */}
                        {readings.map((r, i) => (
                            <g key={r.datetime}>
                                <rect
                                    x={PAD.left + i * slot + (slot - barW) / 2}
                                    y={y(r.value)}
                                    width={barW}
                                    height={Math.max(
                                        PAD.top + innerH - y(r.value),
                                        1,
                                    )}
                                    rx={Math.min(3, barW / 2)}
                                    fill={statusVar(r.color)}
                                    opacity={i === active ? 1 : 0.55}
                                />
                                {i % every === 0 && (
                                    <text
                                        x={PAD.left + i * slot + slot / 2}
                                        y={HEIGHT - 8}
                                        textAnchor="middle"
                                        fontSize={11}
                                        fill="var(--label-2)"
                                    >
                                        {clockTime(r.datetime)}
                                    </text>
                                )}
                            </g>
                        ))}

                        {/* selection marker */}
                        <line
                            x1={PAD.left + active * slot + slot / 2}
                            x2={PAD.left + active * slot + slot / 2}
                            y1={PAD.top}
                            y2={PAD.top + innerH}
                            stroke="var(--label)"
                            strokeWidth={1}
                            opacity={0.5}
                        />
                    </svg>
                )}
            </div>
        </div>
    );
}
