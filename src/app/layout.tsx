import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import '@/app/globals.css';
import AppShell from '@/components/shell/AppShell';
import { siteConfig } from '@/data/site/site';
import { Providers } from '@/providers/providers';
import { SETTINGS_BOOT_SCRIPT } from '@/providers/settings-provider';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: siteConfig.title,
    applicationName: siteConfig.title,

    description: siteConfig.description,
    keywords: siteConfig.keywords,

    creator: siteConfig.creator,

    openGraph: {
        type: 'website',
        siteName: siteConfig.title,
        title: siteConfig.title,
        description:
            'Can you see the aurora from the UK tonight? The current alert level in plain English.',
    },
    twitter: { card: 'summary_large_image' },

    icons: {
        icon: [
            { url: '/favicons/favicon-32x32.png', sizes: '32x32' },
            { url: '/favicons/favicon-16x16.png', sizes: '16x16' },
        ],
        apple: '/favicons/apple-touch-icon.png',
    },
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
            <head>
                <script
                    dangerouslySetInnerHTML={{ __html: SETTINGS_BOOT_SCRIPT }}
                />
            </head>
            <body>
                <Providers>
                    <AppShell>{children}</AppShell>
                </Providers>
            </body>
        </html>
    );
}
