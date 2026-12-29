import { HEROES, HERO_MAP, type HeroRankStats, computeTierFromLiveStats } from "@/data/heroes";
import { BATTLE_SPELLS } from "@/data/emblems";
import {
    INDEXED_ITEM_MAP,
    analyzeHeroDNA,
    findExistingSlotForNeed,
    hasDuplicateUniquePassive,
    isDeadDefenseSlot,
    pickBestBootsForMatchup,
    pickBestItemForNeed,
    scoreDynamicEmblem5v5,
} from "@/lib/semantic-analyzer";
import {
    DraftOptions,
    DraftRecommendation,
    EnemyThreatSummary,
    Hero,
    LaneRole,
    PlaystyleTag,
    TierRank,
} from "@/types/mlbb";

const TIER_SCORE: Record<TierRank, number> = {
    "S+": 22,
    S: 15,
    A: 9,
    B: 3,
    C: -4,
};

const TAG_LABELS: Record<PlaystyleTag, string> = {
    "high-mobility": "Mobilitas Tinggi",
    "anti-tank": "Anti-Tank",
    "burst-damage": "Burst Damage",
    "heavy-cc": "CC Berat",
    "dive-assassin": "Dive Backline",
    "sustain-regen": "Sustain/Regen",
    "poke-range": "Poke Jarak Jauh",
    "cc-immune": "Anti-CC",
    "anti-dash": "Anti-Dash",
    "tanky-frontline": "Frontline Tebal",
    "shield-heal": "Shield/Heal",
};

/**
 * Menganalisis pola ancaman dari 1 sampai 5 hero musuh yang dipilih.
 */
export function analyzeEnemyComposition(
    enemySlugs: string[]
): EnemyThreatSummary {
    const enemies = enemySlugs
        .map((slug) => HERO_MAP[slug])
        .filter((h): h is Hero => Boolean(h));

    let physicalCount = 0;
    let magicCount = 0;
    let heavyCCCount = 0;
    let suppressCount = 0;
    let diveCount = 0;
    let tankyCount = 0;
    let sustainCount = 0;
    let highMobilityCount = 0;

    for (const enemy of enemies) {
        if (enemy.damageType === "physical" || enemy.damageType === "mixed") physicalCount++;
        if (
            enemy.damageType === "magic" ||
            enemy.damageType === "mixed" ||
            enemy.classes.includes("Mage")
        ) {
            magicCount++;
        }
        if (hasUnpurifiableCc(enemy)) {
            suppressCount++;
        } else if (hasSignificantHardCc(enemy)) {
            heavyCCCount++;
        }
        if (enemy.tags.includes("dive-assassin")) diveCount++;
        if (enemy.tags.includes("tanky-frontline")) tankyCount++;
        if (
            enemy.tags.includes("sustain-regen") ||
            enemy.tags.includes("shield-heal")
        ) {
            sustainCount++;
        }
        if (enemy.tags.includes("high-mobility")) highMobilityCount++;
    }

    const warnings: string[] = [];
    if (heavyCCCount >= 2) {
        warnings.push(
            `Musuh punya ${heavyCCCount} hero CC berat (non-Suppress) — waspadai lock teamfight.`
        );
    }
    if (diveCount >= 2) {
        warnings.push(
            `Musuh punya ${diveCount} diver/assassin — backline tanpa escape sangat rentan.`
        );
    }
    if (tankyCount >= 2) {
        warnings.push(
            `Komposisi musuh tebal (${tankyCount} frontliner) — butuh damage % HP atau penetrasi.`
        );
    }
    if (sustainCount >= 2) {
        warnings.push(
            `Musuh banyak regen/shield (${sustainCount} hero) — wajib siapkan item Anti-Heal.`
        );
    }
    if (highMobilityCount >= 2) {
        warnings.push(
            `Musuh sangat lincah (${highMobilityCount} hero dash) — efektif dilawan hero Anti-Dash / lock CC.`
        );
    }

    return {
        totalEnemies: enemies.length,
        physicalCount,
        magicCount,
        heavyCCCount,
        suppressCount,
        diveCount,
        tankyCount,
        sustainCount,
        highMobilityCount,
        warnings,
    };
}

/**
 * Mesin rekomendasi adaptif untuk Solo/Duo/Trio + First/Second Pick + S1/S2-3/S4-5.
 */
export interface TeamPowerCurve {
    early: number;
    mid: number;
    late: number;
}

export interface DraftMatchupAnalysis {
    allyCurve: TeamPowerCurve | null;
    enemyCurve: TeamPowerCurve | null;
    earlyDiff: number;
    midDiff: number;
    lateDiff: number;
    tempoVerdict: string;
    warnings: string[];
    strengths: string[];
    allyCount: number;
    enemyCount: number;
    includesPreviewPick: boolean;
}

function getHeroPowerCurve(hero: Hero): TeamPowerCurve {
    const pts = hero.winRateByDuration;
    const fallback = hero.stats.winRate || 50;
    if (!pts || pts.length === 0) {
        return { early: fallback, mid: fallback, late: fallback };
    }
    const avg = (arr: number[]) =>
        arr.length > 0 ? arr.reduce((a, b) => a + b, 0) / arr.length : fallback;
    const earlyPts = pts.filter((x) => /^(6-8|8-10|10-12)/.test(x.phase)).map((x) => x.winRate);
    const midPts = pts.filter((x) => /^(12-14|14-16)/.test(x.phase)).map((x) => x.winRate);
    const latePts = pts.filter((x) => /^(16-18|18-20|20m)/.test(x.phase)).map((x) => x.winRate);
    return {
        early: Number(avg(earlyPts).toFixed(1)),
        mid: Number(avg(midPts).toFixed(1)),
        late: Number(avg(latePts).toFixed(1)),
    };
}

function avgTeamCurve(list: Hero[]): TeamPowerCurve | null {
    if (list.length === 0) return null;
    const curves = list.map(getHeroPowerCurve);
    const mean = (fn: (c: TeamPowerCurve) => number) =>
        Number((curves.reduce((s, c) => s + fn(c), 0) / curves.length).toFixed(1));
    return { early: mean((c) => c.early), mid: mean((c) => c.mid), late: mean((c) => c.late) };
}

const ALL_LANES: LaneRole[] = ["gold", "exp", "mid", "jungle", "roam"];

const LANE_SHORT_LABEL: Record<LaneRole, string> = {
    gold: "Gold",
    exp: "EXP",
    mid: "Mid",
    jungle: "Jungle",
    roam: "Roam",
};

export interface EnemyLaneAssignment {
    hero: Hero;
    role: LaneRole;
    isManual: boolean;
    isFlex: boolean;
    isOffRole: boolean;
    possibleRoles: LaneRole[];
}

export interface EnemyLaneAssignmentResult {
    assignments: EnemyLaneAssignment[];
    byRole: Partial<Record<LaneRole, EnemyLaneAssignment>>;
    bySlug: Record<string, EnemyLaneAssignment>;
    flexCount: number;
}

export type LaneVerdict = "Unggul Lane" | "Seimbang" | "Kalah Lane";

export interface LaneMatchup1v1 {
    opponent: Hero;
    role: LaneRole;
    verdict: LaneVerdict;
    scoreDelta: number;
    earlyDiff: number;
    headline: string;
    tip: string;
}

export interface DraftOptionsWithLanes extends DraftOptions {
    enemyLaneOverrides?: Partial<Record<string, LaneRole>>;
    statsOverride?: Partial<Record<string, HeroRankStats>>;
}

function getOffRoleAffinity(hero: Hero, role: LaneRole): number {
    const primary = hero.classes[0];
    if (primary === "Marksman") return role === "gold" ? -10 : role === "jungle" ? -20 : role === "mid" ? -32 : -45;
    if (primary === "Mage") return role === "mid" ? -10 : role === "roam" ? -22 : role === "exp" ? -28 : role === "gold" ? -30 : -45;
    if (primary === "Assassin") return role === "jungle" ? -10 : role === "exp" ? -24 : role === "mid" ? -28 : role === "roam" ? -34 : -42;
    if (primary === "Fighter") return role === "exp" ? -10 : role === "jungle" ? -20 : role === "roam" ? -24 : role === "gold" ? -34 : -40;
    if (primary === "Tank") return role === "roam" ? -10 : role === "exp" ? -18 : role === "jungle" ? -22 : -45;
    if (primary === "Support") return role === "roam" ? -10 : role === "mid" ? -20 : -45;
    return -40;
}

function getHeroLaneScore(
    hero: Hero,
    role: LaneRole,
    manualRole?: LaneRole
): number {
    if (manualRole) {
        return manualRole === role ? 1000 : -500;
    }
    const idx = hero.roles.indexOf(role);
    if (idx === 0) {
        // Hero 1-role diprioritaskan lebih tinggi agar hero multi-role/flex bergeser otomatis ke role sekundernya
        return hero.roles.length === 1 ? 115 : 100;
    }
    if (idx === 1) return 66;
    if (idx >= 2) return 44;
    return getOffRoleAffinity(hero, role);
}

/**
 * Memetakan 1-5 hero musuh ke 5 lane MLBB secara eksplisit menggunakan maximum-weight matching
 * (bipartite backtracking 5! = 120 permutasi) dengan dukungan override manual untuk hero flex.
 */
