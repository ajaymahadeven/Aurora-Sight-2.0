import type { Metadata } from 'next';

import { Info } from 'lucide-react';

import SettingsList from '@/components/settings/SettingsList';
import PageHeader from '@/components/shell/PageHeader';
import { ListRow, ListSection } from '@/components/ui/list';

export const metadata: Metadata = {
    title: 'Settings',
    robots: { index: false, follow: true },
};

export default function SettingsPage() {
    return (
        <>
            <PageHeader title="Settings" subtitle="Make the app comfortable" />
            <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 pb-8">
                <SettingsList />
                <ListSection>
                    <ListRow
                        icon={<Info className="size-5" />}
                        title="About Aurora Sight"
                        href="/about"
                    />
                </ListSection>
            </div>
        </>
    );
}
