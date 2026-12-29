import officialSyncSlimRaw from "@/data/official-sync-slim.json";
import { HERO_ROSTER, HeroRosterEntry } from "@/data/hero-roster";
import { PATCH_2223_HERO_META } from "@/data/patch-meta";
import { HeroClass, LaneRole, PatchStatus, TierRank } from "@/types/mlbb";

export type RankBracket = "epic" | "legend" | "mythic" | "honor" | "glory";

export interface HeroRankStats {
    winRate: number;
    pickRate: number;
    banRate: number;
}

export interface RankBracketHealth {
    total: number;
    zeroOrExtremeCount: number;
    outlierCount: number;
    minWr: number;
    maxWr: number;
    isLowSample: boolean;
}

export interface HeroSummary {
    id: number;
    slug: string;
    name: string;
    classes: HeroClass[];
    roles: LaneRole[];
    specialty: string[];
    difficulty: 1 | 2 | 3;
    image?: string;
    accentColor: string;
    tier: TierRank;
    patchStatus?: PatchStatus;
    patchSummary?: string;
    stats: HeroRankStats & { mustBanReason?: string };
    topWeakAgainst: string[];
}

interface SlimOfficialHero {
    id: number;
    slug: string;
    name: string;
    classes: HeroClass[];
    roles: LaneRole[];
    specialty: string[];
    difficulty: 1 | 2 | 3;
    image?: string;
    stats?: HeroRankStats;
    statsMythic?: HeroRankStats;
    statsByRank?: Partial<Record<RankBracket, HeroRankStats>>;
    topWeakAgainst?: string[];
}

interface SlimOfficialSyncFile {
    syncedAt: string | null;
    patchVersion?: string;
    lanes: Partial<Record<LaneRole, string>>;
    heroes: SlimOfficialHero[];
}

export const ROLE_ACCENT: Record<LaneRole, string> = {
    gold: "#f5b942",
    exp: "#f97316",
    mid: "#38bdf8",
    jungle: "#a855f7",
    roam: "#2dd4bf",
};

export const TIER_BASE_STATS: Record<
    TierRank,
    { wr: number; pr: number; br: number }
> = {
    "S+": { wr: 54.0, pr: 2.8, br: 48.0 },
    S: { wr: 52.1, pr: 2.2, br: 16.5 },
    A: { wr: 50.6, pr: 1.5, br: 5.2 },
    B: { wr: 49.2, pr: 0.9, br: 1.4 },
    C: { wr: 47.8, pr: 0.5, br: 0.4 },
};

export const SLUG_ALIASES: Record<string, string> = {
    "popol-and-kupa": "popol-kupa",
};

const OFFICIAL_SYNC_SLIM = officialSyncSlimRaw as SlimOfficialSyncFile;
const SLIM_BY_SLUG = new Map(
    (OFFICIAL_SYNC_SLIM.heroes ?? []).map((h) => [h.slug, h])
);

export const RANK_BRACKET_ORDER: RankBracket[] = [
    "epic",
    "legend",
    "mythic",
    "honor",
    "glory",
];

export const HERO_RANK_STATS: Record<
    string,
    Partial<Record<RankBracket, HeroRankStats>>
> = Object.fromEntries(
    (OFFICIAL_SYNC_SLIM.heroes ?? []).map((h) => [
        h.slug,
        {
            ...(h.statsByRank ?? {}),
            ...(h.statsMythic && !h.statsByRank?.mythic ? { mythic: h.statsMythic } : {}),
            ...(h.stats && !h.statsByRank?.glory ? { glory: h.stats } : {}),
        },
    ])
);

function evaluateBracketHealthFromMap(
    statsMap: Record<string, Partial<Record<RankBracket, HeroRankStats>>>,
    bracket: RankBracket
): RankBracketHealth {
    const samples = Object.values(statsMap)
        .map((m) => m[bracket])
        .filter((x): x is HeroRankStats => Boolean(x));
    if (samples.length === 0) {
        return { total: 0, zeroOrExtremeCount: 0, outlierCount: 0, minWr: 0, maxWr: 0, isLowSample: true };
    }
    let zeroOrExtremeCount = 0;
    let outlierCount = 0;
    let minWr = Infinity;
    let maxWr = -Infinity;
    for (const st of samples) {
        if (st.winRate === 0 || st.winRate === 100) zeroOrExtremeCount++;
        if (st.winRate < 30 || st.winRate > 70) outlierCount++;
        if (st.winRate < minWr) minWr = st.winRate;
        if (st.winRate > maxWr) maxWr = st.winRate;
    }
    return {
        total: samples.length,
        zeroOrExtremeCount,
        outlierCount,
        minWr,
        maxWr,
        isLowSample: zeroOrExtremeCount >= 5 || outlierCount >= 5,
    };
}

