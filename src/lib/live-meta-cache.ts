import {
    HEROES_LITE,
    HERO_RANK_STATS,
    type HeroRankStats,
    RANK_BRACKET_ORDER,
    type RankBracket,
    SYNC_INFO,
    computeRankHealth,
    resolveDefaultMetaRank,
} from "@/data/heroes-lite";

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

const HERO_ID_TO_SLUG = new Map<number, string>(HEROES_LITE.map((h) => [h.id, h.slug]));

export type RankStatsMap = Record<string, Partial<Record<RankBracket, HeroRankStats>>>;

interface LiveMetaCache {
    fetchedAt: number;
    syncedAt: string;
    patchVersion: string;
    rankStats: RankStatsMap;
    degradedBrackets: RankBracket[];
    schemaWarnings: string[];
    lastError: string | null;
}

export interface LiveMetaSnapshot {
    source: "live" | "snapshot";
    patchVersion: string;
    syncedAt: string | null;
    revalidateSeconds: number;
    defaultRank: RankBracket;
    lowSample: boolean;
    degradedBrackets: RankBracket[];
    schemaWarnings: string[];
    lastError: string | null;
    rankStats: RankStatsMap;
}

let cachedMeta: LiveMetaCache | null = null;
let lastRefreshError: string | null = null;
let lastSchemaWarnings: string[] = [];
let inFlightFetch: Promise<LiveMetaCache | null> | null = null;

function logStructured(level: "warn" | "error", event: string, meta: Record<string, unknown>) {
    const payload = JSON.stringify({
        scope: "live-meta",
        level,
        event,
        at: new Date().toISOString(),
        ...meta,
    });
    if (level === "error") console.error(payload);
    else console.warn(payload);
}

function toPercent(val: unknown): number | null {
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) return null;
    const pct = n <= 1 ? n * 100 : n;
    if (pct < 0 || pct > 100) return null;
    return Number(pct.toFixed(2));
}

export function validateGmsRecords(
    json: unknown,
    bracket: RankBracket
): { entries: Array<[string, HeroRankStats]>; warnings: string[] } {
    const warnings: string[] = [];
    if (!json || typeof json !== "object") {
        warnings.push(`${bracket}: response body is not an object`);
        return { entries: [], warnings };
    }
    const data = (json as { data?: unknown }).data;
    if (!data || typeof data !== "object") {
        warnings.push(`${bracket}: missing 'data' object in GMS payload`);
        return { entries: [], warnings };
    }
    const records = (data as { records?: unknown }).records;
    if (!Array.isArray(records)) {
        warnings.push(`${bracket}: missing 'data.records' array in GMS payload`);
        return { entries: [], warnings };
    }

    const entries: Array<[string, HeroRankStats]> = [];
    let skipped = 0;

    for (const rec of records) {
        const d =
            rec && typeof rec === "object"
                ? ((rec as { data?: Record<string, unknown> }).data ?? {})
                : {};
        const heroId = Number(d.main_heroid ?? 0);
        const slug = HERO_ID_TO_SLUG.get(heroId);
        if (!slug) {
            skipped++;
            continue;
        }

        const winRate = toPercent(d.main_hero_win_rate);
        const pickRate = toPercent(d.main_hero_appearance_rate);
        const banRate = toPercent(d.main_hero_ban_rate);
        if (winRate === null || pickRate === null || banRate === null) {
            skipped++;
            continue;
        }

        entries.push([slug, { winRate, pickRate, banRate }]);
    }

    if (entries.length < 50) {
        warnings.push(
            `${bracket}: only ${entries.length} valid hero records (skipped=${skipped}, total=${records.length})`
        );
    } else if (skipped > 25) {
        warnings.push(`${bracket}: high skipped record count (${skipped}/${records.length})`);
    }

    return { entries, warnings };
}

async function fetchBracket(bracket: RankBracket): Promise<{
    bracket: RankBracket;
    entries: Array<[string, HeroRankStats]>;
    warnings: string[];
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

    const json: unknown = await res.json();
    const { entries, warnings } = validateGmsRecords(json, bracket);
    return { bracket, entries, warnings };
}

export function mergeRankStatsByBracket(
    base: RankStatsMap,
    incoming: RankStatsMap,
    freshBrackets: Set<RankBracket>
): RankStatsMap {
    const merged: RankStatsMap = {};
    const slugs = new Set([...Object.keys(base), ...Object.keys(incoming)]);
    for (const slug of slugs) {
        const nextEntry: Partial<Record<RankBracket, HeroRankStats>> = {
            ...(base[slug] ?? {}),
        };
        const inc = incoming[slug];
        if (inc) {
            for (const bracket of freshBrackets) {
                if (inc[bracket]) nextEntry[bracket] = inc[bracket];
            }
        }
        merged[slug] = nextEntry;
    }
    return merged;
}

