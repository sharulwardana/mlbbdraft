"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, HelpCircle, X } from "lucide-react";
import {
    ANNUAL_MAP_CHANGES,
    BATTLEFIELD_ADJUSTMENTS,
    MAP_NODE_DETAILS,
    MAP_NODES,
    MATCH_TIMELINE,
    MYTHICAL_HONOR_ADJUSTMENTS,
} from "@/data/map-nodes";
import { LaneIcon } from "@/components/icons/LaneIcons";
import { cn } from "@/lib/utils";
import { AnnualMapEffect, LaneRole, MapMode, MapNode } from "@/types/mlbb";

type CreepFilterKey = "all" | "objective" | "buff" | "river" | "camp";
type BottomTrayKey = "event" | "annual";
type DossierTabKey = "detail" | "extra";

const MODE_TABS: { id: MapMode; label: string; shortLabel: string }[] = [
    { id: "laning", label: "Laning", shortLabel: "Laning" },
    { id: "creep", label: "Creep", shortLabel: "Creep" },
    {
        id: "honor",
        label: "Medan Tempur Mythical Honor",
        shortLabel: "Mythical Honor",
    },
];

const CREEP_FILTERS: { id: CreepFilterKey; label: string }[] = [
    { id: "all", label: "Semua" },
    { id: "objective", label: "Lord & Turtle" },
    { id: "buff", label: "Buff Utama" },
    { id: "river", label: "Sungai & Crab" },
    { id: "camp", label: "Creep Hutan" },
];

const LANE_ROLE_BY_NODE: Record<string, LaneRole> = {
    "gold-lane": "gold",
    "exp-lane": "exp",
    "mid-lane": "mid",
    "jungle-role": "jungle",
    "roam-role": "roam",
};

const OFFICIAL_PIN_BY_ID: Record<string, string> = {
    "lord-pit": "/images/map/pins/lord-pit.png",
    "turtle-pit": "/images/map/pins/turtle-pit.png",
    "purple-buff": "/images/map/pins/purple-buff.png",
    "orange-buff": "/images/map/pins/orange-buff.png",
    lithowanderer: "/images/map/pins/lithowanderer.png",
    "gold-crab": "/images/map/pins/gold-crab.png",
    "horned-lizard": "/images/map/pins/horned-lizard.png",
    "fire-beetle": "/images/map/pins/fire-beetle.png",
    "lava-golem": "/images/map/pins/lava-golem.png",
    "honor-outer-top": "/images/map/pins/honor-turret.png",
    "honor-inner-mid": "/images/map/pins/honor-turret.png",
    "honor-base-turret": "/images/map/pins/honor-turret.png",
    "honor-base-crystal": "/images/map/pins/honor-turret.png",
    "honor-outer-bot": "/images/map/pins/honor-turret.png",
    "honor-fountain": "/images/map/pins/honor-fountain.png",
    "vision-wisp": "/images/map/pins/vision-wisp.png",
};

const DETAIL_ICON_BY_ID: Record<string, string> = {
    "honor-outer-top": "/images/map/pins/turret-shield.png",
    "honor-inner-mid": "/images/map/pins/turret.png",
    "honor-base-turret": "/images/map/pins/turret.png",
    "honor-base-crystal": "/images/map/pins/base-crystal.png",
    "honor-outer-bot": "/images/map/pins/turret-shield.png",
    "honor-fountain": "/images/map/pins/honor-fountain.png",
};

const HONOR_HALO_IDS = new Set([
    "honor-outer-top",
    "honor-inner-mid",
    "honor-base-turret",
    "honor-outer-bot",
]);

const DETAIL_BANNER_BY_ID: Record<string, string> = {
    "gold-lane": "/images/map/details/gold-lane.jpg",
    "exp-lane": "/images/map/details/exp-lane.jpg",
    "mid-lane": "/images/map/details/mid-lane.jpg",
    "jungle-role": "/images/map/details/jungle-role.jpg",
    "roam-role": "/images/map/details/roam-role.jpg",
    "lord-pit": "/images/map/details/lord-pit.jpg",
    "turtle-pit": "/images/map/details/turtle-pit.jpg",
    "purple-buff": "/images/map/details/purple-buff.jpg",
    "orange-buff": "/images/map/details/orange-buff.jpg",
    lithowanderer: "/images/map/details/lithowanderer.jpg",
    "gold-crab": "/images/map/details/gold-crab.jpg",
    "horned-lizard": "/images/map/details/horned-lizard.jpg",
    "fire-beetle": "/images/map/details/fire-beetle.jpg",
    "lava-golem": "/images/map/details/lava-golem.jpg",
    "honor-outer-top": "/images/map/details/outer-turret.jpg",
    "honor-inner-mid": "/images/map/details/inner-turret.jpg",
    "honor-base-turret": "/images/map/details/base-turret.jpg",
    "honor-base-crystal": "/images/map/details/base-crystal.jpg",
    "honor-outer-bot": "/images/map/details/outer-turret.jpg",
    "honor-fountain": "/images/map/details/fountain.jpg",
};

