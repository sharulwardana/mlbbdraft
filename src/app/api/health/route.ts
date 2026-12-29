import { HEROES, SYNC_INFO } from "@/data/heroes";
import { ITEMS } from "@/data/items";

export async function GET() {
    return Response.json(
        {
            status: "ok",
            apiVersion: "v1",
            patchVersion: SYNC_INFO.patchVersion,
            syncedAt: SYNC_INFO.syncedAt ?? null,
            counts: {
                heroes: HEROES.length,
                items: ITEMS.length,
            },
        },
        {
            headers: {
                "Cache-Control": "public, max-age=60, s-maxage=300",
            },
        }
    );
}
