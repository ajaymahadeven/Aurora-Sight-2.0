import type { Metadata } from 'next';

import JsonLd from '@/components/seo/JsonLd';
import PageHeader from '@/components/shell/PageHeader';
import { Badge } from '@/components/ui/badge';
import { ListSection } from '@/components/ui/list';
import { FAQ, GLOSSARY, HOW_TO_SEE } from '@/data/guide/content';
import { LEVELS, STATUS_ORDER } from '@/lib/aurora/levels';
import { pageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = pageMetadata({
    title: 'How to see the northern lights in the UK',
    description:
        'A plain guide to seeing the aurora from the UK: what the alert levels mean, when and where to look, and answers to common questions.',
    path: '/guide',
});

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
};

function Disclosure({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <details className="group">
            <summary className="text-body flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 font-medium [&::-webkit-details-marker]:hidden">
                {title}
                <span
                    aria-hidden="true"
                    className="text-label-3 transition-transform group-open:rotate-90"
                >
                    ›
                </span>
            </summary>
            <div className="text-callout text-label-2 px-4 pb-4">
                {children}
            </div>
        </details>
    );
}

export default function GuidePage() {
    return (
        <>
            <JsonLd data={faqJsonLd} />
            <PageHeader
                title="Guide"
                subtitle="Understand the alerts and plan your night"
            />
            <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 pb-8">
                <ListSection
                    header="What the colours mean"
                    footer="Descriptions are AuroraWatch UK's own wording."
                >
                    {STATUS_ORDER.map((id) => {
                        const level = LEVELS[id];
                        return (
                            <li key={id} className="flex flex-col gap-2 p-4">
                                <div className="flex flex-wrap items-center gap-2">
                                    <Badge variant={id}>{level.name}</Badge>
                                    <span className="text-body font-medium">
                                        {level.official.description}
                                    </span>
                                </div>
                                <p className="text-callout text-label-2">
                                    {level.official.meaning}
                                </p>
                            </li>
                        );
                    })}
                </ListSection>

                <section className="flex flex-col gap-1.5">
                    <h2 className="text-footnote text-label-2 px-4 font-medium uppercase">
                        How to see the aurora
                    </h2>
                    <ol className="bg-card divide-separator divide-y overflow-hidden rounded-xl">
                        {HOW_TO_SEE.map((step, i) => (
                            <li key={step.title} className="flex gap-3 p-4">
                                <span
                                    aria-hidden="true"
                                    className="bg-tint/15 text-tint text-subhead flex size-7 shrink-0 items-center justify-center rounded-full font-semibold"
                                >
                                    {i + 1}
                                </span>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-body font-semibold">
                                        {step.title}
                                    </h3>
                                    <p className="text-callout text-label-2">
                                        {step.body}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="flex flex-col gap-1.5">
                    <h2 className="text-footnote text-label-2 px-4 font-medium uppercase">
                        Words explained
                    </h2>
                    <div className="bg-card divide-separator divide-y overflow-hidden rounded-xl">
                        {GLOSSARY.map((item) => (
                            <Disclosure key={item.term} title={item.term}>
                                {item.meaning}
                            </Disclosure>
                        ))}
                    </div>
                </section>

                <section className="flex flex-col gap-1.5">
                    <h2 className="text-footnote text-label-2 px-4 font-medium uppercase">
                        Common questions
                    </h2>
                    <div className="bg-card divide-separator divide-y overflow-hidden rounded-xl">
                        {FAQ.map((item) => (
                            <Disclosure
                                key={item.question}
                                title={item.question}
                            >
                                {item.answer}
                            </Disclosure>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}
