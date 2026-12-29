import type { NextRequest } from "next/server";
import {
    HEROES,
    RANK_BRACKET_ORDER,
    type RankBracket,
    SYNC_INFO,
    TIER_ORDER,
    computeTierFromLiveStats,
} from "@/data/heroes";
import { computeRankHealth } from "@/data/heroes-lite";
import { getLiveMetaSnapshot } from "@/lib/live-meta-cache";
import { LaneRole, TierRank } from "@/types/mlbb";

const VALID_ROLES = new Set<LaneRole>(["gold", "exp", "mid", "jungle", "roam"]);
const VALID_TIERS = new Set<TierRank>(TIER_ORDER);
const VALID_RANKS = new Set<RankBracket>(RANK_BRACKET_ORDER);
const VALID_SORTS = new Set(["tier", "winRate", "banRate", "pickRate", "name"]);

export async function GET(request: NextRequest) {
    const { searchParams } = request.nextUrl;

    const roleParam = searchParams.get("role");
    const tierParam = searchParams.get("tier");
    const liveSnapshot = await getLiveMetaSnapshot(false);
    const activeHealth = computeRankHealth(liveSnapshot.rankStats);
    const rankParam = (searchParams.get("rank") ?? liveSnapshot.defaultRank) as RankBracket;
    const queryParam = (searchParams.get("q") ?? "").trim().slice(0, 80).toLowerCase();
    const sortParam = searchParams.get("sort") ?? "winRate";
    const orderParam = searchParams.get("order") ?? (sortParam === "name" ? "asc" : "desc");
    const limitRaw = searchParams.get("limit");

    if (roleParam && !VALID_ROLES.has(roleParam as LaneRole)) {
        return Response.json(
            { error: "Parameter 'role' tidak valid. Gunakan: gold, exp, mid, jungle, roam." },
            { status: 400 }
        );
    }
    if (tierParam && !VALID_TIERS.has(tierParam as TierRank)) {
        return Response.json(
            { error: "Parameter 'tier' tidak valid. Gunakan: S+, S, A, B, C." },
            { status: 400 }
        );
    }
    if (!VALID_RANKS.has(rankParam)) {
        return Response.json(
            { error: "Parameter 'rank' tidak valid. Gunakan: epic, legend, mythic, honor, glory." },
            { status: 400 }
        );
    }
    if (!VALID_SORTS.has(sortParam)) {
        return Response.json(
            { error: "Parameter 'sort' tidak valid. Gunakan: tier, winRate, banRate, pickRate, name." },
            { status: 400 }
        );
    }
    if (orderParam !== "asc" && orderParam !== "desc") {
        return Response.json(
            { error: "Parameter 'order' tidak valid. Gunakan: asc atau desc." },
            { status: 400 }
        );
    }

    let limit = HEROES.length;
    if (limitRaw !== null) {
        const parsed = Number(limitRaw);
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > 200) {
            return Response.json(
                { error: "Parameter 'limit' harus bilangan bulat antara 1 dan 200." },
                { status: 400 }
            );
        }
        limit = parsed;
    }

    const mapped = HEROES.map((hero) => {
        const rankStats = liveSnapshot.rankStats[hero.slug]?.[rankParam];
        const stats = rankStats
            ? {
                  winRate: rankStats.winRate,
                  pickRate: rankStats.pickRate,
                  banRate: rankStats.banRate,
              }
            : {
                  winRate: hero.stats.winRate,
                  pickRate: hero.stats.pickRate,
                  banRate: hero.stats.banRate,
              };
        const tier = rankStats
            ? computeTierFromLiveStats(rankStats.winRate, rankStats.banRate, hero.tier, rankStats.pickRate)
            : hero.tier;

        return {
            id: hero.id,
            slug: hero.slug,
            name: hero.name,
            classes: hero.classes,
            roles: hero.roles,
            tier,
            patchStatus: hero.patchStatus ?? null,
            damageType: hero.damageType,
            difficulty: hero.difficulty,
            image: hero.image ?? null,
            stats,
        };
    });

    const filtered = mapped.filter((h) => {
        if (roleParam && !h.roles.includes(roleParam as LaneRole)) return false;
        if (tierParam && h.tier !== (tierParam as TierRank)) return false;
        if (queryParam) {
            const nameHit = h.name.toLowerCase().includes(queryParam);
            const slugHit = h.slug.includes(queryParam);
            const classHit = h.classes.some((c) => c.toLowerCase().includes(queryParam));
            if (!nameHit && !slugHit && !classHit) return false;
        }
        return true;
    });

    const dir = orderParam === "asc" ? 1 : -1;
    filtered.sort((a, b) => {
        if (sortParam === "name") return a.name.localeCompare(b.name) * dir;
        if (sortParam === "tier") {
            const diff = TIER_ORDER.indexOf(b.tier) - TIER_ORDER.indexOf(a.tier);
            return (diff !== 0 ? diff : a.stats.winRate - b.stats.winRate) * dir;
        }
        if (sortParam === "banRate") return (a.stats.banRate - b.stats.banRate) * dir;
        if (sortParam === "pickRate") return (a.stats.pickRate - b.stats.pickRate) * dir;
        return (a.stats.winRate - b.stats.winRate) * dir;
    });

    const data = filtered.slice(0, limit);

    return Response.json(
        {
            meta: {
                patchVersion: SYNC_INFO.patchVersion,
                dataSource: liveSnapshot.source,
                syncedAt: liveSnapshot.syncedAt ?? null,
                rank: rankParam,
                defaultRank: liveSnapshot.defaultRank,
                lowSample: activeHealth[rankParam].isLowSample,
                total: filtered.length,
                returned: data.length,
            },
            data,
        },
        {
            headers: {
                "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
            },
        }
    );
}
