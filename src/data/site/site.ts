// Set NEXT_PUBLIC_SITE_URL in production so canonical links, the sitemap and
// link previews use the real address.
const url = (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aurora-sight.vercel.app'
).replace(/\/+$/, '');

export const siteConfig = {
    title: 'Aurora Sight 2.0',
    url,
    /** Default page title: the words people actually search for. */
    seoTitle: 'Aurora Sight: UK aurora alert and northern lights tonight',
    description:
        'Can you see the aurora tonight? Live UK aurora alert level from AuroraWatch UK in plain English, with darkness, moon and cloud for your area, and a guide to seeing the northern lights.',
    links: {
        github: 'https://github.com/ajaymahadeven/Aurora-Sight-2.0',
    },
    keywords: [
        'aurora',
        'aurora UK',
        'aurora tonight',
        'northern lights UK',
        'northern lights tonight',
        'aurora alert',
        'aurora forecast UK',
        'AuroraWatch UK',
        'can I see the aurora tonight',
        'geomagnetic activity',
    ],
    creator: 'ajaymahadeven - https://github.com/ajaymahadeven',
};

export type SiteConfig = typeof siteConfig;
