"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    AlertTriangle,
    ArrowDown,
    ArrowUpRight,
    Ban,
    Check,
    ChevronDown,
    ChevronUp,
    Link2,
    RefreshCw,
    RotateCcw,
    Search,
    Shield,
    Swords,
    X,
} from "lucide-react";
import {
    HEROES_LITE as HEROES,
    HERO_LITE_MAP as HERO_MAP,
    type HeroRankStats,
    SYNC_INFO,
} from "@/data/heroes-lite";
import { useLiveMetaStats } from "@/hooks/useLiveMetaStats";
import { ITEM_MAP } from "@/data/items";
import { BATTLE_SPELLS, ROLE_LIST, ROLE_META } from "@/data/emblems";
import type {
    DraftApiLaneMatchup,
    DraftApiResponse,
} from "@/lib/draft-api-types";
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

type LaneVerdict = DraftApiLaneMatchup["verdict"];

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
    "Counter Telak": "text-positive",
    "Blind Pick Aman": "text-role-mid",
    "Kombo Tim": "text-role-jungle",
    "Solid Pick": "text-ink-secondary",
};

const RATING_COLOR: Record<DraftRecommendation["matchRating"], string> = {
    "Sangat Cocok": "text-positive",
    Solid: "text-role-gold",
    Situasional: "text-role-mid",
    Berisiko: "text-enemy",
};

