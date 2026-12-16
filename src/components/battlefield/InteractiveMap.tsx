"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowUpRight,
    Clock,
    Cloud,
    Compass,
    Eye,
    Shield,
    Sparkles,
    X,
} from "lucide-react";
import {
    ANNUAL_MAP_CHANGES,
    ANNUAL_OVERLAY_POINTS,
    MAP_NODES,
    MATCH_TIMELINE,
    MYTHICAL_HONOR_ADJUSTMENTS,
} from "@/data/map-nodes";
import { LaneIcon } from "@/components/icons/LaneIcons";
import { cn } from "@/lib/utils";
import { AnnualMapEffect, MapMode, MapNode } from "@/types/mlbb";

type CreepFilterKey = "all" | "objective" | "buff" | "river" | "camp";

const MODE_TABS: { id: MapMode; label: string; shortLabel: string; count: number }[] = [
    {
        id: "laning",
        label: "Laning",
        shortLabel: "Laning",
        count: MAP_NODES.filter((n) => n.modes?.includes("laning")).length,
    },
    {
        id: "creep",
        label: "Creep & Jungle",
        shortLabel: "Creep",
        count: MAP_NODES.filter((n) => n.modes?.includes("creep")).length,
    },
    {
        id: "honor",
        label: "Mythical Honor",
        shortLabel: "Honor+",
        count: MAP_NODES.filter((n) => n.modes?.includes("honor")).length,
    },
];

const CREEP_FILTERS: { id: CreepFilterKey; label: string; dotClass: string }[] = [
    { id: "all", label: "Semua (9)", dotClass: "bg-role-gold" },
    { id: "objective", label: "Lord & Turtle", dotClass: "bg-role-gold" },
    { id: "buff", label: "Buff Utama", dotClass: "bg-role-jungle" },
    { id: "river", label: "Sungai & Crab", dotClass: "bg-role-roam" },
    { id: "camp", label: "Camp Kecil", dotClass: "bg-orange-400" },
];

const ANNUAL_ACCENTS: Record<
    AnnualMapEffect["accent"],
    {
        activeCard: string;
        iconBox: string;
        badge: string;
        dot: string;
        rail: string;
    }
> = {
    gold: {
        activeCard: "border-role-gold/65 bg-role-gold/10",
        iconBox: "border-role-gold/45 bg-role-gold/14 text-role-gold",
        badge: "border-role-gold/40 bg-role-gold/12 text-role-gold",
        dot: "bg-role-gold",
        rail: "border-l-role-gold",
    },
    emerald: {
        activeCard: "border-positive/65 bg-positive/10",
        iconBox: "border-positive/45 bg-positive/14 text-positive",
        badge: "border-positive/40 bg-positive/12 text-positive",
        dot: "bg-positive",
        rail: "border-l-positive",
    },
    sky: {
        activeCard: "border-role-mid/65 bg-role-mid/10",
        iconBox: "border-role-mid/45 bg-role-mid/14 text-role-mid",
        badge: "border-role-mid/40 bg-role-mid/12 text-role-mid",
        dot: "bg-role-mid",
        rail: "border-l-role-mid",
    },
    teal: {
        activeCard: "border-role-roam/65 bg-role-roam/10",
        iconBox: "border-role-roam/45 bg-role-roam/14 text-role-roam",
        badge: "border-role-roam/40 bg-role-roam/12 text-role-roam",
        dot: "bg-role-roam",
        rail: "border-l-role-roam",
    },
};

const HONOR_STATUS_STYLE: Record<string, string> = {
    "Aktif di Honor+": "border-role-gold/45 bg-role-gold/12 text-role-gold",
    "Dipindah ke Semua Rank": "border-positive/40 bg-positive/12 text-positive",
    "Ekonomi Honor+": "border-role-mid/40 bg-role-mid/12 text-role-mid",
    "Aturan Umum S43": "border-white/15 bg-white/6 text-ink-secondary",
};

interface PinVisual {
    groupLabel: string;
    pinClass: string;
    badgeClass: string;
    dotClass: string;
}

