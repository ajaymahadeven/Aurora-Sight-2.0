/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation.
 */
import './src/env.js';

/** @type {import('next').NextConfig} */
const nextConfig = {
    // The first version of the app used different routes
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
                destination: '/guide/about',
                permanent: true,
            },
            {
                source: '/api-status',
                destination: '/guide/about',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
