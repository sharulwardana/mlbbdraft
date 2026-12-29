"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Ban, Check, RefreshCw, RotateCcw, Search, X } from "lucide-react";
import {
    HEROES_LITE as HEROES,
    HERO_LITE_MAP as HERO_MAP,
    type HeroRankStats,
    computeTierFromLiveStats,
} from "@/data/heroes-lite";
import { useLiveMetaStats } from "@/hooks/useLiveMetaStats";
import { ROLE_LIST, ROLE_META } from "@/data/emblems";
import { useDraftStore } from "@/store/useDraftStore";
import { LaneIcon } from "@/components/icons/LaneIcons";
import { HeroAvatar, RolePill, TierBadge } from "@/components/heroes/HeroAvatar";
import { PatchBadge } from "@/components/heroes/PatchBadge";
import { cn } from "@/lib/utils";
import { LaneRole } from "@/types/mlbb";

export function BanPriorityBoard() {
    const [roleFilter, setRoleFilter] = useState<LaneRole | "all">("all");
    const [searchQuery, setSearchQuery] = useState("");
    const { bannedSlugs, toggleBannedHero, resetDraft } = useDraftStore();
    const {
        rankStats,
        defaultRank: liveDefaultRank,
        source: metaSource,
        isRefreshing,
        refresh,
    } = useLiveMetaStats();

    const liveStatsOverride = useMemo(() => {
        const flat: Partial<Record<string, HeroRankStats>> = {};
        for (const [slug, map] of Object.entries(rankStats)) {
            const s = map[liveDefaultRank];
            if (s && s.winRate > 0 && s.winRate < 100) flat[slug] = s;
        }
        return flat;
    }, [rankStats, liveDefaultRank]);

    const isBanFull = bannedSlugs.length >= 10;
    const isSearching = searchQuery.trim().length > 0;

    const displayedHeroes = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) {
            return HEROES.filter(
                (h) => roleFilter === "all" || h.roles.includes(roleFilter)
            )
                .map((hero) => {
                    const ov = liveStatsOverride[hero.slug];
                    if (!ov) return hero;
                    return {
                        ...hero,
                        stats: { ...hero.stats, ...ov },
                        tier: computeTierFromLiveStats(ov.winRate, ov.banRate, hero.tier, ov.pickRate),
                    };
                })
                .sort((a, b) => {
                    const scoreA = a.stats.banRate + (a.tier === "S+" ? 22 : 0);
                    const scoreB = b.stats.banRate + (b.tier === "S+" ? 22 : 0);
                    return scoreB - scoreA;
                })
                .slice(0, 25);
        }

        return HEROES.filter((hero) => {
            if (roleFilter !== "all" && !hero.roles.includes(roleFilter)) {
                return false;
            }
            return (
                hero.name.toLowerCase().includes(q) ||
                hero.slug.includes(q) ||
                hero.classes.some((c) => c.toLowerCase().includes(q)) ||
                hero.roles.some(
                    (r) =>
                        r.toLowerCase().includes(q) ||
                        ROLE_META[r].label.toLowerCase().includes(q)
                )
            );
        })
            .map((hero) => {
                const ov = liveStatsOverride[hero.slug];
                if (!ov) return hero;
                return {
                    ...hero,
                    stats: { ...hero.stats, ...ov },
                    tier: computeTierFromLiveStats(ov.winRate, ov.banRate, hero.tier, ov.pickRate),
                };
            })
            .sort((a, b) => b.stats.banRate - a.stats.banRate);
    }, [roleFilter, searchQuery, liveStatsOverride]);

    const handleSearchEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key !== "Enter" || displayedHeroes.length === 0) return;
        e.preventDefault();
        const target =
            displayedHeroes.find((h) => !bannedSlugs.includes(h.slug)) ??
            displayedHeroes[0];
        if (!target) return;
        if (isBanFull && !bannedSlugs.includes(target.slug)) return;
        toggleBannedHero(target.slug);
        setSearchQuery("");
    };

    return (
        <div className="space-y-4">
            {/* Control Toolbar */}
            <div className="surface-panel space-y-2.5 rounded-lg p-2.5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                    <div className="relative flex-1 min-w-0 md:max-w-sm">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                        <label htmlFor="ban-hero-search" className="sr-only">
                            Cari hero untuk di-ban
                        </label>
                        <input
                            id="ban-hero-search"
                            name="banHeroSearch"
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleSearchEnter}
                            placeholder={`Cari hero untuk di-ban (${HEROES.length} hero)...`}
                            className="h-9 w-full rounded-md border border-white/10 bg-surface-0 pl-8 pr-7 text-xs text-white placeholder:text-ink-muted focus:border-enemy focus:outline-none"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Hapus pencarian ban"
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-muted hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between md:justify-end gap-2 shrink-0 px-0.5">
                        <button
                            type="button"
                            onClick={() => void refresh()}
                            disabled={isRefreshing}
                            title={
                                metaSource === "live"
                                    ? "Prioritas ban memakai statistik live API Moonton (auto-refresh 5 mnt)."
                                    : "Memakai snapshot lokal (klik untuk mencoba sinkronisasi live)."
                            }
                            className={cn(
                                "inline-flex h-8 items-center gap-1 rounded-md border px-2 font-mono text-[10px] font-bold uppercase transition disabled:opacity-60",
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
                        <span className="font-mono text-[11px] font-bold text-enemy tabular-nums">
                            DI-BAN: {bannedSlugs.length} / 10
                        </span>
                        {bannedSlugs.length > 0 && (
                            <button
                                type="button"
                                onClick={resetDraft}
                                className="inline-flex h-8 items-center gap-1 rounded-md border border-white/12 bg-surface-0 px-2.5 text-[11px] font-semibold text-ink-secondary transition hover:border-white/25 hover:text-white"
                            >
                                <RotateCcw className="h-3 w-3" />
                                <span>Reset Draft</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Lane Filter Strip */}
                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar border-t border-white/6 pt-2">
                    <button
                        type="button"
                        aria-pressed={roleFilter === "all"}
                        onClick={() => setRoleFilter("all")}
                        className={cn(
                            "rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors shrink-0",
                            roleFilter === "all"
                                ? "bg-enemy text-[#090a0d] font-bold"
                                : "text-ink-muted hover:bg-white/5 hover:text-white"
                        )}
                    >
                        Semua
                    </button>
                    {ROLE_LIST.map((role) => (
                        <button
                            key={role.id}
                            type="button"
                            aria-pressed={roleFilter === role.id}
                            onClick={() => setRoleFilter(role.id)}
                            className={cn(
                                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors shrink-0",
                                roleFilter === role.id
                                    ? cn("bg-surface-2 ring-1 ring-inset ring-white/12", role.colorClass)
                                    : "text-ink-muted hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <LaneIcon role={role.id} className="h-3.5 w-3.5 shrink-0" />
                            <span>{role.shortLabel}</span>
                        </button>
                    ))}
                </div>

                {/* Active Bans Strip */}
                {bannedSlugs.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 border-t border-white/6 pt-2">
                        <span className="font-mono text-[10px] font-bold uppercase text-ink-muted mr-1">
                            Aktif:
                        </span>
                        {bannedSlugs.map((slug) => {
                            const hero = HERO_MAP[slug];
                            if (!hero) return null;
                            return (
                                <button
                                    key={slug}
                                    type="button"
                                    onClick={() => toggleBannedHero(slug)}
                                    title={`Klik untuk batal ban ${hero.name}`}
                                    className="inline-flex items-center gap-1.5 rounded-md border border-enemy/45 bg-enemy/12 pl-1 pr-2 py-0.5 text-[11px] font-semibold text-rose-100 transition hover:bg-enemy/25"
                                >
                                    <HeroAvatar hero={hero} size="xs" className="h-4 w-4 grayscale" />
                                    <span className="line-through decoration-enemy/75">
                                        {hero.name}
                                    </span>
                                    <X className="h-3 w-3 text-rose-200" />
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Ban Table */}
            <div className="surface-panel overflow-x-auto rounded-lg">
                {isSearching && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/6 bg-surface-0/50 px-3.5 py-2 font-mono text-[10px] text-ink-secondary">
                        <span>
                            {displayedHeroes.length} hasil untuk &ldquo;{searchQuery.trim()}&rdquo;
                        </span>
                        <span>Enter = cepat ban hasil #1</span>
                    </div>
                )}

                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="surface-header text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                            <th scope="col" className="hidden sm:table-cell w-10 py-3 pl-3 pr-1 text-center">#</th>
                            <th scope="col" className="py-3 pl-2.5 pr-1.5 sm:px-2">Hero</th>
                            <th scope="col" className="hidden xs:table-cell py-3 px-2 whitespace-nowrap">Lane</th>
                            <th scope="col" className="hidden ml:table-cell py-3 px-2 text-center whitespace-nowrap">Tier</th>
                            <th scope="col" className="py-3 px-1.5 sm:px-2 text-right whitespace-nowrap">Ban</th>
                            <th scope="col" className="hidden sm:table-cell py-3 px-2 text-right whitespace-nowrap">
                                Win Rate
                            </th>
                            <th scope="col" className="hidden lg:table-cell py-3 px-3">Catatan Meta</th>
                            <th scope="col" className="py-3 pl-1 pr-2.5 sm:pl-2 sm:pr-3.5 text-right whitespace-nowrap">Aksi</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-white/5.5 text-xs">
                        {displayedHeroes.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="py-8 text-center text-xs text-ink-muted">
                                    Hero tidak ditemukan. Coba ubah kata kunci atau pilih{" "}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery("");
                                            setRoleFilter("all");
                                        }}
                                        className="font-semibold text-enemy underline underline-offset-2 hover:text-rose-300"
                                    >
                                        Semua Lane
                                    </button>
                                    .
                                </td>
                            </tr>
                        ) : (
                            displayedHeroes.map((hero, idx) => {
                                const isBanned = bannedSlugs.includes(hero.slug);
                                const disabledBan = isBanFull && !isBanned;
                                const banBarWidth = Math.min(100, Math.max(6, hero.stats.banRate));

                                return (
                                    <tr
                                        key={hero.slug}
                                        className={cn(
                                            "group transition-colors",
                                            isBanned ? "bg-enemy/8" : "hover:bg-white/3"
                                        )}
                                    >
                                        <td className="hidden sm:table-cell py-2.5 pl-3 pr-1 text-center font-mono text-[11px] text-ink-muted tabular-nums">
                                            {idx + 1}
                                        </td>

                                        <td className="py-2.5 pl-2.5 pr-1.5 sm:px-2">
                                            <Link
                                                href={`/heroes/${hero.slug}`}
                                                className="flex items-center gap-2.5 min-w-0"
                                            >
                                                <HeroAvatar
                                                    hero={hero}
                                                    size="sm"
                                                    className={isBanned ? "opacity-55 grayscale" : undefined}
                                                />
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-1.5">
                                                        <span
                                                            className={cn(
                                                                "truncate font-semibold transition-colors",
                                                                isBanned
                                                                    ? "text-ink-muted line-through"
                                                                    : "text-white group-hover:text-role-gold"
                                                            )}
                                                        >
                                                            {hero.name}
                                                        </span>
                                                        <TierBadge tier={hero.tier} size="xs" className="ml:hidden" />
                                                        <PatchBadge status={hero.patchStatus} compact />
                                                    </div>
                                                    <p className="truncate text-[10.5px] text-ink-muted">
                                                        {hero.classes.join(" / ")}
                                                    </p>
                                                </div>
                                            </Link>
                                        </td>

                                        <td className="hidden xs:table-cell py-2.5 px-2">
                                            <RolePill role={hero.roles[0]} compact />
                                        </td>

                                        <td className="hidden ml:table-cell py-2.5 px-2 text-center">
                                            <TierBadge tier={hero.tier} size="xs" />
                                        </td>

                                        <td className="py-2.5 px-1.5 sm:px-2 text-right whitespace-nowrap">
                                            <div className="inline-flex flex-col items-end gap-1">
                                                <span className="font-mono font-bold text-enemy tabular-nums">
                                                    {hero.stats.banRate.toFixed(1)}%
                                                </span>
                                                <span className="hidden sm:block h-0.75 w-14 overflow-hidden rounded-full bg-white/8">
                                                    <span
                                                        className="block h-full bg-enemy"
                                                        style={{ width: `${banBarWidth}%` }}
                                                    />
                                                </span>
                                            </div>
                                        </td>

                                        <td className="hidden sm:table-cell py-2.5 px-2 text-right font-mono font-semibold tabular-nums text-positive whitespace-nowrap">
                                            {hero.stats.winRate.toFixed(1)}%
                                        </td>

                                        <td className="hidden lg:table-cell py-2.5 px-3 max-w-xs">
                                            <p className="line-clamp-2 text-[11px] text-ink-secondary leading-snug">
                                                {hero.stats.mustBanReason ??
                                                    `Dominasi kuat di ${ROLE_META[hero.roles[0]].label} pada Mythical Glory+.`}
                                            </p>
                                        </td>

                                        <td className="py-2.5 pl-1 pr-2.5 sm:pl-2 sm:pr-3.5 text-right">
                                            <button
                                                type="button"
                                                disabled={disabledBan}
                                                onClick={() => toggleBannedHero(hero.slug)}
                                                className={cn(
                                                    "inline-flex h-8 items-center gap-1 rounded-md border px-2.5 text-[10.5px] font-bold uppercase tracking-wide transition shrink-0",
                                                    isBanned
                                                        ? "border-enemy bg-enemy text-[#090a0d]"
                                                        : disabledBan
                                                            ? "border-white/5 bg-surface-0 text-ink-muted/60 cursor-not-allowed"
                                                            : "border-white/12 bg-surface-0 text-ink-primary hover:border-enemy hover:text-enemy"
                                                )}
                                            >
                                                {isBanned ? (
                                                    <>
                                                        <Check className="h-3 w-3 shrink-0" />
                                                        <span>Di-Ban</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Ban className="h-3 w-3 shrink-0" />
                                                        <span>Ban</span>
                                                    </>
                                                )}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