function getPinVisual(node: MapNode): PinVisual {
    if (node.id === "gold-lane") {
        return {
            groupLabel: "Gold Lane",
            pinClass: "bg-[#241b0b] text-role-gold border-role-gold",
            badgeClass: "border-role-gold/45 bg-role-gold/12 text-role-gold",
            dotClass: "bg-role-gold",
        };
    }
    if (node.id === "exp-lane") {
        return {
            groupLabel: "EXP Lane",
            pinClass: "bg-[#29170e] text-role-exp border-role-exp",
            badgeClass: "border-role-exp/45 bg-role-exp/12 text-role-exp",
            dotClass: "bg-role-exp",
        };
    }
    if (node.id === "mid-lane") {
        return {
            groupLabel: "Mid Lane",
            pinClass: "bg-[#0e1b29] text-role-mid border-role-mid",
            badgeClass: "border-role-mid/45 bg-role-mid/12 text-role-mid",
            dotClass: "bg-role-mid",
        };
    }
    if (node.id === "jungle-role" || node.id === "purple-buff") {
        return {
            groupLabel: node.id === "jungle-role" ? "Jungle Role" : "Purple Buff",
            pinClass: "bg-[#191229] text-[#c4a2ff] border-role-jungle",
            badgeClass: "border-role-jungle/45 bg-role-jungle/12 text-role-jungle",
            dotClass: "bg-role-jungle",
        };
    }
    if (node.id === "roam-role") {
        return {
            groupLabel: "Roam Role",
            pinClass: "bg-[#0d2220] text-role-roam border-role-roam",
            badgeClass: "border-role-roam/45 bg-role-roam/12 text-role-roam",
            dotClass: "bg-role-roam",
        };
    }
    if (node.id === "orange-buff") {
        return {
            groupLabel: "Orange Buff",
            pinClass: "bg-[#29150e] text-orange-300 border-orange-400",
            badgeClass: "border-orange-400/45 bg-orange-500/12 text-orange-300",
            dotClass: "bg-orange-400",
        };
    }
    if (node.category === "objective") {
        return {
            groupLabel: "Objektif Utama",
            pinClass: "bg-[#241b0b] text-role-gold border-role-gold",
            badgeClass: "border-role-gold/45 bg-role-gold/12 text-role-gold",
            dotClass: "bg-role-gold",
        };
    }
    if (node.category === "river") {
        return {
            groupLabel: "Sungai & Crab",
            pinClass: "bg-[#0d2220] text-role-roam border-role-roam",
            badgeClass: "border-role-roam/45 bg-role-roam/12 text-role-roam",
            dotClass: "bg-role-roam",
        };
    }
    if (node.category === "camp") {
        return {
            groupLabel: "Camp Kecil",
            pinClass: "bg-[#21150e] text-orange-300 border-orange-400/90",
            badgeClass: "border-orange-400/40 bg-orange-500/12 text-orange-300",
            dotClass: "bg-orange-400",
        };
    }
    return {
        groupLabel: "Mekanik Map",
        pinClass: "bg-[#1a1812] text-role-gold border-role-gold",
        badgeClass: "border-role-gold/45 bg-role-gold/12 text-role-gold",
        dotClass: "bg-role-gold",
    };
}

function renderAnnualIcon(id: AnnualMapEffect["id"], className: string) {
    if (id === "golden-turret") return <Shield className={className} aria-hidden="true" />;
    if (id === "healing-turtle") return <Sparkles className={className} aria-hidden="true" />;
    if (id === "flying-cloud") return <Cloud className={className} aria-hidden="true" />;
    return <Eye className={className} aria-hidden="true" />;
}

