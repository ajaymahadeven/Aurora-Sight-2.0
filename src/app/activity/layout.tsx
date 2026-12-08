import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata({
    title: 'Aurora activity chart: last 24 hours',
    description:
        'See how geomagnetic activity has changed over the last day, with the UK aurora alert thresholds marked, to judge whether an aurora is building.',
    path: '/activity',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