export function inferEnemyLaneAssignments(
    enemySlugs: string[],
    overrides: Partial<Record<string, LaneRole>> = {}
): EnemyLaneAssignmentResult {
    const enemies = enemySlugs
        .slice(0, 5)
        .map((slug) => HERO_MAP[slug])
        .filter((h): h is Hero => Boolean(h));

    if (enemies.length === 0) {
        return { assignments: [], byRole: {}, bySlug: {}, flexCount: 0 };
    }

    // Pastikan tidak ada 2 manual override di lane yang sama (override terakhir menang)
    const cleanOverrides: Partial<Record<string, LaneRole>> = {};
    const usedManualLanes = new Set<LaneRole>();
    for (let i = enemies.length - 1; i >= 0; i--) {
        const slug = enemies[i].slug;
        const ov = overrides[slug];
        if (ov && !usedManualLanes.has(ov)) {
            cleanOverrides[slug] = ov;
            usedManualLanes.add(ov);
        }
    }

    let bestScore = -Infinity;
    let bestRoles: LaneRole[] = [];
    const current: LaneRole[] = new Array(enemies.length);
    const used = new Set<LaneRole>();

    const dfs = (idx: number, accScore: number) => {
        if (idx === enemies.length) {
            if (accScore > bestScore) {
                bestScore = accScore;
                bestRoles = [...current];
            }
            return;
        }
        const hero = enemies[idx];
        const manual = cleanOverrides[hero.slug];
        const laneOrder = manual
            ? [manual, ...ALL_LANES.filter((r) => r !== manual)]
            : ALL_LANES;

        for (const lane of laneOrder) {
            if (used.has(lane)) continue;
            used.add(lane);
            current[idx] = lane;
            dfs(idx + 1, accScore + getHeroLaneScore(hero, lane, manual));
            used.delete(lane);
            if (manual === lane) break;
        }
    };

    dfs(0, 0);

    const assignments: EnemyLaneAssignment[] = enemies.map((hero, i) => {
        const role = bestRoles[i] ?? hero.roles[0] ?? "exp";
        const isManual = Boolean(cleanOverrides[hero.slug]);
        const isOffRole = !hero.roles.includes(role);
        const possibleRoles: LaneRole[] = [
            ...hero.roles,
            ...ALL_LANES.filter((r) => !hero.roles.includes(r)),
        ];
        return {
            hero,
            role,
            isManual,
            isFlex: hero.roles.length > 1,
            isOffRole,
            possibleRoles,
        };
    });

    const byRole: Partial<Record<LaneRole, EnemyLaneAssignment>> = {};
    const bySlug: Record<string, EnemyLaneAssignment> = {};
    for (const item of assignments) {
        byRole[item.role] = item;
        bySlug[item.hero.slug] = item;
    }

    return {
        assignments,
        byRole,
        bySlug,
        flexCount: assignments.filter((a) => a.isFlex).length,
    };
}

/**
 * Menghitung duel 1v1 laning phase spesifik antara kandidat pick dan lawan lane langsungnya.
 */
export function evaluateLaneMatchup1v1(
    candidate: Hero,
    laneOpponent: Hero,
    role: LaneRole
): LaneMatchup1v1 {
    let scoreDelta = 0;
    const pros: string[] = [];
    const cons: string[] = [];

    // 1. Direct counter match (bobot tertinggi untuk duel 1v1)
    const directStrong = candidate.counters.strongAgainst.find(
        (c) => c.heroSlug === laneOpponent.slug
    );
    const reverseStrong = !directStrong
        ? laneOpponent.counters.weakAgainst.find((c) => c.heroSlug === candidate.slug)
        : undefined;
    if (directStrong || reverseStrong) {
        scoreDelta += directStrong ? 14 : 11;
        pros.push("Counter langsung di lane");
    }

    const directWeak = candidate.counters.weakAgainst.find(
        (c) => c.heroSlug === laneOpponent.slug
    );
    const reverseWeak = !directWeak
        ? laneOpponent.counters.strongAgainst.find((c) => c.heroSlug === candidate.slug)
        : undefined;
    if (directWeak || reverseWeak) {
        scoreDelta -= directWeak ? 14 : 11;
        cons.push(`Rawan kalah trade vs ${laneOpponent.name}`);
    }

    // 2. Selisih kurva Early-Game (menit 0-12 penentu laning phase)
    const candCurve = getHeroPowerCurve(candidate);
    const oppCurve = getHeroPowerCurve(laneOpponent);
    const earlyDiff = Number((candCurve.early - oppCurve.early).toFixed(1));
    if (earlyDiff >= 2.5) {
        scoreDelta += 5;
        pros.push(`Early lebih kuat (+${earlyDiff}%)`);
    } else if (earlyDiff <= -2.5) {
        scoreDelta -= 5;
        cons.push(`Early lebih lemah (${earlyDiff}%)`);
    }

    // 3. Kesesuaian tag 1v1 langsung
    let tagNet = 0;
    for (const tag of laneOpponent.tags) {
        if (candidate.strongAgainstTags.includes(tag)) tagNet += 1;
        if (candidate.weakAgainstTags.includes(tag)) tagNet -= 1;
    }
    if (tagNet >= 2) {
        scoreDelta += 6;
        pros.push("Unggul pola trade 1v1");
    } else if (tagNet === 1) {
        scoreDelta += 3;
    } else if (tagNet <= -2) {
        scoreDelta -= 6;
        cons.push("Kalah kecocokan mekanik lane");
    } else if (tagNet === -1) {
        scoreDelta -= 3;
    }

    // 4. Dinamika khusus per lane (EXP / Gold / Mid / Jungle / Roam)
    if (role === "exp") {
        if (
            (candidate.tags.includes("anti-tank") || candidate.damageType === "true") &&
            (laneOpponent.tags.includes("tanky-frontline") || laneOpponent.tags.includes("sustain-regen"))
        ) {
            scoreDelta += 4;
            pros.push("Menembus sustain/armor EXP lawan");
        }
        if (candidate.tags.includes("anti-dash") && laneOpponent.tags.includes("high-mobility")) {
            scoreDelta += 5;
            pros.push("Mematikan mobilitas dash lawan");
        }
        if (
            candidate.tags.includes("sustain-regen") &&
            !laneOpponent.tags.includes("sustain-regen") &&
            !laneOpponent.tags.includes("anti-tank")
        ) {
            scoreDelta += 3;
            pros.push("Unggul sustain duel wave");
        }
    } else if (role === "gold") {
        if (
            candidate.tags.includes("poke-range") &&
            !laneOpponent.tags.includes("poke-range") &&
            !laneOpponent.tags.includes("dive-assassin")
        ) {
            scoreDelta += 4;
            pros.push("Unggul jangkauan poke Gold Lane");
        }
        if (
            candidate.tags.includes("high-mobility") &&
            (laneOpponent.tags.includes("burst-damage") || laneOpponent.tags.includes("heavy-cc"))
        ) {
            scoreDelta += 3;
            pros.push("Mudah menghindar dari burst lane");
        }
        if (
            laneOpponent.tags.includes("shield-heal") &&
            candidate.slug === "esmeralda"
        ) {
            scoreDelta += 6;
            pros.push("Menyerap shield lawan di lane");
        }
    } else if (role === "mid") {
        if (
            (candidate.tags.includes("heavy-cc") || candidate.tags.includes("anti-dash")) &&
            laneOpponent.tags.includes("high-mobility")
        ) {
            scoreDelta += 4;
            pros.push("Mengunci rotasi Mid lincah");
        }
        if (
            candidate.tags.includes("poke-range") &&
            !laneOpponent.tags.includes("high-mobility") &&
            !laneOpponent.tags.includes("poke-range")
        ) {
            scoreDelta += 3;
            pros.push("Unggul clear wave & zoning Mid");
        }
    } else if (role === "jungle") {
        if (
            candidate.tags.includes("cc-immune") &&
            laneOpponent.tags.includes("heavy-cc")
        ) {
            scoreDelta += 4;
            pros.push("Sulit dihentikan saat kontes Turtle");
        }
        if (
            candidate.tags.includes("anti-tank") &&
            laneOpponent.tags.includes("tanky-frontline")
        ) {
            scoreDelta += 4;
            pros.push("Cepat melumat Jungler Tank lawan");
        }
    } else if (role === "roam") {
        if (
            candidate.tags.includes("cc-immune") &&
            laneOpponent.tags.includes("heavy-cc")
        ) {
            scoreDelta += 6;
            pros.push("Mematahkan inisiasi Setter lawan");
        }
        if (
            candidate.tags.includes("heavy-cc") &&
            laneOpponent.tags.includes("shield-heal") &&
            !laneOpponent.tags.includes("tanky-frontline")
        ) {
            scoreDelta += 4;
            pros.push("Pick-off Support healer lawan");
        }
    }

    const clamped = Math.max(-20, Math.min(22, Math.round(scoreDelta)));
    let verdict: LaneVerdict = "Seimbang";
    if (clamped >= 6) verdict = "Unggul Lane";
    else if (clamped <= -6) verdict = "Kalah Lane";

    const laneName = LANE_SHORT_LABEL[role];
    let headline = `Duel 1v1 ${laneName} vs ${laneOpponent.name} relatif seimbang`;
    let tip = `Jaga tempo clear wave melawan ${laneOpponent.name} (${laneName}) dan manfaatkan bantuan rotasi Mid/Roamer sebelum kontes objektif.`;

    if (verdict === "Unggul Lane") {
        const keyPro = pros[0] ?? "Keunggulan mekanik 1v1";
        headline = `${keyPro} melawan ${laneOpponent.name} (${laneName})`;
        tip =
            role === "jungle"
                ? `${keyPro} — tekan kontes Lithowanderer & Turtle pertama melawan ${laneOpponent.name}.`
                : role === "roam"
                    ? `${keyPro} — kuasai semak sungai lebih dulu untuk membatasi pergerakan ${laneOpponent.name}.`
                    : `${keyPro} — ambil prioritas wave awal untuk zoning ${laneOpponent.name} dan unggul rotasi Turtle.`;
    } else if (verdict === "Kalah Lane") {
        const keyCon = cons[0] ?? `Kalah trade awal vs ${laneOpponent.name}`;
        headline = `${keyCon} di ${laneName}`;
        tip =
            role === "jungle"
                ? `${keyCon} — hindari duel 1v1 mentah di sungai, lakukan cross-map gank berlawanan arah ${laneOpponent.name}.`
                : role === "roam"
                    ? `${keyCon} — fokus buka vision defensif dan tunggu momentum counter-engage daripada memaksa duel awal.`
                    : `${keyCon} — tahan freeze wave dekat turret, hindari trade panjang sebelum item core/level 4 jadi.`;
    }

    return {
        opponent: laneOpponent,
        role,
        verdict,
        scoreDelta: clamped,
        earlyDiff,
        headline,
        tip,
    };
}

