"use client";

import { useMemo, useState } from "react";
import { BookOpen, ChevronDown, Footprints, Orbit, Search, Shield, Swords, X } from "lucide-react";
import {
    ITEMS,
    ITEM_BLESSINGS,
    ITEM_MECHANIC_RULES,
} from "@/data/items";
import { ItemIcon } from "@/components/items/ItemIcon";
import { ItemRecipeTree } from "@/components/items/ItemRecipeTree";
import { GoldPrice } from "@/components/icons/GoldCoinIcon";
import { cn } from "@/lib/utils";
import { Item } from "@/types/mlbb";

const CAT_META: Record<
    Item["category"],
    { label: string; icon: typeof Swords; color: string }
> = {
    attack: { label: "Physical", icon: Swords, color: "text-role-exp" },
    magic: { label: "Magic", icon: Orbit, color: "text-role-mid" },
    defense: { label: "Defense", icon: Shield, color: "text-emerald-400" },
    movement: { label: "Movement (720G)", icon: Footprints, color: "text-role-roam" },
};

export function ItemEncyclopedia({
    initialQuery = "",
}: {
    initialQuery?: string;
}) {
    const [query, setQuery] = useState(initialQuery);
    const [catFilter, setCatFilter] = useState<Item["category"] | "all">("all");
    const [onlyAdjusted, setOnlyAdjusted] = useState(false);
    const [showRules, setShowRules] = useState(false);
    const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

    const filteredItems = useMemo(() => {
        const q = query.trim().toLowerCase();
        return ITEMS.filter((item) => {
            if (catFilter !== "all" && item.category !== catFilter) return false;
            if (onlyAdjusted && !item.patchNote) return false;
            if (!q) return true;
            return (
                item.name.toLowerCase().includes(q) ||
                (item.formerName && item.formerName.toLowerCase().includes(q)) ||
                item.statsSummary.toLowerCase().includes(q) ||
                (item.uniqueAttribute && item.uniqueAttribute.toLowerCase().includes(q)) ||
                (item.passiveName && item.passiveName.toLowerCase().includes(q)) ||
                item.passiveDesc.toLowerCase().includes(q) ||
                (item.bestAgainst && item.bestAgainst.toLowerCase().includes(q))
            );
        });
    }, [query, catFilter, onlyAdjusted]);

    const roamBlessings = ITEM_BLESSINGS.filter((b) => b.type === "roam");
    const jungleBlessings = ITEM_BLESSINGS.filter((b) => b.type === "jungle");

    return (
        <div className="space-y-5">
            {/* Compact Toolbar */}
            <div className="surface-panel rounded-lg p-2.5 space-y-2.5">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                        <button
                            type="button"
                            onClick={() => setCatFilter("all")}
                            className={cn(
                                "rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition shrink-0",
                                catFilter === "all"
                                    ? "bg-role-gold text-[#090a0d] font-bold"
                                    : "text-ink-muted hover:bg-white/5 hover:text-white"
                            )}
                        >
                            Semua ({ITEMS.length})
                        </button>

                        {(["attack", "magic", "defense", "movement"] as const).map(
                            (cat) => {
                                const count = ITEMS.filter((i) => i.category === cat).length;
                                const meta = CAT_META[cat];
                                return (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setCatFilter(cat)}
                                        className={cn(
                                            "rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition shrink-0",
                                            catFilter === cat
                                                ? cn("bg-surface-2 ring-1 ring-inset ring-white/12", meta.color)
                                                : "text-ink-muted hover:bg-white/5 hover:text-white"
                                        )}
                                    >
                                        {meta.label} ({count})
                                    </button>
                                );
                            }
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-2">
                        <div className="relative flex-1 md:w-52 min-w-0">
                            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                            <label htmlFor="item-search-input" className="sr-only">
                                Cari item equipment
                            </label>
                            <input
                                id="item-search-input"
                                name="itemSearch"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Cari item, pasif, anti-heal..."
                                className="h-9 w-full rounded-md border border-white/10 bg-surface-0 pl-8 pr-7 text-xs text-white placeholder:text-ink-muted focus:border-role-gold focus:outline-none"
                            />
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => setQuery("")}
                                    aria-label="Hapus pencarian"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6b7485] hover:text-white"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                            <button
                                type="button"
                                aria-pressed={onlyAdjusted}
                                onClick={() => setOnlyAdjusted((v) => !v)}
                                className={cn(
                                    "inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase transition shrink-0",
                                    onlyAdjusted
                                        ? "border-role-gold/50 bg-role-gold/15 text-role-gold"
                                        : "border-white/10 bg-surface-0 text-ink-muted hover:text-white"
                                )}
                            >
                                <span className={cn("h-1.5 w-1.5 rounded-full", onlyAdjusted ? "bg-role-gold" : "bg-ink-muted/60")} aria-hidden="true" />
                                <span>Diubah</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowRules((v) => !v)}
                                className={cn(
                                    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition shrink-0",
                                    showRules
                                        ? "border-role-mid bg-white/4 text-role-mid"
                                        : "border-white/10 bg-surface-0 text-ink-secondary hover:border-white/25 hover:text-white"
                                )}
                            >
                                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                                <span>Aturan Item (6)</span>
                            </button>
                        </div>
                    </div>
                </div>

                {showRules && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/8 bg-white/8">
                        {ITEM_MECHANIC_RULES.map((rule) => (
                            <div key={rule.id} className="bg-surface-0 p-3 space-y-1">
                                <p className="font-mono text-[11px] font-bold uppercase text-role-mid">
                                    {rule.title}
                                </p>
                                <p className="text-[11px] text-[#aeb7c9] leading-relaxed">
                                    {rule.description}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Item Cards Grid dengan Ikon Resmi */}
            {filteredItems.length === 0 ? (
                <div className="surface-panel rounded-lg p-10 text-center text-xs text-[#848e9f]">
                    Item tidak ditemukan untuk &ldquo;{query}&rdquo;.
                </div>
            ) : (
                <div className="grid grid-cols-1 items-start md:grid-cols-2 2xl:grid-cols-3 4k:grid-cols-4 gap-3">
                    {filteredItems.map((item) => {
                        const isRecipeOpen = expandedSlug === item.slug;
                        return (
                        <article
                            key={item.slug}
                            className={cn(
                                "group surface-panel min-w-0 flex flex-col justify-between gap-2.5 rounded-lg p-3.5 transition-all hover:border-white/20",
                                item.patchNote && "border-role-gold/35"
                            )}
                        >
                            <div className="space-y-2.5 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-start gap-2.5 min-w-0">
                                        <ItemIcon
                                            name={item.name}
                                            image={item.image}
                                            category={item.category}
                                            size="md"
                                            active={Boolean(item.patchNote)}
                                        />
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <h3 className="text-sm font-bold text-white leading-snug">
                                                    {item.name}
                                                </h3>
                                                {item.patchNote && (
                                                    <span className="rounded bg-role-gold/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-role-gold">
                                                        {item.patchNote}
                                                    </span>
                                                )}
                                            </div>
                                            {item.formerName && (
                                                <span className="font-mono text-[10px] text-[#7f899c]">
                                                    ex {item.formerName}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <GoldPrice amount={item.price} className="font-mono text-xs font-bold text-role-gold shrink-0" />
                                </div>

                                <div className="space-y-0.5">
                                    <p className="text-[11px] font-semibold text-emerald-400 leading-snug">
                                        {item.statsSummary}
                                    </p>
                                    {item.uniqueAttribute && (
                                        <p className="text-[11px] font-semibold text-role-mid">
                                            Atribut Unik: {item.uniqueAttribute}
                                        </p>
                                    )}
                                </div>

                                <div className="border-t border-white/8 pt-2 space-y-1">
                                    {item.passiveName && (
                                        <p className="text-[11px] font-bold text-role-gold">
                                            {item.effectType === "active"
                                                ? "Aktif Unik"
                                                : "Pasif Unik"}{" "}
                                            — {item.passiveName}
                                        </p>
                                    )}
                                    <p className="text-[11px] text-[#c3ccdc] leading-relaxed">
                                        {item.passiveDesc}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2 border-t border-white/8 pt-2">
                                <div className="flex items-center justify-between gap-2 min-w-0">
                                    {item.bestAgainst ? (
                                        <p className="font-mono text-[10px] text-[#8a94a6] truncate min-w-0">
                                            COUNTER: {item.bestAgainst}
                                        </p>
                                    ) : (
                                        <span />
                                    )}
                                    <button
                                        type="button"
                                        aria-expanded={isRecipeOpen}
                                        onClick={() =>
                                            setExpandedSlug((prev) =>
                                                prev === item.slug ? null : item.slug
                                            )
                                        }
                                        className={cn(
                                            "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase transition-colors shrink-0",
                                            isRecipeOpen
                                                ? "border-role-gold/45 bg-role-gold/12 text-role-gold"
                                                : "border-white/10 bg-surface-0 text-ink-muted hover:border-white/25 hover:text-white"
                                        )}
                                    >
                                        <span>Resep</span>
                                        <ChevronDown
                                            className={cn(
                                                "h-3 w-3 transition-transform",
                                                isRecipeOpen && "rotate-180"
                                            )}
                                            aria-hidden="true"
                                        />
                                    </button>
                                </div>

                                {isRecipeOpen && (
                                    <ItemRecipeTree
                                        itemSlug={item.slug}
                                        category={item.category}
                                        compact
                                    />
                                )}
                            </div>
                        </article>
                        );
                    })}
                </div>
            )}

            {/* Roaming & Jungling Blessings dengan Ikon Resmi */}
            <section className="grid gap-4 lg:grid-cols-2">
                <div className="surface-panel overflow-hidden rounded-lg">
                    <div className="surface-header px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-role-roam">
                        Roaming Blessing (4 Efek Sepatu Roam)
                    </div>
                    <div className="divide-y divide-white/6">
                        {roamBlessings.map((b) => (
                            <div key={b.slug} className="flex items-start gap-3 p-3.5">
                                <ItemIcon
                                    name={b.name}
                                    image={b.image}
                                    category="movement"
                                    size="sm"
                                />
                                <div className="min-w-0 space-y-0.5">
                                    <p className="text-xs font-bold text-white">{b.name}</p>
                                    <p className="text-[11px] text-[#9aa5b8] leading-relaxed">
                                        {b.effect}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="surface-panel overflow-hidden rounded-lg">
                    <div className="surface-header px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-role-jungle">
                        Jungle Blessing (3 Efek Retribution)
                    </div>
                    <div className="divide-y divide-white/6">
                        {jungleBlessings.map((b) => (
                            <div key={b.slug} className="flex items-start gap-3 p-3.5">
                                <ItemIcon
                                    name={b.name}
                                    image={b.image}
                                    category="attack"
                                    size="sm"
                                />
                                <div className="min-w-0 space-y-0.5">
                                    <p className="text-xs font-bold text-white">{b.name}</p>
                                    <p className="text-[11px] text-[#9aa5b8] leading-relaxed">
                                        {b.effect}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
