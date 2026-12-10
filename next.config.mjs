/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation.
 */
import './src/env.js';

/** @type {import('next').NextConfig} */
const nextConfig = {
    // The first version of the app used different routes
    // The service worker must never be cached, so updates reach users promptly
    async headers() {
        return [
            {
                source: '/sw.js',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'no-cache, no-store, must-revalidate',
                    },
                    { key: 'Service-Worker-Allowed', value: '/' },
                ],
            },
        ];
    },

    async redirects() {
        return [
            { source: '/graphs', destination: '/activity', permanent: true },
            {
                source: '/graphs/activity-plot',
                destination: '/activity',
                permanent: true,
            },
            { source: '/sites', destination: '/stations', permanent: true },
            {
                source: '/status-description',
                destination: '/guide',
                permanent: true,
            },
            { source: '/more', destination: '/guide', permanent: true },
            {
                source: '/acknowledgements',
                destination: '/about',
                permanent: true,
            },
            {
                source: '/api-status',
                destination: '/about',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
