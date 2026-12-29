export interface RateLimitResult {
    allowed: boolean;
    remaining: number;
    retryAfterSeconds: number;
    backend: "upstash" | "memory";
}

interface Bucket {
    count: number;
    resetAt: number;
}

const MAX_MEMORY_BUCKETS = 1000;
const memoryBuckets = new Map<string, Bucket>();

function pruneMemoryBuckets(now: number) {
    if (memoryBuckets.size < MAX_MEMORY_BUCKETS) return;
    for (const [k, v] of memoryBuckets) {
        if (v.resetAt <= now) memoryBuckets.delete(k);
    }
    if (memoryBuckets.size >= MAX_MEMORY_BUCKETS) {
        const firstKey = memoryBuckets.keys().next().value;
        if (firstKey) memoryBuckets.delete(firstKey);
    }
}

export function getClientIp(request: Request): string {
    const forwarded = request.headers.get("x-forwarded-for");
    if (forwarded) {
        const first = forwarded.split(",")[0]?.trim();
        if (first) return first.slice(0, 64);
    }
    const realIp = request.headers.get("x-real-ip")?.trim();
    return realIp ? realIp.slice(0, 64) : "local";
}

function checkMemoryLimit(key: string, limit: number, windowMs: number): RateLimitResult {
    const now = Date.now();
    pruneMemoryBuckets(now);

    const existing = memoryBuckets.get(key);
    if (!existing || existing.resetAt <= now) {
        memoryBuckets.set(key, { count: 1, resetAt: now + windowMs });
        return {
            allowed: true,
            remaining: Math.max(0, limit - 1),
            retryAfterSeconds: 0,
            backend: "memory",
        };
    }

    if (existing.count >= limit) {
        return {
            allowed: false,
            remaining: 0,
            retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
            backend: "memory",
        };
    }

    existing.count += 1;
    return {
        allowed: true,
        remaining: Math.max(0, limit - existing.count),
        retryAfterSeconds: 0,
        backend: "memory",
    };
}

/**
 * Rate limiter with optional Upstash Redis REST backend.
 * Automatically activates distributed mode when UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN are configured; otherwise uses bounded in-memory buckets.
 */
export async function checkRateLimit(
    key: string,
    limit: number,
    windowSeconds: number
): Promise<RateLimitResult> {
    const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
    const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

    if (upstashUrl && upstashToken) {
        try {
            const safeKey = `mlbbdraft:rl:${key.slice(0, 120)}`;
            const res = await fetch(`${upstashUrl.replace(/\/$/, "")}/pipeline`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${upstashToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify([
                    ["INCR", safeKey],
                    ["EXPIRE", safeKey, windowSeconds, "NX"],
                ]),
                signal: AbortSignal.timeout(1500),
                cache: "no-store",
            });
            if (res.ok) {
                const json = (await res.json()) as Array<{ result?: number }>;
                const count = Number(json?.[0]?.result ?? 1);
                if (Number.isFinite(count)) {
                    const allowed = count <= limit;
                    return {
                        allowed,
                        remaining: Math.max(0, limit - count),
                        retryAfterSeconds: allowed ? 0 : windowSeconds,
                        backend: "upstash",
                    };
                }
            }
        } catch {
            // Fall through gracefully to in-memory limiter if Upstash is temporarily unreachable.
        }
    }

    return checkMemoryLimit(key, limit, windowSeconds * 1000);
}