const LANE_VERDICT_STYLE: Record<LaneVerdict, string> = {
    "Unggul Lane": "border-positive/35 bg-positive/10 text-positive",
    Seimbang: "border-white/12 bg-white/4 text-ink-secondary",
    "Kalah Lane": "border-enemy/35 bg-enemy/10 text-enemy",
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
        enemyLaneOverrides,
        setSelectedRole,
        setPartyMode,
        setPickSide,
        setPickSlot,
        toggleAllyHero,
        removeAllyHero,
        toggleEnemyHero,
        removeEnemyHero,
        toggleBannedHero,
        setEnemyLaneOverride,
        clearEnemyLaneOverrides,
        hydrateDraft,
        resetDraft,
    } = useDraftStore();

    const searchParams = useSearchParams();
    const handledShareKeyRef = useRef<string | null>(null);
    const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "error">("idle");
    const slotOptions = SLOT_OPTIONS_BY_SIDE[pickSide];

    useEffect(() => {
        const shareKey = searchParams.toString();
        if (!shareKey || handledShareKeyRef.current === shareKey) return;

        const roleParam = searchParams.get("role");
        const partyParam = searchParams.get("party");
        const sideParam = searchParams.get("side");
        const slotParam = searchParams.get("slot");
        const enemyParam = searchParams.get("enemy");
        const allyParam = searchParams.get("ally");
        const banParam = searchParams.get("ban");
        const lanesParam = searchParams.get("lanes");

        const hasFullShare = Boolean(
            roleParam || partyParam || sideParam || slotParam || allyParam || banParam || lanesParam || enemyParam?.includes(",")
        );

        if (!hasFullShare && enemyParam) {
            handledShareKeyRef.current = shareKey;
            const latestEnemies = useDraftStore.getState().enemySlugs;
            if (HERO_MAP[enemyParam] && !latestEnemies.includes(enemyParam)) {
                toggleEnemyHero(enemyParam);
            }
            return;
        }

        if (!hasFullShare) return;
        handledShareKeyRef.current = shareKey;

        const parseSlugs = (raw: string | null, max: number) =>
            raw
                ? Array.from(
                      new Set(
                          raw
                              .split(",")
                              .map((s) => s.trim())
                              .filter((s) => Boolean(HERO_MAP[s]))
                      )
                  ).slice(0, max)
                : undefined;

        const validRoles: LaneRole[] = ["gold", "exp", "mid", "jungle", "roam"];
        const validParties: PartyMode[] = ["solo", "duo", "trio", "five"];
        const validSides: PickSide[] = ["first", "second"];
        const validSlots: PickSlot[] = ["early", "mid", "last"];

        const parsedEnemySlugs = parseSlugs(enemyParam, 5);
        const enemySet = new Set(parsedEnemySlugs ?? []);
        const parsedLanes: Partial<Record<string, LaneRole>> = {};
        if (lanesParam) {
            for (const pair of lanesParam.split(",")) {
                const [rawSlug, rawRole] = pair.split(":").map((s) => s.trim());
                if (
                    rawSlug &&
                    HERO_MAP[rawSlug] &&
                    validRoles.includes(rawRole as LaneRole) &&
                    (enemySet.size === 0 || enemySet.has(rawSlug))
                ) {
                    parsedLanes[rawSlug] = rawRole as LaneRole;
                }
            }
        }

        hydrateDraft({
            selectedRole: validRoles.includes(roleParam as LaneRole)
                ? (roleParam as LaneRole)
                : undefined,
            partyMode: validParties.includes(partyParam as PartyMode)
                ? (partyParam as PartyMode)
                : undefined,
            pickSide: validSides.includes(sideParam as PickSide)
                ? (sideParam as PickSide)
                : undefined,
            pickSlot: validSlots.includes(slotParam as PickSlot)
                ? (slotParam as PickSlot)
                : undefined,
            enemySlugs: parsedEnemySlugs,
            allySlugs: parseSlugs(allyParam, 4),
            bannedSlugs: parseSlugs(banParam, 10),
            enemyLaneOverrides: lanesParam ? parsedLanes : undefined,
        });
    }, [searchParams, toggleEnemyHero, hydrateDraft]);

    const [pickerMode, setPickerMode] = useState<"enemy" | "ally" | "ban">("enemy");
    const [pickerSearch, setPickerSearch] = useState("");
    const [pickerRole, setPickerRole] = useState<LaneRole | "all">("all");
    const [showAllRecs, setShowAllRecs] = useState(false);
    const [expandedBuilds, setExpandedBuilds] = useState<Record<string, boolean>>({});
    const [draftResponse, setDraftResponse] = useState<DraftApiResponse | null>(null);
    const [isComputingDraft, setIsComputingDraft] = useState(false);
    const [draftError, setDraftError] = useState<string | null>(null);
    const [draftRetryNonce, setDraftRetryNonce] = useState(0);
    const draftCacheRef = useRef<Map<string, DraftApiResponse>>(new Map());

    const enemyHeroes = useMemo(
        () =>
            enemySlugs
                .map((slug) => HERO_MAP[slug])
                .filter((h): h is NonNullable<typeof h> => Boolean(h)),
        [enemySlugs]
    );

    const activeEnemyLaneOverrides = useMemo(() => {
        const next: Partial<Record<string, LaneRole>> = {};
        for (const slug of enemySlugs) {
            if (enemyLaneOverrides[slug]) {
                next[slug] = enemyLaneOverrides[slug];
            }
        }
        return next;
    }, [enemySlugs, enemyLaneOverrides]);

    const {
        rankStats,
        defaultRank: liveDefaultRank,
        source: metaSource,
        syncedAt,
        isRefreshing,
        refresh,
    } = useLiveMetaStats();

    const draftRequestKey = useMemo(
        () =>
            JSON.stringify({
                userRole: selectedRole,
                enemySlugs,
                allySlugs,
                bannedSlugs,
                partyMode,
                pickSide,
                pickSlot,
                enemyLaneOverrides: activeEnemyLaneOverrides,
                limit: 8,
            }),
        [
            selectedRole,
            enemySlugs,
            allySlugs,
            bannedSlugs,
            partyMode,
            pickSide,
            pickSlot,
            activeEnemyLaneOverrides,
        ]
    );

    useEffect(() => {
        draftCacheRef.current.clear();
    }, [syncedAt]);

    useEffect(() => {
        const cached = draftCacheRef.current.get(draftRequestKey);
        if (cached) {
            const t = window.setTimeout(() => {
                setDraftResponse(cached);
                setDraftError(null);
                setIsComputingDraft(false);
            }, 0);
            return () => window.clearTimeout(t);
        }

        const controller = new AbortController();
        let active = true;

        const run = async () => {
            setIsComputingDraft(true);
            setDraftError(null);
            try {
                const res = await fetch("/api/draft/recommend", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: draftRequestKey,
                    signal: controller.signal,
                    cache: "no-store",
                });
                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }
                const data = (await res.json()) as DraftApiResponse;
                if (!active) return;
                if (draftCacheRef.current.size > 40) {
                    const oldest = draftCacheRef.current.keys().next().value;
                    if (oldest) draftCacheRef.current.delete(oldest);
                }
                draftCacheRef.current.set(draftRequestKey, data);
                setDraftResponse(data);
            } catch (err) {
                if (!active || (err instanceof Error && err.name === "AbortError")) return;
                setDraftError("Gagal memuat rekomendasi server. Coba lagi.");
            } finally {
                if (active) setIsComputingDraft(false);
            }
        };

        // Coalesce initial URL hydration + rapid state updates into a single network request.
        const timer = window.setTimeout(() => {
            void run();
        }, 0);

        return () => {
            active = false;
            window.clearTimeout(timer);
            controller.abort();
        };
    }, [draftRequestKey, draftRetryNonce]);

    const threat = draftResponse?.threats ?? {
        totalEnemies: enemySlugs.length,
        physicalCount: 0,
        magicCount: 0,
        heavyCCCount: 0,
        suppressCount: 0,
        diveCount: 0,
        tankyCount: 0,
        sustainCount: 0,
        highMobilityCount: 0,
        warnings: [],
    };

    const suppressEnemies = useMemo(
        () =>
            (draftResponse?.suppressSlugs ?? [])
                .map((slug) => HERO_MAP[slug])
                .filter((h): h is NonNullable<typeof h> => Boolean(h)),
        [draftResponse]
    );

    const laneAssignmentsBySlug = draftResponse?.laneAssignments ?? {};

    const directLaneEntry = Object.entries(laneAssignmentsBySlug).find(
        ([slug, info]) => info.role === selectedRole && Boolean(HERO_MAP[slug])
    );
    const directLaneAssignment = directLaneEntry
        ? { ...directLaneEntry[1], hero: HERO_MAP[directLaneEntry[0]] }
        : null;

    const hasManualLaneOverrides = Object.keys(activeEnemyLaneOverrides).length > 0;

    const setEnemyLane = (slug: string, nextRole: LaneRole) => {
        setEnemyLaneOverride(slug, nextRole);
    };

    const cycleEnemyLane = (slug: string) => {
        const current = laneAssignmentsBySlug[slug];
        const hero = HERO_MAP[slug];
        if (!hero) return;
        const order = current?.possibleRoles ?? hero.roles;
        const currentRole = current?.role ?? hero.roles[0] ?? "exp";
        const idx = order.indexOf(currentRole);
        const nextRole = order[(idx + 1) % order.length];
        setEnemyLane(slug, nextRole);
    };

    const handleResetDraft = () => {
        resetDraft();
        clearEnemyLaneOverrides();
    };

    const handleCopyShareLink = async () => {
        const params = new URLSearchParams();
        params.set("role", selectedRole);
        params.set("party", partyMode);
        params.set("side", pickSide);
        params.set("slot", pickSlot);
        if (enemySlugs.length > 0) params.set("enemy", enemySlugs.join(","));
        if (allySlugs.length > 0) params.set("ally", allySlugs.join(","));
        if (bannedSlugs.length > 0) params.set("ban", bannedSlugs.join(","));
        const laneEntries = Object.entries(activeEnemyLaneOverrides).filter(
            ([, r]) => Boolean(r)
        );
        if (laneEntries.length > 0) {
            params.set(
                "lanes",
                laneEntries.map(([slug, role]) => `${slug}:${role}`).join(",")
            );
        }

        const shareUrl = `${window.location.origin}/draft?${params.toString()}`;
        let copied = false;
        try {
            await navigator.clipboard.writeText(shareUrl);
            copied = true;
        } catch {
            try {
                const ta = document.createElement("textarea");
                ta.value = shareUrl;
                ta.setAttribute("readonly", "");
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                copied = document.execCommand("copy");
                document.body.removeChild(ta);
            } catch {
                copied = false;
            }
        }
        setShareStatus(copied ? "copied" : "error");
        window.setTimeout(() => setShareStatus("idle"), 2400);
    };

    const liveStatsOverride = useMemo(() => {
        const flat: Partial<Record<string, HeroRankStats>> = {};
        for (const [slug, map] of Object.entries(rankStats)) {
            const s = map[liveDefaultRank];
            if (s && s.winRate > 0 && s.winRate < 100) flat[slug] = s;
        }
        return flat;
    }, [rankStats, liveDefaultRank]);

    const recommendations = useMemo(
        () => draftResponse?.recommendations ?? [],
        [draftResponse]
    );

    const filteredPickerHeroes = useMemo(() => {
        const q = pickerSearch.trim().toLowerCase();
        return HEROES.filter((hero) => {
            if (pickerRole !== "all" && !hero.roles.includes(pickerRole)) return false;
            if (q && !hero.name.toLowerCase().includes(q)) return false;
            return true;
        }).sort((a, b) => {
            const sa = liveStatsOverride[a.slug] ?? a.stats;
            const sb = liveStatsOverride[b.slug] ?? b.stats;
            const scoreA = sa.pickRate * 10 + sa.banRate;
            const scoreB = sb.pickRate * 10 + sb.banRate;
            return scoreB - scoreA;
        });
    }, [pickerSearch, pickerRole, liveStatsOverride]);

    const visibleRecs = showAllRecs
        ? recommendations.slice(0, 8)
        : recommendations.slice(0, 4);

    const topPick = recommendations[0];
    const topPickHero = topPick ? HERO_MAP[topPick.heroSlug] : undefined;

    const matchupAnalysis = draftResponse?.matchupAnalysis ?? {
        allyCurve: null,
        enemyCurve: null,
        earlyDiff: 0,
        midDiff: 0,
        lateDiff: 0,
        tempoVerdict: "",
        warnings: [],
        strengths: [],
        allyCount: allySlugs.length,
        enemyCount: enemySlugs.length,
        includesPreviewPick: false,
    };

    const loadPresetScenario = () => {
        handleResetDraft();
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
            {topPick && topPickHero && (
                <a
                    href="#hasil-rekomendasi"
                    className="surface-panel flex lg:hidden items-center justify-between gap-2.5 rounded-lg border-role-gold/40 px-3 py-2.5"
                >
                    <div className="flex items-center gap-2.5 min-w-0">
                        <HeroAvatar hero={topPickHero} size="xs" />
                        <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-white">
                                Top {ROLE_META[selectedRole].shortLabel}:{" "}
                                <span className="text-role-gold">{topPick.heroName}</span>{" "}
                                <span className="font-mono text-positive tabular-nums">
                                    {topPick.score}
                                </span>
                            </p>
                            <p className="truncate font-mono text-[10px] text-ink-muted">
                                {topPick.tagBadge} · {topPick.recommendedSpell}
                            </p>
                        </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded bg-role-gold px-2.5 py-1.5 text-[10px] font-bold uppercase text-[#090a0d] shrink-0">
                        Hasil
                        <ArrowDown className="h-3 w-3" />
                    </span>
                </a>
            )}

            {/* Main Split Grid */}
            <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
                {/* ==================== LEFT: SETTINGS & 5v5 BOARD (SAFE HEIGHT-CAPPED STICKY) ==================== */}
                <div className="min-w-0 space-y-4 lg:col-span-6 xl:col-span-7 lg:sticky lg:top-17 lg:max-h-[calc(100dvh-5.25rem)] lg:overflow-y-auto custom-scrollbar lg:pr-1">
                    {/* Panel 1: Draft Configuration */}
                    <section className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
                            <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white">
                                Pengaturan Draft
                            </h2>

                            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                                <button
                                    type="button"
                                    onClick={() => void refresh()}
                                    disabled={isRefreshing}
                                    title={
                                        metaSource === "live"
                                            ? "Skor draft memakai statistik live API Moonton (auto-refresh 5 mnt). Klik untuk segarkan."
                                            : "Memakai snapshot lokal (klik untuk mencoba sinkronisasi live)."
                                    }
                                    className={cn(
                                        "inline-flex items-center gap-1 rounded border px-2 py-1 font-mono text-[10px] font-bold uppercase transition disabled:opacity-60",
                                        metaSource === "live"
                                            ? "border-positive/40 bg-positive/10 text-positive hover:bg-positive/20"
                                            : "border-white/12 bg-surface-0 text-ink-secondary hover:text-white"
                                    )}
                                >
                                    <span
                                        className={cn(
                                            "h-1.5 w-1.5 rounded-full",
                                            metaSource === "live" ? "bg-positive motion-safe:animate-pulse" : "bg-ink-muted"
                                        )}
                                        aria-hidden="true"
                                    />
                                    <span>{metaSource === "live" ? "LIVE" : "SYNC"}</span>
                                    <RefreshCw className={cn("h-2.5 w-2.5", isRefreshing && "animate-spin")} aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    onClick={loadPresetScenario}
                                    className="rounded border border-white/10 bg-white/4 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-role-mid transition hover:bg-white/8"
                                >
                                    Simulasi {SYNC_INFO.patchVersion}
                                </button>
                                {(enemySlugs.length > 0 || allySlugs.length > 0 || bannedSlugs.length > 0) && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={handleCopyShareLink}
                                            className={cn(
                                                "inline-flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase transition",
                                                shareStatus === "copied"
                                                    ? "border-positive/50 bg-positive/12 text-positive"
                                                    : shareStatus === "error"
                                                        ? "border-enemy/50 bg-enemy/12 text-enemy"
                                                        : "border-white/12 bg-surface-0 text-ink-secondary hover:border-role-gold/45 hover:text-role-gold"
                                            )}
                                        >
                                            {shareStatus === "copied" ? (
                                                <Check className="h-3 w-3" aria-hidden="true" />
                                            ) : (
                                                <Link2 className="h-3 w-3" aria-hidden="true" />
                                            )}
                                            <span>
                                                {shareStatus === "copied"
                                                    ? "Tersalin"
                                                    : shareStatus === "error"
                                                        ? "Gagal Salin"
                                                        : "Salin Link"}
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleResetDraft}
                                            className="inline-flex items-center gap-1 rounded border border-white/12 bg-surface-0 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-ink-secondary transition hover:border-white/25 hover:text-white"
                                        >
                                            <RotateCcw className="h-3 w-3" />
                                            <span>Reset</span>
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="p-3 space-y-3">
                            {/* Lane Selector */}
                            <div className="space-y-1.5">
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                    Lane Kamu
                                </p>
                                <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
                                    {ROLE_LIST.map((role, idx) => {
                                        const active = selectedRole === role.id;
                                        return (
                                            <button
                                                key={role.id}
                                                type="button"
                                                aria-pressed={active}
                                                onClick={() => setSelectedRole(role.id)}
                                                className={cn(
                                                    "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md border px-2 py-1.5 text-xs font-semibold transition",
                                                    idx === ROLE_LIST.length - 1 && "col-span-2 xs:col-span-1",
                                                    active
                                                        ? cn("border-role-gold/70 bg-role-gold/10", role.colorClass)
                                                        : "border-white/8 bg-surface-0 text-ink-secondary hover:border-white/20 hover:text-white"
                                                )}
                                            >
                                                <LaneIcon role={role.id} className="h-3.5 w-3.5 shrink-0" />
                                                <span className="truncate">{role.shortLabel}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Party + Side + Pick Slot */}
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                                <div className="space-y-1 min-w-0 sm:col-span-12 xl:col-span-5">
                                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                        Mode Party
                                    </p>
                                    <div className="grid grid-cols-4 gap-0.5 rounded-md border border-white/8 bg-surface-0 p-0.5">
                                        {PARTY_OPTIONS.map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                aria-pressed={partyMode === opt.id}
                                                onClick={() => setPartyMode(opt.id)}
                                                className={cn(
                                                    "min-h-8 rounded-sm py-1 text-[11px] font-semibold transition",
                                                    partyMode === opt.id
                                                        ? "bg-role-gold/18 text-role-gold ring-1 ring-inset ring-role-gold/45"
                                                        : "text-ink-muted hover:text-white"
                                                )}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-1 min-w-0 sm:col-span-5 xl:col-span-3">
                                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                        Giliran
                                    </p>
                                    <div className="grid grid-cols-2 gap-0.5 rounded-md border border-white/8 bg-surface-0 p-0.5">
                                        {SIDE_OPTIONS.map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                aria-pressed={pickSide === opt.id}
                                                onClick={() => setPickSide(opt.id)}
                                                className={cn(
                                                    "inline-flex min-h-8 items-center justify-center gap-1.5 rounded-sm py-1 px-1.5 text-[11px] font-semibold transition",
                                                    pickSide === opt.id
                                                        ? "bg-surface-3 text-white ring-1 ring-inset ring-white/12"
                                                        : "text-ink-muted hover:text-white"
                                                )}
                                            >
                                                <span
                                                    className={cn(
                                                        "h-1.5 w-1.5 rounded-full shrink-0",
                                                        opt.id === "first" ? "bg-ally" : "bg-enemy",
                                                        pickSide !== opt.id && "opacity-40"
                                                    )}
                                                />
                                                <span>{opt.id === "first" ? "1st" : "2nd"}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-1 min-w-0 sm:col-span-7 xl:col-span-4">
                                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                        Slot ({pickSide === "first" ? "1-2-2" : "2-2-1"})
                                    </p>
                                    <div className="grid grid-cols-3 gap-0.5 rounded-md border border-white/8 bg-surface-0 p-0.5">
                                        {slotOptions.map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                aria-pressed={pickSlot === opt.id}
                                                onClick={() => setPickSlot(opt.id)}
                                                className={cn(
                                                    "min-h-8 rounded-sm py-1 px-1 text-[11px] font-semibold transition truncate",
                                                    pickSlot === opt.id
                                                        ? "bg-surface-3 text-white ring-1 ring-inset ring-white/12"
                                                        : "text-ink-muted hover:text-white"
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

                    {/* Panel 2: 5v5 Board & Hero Picker */}
                    <section className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
                            <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white">
                                Papan Draft 5v5
                            </h2>

                            <button
                                type="button"
                                aria-pressed={pickerMode === "ban"}
                                onClick={() =>
                                    setPickerMode((m) => (m === "ban" ? "enemy" : "ban"))
                                }
                                className={cn(
                                    "inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition",
                                    pickerMode === "ban"
                                        ? "bg-amber-400 text-[#090a0d]"
                                        : "border border-enemy/40 bg-enemy/10 text-rose-200 hover:bg-enemy/20"
                                )}
                            >
                                <Ban className="h-3 w-3" />
                                <span>
                                    {pickerMode === "ban" ? "Mode Ban" : "Ban"} ({bannedSlugs.length}/10)
                                </span>
                            </button>
                        </div>

                        <div className="p-3 space-y-3">
                            {/* Dual Team Strip */}
                            <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                                {/* Ally Team */}
                                <div className="rounded-md border border-ally/25 bg-surface-0 p-2.5 space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-ally">
                                            <Shield className="h-3 w-3" />
                                            Tim Kamu ({allySlugs.length}/4)
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setPickerMode("ally")}
                                            className={cn(
                                                "rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase transition",
                                                pickerMode === "ally"
                                                    ? "bg-ally text-[#090a0d]"
                                                    : "bg-surface-2 text-ink-secondary hover:text-white"
                                            )}
                                        >
                                            {pickerMode === "ally" ? "Aktif" : "+ Rekan"}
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
                                                        className="flex flex-col items-center justify-center rounded border border-dashed border-white/15 bg-surface-1 py-2 px-1 text-center hover:border-ally/50"
                                                    >
                                                        <span className="font-mono text-[9px] font-bold text-ink-muted">
                                                            A{idx + 1}
                                                        </span>
                                                    </button>
                                                );
                                            }
                                            return (
                                                <div
                                                    key={hero.slug}
                                                    className="relative flex flex-col items-center gap-1 rounded border border-ally/50 bg-[#101824] p-1 text-center min-w-0"
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => removeAllyHero(hero.slug)}
                                                        aria-label={`Hapus ${hero.name} dari tim`}
                                                        className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded bg-ally text-[#090a0d] hover:bg-sky-300"
                                                    >
                                                        <X className="h-2.5 w-2.5" />
                                                    </button>
                                                    <HeroAvatar hero={hero} size="xs" />
                                                    <span className="w-full truncate text-[9px] font-semibold text-white leading-none">
                                                        {hero.name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Enemy Team + Explicit Lane Assignment */}
                                <div className="rounded-md border border-enemy/25 bg-surface-0 p-2.5 space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-enemy">
                                            <Swords className="h-3 w-3" />
                                            Tim Musuh ({enemySlugs.length}/5)
                                        </span>
                                        <div className="flex items-center gap-1.5">
                                            {hasManualLaneOverrides && (
                                                <button
                                                    type="button"
                                                    onClick={() => clearEnemyLaneOverrides()}
                                                    className="rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-ink-muted hover:bg-white/6 hover:text-white transition"
                                                    title="Kembalikan pemetaan lane otomatis"
                                                >
                                                    Auto Lane
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => setPickerMode("enemy")}
                                                className={cn(
                                                    "rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase transition",
                                                    pickerMode === "enemy"
                                                        ? "bg-enemy text-[#090a0d]"
                                                        : "bg-surface-2 text-ink-secondary hover:text-white"
                                                )}
                                            >
                                                {pickerMode === "enemy" ? "Aktif" : "+ Musuh"}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-5 gap-1">
                                        {[0, 1, 2, 3, 4].map((slotIdx) => {
                                            const slug = enemySlugs[slotIdx];
                                            const hero = slug ? HERO_MAP[slug] : null;
                                            const assignment = slug ? laneAssignmentsBySlug[slug] : null;
                                            if (!hero) {
                                                return (
                                                    <button
                                                        key={slotIdx}
                                                        type="button"
                                                        onClick={() => setPickerMode("enemy")}
                                                        className="flex flex-col items-center justify-center rounded border border-dashed border-white/15 bg-surface-1 py-2 px-1 text-center hover:border-enemy/50"
                                                    >
                                                        <span className="font-mono text-[9px] font-bold text-ink-muted">
                                                            M{slotIdx + 1}
                                                        </span>
                                                    </button>
                                                );
                                            }
                                            const isDirectLaneOpp = assignment?.role === selectedRole;
                                            const assignedRole = assignment?.role ?? hero.roles[0] ?? "exp";
                                            return (
                                                <div
                                                    key={hero.slug}
                                                    className={cn(
                                                        "relative flex flex-col items-center gap-1 rounded border p-1 text-center min-w-0 transition-colors",
                                                        isDirectLaneOpp
                                                            ? "border-role-gold/75 bg-[#201712]"
                                                            : "border-enemy/55 bg-[#1b1114]"
                                                    )}
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => removeEnemyHero(hero.slug)}
                                                        aria-label={`Hapus ${hero.name} dari musuh`}
                                                        className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded bg-enemy text-[#090a0d] hover:bg-rose-300"
                                                    >
                                                        <X className="h-2.5 w-2.5" />
                                                    </button>
                                                    <HeroAvatar hero={hero} size="xs" />
                                                    <span className="w-full truncate text-[9px] font-semibold text-white leading-none">
                                                        {hero.name}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => cycleEnemyLane(hero.slug)}
                                                        title={`Lane ${ROLE_META[assignedRole].label}${assignment?.isManual ? " (Manual)" : " (Auto)"} — klik untuk ganti lane`}
                                                        className={cn(
                                                            "w-full rounded px-1 py-0.5 font-mono text-[8.5px] font-bold uppercase leading-none truncate transition-colors border",
                                                            isDirectLaneOpp
                                                                ? "border-role-gold/55 bg-role-gold/15 text-role-gold"
                                                                : assignment?.isManual
                                                                    ? "border-white/25 bg-white/10 text-white"
                                                                    : "border-white/10 bg-surface-1/85 text-ink-secondary hover:border-white/25 hover:text-white"
                                                        )}
                                                    >
                                                        {ROLE_META[assignedRole].shortLabel}
                                                        {assignment?.isManual ? "*" : ""}
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    {enemyHeroes.length > 0 && (
                                        <p className="text-[10px] text-ink-muted leading-snug">
                                            Klik badge lane di kartu musuh untuk atur posisi flex (mis. Alice, Ruby, Harith) guna menghitung duel 1v1.
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Threat Warnings + Single Deduplicated Suppress Alert */}
                            {(threat.warnings.length > 0 || suppressEnemies.length > 0) && (
                                <div className="rounded-md border border-enemy/30 bg-enemy/8 px-3 py-2.5 space-y-1">
                                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-enemy">
                                        <AlertTriangle className="h-3 w-3 shrink-0" />
                                        <span>Analisis Ancaman Lawan</span>
                                    </p>
                                    {suppressEnemies.length > 0 && (
                                        <p className="text-[11px] text-amber-200 leading-snug">
                                            — Suppress / Momen Beku (
                                            {suppressEnemies.map((e) => e.name).join(", ")}) tidak bisa
                                            dihapus Purify. Andalkan jarak aman, Flicker, atau Winter Crown.
                                        </p>
                                    )}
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
                            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-stretch xl:items-center justify-between gap-2 border-t border-white/7 pt-3">
                                <div className="relative flex-1 min-w-0">
                                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                                    <label htmlFor="draft-picker-search" className="sr-only">
                                        Cari hero di papan draft
                                    </label>
                                    <input
                                        id="draft-picker-search"
                                        name="draftPickerSearch"
                                        type="search"
                                        value={pickerSearch}
                                        onChange={(e) => setPickerSearch(e.target.value)}
                                        placeholder={
                                            pickerMode === "ban"
                                                ? `Cari hero untuk DI-BAN (${HEROES.length})...`
                                                : pickerMode === "enemy"
                                                    ? `Pilih hero MUSUH (${HEROES.length})...`
                                                    : `Pilih REKAN TIM (${HEROES.length})...`
                                        }
                                        className="h-9 w-full rounded-md border border-white/10 bg-surface-0 pl-8 pr-7 text-xs text-white placeholder:text-ink-muted focus:border-role-gold focus:outline-none"
                                    />
                                    {pickerSearch && (
                                        <button
                                            type="button"
                                            onClick={() => setPickerSearch("")}
                                            aria-label="Hapus pencarian hero"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-muted hover:text-white"
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </button>
                                    )}
                                </div>

                                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar shrink-0">
                                    <button
                                        type="button"
                                        aria-pressed={pickerRole === "all"}
                                        onClick={() => setPickerRole("all")}
                                        className={cn(
                                            "rounded-md px-2 py-1.5 text-[11px] font-semibold transition shrink-0",
                                            pickerRole === "all"
                                                ? "bg-surface-3 text-white"
                                                : "text-ink-muted hover:text-white"
                                        )}
                                    >
                                        Semua
                                    </button>
                                    {ROLE_LIST.map((role) => (
                                        <button
                                            key={role.id}
                                            type="button"
                                            aria-pressed={pickerRole === role.id}
                                            onClick={() => setPickerRole(role.id)}
                                            title={role.label}
                                            className={cn(
                                                "inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[11px] font-semibold transition shrink-0",
                                                pickerRole === role.id
                                                    ? cn("bg-surface-2 ring-1 ring-inset ring-white/12", role.colorClass)
                                                    : "text-ink-muted hover:text-white"
                                            )}
                                        >
                                            <LaneIcon role={role.id} className="h-3 w-3 shrink-0" />
                                            <span className="hidden xs:inline">{role.shortLabel}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Hero Grid */}
                            <div className="max-h-60 xl:max-h-72 overflow-y-auto custom-scrollbar pr-1">
                                {filteredPickerHeroes.length === 0 ? (
                                    <p className="py-8 text-center text-xs text-ink-muted">
                                        Hero tidak ditemukan.
                                    </p>
                                ) : (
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
                                                pickerMode === "ban" ? isFull : isFull || isBanned;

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
                                                            ? "border-enemy bg-enemy/12"
                                                            : isAlly
                                                                ? "border-ally bg-ally/12"
                                                                : isBanned
                                                                    ? "border-white/5 bg-surface-0 opacity-35 cursor-not-allowed"
                                                                    : isFull
                                                                        ? "border-white/5 bg-surface-0 opacity-45 cursor-not-allowed"
                                                                        : "border-white/8 bg-surface-0 hover:border-role-gold/60 hover:bg-white/4"
                                                    )}
                                                >
                                                    <HeroAvatar hero={hero} size="xs" />
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate text-[11px] font-semibold text-white leading-tight">
                                                            {hero.name}
                                                        </p>
                                                        <p className="truncate font-mono text-[9px] text-ink-muted">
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
                                )}
                            </div>
                        </div>
                    </section>
                </div>

                {/* ==================== RIGHT: RECOMMENDATIONS ==================== */}
                <section
                    id="hasil-rekomendasi"
                    aria-label="Rekomendasi pick dan build"
                    className="min-w-0 space-y-3 lg:col-span-6 xl:col-span-5 scroll-mt-18"
                >
                    {/* Tempo Power Spike Card (uniform mobile baseline) */}
                    {matchupAnalysis.enemyCurve && matchupAnalysis.allyCurve && (
                        <div className="surface-panel rounded-lg p-3 space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-role-gold">
                                    Tempo Power Spike ({matchupAnalysis.allyCount}v{matchupAnalysis.enemyCount})
                                    {matchupAnalysis.includesPreviewPick ? " · +Top Pick" : ""}
                                </p>
                                <span className="font-mono text-[9.5px] text-ink-muted">
                                    Win Rate / Menit
                                </span>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    {
                                        title: "Early",
                                        span: "<12m",
                                        ally: matchupAnalysis.allyCurve.early,
                                        enemy: matchupAnalysis.enemyCurve.early,
                                        diff: matchupAnalysis.earlyDiff,
                                    },
                                    {
                                        title: "Mid",
                                        span: "12–16m",
                                        ally: matchupAnalysis.allyCurve.mid,
                                        enemy: matchupAnalysis.enemyCurve.mid,
                                        diff: matchupAnalysis.midDiff,
                                    },
                                    {
                                        title: "Late",
                                        span: "16m+",
                                        ally: matchupAnalysis.allyCurve.late,
                                        enemy: matchupAnalysis.enemyCurve.late,
                                        diff: matchupAnalysis.lateDiff,
                                    },
                                ].map((phase) => (
                                    <div
                                        key={phase.title}
                                        className="rounded-md border border-white/8 bg-surface-0 p-2 flex flex-col justify-between"
                                    >
                                        <div className="flex items-start justify-between gap-1">
                                            <div className="leading-tight">
                                                <span className="block font-mono text-[10px] font-bold uppercase text-ink-secondary">
                                                    {phase.title}
                                                </span>
                                                <span className="block font-mono text-[9px] text-ink-muted tabular-nums">
                                                    {phase.span}
                                                </span>
                                            </div>
                                            <span
                                                className={cn(
                                                    "font-mono text-[10px] font-bold tabular-nums whitespace-nowrap",
                                                    phase.diff >= 0.8
                                                        ? "text-positive"
                                                        : phase.diff <= -0.8
                                                            ? "text-enemy"
                                                            : "text-ink-secondary"
                                                )}
                                            >
                                                {phase.diff > 0 ? `+${phase.diff}` : phase.diff}%
                                            </span>
                                        </div>
                                        <p className="mt-1.5 font-mono text-[10.5px] font-bold text-white tabular-nums whitespace-nowrap">
                                            {phase.ally}%{" "}
                                            <span className="text-ink-muted font-normal">vs</span>{" "}
                                            {phase.enemy}%
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <p className="text-[11px] text-ink-primary leading-snug">
                                {matchupAnalysis.tempoVerdict}
                            </p>

                            {(matchupAnalysis.warnings.length > 0 || matchupAnalysis.strengths.length > 0) && (
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                    {matchupAnalysis.strengths.map((s) => (
                                        <span
                                            key={s}
                                            className="rounded border border-positive/30 bg-positive/10 px-2 py-0.5 text-[10px] text-emerald-200"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                    {matchupAnalysis.warnings.map((w) => (
                                        <span
                                            key={w}
                                            className="rounded border border-white/10 bg-white/4 px-2 py-0.5 text-[10px] text-amber-200"
                                        >
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Section Header */}
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/8 pb-2.5 pt-1">
                        <div className="flex items-center gap-2 min-w-0">
                            <LaneIcon
                                role={selectedRole}
                                className={cn("h-4 w-4 shrink-0", ROLE_META[selectedRole].colorClass)}
                            />
                            <h2 className="font-display text-lg font-extrabold uppercase tracking-wider text-white truncate">
                                Rekomendasi {ROLE_META[selectedRole].label}
                            </h2>
                        </div>
                        <span className="font-mono text-[10px] font-semibold uppercase text-role-gold shrink-0">
                            Patch {SYNC_INFO.patchVersion} · {partyMode === "five" ? "5-MAN" : partyMode}
                        </span>
                    </div>

                    <p className="text-xs text-ink-muted leading-relaxed -mt-1">
                        {enemySlugs.length === 0
                            ? "Pilih musuh atau rekan di papan 5v5 untuk hitung counter & build adaptif."
                            : enemySlugs.length <= 2
                                ? `${enemySlugs.length} musuh & ${allySlugs.length} rekan terlihat — memadukan Meta OP, sinergi tim & counter awal.`
                                : `Rekomendasi counter, build, emblem & spell lawan ${enemySlugs.length} musuh.`}
                    </p>

                    {/* Direct 1v1 Lane Opponent Bar */}
                    {directLaneAssignment && (
                        <div className="surface-panel flex flex-wrap items-center justify-between gap-2.5 rounded-lg border-role-gold/30 px-3 py-2.5">
                            <div className="flex items-center gap-2.5 min-w-0">
                                <HeroAvatar hero={directLaneAssignment.hero} size="xs" />
                                <div className="min-w-0">
                                    <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-role-gold leading-none">
                                        Lawan 1v1 {ROLE_META[selectedRole].label}
                                        {directLaneAssignment.isManual ? " · Manual" : " · Auto"}
                                    </p>
                                    <p className="mt-1 truncate text-xs font-bold text-white leading-none">
                                        {directLaneAssignment.hero.name}
                                        {directLaneAssignment.isFlex && (
                                            <span className="ml-1.5 font-mono text-[10px] font-medium text-ink-muted">
                                                (Flex {directLaneAssignment.hero.roles.map((r) => ROLE_META[r].shortLabel).join("/")})
                                            </span>
                                        )}
                                    </p>
                                </div>
                            </div>

                            {directLaneAssignment.isFlex && (
                                <div className="flex items-center gap-1 shrink-0">
                                    <span className="font-mono text-[9px] uppercase text-ink-muted mr-0.5">
                                        Pindah:
                                    </span>
                                    {directLaneAssignment.hero.roles.map((r) => {
                                        const active = r === directLaneAssignment.role;
                                        return (
                                            <button
                                                key={r}
                                                type="button"
                                                aria-pressed={active}
                                                onClick={() => setEnemyLane(directLaneAssignment.hero.slug, r)}
                                                className={cn(
                                                    "rounded px-2 py-1 font-mono text-[9.5px] font-bold uppercase transition-colors border",
                                                    active
                                                        ? "border-role-gold/60 bg-role-gold/15 text-role-gold"
                                                        : "border-white/10 bg-surface-0 text-ink-secondary hover:border-white/25 hover:text-white"
                                                )}
                                            >
                                                {ROLE_META[r].shortLabel}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Recommendation Cards */}
                    {draftError && (
                        <div className="surface-panel flex flex-wrap items-center justify-between gap-2 rounded-lg border-enemy/35 bg-enemy/8 px-3 py-2.5 text-xs text-rose-100">
                            <span>{draftError}</span>
                            <button
                                type="button"
                                onClick={() => setDraftRetryNonce((n) => n + 1)}
                                className="rounded border border-white/15 bg-surface-1 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-white hover:border-role-gold"
                            >
                                Coba Lagi
                            </button>
                        </div>
                    )}

                    {isComputingDraft && visibleRecs.length === 0 && (
                        <div className="space-y-3" aria-busy="true">
                            {[0, 1, 2].map((i) => (
                                <div
                                    key={i}
                                    className="surface-panel h-44 animate-pulse rounded-lg bg-surface-1/60"
                                />
                            ))}
                        </div>
                    )}

                    <div
                        className={cn(
                            "space-y-3 transition-opacity",
                            isComputingDraft && visibleRecs.length > 0 && "opacity-75"
                        )}
                    >
                        <AnimatePresence mode="popLayout">
                            {visibleRecs.map((rec, index) => {
                                const hero = HERO_MAP[rec.heroSlug];
                                if (!hero) return null;
                                const counterPlan = rec.recommendedBuild;
                                const lane1v1 = rec.laneMatchup;
                                const activeSpellName = rec.recommendedSpell;
                                const activeSpellReason = rec.spellReason;
                                const spellObj =
                                    BATTLE_SPELLS[activeSpellName as keyof typeof BATTLE_SPELLS];
                                const swappedMap = new Map(
                                    counterPlan.swappedIn.map((s) => [s.slug, s.reason])
                                );
                                const isDetailOpen = Boolean(expandedBuilds[rec.heroSlug]);
                                const hasDetailNotes =
                                    counterPlan.swappedIn.length > 0 ||
                                    counterPlan.reserveItems.length > 0;
                                const activeTalents = rec.recommendedEmblem.talents;
                                // Filter out the global Suppress reminder so it doesn't repeat truncated across every card
                                const cardEmblemNote = rec.recommendedEmblem.changed
                                    ? rec.recommendedEmblem.reason
                                    : counterPlan.emblemTweaks.find(
                                        (t) => !/Peringatan Suppress/i.test(t)
                                    ) ?? rec.recommendedEmblem.baseNote;

                                return (
                                    <motion.article
                                        key={rec.heroSlug}
                                        layout
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.15 }}
                                        className={cn(
                                            "surface-panel min-w-0 overflow-hidden rounded-lg",
                                            index === 0 && "border-role-gold/60"
                                        )}
                                    >
                                        <div className="surface-header flex items-start justify-between gap-2.5 p-3">
                                            <Link
                                                href={`/heroes/${rec.heroSlug}`}
                                                className="flex items-center gap-2.5 min-w-0 group"
                                            >
                                                <span
                                                    className={cn(
                                                        "flex h-6 w-5 items-center justify-center font-mono text-xs font-extrabold shrink-0",
                                                        index === 0 ? "text-role-gold" : "text-ink-muted"
                                                    )}
                                                >
                                                    #{index + 1}
                                                </span>
                                                <HeroAvatar hero={{ ...hero, tier: rec.tier }} size="md" />
                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        <h3 className="truncate text-sm font-bold text-white group-hover:text-role-gold transition-colors">
                                                            {rec.heroName}
                                                        </h3>
                                                        <TierBadge tier={rec.tier} size="xs" />
                                                        <PatchBadge status={hero.patchStatus} compact />
                                                        <ArrowUpRight className="h-3 w-3 text-ink-muted group-hover:text-role-gold shrink-0" />
                                                    </div>
                                                    <div
                                                        className={cn(
                                                            "mt-1 flex items-center gap-1.5",
                                                            TAG_BADGE_STYLE[rec.tagBadge]
                                                        )}
                                                    >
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
                                                <p className="mt-0.5 font-mono text-[9px] font-semibold uppercase text-ink-muted whitespace-nowrap">
                                                    {rec.matchRating}
                                                </p>
                                            </div>
                                        </div>

                                        {lane1v1 && (
                                            <div className="border-b border-white/8 bg-surface-0/55 px-3 py-2 space-y-1">
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <span className="font-mono text-[10px] font-semibold text-ink-primary">
                                                        1v1 {ROLE_META[lane1v1.role].shortLabel} vs {lane1v1.opponentName}
                                                    </span>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="font-mono text-[9.5px] text-ink-muted tabular-nums">
                                                            Early {lane1v1.earlyDiff > 0 ? `+${lane1v1.earlyDiff}%` : `${lane1v1.earlyDiff}%`}
                                                        </span>
                                                        <span
                                                            className={cn(
                                                                "rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase leading-none",
                                                                LANE_VERDICT_STYLE[lane1v1.verdict]
                                                            )}
                                                        >
                                                            {lane1v1.verdict}
                                                        </span>
                                                    </div>
                                                </div>
                                                <p className="text-[11px] text-ink-secondary leading-snug">
                                                    {lane1v1.tip}
                                                </p>
                                            </div>
                                        )}

                                        <div className="p-3 space-y-2.5">
                                            <p className="text-[11.5px] text-ink-primary/90 leading-relaxed">
                                                {rec.draftTip}
                                            </p>

                                            <div className="space-y-1 text-[11px] leading-snug">
                                                {rec.reasons.map((reason) => (
                                                    <p
                                                        key={reason}
                                                        className="flex items-start gap-2 text-ink-secondary"
                                                    >
                                                        <span className="font-mono font-bold text-positive shrink-0">
                                                            +
                                                        </span>
                                                        <span className="min-w-0">{reason}</span>
                                                    </p>
                                                ))}
                                                {rec.risks.map((risk) => (
                                                    <p
                                                        key={risk}
                                                        className="flex items-start gap-2 text-rose-200/90"
                                                    >
                                                        <span className="font-mono font-bold text-enemy shrink-0">
                                                            !
                                                        </span>
                                                        <span className="min-w-0">{risk}</span>
                                                    </p>
                                                ))}
                                            </div>

                                            {/* Build Strip (3x2 on narrow/sidebar, 6x1 only where wide enough!) */}
                                            <div className="space-y-2 border-t border-white/7 pt-2.5">
                                                <div className="flex flex-wrap items-center justify-between gap-1.5">
                                                    <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-role-mid">
                                                        {enemyHeroes.length > 0
                                                            ? `Build vs ${enemyHeroes.length} Musuh`
                                                            : "Rekomendasi Build"}
                                                    </p>
                                                    <div className="flex items-center gap-2.5">
                                                        {swappedMap.size > 0 && (
                                                            <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-bold text-positive">
                                                                <span className="h-1.5 w-1.5 rounded-full bg-positive" />
                                                                {swappedMap.size} Diadaptasi
                                                            </span>
                                                        )}
                                                        {hasDetailNotes && (
                                                            <button
                                                                type="button"
                                                                aria-expanded={isDetailOpen}
                                                                onClick={() =>
                                                                    setExpandedBuilds((prev) => ({
                                                                        ...prev,
                                                                        [rec.heroSlug]: !prev[rec.heroSlug],
                                                                    }))
                                                                }
                                                                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-ink-secondary hover:text-role-gold transition-colors"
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

                                                <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 2xl:grid-cols-6 gap-1.5">
                                                    {counterPlan.itemSlugs.map((slug, idx) => {
                                                        const item = ITEM_MAP[slug];
                                                        if (!item) return null;
                                                        const swapReason = swappedMap.get(slug);
                                                        return (
                                                            <Tooltip key={`${slug}-${idx}`}>
                                                                <TooltipTrigger
                                                                    type="button"
                                                                    className={cn(
                                                                        "group relative flex flex-col items-center gap-1 rounded border p-1.5 text-center min-w-0 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-role-gold",
                                                                        swapReason
                                                                            ? "border-positive/55 bg-positive/7 hover:border-positive"
                                                                            : "border-white/8 bg-surface-0 hover:border-white/25"
                                                                    )}
                                                                >
                                                                    {swapReason && (
                                                                        <span
                                                                            aria-hidden="true"
                                                                            className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-positive"
                                                                        />
                                                                    )}
                                                                    <ItemIcon
                                                                        name={item.name}
                                                                        image={item.image}
                                                                        category={item.category}
                                                                        size="xs"
                                                                        className="h-7 w-7 rounded-sm border-0"
                                                                    />
                                                                    <span
                                                                        className={cn(
                                                                            "w-full line-clamp-2 text-[9.5px] font-medium leading-tight",
                                                                            swapReason
                                                                                ? "text-emerald-200 font-semibold"
                                                                                : "text-ink-primary"
                                                                        )}
                                                                    >
                                                                        {item.name}
                                                                    </span>
                                                                </TooltipTrigger>

                                                                <TooltipContent
                                                                    side="top"
                                                                    sideOffset={6}
                                                                    className="w-64 max-w-[calc(100vw-2rem)] flex-col items-start gap-1.5 rounded-md border border-white/15 bg-popover p-2.5 text-left text-xs text-popover-foreground shadow-xl"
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
                                                                                <p className="truncate font-bold text-white">
                                                                                    {item.name}
                                                                                </p>
                                                                                <GoldPrice
                                                                                    amount={item.price}
                                                                                    iconClassName="h-3 w-3"
                                                                                    className="font-mono text-[10px] font-bold text-role-gold"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                        {swapReason && (
                                                                            <span className="font-mono text-[9px] font-bold uppercase text-positive shrink-0">
                                                                                Counter
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <p className="text-[10.5px] font-semibold text-positive leading-snug">
                                                                        {item.statsSummary}
                                                                    </p>
                                                                    {swapReason ? (
                                                                        <p className="border-t border-white/10 pt-1.5 text-[10.5px] text-emerald-100 leading-snug">
                                                                            {swapReason}
                                                                        </p>
                                                                    ) : (
                                                                        <p className="border-t border-white/10 pt-1.5 line-clamp-3 text-[10.5px] text-ink-secondary leading-snug">
                                                                            {item.passiveDesc}
                                                                        </p>
                                                                    )}
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        );
                                                    })}
                                                </div>

                                                {isDetailOpen && counterPlan && counterPlan.swappedIn.length > 0 && (
                                                    <div className="space-y-1 border-t border-white/6 pt-2">
                                                        {counterPlan.swappedIn.map((sw) => {
                                                            const item = ITEM_MAP[sw.slug];
                                                            if (!item) return null;
                                                            return (
                                                                <p
                                                                    key={sw.slug}
                                                                    className="text-[10.5px] text-emerald-100/90 leading-snug"
                                                                >
                                                                    {sw.priority && (
                                                                        <span className="mr-1.5 inline-block rounded border border-positive/35 bg-positive/10 px-1 py-px font-mono text-[8.5px] font-bold uppercase text-positive align-middle">
                                                                            {sw.priority}
                                                                        </span>
                                                                    )}
                                                                    <span className="font-bold text-positive">
                                                                        {item.name}:
                                                                    </span>{" "}
                                                                    {sw.reason}
                                                                </p>
                                                            );
                                                        })}
                                                    </div>
                                                )}

                                                {/* Reserve Items (with ItemIcon fallback) */}
                                                {counterPlan && counterPlan.reserveItems.length > 0 && (
                                                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                                        <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-amber-300/85 mr-0.5 shrink-0">
                                                            Cadangan:
                                                        </span>
                                                        {counterPlan.reserveItems.map((res) => {
                                                            const item = ITEM_MAP[res.slug];
                                                            if (!item) return null;
                                                            return (
                                                                <Tooltip key={res.slug}>
                                                                    <TooltipTrigger
                                                                        type="button"
                                                                        className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-surface-0 px-1.5 py-1 text-left transition-colors hover:border-white/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
                                                                    >
                                                                        <ItemIcon
                                                                            name={item.name}
                                                                            image={item.image}
                                                                            category={item.category}
                                                                            size="xs"
                                                                            className="h-5 w-5 rounded-xs border-0"
                                                                        />
                                                                        <span className="text-[10px] font-semibold text-ink-primary whitespace-nowrap">
                                                                            {item.name}
                                                                        </span>
                                                                    </TooltipTrigger>
                                                                    <TooltipContent
                                                                        side="top"
                                                                        sideOffset={6}
                                                                        className="w-64 max-w-[calc(100vw-2rem)] flex-col items-start gap-1.5 rounded-md border border-white/15 bg-popover p-2.5 text-left text-xs text-popover-foreground shadow-xl"
                                                                    >
                                                                        <div className="flex w-full items-center justify-between gap-2">
                                                                            <span className="font-bold text-white">
                                                                                {item.name}
                                                                            </span>
                                                                            <GoldPrice
                                                                                amount={item.price}
                                                                                iconClassName="h-3 w-3"
                                                                                className="font-mono text-[10px] font-bold text-role-gold"
                                                                            />
                                                                        </div>
                                                                        <p className="font-mono text-[9.5px] uppercase text-amber-300">
                                                                            {res.tag}
                                                                        </p>
                                                                        <p className="text-[10.5px] font-semibold text-positive leading-snug">
                                                                            {item.statsSummary}
                                                                        </p>
                                                                        <p className="border-t border-white/10 pt-1.5 text-[10.5px] text-amber-100/95 leading-snug">
                                                                            {res.reason}
                                                                        </p>
                                                                    </TooltipContent>
                                                                </Tooltip>
                                                            );
                                                        })}
                                                    </div>
                                                )}

                                                {/* Spell & Emblem Row */}
                                                <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 pt-1">
                                                    <div className="min-w-0 rounded-md border border-white/8 bg-surface-0 p-2 flex items-start gap-2">
                                                        {spellObj?.image && (
                                                            // eslint-disable-next-line @next/next/no-img-element
                                                            <img
                                                                src={spellObj.image}
                                                                alt={activeSpellName}
                                                                className="h-7 w-7 rounded border border-white/12 shrink-0"
                                                            />
                                                        )}
                                                        <div className="min-w-0">
                                                            <div className="flex flex-wrap items-center gap-1.5">
                                                                <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-role-gold">
                                                                    {activeSpellName}
                                                                </p>
                                                                {activeSpellName === "Retribution" &&
                                                                    /(Ice|Bloody|Flame)\s+Retribution/i.test(activeSpellReason) && (
                                                                        <span className="rounded border border-role-jungle/40 bg-role-jungle/12 px-1 py-px font-mono text-[8px] font-bold uppercase leading-none text-role-jungle">
                                                                            {activeSpellReason.match(/(Ice|Bloody|Flame)\s+Retribution/i)?.[1]}
                                                                        </span>
                                                                    )}
                                                                {counterPlan.roamBlessing && (
                                                                    <span
                                                                        title={counterPlan.roamBlessing.reason}
                                                                        className="rounded border border-role-roam/40 bg-role-roam/12 px-1 py-px font-mono text-[8px] font-bold uppercase leading-none text-role-roam"
                                                                    >
                                                                        {counterPlan.roamBlessing.blessing}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p
                                                                className={cn(
                                                                    "mt-0.5 text-[10px] text-ink-muted leading-snug",
                                                                    !isDetailOpen && "line-clamp-2"
                                                                )}
                                                            >
                                                                {activeSpellReason}
                                                                {isDetailOpen && counterPlan.roamBlessing
                                                                    ? ` · Blessing ${counterPlan.roamBlessing.blessing}: ${counterPlan.roamBlessing.reason}`
                                                                    : ""}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="min-w-0 rounded-md border border-white/8 bg-surface-0 p-2 space-y-0.5">
                                                        <div className="flex items-center justify-between gap-1.5">
                                                            <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-role-jungle truncate">
                                                                {rec.recommendedEmblem.mainEmblem}
                                                            </p>
                                                            {rec.recommendedEmblem.changed && (
                                                                <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold text-positive shrink-0">
                                                                    <span className="h-1.5 w-1.5 rounded-full bg-positive" />
                                                                    5v5
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-[10px] font-semibold leading-snug text-ink-primary">
                                                            {activeTalents.map((talent, tIdx) => {
                                                                const isSwapped =
                                                                    rec.recommendedEmblem.changed &&
                                                                    talent !== rec.recommendedEmblem.baseTalents[tIdx];
                                                                return (
                                                                    <span key={`${talent}-${tIdx}`}>
                                                                        {tIdx > 0 && (
                                                                            <span className="mx-1 text-ink-muted">·</span>
                                                                        )}
                                                                        <span
                                                                            className={
                                                                                isSwapped
                                                                                    ? "font-bold text-emerald-300"
                                                                                    : undefined
                                                                            }
                                                                        >
                                                                            {talent}
                                                                        </span>
                                                                    </span>
                                                                );
                                                            })}
                                                        </p>
                                                        {isDetailOpen && cardEmblemNote && (
                                                            <p className="pt-0.5 text-[10px] text-ink-muted leading-snug">
                                                                {cardEmblemNote}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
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
                            className="surface-panel w-full rounded-lg py-2.5 text-xs font-bold uppercase tracking-wide text-ink-primary transition-colors hover:border-white/25 hover:text-white"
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
