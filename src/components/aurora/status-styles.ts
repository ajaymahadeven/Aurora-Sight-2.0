import type { StatusId } from '@/lib/aurora/levels';

/**
 * Full class names so Tailwind can see them. Statuses are always shown with a
 * word and an icon as well as a colour.
 */
export const STATUS_STYLES: Record<
    StatusId,
    { fill: string; soft: string; dot: string }
> = {
    green: {
        fill: 'bg-status-green',
        soft: 'bg-status-green-soft',
        dot: 'bg-status-green',
    },
    yellow: {
        fill: 'bg-status-yellow',
        soft: 'bg-status-yellow-soft',
        dot: 'bg-status-yellow',
    },
    amber: {
        fill: 'bg-status-amber',
        soft: 'bg-status-amber-soft',
        dot: 'bg-status-amber',
    },
    red: {
        fill: 'bg-status-red',
        soft: 'bg-status-red-soft',
        dot: 'bg-status-red',
    },
};