export function recommendDraftPicks(
    options: DraftOptionsWithLanes
): DraftRecommendation[] {
    const {
        userRole,
        enemySlugs,
        bannedSlugs = [],
        allySlugs = [],
        partyMode = "solo",
        pickSide = "second",
        pickSlot = "mid",
        enemyLaneOverrides,
        statsOverride,
    } = options;

    const resolveHero = (hero: Hero): Hero => {
        const ov = statsOverride?.[hero.slug];
        if (!ov || !Number.isFinite(ov.winRate) || ov.winRate <= 0 || ov.winRate >= 100) {
            return hero;
        }
        return {
            ...hero,
            stats: { ...hero.stats, ...ov },
            tier: computeTierFromLiveStats(ov.winRate, ov.banRate, hero.tier, ov.pickRate),
        };
    };

    const enemies = enemySlugs
        .map((slug) => HERO_MAP[slug])
        .filter((h): h is Hero => Boolean(h));

    const allies = allySlugs
        .map((slug) => HERO_MAP[slug])
        .filter((h): h is Hero => Boolean(h));

    const threat = analyzeEnemyComposition(enemySlugs);
    const enemyLanes = inferEnemyLaneAssignments(enemySlugs, enemyLaneOverrides);
    const directLaneEnemy = enemyLanes.byRole[userRole]?.hero;
    const isBlindOrEarly = enemies.length <= 2 || pickSlot === "early";
    const isMidDraft = enemies.length >= 1 && enemies.length <= 3;

    const candidates = HEROES.filter(
        (hero) =>
            hero.roles.includes(userRole) &&
            !enemySlugs.includes(hero.slug) &&
            !bannedSlugs.includes(hero.slug) &&
            !allySlugs.includes(hero.slug)
    ).map(resolveHero);

    const results: Array<DraftRecommendation & { _rawScore: number }> = candidates.map((candidate) => {
        let score = 46 + TIER_SCORE[candidate.tier];
        const reasons: string[] = [];
        const risks: string[] = [];

        const isBrokenMeta =
            candidate.tier === "S+" ||
            candidate.stats.banRate >= 35 ||
            candidate.stats.winRate >= 53.5;

        // 1. Bonus Meta Rusak / Hero Sakit (terutama krusial di S1 & S2-S3 saat masih terbuka)
        if (isBrokenMeta) {
            const brokenBonus =
                pickSlot === "early" ? 16 : pickSlot === "mid" ? 12 : 7;
            score += brokenBonus;
            reasons.push(
                `Hero Meta Rusak Tier ${candidate.tier} (WR ${candidate.stats.winRate}% · Ban ${candidate.stats.banRate}%) — wajib diamankan jika lepas.`
            );
        } else if (candidate.tier === "S") {
            score += 6;
            reasons.push(
                `Meta sangat kuat Tier S (WR ${candidate.stats.winRate}%) dan konsisten di Ranked.`
            );
        }

        // 2. Penyesuaian Mode Main (Solo vs Duo vs Trio vs 5-Man)
        if (partyMode === "solo") {
            if (
                candidate.tags.includes("high-mobility") ||
                candidate.tags.includes("cc-immune") ||
                candidate.tags.includes("sustain-regen")
            ) {
                score += 7;
                if (reasons.length < 3) {
                    reasons.push(
                        "Cocok Solo Queue: mandiri & punya alat bertahan hidup tanpa terlalu bergantung Roamer."
                    );
                }
            }
            if (
                (userRole === "gold" || userRole === "mid") &&
                !candidate.tags.includes("high-mobility") &&
                !candidate.tags.includes("cc-immune") &&
                threat.diveCount >= 1
            ) {
                score -= 5;
                risks.push(
                    "Di Solo Queue tanpa komunikasi, hero minim escape rentan kena culik musuh."
                );
            }
        } else if (partyMode === "five") {
            const fiveManPower =
                candidate.tags.includes("heavy-cc") ||
                candidate.tags.includes("shield-heal") ||
                candidate.tags.includes("anti-dash") ||
                candidate.roles.length > 1;
            if (fiveManPower) {
                score += 12;
                reasons.push(
                    "Sangat kuat di 5-Man: maksimal untuk wombo-combo, rotasi objektif serentak, dan strategi flex draft."
                );
            }
        } else {
            // Duo / Trio lebih maksimal dengan hero inisiator, kombo CC, atau utility teamfight
            const comboFriendly =
                candidate.tags.includes("heavy-cc") ||
                candidate.tags.includes("shield-heal") ||
                candidate.tags.includes("dive-assassin") ||
                candidate.tags.includes("anti-dash");
            if (comboFriendly) {
                score += partyMode === "trio" ? 10 : 7;
                reasons.push(
                    `Sinergi ${partyMode.toUpperCase()} kuat: mudah eksekusi gank & kombo teamfight terkoordinasi.`
                );
            }
        }

        // 3. Keamanan Blind Pick (S1 atau S2-S3 saat musuh masih punya 3+ slot pick)
        const isRiskyEarlyPick =
            candidate.weakAgainstTags.includes("anti-dash") &&
            candidate.tags.includes("high-mobility") &&
            !bannedSlugs.includes("phoveus") &&
            !bannedSlugs.includes("khufra");

        if (isBlindOrEarly) {
            // Hero fleksibel multi-role atau punya self-peel lebih aman diambil awal
            if (candidate.roles.length > 1) {
                score += 6;
                reasons.push(
                    `Flex pick (${candidate.roles.join("/").toUpperCase()}) — menyamarkan draft tim di fase awal.`
                );
            }
            if (pickSide === "first" && pickSlot === "early" && enemies.length === 0) {
                if (candidate.roles.length > 1 || candidate.tags.includes("cc-immune")) {
                    score += 5;
                }
                if (candidate.counters.weakAgainst.length >= 4 && !isBrokenMeta) {
                    score -= 6;
                    risks.push("Sebagai First Pick S1, hero ini punya banyak opsi hard counter terbuka di tim lawan.");
                }
            }
            if (isRiskyEarlyPick && pickSlot !== "last" && !isBrokenMeta) {
                score -= pickSide === "first" ? 9 : 6;
                risks.push(
                    "Masih rawan di-counter Phoveus/Khufra jika musuh belum pick EXP/Roam."
                );
            }
        }

        // 3b. Evaluasi Duel 1v1 Laning Phase terhadap lawan lane langsung (hasil inferensi/override)
        if (directLaneEnemy) {
            const lane1v1 = evaluateLaneMatchup1v1(candidate, directLaneEnemy, userRole);
            score += Math.round(lane1v1.scoreDelta * 0.75);
            if (lane1v1.verdict === "Unggul Lane") {
                reasons.unshift(
                    `1v1 ${LANE_SHORT_LABEL[userRole]} vs ${directLaneEnemy.name}: ${lane1v1.headline}.`
                );
            } else if (lane1v1.verdict === "Kalah Lane") {
                risks.unshift(
                    `1v1 ${LANE_SHORT_LABEL[userRole]} vs ${directLaneEnemy.name}: ${lane1v1.headline}.`
                );
            }
        }

        // 4. Hard Counter Langsung terhadap musuh yang sudah di-pick (1-5 hero)
        let directCounterHits = 0;
        const counterWeight =
            pickSide === "second" && pickSlot === "last"
                ? 28
                : enemies.length >= 3 || pickSlot === "last"
                    ? 24
                    : 18;

        const secondPickBoost = pickSide === "second" && enemies.length === 1 ? 4 : 0;
        for (const enemy of enemies) {
            const strongRef = candidate.counters.strongAgainst.find(
                (c) => c.heroSlug === enemy.slug
            );
            const reverseStrongRef = !strongRef
                ? enemy.counters.weakAgainst.find((c) => c.heroSlug === candidate.slug)
                : undefined;
            if (strongRef || reverseStrongRef) {
                directCounterHits++;
                score += (strongRef ? counterWeight : Math.round(counterWeight * 0.85)) + secondPickBoost;
                reasons.push("Counter " + enemy.name + ": " + (strongRef ?? reverseStrongRef)!.reason);
            }

            const weakRef = candidate.counters.weakAgainst.find(
                (c) => c.heroSlug === enemy.slug
            );
            const reverseWeakRef = !weakRef
                ? enemy.counters.strongAgainst.find((c) => c.heroSlug === candidate.slug)
                : undefined;
            if (weakRef || reverseWeakRef) {
                score -= weakRef ? 22 : 18;
                risks.push("Rawan melawan " + enemy.name + ": " + (weakRef ?? reverseWeakRef)!.reason);
            }
        }

        // 5. Analisis kesesuaian Playstyle Tag terhadap musuh yang sudah terlihat
        const matchedStrongTags = new Set<PlaystyleTag>();
        const matchedWeakTags = new Set<PlaystyleTag>();

        for (const enemy of enemies) {
            for (const tag of enemy.tags) {
                if (candidate.strongAgainstTags.includes(tag)) {
                    score += enemies.length <= 2 ? 8 : 7;
                    matchedStrongTags.add(tag);
                }
                if (candidate.weakAgainstTags.includes(tag)) {
                    score -= 6;
                    matchedWeakTags.add(tag);
                }
            }
        }

        if (matchedStrongTags.size > 0 && reasons.length < 4) {
            const labels = Array.from(matchedStrongTags)
                .slice(0, 2)
                .map((t) => TAG_LABELS[t])
                .join(" & ");
            reasons.push(`Unggul menghadapi komposisi musuh bertipe ${labels}.`);
        }

        if (matchedWeakTags.size > 0 && risks.length < 2) {
            const labels = Array.from(matchedWeakTags)
                .slice(0, 2)
                .map((t) => TAG_LABELS[t])
                .join(" & ");
            risks.push(`Waspadai ancaman ${labels} dari draft musuh.`);
        }

        // 6. Bonus survival spesifik role terhadap ancaman tim musuh
        if (userRole === "gold" || userRole === "mid") {
            if (threat.diveCount >= 2 && candidate.tags.includes("high-mobility")) {
                score += 10;
                reasons.push(
                    "Mobilitas tinggi untuk lolos dari kepungan dive musuh."
                );
            }
            if (threat.heavyCCCount >= 2 && candidate.tags.includes("cc-immune")) {
                score += 12;
                reasons.push(
                    "Punya anti-CC bawaan untuk mematahkan setup stun musuh."
                );
            }
            if (threat.tankyCount >= 2 && candidate.tags.includes("anti-tank")) {
                score += 10;
                reasons.push("Efektif menembus frontliner tebal musuh di mid-late.");
            }
        }

        if (
            (userRole === "exp" || userRole === "roam") &&
            threat.highMobilityCount >= 2 &&
            candidate.tags.includes("anti-dash")
        ) {
            score += 14;
            reasons.push(
                "Anti-Dash langsung mengunci pergerakan hero lincah musuh."
            );
        }

        // 6B. Sinergi 2 arah dengan rekan setim yang sudah dipilih
        for (const ally of allies) {
            const syn =
                candidate.synergies?.find((s) => s.heroSlug === ally.slug) ??
                ally.synergies?.find((s) => s.heroSlug === candidate.slug);
            if (syn && syn.delta > 0) {
                score += Math.min(14, Math.round(syn.delta * 3));
                reasons.push(
                    "Sinergi tim dengan " + ally.name + " (+" + syn.delta.toFixed(1) + "% WR di Glory+)."
                );
            }
        }

        // 6C. Penyeimbang Tempo Power Spike (Early <12m vs Late 16m+) & Kebutuhan Frontline/CC
        const candCurve = getHeroPowerCurve(candidate);
        const enemyCurve = avgTeamCurve(enemies);
        const allyCurve = avgTeamCurve(allies);

        if (enemyCurve && enemies.length >= 2) {
            const enemyIsEarly = enemyCurve.early - enemyCurve.late >= 1.6;
            const enemyIsLate = enemyCurve.late - enemyCurve.early >= 1.6;
            if (enemyIsEarly && candCurve.early >= 50.8) {
                score += 7;
                reasons.push("Penahan snowball: kuat di Early Game (WR <12m " + candCurve.early + "%) lawan draft agresif musuh.");
            } else if (enemyIsEarly && candCurve.early < 46.5 && allyCurve && allyCurve.early < 48.5) {
                score -= 7;
                risks.push("Rawan kalah tempo Early (<12m) melawan komposisi snowball musuh.");
            } else if (enemyIsLate && candCurve.early >= 51.0) {
                score += 6;
                reasons.push("Power spike Early kuat (" + candCurve.early + "%) untuk menekan sebelum musuh scaling Late Game.");
            }
        }

        if (allies.length >= 2) {
            const allyHasTank = allies.some((a) => a.tags.includes("tanky-frontline") || a.classes.includes("Tank"));
            const allyHasCC = allies.some((a) => a.tags.includes("heavy-cc"));
            if (!allyHasTank && (userRole === "roam" || userRole === "exp" || userRole === "jungle") && candidate.tags.includes("tanky-frontline")) {
                score += 9;
                reasons.push("Menambal kebutuhan Frontline/Tank yang belum dimiliki rekan tim.");
            }
            if (!allyHasCC && candidate.tags.includes("heavy-cc")) {
                score += 6;
                reasons.push("Menambah inisiasi Hard CC untuk mengunci target saat teamfight.");
            }
        }

        // Balance Magic/Physical tim agar tidak 100% satu tipe damage
        if (allies.length >= 2) {
            const allyPhys = allies.filter((a) => a.damageType === "physical").length;
            const allyMag = allies.filter((a) => a.damageType === "magic").length;
            if (allyPhys >= 2 && candidate.damageType === "magic") {
                score += 7;
                reasons.push("Menyeimbangkan komposisi tim agar tidak mudah ditahan item Physical Defense.");
            } else if (allyMag >= 2 && candidate.damageType === "physical") {
                score += 7;
                reasons.push("Menyeimbangkan komposisi tim agar tidak mudah ditahan Valkyrie's Shield.");
            }
        }

        // 7. Battle Spell Dinamis — memakai satu sumber logika bersama UI (/draft) & API
        const resolvedSpell = resolveBattleSpell({
            hero: candidate,
            role: userRole,
            enemyHeroes: enemies,
        });
        const recommendedSpell = resolvedSpell.spell;
        const spellReason = resolvedSpell.reason;

        // 8. Item Situasional Dinamis (Patch 2.2.38 + proteksi Mage/Tank/True Damage)
        const situationalItems: { itemSlug: string; reason: string }[] = [];
        const candIsMagic = candidate.damageType === "magic" || candidate.classes.includes("Mage");
        const candIsPureTank =
            candidate.classes[0] === "Tank" &&
            !candidate.classes.includes("Fighter") &&
            !candidate.classes.includes("Marksman") &&
            !candidate.classes.includes("Mage");

        if (threat.sustainCount >= 2) {
            if (candIsMagic) {
                situationalItems.push({
                    itemSlug: "glowing-wand",
                    reason: "Anti-Heal Magic (Lifebane): potong 40% efek heal & shield musuh.",
                });
            } else if (userRole === "roam" || userRole === "exp" || candIsPureTank) {
                situationalItems.push({
                    itemSlug: "dominance-ice",
                    reason: "Anti-Heal Frontline (Lifebane): potong efek heal & shield area sekitar.",
                });
            } else {
                situationalItems.push({
                    itemSlug: "sea-halberd",
                    reason: "Anti-Heal Physical (Lifebane) + bonus damage ke hero HP lebih tebal.",
                });
            }
        }

        if (threat.physicalCount >= 3 || threat.diveCount >= 2) {
            if (userRole === "gold" && !candIsMagic) {
                situationalItems.push({
                    itemSlug: "wind-of-nature",
                    reason: "Aktif kebal Physical 2 detik saat di-dive Assassin.",
                });
            } else if (candIsMagic) {
                situationalItems.push({
                    itemSlug: "winter-crown",
                    reason: "Aktif Frozen 2 detik untuk menggagalkan burst dive.",
                });
            } else {
                situationalItems.push({
                    itemSlug: "antique-cuirass",
                    reason: "Pasif Deter: redam Physical Skill Burst musuh saat teamfight.",
                });
            }
        }

        if (threat.magicCount >= 2) {
            situationalItems.push({
                itemSlug: "valkyries-shield",
                reason: `Redam burst dari ${threat.magicCount} hero Magic musuh (-25% Magic DMG).`,
            });
        }

        if (threat.tankyCount >= 2 && !candIsPureTank) {
            if (candIsMagic) {
                situationalItems.push({
                    itemSlug: "divine-glaive",
                    reason: "Tembus Magic Defense tebal frontliner musuh.",
                });
            } else if (
                candidate.damageType === "physical" &&
                (userRole === "gold" || userRole === "jungle")
            ) {
                situationalItems.push({
                    itemSlug: "malefic-roar",
                    reason: "Penetrasi Physical tinggi untuk hancurkan armor Tank.",
                });
            }
        }

        // Jika musuh masih 0-1 (Early/First Pick), tampilkan 2 item core utama hero
        if (situationalItems.length === 0 && candidate.builds[0]) {
            const coreCore = candidate.builds[0].itemSlugs.slice(1, 3);
            for (const slug of coreCore) {
                situationalItems.push({
                    itemSlug: slug,
                    reason: "Core power-spike utama untuk snowball sejak early-mid game.",
                });
            }
        }

        // 9. Tentukan Tag Badge & Saran Timing Draft
        let tagBadge: DraftRecommendation["tagBadge"] = "Solid Pick";
        let draftTip =
            "Pilihan stabil untuk menjaga keseimbangan tempo early hingga late game.";

        if (directCounterHits > 0) {
            tagBadge = "Counter Telak";
            draftTip = isMidDraft
                ? `Langsung menghukum ${enemies.length} pick awal musuh sekaligus kuat di lane.`
                : "Counter optimal melawan komposisi lengkap tim musuh.";
        } else if (isBrokenMeta) {
            tagBadge = "Meta Rusak / OP";
            draftTip =
                pickSide === "first" && pickSlot === "early"
                    ? "Prioritas First Pick — segera kunci sebelum direbut tim musuh."
                    : "Hero sedang sangat kuat di patch ini; ambil segera di slot S2/S3 bila masih terbuka.";
        } else if (partyMode !== "solo" && candidate.tags.includes("heavy-cc")) {
            const partyLabel = partyMode === "five" ? "5-MAN" : partyMode.toUpperCase();
            tagBadge = "Kombo Tim";
            draftTip = `Maksimalkan koordinasi ${partyLabel} untuk setup teamfight di kontes Turtle & Lord.`;
        } else if (isBlindOrEarly && risks.length === 0) {
            tagBadge = "Blind Pick Aman";
            draftTip =
                pickSide === "second" ? "Aman diambil di fase awal Second Pick (S1–S2) karena fleksibel dan minim hard counter." : "Aman diambil lebih awal (S1–S3) karena fleksibel dan minim hard counter.";
        }

        const rawScore = Math.max(25, Math.round(score));
        const finalScore =
            rawScore <= 75
                ? rawScore
                : Math.min(98, 75 + Math.round(23 * (1 - Math.exp(-(rawScore - 75) / 60))));

        let matchRating: DraftRecommendation["matchRating"] = "Situasional";
        if (finalScore >= 84) matchRating = "Sangat Cocok";
        else if (finalScore >= 70) matchRating = "Solid";
        else if (finalScore < 52) matchRating = "Berisiko";

        return {
            _rawScore: rawScore,
            hero: candidate,
            score: finalScore,
            matchRating,
            tagBadge,
            draftTip,
            reasons: reasons.slice(0, 4),
            risks: risks.slice(0, 2),
            recommendedSpell,
            spellReason,
            situationalItems: situationalItems.slice(0, 3),
        };
    });

    return results
        .sort((a, b) => {
            if (b._rawScore !== a._rawScore) return b._rawScore - a._rawScore;
            if (b.hero.stats.winRate !== a.hero.stats.winRate) return b.hero.stats.winRate - a.hero.stats.winRate;
            return b.hero.stats.banRate - a.hero.stats.banRate;
        })
        .map(({ _rawScore: _ignored, ...rest }) => {
            void _ignored;
            return rest;
        });
}

