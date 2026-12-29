import type { NextRequest } from "next/server";
import { HERO_MAP, HERO_RANK_STATS, SYNC_INFO } from "@/data/heroes";

const SLUG_RE = /^[a-z0-9-]+$/;

export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;

    if (!slug || slug.length > 64 || !SLUG_RE.test(slug)) {
        return Response.json({ error: "Format slug hero tidak valid." }, { status: 400 });
    }

    const hero = HERO_MAP[slug];
    if (!hero) {
        return Response.json({ error: "Hero tidak ditemukan." }, { status: 404 });
    }

    return Response.json(
        {
            meta: {
                patchVersion: SYNC_INFO.patchVersion,
                syncedAt: SYNC_INFO.syncedAt ?? null,
            },
            data: hero,
            rankStats: HERO_RANK_STATS[slug] ?? {},
        },
        {
            headers: {
                "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
            },
        }
    );
}
