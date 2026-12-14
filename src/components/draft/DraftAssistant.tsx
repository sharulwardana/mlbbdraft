"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowDown,
    ArrowUpRight,
    Ban,
    ChevronDown,
    ChevronUp,
    RotateCcw,
    Search,
    Shield,
    Swords,
    X,
} from "lucide-react";
import { HEROES, HERO_MAP, SYNC_INFO } from "@/data/heroes";
import { ITEM_MAP } from "@/data/items";
import { BATTLE_SPELLS, ROLE_LIST, ROLE_META } from "@/data/emblems";
import {
    analyzeEnemyComposition,
    CounterBuildRecommendation,
    analyzeDraftMatchup,
    generateCounterBuildForDraft,
    recommendDraftPicks,
} from "@/lib/draft-engine";
import { useDraftStore } from "@/store/useDraftStore";
import { LaneIcon } from "@/components/icons/LaneIcons";
import { HeroAvatar, TierBadge } from "@/components/heroes/HeroAvatar";
import { PatchBadge } from "@/components/heroes/PatchBadge";
import { ItemIcon } from "@/components/items/ItemIcon";
import { GoldPrice } from "@/components/icons/GoldCoinIcon";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import {
    DraftRecommendation,
    LaneRole,
    PartyMode,
    PickSide,
    PickSlot,
} from "@/types/mlbb";

const PARTY_OPTIONS: { id: PartyMode; label: string }[] = [
    { id: "solo", label: "Solo" },
    { id: "duo", label: "Duo" },
    { id: "trio", label: "Trio" },
    { id: "five", label: "5-Man" },
];

const SIDE_OPTIONS: { id: PickSide; label: string }[] = [
    { id: "first", label: "First Pick" },
    { id: "second", label: "Second Pick" },
];

const SLOT_OPTIONS_BY_SIDE: Record<PickSide, { id: PickSlot; label: string; short: string }[]> = {
    first: [
        { id: "early", label: "S1 · First", short: "S1" },
        { id: "mid", label: "S2–S3 · Mid", short: "S2–S3" },
        { id: "last", label: "S4–S5 · Akhir", short: "S4–S5" },
    ],
    second: [
        { id: "early", label: "S1–S2 · Awal", short: "S1–S2" },
        { id: "mid", label: "S3–S4 · Mid", short: "S3–S4" },
        { id: "last", label: "S5 · Last Pick", short: "S5 · Last" },
    ],
};

const TAG_BADGE_STYLE: Record<DraftRecommendation["tagBadge"], string> = {
    "Meta Rusak / OP": "text-role-gold",
    "Counter Telak": "text-emerald-400",
    "Blind Pick Aman": "text-role-mid",
    "Kombo Tim": "text-role-jungle",
    "Solid Pick": "text-[#9aa5b8]",
};

const RATING_COLOR: Record<DraftRecommendation["matchRating"], string> = {
    "Sangat Cocok": "text-emerald-400",
    Solid: "text-role-gold",
    Situasional: "text-role-mid",
    Berisiko: "text-rose-400",
};