export function computeRankHealth(
    statsMap: Record<string, Partial<Record<RankBracket, HeroRankStats>>>
): Record<RankBracket, RankBracketHealth> {
    return {
        epic: evaluateBracketHealthFromMap(statsMap, "epic"),
        legend: evaluateBracketHealthFromMap(statsMap, "legend"),
        mythic: evaluateBracketHealthFromMap(statsMap, "mythic"),
        honor: evaluateBracketHealthFromMap(statsMap, "honor"),
        glory: evaluateBracketHealthFromMap(statsMap, "glory"),
    };
}

export function resolveDefaultMetaRank(
    health: Record<RankBracket, RankBracketHealth>
): RankBracket {
    return (
        (["glory", "honor", "mythic", "legend", "epic"] as RankBracket[]).find(
            (rk) => !health[rk].isLowSample
        ) ?? "mythic"
    );
}

export const RANK_BRACKET_HEALTH: Record<RankBracket, RankBracketHealth> =
    computeRankHealth(HERO_RANK_STATS);

// Automatically pick the highest rank bracket with healthy sample size
// (falls back from Glory+ to Mythic right after season reset, promotes back automatically later).
export const DEFAULT_META_RANK: RankBracket =
    resolveDefaultMetaRank(RANK_BRACKET_HEALTH);

export function computeTierFromLiveStats(
    winRate: number,
    banRate: number,
    fallback: TierRank,
    pickRate?: number
): TierRank {
    if (!Number.isFinite(winRate) || winRate <= 0) return fallback;
    const pr = typeof pickRate === "number" && Number.isFinite(pickRate) ? pickRate : 1.0;
    if (banRate >= 35 || (winRate >= 53.8 && banRate >= 10) || (winRate >= 53.0 && pr >= 1.5 && banRate >= 8)) {
        return "S+";
    }
    if (banRate >= 15 || (winRate >= 51.8 && (pr >= 0.7 || banRate >= 5)) || (winRate >= 53.2 && pr >= 0.35)) {
        return "S";
    }
    if (banRate >= 4 || (winRate >= 49.8 && (pr >= 0.4 || banRate >= 1.5)) || winRate >= 51.5) {
        return "A";
    }
    if (winRate >= 48.0) return "B";
    return "C";
}

function activeRankLabelText(): string {
    return DEFAULT_META_RANK === "glory"
        ? "Mythical Glory+"
        : DEFAULT_META_RANK === "honor"
            ? "Mythical Honor"
            : DEFAULT_META_RANK === "mythic"
                ? "Mythic"
                : DEFAULT_META_RANK === "legend"
                    ? "Legend"
                    : "Epic";
}

function toHeroSummary(entry: HeroRosterEntry): HeroSummary {
    const canonicalSlug = SLUG_ALIASES[entry.slug] ?? entry.slug;
    const official = SLIM_BY_SLUG.get(canonicalSlug);
    const patchMeta = PATCH_2223_HERO_META[canonicalSlug];
    const fallbackTier = entry.defaultTier ?? "A";
    const base = TIER_BASE_STATS[fallbackTier];
    const jitter = ((entry.id * 7) % 15) / 10 - 0.7;

    const rawDefaultStats =
        HERO_RANK_STATS[canonicalSlug]?.[DEFAULT_META_RANK] ??
        official?.statsMythic ??
        official?.stats;

    const stats: HeroRankStats = rawDefaultStats
        ? {
            winRate: rawDefaultStats.winRate,
            pickRate: rawDefaultStats.pickRate,
            banRate: rawDefaultStats.banRate,
        }
        : {
            winRate: Number((base.wr + jitter).toFixed(1)),
            pickRate: Number(Math.max(0.3, base.pr + jitter * 0.4).toFixed(1)),
            banRate: Number(Math.max(0.2, base.br + jitter * 2).toFixed(1)),
        };

    const liveTier = rawDefaultStats
        ? computeTierFromLiveStats(stats.winRate, stats.banRate, fallbackTier, stats.pickRate)
        : fallbackTier;

    const patchVersion = OFFICIAL_SYNC_SLIM.patchVersion ?? "2.2.38";
    const mustBanReason =
        stats.banRate >= 25 || liveTier === "S+"
            ? patchMeta?.summary ??
            `Tekanan ban ${stats.banRate.toFixed(1)}% (WR ${stats.winRate.toFixed(1)}%) di ${activeRankLabelText()} Patch ${patchVersion}.`
            : undefined;

    return {
        id: official?.id || entry.id,
        slug: canonicalSlug,
        name: official?.name || entry.name,
        classes: official?.classes.length ? official.classes : entry.classes,
        roles: official?.roles.length ? official.roles : entry.roles,
        specialty: official?.specialty ?? [],
        difficulty: official?.difficulty ?? (entry.classes.includes("Assassin") ? 3 : 2),
        image: official?.image,
        accentColor: ROLE_ACCENT[entry.roles[0]],
        tier: liveTier,
        patchStatus: patchMeta?.status,
        patchSummary: patchMeta?.summary,
        stats: {
            ...stats,
            mustBanReason,
        },
        topWeakAgainst: official?.topWeakAgainst ?? [],
    };
}

