"use client";

import { useMemo, useState } from "react";
import { Clock, Compass, Crown, Flame, Shield } from "lucide-react";
import { MAP_NODES, MATCH_TIMELINE } from "@/data/map-nodes";
import { cn } from "@/lib/utils";
import { MapNode } from "@/types/mlbb";

const CATEGORY_META: Record<
    MapNode["category"],
    {
        label: string;
        pinBg: string;
        dot: string;
        badge: string;
        icon: typeof Crown;
    }
> = {
    objective: {
        label: "Objektif",
        pinBg: "bg-role-gold text-[#080a0f]",
        dot: "bg-role-gold",
        badge: "border-role-gold/40 bg-role-gold/15 text-role-gold",
        icon: Crown,
    },
    buff: {
        label: "Jungle Buff",
        pinBg: "bg-role-jungle text-[#080a0f]",
        dot: "bg-role-jungle",
        badge: "border-role-jungle/40 bg-role-jungle/15 text-role-jungle",
        icon: Flame,
    },
    lane: {
        label: "3 Lane",
        pinBg: "bg-role-mid text-[#080a0f]",
        dot: "bg-role-mid",
        badge: "border-role-mid/40 bg-role-mid/15 text-role-mid",
        icon: Compass,
    },
    mechanic: {
        label: "Mekanik",
        pinBg: "bg-role-roam text-[#080a0f]",
        dot: "bg-role-roam",
        badge: "border-role-roam/40 bg-role-roam/15 text-role-roam",
        icon: Shield,
    },
};

const CATEGORIES: (MapNode["category"] | "all")[] = [
    "all",
    "objective",
    "buff",
    "lane",
    "mechanic",
];