/**
 * Wrapper kompatibilitas jika dipanggil dengan parameter lama.
 */
export function recommendSoloPicks(
    userRole: LaneRole,
    enemySlugs: string[],
    bannedSlugs: string[] = []
): DraftRecommendation[] {
    return recommendDraftPicks({
        userRole,
        enemySlugs,
        bannedSlugs,
        partyMode: "solo",
        pickSide: "second",
        pickSlot: enemySlugs.length >= 3 ? "last" : "mid",
    });
}

/**
 * Mengembalikan daftar Priority Ban berdasarkan Ban Rate tertinggi & Meta Tier.
 */
export function getPriorityBans(
    roleFilter: LaneRole | "all" = "all",
    statsOverride?: Partial<Record<string, HeroRankStats>>
): Hero[] {
    return HEROES.filter(
        (h) => roleFilter === "all" || h.roles.includes(roleFilter)
    )
        .map((hero) => {
            const ov = statsOverride?.[hero.slug];
            if (!ov || !Number.isFinite(ov.winRate) || ov.winRate <= 0 || ov.winRate >= 100) {
                return hero;
            }
            return {
                ...hero,
                stats: { ...hero.stats, ...ov },
                tier: computeTierFromLiveStats(ov.winRate, ov.banRate, hero.tier, ov.pickRate),
            };
        })
        .sort((a, b) => {
            const scoreA = a.stats.banRate + (a.tier === "S+" ? 22 : 0);
            const scoreB = b.stats.banRate + (b.tier === "S+" ? 22 : 0);
            return scoreB - scoreA;
        });
}

