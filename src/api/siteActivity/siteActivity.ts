import { getJson } from '@/api/client';
import type { SiteActivityData } from '@/types/interfaces/siteActivityData';

// Returns a single-item array to stay compatible with the existing pages.
export async function siteActivity(): Promise<SiteActivityData[]> {
    return [await getJson<SiteActivityData>('/api/activity')];
}
