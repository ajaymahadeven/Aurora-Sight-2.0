import {
    BookOpen,
    ChartLine,
    Info,
    MapPin,
    Moon,
    Settings,
} from 'lucide-react';

import type { MainNavItem } from '@/types/interfaces/nav';

export const navConfig: {
    mainNav: MainNavItem[];
    secondaryNav: MainNavItem[];
} = {
    // Primary destinations: bottom tab bar on phones, sidebar on large screens
    mainNav: [
        { icon: <Moon />, title: 'Tonight', href: '/' },
        { icon: <ChartLine />, title: 'Activity', href: '/activity' },
        { icon: <MapPin />, title: 'Stations', href: '/stations' },
        { icon: <BookOpen />, title: 'Guide', href: '/guide' },
        { icon: <Settings />, title: 'Settings', href: '/settings' },
    ],
    // Also in the sidebar, and reachable from Settings on phones
    secondaryNav: [{ icon: <Info />, title: 'About', href: '/about' }],
};
