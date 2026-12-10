import { ImageResponse } from 'next/og';

import { AURORAWATCH, REVALIDATE } from '@/config/api';
import { LIVE_STATION } from '@/data/site/station';
import { getLevel } from '@/lib/aurora/levels';
import type { StatusId } from '@/lib/aurora/levels';
import { fetchXml } from '@/lib/aurorawatch/fetchXml';
import { parseCurrentStatus } from '@/lib/aurorawatch/parsers';

export const alt = 'The current aurora alert level for the UK';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
// Social crawlers cache these, so keep it modest
export const revalidate = 300;

// Image generation cannot read CSS variables, so the status fills live here
const FILL: Record<StatusId, string> = {
    green: '#34c759',
    yellow: '#ffcc00',
    amber: '#ff9500',
    red: '#ff3b30',
};

async function loadStatus() {
    try {
        const status = await parseCurrentStatus(
            await fetchXml(AURORAWATCH.currentStatus, REVALIDATE.live),
        );
        const level = getLevel(status.status_id);
        return level ? { level, updated: status.datetime } : undefined;
    } catch {
        return undefined;
    }
}

function londonTime(iso: string) {
    const date = new Date(iso.replace(/([+-]\d{2})(\d{2})$/, '$1:$2'));
    return date.toLocaleTimeString('en-GB', {
        timeZone: 'Europe/London',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export default async function Image() {
    const status = await loadStatus();

    return new ImageResponse(
        <div
            style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 72,
                background:
                    'linear-gradient(160deg, #0b1220 0%, #10243a 60%, #0f3d3a 100%)',
                color: '#ffffff',
                fontFamily: 'sans-serif',
            }}
        >
            <div style={{ display: 'flex', fontSize: 36, opacity: 0.85 }}>
                Aurora Sight
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {status && (
                    <div
                        style={{
                            display: 'flex',
                            alignSelf: 'flex-start',
                            padding: '14px 32px',
                            borderRadius: 999,
                            fontSize: 40,
                            fontWeight: 700,
                            color: '#000000',
                            background: FILL[status.level.id],
                        }}
                    >
                        {status.level.name}
                    </div>
                )}
                <div
                    style={{
                        display: 'flex',
                        fontSize: 84,
                        fontWeight: 700,
                        lineHeight: 1.05,
                    }}
                >
                    {status
                        ? status.level.headline
                        : 'Can you see the aurora from the UK tonight?'}
                </div>
            </div>

            <div style={{ display: 'flex', fontSize: 30, opacity: 0.75 }}>
                {status
                    ? `AuroraWatch UK · ${LIVE_STATION.name}, ${LIVE_STATION.area} · ${londonTime(status.updated)}`
                    : 'Live alerts from AuroraWatch UK'}
            </div>
        </div>,
        size,
    );
}
