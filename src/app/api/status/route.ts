import { AURORAWATCH, REVALIDATE } from '@/config/api';
import { parseCurrentStatus } from '@/lib/aurorawatch/parsers';
import { proxyRoute } from '@/lib/aurorawatch/route';

export const GET = proxyRoute(
    AURORAWATCH.currentStatus,
    REVALIDATE.live,
    parseCurrentStatus,
);
