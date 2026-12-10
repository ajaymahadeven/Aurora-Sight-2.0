import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata({
    title: 'AuroraWatch magnetometer stations across the UK',
    description:
        'A map and list of the magnetometer stations behind the UK aurora alerts, and which ones are recording now.',
    path: '/stations',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
