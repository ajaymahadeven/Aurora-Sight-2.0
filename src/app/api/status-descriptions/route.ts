import { AURORAWATCH, REVALIDATE } from '@/config/api';
import { STATUS_DESCRIPTIONS } from '@/data/status-descriptions/status-descriptions';
import { parseStatusDescriptions } from '@/lib/aurorawatch/parsers';
import { proxyRoute } from '@/lib/aurorawatch/route';
import type { StatusDescription } from '@/types/interfaces/statusDescriptions';

/** Bundled copy of the 0.3.0 descriptions, used when upstream is down. */
const localDescriptions = (): StatusDescription[] =>
    Object.entries(STATUS_DESCRIPTIONS).map(([id, status]) => ({
        id,
        ...status,
    }));

export const GET = proxyRoute(
    AURORAWATCH.statusDescriptions,
    REVALIDATE.static,
    parseStatusDescriptions,
    localDescriptions,
);
