import type { Metadata } from 'next';

interface PageMetadata {
    title: string;
    description: string;
    /** Path from the site root, for example `/guide`. */
    path: string;
}

/** Title, description, canonical link and share tags for one page. */
export function pageMetadata({
    title,
    description,
    path,
}: PageMetadata): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { title, description, url: path },
        twitter: { title, description },
    };
}
