import { getJson } from '@/api/client';
import type { StatusDescription } from '@/types/interfaces/statusDescriptions';

export async function statusDescription(): Promise<StatusDescription[]> {
    return getJson<StatusDescription[]>('/api/status-descriptions');
}
