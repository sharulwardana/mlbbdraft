"use client";

import { useMemo, useState } from "react";
import { Clock } from "lucide-react";
import { MAP_NODES, MATCH_TIMELINE } from "@/data/map-nodes";
import { LaneIcon } from "@/components/icons/LaneIcons";
import { cn } from "@/lib/utils";
import { MapNode } from "@/types/mlbb";

type FilterKey = "all" | "objective" | "purple-buff" | "orange-buff" | "lane" | "mechanic";

const FILTER_TABS: { id: FilterKey; label: string; dotClass: string }[] = [
    { id: "all", label: `Semua (${MAP_NODES.length})`, dotClass: "bg-role-gold" },
    { id: "objective", label: "Lord & Turtle", dotClass: "bg-role-gold" },
    { id: "purple-buff", label: "Purple Buff", dotClass: "bg-role-jungle" },
    { id: "orange-buff", label: "Orange Buff", dotClass: "bg-orange-400" },
    { id: "lane", label: "3 Lane", dotClass: "bg-role-mid" },
    { id: "mechanic", label: "Mekanik Map", dotClass: "bg-role-roam" },
];

const SHORT_NODE_LABELS: Record<string, string> = {
    "lord-pit": "Lord Pit",
    "turtle-pit": "Healing Turtle Pit",
    "purple-buff": "Purple Buff (Blue)",
    "orange-buff": "Orange Buff (Red)",
    lithowanderer: "Lithowanderer",
    "gold-lane": "Gold Lane",
    "mid-lane": "Mid Lane",
    "exp-lane": "EXP Lane",
    "golden-turret": "Golden Turret",
    "vision-wisp": "Vision Wisp",
};

interface PinVisual {
    groupLabel: string;
    pinClass: string;
    badgeClass: string;
    dotClass: string;
}