// Node yang aktif disorot berdasarkan indeks timeline (00:20 .. 18:00+)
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
    const [categoryFilter, setCategoryFilter] = useState<
        MapNode["category"] | "all"
    >("all");
    const [selectedId, setSelectedId] = useState<string>("turtle-pit");
    const [activeTimeIdx, setActiveTimeIdx] = useState<number>(2); // Default 02:00 Healing Turtle

    const visibleNodes = useMemo(
        () =>
            categoryFilter === "all"
                ? MAP_NODES
                : MAP_NODES.filter((node) => node.category === categoryFilter),
        [categoryFilter]
    );

    const activeNode =
        visibleNodes.find((n) => n.id === selectedId) ??
        visibleNodes[0] ??
        MAP_NODES[0];

    const activeMeta = CATEGORY_META[activeNode.category];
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
            {/* Category Toolbar */}
            <div className="surface-panel flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg p-1.5 sm:inline-flex">
                {CATEGORIES.map((cat) => {
                    const isAll = cat === "all";
                    const active = categoryFilter === cat;
                    const label = isAll
                        ? `Semua (${MAP_NODES.length})`
                        : CATEGORY_META[cat].label;

                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => {
                                setCategoryFilter(cat);
                                const firstMatch =
                                    cat === "all"
                                        ? MAP_NODES[0]
                                        : MAP_NODES.find((n) => n.category === cat);
                                if (firstMatch) setSelectedId(firstMatch.id);
                            }}
                            className={cn(
                                "rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition shrink-0",
                                active
                                    ? "bg-role-gold text-[#080a0f] font-bold"
                                    : "text-[#8a94a6] hover:bg-white/5 hover:text-white"
                            )}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>

            {/* Interactive Real Game Map + Node Dossier */}
            <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
                {/* Left: Real Sanctum Island 3D Overhead Map */}
                <div className="surface-panel min-w-0 overflow-hidden rounded-xl lg:col-span-7">
                    <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="font-display text-sm font-bold uppercase tracking-wider text-white">
                                Peta Sanctum Island
                            </span>
                        </div>
                        <span className="font-mono text-[10px] text-[#7f899c]">
                            Klik pin untuk detail
                        </span>
                    </div>

                    <div className="p-3 xs:p-4 space-y-3">
                        {/* Cropped viewport 16:10 menjaga pin terkunci persis terhadap gambar 20:9 Sanctum Island */}
                        <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/12 bg-[#07090e] shadow-inner">
                            <div className="relative h-full w-[132%] -ml-[16%]">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/images/map/land-of-dawn.jpg"
                                    alt="Peta Resmi Sanctum Island Land of Dawn Mobile Legends"
                                    className="h-full w-full object-fill select-none"
                                    draggable={false}
                                />

                                {/* Subtle vignette agar marker kontras dan tajam */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(7,9,14,0.55)_100%)]"
                                />

                                {/* Label Base Ally / Enemy */}
                                <span
                                    style={{ left: "24%", top: "79%" }}
                                    className="pointer-events-none absolute -translate-x-1/2 rounded bg-role-mid/85 px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase text-[#080a0f] shadow"
                                >
                                    ALLY BASE
                                </span>
                                <span
                                    style={{ left: "73%", top: "10%" }}
                                    className="pointer-events-none absolute -translate-x-1/2 rounded bg-rose-500/85 px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase text-white shadow"
                                >
                                    ENEMY BASE
                                </span>

                                {/* Clickable Tactical Pins */}
                                {visibleNodes.map((node) => {
                                    const meta = CATEGORY_META[node.category];
                                    const Icon = meta.icon;
                                    const isSelected = activeNode.id === node.id;
                                    const isTimeHighlight = highlightedIds.has(node.id);

                                    return (
                                        <button
                                            key={node.id}
                                            type="button"
                                            onClick={() => setSelectedId(node.id)}
                                            style={{ left: `${node.x}%`, top: `${node.y}%` }}
                                            aria-label={node.name}
                                            className={cn(
                                                "group absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 xs:h-8 xs:w-8 items-center justify-center rounded-full border-2 border-[#07090e] transition-all focus:outline-none",
                                                meta.pinBg,
                                                isSelected
                                                    ? "z-30 scale-120 ring-2 ring-white shadow-[0_0_20px_rgba(255,255,255,0.6)]"
                                                    : isTimeHighlight
                                                        ? "z-20 scale-110 ring-2 ring-role-gold/80"
                                                        : "z-10 opacity-90 hover:z-20 hover:scale-112"
                                            )}
                                        >
                                            {isTimeHighlight && !isSelected && (
                                                <span className="pointer-events-none absolute inset-0 rounded-full bg-role-gold/50 animate-ping" />
                                            )}
                                            <Icon className="relative h-3.5 w-3.5 stroke-[2.2]" />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Interactive Timeline Scrubber bar langsung di bawah peta */}
                        <div className="surface-inset rounded-lg p-2.5 space-y-2">
                            <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase">
                                <span className="inline-flex items-center gap-1.5 font-bold text-role-gold">
                                    <Clock className="h-3 w-3" />
                                    <span>Simulasi Menit Match: {activeTimeline.time}</span>
                                </span>
                                <span className="text-[#8a94a6]">{activeTimeline.title}</span>
                            </div>

                            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1">
                                {MATCH_TIMELINE.map((step, idx) => (
                                    <button
                                        key={step.time}
                                        type="button"
                                        onClick={() => handleTimelineSelect(idx)}
                                        className={cn(
                                            "rounded border py-1 font-mono text-[10px] font-bold tabular-nums transition",
                                            activeTimeIdx === idx
                                                ? "border-role-gold bg-role-gold text-[#080a0f]"
                                                : "border-white/8 bg-[#10131c] text-[#9aa5b8] hover:border-white/25 hover:text-white"
                                        )}
                                    >
                                        {step.time}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase text-[#8a94a6]">
                            {(["objective", "buff", "lane", "mechanic"] as const).map(
                                (cat) => (
                                    <span key={cat} className="inline-flex items-center gap-1.5">
                                        <span
                                            className={cn("h-2.5 w-2.5 rounded-full", CATEGORY_META[cat].dot)}
                                        />
                                        <span>{CATEGORY_META[cat].label}</span>
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                </div>

                {/* Right: Active Node Dossier + Quick Index */}
                <div className="min-w-0 space-y-4 lg:col-span-5">
                    <article className="surface-panel overflow-hidden rounded-xl">
                        <div className="surface-header flex items-center justify-between gap-2 px-4 py-2.5">
                            <div className="flex items-center gap-2">
                                <span
                                    className={cn(
                                        "rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase leading-none",
                                        activeMeta.badge
                                    )}
                                >
                                    {activeMeta.label}
                                </span>
                                {activeNode.patchTag && (
                                    <span className="rounded bg-role-gold/15 px-2 py-0.5 font-mono text-[10px] font-bold text-role-gold leading-none">
                                        {activeNode.patchTag}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="p-4 space-y-3.5">
                            <h2 className="font-display text-xl xs:text-2xl font-extrabold uppercase tracking-wide text-white leading-tight">
                                {activeNode.name}
                            </h2>

                            <div className="grid grid-cols-1 xs:grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
                                <div className="bg-[#0b0e16] p-3">
                                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-role-mid">
                                        Spawn Time
                                    </p>
                                    <p className="mt-1 font-mono text-xs font-bold text-white tabular-nums">
                                        {activeNode.spawnTime}
                                    </p>
                                </div>
                                <div className="bg-[#0b0e16] p-3">
                                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                                        Respawn / Siklus
                                    </p>
                                    <p className="mt-1 font-mono text-xs font-bold text-white tabular-nums">
                                        {activeNode.respawnTime}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                                    Efek &amp; Keuntungan
                                </p>
                                <p className="text-xs text-[#c8d0de] leading-relaxed">
                                    {activeNode.effect}
                                </p>
                            </div>

                            <p className="rounded-r-md border-l-2 border-role-gold bg-role-gold/8 px-3 py-2 text-xs text-[#eceff6] leading-relaxed">
                                <span className="font-bold uppercase tracking-wide text-role-gold mr-1.5">
                                    Rotasi:
                                </span>
                                {activeNode.proTip}
                            </p>
                        </div>
                    </article>

                    {/* Quick Node Index */}
                    <div className="surface-panel overflow-hidden rounded-xl">
                        <div className="surface-header px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                            Daftar Titik Peta ({visibleNodes.length})
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-2 gap-px bg-white/6">
                            {visibleNodes.map((node) => {
                                const selected = node.id === activeNode.id;
                                return (
                                    <button
                                        key={node.id}
                                        type="button"
                                        onClick={() => setSelectedId(node.id)}
                                        className={cn(
                                            "flex items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-semibold transition min-w-0",
                                            selected
                                                ? "bg-role-gold/12 text-role-gold"
                                                : "bg-[#10131c] text-[#b9c2d3] hover:bg-white/4 hover:text-white"
                                        )}
                                    >
                                        <span className="flex items-center gap-2 min-w-0">
                                            <span
                                                className={cn(
                                                    "h-2 w-2 rounded-full shrink-0",
                                                    CATEGORY_META[node.category].dot
                                                )}
                                            />
                                            <span className="truncate">{node.name}</span>
                                        </span>
                                        {node.patchTag && (
                                            <span className="rounded bg-role-gold/20 px-1 py-0.25 font-mono text-[8px] font-bold text-role-gold shrink-0">
                                                2.2.23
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
            <section className="surface-panel overflow-hidden rounded-xl">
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
                            onClick={() => handleTimelineSelect(idx)}
                            className={cn(
                                "min-w-0 p-3.5 space-y-1.5 text-left transition",
                                activeTimeIdx === idx
                                    ? "bg-role-gold/10"
                                    : "bg-[#10131c] hover:bg-white/3"
                            )}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-sm font-extrabold text-role-gold tabular-nums">
                                    {step.time}
                                </span>
                                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7c8698]">
                                    {step.phase}
                                </span>
                            </div>
                            <h3 className="text-xs font-bold text-white">{step.title}</h3>
                            <p className="text-[11px] text-[#9aa5b8] leading-relaxed">
                                {step.detail}
                            </p>
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}
