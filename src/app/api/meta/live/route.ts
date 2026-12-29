import type { NextRequest } from "next/server";
import { getLiveMetaSnapshot } from "@/lib/live-meta-cache";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
    const forceRefresh = request.nextUrl.searchParams.get("refresh") === "1";

    if (forceRefresh) {
        const ip = getClientIp(request);
        const rl = await checkRateLimit(`meta-refresh:${ip}`, 3, 60);
        if (!rl.allowed) {
            return Response.json(
                { error: "Terlalu banyak permintaan refresh. Coba lagi sebentar." },
                {
                    status: 429,
                    headers: {
                        "Retry-After": String(rl.retryAfterSeconds),
                        "Cache-Control": "no-store",
                    },
                }
            );
        }
    }

    const snapshot = await getLiveMetaSnapshot(forceRefresh);

    const cacheHeader = forceRefresh
        ? "no-store"
        : snapshot.source === "live"
            ? "public, max-age=60, s-maxage=300, stale-while-revalidate=600"
            : "public, max-age=60, s-maxage=60";

    return Response.json(snapshot, {
        headers: {
            "Cache-Control": cacheHeader,
        },
    });
}
