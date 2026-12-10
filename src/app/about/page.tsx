'use client';

import { ExternalLink } from 'lucide-react';

import { STATUS_STYLES } from '@/components/aurora/status-styles';
import AuthorLinks from '@/components/credit/AuthorLinks';
import PageHeader from '@/components/shell/PageHeader';
import { ListRow, ListSection } from '@/components/ui/list';
import { ABOUT } from '@/data/guide/content';
import { author } from '@/data/site/author';
import { LIVE_STATION } from '@/data/site/station';
import { useStatus } from '@/hooks/useAurora';
import { isStale, timeAgo } from '@/lib/aurora/time';

function useHealth() {
    const { data, isError, isPending } = useStatus();
    if (isPending) return { label: 'Checking', dot: 'bg-fill-strong' };
    if (!data && isError)
        return { label: 'Unavailable', dot: STATUS_STYLES.red.dot };
    if (data && isStale(data.datetime))
        return { label: 'Delayed', dot: STATUS_STYLES.amber.dot, data };
    return { label: 'Working', dot: STATUS_STYLES.green.dot, data };
}

function DataHealth() {
    const { label, dot } = useHealth();
    return (
        <ListRow
            title="AuroraWatch connection"
            detail={
                <span className="flex items-center gap-2">
                    <span
                        aria-hidden="true"
                        className={`${dot} size-2.5 rounded-full`}
                    />
                    {label}
                </span>
            }
        />
    );
}

function DataFooter() {
    const { data } = useStatus();
    return data
        ? `AuroraWatch last updated ${timeAgo(data.datetime)}.`
        : undefined;
}

export default function AboutPage() {
    return (
        <>
            <PageHeader
                title="About"
                subtitle="Where the data comes from, and who made this"
            />
            <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 pb-8">
                <ListSection header="Data" footer={<DataFooter />}>
                    <DataHealth />
                    <ListRow
                        title="Live station"
                        detail={`${LIVE_STATION.name}, ${LIVE_STATION.area}`}
                    />
                </ListSection>

                <section className="flex flex-col gap-1.5">
                    <h2 className="text-footnote text-label-2 px-4 font-medium uppercase">
                        Built by {author.name}
                    </h2>
                    <AuthorLinks />
                </section>

                <section className="flex flex-col gap-3 px-1">
                    <h2 className="text-footnote text-label-2 px-3 font-medium uppercase">
                        Location and privacy
                    </h2>
                    {ABOUT.locationPrivacy.map((text) => (
                        <p key={text} className="text-callout text-label-2">
                            {text}
                        </p>
                    ))}
                </section>

                <section className="flex flex-col gap-3 px-1">
                    <h2 className="text-footnote text-label-2 px-3 font-medium uppercase">
                        Credits
                    </h2>
                    <p className="text-callout text-label-2">
                        {ABOUT.attribution}
                    </p>
                    <div className="flex flex-col">
                        <a
                            href={ABOUT.auroraWatchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-tint text-body flex min-h-11 items-center gap-2 font-medium"
                        >
                            AuroraWatch UK
                            <ExternalLink
                                className="size-4"
                                aria-hidden="true"
                            />
                        </a>
                        <a
                            href={ABOUT.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-tint text-body flex min-h-11 items-center gap-2 font-medium"
                        >
                            Source code
                            <ExternalLink
                                className="size-4"
                                aria-hidden="true"
                            />
                        </a>
                    </div>
                </section>
            </div>
        </>
    );
}