async function refreshFromMoonton(): Promise<LiveMetaCache | null> {
    try {
        const results = await Promise.allSettled(
            RANK_BRACKET_ORDER.map((b) => fetchBracket(b))
        );

        const incoming: RankStatsMap = {};
        const freshBrackets = new Set<RankBracket>();
        const schemaWarnings: string[] = [];
        const failedReasons: string[] = [];

        for (const result of results) {
            if (result.status !== "fulfilled") {
                failedReasons.push(
                    result.reason instanceof Error ? result.reason.message : String(result.reason)
                );
                continue;
            }
            if (result.value.warnings.length > 0) {
                schemaWarnings.push(...result.value.warnings);
            }
            if (result.value.entries.length < 50) continue;
            freshBrackets.add(result.value.bracket);
            for (const [slug, stats] of result.value.entries) {
                if (!incoming[slug]) incoming[slug] = {};
                incoming[slug][result.value.bracket] = stats;
            }
        }

        if (freshBrackets.size === 0) {
            lastSchemaWarnings = schemaWarnings;
            lastRefreshError = failedReasons[0] ?? "No healthy rank brackets returned by GMS API";
            logStructured("error", "gms_refresh_failed", {
                failedCount: failedReasons.length,
                schemaWarnings,
                reason: lastRefreshError,
            });
            return null;
        }

        if (schemaWarnings.length > 0 || failedReasons.length > 0) {
            logStructured("warn", "gms_refresh_degraded", {
                freshBrackets: [...freshBrackets],
                failedCount: failedReasons.length,
                schemaWarnings,
            });
        }

        // Merge per bracket so a transient failure on one rank never wipes cached/snapshot data for it.
        const baseStats = cachedMeta?.rankStats ?? HERO_RANK_STATS;
        const rankStats = mergeRankStatsByBracket(baseStats, incoming, freshBrackets);
        const degradedBrackets = RANK_BRACKET_ORDER.filter((b) => !freshBrackets.has(b));

        lastSchemaWarnings = schemaWarnings;
        lastRefreshError = failedReasons.length > 0 ? failedReasons[0] : null;

        const now = Date.now();
        const next: LiveMetaCache = {
            fetchedAt: now,
            syncedAt: new Date(now).toISOString(),
            patchVersion: SYNC_INFO.patchVersion,
            rankStats,
            degradedBrackets,
            schemaWarnings,
            lastError: lastRefreshError,
        };
        cachedMeta = next;
        return next;
    } catch (err) {
        lastRefreshError = err instanceof Error ? err.message : String(err);
        logStructured("error", "gms_refresh_exception", { reason: lastRefreshError });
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
        const health = computeRankHealth(cachedMeta.rankStats);
        const defaultRank = resolveDefaultMetaRank(health);
        return {
            source: "live",
            patchVersion: cachedMeta.patchVersion,
            syncedAt: cachedMeta.syncedAt,
            revalidateSeconds: LIVE_META_CACHE_TTL_MS / 1000,
            defaultRank,
            lowSample: health[defaultRank].isLowSample,
            degradedBrackets: cachedMeta.degradedBrackets,
            schemaWarnings: cachedMeta.schemaWarnings,
            lastError: cachedMeta.lastError,
            rankStats: cachedMeta.rankStats,
        };
    }

    const health = computeRankHealth(HERO_RANK_STATS);
    const defaultRank = resolveDefaultMetaRank(health);
    return {
        source: "snapshot",
        patchVersion: SYNC_INFO.patchVersion,
        syncedAt: SYNC_INFO.syncedAt ?? null,
        revalidateSeconds: LIVE_META_CACHE_TTL_MS / 1000,
        defaultRank,
        lowSample: health[defaultRank].isLowSample,
        degradedBrackets: [...RANK_BRACKET_ORDER],
        schemaWarnings: lastSchemaWarnings,
        lastError: lastRefreshError,
        rankStats: HERO_RANK_STATS,
    };
}

export function getLiveMetaStatus(): Omit<LiveMetaSnapshot, "rankStats"> {
    if (cachedMeta) {
        const health = computeRankHealth(cachedMeta.rankStats);
        const defaultRank = resolveDefaultMetaRank(health);
        return {
            source: "live",
            patchVersion: cachedMeta.patchVersion,
            syncedAt: cachedMeta.syncedAt,
            revalidateSeconds: LIVE_META_CACHE_TTL_MS / 1000,
            defaultRank,
            lowSample: health[defaultRank].isLowSample,
            degradedBrackets: cachedMeta.degradedBrackets,
            schemaWarnings: cachedMeta.schemaWarnings,
            lastError: cachedMeta.lastError,
        };
    }

    const health = computeRankHealth(HERO_RANK_STATS);
    const defaultRank = resolveDefaultMetaRank(health);
    return {
        source: "snapshot",
        patchVersion: SYNC_INFO.patchVersion,
        syncedAt: SYNC_INFO.syncedAt ?? null,
        revalidateSeconds: LIVE_META_CACHE_TTL_MS / 1000,
        defaultRank,
        lowSample: health[defaultRank].isLowSample,
        degradedBrackets: [],
        schemaWarnings: lastSchemaWarnings,
        lastError: lastRefreshError,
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
