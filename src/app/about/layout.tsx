import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata({
    title: 'About Aurora Sight and its data',
    description:
        'Where the aurora data comes from (AuroraWatch UK, Lancaster University), how fresh it is, and how your location is handled.',
    path: '/about',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
