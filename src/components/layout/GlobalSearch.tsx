"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, Search, Swords, Trophy, X } from "lucide-react";
import { HEROES, SYNC_INFO } from "@/data/heroes";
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
            return HEROES.filter((h) => h.tier === "S+" || h.patchStatus === "New").slice(0, 6);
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
            <DialogContent className="w-[calc(100vw-1.5rem)] max-w-xl rounded-lg border border-white/12 bg-popover p-0 gap-0 overflow-hidden shadow-2xl">
                <DialogTitle className="sr-only">
                    Pencarian Cepat Hero dan Item Mobile Legends
                </DialogTitle>

                {/* Input Bar */}
                <div className="flex items-center gap-2.5 border-b border-white/8 pl-4 pr-14 py-3.5">
                    <Search className="h-4 w-4 text-ink-muted shrink-0" />
                    <label htmlFor="global-search-input" className="sr-only">
                        Cari hero atau item
                    </label>
                    <input
                        id="global-search-input"
                        name="globalSearch"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari hero, role, atau item..."
                        autoFocus
                        className="w-full min-w-0 bg-transparent text-sm text-white placeholder:text-ink-muted/80 focus:outline-none"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery("")}
                            className="rounded p-1.5 text-ink-muted hover:bg-white/10 hover:text-white"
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
                                className="flex min-h-10 items-center justify-between gap-2 rounded-md border border-white/8 bg-surface-1 px-3 py-2 text-left transition hover:border-role-gold/50 hover:bg-surface-2"
                            >
                                <span className="flex items-center gap-2 min-w-0">
                                    <Swords className="h-3.5 w-3.5 text-role-gold shrink-0" />
                                    <span className="truncate text-xs font-semibold text-white">
                                        Draft 5v5
                                    </span>
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                            </button>

                            <button
                                type="button"
                                onClick={() => navigateTo("/tier-list")}
                                className="flex min-h-10 items-center justify-between gap-2 rounded-md border border-white/8 bg-surface-1 px-3 py-2 text-left transition hover:border-white/25 hover:bg-surface-2"
                            >
                                <span className="flex items-center gap-2 min-w-0">
                                    <Trophy className="h-3.5 w-3.5 text-ink-secondary shrink-0" />
                                    <span className="truncate text-xs font-semibold text-white">
                                        Tier List
                                    </span>
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                            </button>

                            <button
                                type="button"
                                onClick={() => navigateTo("/battlefield?tab=patch")}
                                className="flex min-h-10 items-center justify-between gap-2 rounded-md border border-white/8 bg-surface-1 px-3 py-2 text-left transition hover:border-white/25 hover:bg-surface-2"
                            >
                                <span className="flex items-center gap-2 min-w-0">
                                    <Compass className="h-3.5 w-3.5 text-positive shrink-0" />
                                    <span className="truncate text-xs font-semibold text-white">
                                        Patch {SYNC_INFO.patchVersion}
                                    </span>
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                            </button>
                        </div>
                    )}

                    {/* Hero Matches */}
                    <div>
                        <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                            {trimmed ? `Hero (${matchedHeroes.length})` : "Hero Meta & Terbaru"}
                        </p>
                        {matchedHeroes.length === 0 ? (
                            <p className="px-2 py-6 text-center text-xs text-ink-muted">
                                Tidak ditemukan untuk &ldquo;{query}&rdquo;.
                            </p>
                        ) : (
                            <div className="divide-y divide-white/6 rounded-md border border-white/8 bg-surface-1">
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
                                                <span className="truncate text-xs font-semibold text-white">
                                                    {hero.name}
                                                </span>
                                                <TierBadge tier={hero.tier} size="xs" />
                                                <PatchBadge status={hero.patchStatus} compact />
                                            </div>
                                            <p className="truncate text-[10px] text-ink-muted">
                                                {hero.classes.join(" / ")} ·{" "}
                                                {hero.roles.map((r) => ROLE_META[r].shortLabel).join(", ")}
                                            </p>
                                        </div>
                                        <span className="font-mono text-xs font-semibold text-positive tabular-nums shrink-0">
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
                            <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                Item Equipment ({matchedItems.length})
                            </p>
                            <div className="divide-y divide-white/6 rounded-md border border-white/8 bg-surface-1">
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
                                                <p className="truncate text-xs font-semibold text-white">
                                                    {item.name}
                                                </p>
                                                {item.patchNote && (
                                                    <span className="rounded border border-role-gold/35 bg-role-gold/12 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-role-gold shrink-0">
                                                        {item.patchNote}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="truncate text-[10px] text-ink-muted">
                                                {item.statsSummary}
                                            </p>
                                        </div>
                                        <GoldPrice
                                            amount={item.price}
                                            suffix=""
                                            iconClassName="h-3 w-3"
                                            className="font-mono text-xs font-semibold text-role-gold shrink-0"
                                        />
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
