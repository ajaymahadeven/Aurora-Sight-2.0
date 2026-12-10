import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import '@/app/globals.css';
import JsonLd from '@/components/seo/JsonLd';
import AppShell from '@/components/shell/AppShell';
import { author } from '@/data/site/author';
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
    title: {
        default: siteConfig.seoTitle,
        template: `%s · ${siteConfig.title}`,
    },
    applicationName: siteConfig.title,
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: [{ name: author.name, url: author.links.website }],
    creator: siteConfig.creator,
    publisher: author.name,
    category: 'weather',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    alternates: { canonical: '/' },
    openGraph: {
        type: 'website',
        locale: 'en_GB',
        url: '/',
        siteName: siteConfig.title,
        title: siteConfig.seoTitle,
        description: siteConfig.description,
    },
    twitter: {
        card: 'summary_large_image',
        title: siteConfig.seoTitle,
        description: siteConfig.description,
    },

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

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': `${siteConfig.url}/#website`,
            url: siteConfig.url,
            name: siteConfig.title,
            description: siteConfig.description,
            inLanguage: 'en-GB',
            publisher: { '@id': `${siteConfig.url}/#author` },
        },
        {
            '@type': 'WebApplication',
            '@id': `${siteConfig.url}/#app`,
            name: siteConfig.title,
            url: siteConfig.url,
            description: siteConfig.description,
            applicationCategory: 'WeatherApplication',
            operatingSystem: 'Any',
            browserRequirements: 'Requires JavaScript',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
            audience: { '@type': 'Audience', geographicArea: 'United Kingdom' },
            author: { '@id': `${siteConfig.url}/#author` },
        },
        {
            '@type': 'Person',
            '@id': `${siteConfig.url}/#author`,
            name: author.name,
            url: author.links.website,
            sameAs: [author.links.github, author.links.linkedin],
        },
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
                <JsonLd data={jsonLd} />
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