export type RoamBlessingName = "Favor" | "Conceal" | "Encourage" | "Dire Hit";

export interface CounterBuildRecommendation {
    itemSlugs: string[];
    swappedIn: { slug: string; reason: string; priority?: "Early" | "Core" | "Late" }[];
    reserveItems: { slug: string; tag: string; reason: string }[];
    recommendedEmblem: {
        mainEmblem: string;
        talents: [string, string, string];
        changed: boolean;
        reason: string;
    };
    battleSpell: { spell: string; reason: string };
    roamBlessing: { blessing: RoamBlessingName; reason: string } | null;
    emblemTweaks: string[];
    enemyThreats: string[];
}

function getAllSkillText(hero: Hero): string {
    return hero.skills
        .map((s) => `${s.name} ${s.usage} ${s.tip ?? ""}`)
        .join(" ")
        .toLowerCase();
}

/**
 * Checks whether a hero actually INFLICTS unpurifiable Suppress / Frozen Moment.
 * Excludes self-vulnerability notes ("hanya bisa dihentikan oleh Suppress"),
 * exception clauses ("kecuali Suppress"), and Jawhead's "Mecha Suppression" passive.
 */
export function hasUnpurifiableCc(hero: Hero): boolean {
    const cleaned = getAllSkillText(hero)
        .replace(/mecha\s+suppression/gi, "")
        .replace(
            /(?:hanya\s+(?:bisa|dapat|akan)|tidak\s+termasuk|kecuali|selain|except|excluding|kebal[^.,;)]*)[^.,;)]*suppress(?:ed|ion)?/gi,
            ""
        );
    return /\bsuppress(?:ed)?\b|momen\s+beku|frozen\s+moment/.test(cleaned);
}

/**
 * Single source of truth for genuine chain-CC / lock threats (non-Suppress).
 * Counts heroes tagged `heavy-cc` or with an explicit hard-CC duration >= 1.0s
 * in non-negated skill descriptions. Excludes Suppress, "stun singkat", and 0.2s–0.9s interrupts.
 */
export function hasSignificantHardCc(hero: Hero): boolean {
    if (hasUnpurifiableCc(hero)) return false;
    if (hero.tags.includes("heavy-cc")) return true;
    const text = getAllSkillText(hero).replace(
        /(?:kebal|menghapus|imun|anti)[^.,;)]*(?:cc|crowd control|stun|slow|airborne|freeze|silence)/gi,
        ""
    );
    const re =
        /(?:airborne|freeze|petrify|transform|stun|silence|terrify|taunt|knock-up)[^.,;)]{0,24}?(?:selama\s+)?(\d+(?:\.\d+)?)\s*(?:detik|dtk|s)\b/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
        if (Number(m[1]) >= 1.0) return true;
    }
    return false;
}

export function resolveRoamBlessing(opts: {
    hero: Hero;
    role: LaneRole;
    analysis?: EnemyCompositionAnalysis;
    enemyHeroes?: Hero[];
}): { blessing: RoamBlessingName; reason: string } | null {
    const { hero, role } = opts;
    if (role !== "roam") return null;
    const analysis = opts.analysis ?? inspectEnemyComposition(opts.enemyHeroes ?? []);
    const primaryClass = hero.classes[0];
    const isHealer =
        hero.tags.includes("shield-heal") &&
        (primaryClass === "Support" || ["rafaela", "estes", "floryn", "angela", "mathilda"].includes(hero.slug));

    if (isHealer) {
        return {
            blessing: "Favor",
            reason: "Bonus +400 HP heal tiap 15 dtk untuk rekan ber-HP terendah (1000 Gold Thriving).",
        };
    }

    if (
        primaryClass === "Assassin" ||
        hero.tags.includes("dive-assassin") ||
        ["natalia", "saber", "helcurt", "kadita", "selena"].includes(hero.slug)
    ) {
        return {
            blessing: "Dire Hit",
            reason: "Stack Force memberi +40 Move SPD & True Damage ekstra untuk pick-off carry musuh.",
        };
    }

    if (
        analysis.physSkillBurstCount + analysis.magicBurstCount >= 3 &&
        hero.classes.includes("Tank") &&
        !["tigreal", "atlas", "khufra", "minotaur", "franco", "kaja"].includes(hero.slug)
    ) {
        return {
            blessing: "Encourage",
            reason: "Patch 2.2.38: +20 Hybrid Defense untuk tim di sekitar menahan kombo burst lawan.",
        };
    }

    return {
        blessing: "Conceal",
        reason: "Kamuflase tim +40% Move SPD selama 5 dtk (CD 60 dtk) untuk inisiasi & gank mengejutkan.",
    };
}

export interface EnemyCompositionAnalysis {
    physicalCount: number;
    magicCount: number;
    magicBurstCount: number;
    magicDpsCount: number;
    physSkillBurstCount: number;
    atkSpeedCount: number;
    critCount: number;
    healShieldCount: number;
    hasDedicatedHealer: boolean;
    heavyCcCount: number;
    suppressCount: number;
    tankyCount: number;
    highMobilityCount: number;
    diveCount: number;
}

const BURST_SKILL_MM = new Set(["granger", "brody", "clint", "lesley", "beatrix"]);

function isDpsFighterCarry(hero: Hero, role: LaneRole, allyHeroes: Hero[] = []): boolean {
    if (hero.classes[0] !== "Fighter") return false;
    if (role !== "jungle" && role !== "gold") return false;
    const baseItems = hero.builds[0]?.itemSlugs ?? [];
    const offensiveCritAspdCount = baseItems.filter((slug) => {
        const it = INDEXED_ITEM_MAP[slug]?.item;
        return (
            it?.category === "attack" &&
            ((it.statTotals?.critChance ?? 0) > 0 || (it.statTotals?.attackSpeed ?? 0) > 0)
        );
    }).length;
    if (offensiveCritAspdCount < 2) return false;
    // Stay bruiser/frontline only if the team already drafted >= 2 allies and still has zero Tank/frontliner.
    if (allyHeroes.length >= 2) {
        const allyHasFrontline = allyHeroes.some(
            (a) => a.tags.includes("tanky-frontline") || a.classes.includes("Tank")
        );
        if (!allyHasFrontline) return false;
    }
    return true;
}

function classifyHeroArchetype(hero: Hero, role: LaneRole, allyHeroes: Hero[] = []) {
    const primaryClass = hero.classes[0];
    const isMagicUser = hero.damageType === "magic" || hero.classes.includes("Mage");
    const isMarksman = primaryClass === "Marksman";
    const isHealerSupport =
        primaryClass === "Support" &&
        hero.tags.includes("shield-heal") &&
        !hero.tags.includes("tanky-frontline");
    const dpsCarryFighter = isDpsFighterCarry(hero, role, allyHeroes);
    const isFrontliner =
        !isHealerSupport &&
        !dpsCarryFighter &&
        (primaryClass === "Tank" ||
            hero.tags.includes("tanky-frontline") ||
            (role === "roam" &&
                !isHealerSupport &&
                !hero.classes.includes("Assassin") &&
                !hero.classes.includes("Marksman") &&
                !hero.classes.includes("Mage")) ||
            (primaryClass === "Fighter" &&
                hero.tags.includes("sustain-regen") &&
                !hero.tags.includes("dive-assassin") &&
                !isMagicUser));
    const isCarry =
        isMarksman ||
        dpsCarryFighter ||
        primaryClass === "Mage" ||
        primaryClass === "Assassin" ||
        (!isFrontliner && !isHealerSupport);

    return { primaryClass, isMagicUser, isMarksman, isHealerSupport, isFrontliner, isCarry };
}

