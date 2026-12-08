'use client';

import { RefreshCw } from 'lucide-react';

import ActivityStrip from '@/components/aurora/ActivityStrip';
import FreshnessNote from '@/components/aurora/FreshnessNote';
import LoadError from '@/components/aurora/LoadError';
import RegionList from '@/components/aurora/RegionList';
import ShareButton from '@/components/aurora/ShareButton';
import VerdictCard from '@/components/aurora/VerdictCard';
import PageHeader from '@/components/shell/PageHeader';
import ConditionsCard from '@/components/sky/ConditionsCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useActivity, useStatus } from '@/hooks/useAurora';
import { getLevel } from '@/lib/aurora/levels';
import { isStale } from '@/lib/aurora/time';

function TonightSkeleton() {
    return (
        <div
            aria-busy="true"
            aria-label="Loading"
            className="flex flex-col gap-6"
        >
            <Skeleton className="h-64 rounded-2xl" />
            <Skeleton className="h-52 rounded-xl" />
        </div>
    );
}

export default function TonightPage() {
    const status = useStatus();
    const activity = useActivity();

    const level = status.data ? getLevel(status.data.status_id) : undefined;
    const refreshing = status.isFetching || activity.isFetching;

    function refresh() {
        void status.refetch();
        void activity.refetch();
    }

    return (
        <>
            <PageHeader
                title="Tonight"
                subtitle="Can you see the aurora from the UK?"
                action={
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={refresh}
                        aria-label="Refresh"
                    >
                        <RefreshCw
                            className={refreshing ? 'animate-spin' : ''}
                        />
                    </Button>
                }
            />

            <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pb-8">
                {status.isPending ? (
                    <TonightSkeleton />
                ) : status.isError && !status.data ? (
                    <LoadError onRetry={refresh} what="tonight's status" />
                ) : level && status.data ? (
                    <>
                        <VerdictCard
                            level={level}
                            stale={isStale(status.data.datetime)}
                        />
                        <FreshnessNote updated={status.data.datetime} />
                        <ShareButton level={level} />
                        <ConditionsCard />
                        <RegionList level={level} />
                        {activity.data && (
                            <ActivityStrip
                                readings={activity.data.graphData.slice(-24)}
                            />
                        )}
                    </>
                ) : (
                    <LoadError onRetry={refresh} what="tonight's status" />
                )}
            </div>
        </>
    );
}
