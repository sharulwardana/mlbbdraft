import {
    HEROES,
    HERO_RANK_STATS,
    type HeroRankStats,
    type RankBracket,
    SYNC_INFO,
} from "@/data/heroes";

const GMS_RANK_ENDPOINT = "https://api.gms.moontontech.com/api/gms/source/2669606/2756567";
export const LIVE_META_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MIN_REFRESH_INTERVAL_MS = 60 * 1000; // 1 minute cooldown against abuse
const FETCH_TIMEOUT_MS = 5000;

const BIGRANK_MAP: Record<RankBracket, string> = {
    epic: "5",
    legend: "6",
    mythic: "7",
    honor: "8",
    glory: "9",
};

const HERO_ID_TO_SLUG = new Map<number, string>(HEROES.map((h) => [h.id, h.slug]));

export type RankStatsMap = Record<string, Partial<Record<RankBracket, HeroRankStats>>>;

interface LiveMetaCache {
    fetchedAt: number;
    syncedAt: string;
    patchVersion: string;
    rankStats: RankStatsMap;
}

export interface LiveMetaSnapshot {
    source: "live" | "snapshot";
    patchVersion: string;
    syncedAt: string | null;
    revalidateSeconds: number;
    rankStats: RankStatsMap;
}

let cachedMeta: LiveMetaCache | null = null;
let inFlightFetch: Promise<LiveMetaCache | null> | null = null;

function toPercent(val: unknown): number | null {
    const n = Number(val);
    if (!Number.isFinite(n)) return null;
    const pct = n <= 1 ? n * 100 : n;
    return Number(pct.toFixed(2));
}

async function fetchBracket(bracket: RankBracket): Promise<{
    bracket: RankBracket;
    entries: Array<[string, HeroRankStats]>;
}> {
    const res = await fetch(GMS_RANK_ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-lang": "id",
            Origin: "https://www.mobilelegends.com",
            Referer: "https://www.mobilelegends.com/",
            "User-Agent": "MLBBDraft-MetaSync/1.0",
        },
        body: JSON.stringify({
            pageSize: 200,
            pageIndex: 1,
            filters: [
                { field: "bigrank", operator: "eq", value: BIGRANK_MAP[bracket] },
                { field: "match_type", operator: "eq", value: "0" },
            ],
            sorts: [],
            object: [],
        }),
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`GMS rank ${bracket} returned HTTP ${res.status}`);
    }

    const json = (await res.json()) as {
        data?: { records?: Array<{ data?: Record<string, unknown> }> };
    };
    const records = json?.data?.records ?? [];
    const entries: Array<[string, HeroRankStats]> = [];

    for (const rec of records) {
        const d = rec?.data ?? {};
        const heroId = Number(d.main_heroid ?? 0);
        const slug = HERO_ID_TO_SLUG.get(heroId);
        if (!slug) continue;

        const winRate = toPercent(d.main_hero_win_rate);
        const pickRate = toPercent(d.main_hero_appearance_rate);
        const banRate = toPercent(d.main_hero_ban_rate);
        if (winRate === null || pickRate === null || banRate === null) continue;

        entries.push([slug, { winRate, pickRate, banRate }]);
    }

    return { bracket, entries };
}

async function refreshFromMoonton(): Promise<LiveMetaCache | null> {
    try {
        const results = await Promise.allSettled(
            (Object.keys(BIGRANK_MAP) as RankBracket[]).map((b) => fetchBracket(b))
        );

        const rankStats: RankStatsMap = {};
        let healthyBrackets = 0;

        for (const result of results) {
            if (result.status !== "fulfilled") continue;
            if (result.value.entries.length < 50) continue;
            healthyBrackets++;
            for (const [slug, stats] of result.value.entries) {
                if (!rankStats[slug]) rankStats[slug] = {};
                rankStats[slug][result.value.bracket] = stats;
            }
        }

        if (healthyBrackets === 0) return null;

        const now = Date.now();
        const next: LiveMetaCache = {
            fetchedAt: now,
            syncedAt: new Date(now).toISOString(),
            patchVersion: SYNC_INFO.patchVersion,
            rankStats,
        };
        cachedMeta = next;
        return next;
    } catch {
        return null;
    }
}

export async function getLiveMetaSnapshot(forceRefresh = false): Promise<LiveMetaSnapshot> {
    const now = Date.now();
    const cacheIsFresh = cachedMeta !== null && now - cachedMeta.fetchedAt < LIVE_META_CACHE_TTL_MS;
    const canForceRefresh =
        cachedMeta === null || now - cachedMeta.fetchedAt >= MIN_REFRESH_INTERVAL_MS;

    if (!cacheIsFresh || (forceRefresh && canForceRefresh)) {
        if (!inFlightFetch) {
            inFlightFetch = refreshFromMoonton().finally(() => {
                inFlightFetch = null;
            });
        }
        await inFlightFetch;
    }

    if (cachedMeta) {
        return {
            source: "live",
            patchVersion: cachedMeta.patchVersion,
            syncedAt: cachedMeta.syncedAt,
            revalidateSeconds: LIVE_META_CACHE_TTL_MS / 1000,
            rankStats: cachedMeta.rankStats,
        };
    }

    return {
        source: "snapshot",
        patchVersion: SYNC_INFO.patchVersion,
        syncedAt: SYNC_INFO.syncedAt ?? null,
        revalidateSeconds: LIVE_META_CACHE_TTL_MS / 1000,
        rankStats: HERO_RANK_STATS,
    };
}

export function extractBracketStats(
    rankStats: RankStatsMap,
    bracket: RankBracket
): Record<string, HeroRankStats> {
    const flat: Record<string, HeroRankStats> = {};
    for (const [slug, map] of Object.entries(rankStats)) {
        const s = map[bracket];
        if (s && s.winRate > 0 && s.winRate < 100) {
            flat[slug] = s;
        }
    }
    return flat;
}