function getPinVisual(node: MapNode): PinVisual {
    if (node.id === "purple-buff") {
        return {
            groupLabel: "Purple Buff",
            pinClass: "bg-[#191229] text-[#c4a2ff] border-[#a382de]",
            badgeClass: "border-role-jungle/45 bg-role-jungle/12 text-role-jungle",
            dotClass: "bg-role-jungle",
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
    if (node.category === "lane") {
        return {
            groupLabel: "Jalur Lane",
            pinClass: "bg-[#0e1b29] text-role-mid border-role-mid",
            badgeClass: "border-role-mid/45 bg-role-mid/12 text-role-mid",
            dotClass: "bg-role-mid",
        };
    }
    return {
        groupLabel: "Mekanik Map",
        pinClass: "bg-[#0d2220] text-role-roam border-role-roam",
        badgeClass: "border-role-roam/45 bg-role-roam/12 text-role-roam",
        dotClass: "bg-role-roam",
    };
}

function renderNodeGlyph(node: MapNode) {
    if (node.id === "gold-lane") return <LaneIcon role="gold" className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-role-gold" />;
    if (node.id === "mid-lane") return <LaneIcon role="mid" className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-role-mid" />;
    if (node.id === "exp-lane") return <LaneIcon role="exp" className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-role-exp" />;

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
    if (node.id === "golden-turret") {
        return (
            <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
                <path d="M4.5 13.5L5.5 6.5H10.5L11.5 13.5H4.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M4 6.5L5 4H11L12 6.5H4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M3 13.5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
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
    return (
        <svg viewBox="0 0 16 16" fill="none" className={iconCls} aria-hidden="true">
            <path d="M1.8 8C3.5 5.3 5.6 4.2 8 4.2C10.4 4.2 12.5 5.3 14.2 8C12.5 10.7 10.4 11.8 8 11.8C5.6 11.8 3.5 10.7 1.8 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="8" cy="8" r="1.7" fill="currentColor" />
        </svg>
    );
}

function matchesFilter(node: MapNode, filter: FilterKey): boolean {
    if (filter === "all") return true;
    if (filter === "purple-buff") return node.id === "purple-buff";
    if (filter === "orange-buff") return node.id === "orange-buff";
    if (filter === "objective") return node.category === "objective";
    if (filter === "lane") return node.category === "lane";
    return node.category === "mechanic";
}

const TIMELINE_ACTIVE_NODES: Record<string, string[]> = {
    "00:20": ["purple-buff", "orange-buff", "mid-lane"],
    "00:43": ["lithowanderer", "vision-wisp"],
    "02:00": ["turtle-pit", "exp-lane"],
    "05:00": ["gold-lane", "golden-turret"],
    "08:00": ["lord-pit", "vision-wisp"],
    "12:00": ["lord-pit", "mid-lane"],
    "18:00+": ["lord-pit", "orange-buff"],
};

export function InteractiveMap() {
    const [categoryFilter, setCategoryFilter] = useState<FilterKey>("all");
    const [selectedId, setSelectedId] = useState<string>("turtle-pit");
    const [activeTimeIdx, setActiveTimeIdx] = useState<number>(2);

    const visibleNodes = useMemo(
        () => MAP_NODES.filter((node) => matchesFilter(node, categoryFilter)),
        [categoryFilter]
    );

    const activeNode =
        visibleNodes.find((n) => n.id === selectedId) ??
        visibleNodes[0] ??
        MAP_NODES[0];

    const activeVisual = getPinVisual(activeNode);
    const activeTimeline = MATCH_TIMELINE[activeTimeIdx] ?? MATCH_TIMELINE[2];
    const highlightedIds = new Set(TIMELINE_ACTIVE_NODES[activeTimeline.time] ?? []);

    const handleTimelineSelect = (idx: number) => {
        setActiveTimeIdx(idx);
        const step = MATCH_TIMELINE[idx];
        const firstFocusId = TIMELINE_ACTIVE_NODES[step.time]?.[0];
        if (firstFocusId && visibleNodes.some((n) => n.id === firstFocusId)) {
            setSelectedId(firstFocusId);
        }
    };

    return (
        <div className="space-y-5">
            {/* Category Filter */}
            <div className="surface-panel flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg p-1.5 sm:inline-flex">
                {FILTER_TABS.map((tab) => {
                    const active = categoryFilter === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                                setCategoryFilter(tab.id);
                                const firstMatch = MAP_NODES.find((n) => matchesFilter(n, tab.id));
                                if (firstMatch) setSelectedId(firstMatch.id);
                            }}
                            className={cn(
                                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors shrink-0",
                                active
                                    ? "bg-role-gold text-[#090a0d] font-bold"
                                    : "text-ink-muted hover:bg-white/5 hover:text-white"
                            )}
                        >
                            {tab.id !== "all" && (
                                <span
                                    className={cn(
                                        "h-2 w-2 rounded-full shrink-0",
                                        active ? "bg-[#090a0d]" : tab.dotClass
                                    )}
                                />
                            )}
                            <span>{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
                {/* Native 2400x1080 (20:9) Map Viewport — Zero Distortion, Zero Side Crop */}
                <div className="surface-panel min-w-0 overflow-hidden rounded-lg lg:col-span-7">
                    <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                        <span className="font-display text-sm font-bold uppercase tracking-wider text-white">
                            Peta Sanctum Island
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted">
                            Pilih pin pada peta
                        </span>
                    </div>

                    <div className="p-3 sm:p-4 space-y-3">
                        <div className="relative w-full aspect-[20/9] overflow-hidden rounded-md border border-white/12 bg-surface-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/images/map/land-of-dawn.jpg"
                                alt="Peta Sanctum Island Land of Dawn Mobile Legends"
                                className="h-full w-full object-cover select-none"
                                draggable={false}
                            />

                            {/* Base Labels */}
                            <span
                                style={{ left: "21.2%", top: "77.5%" }}
                                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-sm border border-ally/45 bg-[#080d16]/92 px-1 py-0.5 font-mono text-[7px] sm:text-[9px] font-bold uppercase text-sky-300 leading-none whitespace-nowrap"
                            >
                                ALLY BASE
                            </span>
                            <span
                                style={{ left: "68.0%", top: "13.0%" }}
                                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-sm border border-enemy/45 bg-[#1a0b10]/92 px-1 py-0.5 font-mono text-[7px] sm:text-[9px] font-bold uppercase text-rose-300 leading-none whitespace-nowrap"
                            >
                                ENEMY BASE
                            </span>

                            {/* Interactive Node Pins */}
                            {visibleNodes.map((node) => {
                                const visual = getPinVisual(node);
                                const isSelected = activeNode.id === node.id;
                                const isTimeHighlight = highlightedIds.has(node.id);

                                return (
                                    <button
                                        key={node.id}
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={() => setSelectedId(node.id)}
                                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                                        aria-label={node.name}
                                        title={SHORT_NODE_LABELS[node.id] ?? node.name}
                                        className={cn(
                                            "absolute -translate-x-1/2 -translate-y-1/2 flex h-4 w-4 xs:h-5 xs:w-5 sm:h-7 sm:w-7 md:h-8 md:w-8 items-center justify-center rounded-full border-[1.5px] sm:border-2 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                                            visual.pinClass,
                                            isSelected
                                                ? "z-30 scale-112 xs:scale-120 ring-2 ring-white"
                                                : isTimeHighlight
                                                    ? "z-20 scale-108 ring-1 ring-role-gold"
                                                    : "z-10 opacity-95 hover:z-20 hover:scale-110"
                                        )}
                                    >
                                        {renderNodeGlyph(node)}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Match Timeline Switch */}
                        <div className="surface-inset rounded-md p-2.5 space-y-2">
                            <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase">
                                <span className="inline-flex items-center gap-1.5 font-bold text-role-gold shrink-0">
                                    <Clock className="h-3 w-3" />
                                    <span>Menit {activeTimeline.time}</span>
                                </span>
                                <span className="truncate text-ink-secondary">{activeTimeline.title}</span>
                            </div>

                            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1">
                                {MATCH_TIMELINE.map((step, idx) => (
                                    <button
                                        key={step.time}
                                        type="button"
                                        aria-pressed={activeTimeIdx === idx}
                                        onClick={() => handleTimelineSelect(idx)}
                                        className={cn(
                                            "rounded-sm border py-1.5 font-mono text-[10px] font-bold tabular-nums transition-colors",
                                            activeTimeIdx === idx
                                                ? "border-role-gold bg-role-gold text-[#090a0d]"
                                                : "border-white/8 bg-surface-1 text-ink-secondary hover:border-white/25 hover:text-white"
                                        )}
                                    >
                                        {step.time}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] uppercase text-ink-muted">
                            {FILTER_TABS.filter((t) => t.id !== "all").map((item) => (
                                <span key={item.id} className="inline-flex items-center gap-1.5">
                                    <span className={cn("h-2 w-2 rounded-full", item.dotClass)} />
                                    <span>{item.label}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Active Node Details + Clean Untruncated Directory */}
                <div className="min-w-0 space-y-4 lg:col-span-5">
                    <article className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header flex items-center justify-between gap-2 px-4 py-2.5">
                            <div className="flex items-center gap-2">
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
                                <h2 className="font-display text-xl xs:text-2xl font-extrabold uppercase tracking-wide text-white leading-tight">
                                    {activeNode.name}
                                </h2>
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
                    </article>

                    {/* Concise, Untruncated Node Directory */}
                    <div className="surface-panel overflow-hidden rounded-lg">
                        <div className="surface-header px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                            Daftar Titik Peta ({visibleNodes.length})
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-2 gap-px bg-white/[0.06]">
                            {visibleNodes.map((node) => {
                                const selected = node.id === activeNode.id;
                                const visual = getPinVisual(node);
                                const shortLabel = SHORT_NODE_LABELS[node.id] ?? node.name;
                                const patchVer = node.patchTag?.match(/(\d+\.\d+\.\d+)/)?.[1];
                                return (
                                    <button
                                        key={node.id}
                                        type="button"
                                        aria-pressed={selected}
                                        onClick={() => setSelectedId(node.id)}
                                        className={cn(
                                            "flex items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-semibold transition-colors min-w-0",
                                            selected
                                                ? "bg-role-gold/12 text-role-gold"
                                                : "bg-surface-1 text-ink-secondary hover:bg-white/[0.04] hover:text-white"
                                        )}
                                    >
                                        <span className="flex items-center gap-2 min-w-0">
                                            <span className={cn("h-2 w-2 rounded-full shrink-0", visual.dotClass)} />
                                            <span className="leading-tight">{shortLabel}</span>
                                        </span>
                                        {patchVer && (
                                            <span
                                                title={node.patchTag}
                                                className="rounded-sm bg-role-gold/15 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-role-gold shrink-0"
                                            >
                                                {patchVer}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Match Objective Timeline */}
            <section className="surface-panel overflow-hidden rounded-lg">
                <div className="surface-header px-4 py-2.5">
                    <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white">
                        Timeline Objektif Match (00:20 – 18:00+)
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/8">
                    {MATCH_TIMELINE.map((step, idx) => (
                        <button
                            key={step.time}
                            type="button"
                            aria-pressed={activeTimeIdx === idx}
                            onClick={() => handleTimelineSelect(idx)}
                            className={cn(
                                "min-w-0 p-3.5 space-y-1.5 text-left transition-colors",
                                activeTimeIdx === idx
                                    ? "bg-role-gold/10"
                                    : "bg-surface-1 hover:bg-white/[0.03]"
                            )}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-sm font-extrabold text-role-gold tabular-nums">
                                    {step.time}
                                </span>
                                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                                    {step.phase}
                                </span>
                            </div>
                            <h3 className="text-xs font-bold text-white">{step.title}</h3>
                            <p className="text-[11px] text-ink-secondary leading-relaxed">
                                {step.detail}
                            </p>
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}
