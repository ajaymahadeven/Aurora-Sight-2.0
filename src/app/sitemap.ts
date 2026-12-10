import type { MetadataRoute } from 'next';

import { siteConfig } from '@/data/site/site';

const ROUTES: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
}[] = [
    { path: '', changeFrequency: 'hourly', priority: 1 },
    { path: '/guide', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/activity', changeFrequency: 'hourly', priority: 0.7 },
    { path: '/stations', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/about', changeFrequency: 'yearly', priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return ROUTES.map(({ path, changeFrequency, priority }) => ({
        url: `${siteConfig.url}${path}`,
        lastModified,
        changeFrequency,
        priority,
    }));
}