const ANNUAL_MAP_IMG_BY_ID: Record<AnnualMapEffect["id"], string> = {
    "golden-turret": "/images/map/annual/golden-turret.jpg",
    "healing-turtle": "/images/map/annual/healing-turtle.jpg",
    "flying-cloud": "/images/map/annual/flying-cloud.jpg",
    "revealing-wisp": "/images/map/annual/revealing-wisp.jpg",
};

const ANNUAL_EMBLEM_BY_ID: Record<AnnualMapEffect["id"], string> = {
    "golden-turret": "/images/map/pins/annual-golden-turret.png",
    "healing-turtle": "/images/map/pins/annual-healing-turtle.png",
    "flying-cloud": "/images/map/pins/annual-flying-cloud.png",
    "revealing-wisp": "/images/map/pins/vision-wisp.png",
};

const ANNUAL_BANNER_BY_ID: Record<AnnualMapEffect["id"], string> = {
    "golden-turret": "/images/map/details/golden-turret.jpg",
    "healing-turtle": "/images/map/details/turtle-pit.jpg",
    "flying-cloud": "/images/map/details/flying-cloud-detail.jpg",
    "revealing-wisp": "/images/map/details/roam-role.jpg",
};

function getCategoryLabel(node: MapNode): string {
    if (node.id === "gold-lane") return "Gold Lane";
    if (node.id === "exp-lane") return "EXP Lane";
    if (node.id === "mid-lane") return "Mid Lane";
    if (node.id === "jungle-role") return "Jungle";
    if (node.id === "roam-role") return "Roam";
    if (node.id === "purple-buff") return "Buff Ungu";
    if (node.id === "orange-buff") return "Buff Oranye";
    if (node.id.startsWith("honor-")) return "Medan Tempur Mythical Honor";
    if (node.category === "objective") return "Objektif";
    if (node.category === "river") return "Sungai";
    if (node.category === "camp") return "Creep Hutan";
    return "Medan Tempur";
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
    if (mode === "honor") return "honor-outer-top";
    return "turtle-pit";
}

function FormattedParagraph({ text }: { text: string }) {
    const match = text.match(
        /^([A-Za-z][A-Za-z0-9'/\s&-]{2,32}:)\s+([\s\S]+)$/
    );
    if (!match) {
        return (
            <p className="text-[12.5px] text-ink-primary/90 leading-relaxed">
                {text}
            </p>
        );
    }
    return (
        <p className="text-[12.5px] text-ink-primary/90 leading-relaxed">
            <span className="font-semibold text-white">{match[1]}</span>{" "}
            {match[2]}
        </p>
    );
}

function NodeRealIcon({
    node,
    variant = "pin",
    className,
}: {
    node: MapNode;
    variant?: "pin" | "detail";
    className?: string;
}) {
    const [failed, setFailed] = useState(false);
    const laneRole = LANE_ROLE_BY_NODE[node.id];

    if (laneRole) {
        return <LaneIcon role={laneRole} className={cn("h-full w-full p-0.5", className)} />;
    }

    const src =
        (variant === "detail" ? DETAIL_ICON_BY_ID[node.id] : undefined) ??
        OFFICIAL_PIN_BY_ID[node.id] ??
        "/images/map/pins/turtle-pit.png";

    if (!failed) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={src}
                alt=""
                aria-hidden="true"
                draggable={false}
                onError={() => setFailed(true)}
                className={cn("h-full w-full rounded-full object-cover select-none", className)}
            />
        );
    }

    return (
        <span aria-hidden="true" className="text-[10px] font-bold text-role-gold">
            {(node.shortLabel ?? node.name).slice(0, 2).toUpperCase()}
        </span>
    );
}

