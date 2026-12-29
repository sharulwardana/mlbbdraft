import { HEROES_LITE, SYNC_INFO } from "@/data/heroes-lite";
import { ITEMS } from "@/data/items";
import { getLiveMetaStatus } from "@/lib/live-meta-cache";

export async function GET() {
    const live = getLiveMetaStatus();
    return Response.json(
        {
            status: live.degradedBrackets.length === 5 || Boolean(live.lastError) ? "degraded" : "ok",
            apiVersion: "v1",
            patchVersion: SYNC_INFO.patchVersion,
            syncedAt: live.syncedAt ?? SYNC_INFO.syncedAt ?? null,
            counts: {
                heroes: HEROES_LITE.length,
                items: ITEMS.length,
            },
            liveMeta: {
                source: live.source,
                defaultRank: live.defaultRank,
                lowSample: live.lowSample,
                degradedBrackets: live.degradedBrackets,
                schemaWarningsCount: live.schemaWarnings.length,
                hasError: Boolean(live.lastError),
            },
        },
        {
            headers: {
                "Cache-Control": "no-store",
            },
        }
    );
}
