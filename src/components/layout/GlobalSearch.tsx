"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, Search, Swords, Trophy, X } from "lucide-react";
import { HEROES } from "@/data/heroes";
import { ITEMS } from "@/data/items";
import { ROLE_META } from "@/data/emblems";
import { HeroAvatar, TierBadge } from "@/components/heroes/HeroAvatar";
import { PatchBadge } from "@/components/heroes/PatchBadge";
import { ItemIcon } from "@/components/items/ItemIcon";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { GoldPrice } from "@/components/icons/GoldCoinIcon";

export function GlobalSearch({
    open,
    onOpenChange,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const router = useRouter();
    const [query, setQuery] = useState("");

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                onOpenChange(!open);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open, onOpenChange]);

    const trimmed = query.trim().toLowerCase();

    const matchedHeroes = useMemo(() => {
        if (!trimmed) {
            return HEROES.filter((h) => h.tier === "S+" || h.patchStatus === "Revamp").slice(0, 6);
        }
        return HEROES.filter(
            (h) =>
                h.name.toLowerCase().includes(trimmed) ||
                h.classes.some((c) => c.toLowerCase().includes(trimmed)) ||
                h.roles.some((r) => ROLE_META[r].label.toLowerCase().includes(trimmed))
        ).slice(0, 8);
    }, [trimmed]);

    const matchedItems = useMemo(() => {
        if (!trimmed) return [];
        return ITEMS.filter(
            (item) =>
                item.name.toLowerCase().includes(trimmed) ||
                (item.formerName && item.formerName.toLowerCase().includes(trimmed)) ||
                item.passiveDesc.toLowerCase().includes(trimmed)
        ).slice(0, 5);
    }, [trimmed]);

    const navigateTo = (href: string) => {
        onOpenChange(false);
        setQuery("");
        router.push(href);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="w-[calc(100vw-1.5rem)] max-w-xl rounded-xl border border-white/12 bg-[#0c0f17]/95 backdrop-blur-2xl p-0 gap-0 overflow-hidden shadow-2xl">
                <DialogTitle className="sr-only">
                    Pencarian Cepat Hero dan Item Mobile Legends
                </DialogTitle>

                {/* Input Bar */}
                <div className="flex items-center gap-2.5 border-b border-white/8 pl-4 pr-12 py-3.5">
                    <Search className="h-4 w-4 text-role-gold shrink-0" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari hero atau item..."
                        autoFocus
                        className="w-full min-w-0 bg-transparent text-sm text-white placeholder:text-[#697387] focus:outline-none"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery("")}
                            className="rounded p-1 text-[#7c8698] hover:bg-white/10 hover:text-white"
                            aria-label="Hapus pencarian"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>

                <div className="max-h-[65vh] overflow-y-auto custom-scrollbar p-2.5 space-y-3">
                    {/* Quick Links */}
                    {!trimmed && (
                        <div className="grid grid-cols-1 xs:grid-cols-3 gap-2">
                            <button
                                type="button"
                                onClick={() => navigateTo("/draft")}
                                className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-white/3 px-3 py-2 text-left transition hover:border-role-gold/50 hover:bg-white/6"
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    <Swords className="h-4 w-4 text-role-gold shrink-0" />
                                    <span className="truncate text-xs font-bold text-white">
                                        Draft 5v5
                                    </span>
                                </div>
                                <ArrowRight className="h-3.5 w-3.5 text-[#6b7485] shrink-0" />
                            </button>

                            <button
                                type="button"
                                onClick={() => navigateTo("/tier-list")}
                                className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-white/3 px-3 py-2 text-left transition hover:border-role-gold/50 hover:bg-white/6"
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    <Trophy className="h-4 w-4 text-role-gold shrink-0" />
                                    <span className="truncate text-xs font-bold text-white">
                                        Tier List
                                    </span>
                                </div>
                                <ArrowRight className="h-3.5 w-3.5 text-[#6b7485] shrink-0" />
                            </button>

                            <button
                                type="button"
                                onClick={() => navigateTo("/battlefield?tab=patch")}
                                className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-white/3 px-3 py-2 text-left transition hover:border-role-gold/50 hover:bg-white/6"
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    <Compass className="h-4 w-4 text-emerald-400 shrink-0" />
                                    <span className="truncate text-xs font-bold text-white">
                                        Patch 2.2.23
                                    </span>
                                </div>
                                <ArrowRight className="h-3.5 w-3.5 text-[#6b7485] shrink-0" />
                            </button>
                        </div>
                    )}

                    {/* Hero Matches */}
                    <div>
                        <p className="px-2 pb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7c8698]">
                            {trimmed
                                ? `HERO (${matchedHeroes.length})`
                                : "HERO POPULER"}
                        </p>
                        {matchedHeroes.length === 0 ? (
                            <p className="px-2 py-4 text-center text-xs text-[#6b7485]">
                                Tidak ditemukan untuk &ldquo;{query}&rdquo;.
                            </p>
                        ) : (
                            <div className="divide-y divide-white/6 rounded-lg border border-white/8 bg-[#10131c]">
                                {matchedHeroes.map((hero) => (
                                    <button
                                        key={hero.slug}
                                        type="button"
                                        onClick={() => navigateTo(`/heroes/${hero.slug}`)}
                                        className="flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-white/5"
                                    >
                                        <HeroAvatar hero={hero} size="xs" />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-1.5">
                                                <span className="truncate text-xs font-bold text-white">
                                                    {hero.name}
                                                </span>
                                                <TierBadge tier={hero.tier} size="xs" />
                                                <PatchBadge status={hero.patchStatus} compact />
                                            </div>
                                            <p className="truncate text-[10px] text-[#7c8698]">
                                                {hero.classes.join(" / ")} ·{" "}
                                                {hero.roles.map((r) => ROLE_META[r].shortLabel).join(", ")}
                                            </p>
                                        </div>
                                        <span className="font-mono text-xs font-bold text-emerald-400 tabular-nums shrink-0">
                                            {hero.stats.winRate.toFixed(1)}%
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Item Matches */}
                    {matchedItems.length > 0 && (
                        <div>
                            <p className="px-2 pb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7c8698]">
                                ITEM EQUIPMENT ({matchedItems.length})
                            </p>
                            <div className="divide-y divide-white/6 rounded-lg border border-white/8 bg-[#10131c]">
                                {matchedItems.map((item) => (
                                    <button
                                        key={item.slug}
                                        type="button"
                                        onClick={() =>
                                            navigateTo(
                                                `/battlefield?tab=items&q=${encodeURIComponent(item.name)}`
                                            )
                                        }
                                        className="flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-white/5"
                                    >
                                        <ItemIcon
                                            name={item.name}
                                            image={item.image}
                                            category={item.category}
                                            size="sm"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-1.5">
                                                <p className="truncate text-xs font-bold text-white">
                                                    {item.name}
                                                </p>
                                                {item.patchNote && (
                                                    <span className="rounded bg-role-gold/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-role-gold">
                                                        {item.patchNote}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="truncate text-[10px] text-[#7c8698]">
                                                {item.statsSummary}
                                            </p>
                                        </div>
                                        <GoldPrice amount={item.price} suffix="" iconClassName="h-3 w-3" className="font-mono text-xs font-bold text-role-gold shrink-0" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