export function InteractiveMap() {
    const [activeMode, setActiveMode] = useState<MapMode>("creep");
    const [creepFilter, setCreepFilter] = useState<CreepFilterKey>("all");
    const [selectedId, setSelectedId] = useState<string>("turtle-pit");
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [bottomTray, setBottomTray] = useState<BottomTrayKey>("event");
    const [activeTimeIdx, setActiveTimeIdx] = useState<number>(0);
    const [activeAnnualId, setActiveAnnualId] = useState<AnnualMapEffect["id"] | null>(null);
    const [showAdjustments, setShowAdjustments] = useState<boolean>(false);
    const [detailTab, setDetailTab] = useState<DossierTabKey>("detail");
    const stripRef = useRef<HTMLDivElement | null>(null);
    const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
    const [canScrollRight, setCanScrollRight] = useState<boolean>(false);

    const syncStripCue = useCallback(() => {
        const el = stripRef.current;
        if (!el) {
            setCanScrollLeft(false);
            setCanScrollRight(false);
            return;
        }
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    }, []);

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

    const activeDetail = MAP_NODE_DETAILS[activeNode.id];

    const hoveredNode = useMemo(
        () => (hoveredId ? visibleNodes.find((n) => n.id === hoveredId) ?? null : null),
        [hoveredId, visibleNodes]
    );

    const activeTimeline = MATCH_TIMELINE[activeTimeIdx] ?? MATCH_TIMELINE[0];
    const highlightedIds = useMemo(
        () => new Set(activeTimeline.focusIds),
        [activeTimeline]
    );
    const activeAnnual = useMemo(
        () => ANNUAL_MAP_CHANGES.find((e) => e.id === activeAnnualId) ?? null,
        [activeAnnualId]
    );

    const eventAnchorNode = useMemo(() => {
        if (bottomTray !== "event" || activeAnnualId) return null;
        const primaryId = activeTimeline.focusIds[0];
        return visibleNodes.find((n) => n.id === primaryId) ?? null;
    }, [bottomTray, activeAnnualId, activeTimeline, visibleNodes]);

    const currentMapSrc = activeAnnualId
        ? ANNUAL_MAP_IMG_BY_ID[activeAnnualId]
        : "/images/map/sanctum-base.jpg";

    const showPins = !activeAnnualId;
    const activeDetailBanner = DETAIL_BANNER_BY_ID[activeNode.id];
    const hasStatGrowth = Boolean(
        activeDetail?.stats?.some((s) => s.growth && s.growth !== "-" && s.growth !== "0")
    );
    const hasExtraTab = Boolean(
        (activeDetail?.skills && activeDetail.skills.length > 0) || activeDetail?.lore
    );

    const selectNode = (id: string) => {
        setSelectedId(id);
        setDetailTab("detail");
    };

    useEffect(() => {
        if (!showAdjustments) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setShowAdjustments(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [showAdjustments]);

    useEffect(() => {
        const el = stripRef.current;
        if (!el) return;
        const ro = new ResizeObserver(syncStripCue);
        ro.observe(el);
        const raf = window.requestAnimationFrame(syncStripCue);
        return () => {
            window.cancelAnimationFrame(raf);
            ro.disconnect();
        };
    }, [syncStripCue, activeMode, creepFilter, activeAnnualId]);

    const handleModeChange = (nextMode: MapMode) => {
        if (nextMode === activeMode && !activeAnnualId) return;
        setActiveMode(nextMode);
        setActiveAnnualId(null);
        setBottomTray("event");
        setHoveredId(null);
        setCreepFilter("all");
        selectNode(getDefaultNodeForMode(nextMode));
    };

    const handleTraySwitch = (tray: BottomTrayKey) => {
        setBottomTray(tray);
        if (tray === "annual" && !activeAnnualId) {
            setActiveAnnualId("golden-turret");
        }
        if (tray === "event") {
            setActiveAnnualId(null);
        }
    };

    const handleTimelineSelect = (idx: number) => {
        setActiveTimeIdx(idx);
        setActiveAnnualId(null);
        setBottomTray("event");
        const step = MATCH_TIMELINE[idx];
        const matched = step?.focusIds.find((id) =>
            visibleNodes.some((n) => n.id === id)
        );
        if (matched) {
            selectNode(matched);
        }
    };

    const jumpToNode = (nodeId: string) => {
        const nextMode = getPreferredModeForNode(nodeId);
        setActiveMode(nextMode);
        setActiveAnnualId(null);
        setCreepFilter("all");
        selectNode(nodeId);
        setHoveredId(null);
    };

    return (
        <div className="space-y-4">
            {/* Top Bar */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                    <div
                        role="tablist"
                        aria-label="Mode peta Sanctum Island"
                        className="inline-flex w-full sm:w-auto items-center rounded-lg border border-white/10 bg-surface-1 p-1 overflow-x-auto no-scrollbar"
                    >
                        {MODE_TABS.map((tab) => {
                            const active = activeMode === tab.id && !activeAnnualId;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => handleModeChange(tab.id)}
                                    className={cn(
                                        "relative flex-1 sm:flex-initial px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold whitespace-nowrap rounded-md transition-colors shrink-0",
                                        active ? "text-[#090b10]" : "text-ink-muted hover:text-white"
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
                                </button>
                            );
                        })}
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowAdjustments(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-surface-1 px-3 py-2 text-xs font-medium text-ink-secondary hover:border-white/20 hover:text-white transition-colors"
                    >
                        <HelpCircle className="h-3.5 w-3.5 text-role-gold" aria-hidden="true" />
                        <span>Penyesuaian Medan Tempur</span>
                    </button>
                </div>

                {activeMode === "creep" && !activeAnnualId && (
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg border border-white/10 bg-surface-1 p-1">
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
                                            if (firstMatch) selectNode(firstMatch.id);
                                        }}
                                        className={cn(
                                            "rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors shrink-0",
                                            active
                                                ? "bg-surface-3 text-white"
                                                : "text-ink-muted hover:bg-white/5 hover:text-white"
                                        )}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Sanctum Island Map + Quick Selector Strip + Event / Annual Bar */}
                <div className="min-w-0 lg:col-span-8">
                    <div className="overflow-hidden rounded-lg border border-white/10 bg-surface-1">
                        <div className="relative w-full aspect-1600/1104 overflow-hidden bg-[#0b1320]">
                            <AnimatePresence mode="sync">
                                <motion.img
                                    key={currentMapSrc}
                                    src={currentMapSrc}
                                    alt={
                                        activeAnnual
                                            ? `Peta ${activeAnnual.title} Mobile Legends`
                                            : "Peta Sanctum Island Mobile Legends"
                                    }
                                    initial={{ opacity: 0.45 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0.45 }}
                                    transition={{ duration: 0.18 }}
                                    className="absolute inset-0 h-full w-full object-cover select-none"
                                    draggable={false}
                                />
                            </AnimatePresence>

                            {showPins &&
                                visibleNodes.map((node) => {
                                    const isSelected = activeNode.id === node.id;
                                    const isTimeHighlight =
                                        bottomTray === "event" && highlightedIds.has(node.id);
                                    const isLaneMode = activeMode === "laning";
                                    const isHonorMode = activeMode === "honor";
                                    const hasHonorHalo = isHonorMode && HONOR_HALO_IDS.has(node.id);
                                    const alignLeft =
                                        node.id === "gold-lane" ||
                                        node.id === "roam-role" ||
                                        node.id === "jungle-role" ||
                                        node.x > 66;

                                    return (
                                        <button
                                            key={node.id}
                                            type="button"
                                            aria-pressed={isSelected}
                                            onClick={() => selectNode(node.id)}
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
                                                "group absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                                                isLaneMode
                                                    ? "h-6.5 w-6.5 xs:h-7 xs:w-7 sm:h-9 sm:w-9 rounded-md border bg-[#0c111b]/92 p-1"
                                                    : isHonorMode
                                                        ? "h-5 w-5 xs:h-6 xs:w-6 sm:h-7.5 sm:w-7.5 rounded-full"
                                                        : "h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-7 lg:w-7 xl:h-9 xl:w-9 rounded-full border bg-[#0c111b]/92 overflow-hidden p-0.5",
                                                isHonorMode
                                                    ? isSelected
                                                        ? "z-30 scale-105 sm:scale-115 ring-2 ring-[#9ff2d2]"
                                                        : "z-20 hover:z-25 hover:scale-110"
                                                    : isSelected
                                                        ? "z-30 scale-105 sm:scale-115 border-role-gold ring-2 ring-role-gold/70"
                                                        : isTimeHighlight
                                                            ? "z-20 scale-106 border-role-gold/80"
                                                            : "z-10 border-white/30 hover:z-25 hover:scale-110 hover:border-role-gold/80"
                                            )}
                                        >
                                            {hasHonorHalo && (
                                                <span
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute -inset-2 sm:-inset-2.5 rounded-full border border-[#a8f5d8]/55 bg-[#7ae8bf]/12"
                                                />
                                            )}

                                            <NodeRealIcon node={node} variant="pin" />

                                            {isLaneMode && (
                                                <span
                                                    aria-hidden="true"
                                                    className={cn(
                                                        "pointer-events-none hidden md:flex flex-col justify-center absolute top-1/2 -translate-y-1/2 rounded border border-white/14 bg-[#0b1019]/92 px-2.5 py-1 shadow-md whitespace-nowrap",
                                                        alignLeft
                                                            ? "right-full mr-2 text-right"
                                                            : "left-full ml-2 text-left"
                                                    )}
                                                >
                                                    <span className="text-xs font-semibold text-white leading-tight">
                                                        {node.shortLabel ?? node.name}
                                                    </span>
                                                    {node.recommendedClasses && (
                                                        <span className="text-[10px] text-ink-secondary leading-tight">
                                                            {node.recommendedClasses}
                                                        </span>
                                                    )}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}

                            <AnimatePresence>
                                {showPins && eventAnchorNode && activeMode === "creep" && (
                                    <motion.div
                                        key={`event-callout-${activeTimeline.time}`}
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.16 }}
                                        style={{
                                            left: `${Math.min(Math.max(eventAnchorNode.x, 22), 76)}%`,
                                            top: `${Math.max(eventAnchorNode.y - 9, 14)}%`,
                                        }}
                                        className="pointer-events-none hidden sm:flex absolute z-35 -translate-x-1/2 -translate-y-full items-center gap-2 rounded border border-role-gold/45 bg-[#121620]/94 px-2.5 py-1.5 shadow-xl"
                                    >
                                        <span className="h-5 w-5 shrink-0 flex items-center justify-center rounded-full overflow-hidden">
                                            <NodeRealIcon node={eventAnchorNode} variant="detail" />
                                        </span>
                                        <span className="text-xs font-medium text-ink-primary whitespace-nowrap">
                                            {activeTimeline.title}
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <AnimatePresence>
                                {showPins && hoveredNode && activeMode !== "laning" && (
                                    <motion.div
                                        key={hoveredNode.id}
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 2 }}
                                        transition={{ duration: 0.12 }}
                                        style={{
                                            left: `${Math.min(Math.max(hoveredNode.x, 18), 82)}%`,
                                            top: `${hoveredNode.y < 36 ? hoveredNode.y + 8 : hoveredNode.y - 8}%`,
                                        }}
                                        className={cn(
                                            "pointer-events-none hidden lg:block absolute z-40 w-max max-w-52 -translate-x-1/2 rounded border border-white/14 bg-[#0d111a]/95 px-2.5 py-1.5 shadow-lg",
                                            hoveredNode.y < 36 ? "translate-y-0" : "-translate-y-full"
                                        )}
                                        aria-hidden="true"
                                    >
                                        <p className="text-xs font-semibold text-white leading-tight">
                                            {hoveredNode.name}
                                        </p>
                                        <p className="mt-0.5 text-[11px] font-mono text-role-gold tabular-nums">
                                            {hoveredNode.spawnTime}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Horizontal Quick Selector Strip — menjaga tinggi panel kanan tetap sejajar peta */}
                        {!activeAnnual && (
                            <div className="relative border-t border-white/8 bg-surface-0/75 px-3 py-2">
                                {canScrollLeft && (
                                    <button
                                        type="button"
                                        aria-label="Geser daftar titik peta ke kiri"
                                        onClick={() =>
                                            stripRef.current?.scrollBy({ left: -180, behavior: "smooth" })
                                        }
                                        className="absolute left-0 inset-y-0 z-10 flex items-center bg-linear-to-r from-surface-0 via-surface-0/95 to-transparent pr-6 pl-2 text-ink-secondary hover:text-role-gold transition-colors"
                                    >
                                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                )}
                                <div
                                    ref={stripRef}
                                    onScroll={syncStripCue}
                                    className={cn(
                                        "flex items-center gap-1.5 overflow-x-auto no-scrollbar transition-[padding]",
                                        canScrollLeft && "pl-7",
                                        canScrollRight && "pr-7"
                                    )}
                                >
                                    {visibleNodes.map((node) => {
                                        const selected = node.id === activeNode.id;
                                        return (
                                            <button
                                                key={node.id}
                                                type="button"
                                                aria-pressed={selected}
                                                onClick={() => selectNode(node.id)}
                                                className={cn(
                                                    "inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors shrink-0 border",
                                                    selected
                                                        ? "border-role-gold/60 bg-role-gold/12 text-role-gold font-semibold"
                                                        : "border-white/6 bg-surface-1/70 text-ink-secondary hover:border-white/15 hover:text-white"
                                                )}
                                            >
                                                <span className="h-4 w-4 shrink-0 flex items-center justify-center rounded-full overflow-hidden">
                                                    <NodeRealIcon node={node} variant="pin" />
                                                </span>
                                                <span>{node.shortLabel ?? node.name}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                                {canScrollRight && (
                                    <button
                                        type="button"
                                        aria-label="Geser daftar titik peta ke kanan"
                                        onClick={() =>
                                            stripRef.current?.scrollBy({ left: 180, behavior: "smooth" })
                                        }
                                        className="absolute right-0 inset-y-0 flex items-center bg-linear-to-l from-surface-0 via-surface-0/95 to-transparent pl-6 pr-2 text-ink-secondary hover:text-role-gold transition-colors"
                                    >
                                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Integrated Bottom Bar: Event <-> Perubahan Map Tahunan */}
                        <div className="border-t border-white/8 bg-surface-1">
                            <div className="flex items-center justify-between gap-2 border-b border-white/8 px-3 py-2">
                                <div className="inline-flex items-center gap-1 rounded bg-surface-0 p-0.5 border border-white/8">
                                    <button
                                        type="button"
                                        onClick={() => handleTraySwitch("event")}
                                        className={cn(
                                            "rounded px-3 py-1 text-xs font-semibold transition-colors",
                                            bottomTray === "event"
                                                ? "bg-surface-3 text-white"
                                                : "text-ink-muted hover:text-white"
                                        )}
                                    >
                                        Event
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleTraySwitch("annual")}
                                        className={cn(
                                            "rounded px-3 py-1 text-xs font-semibold transition-colors",
                                            bottomTray === "annual"
                                                ? "bg-surface-3 text-white"
                                                : "text-ink-muted hover:text-white"
                                        )}
                                    >
                                        Perubahan Map Tahunan
                                    </button>
                                </div>

                                {activeAnnual && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setActiveAnnualId(null);
                                            setBottomTray("event");
                                        }}
                                        className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-ink-secondary hover:bg-white/6 hover:text-white transition-colors"
                                    >
                                        <span>Kembali ke Peta Dasar</span>
                                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                )}
                            </div>

                            {bottomTray === "event" ? (
                                <div>
                                    <div className="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-5 divide-x divide-white/8">
                                        {MATCH_TIMELINE.map((step, idx) => {
                                            const active = activeTimeIdx === idx;
                                            return (
                                                <button
                                                    key={step.time}
                                                    type="button"
                                                    aria-pressed={active}
                                                    onClick={() => handleTimelineSelect(idx)}
                                                    className={cn(
                                                        "relative min-w-32 sm:min-w-0 px-3 py-2.5 text-left transition-colors shrink-0 sm:shrink",
                                                        active
                                                            ? "bg-surface-2 text-white"
                                                            : "hover:bg-white/4 text-ink-secondary"
                                                    )}
                                                >
                                                    {active && (
                                                        <span
                                                            className="absolute inset-x-0 top-0 h-0.5 bg-role-gold"
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                    <p className="text-[10px] font-medium text-ink-muted">
                                                        {step.phase === "Endgame" ? "Late Game" : `${step.phase} Game`}
                                                    </p>
                                                    <p
                                                        className={cn(
                                                            "mt-0.5 text-sm font-bold font-mono tabular-nums",
                                                            active ? "text-role-gold" : "text-white"
                                                        )}
                                                    >
                                                        {step.time}
                                                    </p>
                                                    <p className="mt-0.5 text-[11px] font-medium text-ink-primary/90 truncate">
                                                        {step.shortTitle}
                                                    </p>
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-white/8 bg-surface-0 px-4 py-3">
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-white">
                                                {activeTimeline.title}
                                            </p>
                                            <p className="mt-0.5 text-xs text-ink-secondary leading-relaxed">
                                                {activeTimeline.detail}
                                            </p>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                            {activeTimeline.focusIds.map((id) => {
                                                const target = MAP_NODES.find((n) => n.id === id);
                                                if (!target) return null;
                                                return (
                                                    <button
                                                        key={id}
                                                        type="button"
                                                        onClick={() => jumpToNode(id)}
                                                        className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-surface-1 px-2.5 py-1 text-xs font-medium text-ink-primary hover:border-role-gold/50 hover:text-white transition-colors"
                                                    >
                                                        <span className="h-4 w-4 shrink-0 flex items-center justify-center rounded-full overflow-hidden">
                                                            <NodeRealIcon node={target} variant="detail" />
                                                        </span>
                                                        <span>{target.shortLabel ?? target.name}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-3">
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                        {ANNUAL_MAP_CHANGES.map((item) => {
                                            const active = activeAnnualId === item.id;
                                            return (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    aria-pressed={active}
                                                    onClick={() => setActiveAnnualId(item.id)}
                                                    className={cn(
                                                        "group relative overflow-hidden rounded-md border-2 text-left transition-all",
                                                        active
                                                            ? "border-role-gold"
                                                            : "border-white/10 hover:border-white/30"
                                                    )}
                                                >
                                                    <div className="relative aspect-1600/1104 w-full overflow-hidden bg-surface-0">
                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                        <img
                                                            src={ANNUAL_MAP_IMG_BY_ID[item.id]}
                                                            alt={item.title}
                                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                            draggable={false}
                                                        />
                                                        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/55 to-transparent px-2.5 pb-1.5 pt-6 flex items-center gap-1.5">
                                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                                            <img
                                                                src={ANNUAL_EMBLEM_BY_ID[item.id]}
                                                                alt=""
                                                                aria-hidden="true"
                                                                className="h-4 w-4 shrink-0 rounded-full object-contain"
                                                            />
                                                            <p
                                                                className={cn(
                                                                    "text-xs font-semibold leading-tight truncate",
                                                                    active ? "text-role-gold" : "text-white"
                                                                )}
                                                            >
                                                                {item.title}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Clean Tactical Dossier (Flat Hairlines, 3-Col Stat Table, Internal Tabs) */}
                <div className="min-w-0 space-y-3 lg:col-span-4 lg:sticky lg:top-4">
                    <AnimatePresence mode="wait">
                        {activeAnnual ? (
                            <motion.article
                                key={`annual-${activeAnnual.id}`}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -3 }}
                                transition={{ duration: 0.14 }}
                                className="overflow-hidden rounded-lg border border-white/10 bg-surface-1 divide-y divide-white/8"
                            >
                                <div className="relative aspect-2/1 w-full overflow-hidden bg-surface-0">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={ANNUAL_BANNER_BY_ID[activeAnnual.id]}
                                        alt={activeAnnual.title}
                                        className="h-full w-full object-cover select-none"
                                        draggable={false}
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0d1016] via-[#0d1016]/70 to-transparent px-4 pb-3 pt-10 flex items-center gap-3">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-role-gold/50 bg-[#0b1019]/90 p-0.5 overflow-hidden">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={ANNUAL_EMBLEM_BY_ID[activeAnnual.id]}
                                                alt=""
                                                className="h-full w-full object-contain"
                                            />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-[10px] font-semibold uppercase tracking-widest text-role-gold">
                                                Perubahan Map Tahunan
                                            </p>
                                            <h2 className="text-lg font-bold text-white leading-tight">
                                                {activeAnnual.title}
                                            </h2>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-4 py-3.5 space-y-3">
                                    <p className="text-[12.5px] text-ink-primary/90 leading-relaxed">
                                        {activeAnnual.summary}
                                    </p>
                                    <ul className="space-y-1.5 text-xs text-ink-secondary leading-relaxed list-disc pl-4 marker:text-role-gold/80">
                                        {activeAnnual.keyFacts.map((fact) => (
                                            <li key={fact}>{fact}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-surface-0/45 px-4 py-3 space-y-1">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-role-gold">
                                        Catatan Taktis
                                    </p>
                                    <p className="text-xs text-ink-primary/90 leading-relaxed">
                                        {activeAnnual.tip}
                                    </p>
                                </div>
                            </motion.article>
                        ) : (
                            <motion.article
                                key={activeNode.id}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -3 }}
                                transition={{ duration: 0.14 }}
                                className="overflow-hidden rounded-lg border border-white/10 bg-surface-1 divide-y divide-white/8"
                            >
                                {activeDetailBanner && (
                                    <div className="relative aspect-2/1 w-full overflow-hidden bg-surface-0">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={activeDetailBanner}
                                            alt={activeNode.name}
                                            className="h-full w-full object-cover select-none"
                                            draggable={false}
                                        />
                                        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0d1016] via-[#0d1016]/72 to-transparent px-4 pb-3 pt-10 flex items-center gap-3">
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-role-gold/50 bg-[#0b1019]/90 p-0.5 overflow-hidden">
                                                <NodeRealIcon node={activeNode} variant="detail" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-[10px] font-semibold uppercase tracking-widest text-role-gold">
                                                    {getCategoryLabel(activeNode)}
                                                </p>
                                                <h2 className="text-lg font-bold text-white leading-tight truncate">
                                                    {activeNode.name}
                                                </h2>
                                                {(activeNode.recommendedClasses || activeNode.alias) && (
                                                    <p className="text-[11px] text-ink-secondary leading-tight truncate">
                                                        {activeNode.recommendedClasses ?? activeNode.alias}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Flat 2-Col Timing / Range Strip */}
                                <div className="grid grid-cols-2 divide-x divide-white/8 bg-surface-0/50">
                                    <div className="px-4 py-2.5">
                                        <p className="text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                                            {activeDetail?.metaPrimaryLabel ?? "Spawn"}
                                        </p>
                                        <p className="mt-0.5 text-xs font-semibold text-white font-mono tabular-nums">
                                            {activeDetail?.metaPrimaryValue ?? activeNode.spawnTime}
                                        </p>
                                    </div>
                                    <div className="px-4 py-2.5">
                                        <p className="text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                                            {activeDetail?.metaSecondaryLabel ?? "Respawn"}
                                        </p>
                                        <p className="mt-0.5 text-xs font-semibold text-white font-mono tabular-nums">
                                            {activeDetail?.metaSecondaryValue ?? activeNode.respawnTime}
                                        </p>
                                    </div>
                                </div>

                                {/* Internal Dossier Tabs */}
                                {hasExtraTab && (
                                    <div
                                        role="tablist"
                                        aria-label="Tab detail objek peta"
                                        className="grid grid-cols-2 bg-surface-0/30"
                                    >
                                        <button
                                            type="button"
                                            role="tab"
                                            aria-selected={detailTab === "detail"}
                                            onClick={() => setDetailTab("detail")}
                                            className={cn(
                                                "relative py-2.5 text-xs font-semibold transition-colors",
                                                detailTab === "detail"
                                                    ? "text-role-gold"
                                                    : "text-ink-muted hover:text-white"
                                            )}
                                        >
                                            Detail &amp; Stat
                                            {detailTab === "detail" && (
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute inset-x-0 bottom-0 h-0.5 bg-role-gold"
                                                />
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            role="tab"
                                            aria-selected={detailTab === "extra"}
                                            onClick={() => setDetailTab("extra")}
                                            className={cn(
                                                "relative py-2.5 text-xs font-semibold transition-colors border-l border-white/8",
                                                detailTab === "extra"
                                                    ? "text-role-gold"
                                                    : "text-ink-muted hover:text-white"
                                            )}
                                        >
                                            Skill &amp; Kisah
                                            {detailTab === "extra" && (
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute inset-x-0 bottom-0 h-0.5 bg-role-gold"
                                                />
                                            )}
                                        </button>
                                    </div>
                                )}

                                {detailTab === "detail" || !hasExtraTab ? (
                                    <div className="divide-y divide-white/8 lg:max-h-120 lg:overflow-y-auto custom-scrollbar">
                                        {activeDetail?.honorChange && (
                                            <div className="bg-emerald-500/5 px-4 py-3 space-y-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                                                        {activeDetail.honorChange.label}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold font-mono tabular-nums">
                                                        <span className="text-ink-muted line-through decoration-white/30">
                                                            {activeDetail.honorChange.before}
                                                        </span>
                                                        <ArrowRight className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                                                        <span className="text-emerald-300">
                                                            {activeDetail.honorChange.after}
                                                        </span>
                                                    </span>
                                                </div>
                                                <p className="text-xs text-ink-primary/90 leading-relaxed">
                                                    {activeDetail.honorChange.description}
                                                </p>
                                            </div>
                                        )}

                                        {/* 3-Column Official Stat Table */}
                                        {activeDetail?.stats && activeDetail.stats.length > 0 && (
                                            <div className="px-4 py-3">
                                                <table className="w-full border-collapse text-left">
                                                    <thead>
                                                        <tr className="border-b border-white/8 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                                            <th className="pb-1.5 font-semibold">Atribut</th>
                                                            <th className="pb-1.5 text-right font-semibold">Awal</th>
                                                            {hasStatGrowth && (
                                                                <>
                                                                    <th className="pb-1.5 text-right font-semibold">+/Mnt</th>
                                                                    <th className="pb-1.5 text-right font-semibold">Maks</th>
                                                                </>
                                                            )}
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-white/6 text-xs">
                                                        {activeDetail.stats.map((st) => (
                                                            <tr key={st.key}>
                                                                <td className="py-1.5 font-medium text-ink-secondary">
                                                                    {st.label}
                                                                </td>
                                                                <td className="py-1.5 text-right font-mono font-semibold text-white tabular-nums">
                                                                    {st.base}
                                                                </td>
                                                                {hasStatGrowth && (
                                                                    <>
                                                                        <td className="py-1.5 text-right font-mono text-ink-secondary tabular-nums">
                                                                            {st.growth && st.growth !== "-" && st.growth !== "0"
                                                                                ? `+${st.growth}`
                                                                                : "—"}
                                                                        </td>
                                                                        <td className="py-1.5 text-right font-mono text-ink-muted tabular-nums">
                                                                            {st.max && st.max !== "-" && st.max !== "0"
                                                                                ? st.max
                                                                                : "—"}
                                                                        </td>
                                                                    </>
                                                                )}
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}

                                        {activeDetail?.sections && activeDetail.sections.length > 0 ? (
                                            activeDetail.sections.map((sec) => (
                                                <div key={sec.heading} className="px-4 py-3 space-y-1.5">
                                                    <p
                                                        className={cn(
                                                            "text-[10px] font-bold uppercase tracking-widest",
                                                            sec.kind === "reward"
                                                                ? "text-role-gold"
                                                                : "text-ink-muted"
                                                        )}
                                                    >
                                                        {sec.heading}
                                                    </p>
                                                    <div className="space-y-1.5">
                                                        {sec.paragraphs.map((p, idx) => (
                                                            <FormattedParagraph key={idx} text={p} />
                                                        ))}
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="px-4 py-3 space-y-1">
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted">
                                                    Detail
                                                </p>
                                                <p className="text-[12.5px] text-ink-primary/90 leading-relaxed">
                                                    {activeNode.effect}
                                                </p>
                                            </div>
                                        )}

                                        {activeDetail?.note && (
                                            <div className="px-4 py-2.5 text-[11px] text-ink-muted leading-relaxed">
                                                {activeDetail.note}
                                            </div>
                                        )}

                                        <div className="bg-surface-0/45 px-4 py-3 space-y-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-role-gold">
                                                Catatan Rotasi
                                            </p>
                                            <p className="text-xs text-ink-primary/90 leading-relaxed">
                                                {activeNode.proTip}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-white/8 lg:max-h-120 lg:overflow-y-auto custom-scrollbar">
                                        {activeDetail?.skills && activeDetail.skills.length > 0 && (
                                            <div className="px-4 py-3 space-y-2.5">
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-role-gold">
                                                    Efek &amp; Skill Khusus
                                                </p>
                                                <div className="space-y-2.5">
                                                    {activeDetail.skills.map((sk) => (
                                                        <div key={sk.name} className="space-y-0.5">
                                                            <p className="text-xs font-semibold text-white">
                                                                {sk.name}
                                                            </p>
                                                            <p className="text-xs text-ink-secondary leading-relaxed">
                                                                {sk.description}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {activeDetail?.lore && (
                                            <div className="px-4 py-3 space-y-1.5">
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted">
                                                    Arsip Sanctum Island
                                                </p>
                                                <p className="text-xs text-ink-secondary leading-relaxed">
                                                    {activeDetail.lore}
                                                </p>
                                            </div>
                                        )}

                                        <div className="bg-surface-0/45 px-4 py-3 space-y-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-role-gold">
                                                Catatan Rotasi
                                            </p>
                                            <p className="text-xs text-ink-primary/90 leading-relaxed">
                                                {activeNode.proTip}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </motion.article>
                        )}
                    </AnimatePresence>

                    {activeMode === "honor" && !activeAnnual && (
                        <section className="overflow-hidden rounded-lg border border-white/10 bg-surface-1 divide-y divide-white/8">
                            <div className="bg-surface-0/50 px-4 py-2.5">
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-ink-secondary">
                                    Penyesuaian Hero &amp; Ekonomi Honor+
                                </h3>
                            </div>
                            {MYTHICAL_HONOR_ADJUSTMENTS.map((adj) => (
                                <div key={adj.id} className="px-4 py-3 space-y-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        {adj.heroSlug ? (
                                            <Link
                                                href={`/heroes/${adj.heroSlug}`}
                                                className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-role-gold transition-colors"
                                            >
                                                <span>{adj.title}</span>
                                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                            </Link>
                                        ) : (
                                            <span className="text-xs font-semibold text-white">
                                                {adj.title}
                                            </span>
                                        )}
                                        <span className="text-[10px] font-mono text-ink-muted shrink-0">
                                            {adj.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-ink-secondary leading-relaxed">
                                        {adj.detail}
                                    </p>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>

            {/* Modal: Penyesuaian Medan Tempur */}
            <AnimatePresence>
                {showAdjustments && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowAdjustments(false)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: 6 }}
                            transition={{ duration: 0.16 }}
                            onClick={(e) => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-label="Penyesuaian Medan Tempur"
                            className="w-full max-w-2xl max-h-[82dvh] flex flex-col overflow-hidden rounded-lg border border-white/14 bg-[#0f1522] shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                                <h2 className="text-base font-bold text-[#f0d084]">
                                    Penyesuaian Medan Tempur
                                </h2>
                                <button
                                    type="button"
                                    aria-label="Tutup"
                                    onClick={() => setShowAdjustments(false)}
                                    className="rounded p-1 text-ink-secondary hover:bg-white/8 hover:text-white transition-colors"
                                >
                                    <X className="h-4 w-4" aria-hidden="true" />
                                </button>
                            </div>

                            <div className="overflow-y-auto custom-scrollbar p-5 space-y-4">
                                {BATTLEFIELD_ADJUSTMENTS.map((sec) => (
                                    <div key={sec.id} className="space-y-1">
                                        <h3 className="text-sm font-bold text-[#f0d084]">
                                            {sec.heading}
                                        </h3>
                                        {sec.body.map((line, i) => (
                                            <p
                                                key={i}
                                                className="text-xs sm:text-[13px] text-ink-primary/90 leading-relaxed"
                                            >
                                                {line}
                                            </p>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
