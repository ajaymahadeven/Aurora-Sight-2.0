import { BookOpen, ChartLine, MapPin, Moon } from 'lucide-react';

import type { MainNavItem } from '@/types/interfaces/nav';

export const navConfig: { mainNav: MainNavItem[] } = {
    // Primary destinations: bottom tab bar on phones, sidebar on large screens
    mainNav: [
        { icon: <Moon />, title: 'Tonight', href: '/' },
        { icon: <ChartLine />, title: 'Activity', href: '/activity' },
        { icon: <MapPin />, title: 'Stations', href: '/stations' },
        { icon: <BookOpen />, title: 'Guide', href: '/guide' },
    ],
};
