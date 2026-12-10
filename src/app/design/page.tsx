import { notFound } from 'next/navigation';

import { Info, MapPin } from 'lucide-react';

import DesignSheetDemo from '@/app/design/SheetDemo';
import PageHeader from '@/components/shell/PageHeader';
import ThemeToggle from '@/components/theme-toggle/ThemeToggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { ListRow, ListSection } from '@/components/ui/list';
import { Skeleton } from '@/components/ui/skeleton';

/** Development-only gallery of every token and primitive. 404s in production. */
export default function DesignPage() {
    if (process.env.NODE_ENV === 'production') notFound();

    const surfaces = [
        ['bg-background', 'background'],
        ['bg-card', 'surface'],
        ['bg-fill', 'fill'],
        ['bg-fill-strong', 'fill-strong'],
        ['bg-tint-fill', 'tint'],
    ] as const;

    const status = [
        ['bg-status-green', 'Green'],
        ['bg-status-yellow', 'Yellow'],
        ['bg-status-amber', 'Amber'],
        ['bg-status-red', 'Red'],
    ] as const;

    const soft = [
        'bg-status-green-soft',
        'bg-status-yellow-soft',
        'bg-status-amber-soft',
        'bg-status-red-soft',
    ];

    const type = [
        ['text-large-title', 'Large Title'],
        ['text-title-1', 'Title 1'],
        ['text-title-2', 'Title 2'],
        ['text-title-3', 'Title 3'],
        ['text-headline', 'Headline'],
        ['text-body', 'Body'],
        ['text-callout', 'Callout'],
        ['text-subhead', 'Subhead'],
        ['text-footnote', 'Footnote'],
        ['text-caption', 'Caption'],
    ] as const;

    return (
        <>
            <PageHeader
                title="Design"
                subtitle="Tokens and primitives, in the current appearance"
            />
            <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 pb-10">
                <section className="flex flex-col gap-2">
                    <h2 className="text-title-3">Appearance</h2>
                    <ThemeToggle />
                </section>

                <section className="flex flex-col gap-3">
                    <h2 className="text-title-3">Surfaces</h2>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                        {surfaces.map(([cls, name]) => (
                            <div key={name} className="flex flex-col gap-1">
                                <div
                                    className={`${cls} border-separator h-14 rounded-lg border`}
                                />
                                <span className="text-caption text-label-2">
                                    {name}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="flex flex-col gap-3">
                    <h2 className="text-title-3">Aurora status</h2>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {status.map(([cls, name]) => (
                            <div
                                key={name}
                                className={`${cls} text-on-status text-headline flex h-16 items-center justify-center rounded-xl`}
                            >
                                {name}
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {soft.map((cls) => (
                            <div
                                key={cls}
                                className={`${cls} h-10 rounded-lg`}
                            />
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Badge variant="green">No activity</Badge>
                        <Badge variant="yellow">Minor</Badge>
                        <Badge variant="amber">Possible aurora</Badge>
                        <Badge variant="red">Aurora likely</Badge>
                    </div>
                </section>

                <section className="flex flex-col gap-2">
                    <h2 className="text-title-3">Type ramp</h2>
                    {type.map(([cls, name]) => (
                        <p key={name} className={cls}>
                            {name}
                        </p>
                    ))}
                    <p className="text-label-2">Secondary label</p>
                    <p className="text-label-3">Tertiary label</p>
                </section>

                <section className="flex flex-col gap-3">
                    <h2 className="text-title-3">Buttons</h2>
                    <div className="flex flex-wrap gap-2">
                        <Button>Filled</Button>
                        <Button variant="tinted">Tinted</Button>
                        <Button variant="secondary">Gray</Button>
                        <Button variant="ghost">Plain</Button>
                        <Button variant="outline">Outline</Button>
                        <Button variant="destructive">Destructive</Button>
                        <Button disabled>Disabled</Button>
                    </div>
                </section>

                <section className="flex flex-col gap-3">
                    <h2 className="text-title-3">Card</h2>
                    <Card>
                        <CardHeader>
                            <CardTitle>Status</CardTitle>
                            <CardDescription>
                                Minor geomagnetic activity
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-4 w-2/3" />
                        </CardContent>
                    </Card>
                </section>

                <ListSection header="Grouped list" footer="Rows are 44px tall.">
                    <ListRow
                        icon={<Info className="size-5" />}
                        title="Status descriptions"
                        href="/status-description"
                    />
                    <ListRow
                        icon={<MapPin className="size-5" />}
                        title="Sites"
                        detail="12"
                        href="/sites"
                    />
                    <ListRow title="Last updated" detail="2 min ago" />
                </ListSection>

                <section className="flex flex-col gap-3">
                    <h2 className="text-title-3">Sheet</h2>
                    <DesignSheetDemo />
                </section>
            </div>
        </>
    );
}