const BASE_SUMMARIES: HeroSummary[] = HERO_ROSTER.map(toHeroSummary);
const EXISTING_SLUGS = new Set(BASE_SUMMARIES.map((h) => h.slug));

const EXTRA_SUMMARIES: HeroSummary[] = (OFFICIAL_SYNC_SLIM.heroes ?? [])
    .filter((oh) => !EXISTING_SLUGS.has(oh.slug))
    .map((oh) =>
        toHeroSummary({
            id: oh.id || BASE_SUMMARIES.length + 1,
            slug: oh.slug,
            name: oh.name,
            classes: oh.classes.length > 0 ? oh.classes : ["Fighter"],
            roles: oh.roles.length > 0 ? oh.roles : ["exp"],
            releaseYear: 2026,
            defaultTier: "S",
        })
    );

export const HEROES_LITE: HeroSummary[] = [...BASE_SUMMARIES, ...EXTRA_SUMMARIES].sort(
    (a, b) => a.id - b.id
);

export const HERO_LITE_MAP: Record<string, HeroSummary> = Object.fromEntries(
    HEROES_LITE.map((hero) => [hero.slug, hero])
);

export const RANK_BRACKET_META: Record<
    RankBracket,
    {
        label: string;
        shortLabel: string;
        range: string;
        isHonorBattlefield: boolean;
        banRule: string;
        battlefieldNote: string;
        skillNote: string;
    }
> = {
    epic: {
        label: "Epic",
        shortLabel: "Epic",
        range: "Di bawah Mythic (bigrank 5)",
        isHonorBattlefield: false,
        banRule: "Draft Pick Standar",
        battlefieldNote: "Aturan Battlefield standar (Siege Minion Gold Lane +40% Gold).",
        skillNote: "Semua angka skill hero memakai nilai standar tanpa modifikasi Mythical Honor Battlefield.",
    },
    legend: {
        label: "Legend",
        shortLabel: "Legend",
        range: "Di bawah Mythic (bigrank 6)",
        isHonorBattlefield: false,
        banRule: "Draft Pick Standar",
        battlefieldNote: "Aturan Battlefield standar (Siege Minion Gold Lane +40% Gold).",
        skillNote: "Semua angka skill hero memakai nilai standar; mulai banyak counter-pick tapi makro masih variatif.",
    },
    mythic: {
        label: "Mythic",
        shortLabel: "Mythic",
        range: "0-24 Bintang (bigrank 7)",
        isHonorBattlefield: false,
        banRule: "10 Ban Penuh",
        battlefieldNote: "Sistem 10 Ban penuh aktif; ekonomi Gold Lane masih di aturan standar (+40% Siege Gold).",
        skillNote: "Angka skill hero masih standar; dominasi bergeser ke hero objektif & teamfight terkoordinasi.",
    },
    honor: {
        label: "Mythical Honor",
        shortLabel: "Honor",
        range: "25-49 Bintang (bigrank 8)",
        isHonorBattlefield: true,
        banRule: "10 Ban Penuh · Honor Battlefield",
        battlefieldNote: "Mythical Honor Battlefield aktif (Patch 2.2.38): Bonus Gold Siege Minion Gold Lane +60% di early game & penyesuaian hero khusus Honor.",
        skillNote: "Penyesuaian skill khusus Honor (Patch 2.2.38): CD Skill 2 Ixia turun 11-9 dtk -> 9-7 dtk (Melissa dihapus karena buff-nya kini berlaku di semua rank).",
    },
    glory: {
        label: "Glory & Immortal",
        shortLabel: "Glory+",
        range: "50+ & 100+ Bintang (bigrank 9)",
        isHonorBattlefield: true,
        banRule: "10 Ban Penuh · Honor Battlefield",
        battlefieldNote: "Mythical Honor Battlefield aktif (API resmi Moonton menggabungkan statistik Glory & Immortal di bigrank 9): Siege Gold Lane +60% di early game.",
        skillNote: "Penyesuaian skill khusus Honor (Patch 2.2.38): CD Skill 2 Ixia 11-9 dtk -> 9-7 dtk, dengan prioritas ban ekstrem pada hero makro & mobilitas tinggi.",
    },
};

export const SYNC_INFO = {
    patchVersion: OFFICIAL_SYNC_SLIM.patchVersion ?? "2.2.38",
    syncedAt: OFFICIAL_SYNC_SLIM.syncedAt,
    heroCount: HEROES_LITE.length,
};

export const TIER_ORDER = ["S+", "S", "A", "B", "C"] as const;