function inspectEnemyComposition(enemyHeroes: Hero[]): EnemyCompositionAnalysis {
    let physicalCount = 0;
    let magicCount = 0;
    let magicBurstCount = 0;
    let magicDpsCount = 0;
    let physSkillBurstCount = 0;
    let atkSpeedCount = 0;
    let critCount = 0;
    let healShieldCount = 0;
    let hasDedicatedHealer = false;
    let heavyCcCount = 0;
    let suppressCount = 0;
    let tankyCount = 0;
    let highMobilityCount = 0;
    let diveCount = 0;

    for (const enemy of enemyHeroes) {
        const text = getAllSkillText(enemy);
        const tags = new Set(enemy.tags);
        const enemyIsMagic =
            enemy.damageType === "magic" || enemy.damageType === "mixed" || enemy.classes.includes("Mage");
        const enemyIsPureHealer = enemy.classes[0] === "Support" && tags.has("shield-heal");
        const enemyIsPureTank =
            enemy.classes[0] === "Tank" && !enemy.classes.includes("Mage") && !enemy.classes.includes("Fighter");

        if (enemy.damageType === "physical" || enemy.damageType === "mixed") {
            physicalCount++;
        }

        if (enemyIsMagic) {
            magicCount++;
            if (tags.has("burst-damage") && !enemyIsPureHealer) {
                magicBurstCount++;
            }
            if (
                !enemyIsPureHealer &&
                !enemyIsPureTank &&
                !tags.has("burst-damage") &&
                (tags.has("poke-range") ||
                    /magic damage[^.]*(?:per detik|setiap detik|berkelanjutan|terus-menerus)|stack[^.]*magic/i.test(text))
            ) {
                magicDpsCount++;
            }
        }

        if (
            enemy.damageType === "physical" &&
            (tags.has("burst-damage") || tags.has("dive-assassin"))
        ) {
            physSkillBurstCount++;
        }

        if (
            (enemy.classes.includes("Marksman") && !BURST_SKILL_MM.has(enemy.slug)) ||
            (/attack speed|kecepatan serangan|on-hit|efek serangan/.test(text) &&
                (enemy.classes.includes("Marksman") || enemy.classes.includes("Fighter")))
        ) {
            atkSpeedCount++;
        }

        if (
            /critical\s*(?:hit|damage|chance|rate)?|\bcrit\b/.test(text) &&
            (enemy.classes.includes("Marksman") ||
                enemy.classes.includes("Assassin") ||
                enemy.classes.includes("Fighter"))
        ) {
            critCount++;
        }

        const inCombatHealText = text.replace(
            /(?:di luar|meninggalkan)\s*(?:pertempuran|kombat)[^.;]*/gi,
            ""
        );
        if (
            enemyIsPureHealer ||
            ["uranus", "esmeralda", "ruby", "yu-zhong", "alice", "estes", "floryn", "angela"].includes(enemy.slug)
        ) {
            hasDedicatedHealer = true;
        }
        if (
            tags.has("sustain-regen") ||
            tags.has("shield-heal") ||
            /memulihkan.*hp|lifesteal|spell vamp|memberikan.*shield|perisai/.test(inCombatHealText)
        ) {
            healShieldCount++;
        }

        if (hasUnpurifiableCc(enemy)) {
            suppressCount++;
        } else if (hasSignificantHardCc(enemy)) {
            heavyCcCount++;
        }

        if (tags.has("tanky-frontline") || enemy.classes.includes("Tank")) {
            tankyCount++;
        }

        if (tags.has("high-mobility") || tags.has("dive-assassin")) {
            highMobilityCount++;
        }
        if (tags.has("dive-assassin")) {
            diveCount++;
        }
    }

    return {
        physicalCount,
        magicCount,
        magicBurstCount,
        magicDpsCount,
        physSkillBurstCount,
        atkSpeedCount,
        critCount,
        healShieldCount,
        hasDedicatedHealer,
        heavyCcCount,
        suppressCount,
        tankyCount,
        highMobilityCount,
        diveCount,
    };
}

/**
 * Single source of truth untuk rekomendasi Battle Spell di UI (/draft) & REST API (/api/draft/recommend).
 */
export function resolveBattleSpell(opts: {
    hero: Hero;
    role: LaneRole;
    enemyHeroes: Hero[];
    analysis?: EnemyCompositionAnalysis;
}): { spell: string; reason: string } {
    const { hero, role, enemyHeroes } = opts;
    const analysis = opts.analysis ?? inspectEnemyComposition(enemyHeroes);
    const { primaryClass, isMarksman, isFrontliner, isCarry } = classifyHeroArchetype(hero, role);

    if (role === "jungle") {
        if (analysis.highMobilityCount >= 2) {
            return {
                spell: "Retribution",
                reason: "Wajib Jungler (1.000 + 200/mnt) — pakai Ice Retribution untuk mencuri Move SPD musuh lincah.",
            };
        }
        if (analysis.tankyCount >= 2) {
            return {
                spell: "Retribution",
                reason: "Wajib Jungler (1.000 + 200/mnt) — pakai Bloody Retribution untuk sustain & kontes objektif.",
            };
        }
        return {
            spell: "Retribution",
            reason: "Wajib Jungler (1.000 + 200/mnt) — pakai Flame Retribution untuk unggul duel burst.",
        };
    }

    if (enemyHeroes.length === 0) {
        const defaultSpell = hero.emblem.battleSpells[0] ?? "Flicker";
        return {
            spell: defaultSpell,
            reason: BATTLE_SPELLS[defaultSpell]?.usage ?? "Default rekomendasi hero sebelum musuh terlihat.",
        };
    }

    const supportsPurify =
        hero.emblem.battleSpells.includes("Purify") ||
        (isCarry && analysis.heavyCcCount >= 3);

    if (
        analysis.heavyCcCount >= 2 &&
        !hero.tags.includes("cc-immune") &&
        supportsPurify
    ) {
        const suppressSuffix =
            analysis.suppressCount > 0
                ? " (catatan: tidak mempan terhadap Suppress)"
                : "";
        return {
            spell: "Purify",
            reason: `Musuh membawa ${analysis.heavyCcCount} sumber CC keras (non-Suppress) — Purify paling aman saat teamfight${suppressSuffix}.`,
        };
    }

    if (
        !hero.tags.includes("high-mobility") &&
        (isMarksman || primaryClass === "Mage") &&
        (analysis.highMobilityCount >= 2 || analysis.diveCount >= 2) &&
        hero.emblem.battleSpells.includes("Sprint")
    ) {
        return {
            spell: "Sprint",
            reason: "CD 75 dtk: kebal slow & efektif untuk kiting hero pengejar.",
        };
    }

    if (
        isFrontliner &&
        hero.emblem.battleSpells.includes("Vengeance") &&
        (analysis.atkSpeedCount >= 2 ||
            analysis.physSkillBurstCount >= 2 ||
            analysis.physicalCount >= 3)
    ) {
        return {
            spell: "Vengeance",
            reason: "Damage reduction 35% + pantulan Magic Damage efektif menahan burst DPS musuh.",
        };
    }

    const fallbackSpell = hero.emblem.battleSpells[0] ?? "Flicker";
    if (fallbackSpell === "Purify" && analysis.heavyCcCount === 0) {
        const alternative = hero.emblem.battleSpells.find((s) => s !== "Purify") ?? "Flicker";
        return {
            spell: alternative,
            reason:
                analysis.suppressCount > 0
                    ? `Purify tidak mempan terhadap Suppress / Momen Beku — ${alternative} lebih efektif daripada Purify di match ini.`
                    : `Musuh minim Hard CC — ${alternative} lebih fleksibel daripada Purify untuk match ini.`,
        };
    }

    return {
        spell: fallbackSpell,
        reason: BATTLE_SPELLS[fallbackSpell]?.usage ?? "Pilihan paling konsisten sesuai kit dasar hero.",
    };
}

