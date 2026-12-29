import type { NextRequest } from "next/server";
import { HERO_MAP, SYNC_INFO, computeTierFromLiveStats } from "@/data/heroes";
import { getLiveMetaSnapshot } from "@/lib/live-meta-cache";

const SLUG_RE = /^[a-z0-9-]+$/;

export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;

    if (!slug || slug.length > 64 || !SLUG_RE.test(slug)) {
        return Response.json({ error: "Format slug hero tidak valid." }, { status: 400 });
    }

    const baseHero = HERO_MAP[slug];
    if (!baseHero) {
        return Response.json({ error: "Hero tidak ditemukan." }, { status: 404 });
    }

    const liveSnapshot = await getLiveMetaSnapshot(false);
    const liveRankStats = liveSnapshot.rankStats[slug] ?? {};
    const primaryStats = liveRankStats[liveSnapshot.defaultRank];
    const hero = primaryStats && primaryStats.winRate > 0 && primaryStats.winRate < 100
        ? {
            ...baseHero,
            stats: { ...baseHero.stats, ...primaryStats },
            tier: computeTierFromLiveStats(
                primaryStats.winRate,
                primaryStats.banRate,
                baseHero.tier,
                primaryStats.pickRate
            ),
        }
        : baseHero;

    return Response.json(
        {
            meta: {
                patchVersion: SYNC_INFO.patchVersion,
                dataSource: liveSnapshot.source,
                defaultRank: liveSnapshot.defaultRank,
                syncedAt: liveSnapshot.syncedAt ?? null,
            },
            data: hero,
            rankStats: liveRankStats,
        },
        {
            headers: {
                "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
            },
        }
    );
}
