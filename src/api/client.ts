import axios from 'axios';

/** Calls our own proxy routes. Throws on failure so React Query sets `isError`. */
export async function getJson<T>(path: string): Promise<T> {
    const response = await axios.get<T>(path);
    return response.data;
}