export function generateCounterBuildForDraft(
    myHero: Hero,
    enemyHeroes: Hero[],
    myRole?: LaneRole,
    allyHeroes: Hero[] = [],
    laneOpponent?: Hero
): CounterBuildRecommendation {
    const baseBuild = myHero.builds[0];
    const role = myRole ?? myHero.roles[0];
    const items = [...(baseBuild?.itemSlugs ?? [])];
    const swappedIn: { slug: string; reason: string; priority?: "Early" | "Core" | "Late" }[] = [];
    const emblemTweaks: string[] = [];
    const enemyThreats: string[] = [];

    if (enemyHeroes.length === 0) {
        const defaultReserves = (baseBuild?.situationalSlugs ?? [])
            .filter((s) => !items.includes(s))
            .slice(0, 2)
            .map((slug) => ({
                slug,
                tag: "Cadangan",
                reason: "Opsi cadangan / swap late-game sesuai perkembangan match.",
            }));
        return {
            itemSlugs: items,
            swappedIn,
            reserveItems: defaultReserves,
            recommendedEmblem: {
                mainEmblem: myHero.emblem.mainEmblem,
                talents: [...myHero.emblem.talents] as [string, string, string],
                changed: false,
                reason: myHero.emblem.note,
            },
            battleSpell: resolveBattleSpell({ hero: myHero, role, enemyHeroes }),
            roamBlessing: resolveRoamBlessing({ hero: myHero, role, enemyHeroes }),
            emblemTweaks: [myHero.emblem.note],
            enemyThreats,
        };
    }

    // 1. Analisis komposisi 1-5 hero musuh (tags + deskripsi skill aktual yang disanitasi)
    const analysis = inspectEnemyComposition(enemyHeroes);
    const {
        physicalCount,
        magicCount,
        magicBurstCount,
        magicDpsCount,
        physSkillBurstCount,
        atkSpeedCount,
        critCount,
        healShieldCount,
        hasDedicatedHealer,
        heavyCcCount,
        suppressCount,
        tankyCount,
        highMobilityCount,
    } = analysis;

    const { isMagicUser, isMarksman, isHealerSupport, isFrontliner, isCarry } =
        classifyHeroArchetype(myHero, role, allyHeroes);

    const heroDNA = analyzeHeroDNA(myHero);
    const threatCounts = {
        physicalCount,
        magicCount,
        magicBurstCount,
        magicDpsCount,
        physSkillBurstCount,
        atkSpeedCount,
        critCount,
        healShieldCount,
        heavyCcCount,
        suppressCount,
        tankyCount,
        highMobilityCount,
    };

    // Helper anti-timpa + prioritas ganti dead defense slot + proteksi core Carry
    const lockedSlots = new Set<number>(isCarry && items.length >= 6 ? [0, 1, 2] : [0, 1]);
    const ensureItem = (
        slug: string,
        reason: string,
        preferredIndex = items.length - 1,
        priority: "Early" | "Core" | "Late" = preferredIndex <= 2 ? "Early" : preferredIndex >= 5 ? "Late" : "Core"
    ) => {
        if (items.includes(slug) || hasDuplicateUniquePassive(items, slug)) return;

        const minSlot = isFrontliner ? 1 : 2;
        const deadIdx = items.findIndex(
            (sl, idx) => idx >= minSlot && !lockedSlots.has(idx) && isDeadDefenseSlot(sl, threatCounts)
        );

        const candidates = [preferredIndex, 5, 4, 3, 2].filter(
            (i, pos, arr) => i >= minSlot && i < items.length && arr.indexOf(i) === pos
        );
        const freeIdx = deadIdx !== -1 ? deadIdx : candidates.find((i) => !lockedSlots.has(i));
        if (freeIdx === undefined) return;
        items[freeIdx] = slug;
        lockedSlots.add(freeIdx);
        swappedIn.push({ slug, reason, priority });
    };

    const applySemanticNeed = (
        need: Parameters<typeof pickBestItemForNeed>[0],
        contextNote: string,
        preferredIndex: number
    ) => {
        const existingIdx = findExistingSlotForNeed(items, need);
        if (existingIdx !== -1) {
            lockedSlots.add(existingIdx);
            return;
        }
        const res = pickBestItemForNeed(need, {
            hero: myHero,
            heroDNA,
            role,
            existingSlugs: items,
            isFrontliner,
            isMagicUser,
            isMarksman,
            isHealerSupport,
            contextNote,
        });
        if (res) ensureItem(res.slug, res.reason, preferredIndex);
    };

    // 2. Penyesuaian Sepatu (Slot 0) langsung dari indeks ITEMS kategori movement
    const isBoots = (s: string) =>
        INDEXED_ITEM_MAP[s]?.item.category === "movement" ||
        s.includes("boots") ||
        s.includes("shoes");
    if (items.length > 0 && isBoots(items[0])) {
        const bestBoots = pickBestBootsForMatchup({
            currentBootsSlug: items[0],
            threats: threatCounts,
            isFrontliner,
        });
        if (bestBoots) {
            items[0] = bestBoots.slug;
            swappedIn.push({ ...bestBoots, priority: "Early" });
        }
    }

    const laneOppHasSustain = Boolean(
        laneOpponent &&
            (laneOpponent.tags.includes("sustain-regen") || laneOpponent.tags.includes("shield-heal"))
    );
    if (laneOpponent && myRole) {
        enemyThreats.unshift(`Lawan 1v1 ${LANE_SHORT_LABEL[myRole]}: ${laneOpponent.name}`);
    }

    // 3. Anti-Heal / Lifebane (termasuk jika lawan 1v1 lane langsung bertipe Sustain/Shield)
    if (healShieldCount >= 2 || hasDedicatedHealer || laneOppHasSustain) {
        enemyThreats.push(
            hasDedicatedHealer && healShieldCount < 2
                ? "Healer/Drain Utama Musuh"
                : "Sustain/Shield Tinggi (" + healShieldCount + " hero)"
        );
        const allyAntiHealCarriers = allyHeroes.filter(
            (a) => a.classes.includes("Tank") || a.classes.includes("Mage")
        ).length;
        if (!isMarksman || healShieldCount >= 3 || allyAntiHealCarriers < 2) {
            const prefSlot = isFrontliner ? 2 : isMagicUser ? 3 : 4;
            applySemanticNeed(
                "anti-heal",
                laneOppHasSustain && laneOpponent && healShieldCount < 2
                    ? "Memotong sustain/shield lawan 1v1 " + laneOpponent.name + " di lane"
                    : "Memotong sustain/shield " + Math.max(1, healShieldCount) + " hero musuh",
                prefSlot
            );
        }
    }

    // 4. Counter Attack Speed & Critical
    if (atkSpeedCount >= 2) {
        enemyThreats.push("Attack Speed DPS (" + atkSpeedCount + " hero)");
        if (isFrontliner) {
            applySemanticNeed("anti-aspd", "Menekan DPS Attack Speed " + atkSpeedCount + " hero musuh", 3);
        } else if (isMarksman && !isMagicUser) {
            applySemanticNeed("active-phys-immune", "Duel survival melawan DPS fisik musuh", 5);
        }
    }
    if (critCount >= 2 && isFrontliner) {
        enemyThreats.push("Critical Damage (" + critCount + " hero)");
        applySemanticNeed("anti-crit", "Meredam ledakan Critical " + critCount + " hero musuh", 4);
    }

    // 5. Counter Physical Skill Burst
    if (physSkillBurstCount >= 2) {
        enemyThreats.push("Physical Skill Burst (" + physSkillBurstCount + " hero)");
        if (isFrontliner) {
            applySemanticNeed("anti-phys-skill", "Menahan Physical Skill Burst " + physSkillBurstCount + " hero musuh", 3);
        } else if (isMarksman && !isMagicUser) {
            applySemanticNeed("active-phys-immune", "Proteksi aktif anti-dive Assassin/Fighter fisik", 5);
        } else if (isMagicUser || isHealerSupport) {
            applySemanticNeed("active-freeze", "Menggagalkan kombo dive Assassin fisik musuh", 5);
        }
    }

    // 6. Counter Magic Burst vs Magic DPS
    if (magicBurstCount >= 2) {
        enemyThreats.push("Magic Burst (" + magicBurstCount + " hero)");
        if (isFrontliner || isHealerSupport) {
            applySemanticNeed("anti-magic-burst", "Menahan ledakan Magic Burst " + magicBurstCount + " hero musuh", isFrontliner ? 4 : 5);
        } else if (!isMagicUser) {
            applySemanticNeed("emergency-shield", "Shield darurat anti one-shot Mage musuh", 5);
        } else {
            applySemanticNeed("active-freeze", "Freeze aktif untuk menggagalkan one-shot kombo Magic Burst", 5);
        }
    } else if (magicDpsCount >= 2 && isFrontliner) {
        enemyThreats.push("Magic Poke/DPS Berkelanjutan (" + magicDpsCount + " hero)");
        applySemanticNeed("anti-magic-dps", "Menumpuk Magic Defense lawan poke berkelanjutan", 4);
    }

    // 6B. Penetrasi wajib jika tim terlalu condong ke 1 tipe damage
    if (allyHeroes.length >= 2 && isCarry) {
        const sameDmgAllies = allyHeroes.filter((a) => a.damageType === myHero.damageType).length;
        if (sameDmgAllies >= 2) {
            if (isMagicUser) {
                applySemanticNeed(
                    "magic-pen",
                    "Tim dominan Magic (" + (sameDmgAllies + 1) + " hero) \u2014 tembus tumpukan Magic Def musuh",
                    4
                );
            } else if (myHero.damageType === "physical") {
                applySemanticNeed(
                    "phys-pen",
                    "Tim dominan Physical (" + (sameDmgAllies + 1) + " hero) \u2014 tembus tumpukan Armor musuh",
                    4
                );
            }
        }
    }

    // 7. Penetrasi & %HP Shred Anti-Tank
    if (tankyCount >= 2) {
        enemyThreats.push("Frontline Tebal (" + tankyCount + " Tank/Bruiser)");
        if (isMagicUser && isCarry) {
            applySemanticNeed(
                "magic-pen",
                "Menembus Magic Defense tebal " + tankyCount + " frontliner musuh",
                4
            );
            applySemanticNeed(
                "hp-shred",
                "Damage berbasis % HP target untuk melelehkan " + tankyCount + " Tank musuh",
                3
            );
        } else if (!isMagicUser && isCarry && myHero.damageType !== "true") {
            applySemanticNeed(
                "phys-pen",
                "Menembus armor tebal " + tankyCount + " frontliner musuh",
                3
            );
            if (isMarksman && heroDNA.needsAttackSpeed && !heroDNA.needsCrit) {
                applySemanticNeed(
                    "hp-shred",
                    "Damage 8% HP target untuk melelehkan " + tankyCount + " frontliner tebal",
                    2
                );
            }
        }
    }

    // 7B. Pembersihan Dead Defense Slot (komposisi ekstrem 0 Magic atau 0 Physical)
    if (isFrontliner) {
        const hasRemainingDead = () =>
            items.some((sl, idx) => idx >= 1 && !lockedSlots.has(idx) && isDeadDefenseSlot(sl, threatCounts));
        if (hasRemainingDead() && magicCount === 0) {
            if (hasRemainingDead()) applySemanticNeed("anti-phys-skill", "Ganti Magic Defense mati (musuh 0 Magic) ke penahan Physical", 2);
            if (hasRemainingDead()) applySemanticNeed("anti-aspd", "Ganti Magic Defense mati (musuh 0 Magic) ke Anti-ASPD", 3);
            if (hasRemainingDead()) applySemanticNeed("anti-crit", "Ganti Magic Defense mati (musuh 0 Magic) ke Anti-Crit", 4);
            if (hasRemainingDead()) applySemanticNeed("revive", "Ganti Magic Defense mati (musuh 0 Magic) ke Immortality", 5);
            if (hasRemainingDead()) ensureItem("guardian-helmet", "[Pasif Unik: Recovery & Defender] Ganti Magic Defense mati (musuh 0 Magic) ke +1800 HP sustain.", 4);
        } else if (hasRemainingDead() && physicalCount === 0) {
            if (hasRemainingDead()) applySemanticNeed("anti-magic-burst", "Ganti Physical Defense mati (musuh 0 Physical) ke penahan Magic Burst", 2);
            if (hasRemainingDead()) applySemanticNeed("anti-magic-dps", "Ganti Physical Defense mati (musuh 0 Physical) ke Radiant Armor", 3);
            if (hasRemainingDead()) applySemanticNeed("revive", "Ganti Physical Defense mati (musuh 0 Physical) ke Immortality", 5);
            if (hasRemainingDead()) ensureItem("oracle", "[Pasif Unik: Bless] Ganti Physical Defense mati (musuh 0 Physical) ke Magic Def +25% regen/shield.", 4);
            if (hasRemainingDead()) ensureItem("guardian-helmet", "[Pasif Unik: Recovery & Defender] Ganti Physical Defense mati (musuh 0 Physical) ke +1800 HP sustain.", 4);
        }
    }

    // 8. Rekomendasi Battle Spell Adaptif — satu sumber logika dengan recommendDraftPicks & API
    const battleSpell = resolveBattleSpell({
        hero: myHero,
        role,
        enemyHeroes,
        analysis,
    });

    // 9. Setup Emblem Dinamis 5v5 (Semantic Scorer dari EMBLEM_SETS, EMBLEM_TALENTS, & Hero DNA)
    const dynEmblemEval = scoreDynamicEmblem5v5({
        hero: myHero,
        heroDNA,
        role,
        threats: threatCounts,
        allyHeroes,
        isFrontliner,
        isMagicUser,
        isMarksman,
        isCarry,
    });
    const dynMainEmblem = dynEmblemEval.mainEmblem;
    const dynTalents = dynEmblemEval.talents;
    const emblemChanged = dynEmblemEval.changed;
    const emblemReason = dynEmblemEval.reason;

    // 10. Catatan Taktis Emblem & Ancaman (sinkron dengan hasil dynTalents)
    if (suppressCount > 0) {
        enemyThreats.push(`Suppress / Momen Beku (${suppressCount} hero — tidak bisa di-Purify)`);
        emblemTweaks.push(
            role === "roam" || isFrontliner
                ? "Peringatan Suppress / Momen Beku: Purify TIDAK mempan — andalkan positioning & Pull Yourself Together untuk CD Flicker/Winter Crown lebih cepat."
                : "Peringatan Suppress / Momen Beku: Purify TIDAK mempan — jaga jarak inisiasi dan siapkan timing Winter Crown / Wind of Nature."
        );
    }
    if (role === "exp" && myHero.emblem.talents.includes("Concussive Blast")) {
        emblemTweaks.push(
            dynTalents[2] === "Brave Smite"
                ? "Concussive Blast (-50% damage ke minion) otomatis diganti ke Brave Smite untuk sustain EXP Lane."
                : "Concussive Blast di-nerf -50% damage ke minion; pertimbangkan Brave Smite untuk sustain duel EXP Lane."
        );
    }
    if (
        (isFrontliner || role === "exp" || role === "roam") &&
        role !== "jungle" &&
        physSkillBurstCount + magicBurstCount >= 3 &&
        !dynTalents.includes("Tenacity")
    ) {
        emblemTweaks.push(
            "Pertimbangkan Talent Tier-2 Tenacity (+5% Damage Reduction saat HP <50%) untuk menahan kombo burst musuh."
        );
    }
    if (emblemTweaks.length === 0) {
        emblemTweaks.push(myHero.emblem.note);
    }

    // 11. Pilih 2 Item Cadangan / Freestyle Late-Game (sadar Magic vs Physical & Patch 2.2.38)
    const finalSix = items.slice(0, 6);
    const reserveItems: { slug: string; tag: string; reason: string }[] = [];
    const addReserve = (slug: string, tag: string, reason: string) => {
        if (reserveItems.length >= 2) return;
        if (finalSix.includes(slug) || reserveItems.some((r) => r.slug === slug)) return;
        reserveItems.push({ slug, tag, reason });
    };

    if (!finalSix.includes("immortality")) {
        addReserve("immortality", "Freestyle Swap", "Beli di late game (menit 15+) untuk nyawa kedua; jual cepat saat pecah lalu ganti Winter Crown/WoN.");
    }
    if (isMarksman && !isMagicUser) {
        if (physSkillBurstCount + atkSpeedCount >= 2) {
            addReserve("wind-of-nature", "Freestyle Swap", "Tukar cepat saat Immortality pecah untuk kebal Physical Damage 2 detik melawan dive musuh.");
        }
        if (magicBurstCount >= 1) {
            addReserve("rose-gold-meteor", "Anti-Burst", "Shield darurat + Magic Defense untuk menahan one-shot Mage/Magic Assassin.");
        }
        addReserve("winter-crown", "Freestyle Swap", "Opsi freeze 2 detik jika musuh mengandalkan Magic/True Burst yang menembus Wind of Nature.");
    } else if (isMagicUser) {
        addReserve("winter-crown", "Freestyle Swap", "Aktifkan freeze 2 detik saat di-dive, lalu quick-swap ke Immortality di late game.");
        if (isMarksman && physSkillBurstCount + atkSpeedCount >= 2) {
            addReserve("wind-of-nature", "Freestyle Swap", "Opsi darurat kebal Physical Damage 2 detik saat di-dive Assassin fisik di late game.");
        } else {
            addReserve("blood-wings", "Late Scaling", "Shield tambahan + Magic Power tinggi saat gold berlebih di late game.");
        }
    } else if (isFrontliner) {
        addReserve("winter-crown", "Freestyle Swap", "Swap cepat saat Immortality pecah untuk mengulur waktu cooldown skill di tengah teamfight.");
        if (magicBurstCount >= 2) {
            addReserve("valkyries-shield", "Anti-Magic", "Cadangan Magic Defense terbaik untuk meredam kombo burst Mage lawan.");
        } else if (atkSpeedCount >= 2) {
            addReserve("chastise-pauldron", "Anti-ASPD", "Batasi Attack Speed DPS musuh maksimal 80% saat teamfight.");
        } else if (critCount >= 2) {
            addReserve("blade-armor", "Anti-Crit", "Cadangan Armor tinggi + pengurang Critical Damage melawan Marksman Crit.");
        } else {
            addReserve("antique-cuirass", "Anti-Physical", "Cadangan Pasif Deter untuk meredam Physical Skill Burst musuh.");
        }
    } else {
        addReserve("rose-gold-meteor", "Anti-Burst", "Shield penyelamat + lifesteal darurat saat duel jarak dekat di late game.");
        addReserve("winter-crown", "Freestyle Swap", "Quick-swap setelah Immortality pecah untuk menghindari eksekusi burst musuh.");
    }

    for (const s of baseBuild?.situationalSlugs ?? []) {
        addReserve(s, "Situasional", "Item cadangan fleksibel menyesuaikan kondisi teamfight late game.");
    }
    return {
        itemSlugs: finalSix,
        swappedIn,
        reserveItems,
        recommendedEmblem: {
            mainEmblem: dynMainEmblem,
            talents: dynTalents,
            changed: emblemChanged,
            reason: emblemReason,
        },
        battleSpell,
        roamBlessing: resolveRoamBlessing({ hero: myHero, role, analysis }),
        emblemTweaks,
        enemyThreats,
    };
}