export function DraftAssistant() {
    const {
        selectedRole,
        partyMode,
        pickSide,
        pickSlot,
        allySlugs,
        enemySlugs,
        bannedSlugs,
        setSelectedRole,
        setPartyMode,
        setPickSide,
        setPickSlot,
        toggleAllyHero,
        removeAllyHero,
        toggleEnemyHero,
        removeEnemyHero,
        toggleBannedHero,
        resetDraft,
    } = useDraftStore();

    const searchParams = useSearchParams();
    const prefillEnemy = searchParams.get("enemy");
    const slotOptions = SLOT_OPTIONS_BY_SIDE[pickSide];

    useEffect(() => {
        const latestEnemies = useDraftStore.getState().enemySlugs;
        if (prefillEnemy && HERO_MAP[prefillEnemy] && !latestEnemies.includes(prefillEnemy)) {
            toggleEnemyHero(prefillEnemy);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [prefillEnemy]);

    const [pickerMode, setPickerMode] = useState<"enemy" | "ally" | "ban">("enemy");
    const [pickerSearch, setPickerSearch] = useState("");
    const [pickerRole, setPickerRole] = useState<LaneRole | "all">("all");
    const [showAllRecs, setShowAllRecs] = useState(false);
    const [expandedBuilds, setExpandedBuilds] = useState<Record<string, boolean>>({});

    const threat = useMemo(
        () => analyzeEnemyComposition(enemySlugs),
        [enemySlugs]
    );

    const recommendations = useMemo(
        () =>
            recommendDraftPicks({
                userRole: selectedRole,
                enemySlugs,
                bannedSlugs,
                allySlugs,
                partyMode,
                pickSide,
                pickSlot,
            }),
        [selectedRole, enemySlugs, bannedSlugs, allySlugs, partyMode, pickSide, pickSlot]
    );

    const filteredPickerHeroes = useMemo(() => {
        const q = pickerSearch.trim().toLowerCase();
        return HEROES.filter((hero) => {
            if (pickerRole !== "all" && !hero.roles.includes(pickerRole)) return false;
            if (q && !hero.name.toLowerCase().includes(q)) return false;
            return true;
        }).sort((a, b) => {
            const scoreA = a.stats.pickRate * 10 + a.stats.banRate;
            const scoreB = b.stats.pickRate * 10 + b.stats.banRate;
            return scoreB - scoreA;
        });
    }, [pickerSearch, pickerRole]);

    const visibleRecs = showAllRecs
        ? recommendations.slice(0, 8)
        : recommendations.slice(0, 4);

    const enemyHeroes = useMemo(
        () =>
            enemySlugs
                .map((slug) => HERO_MAP[slug])
                .filter((h): h is NonNullable<typeof h> => Boolean(h)),
        [enemySlugs]
    );

    const allyHeroes = useMemo(
        () =>
            allySlugs
                .map((slug) => HERO_MAP[slug])
                .filter((h): h is NonNullable<typeof h> => Boolean(h)),
        [allySlugs]
    );

    const counterPlansBySlug = useMemo(() => {
        const map = new Map<string, CounterBuildRecommendation>();
        for (const rec of visibleRecs) {
            map.set(
                rec.hero.slug,
                generateCounterBuildForDraft(rec.hero, enemyHeroes, selectedRole, allyHeroes)
            );
        }
        return map;
    }, [visibleRecs, enemyHeroes, selectedRole, allyHeroes]);

    const topPick = recommendations[0];

    const matchupAnalysis = useMemo(
        () => analyzeDraftMatchup(allySlugs, enemySlugs, topPick?.hero.slug),
        [allySlugs, enemySlugs, topPick?.hero.slug]
    );

    const loadPresetScenario = () => {
        resetDraft();
        setSelectedRole("gold");
        setPartyMode("trio");
        setPickSide("second");
        setPickSlot("mid");
        toggleAllyHero("angela");
        toggleEnemyHero("hirara");
        toggleEnemyHero("tigreal");
    };

    return (
        <div className="space-y-4">
            {/* Mobile Quick Jump Strip */}
            {topPick && (
                <a
                    href="#hasil-rekomendasi"
                    className="surface-panel flex lg:hidden items-center justify-between gap-2.5 rounded-lg border-role-gold/40 px-3 py-2.5"
                >
                    <div className="flex items-center gap-2.5 min-w-0">
                        <HeroAvatar hero={topPick.hero} size="xs" />
                        <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-white">
                                Top {ROLE_META[selectedRole].shortLabel}:{" "}
                                <span className="text-role-gold">{topPick.hero.name}</span>{" "}
                                <span className="font-mono text-emerald-400 tabular-nums">
                                    {topPick.score}
                                </span>
                            </p>
                            <p className="truncate font-mono text-[10px] text-[#848e9f]">
                                {topPick.tagBadge} · {(enemyHeroes.length > 0 ? counterPlansBySlug.get(topPick.hero.slug)?.battleSpell.spell : topPick.recommendedSpell) ?? topPick.recommendedSpell}
                            </p>
                        </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded bg-role-gold px-2 py-1 text-[10px] font-bold uppercase text-[#080a0f] shrink-0">
                        Hasil
                        <ArrowDown className="h-3 w-3" />
                    </span>
                </a>
            )}

            {/* Main Split Grid */}
            <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
                {/* ==================== KOLOM KIRI: KONFIGURASI & 5v5 BOARD ==================== */}
                <div className="min-w-0 space-y-4 lg:col-span-6 xl:col-span-7 lg:sticky lg:top-18">
                    {/* Panel 1: Role & Kondisi Draft */}
                    <section className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                            <div className="flex items-center gap-2 min-w-0">
                                <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white truncate">
                                    Pengaturan Draft
                                </h2>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                    type="button"
                                    onClick={loadPresetScenario}
                                    className="rounded border border-role-mid/35 bg-role-mid/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-role-mid transition hover:bg-role-mid/20"
                                >
                                    Simulasi 2.2.23
                                </button>
                                {(enemySlugs.length > 0 || allySlugs.length > 0 || bannedSlugs.length > 0) && (
                                    <button
                                        type="button"
                                        onClick={resetDraft}
                                        className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/4 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-[#c5cddb] transition hover:border-white/25 hover:text-white"
                                    >
                                        <RotateCcw className="h-3 w-3" />
                                        <span>Reset</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="p-3.5 space-y-3.5">
                            {/* Lane Selector */}
                            <div className="space-y-1.5">
                                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                                    Lane Kamu
                                </p>
                                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                                    {ROLE_LIST.map((role, idx) => {
                                        const active = selectedRole === role.id;
                                        return (
                                            <button
                                                key={role.id}
                                                type="button"
                                                onClick={() => setSelectedRole(role.id)}
                                                className={cn(
                                                    "inline-flex items-center justify-center gap-1.5 rounded-md border px-2 py-2 text-xs font-bold transition",
                                                    idx === ROLE_LIST.length - 1 && "col-span-2 sm:col-span-1",
                                                    active
                                                        ? cn("border-role-gold/70 bg-role-gold/10", role.colorClass)
                                                        : "border-white/8 bg-[#0b0e16] text-[#9aa5b8] hover:border-white/20 hover:text-white"
                                                )}
                                            >
                                                <LaneIcon role={role.id} className="h-3.5 w-3.5 shrink-0" />
                                                <span className="truncate">{role.shortLabel}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Mode Party + Giliran + Posisi Slot (Kompak & Dinamis 1st vs 2nd Pick) */}
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                                <div className="space-y-1 min-w-0 sm:col-span-12 xl:col-span-5">
                                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                                        Mode Party
                                    </p>
                                    <div className="grid grid-cols-4 gap-1 rounded-md border border-white/8 bg-[#080a0f] p-0.5">
                                        {PARTY_OPTIONS.map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                onClick={() => setPartyMode(opt.id)}
                                                className={cn(
                                                    "rounded py-1.5 text-[11px] font-bold transition active:scale-[0.98]",
                                                    partyMode === opt.id
                                                        ? "bg-role-gold/18 text-role-gold ring-1 ring-inset ring-role-gold/45"
                                                        : "text-[#8a94a6] hover:text-white"
                                                )}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-1 min-w-0 sm:col-span-5 xl:col-span-3">
                                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                                        Giliran
                                    </p>
                                    <div className="grid grid-cols-2 gap-1 rounded-md border border-white/8 bg-[#080a0f] p-0.5">
                                        {SIDE_OPTIONS.map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                onClick={() => setPickSide(opt.id)}
                                                className={cn(
                                                    "inline-flex items-center justify-center gap-1.5 rounded py-1.5 px-1.5 text-[11px] font-bold transition active:scale-[0.98]",
                                                    pickSide === opt.id
                                                        ? "bg-white/14 text-white ring-1 ring-inset ring-white/15"
                                                        : "text-[#8a94a6] hover:text-white"
                                                )}
                                            >
                                                <span
                                                    className={cn(
                                                        "h-1.5 w-1.5 rounded-full shrink-0",
                                                        opt.id === "first" ? "bg-sky-400" : "bg-rose-400",
                                                        pickSide !== opt.id && "opacity-40"
                                                    )}
                                                />
                                                <span>{opt.id === "first" ? "1st" : "2nd"}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-1 min-w-0 sm:col-span-7 xl:col-span-4">
                                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                                        Posisi Slot ({pickSide === "first" ? "1-2-2" : "2-2-1"})
                                    </p>
                                    <div className="grid grid-cols-3 gap-1 rounded-md border border-white/8 bg-[#080a0f] p-0.5">
                                        {slotOptions.map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                onClick={() => setPickSlot(opt.id)}
                                                className={cn(
                                                    "rounded py-1.5 px-1 text-[11px] font-bold transition truncate active:scale-[0.98]",
                                                    pickSlot === opt.id
                                                        ? "bg-white/14 text-white ring-1 ring-inset ring-white/15"
                                                        : "text-[#8a94a6] hover:text-white"
                                                )}
                                            >
                                                {opt.short}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Panel 2: Papan Draft 5v5 (Tim Kamu vs Musuh) + Picker 133 Hero */}
                    <section className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                            <div className="flex items-center gap-2 min-w-0">
                                <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white truncate">
                                    Papan Draft 5v5
                                </h2>
                            </div>

                            <div className="flex items-center gap-2 font-mono text-[10px] text-[#848e9f] shrink-0">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setPickerMode((m) => (m === "ban" ? "enemy" : "ban"))
                                    }
                                    className={cn(
                                        "inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase transition",
                                        pickerMode === "ban"
                                            ? "bg-amber-400 text-[#080a0f]"
                                            : "border border-rose-400/35 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                                    )}
                                >
                                    <Ban className="h-3 w-3" />
                                    <span>
                                        {pickerMode === "ban"
                                            ? `Mode Ban (${bannedSlugs.length}/10)`
                                            : `Ban (${bannedSlugs.length}/10)`}
                                    </span>
                                </button>
                            </div>
                        </div>

                        <div className="p-3.5 space-y-3.5">
                            {/* Dual Team Strip: Ally (4+1) vs Enemy (5) */}
                            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                                {/* Tim Kamu */}
                                <div className="rounded-lg border border-role-mid/25 bg-[#080a0f]/75 p-2.5 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-role-mid">
                                            <Shield className="h-3 w-3" />
                                            Tim Kamu ({allySlugs.length}/4 Rekan)
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setPickerMode("ally")}
                                            className={cn(
                                                "rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase transition",
                                                pickerMode === "ally"
                                                    ? "bg-role-mid text-[#080a0f]"
                                                    : "bg-white/6 text-[#8a94a6] hover:text-white"
                                            )}
                                        >
                                            {pickerMode === "ally" ? "Aktif" : "+ Pilih Rekan"}
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-5 gap-1">
                                        <div className="flex flex-col items-center justify-center rounded border border-role-gold/50 bg-role-gold/10 py-2 px-1 text-center">
                                            <LaneIcon
                                                role={selectedRole}
                                                className={cn("h-4 w-4", ROLE_META[selectedRole].colorClass)}
                                            />
                                            <span className="mt-1 truncate w-full font-mono text-[9px] font-bold text-role-gold">
                                                KAMU
                                            </span>
                                        </div>
                                        {[0, 1, 2, 3].map((idx) => {
                                            const slug = allySlugs[idx];
                                            const hero = slug ? HERO_MAP[slug] : null;
                                            if (!hero) {
                                                return (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={() => setPickerMode("ally")}
                                                        className="flex flex-col items-center justify-center rounded border border-dashed border-white/15 bg-[#0d1018] py-2 px-1 text-center hover:border-role-mid/50"
                                                    >
                                                        <span className="font-mono text-[9px] font-bold text-[#636c7d]">
                                                            A{idx + 1}
                                                        </span>
                                                    </button>
                                                );
                                            }
                                            return (
                                                <div
                                                    key={hero.slug}
                                                    className="relative flex flex-col items-center gap-1 rounded border border-role-mid/50 bg-[#101928] p-1 text-center min-w-0"
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => removeAllyHero(hero.slug)}
                                                        aria-label={`Hapus ${hero.name}`}
                                                        className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded bg-role-mid text-[#080a0f]"
                                                    >
                                                        <X className="h-2.5 w-2.5" />
                                                    </button>
                                                    <HeroAvatar hero={hero} size="xs" />
                                                    <span className="w-full truncate text-[9px] font-bold text-white leading-none">
                                                        {hero.name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Tim Musuh */}
                                <div className="rounded-lg border border-rose-400/25 bg-[#080a0f]/75 p-2.5 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-rose-400">
                                            <Swords className="h-3 w-3" />
                                            Tim Musuh ({enemySlugs.length}/5)
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setPickerMode("enemy")}
                                            className={cn(
                                                "rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase transition",
                                                pickerMode === "enemy"
                                                    ? "bg-rose-400 text-[#080a0f]"
                                                    : "bg-white/6 text-[#8a94a6] hover:text-white"
                                            )}
                                        >
                                            {pickerMode === "enemy" ? "Aktif" : "+ Pilih Musuh"}
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-5 gap-1">
                                        {[0, 1, 2, 3, 4].map((slotIdx) => {
                                            const slug = enemySlugs[slotIdx];
                                            const hero = slug ? HERO_MAP[slug] : null;

                                            if (!hero) {
                                                return (
                                                    <button
                                                        key={slotIdx}
                                                        type="button"
                                                        onClick={() => setPickerMode("enemy")}
                                                        className="flex flex-col items-center justify-center rounded border border-dashed border-white/15 bg-[#0d1018] py-2 px-1 text-center hover:border-rose-400/50"
                                                    >
                                                        <span className="font-mono text-[9px] font-bold text-[#636c7d]">
                                                            M{slotIdx + 1}
                                                        </span>
                                                    </button>
                                                );
                                            }

                                            return (
                                                <div
                                                    key={hero.slug}
                                                    className="relative flex flex-col items-center gap-1 rounded border border-rose-400/55 bg-[#1b1116] p-1 text-center min-w-0"
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => removeEnemyHero(hero.slug)}
                                                        aria-label={`Hapus ${hero.name}`}
                                                        className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded bg-rose-500 text-white"
                                                    >
                                                        <X className="h-2.5 w-2.5" />
                                                    </button>
                                                    <HeroAvatar hero={hero} size="xs" />
                                                    <span className="w-full truncate text-[9px] font-bold text-white leading-none">
                                                        {hero.name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Threat Warnings Strip */}
                            {threat.warnings.length > 0 && (
                                <div className="rounded-r-md border-l-2 border-rose-400 bg-rose-500/8 px-3 py-2 space-y-1">
                                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-400">
                                        Analisis Ancaman Lawan
                                    </p>
                                    {threat.warnings.map((warn) => (
                                        <p
                                            key={warn}
                                            className="text-[11px] text-rose-100/90 leading-snug"
                                        >
                                            — {warn}
                                        </p>
                                    ))}
                                </div>
                            )}

                            {/* Picker Toolbar */}
                            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-stretch xl:items-center justify-between gap-2 border-t border-white/8 pt-3">
                                <div className="relative flex-1 min-w-0">
                                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7485]" />
                                    <input
                                        type="text"
                                        value={pickerSearch}
                                        onChange={(e) => setPickerSearch(e.target.value)}
                                        placeholder={
                                            pickerMode === "ban"
                                                ? `Cari hero untuk DI-BAN (${HEROES.length} hero)...`
                                                : pickerMode === "enemy"
                                                    ? `Pilih hero MUSUH (${HEROES.length} hero)...`
                                                    : `Pilih REKAN TIM (${HEROES.length} hero)...`
                                        }
                                        className="w-full rounded-md border border-white/10 bg-[#080a0f] py-1.5 pl-8 pr-7 text-xs text-white placeholder:text-[#636c7d] focus:border-role-gold focus:outline-none"
                                    />
                                    {pickerSearch && (
                                        <button
                                            type="button"
                                            onClick={() => setPickerSearch("")}
                                            aria-label="Hapus pencarian"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6b7485] hover:text-white"
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </button>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center gap-1 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => setPickerRole("all")}
                                        className={cn(
                                            "rounded-md px-2 py-1 text-[11px] font-semibold transition shrink-0",
                                            pickerRole === "all"
                                                ? "bg-white/12 text-white"
                                                : "text-[#7c8698] hover:text-white"
                                        )}
                                    >
                                        Semua
                                    </button>
                                    {ROLE_LIST.map((role) => (
                                        <button
                                            key={role.id}
                                            type="button"
                                            onClick={() => setPickerRole(role.id)}
                                            title={role.label}
                                            className={cn(
                                                "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition shrink-0",
                                                pickerRole === role.id
                                                    ? cn("bg-white/12", role.colorClass)
                                                    : "text-[#7c8698] hover:text-white"
                                            )}
                                        >
                                            <LaneIcon role={role.id} className="h-3 w-3 shrink-0" />
                                            <span className="hidden xs:inline">{role.shortLabel}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Scrollable Hero Grid */}
                            <div className="max-h-64 lg:max-h-64 xl:max-h-80 overflow-y-auto custom-scrollbar pr-1">
                                <div className="grid grid-cols-2 xs:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-1.5">
                                    {filteredPickerHeroes.map((hero) => {
                                        const isEnemy = enemySlugs.includes(hero.slug);
                                        const isAlly = allySlugs.includes(hero.slug);
                                        const isBanned = bannedSlugs.includes(hero.slug);
                                        const isFull =
                                            pickerMode === "ban"
                                                ? bannedSlugs.length >= 10 && !isBanned
                                                : pickerMode === "enemy"
                                                    ? enemySlugs.length >= 5 && !isEnemy
                                                    : allySlugs.length >= 4 && !isAlly;
                                        const isDisabled =
                                            pickerMode === "ban"
                                                ? isFull
                                                : isFull || isBanned;

                                        return (
                                            <button
                                                key={hero.slug}
                                                type="button"
                                                disabled={isDisabled}
                                                onClick={() => {
                                                    if (pickerMode === "ban") {
                                                        toggleBannedHero(hero.slug);
                                                    } else if (pickerMode === "enemy") {
                                                        toggleEnemyHero(hero.slug);
                                                    } else {
                                                        toggleAllyHero(hero.slug);
                                                    }
                                                }}
                                                className={cn(
                                                    "flex items-center gap-2 rounded-md border p-1.5 text-left transition min-w-0",
                                                    isEnemy
                                                        ? "border-rose-400 bg-rose-500/12"
                                                        : isAlly
                                                            ? "border-role-mid bg-role-mid/12"
                                                            : isBanned
                                                                ? "border-white/5 bg-[#0b0e16] opacity-35 cursor-not-allowed"
                                                                : isFull
                                                                    ? "border-white/5 bg-[#0b0e16] opacity-45 cursor-not-allowed"
                                                                    : "border-white/8 bg-[#0b0e16] hover:border-role-gold/60 hover:bg-white/5"
                                                )}
                                            >
                                                <HeroAvatar hero={hero} size="xs" />
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-[11px] font-bold text-white leading-tight">
                                                        {hero.name}
                                                    </p>
                                                    <p className="truncate font-mono text-[9px] text-[#7f899c]">
                                                        {isBanned
                                                            ? "DI-BAN"
                                                            : isEnemy
                                                                ? "MUSUH"
                                                                : isAlly
                                                                    ? "REKAN"
                                                                    : `${hero.tier} · ${ROLE_META[hero.roles[0]].shortLabel}`}
                                                    </p>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* ==================== KOLOM KANAN: REKOMENDASI PICK (STICKY) ==================== */}
                <section
                    id="hasil-rekomendasi"
                    className="min-w-0 space-y-3 lg:col-span-6 xl:col-span-5"
                >
                    {/* Analisis Tempo Power Spike & Komposisi 5v5 */}
                    {matchupAnalysis.enemyCurve && matchupAnalysis.allyCurve && (
                        <div className="surface-panel rounded-lg border border-white/10 p-3 space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-role-gold">
                                    Analisis Tempo Power Spike ({matchupAnalysis.allyCount}v{matchupAnalysis.enemyCount})
                                    {matchupAnalysis.includesPreviewPick ? " · +Top Pick" : ""}
                                </p>
                                <span className="font-mono text-[9.5px] text-[#8d97aa]">
                                    Win Rate per Menit
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { label: "Early (<12m)", ally: matchupAnalysis.allyCurve.early, enemy: matchupAnalysis.enemyCurve.early, diff: matchupAnalysis.earlyDiff },
                                    { label: "Mid (12-16m)", ally: matchupAnalysis.allyCurve.mid, enemy: matchupAnalysis.enemyCurve.mid, diff: matchupAnalysis.midDiff },
                                    { label: "Late (16m+)", ally: matchupAnalysis.allyCurve.late, enemy: matchupAnalysis.enemyCurve.late, diff: matchupAnalysis.lateDiff },
                                ].map((phase) => (
                                    <div key={phase.label} className="rounded-md border border-white/8 bg-[#0b0e16] p-2">
                                        <div className="flex items-center justify-between gap-1">
                                            <span className="font-mono text-[9px] text-[#8d97aa]">{phase.label}</span>
                                            <span className={phase.diff >= 0.8 ? "font-mono text-[9.5px] font-bold text-emerald-400" : phase.diff <= -0.8 ? "font-mono text-[9.5px] font-bold text-rose-400" : "font-mono text-[9.5px] font-bold text-[#c9d1e0]"}>
                                                {phase.diff > 0 ? "+" + phase.diff : phase.diff}%
                                            </span>
                                        </div>
                                        <p className="mt-1 font-mono text-[10.5px] font-bold text-white tabular-nums">
                                            {phase.ally}% <span className="text-[#636c7d] font-normal">vs</span> {phase.enemy}%
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-[11px] text-[#dce2ee] leading-snug">
                                {matchupAnalysis.tempoVerdict}
                            </p>
                            {(matchupAnalysis.warnings.length > 0 || matchupAnalysis.strengths.length > 0) && (
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                    {matchupAnalysis.strengths.map((s) => (
                                        <span key={s} className="rounded border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-200">
                                            {s}
                                        </span>
                                    ))}
                                    {matchupAnalysis.warnings.map((w) => (
                                        <span key={w} className="rounded border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-200">
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                    <div className="surface-panel rounded-lg p-3.5 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                                <LaneIcon
                                    role={selectedRole}
                                    className={cn(
                                        "h-4 w-4 shrink-0",
                                        ROLE_META[selectedRole].colorClass
                                    )}
                                />
                                <h2 className="font-display text-base xs:text-lg font-extrabold uppercase tracking-wider text-white truncate">
                                    Rekomendasi {ROLE_META[selectedRole].label}
                                </h2>
                            </div>

                            <span className="font-mono text-[10px] font-bold uppercase text-role-gold shrink-0">
                                PATCH {SYNC_INFO.patchVersion} · {partyMode === "five" ? "5-MAN" : partyMode}
                            </span>
                        </div>

                        <p className="text-[11px] text-[#949eb0] leading-relaxed">
                            {enemySlugs.length === 0
                                ? "Pilih musuh atau rekan di papan 5v5 untuk hitung counter & build adaptif."
                                : enemySlugs.length <= 2
                                    ? `${enemySlugs.length} musuh & ${allySlugs.length} rekan terlihat — memadukan Meta OP, sinergi tim & counter awal.`
                                    : `Rekomendasi counter, build, emblem & spell lawan ${enemySlugs.length} musuh.`}
                        </p>
                    </div>

                    <div className="space-y-2.5">
                        <AnimatePresence mode="popLayout">
                            {visibleRecs.map((rec, index) => {
                                const counterPlan = counterPlansBySlug.get(rec.hero.slug);
                                const activeSpellName =
                                    enemyHeroes.length > 0 && counterPlan
                                        ? counterPlan.battleSpell.spell
                                        : rec.recommendedSpell;
                                const activeSpellReason =
                                    enemyHeroes.length > 0 && counterPlan
                                        ? counterPlan.battleSpell.reason
                                        : rec.spellReason;
                                const spellObj =
                                    BATTLE_SPELLS[
                                    activeSpellName as keyof typeof BATTLE_SPELLS
                                    ] ?? BATTLE_SPELLS[rec.recommendedSpell];
                                const swappedMap = new Map(
                                    (counterPlan?.swappedIn ?? []).map((s) => [s.slug, s.reason])
                                );

                                return (
                                    <motion.article
                                        key={rec.hero.slug}
                                        layout
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.15 }}
                                        className={cn(
                                            "surface-panel min-w-0 overflow-hidden rounded-lg",
                                            index === 0 && "border-role-gold/55 ring-1 ring-role-gold/20"
                                        )}
                                    >
                                        <div className="surface-header flex items-start justify-between gap-2.5 p-3">
                                            <Link
                                                href={`/heroes/${rec.hero.slug}`}
                                                className="flex items-center gap-2.5 min-w-0 group"
                                            >
                                                <span
                                                    className={cn(
                                                        "flex h-6 w-5 items-center justify-center font-mono text-xs font-extrabold shrink-0",
                                                        index === 0 ? "text-role-gold" : "text-[#6d7789]"
                                                    )}
                                                >
                                                    #{index + 1}
                                                </span>
                                                <HeroAvatar hero={rec.hero} size="md" />
                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        <h3 className="truncate text-sm font-extrabold text-white group-hover:text-role-gold transition-colors">
                                                            {rec.hero.name}
                                                        </h3>
                                                        <TierBadge tier={rec.hero.tier} size="xs" />
                                                        <PatchBadge status={rec.hero.patchStatus} compact />
                                                        <ArrowUpRight className="h-3 w-3 text-[#636c7d] group-hover:text-role-gold shrink-0" />
                                                    </div>
                                                    <div className={cn("mt-1 flex items-center gap-1.5", TAG_BADGE_STYLE[rec.tagBadge])}>
                                                        <span className="h-1.5 w-1.5 rounded-full bg-current shrink-0" />
                                                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider leading-none">
                                                            {rec.tagBadge}
                                                        </span>
                                                    </div>
                                                </div>
                                            </Link>

                                            <div className="text-right shrink-0">
                                                <p
                                                    className={cn(
                                                        "font-display text-2xl font-extrabold leading-none tabular-nums",
                                                        RATING_COLOR[rec.matchRating]
                                                    )}
                                                >
                                                    {rec.score}
                                                </p>
                                                <p className="mt-0.5 font-mono text-[9px] font-semibold uppercase text-[#7f899c]">
                                                    {rec.matchRating}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="p-3 space-y-2.5">
                                            <p className="rounded-r border-l-2 border-white/20 bg-[#080a0f]/70 px-2.5 py-1.5 text-[11px] text-[#dce2ee] leading-snug">
                                                {rec.draftTip}
                                            </p>

                                            <div className="space-y-1 text-[11px] leading-snug">
                                                {rec.reasons.map((reason) => (
                                                    <p
                                                        key={reason}
                                                        className="flex items-start gap-2 text-[#c5cddb]"
                                                    >
                                                        <span className="font-mono font-bold text-emerald-400 shrink-0">
                                                            +
                                                        </span>
                                                        <span className="min-w-0">{reason}</span>
                                                    </p>
                                                ))}
                                                {rec.risks.map((risk) => (
                                                    <p
                                                        key={risk}
                                                        className="flex items-start gap-2 text-rose-200/85"
                                                    >
                                                        <span className="font-mono font-bold text-rose-400 shrink-0">
                                                            !
                                                        </span>
                                                        <span className="min-w-0">{risk}</span>
                                                    </p>
                                                ))}
                                            </div>

                                            {/* Full Counter Build (6 Item), Emblem & Spell Adaptif */}
                                            {(() => {
                                                const isDetailOpen = Boolean(expandedBuilds[rec.hero.slug]);
                                                const hasDetailNotes =
                                                    Boolean(counterPlan && counterPlan.swappedIn.length > 0) ||
                                                    Boolean(counterPlan && counterPlan.reserveItems.length > 0);
                                                const activeTalents =
                                                    counterPlan?.recommendedEmblem.talents ?? rec.hero.emblem.talents;
                                                const suppressNote = counterPlan?.recommendedEmblem.changed
                                                    ? counterPlan.emblemTweaks.find((t) =>
                                                          /Suppress|Momen Beku|Concussive/i.test(t)
                                                      )
                                                    : undefined;

                                                return (
                                                    <div className="space-y-2 border-t border-white/8 pt-2.5">
                                                        <div className="rounded-md border border-white/8 bg-[#0b0e16] p-2.5 space-y-2">
                                                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                                                                <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-role-mid">
                                                                    {enemyHeroes.length > 0
                                                                        ? "Build vs " + enemyHeroes.length + " Musuh"
                                                                        : "Rekomendasi Build"}
                                                                </p>
                                                                <div className="flex items-center gap-2">
                                                                    {swappedMap.size > 0 && (
                                                                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-bold text-emerald-400">
                                                                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                                                            {swappedMap.size} Diadaptasi
                                                                        </span>
                                                                    )}
                                                                    {hasDetailNotes && (
                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                setExpandedBuilds((prev) => ({
                                                                                    ...prev,
                                                                                    [rec.hero.slug]: !prev[rec.hero.slug],
                                                                                }))
                                                                            }
                                                                            className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#9aa5b8] hover:text-role-gold transition-colors"
                                                                        >
                                                                            <span>{isDetailOpen ? "Ringkas" : "Detail"}</span>
                                                                            {isDetailOpen ? (
                                                                                <ChevronUp className="h-3 w-3" />
                                                                            ) : (
                                                                                <ChevronDown className="h-3 w-3" />
                                                                            )}
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            <div className="grid grid-cols-3 ml:grid-cols-6 gap-1.5">
                                                                {(
                                                                    counterPlan?.itemSlugs ??
                                                                    rec.hero.builds[0]?.itemSlugs ??
                                                                    []
                                                                ).map((slug, idx) => {
                                                                    const item = ITEM_MAP[slug];
                                                                    if (!item) return null;
                                                                    const swapReason = swappedMap.get(slug);
                                                                    return (
                                                                        <Tooltip key={slug + "-" + idx}>
                                                                            <TooltipTrigger
                                                                                type="button"
                                                                                className={cn(
                                                                                    "group relative flex flex-col items-center gap-1 rounded border p-1.5 text-center min-w-0 transition focus:outline-none",
                                                                                    swapReason
                                                                                        ? "border-emerald-400/55 bg-emerald-500/8 hover:border-emerald-400"
                                                                                        : "border-white/8 bg-white/[0.025] hover:border-white/25"
                                                                                )}
                                                                            >
                                                                                {swapReason && (
                                                                                    <span
                                                                                        aria-hidden="true"
                                                                                        className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-400"
                                                                                    />
                                                                                )}
                                                                                <ItemIcon
                                                                                    name={item.name}
                                                                                    image={item.image}
                                                                                    category={item.category}
                                                                                    size="xs"
                                                                                    className="h-6 w-6 rounded-xs border-0"
                                                                                />
                                                                                <span
                                                                                    className={cn(
                                                                                        "w-full truncate text-[9px] font-semibold leading-none",
                                                                                        swapReason ? "text-emerald-300" : "text-[#dce2ee]"
                                                                                    )}
                                                                                >
                                                                                    {item.name}
                                                                                </span>
                                                                            </TooltipTrigger>

                                                                            <TooltipContent
                                                                                side="top"
                                                                                sideOffset={6}
                                                                                className="w-64 max-w-[calc(100vw-2rem)] flex-col items-start gap-1.5 rounded-lg border border-white/15 bg-[#0c0f17]/98 p-2.5 text-left text-xs text-[#eaeef6] shadow-2xl backdrop-blur-xl"
                                                                            >
                                                                                <div className="flex w-full items-start justify-between gap-2">
                                                                                    <div className="flex items-center gap-2 min-w-0">
                                                                                        <ItemIcon
                                                                                            name={item.name}
                                                                                            image={item.image}
                                                                                            category={item.category}
                                                                                            size="xs"
                                                                                            active={Boolean(swapReason)}
                                                                                        />
                                                                                        <div className="min-w-0">
                                                                                            <p className="truncate font-bold text-white">{item.name}</p>
                                                                                            <GoldPrice
                                                                                                amount={item.price}
                                                                                                iconClassName="h-3 w-3"
                                                                                                className="font-mono text-[10px] font-bold text-role-gold"
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    {swapReason && (
                                                                                        <span className="font-mono text-[9px] font-bold uppercase text-emerald-400 shrink-0">
                                                                                            Counter
                                                                                        </span>
                                                                                    )}
                                                                                </div>
                                                                                <p className="text-[10.5px] font-semibold text-emerald-400 leading-snug">
                                                                                    {item.statsSummary}
                                                                                </p>
                                                                                {swapReason ? (
                                                                                    <p className="border-t border-white/10 pt-1.5 text-[10.5px] text-emerald-100 leading-snug">
                                                                                        {swapReason}
                                                                                    </p>
                                                                                ) : (
                                                                                    <p className="border-t border-white/10 pt-1.5 line-clamp-3 text-[10.5px] text-[#b9c2d3] leading-snug">
                                                                                        {item.passiveDesc}
                                                                                    </p>
                                                                                )}
                                                                            </TooltipContent>
                                                                        </Tooltip>
                                                                    );
                                                                })}
                                                            </div>

                                                            {isDetailOpen && counterPlan && counterPlan.swappedIn.length > 0 && (
                                                                <div className="space-y-1 border-t border-white/6 pt-1.5">
                                                                    {counterPlan.swappedIn.map((sw) => {
                                                                        const item = ITEM_MAP[sw.slug];
                                                                        if (!item) return null;
                                                                        return (
                                                                            <p key={sw.slug} className="text-[10px] text-emerald-200/90 leading-snug">
                                                                                <span className="font-bold text-emerald-400">{item.name}:</span> {sw.reason}
                                                                            </p>
                                                                        );
                                                                    })}
                                                                </div>
                                                            )}

                                                            {counterPlan && counterPlan.reserveItems.length > 0 && (
                                                                <div className="space-y-1.5 border-t border-white/6 pt-2">
                                                                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-amber-300/85">
                                                                        Cadangan Late Game
                                                                    </p>
                                                                    <div className="grid grid-cols-1 xs:grid-cols-2 gap-1.5">
                                                                        {counterPlan.reserveItems.map((res) => {
                                                                            const item = ITEM_MAP[res.slug];
                                                                            if (!item) return null;
                                                                            return (
                                                                                <Tooltip key={res.slug}>
                                                                                    <TooltipTrigger
                                                                                        type="button"
                                                                                        className="flex w-full items-center gap-2 rounded border border-white/8 bg-white/[0.02] p-1.5 text-left transition hover:border-amber-400/40 focus:outline-none"
                                                                                    >
                                                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                                                        <img src={item.image} alt={item.name} className="h-6 w-6 rounded border border-white/12 shrink-0" />
                                                                                        <div className="min-w-0 flex-1">
                                                                                            <p className="truncate text-[10px] font-bold text-[#e6eaf2] leading-tight">{item.name}</p>
                                                                                            <p className="truncate font-mono text-[9px] text-amber-300/85">{res.tag}</p>
                                                                                            {isDetailOpen && (
                                                                                                <p className="mt-1 text-[9.5px] text-[#9aa5b8] leading-snug">{res.reason}</p>
                                                                                            )}
                                                                                        </div>
                                                                                    </TooltipTrigger>
                                                                                    <TooltipContent
                                                                                        side="top"
                                                                                        sideOffset={6}
                                                                                        className="w-64 max-w-[calc(100vw-2rem)] flex-col items-start gap-1.5 rounded-lg border border-white/15 bg-[#0c0f17]/98 p-2.5 text-left text-xs text-[#eaeef6] shadow-2xl backdrop-blur-xl"
                                                                                    >
                                                                                        <div className="flex w-full items-center justify-between gap-2">
                                                                                            <span className="font-bold text-white">{item.name}</span>
                                                                                            <GoldPrice amount={item.price} iconClassName="h-3 w-3" className="font-mono text-[10px] font-bold text-role-gold" />
                                                                                        </div>
                                                                                        <p className="text-[10.5px] font-semibold text-emerald-400 leading-snug">{item.statsSummary}</p>
                                                                                        <p className="border-t border-white/10 pt-1.5 text-[10.5px] text-amber-100/95 leading-snug">{res.reason}</p>
                                                                                    </TooltipContent>
                                                                                </Tooltip>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
                                                            <div className="min-w-0 rounded-md border border-white/8 bg-[#0b0e16] p-2 flex items-start gap-2">
                                                                {spellObj?.image && (
                                                                    // eslint-disable-next-line @next/next/no-img-element
                                                                    <img src={spellObj.image} alt={activeSpellName} className="h-7 w-7 rounded border border-white/12 shrink-0" />
                                                                )}
                                                                <div className="min-w-0">
                                                                    <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-role-gold">{activeSpellName}</p>
                                                                    <p className={cn("mt-0.5 text-[10px] text-[#9aa5b8] leading-snug", !isDetailOpen && "line-clamp-2")}>
                                                                        {activeSpellReason}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className="min-w-0 rounded-md border border-white/8 bg-[#0b0e16] p-2 space-y-1">
                                                                <div className="flex items-center justify-between gap-1.5">
                                                                    <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-purple-300 truncate">
                                                                        {counterPlan?.recommendedEmblem.mainEmblem ?? rec.hero.emblem.mainEmblem}
                                                                    </p>
                                                                    {counterPlan?.recommendedEmblem.changed && (
                                                                        <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold text-emerald-400 shrink-0">
                                                                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                                                            5v5
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <p className="text-[10px] font-semibold leading-snug text-[#dce2ee]">
                                                                    {activeTalents.map((talent, tIdx) => {
                                                                        const isSwapped =
                                                                            Boolean(counterPlan?.recommendedEmblem.changed) &&
                                                                            talent !== rec.hero.emblem.talents[tIdx];
                                                                        return (
                                                                            <span key={talent + "-" + tIdx}>
                                                                                {tIdx > 0 && <span className="mx-1 text-[#5e687a]">·</span>}
                                                                                <span className={isSwapped ? "font-bold text-emerald-300" : undefined}>{talent}</span>
                                                                            </span>
                                                                        );
                                                                    })}
                                                                </p>
                                                                {(counterPlan?.recommendedEmblem.changed ? counterPlan.recommendedEmblem.reason : counterPlan?.emblemTweaks[0]) && (
                                                                    <p className={cn("text-[10px] text-[#9aa5b8] leading-snug", !isDetailOpen && "line-clamp-2")}>
                                                                        {counterPlan?.recommendedEmblem.changed ? counterPlan.recommendedEmblem.reason : counterPlan?.emblemTweaks[0]}
                                                                    </p>
                                                                )}
                                                                {suppressNote && (
                                                                    <p className="text-[9.5px] text-amber-300/90 leading-snug border-t border-white/6 pt-1">{suppressNote}</p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })()}
                                        </div>
                                    </motion.article>
                                );
                            })}
                        </AnimatePresence>
                    </div>

                    {recommendations.length > 4 && (
                        <button
                            type="button"
                            onClick={() => setShowAllRecs((v) => !v)}
                            className="surface-panel w-full rounded-lg py-2.5 text-xs font-bold uppercase tracking-wide text-[#dce2ee] transition hover:border-white/25 hover:text-white"
                        >
                            {showAllRecs
                                ? "Tampilkan Top 4 Saja"
                                : `Tampilkan +${Math.min(8, recommendations.length) - 4} Opsi Alternatif`}
                        </button>
                    )}
                </section>
            </div>
        </div>
    );
}
