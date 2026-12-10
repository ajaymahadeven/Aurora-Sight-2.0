'use client';

import { useId } from 'react';

import InstallCard from '@/components/settings/InstallCard';
import ThemeToggle from '@/components/theme-toggle/ThemeToggle';
import { ListSection } from '@/components/ui/list';
import { Switch } from '@/components/ui/switch';
import { useSettings } from '@/providers/settings-provider';
import type { Settings } from '@/providers/settings-provider';

function ToggleRow({
    title,
    description,
    checked,
    onChange,
}: {
    title: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
}) {
    const id = useId();
    return (
        <li className="flex min-h-11 items-center gap-4 px-4 py-3">
            <div className="flex-1">
                <p id={`${id}-t`} className="text-body">
                    {title}
                </p>
                <p id={`${id}-d`} className="text-footnote text-label-2">
                    {description}
                </p>
            </div>
            <Switch
                checked={checked}
                onCheckedChange={onChange}
                aria-labelledby={`${id}-t`}
                aria-describedby={`${id}-d`}
            />
        </li>
    );
}

/** Appearance, text size and night-vision settings. */
export default function SettingsList() {
    const { settings, update } = useSettings();
    const toggle = (key: keyof Settings) => (value: boolean) =>
        update({ [key]: value });

    return (
        <>
            <section className="flex flex-col gap-1.5">
                <h2 className="text-footnote text-label-2 px-4 font-medium uppercase">
                    Appearance
                </h2>
                <ThemeToggle />
            </section>
            <ListSection
                header="Comfort"
                footer="Night vision uses a dim red palette so your eyes stay adjusted to the dark."
            >
                <ToggleRow
                    title="Larger text"
                    description="Make text bigger across the app"
                    checked={settings.largeText}
                    onChange={toggle('largeText')}
                />
                <ToggleRow
                    title="Night vision"
                    description="Dim red colours for use outdoors"
                    checked={settings.nightVision}
                    onChange={toggle('nightVision')}
                />
            </ListSection>
            <InstallCard />
        </>
    );
}