export function analyzeDraftMatchup(
    allySlugs: string[],
    enemySlugs: string[],
    previewPickSlug?: string
): DraftMatchupAnalysis {
    const rawAllies = allySlugs
        .map((s) => HERO_MAP[s])
        .filter((h): h is Hero => Boolean(h));
    const includesPreviewPick =
        Boolean(previewPickSlug) &&
        rawAllies.length < 5 &&
        !allySlugs.includes(previewPickSlug!) &&
        Boolean(HERO_MAP[previewPickSlug!]);
    const allies = includesPreviewPick
        ? [...rawAllies, HERO_MAP[previewPickSlug!]]
        : rawAllies;
    const enemies = enemySlugs
        .map((s) => HERO_MAP[s])
        .filter((h): h is Hero => Boolean(h));

    const allyCurve = avgTeamCurve(allies);
    const enemyCurve = avgTeamCurve(enemies);
    const earlyDiff = allyCurve && enemyCurve ? Number((allyCurve.early - enemyCurve.early).toFixed(1)) : 0;
    const midDiff = allyCurve && enemyCurve ? Number((allyCurve.mid - enemyCurve.mid).toFixed(1)) : 0;
    const lateDiff = allyCurve && enemyCurve ? Number((allyCurve.late - enemyCurve.late).toFixed(1)) : 0;

    const warnings: string[] = [];
    const strengths: string[] = [];

    if (allies.length >= 3) {
        const phys = allies.filter((a) => a.damageType === "physical").length;
        const mag = allies.filter((a) => a.damageType === "magic" || a.damageType === "mixed").length;
        if (mag === 0) warnings.push("Tim 100% Physical — musuh mudah counter dengan tumpukan Armor/Antique Cuirass.");
        else if (phys === 0) warnings.push("Tim 100% Magic — musuh mudah counter dengan Valkyrie's Shield/Radiant Armor.");
        else strengths.push("Distribusi damage seimbang (" + phys + " Physical · " + mag + " Magic/Mixed).");

        const tanks = allies.filter((a) => a.tags.includes("tanky-frontline") || a.classes.includes("Tank")).length;
        if (tanks === 0) warnings.push("Belum ada Frontline tebal — rentan terkena ambush atau gagal buka vision Lord/Turtle.");

        const cc = allies.filter((a) => a.tags.includes("heavy-cc")).length;
        if (cc >= 2) strengths.push("Rantai Hard CC kuat (" + cc + " hero) — unggul teamfight objektif.");
        else if (cc === 0) warnings.push("Minim Hard CC — sulit menghentikan Assassin lincah musuh.");
        const mmCount = allies.filter((a) => a.classes[0] === "Marksman").length;
        const asnCount = allies.filter((a) => a.classes[0] === "Assassin").length;
        if (mmCount >= 2) warnings.push("Anomali draft: " + mmCount + " Marksman di tim (rawan kalah early & rebutan farm).");
        else if (asnCount >= 2 && tanks === 0) warnings.push("Anomali draft: " + asnCount + " Assassin tanpa Tank (rawan kalah teamfight objektif).");
    }

    let tempoVerdict = "Tambahkan hero tim dan musuh untuk melihat kurva Power Spike Early/Mid/Late.";
    if (allyCurve && enemyCurve) {
        if (earlyDiff >= 1.5 && lateDiff < 0) {
            tempoVerdict = "Unggul Early (+" + earlyDiff + "%) — Paksa tempo agresif, kuasai Healing Turtle, dan tutup game sebelum menit ke-15.";
        } else if (earlyDiff >= 1.5) {
            tempoVerdict = "Unggul Early (+" + earlyDiff + "%) — Tekan lane sejak menit awal dan amankan objektif untuk snowball.";
        } else if (earlyDiff <= -1.5 && lateDiff >= 1.0) {
            tempoVerdict = "Kalah Early (" + earlyDiff + "%) tapi Unggul Late (+" + lateDiff + "%) — Main disiplin, hindari war paksa sebelum 2 item core jadi.";
        } else if (earlyDiff <= -1.5 && lateDiff <= -1.5) {
            tempoVerdict = "Kurva tim kalah dari Early (" + earlyDiff + "%) hingga Late (" + lateDiff + "%) — Prioritaskan pick counter langsung dan hindari kalah lane awal.";
        } else if (earlyDiff <= -1.5) {
            tempoVerdict = "Kalah Tempo Early (" + earlyDiff + "%) — Bermain aman di bawah menit 12, tahan wave, dan incar momentum balik di Mid-Late.";
        } else if (lateDiff >= 1.5) {
            tempoVerdict = "Scaling Late lebih kuat (+" + lateDiff + "%) — Jaga tempo stabil sampai carry menyelesaikan item core.";
        } else if (lateDiff <= -1.5) {
            tempoVerdict = "Rawan kalah scaling di Late (" + lateDiff + "%) — Percepat rotasi turret dan paksa Lord lebih awal.";
        } else {
            tempoVerdict = "Tempo seimbang di seluruh fase — Penentu kemenangan ada di eksekusi Turtle/Lord dan itemisasi counter 5v5.";
        }
    }
    return {
        allyCurve,
        enemyCurve,
        earlyDiff,
        midDiff,
        lateDiff,
        tempoVerdict,
        warnings: warnings.slice(0, 4),
        strengths: strengths.slice(0, 2),
        allyCount: allies.length,
        enemyCount: enemies.length,
        includesPreviewPick,
    };
}
