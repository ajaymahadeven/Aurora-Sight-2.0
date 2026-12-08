import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import DevelopmentBanner from '@/components/banners/banner/Banner';
import DesktopNav from '@/components/navbars/desktop/DesktopNav';
import MobileNav from '@/components/navbars/mobile/MobileNav';
import { siteConfig } from '@/data/site/site';
import { Providers } from '@/providers/providers';

import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

export const metadata: Metadata = {
    title: siteConfig.title,
    applicationName: siteConfig.title,

    description: siteConfig.description,
    keywords: siteConfig.keywords,

    creator: siteConfig.creator,

    icons: {
        icon: [
            { url: '/favicons/favicon-32x32.png', sizes: '32x32' },
            { url: '/favicons/favicon-16x16.png', sizes: '16x16' },
        ],
        apple: '/favicons/apple-touch-icon.png',
    },
    manifest: '/favicons/site.webmanifest',
    appleWebApp: { capable: true, title: siteConfig.title },
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    // Draw under the notch and home indicator; content pads with safe-area insets
    viewportFit: 'cover',
    colorScheme: 'light dark',
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#f2f2f7' },
        { media: '(prefers-color-scheme: dark)', color: '#000000' },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={inter.variable}
            suppressHydrationWarning={true}
        >
            <body>
                <Providers>
                    <DevelopmentBanner />
                    <DesktopNav />
                    <MobileNav />
                    {children}
                </Providers>
            </body>
        </html>
    );
}
