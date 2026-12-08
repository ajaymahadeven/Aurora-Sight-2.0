import type { MetadataRoute } from 'next';

import { siteConfig } from '@/data/site/site';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: siteConfig.title,
        short_name: 'Aurora Sight',
        description:
            'Can you see the aurora from the UK tonight? The current AuroraWatch alert level in plain English.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#000000',
        theme_color: '#000000',
        categories: ['weather', 'utilities'],
        icons: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            {
                src: '/icons/maskable-512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable',
            },
        ],
        shortcuts: [
            { name: 'Tonight', url: '/' },
            { name: 'Activity', url: '/activity' },
        ],
    };
}
