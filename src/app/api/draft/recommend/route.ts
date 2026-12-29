import {
    DEFAULT_META_RANK,
    HERO_MAP,
    type HeroRankStats,
    SYNC_INFO,
} from "@/data/heroes";
import {
    analyzeEnemyComposition,
    inferEnemyLaneAssignments,
    recommendDraftPicks,
} from "@/lib/draft-engine";
import { extractBracketStats, getLiveMetaSnapshot } from "@/lib/live-meta-cache";
import { LaneRole, PartyMode, PickSide, PickSlot } from "@/types/mlbb";

const VALID_ROLES = new Set<LaneRole>(["gold", "exp", "mid", "jungle", "roam"]);
const VALID_PARTY = new Set<PartyMode>(["solo", "duo", "trio", "five"]);
const VALID_SIDES = new Set<PickSide>(["first", "second"]);
const VALID_SLOTS = new Set<PickSlot>(["early", "mid", "last"]);

function parseSlugList(
    value: unknown,
    fieldName: string,
    maxLen: number
): { ok: true; slugs: string[] } | { ok: false; error: string } {
    if (value === undefined) return { ok: true, slugs: [] };
    if (!Array.isArray(value)) {
        return { ok: false, error: `Field '${fieldName}' harus berupa array slug hero.` };
    }
    if (value.length > maxLen) {
        return { ok: false, error: `Field '${fieldName}' maksimal berisi ${maxLen} hero.` };
    }
    const seen = new Set<string>();
    const result: string[] = [];
    for (const item of value) {
        if (typeof item !== "string" || !HERO_MAP[item]) {
            return { ok: false, error: `Slug hero tidak dikenal pada '${fieldName}'.` };
        }
        if (!seen.has(item)) {
            seen.add(item);
            result.push(item);
        }
    }
    return { ok: true, slugs: result };
}

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return Response.json({ error: "Body request harus berupa JSON valid." }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return Response.json({ error: "Payload harus berupa objek JSON." }, { status: 400 });
    }

    const input = body as Record<string, unknown>;
    const userRole = (input.userRole ?? "gold") as LaneRole;
    const partyMode = (input.partyMode ?? "solo") as PartyMode;
    const pickSide = (input.pickSide ?? "second") as PickSide;
    const pickSlot = (input.pickSlot ?? "mid") as PickSlot;
    const limitRaw = input.limit ?? 8;

    if (!VALID_ROLES.has(userRole)) {
        return Response.json({ error: "Field 'userRole' tidak valid." }, { status: 400 });
    }
    if (!VALID_PARTY.has(partyMode)) {
        return Response.json({ error: "Field 'partyMode' tidak valid." }, { status: 400 });
    }
    if (!VALID_SIDES.has(pickSide)) {
        return Response.json({ error: "Field 'pickSide' tidak valid." }, { status: 400 });
    }
    if (!VALID_SLOTS.has(pickSlot)) {
        return Response.json({ error: "Field 'pickSlot' tidak valid." }, { status: 400 });
    }
    if (typeof limitRaw !== "number" || !Number.isInteger(limitRaw) || limitRaw < 1 || limitRaw > 15) {
        return Response.json({ error: "Field 'limit' harus bilangan bulat antara 1 dan 15." }, { status: 400 });
    }

    const enemyRes = parseSlugList(input.enemySlugs, "enemySlugs", 5);
    if (!enemyRes.ok) return Response.json({ error: enemyRes.error }, { status: 400 });

    const allyRes = parseSlugList(input.allySlugs, "allySlugs", 4);
    if (!allyRes.ok) return Response.json({ error: allyRes.error }, { status: 400 });

    const banRes = parseSlugList(input.bannedSlugs, "bannedSlugs", 10);
    if (!banRes.ok) return Response.json({ error: banRes.error }, { status: 400 });

    const enemyLaneOverrides: Partial<Record<string, LaneRole>> = {};
    if (input.enemyLaneOverrides !== undefined) {
        if (
            !input.enemyLaneOverrides ||
            typeof input.enemyLaneOverrides !== "object" ||
            Array.isArray(input.enemyLaneOverrides)
        ) {
            return Response.json(
                { error: "Field 'enemyLaneOverrides' harus berupa objek map slug ke lane." },
                { status: 400 }
            );
        }
        for (const [slug, role] of Object.entries(input.enemyLaneOverrides as Record<string, unknown>)) {
            if (!HERO_MAP[slug] || typeof role !== "string" || !VALID_ROLES.has(role as LaneRole)) {
                return Response.json(
                    { error: "Entri 'enemyLaneOverrides' tidak valid." },
                    { status: 400 }
                );
            }
            enemyLaneOverrides[slug] = role as LaneRole;
        }
    }

    const liveSnapshot = await getLiveMetaSnapshot(false);
    const liveBracketStats: Record<string, HeroRankStats> = extractBracketStats(
        liveSnapshot.rankStats,
        DEFAULT_META_RANK
    );

    const threats = analyzeEnemyComposition(enemyRes.slugs);
    const laneAssignments = inferEnemyLaneAssignments(enemyRes.slugs, enemyLaneOverrides);
    const recommendations = recommendDraftPicks({
        userRole,
        enemySlugs: enemyRes.slugs,
        allySlugs: allyRes.slugs,
        bannedSlugs: banRes.slugs,
        partyMode,
        pickSide,
        pickSlot,
        enemyLaneOverrides,
        statsOverride: liveBracketStats,
    })
        .slice(0, limitRaw)
        .map((rec) => ({
            heroSlug: rec.hero.slug,
            heroName: rec.hero.name,
            tier: rec.hero.tier,
            score: rec.score,
            matchRating: rec.matchRating,
            tagBadge: rec.tagBadge,
            draftTip: rec.draftTip,
            reasons: rec.reasons,
            risks: rec.risks,
            recommendedSpell: rec.recommendedSpell,
            spellReason: rec.spellReason,
            situationalItems: rec.situationalItems,
        }));

    return Response.json(
        {
            meta: {
                patchVersion: SYNC_INFO.patchVersion,
                dataSource: liveSnapshot.source,
                syncedAt: liveSnapshot.syncedAt,
                rankBasis: DEFAULT_META_RANK,
                userRole,
                partyMode,
                pickSide,
                pickSlot,
                returned: recommendations.length,
            },
            threats,
            laneAssignments: Object.fromEntries(
                Object.entries(laneAssignments.bySlug).map(([slug, info]) => [
                    slug,
                    { role: info.role, isManual: info.isManual, possibleRoles: info.possibleRoles },
                ])
            ),
            recommendations,
        },
        {
            headers: { "Cache-Control": "no-store" },
        }
    );
}
