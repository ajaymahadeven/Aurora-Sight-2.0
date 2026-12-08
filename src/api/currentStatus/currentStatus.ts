import { getJson } from '@/api/client';
import type { StatusData } from '@/types/interfaces/currentStatus';

// Returns a single-item array to stay compatible with the existing pages.
export async function currentStatus(): Promise<StatusData[]> {
    return [await getJson<StatusData>('/api/status')];
}
