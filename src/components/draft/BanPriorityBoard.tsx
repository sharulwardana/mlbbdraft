"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Ban, Check, RotateCcw, Search, X } from "lucide-react";
import { HEROES, HERO_MAP } from "@/data/heroes";
import { ROLE_LIST, ROLE_META } from "@/data/emblems";
import { getPriorityBans } from "@/lib/draft-engine";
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

    const isBanFull = bannedSlugs.length >= 10;
    const isSearching = searchQuery.trim().length > 0;

    const displayedHeroes = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) {
            return getPriorityBans(roleFilter).slice(0, 25);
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
        }).sort((a, b) => b.stats.banRate - a.stats.banRate);
    }, [roleFilter, searchQuery]);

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
        <div className="space-y-3.5">
            {/* Control Toolbar: Search + Lane Filter + Counter */}
            <div className="surface-panel space-y-2.5 rounded-lg p-2.5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                    {/* Search Input (Cari dari 133 Hero) */}
                    <div className="relative flex-1 min-w-0 md:max-w-sm">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7485]" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleSearchEnter}
                            placeholder={`Cari hero untuk di-ban (${HEROES.length} hero)...`}
                            className="w-full rounded-md border border-white/10 bg-[#080a0f] py-1.5 pl-8 pr-7 text-xs text-white placeholder:text-[#636c7d] focus:border-rose-400 focus:outline-none"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Hapus pencarian ban"
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6b7485] hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>

                    {/* Counter & Reset */}
                    <div className="flex items-center justify-between md:justify-end gap-2 shrink-0 px-0.5">
                        <span className="font-mono text-[11px] font-bold text-rose-400 tabular-nums">
                            DI-BAN: {bannedSlugs.length} / 10
                        </span>
                        {bannedSlugs.length > 0 && (
                            <button
                                type="button"
                                onClick={resetDraft}
                                className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#080a0f] px-2 py-1 text-[11px] font-semibold text-[#c5cddb] transition hover:border-white/25 hover:text-white"
                            >
                                <RotateCcw className="h-3 w-3" />
                                <span>Reset Draft</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Lane Filter Pills */}
                <div className="flex flex-wrap items-center gap-1 border-t border-white/6 pt-2">
                    <button
                        type="button"
                        onClick={() => setRoleFilter("all")}
                        className={cn(
                            "rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition shrink-0",
                            roleFilter === "all"
                                ? "bg-rose-400 text-[#080a0f] font-bold"
                                : "text-[#8a94a6] hover:bg-white/5 hover:text-white"
                        )}
                    >
                        Semua
                    </button>
                    {ROLE_LIST.map((role) => (
                        <button
                            key={role.id}
                            type="button"
                            onClick={() => setRoleFilter(role.id)}
                            className={cn(
                                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition shrink-0",
                                roleFilter === role.id
                                    ? cn("bg-white/10 ring-1 ring-inset ring-white/10", role.colorClass)
                                    : "text-[#8a94a6] hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <LaneIcon role={role.id} className="h-3.5 w-3.5 shrink-0" />
                            <span>{role.shortLabel}</span>
                        </button>
                    ))}
                </div>

                {/* Strip Hero yang Sedang Di-Ban (1-Klik Unban) */}
                {bannedSlugs.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 border-t border-white/6 pt-2">
                        <span className="font-mono text-[10px] font-bold uppercase text-[#7f899c] mr-1">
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
                                    className="inline-flex items-center gap-1.5 rounded-md border border-rose-400/45 bg-rose-500/12 pl-1 pr-2 py-0.5 text-[11px] font-semibold text-rose-100 transition hover:bg-rose-500/25"
                                >
                                    <HeroAvatar hero={hero} size="xs" className="h-4 w-4 grayscale" />
                                    <span className="line-through decoration-rose-400/70">
                                        {hero.name}
                                    </span>
                                    <X className="h-3 w-3 text-rose-300" />
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Dense Esports Ban Table */}
            <div className="surface-panel overflow-x-auto rounded-lg">
                {isSearching && (
                    <div className="flex items-center justify-between border-b border-white/6 bg-white/2 px-3.5 py-1.5 font-mono text-[10px] text-[#9aa5b8]">
                        <span>
                            Menampilkan {displayedHeroes.length} hasil untuk &ldquo;{searchQuery.trim()}&rdquo;
                        </span>
                        <span>Tekan Enter untuk cepat ban hasil #1</span>
                    </div>
                )}

                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="surface-header text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                            <th className="hidden sm:table-cell w-9 py-3 pl-3 pr-1 text-center">#</th>
                            <th className="py-3 pl-2.5 pr-1.5 sm:px-2">Hero</th>
                            <th className="hidden xs:table-cell py-3 px-2">Lane</th>
                            <th className="hidden ml:table-cell py-3 px-2 text-center">Tier</th>
                            <th className="py-3 px-1.5 sm:px-2 text-right whitespace-nowrap">Ban</th>
                            <th className="hidden sm:table-cell py-3 px-2 text-right">
                                Win Rate
                            </th>
                            <th className="hidden lg:table-cell py-3 px-3">Catatan Meta</th>
                            <th className="py-3 pl-1 pr-2.5 sm:pl-2 sm:pr-3.5 text-right">Aksi</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-white/5 text-xs">
                        {displayedHeroes.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={8}
                                    className="py-8 text-center text-xs text-[#7f899c]"
                                >
                                    Hero tidak ditemukan. Coba ubah kata kunci atau pilih{" "}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery("");
                                            setRoleFilter("all");
                                        }}
                                        className="font-semibold text-rose-400 underline underline-offset-2 hover:text-rose-300"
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
                                            isBanned ? "bg-rose-500/8" : "hover:bg-white/4"
                                        )}
                                    >
                                        <td className="hidden sm:table-cell py-2.5 pl-3 pr-1 text-center font-mono text-[11px] text-[#6d7789] tabular-nums">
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
                                                        <p
                                                            className={cn(
                                                                "truncate font-semibold transition-colors",
                                                                isBanned
                                                                    ? "text-[#8e98aa] line-through"
                                                                    : "text-white group-hover:text-role-gold"
                                                            )}
                                                        >
                                                            {hero.name}
                                                        </p>
                                                        <TierBadge tier={hero.tier} size="xs" className="ml:hidden" />
                                                        <PatchBadge status={hero.patchStatus} compact />
                                                    </div>
                                                    <p className="truncate text-[10px] text-[#7f899c]">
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

                                        <td className="py-2.5 px-1.5 sm:px-2 text-right">
                                            <div className="inline-flex flex-col items-end gap-1">
                                                <span className="font-mono font-bold text-rose-400 tabular-nums">
                                                    {hero.stats.banRate.toFixed(1)}%
                                                </span>
                                                <span className="hidden sm:block h-1 w-14 overflow-hidden rounded-full bg-white/10">
                                                    <span
                                                        className="block h-full rounded-full bg-rose-400"
                                                        style={{ width: `${banBarWidth}%` }}
                                                    />
                                                </span>
                                            </div>
                                        </td>

                                        <td className="hidden sm:table-cell py-2.5 px-2 text-right font-mono font-semibold tabular-nums text-emerald-400">
                                            {hero.stats.winRate.toFixed(1)}%
                                        </td>

                                        <td className="hidden lg:table-cell py-2.5 px-3 max-w-xs">
                                            <p className="line-clamp-2 text-[11px] text-[#9aa5b8] leading-snug">
                                                {hero.stats.mustBanReason ??
                                                    `Dominasi kuat di ${hero.roles[0].toUpperCase()} pada Mythical Glory+.`}
                                            </p>
                                        </td>

                                        <td className="py-2.5 pl-1 pr-2.5 sm:pl-2 sm:pr-3.5 text-right">
                                            <button
                                                type="button"
                                                disabled={disabledBan}
                                                onClick={() => toggleBannedHero(hero.slug)}
                                                className={cn(
                                                    "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[10px] sm:px-2.5 sm:text-[11px] font-bold uppercase tracking-wide transition shrink-0",
                                                    isBanned
                                                        ? "border-rose-400 bg-rose-400 text-[#080a0f]"
                                                        : disabledBan
                                                            ? "border-white/5 bg-[#080a0f] text-[#555e70] cursor-not-allowed"
                                                            : "border-white/12 bg-[#080a0f] text-[#d5dce8] hover:border-rose-400 hover:text-rose-400"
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