function renderNodeGlyph(node: MapNode) {
    if (node.id === "gold-lane") return <LaneIcon role="gold" className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-role-gold" />;
    if (node.id === "exp-lane") return <LaneIcon role="exp" className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-role-exp" />;
    if (node.id === "mid-lane") return <LaneIcon role="mid" className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-role-mid" />;
    if (node.id === "jungle-role") return <LaneIcon role="jungle" className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-role-jungle" />;
    if (node.id === "roam-role") return <LaneIcon role="roam" className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-role-roam" />;

    const iconCls = "h-2.5 w-2.5 sm:h-3.5 sm:w-3.5";
    if (node.id === "lord-pit") {
        return (
            <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
                <path d="M2.5 11.5L3.8 5.2L6.8 7.8L8 4.2L9.2 7.8L12.2 5.2L13.5 11.5H2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M3 13H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }
    if (node.id === "turtle-pit") {
        return (
            <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
                <path d="M3.5 10.5C3.5 7.4 5.5 5.2 8 5.2C10.5 5.2 12.5 7.4 12.5 10.5H3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M8 5.2V10.5M5.2 7.8H10.8" stroke="currentColor" strokeWidth="1.2" />
                <path d="M2.5 10.5H13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
        );
    }
    if (node.id === "purple-buff") {
        return (
            <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
                <path d="M8 2.5C10.4 5.6 12 7.6 12 9.8C12 12.1 10.2 13.8 8 13.8C5.8 13.8 4 12.1 4 9.8C4 7.6 5.6 5.6 8 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <circle cx="8" cy="9.8" r="1.5" fill="currentColor" />
            </svg>
        );
    }
    if (node.id === "orange-buff") {
        return (
            <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
                <path d="M8.5 2.2C8.7 4.7 11.4 5.8 11.4 9.2C11.4 11.7 9.6 13.5 7.4 13.5C5.2 13.5 3.6 11.8 3.6 9.6C3.6 7.8 4.7 6.5 5.8 5.6C5.6 6.8 6.2 7.5 6.9 7.5C7.7 7.5 8.1 5.4 8.5 2.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
        );
    }
    if (node.id === "gold-crab") {
        return (
            <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
                <path d="M8 2.8V13.2M10.4 5.1C10.4 4.2 9.3 3.7 8 3.7C6.6 3.7 5.6 4.3 5.6 5.4C5.6 6.5 6.7 7 8 7.4C9.4 7.8 10.5 8.4 10.5 9.7C10.5 10.9 9.4 11.7 8 11.7C6.5 11.7 5.4 11 5.4 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
        );
    }
    if (node.id === "lithowanderer") {
        return (
            <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
                <path d="M2.5 6C4.2 4.5 5.8 4.5 7.5 6C9.2 7.5 10.8 7.5 13.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M2.5 10C4.2 8.5 5.8 8.5 7.5 10C9.2 11.5 10.8 11.5 13.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }
    if (node.id === "golden-turret") {
        return (
            <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
                <path d="M4.5 13.5L5.5 6.5H10.5L11.5 13.5H4.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M4 6.5L5 4H11L12 6.5H4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M3 13.5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        );
    }
    // Small jungle camps: Horned Lizard, Fire Beetle, Lava Golem
    return (
        <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
            <path d="M8 2.8L12.6 8L8 13.2L3.4 8L8 2.8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="8" cy="8" r="1.4" fill="currentColor" />
        </svg>
    );
}

function getPreferredModeForNode(nodeId: string): MapMode {
    const node = MAP_NODES.find((n) => n.id === nodeId);
    if (!node?.modes?.length) return "creep";
    if (node.modes.includes("creep")) return "creep";
    if (node.modes.includes("laning")) return "laning";
    return "honor";
}

function getDefaultNodeForMode(mode: MapMode): string {
    if (mode === "laning") return "gold-lane";
    if (mode === "honor") return "golden-turret";
    return "turtle-pit";
}

export function InteractiveMap() {
    const [activeMode, setActiveMode] = useState<MapMode>("creep");
    const [creepFilter, setCreepFilter] = useState<CreepFilterKey>("all");
    const [selectedId, setSelectedId] = useState<string>("turtle-pit");
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [activeTimeIdx, setActiveTimeIdx] = useState<number>(2);
    const [activeAnnualId, setActiveAnnualId] = useState<AnnualMapEffect["id"] | null>(null);
    const [showEnemyMirrors, setShowEnemyMirrors] = useState<boolean>(true);

    const modeNodes = useMemo(
        () => MAP_NODES.filter((n) => n.modes?.includes(activeMode)),
        [activeMode]
    );

    const visibleNodes = useMemo(() => {
        if (activeMode !== "creep" || creepFilter === "all") return modeNodes;
        return modeNodes.filter((n) => n.category === creepFilter);
    }, [activeMode, creepFilter, modeNodes]);

    const activeNode =
        visibleNodes.find((n) => n.id === selectedId) ??
        visibleNodes[0] ??
        MAP_NODES[0];

    const hoveredNode = useMemo(
        () => (hoveredId ? visibleNodes.find((n) => n.id === hoveredId) ?? null : null),
        [hoveredId, visibleNodes]
    );

    const activeVisual = getPinVisual(activeNode);
    const activeTimeline = MATCH_TIMELINE[activeTimeIdx] ?? MATCH_TIMELINE[2];
    const highlightedIds = useMemo(
        () => new Set(activeTimeline.focusIds),
        [activeTimeline]
    );
    const activeAnnual = useMemo(
        () => ANNUAL_MAP_CHANGES.find((e) => e.id === activeAnnualId) ?? null,
        [activeAnnualId]
    );

    const handleModeChange = (nextMode: MapMode) => {
        if (nextMode === activeMode) return;
        setActiveMode(nextMode);
        setHoveredId(null);
        setCreepFilter("all");
        setSelectedId(getDefaultNodeForMode(nextMode));
    };

    const handleTimelineSelect = (idx: number) => {
        setActiveTimeIdx(idx);
        const step = MATCH_TIMELINE[idx];
        const firstFocus = step?.focusIds[0];
        if (!firstFocus) return;
        if (visibleNodes.some((n) => n.id === firstFocus)) {
            setSelectedId(firstFocus);
        }
    };

    const jumpToNode = (nodeId: string) => {
        const nextMode = getPreferredModeForNode(nodeId);
        setActiveMode(nextMode);
        setCreepFilter("all");
        setSelectedId(nodeId);
        setHoveredId(null);
    };

    const modeTitle =
        activeMode === "laning"
            ? "Peta Sanctum Island — Laning"
            : activeMode === "honor"
                ? "Peta Sanctum Island — Mythical Honor"
                : "Peta Sanctum Island — Creep & Objektif";

    return (
        <div className="space-y-5">
            {/* Primary Mode Bar (Mirrors in-game Laning / Creep / Mythical Honor tabs) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div
                    role="tablist"
                    aria-label="Mode tampilan peta Sanctum Island"
                    className="surface-panel inline-flex w-full sm:w-auto items-center gap-1 overflow-x-auto no-scrollbar rounded-lg p-1"
                >
                    {MODE_TABS.map((tab) => {
                        const active = activeMode === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => handleModeChange(tab.id)}
                                className={cn(
                                    "relative flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                                    active
                                        ? "text-[#090a0d]"
                                        : "text-ink-muted hover:text-white"
                                )}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="map-mode-pill"
                                        transition={{ type: "spring", stiffness: 460, damping: 36 }}
                                        className="absolute inset-0 rounded-md bg-role-gold"
                                        aria-hidden="true"
                                    />
                                )}
                                <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                                <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
                                <span
                                    className={cn(
                                        "relative z-10 font-mono text-[10px] tabular-nums",
                                        active ? "text-[#090a0d]/80" : "text-ink-muted"
                                    )}
                                >
                                    {tab.count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Contextual Secondary Controls */}
                {activeMode === "creep" && (
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="surface-panel flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg p-1">
                            {CREEP_FILTERS.map((tab) => {
                                const active = creepFilter === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => {
                                            setCreepFilter(tab.id);
                                            const firstMatch = modeNodes.find((n) =>
                                                tab.id === "all" ? true : n.category === tab.id
                                            );
                                            if (firstMatch) setSelectedId(firstMatch.id);
                                        }}
                                        className={cn(
                                            "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors shrink-0",
                                            active
                                                ? "bg-surface-3 text-white"
                                                : "text-ink-muted hover:bg-white/4 hover:text-white"
                                        )}
                                    >
                                        {tab.id !== "all" && (
                                            <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", tab.dotClass)} />
                                        )}
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            aria-pressed={showEnemyMirrors}
                            onClick={() => setShowEnemyMirrors((v) => !v)}
                            className={cn(
                                "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wide whitespace-nowrap transition-colors",
                                showEnemyMirrors
                                    ? "border-enemy/45 bg-enemy/12 text-rose-300"
                                    : "border-white/10 bg-surface-1 text-ink-muted hover:text-white"
                            )}
                        >
                            <span
                                className={cn(
                                    "h-1.5 w-1.5 rounded-full",
                                    showEnemyMirrors ? "bg-enemy" : "bg-ink-muted/60"
                                )}
                            />
                            <span>Sisi Musuh</span>
                        </button>
                    </div>
                )}

                {activeMode === "honor" && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-role-gold/35 bg-role-gold/10 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wide text-role-gold self-start sm:self-auto">
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Rank 25★+ · Patch 2.2.38</span>
                    </span>
                )}
            </div>

            <div className="grid gap-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-start">
                {/* Left Top: Sanctum Island Interactive Map */}
                <div className="min-w-0 order-1 lg:order-0 lg:col-span-7 lg:col-start-1 lg:row-start-1">
                    <div className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                            <span className="font-display text-sm font-bold uppercase tracking-wider text-white">
                                {modeTitle}
                            </span>
                            <div className="flex items-center gap-2">
                                {activeAnnual && (
                                    <button
                                        type="button"
                                        onClick={() => setActiveAnnualId(null)}
                                        className="inline-flex items-center gap-1 rounded-sm border border-white/12 bg-surface-2 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-primary hover:bg-surface-3 transition-colors"
                                    >
                                        <span>Overlay: {activeAnnual.title}</span>
                                        <X className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                                    </button>
                                )}
                                <span className="font-mono text-[10px] text-ink-muted hidden sm:inline">
                                    Hover atau klik pin
                                </span>
                            </div>
                        </div>

                        <div className="p-3 sm:p-4 space-y-3">
                            {/* Native 2400x1080 (20:9) Map Viewport */}
                            <div className="relative w-full aspect-[20/9] overflow-hidden rounded-md border border-white/12 bg-surface-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/images/map/land-of-dawn.jpg"
                                    alt="Peta Sanctum Island Land of Dawn Mobile Legends"
                                    className="h-full w-full object-cover select-none"
                                    draggable={false}
                                />

                                {/* Subtle SVG Vector Overlay for Directional Effects Only (circles rendered in HTML so aspect stays 1:1) */}
                                <AnimatePresence>
                                    {activeAnnualId === "flying-cloud" && (
                                        <motion.svg
                                            key="overlay-cloud-paths"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.22 }}
                                            viewBox="0 0 100 100"
                                            preserveAspectRatio="none"
                                            className="pointer-events-none absolute inset-0 h-full w-full z-10"
                                            aria-hidden="true"
                                        >
                                            <motion.path
                                                d="M21 76.5 Q18.5 56 20.6 38"
                                                fill="none"
                                                stroke="#5da1e0"
                                                strokeWidth="0.9"
                                                strokeDasharray="2.4 1.8"
                                                animate={{ strokeDashoffset: [0, -8.4] }}
                                                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                                            />
                                            <motion.path
                                                d="M21 76.5 Q31 62 41 49"
                                                fill="none"
                                                stroke="#5da1e0"
                                                strokeWidth="0.9"
                                                strokeDasharray="2.4 1.8"
                                                animate={{ strokeDashoffset: [0, -8.4] }}
                                                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                                            />
                                            <motion.path
                                                d="M21 76.5 Q43 84 65 80.5"
                                                fill="none"
                                                stroke="#5da1e0"
                                                strokeWidth="0.9"
                                                strokeDasharray="2.4 1.8"
                                                animate={{ strokeDashoffset: [0, -8.4] }}
                                                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                                            />
                                        </motion.svg>
                                    )}

                                    {activeAnnualId === "healing-turtle" && (
                                        <motion.svg
                                            key="overlay-turtle-push"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.22 }}
                                            viewBox="0 0 100 100"
                                            preserveAspectRatio="none"
                                            className="pointer-events-none absolute inset-0 h-full w-full z-10"
                                            aria-hidden="true"
                                        >
                                            <motion.path
                                                d="M66 56.5 Q75 40 69.5 18"
                                                fill="none"
                                                stroke="#45b887"
                                                strokeWidth="0.95"
                                                strokeDasharray="2.2 1.6"
                                                animate={{ strokeDashoffset: [0, -7.6] }}
                                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                            />
                                        </motion.svg>
                                    )}
                                </AnimatePresence>

                                {/* Annual Map Circular Overlays (true 1:1 circles) */}
                                {activeAnnualId === "golden-turret" &&
                                    ANNUAL_OVERLAY_POINTS.turrets.map((t, idx) => (
                                        <span
                                            key={`turret-${idx}`}
                                            style={{ left: `${t.x}%`, top: `${t.y}%` }}
                                            aria-hidden="true"
                                            className={cn(
                                                "pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 rounded-full border-2",
                                                t.side === "ally"
                                                    ? "border-role-gold bg-role-gold/25 shadow-[0_0_0_2px_rgba(9,10,13,0.65)]"
                                                    : "border-role-gold/75 bg-enemy/20 border-dashed"
                                            )}
                                        />
                                    ))}

                                {activeAnnualId === "healing-turtle" && (
                                    <span
                                        style={{
                                            left: `${ANNUAL_OVERLAY_POINTS.turtle.x}%`,
                                            top: `${ANNUAL_OVERLAY_POINTS.turtle.y}%`,
                                        }}
                                        aria-hidden="true"
                                        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 h-14 w-14 sm:h-20 sm:w-20 rounded-full border-2 border-positive/80 bg-positive/12 motion-safe:animate-pulse"
                                    />
                                )}

                                {activeAnnualId === "flying-cloud" && (
                                    <span
                                        style={{
                                            left: `${ANNUAL_OVERLAY_POINTS.fountain.x}%`,
                                            top: `${ANNUAL_OVERLAY_POINTS.fountain.y}%`,
                                        }}
                                        aria-hidden="true"
                                        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 h-12 w-12 sm:h-16 sm:w-16 rounded-full border-2 border-role-mid/85 bg-role-mid/15 motion-safe:animate-pulse"
                                    />
                                )}

                                {activeAnnualId === "revealing-wisp" &&
                                    ANNUAL_OVERLAY_POINTS.wisps.map((w, idx) => (
                                        <span
                                            key={`wisp-${idx}`}
                                            style={{ left: `${w.x}%`, top: `${w.y}%` }}
                                            aria-hidden="true"
                                            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-dashed border-role-roam/80 bg-role-roam/12"
                                        >
                                            <span className="h-2 w-2 rounded-full bg-role-roam shadow-[0_0_0_2px_rgba(9,10,13,0.8)]" />
                                        </span>
                                    ))}

                                {/* Base Labels */}
                                <span
                                    style={{ left: "21.2%", top: "77.5%" }}
                                    className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-ally/45 bg-[#080d16]/92 px-1 py-0.5 font-mono text-[7px] sm:text-[9px] font-bold uppercase text-sky-300 leading-none whitespace-nowrap"
                                >
                                    ALLY BASE
                                </span>
                                <span
                                    style={{ left: "68.0%", top: "13.0%" }}
                                    className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-enemy/45 bg-[#1a0b10]/92 px-1 py-0.5 font-mono text-[7px] sm:text-[9px] font-bold uppercase text-rose-300 leading-none whitespace-nowrap"
                                >
                                    ENEMY BASE
                                </span>

                                {/* Optional Enemy-Side Mirror Indicators (Creep mode) */}
                                {activeMode === "creep" &&
                                    showEnemyMirrors &&
                                    visibleNodes.map((node) =>
                                        node.mirror ? (
                                            <span
                                                key={`${node.id}-mirror`}
                                                style={{ left: `${node.mirror.x}%`, top: `${node.mirror.y}%` }}
                                                title={node.mirror.label}
                                                aria-hidden="true"
                                                className="pointer-events-none sm:pointer-events-auto absolute z-10 -translate-x-1/2 -translate-y-1/2 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full border border-enemy/85 bg-[#1c0c12]/90"
                                            />
                                        ) : null
                                    )}

                                {/* Interactive Node Pins */}
                                {visibleNodes.map((node) => {
                                    const visual = getPinVisual(node);
                                    const isSelected = activeNode.id === node.id;
                                    const isTimeHighlight = highlightedIds.has(node.id);
                                    const alignLeft = node.x > 64 || node.id === "jungle-role";

                                    return (
                                        <button
                                            key={node.id}
                                            type="button"
                                            aria-pressed={isSelected}
                                            onClick={() => setSelectedId(node.id)}
                                            onMouseEnter={() => setHoveredId(node.id)}
                                            onMouseLeave={() =>
                                                setHoveredId((cur) => (cur === node.id ? null : cur))
                                            }
                                            onFocus={() => setHoveredId(node.id)}
                                            onBlur={() =>
                                                setHoveredId((cur) => (cur === node.id ? null : cur))
                                            }
                                            style={{ left: `${node.x}%`, top: `${node.y}%` }}
                                            aria-label={node.name}
                                            className={cn(
                                                "group absolute -translate-x-1/2 -translate-y-1/2 flex h-4 w-4 xs:h-5 xs:w-5 sm:h-7 sm:w-7 md:h-8 md:w-8 items-center justify-center rounded-full border-[1.5px] sm:border-2 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                                                visual.pinClass,
                                                isSelected
                                                    ? "z-30 scale-112 xs:scale-118 ring-2 ring-white"
                                                    : isTimeHighlight
                                                        ? "z-20 scale-106 ring-1 ring-role-gold"
                                                        : "z-10 opacity-95 hover:z-25 hover:scale-110"
                                            )}
                                        >
                                            {/* Subtle ping ONLY for pins linked to the active timeline minute */}
                                            {isTimeHighlight && !isSelected && (
                                                <span
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute -inset-1 rounded-full border border-role-gold/75 motion-safe:animate-ping"
                                                />
                                            )}

                                            {renderNodeGlyph(node)}

                                            {/* Crisp role nameplates in Laning mode on md+ */}
                                            {activeMode === "laning" && (
                                                <span
                                                    aria-hidden="true"
                                                    className={cn(
                                                        "pointer-events-none hidden md:flex items-center gap-1 absolute top-1/2 -translate-y-1/2 rounded-sm border border-white/14 bg-[#090a0d]/92 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-white whitespace-nowrap shadow-sm",
                                                        alignLeft ? "right-full mr-1.5" : "left-full ml-1.5"
                                                    )}
                                                >
                                                    {node.shortLabel ?? node.name}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}

                                {/* Desktop Hover Preview Tooltip (auto-flips at viewport edges) */}
                                <AnimatePresence>
                                    {hoveredNode && activeMode !== "laning" && (
                                        <motion.div
                                            key={hoveredNode.id}
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 2 }}
                                            transition={{ duration: 0.14 }}
                                            style={{
                                                left: `${Math.min(Math.max(hoveredNode.x, 18), 82)}%`,
                                                top: `${hoveredNode.y < 38 ? hoveredNode.y + 11 : hoveredNode.y - 11}%`,
                                            }}
                                            className={cn(
                                                "pointer-events-none hidden lg:block absolute z-40 w-max max-w-52 -translate-x-1/2 rounded-md border border-white/14 bg-[#0c0e13]/96 px-2.5 py-1.5 shadow-lg",
                                                hoveredNode.y < 38 ? "translate-y-0" : "-translate-y-full"
                                            )}
                                            aria-hidden="true"
                                        >
                                            <p className="font-display text-xs font-bold uppercase tracking-wide text-white leading-tight">
                                                {hoveredNode.shortLabel ?? hoveredNode.name}
                                            </p>
                                            <p className="mt-0.5 font-mono text-[9.5px] text-role-gold tabular-nums">
                                                {hoveredNode.spawnTime}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Compact Inline Mode Hint / Legend */}
                            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono text-[10px] uppercase text-ink-muted">
                                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                                    {activeMode === "creep" ? (
                                        <>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-role-gold" />
                                                <span>Objektif</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-role-jungle" />
                                                <span>Purple</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-orange-400" />
                                                <span>Orange / Camp</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-role-roam" />
                                                <span>Sungai</span>
                                            </span>
                                            {showEnemyMirrors && (
                                                <span className="inline-flex items-center gap-1.5">
                                                    <span className="h-2 w-2 rounded-full border border-enemy bg-[#1c0c12]" />
                                                    <span>Sisi Musuh</span>
                                                </span>
                                            )}
                                        </>
                                    ) : activeMode === "laning" ? (
                                        <>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-role-gold" />
                                                <span>Gold</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-role-exp" />
                                                <span>EXP</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-role-mid" />
                                                <span>Mid</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-role-jungle" />
                                                <span>Jungle</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="h-2 w-2 rounded-full bg-role-roam" />
                                                <span>Roam</span>
                                            </span>
                                        </>
                                    ) : (
                                        <span>Sorotan area terdampak aturan Mythical Honor+</span>
                                    )}
                                </div>
                                <span className="inline-flex items-center gap-1 text-role-gold shrink-0">
                                    <Clock className="h-3 w-3" aria-hidden="true" />
                                    <span>Fokus {activeTimeline.time}</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Left Bottom (Desktop) / Below Details (Mobile): 4 Annual Map Changes Switcher */}
                <div className="min-w-0 order-3 lg:order-0 lg:col-span-7 lg:col-start-1 lg:row-start-2">
                    <section className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                                Perubahan Map Tahunan
                            </h2>
                            <span className="font-mono text-[10px] text-ink-muted">
                                Klik untuk sorot overlay peta
                            </span>
                        </div>

                        <div className="p-3 sm:p-4 space-y-3">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {ANNUAL_MAP_CHANGES.map((item) => {
                                    const active = activeAnnualId === item.id;
                                    const accent = ANNUAL_ACCENTS[item.accent];
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() =>
                                                setActiveAnnualId((cur) =>
                                                    cur === item.id ? null : item.id
                                                )
                                            }
                                            className={cn(
                                                "min-w-0 flex flex-col gap-2 rounded-md border p-2.5 text-left transition-colors",
                                                active
                                                    ? accent.activeCard
                                                    : "border-white/8 bg-surface-0 hover:border-white/20 hover:bg-surface-2"
                                            )}
                                        >
                                            <div className="flex items-center justify-between gap-1.5">
                                                <span
                                                    className={cn(
                                                        "flex h-7 w-7 items-center justify-center rounded-sm border shrink-0",
                                                        active
                                                            ? accent.iconBox
                                                            : "border-white/10 bg-surface-1 text-ink-secondary"
                                                    )}
                                                >
                                                    {renderAnnualIcon(item.id, "h-3.5 w-3.5")}
                                                </span>
                                                <span className="font-mono text-[9px] font-bold text-ink-muted">
                                                    {item.patchTag}
                                                </span>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-bold text-white leading-tight">
                                                    {item.title}
                                                </p>
                                                <p className="mt-0.5 font-mono text-[9.5px] uppercase text-ink-muted truncate">
                                                    {item.shortTag}
                                                </p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            <AnimatePresence mode="wait">
                                {activeAnnual && (
                                    <motion.div
                                        key={activeAnnual.id}
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4 }}
                                        transition={{ duration: 0.18 }}
                                        className={cn(
                                            "rounded-r-md border border-white/8 border-l-3 bg-surface-0 p-3.5 space-y-2.5",
                                            ANNUAL_ACCENTS[activeAnnual.accent].rail
                                        )}
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <h3 className="font-display text-base font-extrabold uppercase tracking-wide text-white">
                                                    {activeAnnual.title}
                                                </h3>
                                                <p className="mt-0.5 text-xs text-ink-secondary leading-relaxed">
                                                    {activeAnnual.summary}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                aria-label="Tutup detail overlay"
                                                onClick={() => setActiveAnnualId(null)}
                                                className="flex h-7 w-7 items-center justify-center rounded-sm border border-white/10 text-ink-muted hover:text-white hover:bg-white/5 shrink-0"
                                            >
                                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                                            </button>
                                        </div>

                                        <ul className="space-y-1 text-xs text-ink-primary/90 leading-relaxed">
                                            {activeAnnual.keyFacts.map((fact) => (
                                                <li key={fact} className="flex items-start gap-2">
                                                    <span
                                                        className={cn(
                                                            "mt-1.5 h-1.5 w-1.5 rounded-full shrink-0",
                                                            ANNUAL_ACCENTS[activeAnnual.accent].dot
                                                        )}
                                                    />
                                                    <span>{fact}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <p className="border-t border-white/8 pt-2 text-[11px] text-ink-secondary">
                                            <span className="font-bold uppercase tracking-wide text-role-gold mr-1.5">
                                                Tips:
                                            </span>
                                            {activeAnnual.tip}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </section>
                </div>

                {/* Right Column: Active Node Details + Honor Board + Balanced Directory */}
                <div className="min-w-0 space-y-4 order-2 lg:order-0 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
                    <AnimatePresence mode="wait">
                        <motion.article
                            key={activeNode.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16 }}
                            className="surface-panel overflow-hidden rounded-lg"
                        >
                            <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span
                                        className={cn(
                                            "rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold uppercase leading-none",
                                            activeVisual.badgeClass
                                        )}
                                    >
                                        {activeVisual.groupLabel}
                                    </span>
                                    {activeNode.patchTag && (
                                        <span className="rounded-sm bg-role-gold/15 border border-role-gold/30 px-2 py-0.5 font-mono text-[10px] font-bold text-role-gold leading-none">
                                            {activeNode.patchTag}
                                        </span>
                                    )}
                                </div>
                                {activeNode.recommendedClasses && (
                                    <span className="font-mono text-[10px] font-semibold text-ink-secondary">
                                        {activeNode.recommendedClasses}
                                    </span>
                                )}
                            </div>

                            <div className="p-4 space-y-3.5">
                                <div className="flex items-center gap-2.5">
                                    <span
                                        className={cn(
                                            "flex h-9 w-9 items-center justify-center rounded-md border shrink-0",
                                            activeVisual.pinClass
                                        )}
                                    >
                                        {renderNodeGlyph(activeNode)}
                                    </span>
                                    <div className="min-w-0">
                                        <h2 className="font-display text-xl xs:text-2xl font-extrabold uppercase tracking-wide text-white leading-tight">
                                            {activeNode.name}
                                        </h2>
                                        {activeNode.alias && (
                                            <p className="font-mono text-[10px] text-ink-muted">
                                                Alias: {activeNode.alias}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 xs:grid-cols-2 gap-px overflow-hidden rounded-md border border-white/10 bg-white/10">
                                    <div className="bg-surface-0 p-3">
                                        <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-role-mid">
                                            Spawn Time
                                        </p>
                                        <p className="mt-1 font-mono text-xs font-semibold text-white tabular-nums">
                                            {activeNode.spawnTime}
                                        </p>
                                    </div>
                                    <div className="bg-surface-0 p-3">
                                        <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-positive">
                                            Respawn / Siklus
                                        </p>
                                        <p className="mt-1 font-mono text-xs font-semibold text-white tabular-nums">
                                            {activeNode.respawnTime}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                                        Efek &amp; Keuntungan
                                    </p>
                                    <p className="text-xs text-ink-primary/90 leading-relaxed">
                                        {activeNode.effect}
                                    </p>
                                </div>

                                <p className="rounded-r-sm border-l-2 border-role-gold bg-role-gold/[0.07] px-3 py-2 text-xs text-ink-primary leading-relaxed">
                                    <span className="font-bold uppercase tracking-wide text-role-gold mr-1.5">
                                        Rotasi:
                                    </span>
                                    {activeNode.proTip}
                                </p>
                            </div>
                        </motion.article>
                    </AnimatePresence>

                    {/* Dedicated Mythical Honor Panel when Honor mode is active */}
                    {activeMode === "honor" && (
                        <section className="surface-panel overflow-hidden rounded-lg">
                            <div className="surface-header px-4 py-2.5 flex items-center justify-between gap-2">
                                <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider text-role-gold">
                                    Medan Tempur Mythical Honor (Patch 2.2.38)
                                </h3>
                            </div>
                            <div className="divide-y divide-white/6">
                                {MYTHICAL_HONOR_ADJUSTMENTS.map((adj) => (
                                    <div key={adj.id} className="p-3.5 space-y-1.5">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            {adj.heroSlug ? (
                                                <Link
                                                    href={`/heroes/${adj.heroSlug}`}
                                                    className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-role-gold transition-colors"
                                                >
                                                    <span>{adj.title}</span>
                                                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                                </Link>
                                            ) : (
                                                <span className="text-xs font-bold text-white">
                                                    {adj.title}
                                                </span>
                                            )}
                                            <span
                                                className={cn(
                                                    "rounded-sm border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase leading-none shrink-0",
                                                    HONOR_STATUS_STYLE[adj.status] ?? HONOR_STATUS_STYLE["Aturan Umum S43"]
                                                )}
                                            >
                                                {adj.status}
                                            </span>
                                        </div>
                                        <p className="text-[11px] text-ink-secondary leading-relaxed">
                                            {adj.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Balanced Node Directory (last odd item spans cleanly across 2 cols) */}
                    <div className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                            Daftar Titik Peta ({visibleNodes.length})
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-2 gap-px bg-white/6">
                            {visibleNodes.map((node) => {
                                const selected = node.id === activeNode.id;
                                const visual = getPinVisual(node);
                                const shortLabel = node.shortLabel ?? node.name;
                                const patchVer = node.patchTag?.match(/(\d+\.\d+\.\d+)/)?.[1];
                                return (
                                    <button
                                        key={node.id}
                                        type="button"
                                        aria-pressed={selected}
                                        onClick={() => setSelectedId(node.id)}
                                        className={cn(
                                            "flex items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-semibold transition-colors min-w-0 xs:last:odd:col-span-2",
                                            selected
                                                ? "bg-role-gold/12 text-role-gold"
                                                : "bg-surface-1 text-ink-secondary hover:bg-white/4 hover:text-white"
                                        )}
                                    >
                                        <span className="flex items-center gap-2 min-w-0">
                                            <span className={cn("h-2 w-2 rounded-full shrink-0", visual.dotClass)} />
                                            <span className="leading-tight truncate">{shortLabel}</span>
                                        </span>
                                        {node.recommendedClasses && activeMode === "laning" ? (
                                            <span className="font-mono text-[9px] text-ink-muted shrink-0">
                                                {node.recommendedClasses.replace("Terbaik untuk ", "")}
                                            </span>
                                        ) : patchVer ? (
                                            <span
                                                title={node.patchTag}
                                                className="rounded-sm bg-role-gold/15 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-role-gold shrink-0"
                                            >
                                                {patchVer}
                                            </span>
                                        ) : null}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Unified Early / Mid / Late Match Timeline Rail (No Orphan Slot) */}
            <section className="surface-panel overflow-hidden rounded-lg">
                <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                    <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white">
                        Timeline Objektif Match (00:20 – 18:00+)
                    </h2>
                    <div className="hidden md:flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        <span>Early · 00:20–05:00</span>
                        <span className="text-white/20">|</span>
                        <span>Mid · 08:00</span>
                        <span className="text-white/20">|</span>
                        <span>Late · 12:00+</span>
                    </div>
                </div>

                {/* Connected Horizontal Timeline Track */}
                <div className="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-7 border-b border-white/8 divide-x divide-white/6">
                    {MATCH_TIMELINE.map((step, idx) => {
                        const active = activeTimeIdx === idx;
                        return (
                            <button
                                key={step.time}
                                type="button"
                                aria-pressed={active}
                                onClick={() => handleTimelineSelect(idx)}
                                className={cn(
                                    "relative min-w-24 sm:min-w-0 px-3 py-3 text-left transition-colors shrink-0 sm:shrink",
                                    active
                                        ? "bg-role-gold/10"
                                        : "bg-surface-1 hover:bg-white/3"
                                )}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="timeline-active-bar"
                                        transition={{ type: "spring", stiffness: 460, damping: 36 }}
                                        className="absolute inset-x-0 top-0 h-0.5 bg-role-gold"
                                        aria-hidden="true"
                                    />
                                )}
                                <div className="flex items-center justify-between gap-1">
                                    <span
                                        className={cn(
                                            "font-mono text-xs xs:text-sm font-extrabold tabular-nums",
                                            active ? "text-role-gold" : "text-white"
                                        )}
                                    >
                                        {step.time}
                                    </span>
                                    {step.major && (
                                        <span
                                            className={cn(
                                                "h-1.5 w-1.5 rounded-full shrink-0",
                                                active ? "bg-role-gold" : "bg-white/25"
                                            )}
                                            aria-hidden="true"
                                        />
                                    )}
                                </div>
                                <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                                    {step.phase}
                                </p>
                                <p className="mt-0.5 text-[11px] font-semibold text-ink-primary truncate">
                                    {step.shortTitle}
                                </p>
                            </button>
                        );
                    })}
                </div>

                {/* Single Unified Active Milestone Banner */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTimeline.time}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -3 }}
                        transition={{ duration: 0.16 }}
                        className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-surface-0 p-4"
                    >
                        <div className="space-y-1 min-w-0 max-w-3xl">
                            <div className="flex flex-wrap items-center gap-2">
                                <span
                                    className={cn(
                                        "rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold uppercase leading-none",
                                        activeTimeline.accent
                                    )}
                                >
                                    {activeTimeline.phase} · {activeTimeline.time}
                                </span>
                                <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-white leading-tight">
                                    {activeTimeline.title}
                                </h3>
                            </div>
                            <p className="text-xs text-ink-secondary leading-relaxed">
                                {activeTimeline.detail}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            <span className="font-mono text-[9.5px] uppercase text-ink-muted mr-1">
                                Titik fokus:
                            </span>
                            {activeTimeline.focusIds.map((id) => {
                                const target = MAP_NODES.find((n) => n.id === id);
                                if (!target) return null;
                                return (
                                    <button
                                        key={id}
                                        type="button"
                                        onClick={() => jumpToNode(id)}
                                        className="rounded-sm border border-white/12 bg-surface-2 px-2 py-1 font-mono text-[10px] font-semibold text-ink-primary hover:border-role-gold/50 hover:text-role-gold transition-colors"
                                    >
                                        {target.shortLabel ?? target.name}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </section>
        </div>
    );
}
