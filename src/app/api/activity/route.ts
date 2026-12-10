import { AURORAWATCH, REVALIDATE } from '@/config/api';
import { parseSiteActivity } from '@/lib/aurorawatch/parsers';
import { proxyRoute } from '@/lib/aurorawatch/route';

export const GET = proxyRoute(
    AURORAWATCH.siteActivity,
    REVALIDATE.live,
    parseSiteActivity,
);
