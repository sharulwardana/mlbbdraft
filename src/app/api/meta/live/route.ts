import type { NextRequest } from "next/server";
import { getLiveMetaSnapshot } from "@/lib/live-meta-cache";

export async function GET(request: NextRequest) {
    const forceRefresh = request.nextUrl.searchParams.get("refresh") === "1";
    const snapshot = await getLiveMetaSnapshot(forceRefresh);

    const cacheHeader =
        snapshot.source === "live"
            ? "public, max-age=60, s-maxage=300, stale-while-revalidate=600"
            : "public, max-age=60, s-maxage=60";

    return Response.json(snapshot, {
        headers: {
            "Cache-Control": cacheHeader,
        },
    });
}
