"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import {
    CC_TIER_LABELS,
    MLBB_GLOSSARY,
    type CcTier,
    type GlossaryCategory,
} from "@/data/mlbb-glossary";

const CATEGORY_TABS: { id: GlossaryCategory | "all"; label: string }[] = [
    { id: "all", label: "Semua" },
    { id: "atribut", label: "Panduan Atribut" },
    { id: "cc", label: "Panduan CC" },
    { id: "kosakata", label: "Kosakata Umum" },
];

const CC_TIER_ORDER: CcTier[] = [
    "unpurifiable",
    "high",
    "basic",
    "low",
    "displacement",
    "movement",
    "buff",
];

const CC_TIER_STYLE: Record<CcTier, string> = {
    unpurifiable: "border-rose-500/40 bg-rose-500/15 text-rose-300",
    high: "border-amber-500/40 bg-amber-500/15 text-amber-300",
    basic: "border-sky-500/40 bg-sky-500/15 text-sky-300",
    low: "border-white/15 bg-white/8 text-[#c7d0e0]",
    displacement: "border-purple-500/40 bg-purple-500/15 text-purple-300",
    movement: "border-cyan-500/40 bg-cyan-500/15 text-cyan-300",
    buff: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
};

const CATEGORY_BADGE: Record<GlossaryCategory, string> = {
    atribut: "Atribut",
    cc: "Panduan CC",
    kosakata: "Kosakata",
};

export function GlossaryPanel({ initialQuery = "" }: { initialQuery?: string }) {
    const [category, setCategory] = useState<GlossaryCategory | "all">("all");
    const [ccTier, setCcTier] = useState<CcTier | "all">("all");
    const [query, setQuery] = useState(initialQuery);

    const counts = useMemo(() => {
        const map: Record<GlossaryCategory | "all", number> = {
            all: MLBB_GLOSSARY.length,
            atribut: 0,
            cc: 0,
            kosakata: 0,
        };
        for (const item of MLBB_GLOSSARY) {
            map[item.category]++;
        }
        return map;
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return MLBB_GLOSSARY.filter((entry) => {
            if (category !== "all" && entry.category !== category) return false;
            if (category === "cc" && ccTier !== "all" && entry.ccTier !== ccTier) return false;
            if (q) {
                const hay = (entry.term + " " + entry.description).toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });
    }, [category, ccTier, query]);

    return (
        <div className="space-y-4">
            <div className="surface-panel rounded-lg p-2.5 space-y-2.5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                        {CATEGORY_TABS.map((tab) => {
                            const active = category === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => {
                                        setCategory(tab.id);
                                        if (tab.id !== "cc") setCcTier("all");
                                    }}
                                    className={
                                        active
                                            ? "rounded-md bg-role-gold px-3 py-1.5 text-xs font-bold text-[#090a0d] whitespace-nowrap transition shrink-0"
                                            : "rounded-md px-2.5 py-1.5 text-xs font-semibold text-ink-muted hover:bg-white/5 hover:text-white whitespace-nowrap transition shrink-0"
                                    }
                                >
                                    {tab.label} ({counts[tab.id]})
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative w-full lg:w-72 shrink-0">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7485]" />
                        <label htmlFor="glossary-search" className="sr-only">
                            Cari istilah kamus MLBB
                        </label>
                        <input
                            id="glossary-search"
                            name="glossarySearch"
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Cari istilah (Suppress, Resilience, Lifesteal)..."
                            className="h-9 w-full rounded-md border border-white/10 bg-surface-0 pl-8 pr-7 text-xs text-white placeholder:text-ink-muted focus:border-role-gold focus:outline-none"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery("")}
                                aria-label="Hapus pencarian kamus"
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6b7485] hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>
                </div>

                {category === "cc" && (
                    <div className="flex flex-wrap items-center gap-1.5 border-t border-white/8 pt-2.5">
                        <button
                            type="button"
                            onClick={() => setCcTier("all")}
                            className={
                                ccTier === "all"
                                    ? "rounded-sm px-2 py-1 font-mono text-[10px] font-bold uppercase bg-surface-3 text-white"
                                    : "rounded-sm px-2 py-1 font-mono text-[10px] uppercase text-ink-muted hover:text-white"
                            }
                        >
                            Semua Tingkat
                        </button>
                        {CC_TIER_ORDER.map((tier) => (
                            <button
                                key={tier}
                                type="button"
                                onClick={() => setCcTier(tier)}
                                className={
                                    ccTier === tier
                                        ? "rounded-sm border px-2 py-1 font-mono text-[10px] font-bold uppercase " + CC_TIER_STYLE[tier]
                                        : "rounded-sm border border-white/8 bg-surface-0 px-2 py-1 font-mono text-[10px] uppercase text-ink-muted hover:text-white"
                                }
                            >
                                {CC_TIER_LABELS[tier]}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {filtered.length === 0 ? (
                <div className="surface-panel rounded-lg p-8 text-center text-xs text-[#8d97aa]">
                    Tidak ada istilah yang cocok dengan pencarian &ldquo;{query}&rdquo;.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 4k:grid-cols-4 gap-3">
                    {filtered.map((entry) => (
                        <article
                            key={entry.id}
                            className="surface-panel rounded-lg p-3.5 space-y-2 transition hover:border-white/20"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <h3 className="text-sm font-bold text-white leading-snug">
                                    {entry.term}
                                </h3>
                                {entry.ccTier ? (
                                    <span
                                        className={
                                            "shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase " +
                                            CC_TIER_STYLE[entry.ccTier]
                                        }
                                    >
                                        {CC_TIER_LABELS[entry.ccTier]}
                                    </span>
                                ) : (
                                    <span className="shrink-0 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase text-[#9aa4b8]">
                                        {CATEGORY_BADGE[entry.category]}
                                    </span>
                                )}
                            </div>
                            <p className="text-xs text-[#c5cedd] leading-relaxed">
                                {entry.description}
                            </p>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
