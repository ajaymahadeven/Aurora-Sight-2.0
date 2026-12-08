import type { MetadataRoute } from 'next';

import { siteConfig } from '@/data/site/site';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/design', '/offline'],
            },
        ],
        sitemap: `${siteConfig.url}/sitemap.xml`,
    };
}
