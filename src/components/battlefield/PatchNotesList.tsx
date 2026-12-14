"use client";

import { useMemo, useState } from "react";
import { PATCH_ADJUSTMENTS } from "@/data/patches";
import { cn } from "@/lib/utils";
import { PatchAdjustment } from "@/types/mlbb";

const CATEGORY_STYLE: Record<
    PatchAdjustment["category"],
    { label: string; rail: string; badge: string }
> = {
    battlefield: {
        label: "Battlefield",
        rail: "border-l-role-mid",
        badge: "border-role-mid/40 bg-role-mid/12 text-role-mid",
    },
    "hero-buff": {
        label: "Revamp & Buff",
        rail: "border-l-emerald-400",
        badge: "border-emerald-400/40 bg-emerald-500/12 text-emerald-300",
    },
    "hero-nerf": {
        label: "Nerf & Balance",
        rail: "border-l-rose-400",
        badge: "border-rose-400/40 bg-rose-500/12 text-rose-300",
    },
    item: {
        label: "Item Equipment",
        rail: "border-l-role-gold",
        badge: "border-role-gold/40 bg-role-gold/15 text-role-gold",
    },
    emblem: {
        label: "Emblem & Spell",
        rail: "border-l-role-jungle",
        badge: "border-role-jungle/40 bg-role-jungle/15 text-role-jungle",
    },
};

const IMPACT_STYLE: Record<PatchAdjustment["impact"], string> = {
    High: "text-rose-400",
    Medium: "text-role-gold",
    Low: "text-[#848e9f]",
};

const FILTER_OPTIONS: (PatchAdjustment["category"] | "all")[] = [
    "all",
    "hero-buff",
    "hero-nerf",
    "battlefield",
    "item",
    "emblem",
];

export function PatchNotesList() {
    const [filter, setFilter] = useState<PatchAdjustment["category"] | "all">(
        "all"
    );

    const visiblePatches = useMemo(
        () =>
            filter === "all"
                ? PATCH_ADJUSTMENTS
                : PATCH_ADJUSTMENTS.filter((p) => p.category === filter),
        [filter]
    );

    return (
        <div className="space-y-4">
            <div className="surface-panel flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg p-1.5 sm:inline-flex">
                {FILTER_OPTIONS.map((opt) => {
                    const active = filter === opt;
                    const label =
                        opt === "all"
                            ? `Semua (${PATCH_ADJUSTMENTS.length})`
                            : CATEGORY_STYLE[opt].label;

                    return (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => setFilter(opt)}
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

            <div className="grid grid-cols-1 lg:grid-cols-2 4k:grid-cols-3 gap-4">
                {visiblePatches.map((patch) => {
                    const meta = CATEGORY_STYLE[patch.category];

                    return (
                        <article
                            key={patch.id}
                            className={cn(
                                "surface-panel min-w-0 flex flex-col gap-3 rounded-lg border-l-3 p-4",
                                meta.rail
                            )}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span
                                    className={cn(
                                        "rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase leading-none",
                                        meta.badge
                                    )}
                                >
                                    {meta.label}
                                </span>

                                <div className="flex items-center gap-2 font-mono text-[10px] uppercase shrink-0">
                                    <span className={cn("font-bold", IMPACT_STYLE[patch.impact])}>
                                        IMPACT: {patch.impact}
                                    </span>
                                    <span className="text-[#7f899c]">{patch.version}</span>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <h2 className="text-sm xs:text-base font-bold text-white leading-snug">
                                    {patch.title}
                                </h2>
                                <p className="text-xs text-[#9aa5b8] leading-relaxed">
                                    {patch.summary}
                                </p>
                            </div>

                            <ul className="space-y-1.5 border-t border-white/8 pt-2.5 text-xs text-[#c8d0de] leading-relaxed">
                                {patch.details.map((point) => (
                                    <li key={point} className="flex items-start gap-2">
                                        <span className="font-mono text-role-gold shrink-0">—</span>
                                        <span className="min-w-0">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    );
                })}
            </div>
        </div>
    );
}
