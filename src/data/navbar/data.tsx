import {
    BookOpen,
    ChartColumn,
    ChartLine,
    ChartSpline,
    CircleHelp,
    Ellipsis,
    HandHeart,
    House,
    MapPin,
    Signpost,
} from 'lucide-react';

import type { MainNavItem } from '@/types/interfaces/nav';

interface navConfig {
    mainNav: MainNavItem[];
    moreNav: MainNavItem[];
    graphLinks: MainNavItem[];
}

export const navConfig: navConfig = {
    // Primary destinations: bottom tab bar on phones, sidebar on large screens
    mainNav: [
        { icon: <House />, title: 'Now', href: '/' },
        { icon: <ChartLine />, title: 'Activity', href: '/graphs' },
        { icon: <MapPin />, title: 'Sites', href: '/sites' },
        { icon: <BookOpen />, title: 'Learn', href: '/status-description' },
        { icon: <Ellipsis />, title: 'More', href: '/more' },
    ],
    moreNav: [
        {
            title: 'API Status',
            href: '/api-status',
            icon: <Signpost size={50} />,
        },
        {
            title: 'Acknowledgements',
            href: '/acknowledgements',
            icon: <HandHeart size={50} />,
        },
        {
            title: "FAQ's",
            href: '/under-construction',
            icon: <CircleHelp size={50} />,
        },
    ],
    graphLinks: [
        {
            title: 'Activity Plot',
            icon: <ChartColumn size={50} />,
            href: '/graphs/activity-plot',
        },
        {
            title: 'Magnetogram',
            icon: <ChartSpline size={50} />,
            href: '/under-construction',
        },
        {
            title: 'Stackplot',
            icon: <ChartLine size={50} />,
            href: '/under-construction',
        },
    ],
};
