import 'server-only';

export class UpstreamError extends Error {
    constructor(
        message: string,
        readonly status?: number,
    ) {
        super(message);
        this.name = 'UpstreamError';
    }
}

/** Server-side fetch of an AuroraWatch XML document, cached via Next's data cache. */
export async function fetchXml(
    url: string,
    revalidate: number,
): Promise<string> {
    let res: Response;
    try {
        res = await fetch(url, {
            next: { revalidate },
            signal: AbortSignal.timeout(10_000),
        });
    } catch {
        throw new UpstreamError('AuroraWatch API unreachable');
    }
    if (!res.ok) {
        throw new UpstreamError(
            `AuroraWatch API responded with ${res.status}`,
            res.status,
        );
    }
    return res.text();
}
