"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowDown,
    ArrowUp,
    ArrowUpRight,
    Ban,
    Compass,
    RefreshCw,
    Search,
    ShieldAlert,
    Swords,
    X,
} from "lucide-react";
import {
    DEFAULT_META_RANK,
    HEROES_LITE as HEROES,
    RANK_BRACKET_HEALTH,
    RANK_BRACKET_META,
    RANK_BRACKET_ORDER,
    type RankBracket,
    SYNC_INFO,
    TIER_ORDER,
    computeTierFromLiveStats,
} from "@/data/heroes-lite";
import { useLiveMetaStats } from "@/hooks/useLiveMetaStats";
import { ITEMS } from "@/data/items";
import { ROLE_LIST, ROLE_META } from "@/data/emblems";
import { useDraftStore } from "@/store/useDraftStore";
import { LaneIcon } from "@/components/icons/LaneIcons";
import { HeroAvatar, RolePill, TierBadge } from "@/components/heroes/HeroAvatar";
import { PatchBadge } from "@/components/heroes/PatchBadge";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { cn } from "@/lib/utils";
import { LaneRole } from "@/types/mlbb";

type SortCol = "tier" | "winRate" | "banRate" | "pickRate";

const PATCH_HIGHLIGHTS = [
    {
        tag: "HERO",
        label: "Dori (#134) · Mage S43",
        href: "/heroes/dori",
    },
    {
        tag: "SPELL",
        label: "Retribution 1000 + 200/mnt",
        href: "/battlefield?tab=emblems",
    },
    {
        tag: "JUNGLE",
        label: "Proteksi invasi 2 → 5 mnt",
        href: "/battlefield?tab=map",
    },
    {
        tag: "MAP",
        label: "EXP naik · Turtle +Adapt. ATK",
        href: "/battlefield?tab=patch",
    },
];

export function MetaLeaderboard() {
    const router = useRouter();
    const { setSelectedRole } = useDraftStore();

    const [rankBracket, setRankBracket] = useState<RankBracket>(DEFAULT_META_RANK);
    const [roleFilter, setRoleFilter] = useState<LaneRole | "all">("all");
    const [onlyPatch, setOnlyPatch] = useState(false);
    const [sortCol, setSortCol] = useState<SortCol>("winRate");
    const [sortAsc, setSortAsc] = useState(false);
    const [query, setQuery] = useState("");
    const [limit, setLimit] = useState(15);

    const {
        rankStats,
        defaultRank: liveDefaultRank,
        rankHealth: liveRankHealth,
        source: metaSource,
        isRefreshing,
        refresh,
    } = useLiveMetaStats();
    const activeRankMeta = RANK_BRACKET_META[rankBracket];
    const activeRankHealth = liveRankHealth[rankBracket] ?? RANK_BRACKET_HEALTH[rankBracket];

    const rankedHeroes = useMemo(() => {
        return HEROES.map((hero) => {
            const rs = rankStats[hero.slug]?.[rankBracket];
            if (rs) {
                return {
                    ...hero,
                    stats: { ...hero.stats, ...rs },
                    tier: computeTierFromLiveStats(rs.winRate, rs.banRate, hero.tier, rs.pickRate),
                };
            }
            return hero;
        });
    }, [rankBracket, rankStats]);

    const tableHeroes = useMemo(() => {
        const q = query.trim().toLowerCase();
        const filtered = rankedHeroes.filter((hero) => {
            if (roleFilter !== "all" && !hero.roles.includes(roleFilter)) return false;
            if (onlyPatch && !hero.patchStatus) return false;
            if (q && !hero.name.toLowerCase().includes(q)) return false;
            return true;
        });

        const dir = sortAsc ? -1 : 1;
        return [...filtered].sort((a, b) => {
            if (sortCol === "tier") {
                const diff = TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier);
                return (diff !== 0 ? diff : b.stats.winRate - a.stats.winRate) * dir;
            }
            if (sortCol === "banRate") return (b.stats.banRate - a.stats.banRate) * dir;
            if (sortCol === "pickRate") return (b.stats.pickRate - a.stats.pickRate) * dir;
            return (b.stats.winRate - a.stats.winRate) * dir;
        });
    }, [rankedHeroes, roleFilter, onlyPatch, sortCol, sortAsc, query]);

    const topBans = useMemo(
        () =>
            [...rankedHeroes]
                .sort((a, b) => b.stats.banRate - a.stats.banRate)
                .slice(0, 8),
        [rankedHeroes]
    );

    const handleSort = (col: SortCol) => {
        if (sortCol === col) {
            setSortAsc((v) => !v);
        } else {
            setSortCol(col);
            setSortAsc(false);
        }
    };

    const launchDraftWithRole = (role: LaneRole) => {
        setSelectedRole(role);
        router.push("/draft");
    };

    const getAriaSort = (col: SortCol): "ascending" | "descending" | "none" => {
        if (sortCol !== col) return "none";
        return sortAsc ? "ascending" : "descending";
    };

    return (
        <div className="container-mlbb py-5 md:py-7 space-y-5">
            {/* Editorial Command Header */}
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/8 pb-4">
                <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                        <span>
                            Patch {SYNC_INFO.patchVersion} · {HEROES.length} Hero · {activeRankMeta.label}
                        </span>
                        <button
                            type="button"
                            onClick={() => void refresh()}
                            disabled={isRefreshing}
                            title={
                                metaSource === "live"
                                    ? "Statistik live dari API Moonton (auto-refresh 5 mnt). Klik untuk segarkan."
                                    : "Memakai snapshot lokal (klik untuk mencoba sinkronisasi live)."
                            }
                            className={cn(
                                "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[9.5px] font-bold tracking-wider transition-colors disabled:opacity-60",
                                metaSource === "live"
                                    ? "border-positive/40 bg-positive/10 text-positive hover:bg-positive/20"
                                    : "border-white/12 bg-surface-1 text-ink-secondary hover:text-white"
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
                    </div>
                    <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold uppercase tracking-wide text-white leading-[0.95]">
                        MLBB Meta Leaderboard
                    </h1>
                </div>

                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
                    {/* Desktop 5-bracket segmented switch */}
                    <div
                        role="group"
                        aria-label="Filter rank statistik"
                        className="hidden sm:inline-flex items-center rounded-md border border-white/10 bg-surface-1 p-0.5"
                    >
                        {RANK_BRACKET_ORDER.map((bracket) => {
                            const meta = RANK_BRACKET_META[bracket];
                            const active = rankBracket === bracket;
                            return (
                                <button
                                    key={bracket}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setRankBracket(bracket)}
                                    title={`${meta.label} (${meta.range.replace(/\s*\(bigrank \d+\)/gi, "")})`}
                                    className={cn(
                                        "rounded-sm px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase whitespace-nowrap transition-colors",
                                        active
                                            ? "bg-surface-3 text-white ring-1 ring-inset ring-white/12"
                                            : "text-ink-muted hover:text-white"
                                    )}
                                >
                                    {meta.shortLabel}
                                </button>
                            );
                        })}
                    </div>

                    {/* Mobile compact rank dropdown */}
                    <FilterSelect
                        value={rankBracket}
                        onChange={(val) => setRankBracket(val)}
                        ariaLabel="Pilih tier rank"
                        className="sm:hidden w-32"
                        options={RANK_BRACKET_ORDER.map((b) => ({
                            value: b,
                            label: RANK_BRACKET_META[b].shortLabel,
                        }))}
                    />

                    <Link
                        href="/draft"
                        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-role-gold px-3.5 text-xs font-extrabold uppercase tracking-wide text-[#090a0d] transition-colors hover:bg-[#e5ba6a] whitespace-nowrap"
                    >
                        <Swords className="h-3.5 w-3.5 shrink-0" />
                        <span>Draft 5v5</span>
                    </Link>
                </div>
            </header>

            {/* Honest Early-Season Low-Sample Warning */}
            {activeRankHealth.isLowSample && (
                <div
                    role="status"
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-md border border-role-gold/35 bg-role-gold/8 px-3.5 py-2.5 text-xs text-ink-primary"
                >
                    <p className="leading-relaxed">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-role-gold mr-2">
                            Sampel Awal Season
                        </span>
                        Data resmi {activeRankMeta.label} masih sangat terbatas pasca reset season
                        ({activeRankHealth.zeroOrExtremeCount > 0
                            ? `${activeRankHealth.zeroOrExtremeCount} hero 0%/100% WR`
                            : `rentang WR ${activeRankHealth.minWr.toFixed(0)}%–${activeRankHealth.maxWr.toFixed(0)}%`}).
                    </p>
                    <button
                        type="button"
                        onClick={() => setRankBracket(liveDefaultRank)}
                        className="self-start sm:self-auto rounded border border-role-gold/50 bg-role-gold/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-role-gold hover:bg-role-gold hover:text-[#090a0d] transition-colors shrink-0"
                    >
                        Gunakan {RANK_BRACKET_META[liveDefaultRank].shortLabel}
                    </button>
                </div>
            )}

            {/* Open Patch Highlights Ticker (Hairline dividers, zero truncation at desktop) */}
            <nav
                aria-label="Sorotan patch terbaru"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border-y border-white/8 divide-y sm:divide-y-0 sm:gap-y-0 sm:[&>*:nth-child(even)]:border-l xl:divide-x xl:divide-white/8 sm:[&>*:nth-child(n+3)]:border-t xl:[&>*:nth-child(n+3)]:border-t-0"
            >
                {PATCH_HIGHLIGHTS.map((item) => (
                    <Link
                        key={item.tag}
                        href={item.href}
                        className="group flex items-center justify-between gap-2.5 px-3 py-2.5 border-white/8 transition-colors hover:bg-white/3"
                    >
                        <div className="flex items-baseline gap-2 min-w-0">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-role-gold shrink-0">
                                {item.tag}
                            </span>
                            <span className="text-xs font-medium text-ink-secondary group-hover:text-white leading-snug">
                                {item.label}
                            </span>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted/70 group-hover:text-role-gold shrink-0 transition-colors" />
                    </Link>
                ))}
            </nav>

            {/* Main Tactical Split: Leaderboard (Left) + Draft & Priority Bans (Right) */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                {/* ==================== LEFT: META LEADERBOARD ==================== */}
                <section aria-label="Tabel peringkat meta hero" className="min-w-0 lg:col-span-8 space-y-3">
                    {/* Open Filter Toolbar */}
                    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
                        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5 xl:pb-0">
                            <button
                                type="button"
                                aria-pressed={roleFilter === "all"}
                                onClick={() => setRoleFilter("all")}
                                className={cn(
                                    "rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors shrink-0",
                                    roleFilter === "all"
                                        ? "bg-surface-3 text-white"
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

                        <div className="flex items-center gap-2 shrink-0">
                            <button
                                type="button"
                                aria-pressed={onlyPatch}
                                onClick={() => setOnlyPatch((v) => !v)}
                                className={cn(
                                    "inline-flex h-9 items-center gap-1 rounded-md border px-2.5 font-mono text-[10.5px] font-bold uppercase transition-colors shrink-0",
                                    onlyPatch
                                        ? "border-role-gold/55 bg-role-gold/12 text-role-gold"
                                        : "border-white/10 bg-surface-1 text-ink-muted hover:text-white"
                                )}
                                title={`Filter hero yang disesuaikan di Patch ${SYNC_INFO.patchVersion}`}
                            >
                                <span className={cn("h-1.5 w-1.5 rounded-full", onlyPatch ? "bg-role-gold" : "bg-ink-muted/60")} aria-hidden="true" />
                                <span>{SYNC_INFO.patchVersion}</span>
                            </button>

                            <div className="relative flex-1 xl:w-48 min-w-0">
                                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                                <label htmlFor="home-hero-search" className="sr-only">
                                    Filter nama hero
                                </label>
                                <input
                                    id="home-hero-search"
                                    name="homeHeroSearch"
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Filter hero..."
                                    className="h-9 w-full rounded-md border border-white/10 bg-surface-1 pl-8 pr-7 text-xs text-white placeholder:text-ink-muted focus:border-role-gold focus:outline-none"
                                />
                                {query && (
                                    <button
                                        type="button"
                                        onClick={() => setQuery("")}
                                        aria-label="Hapus filter hero"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-muted hover:text-white"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Crisp Hairline Data Table */}
                    <div className="surface-panel overflow-x-auto rounded-lg">
                        <table className="w-full border-collapse text-left">
                            <thead>
                                <tr className="surface-header text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                    <th scope="col" className="hidden sm:table-cell w-10 py-3 pl-3 pr-1 text-center">
                                        #
                                    </th>
                                    <th scope="col" className="py-3 px-2.5">
                                        Hero
                                    </th>
                                    <th scope="col" className="hidden sm:table-cell py-3 px-2 whitespace-nowrap">
                                        Lane
                                    </th>
                                    <th
                                        scope="col"
                                        aria-sort={getAriaSort("tier")}
                                        className="py-3 px-2 text-center whitespace-nowrap"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => handleSort("tier")}
                                            className={cn(
                                                "inline-flex items-center gap-0.5 uppercase hover:text-white whitespace-nowrap",
                                                sortCol === "tier" && "text-role-gold"
                                            )}
                                        >
                                            <span>Tier</span>
                                            {sortCol === "tier" &&
                                                (sortAsc ? (
                                                    <ArrowUp className="h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="h-3 w-3" />
                                                ))}
                                        </button>
                                    </th>
                                    <th
                                        scope="col"
                                        aria-sort={getAriaSort("winRate")}
                                        className="py-3 px-2.5 text-right whitespace-nowrap"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => handleSort("winRate")}
                                            className={cn(
                                                "inline-flex items-center justify-end gap-0.5 uppercase hover:text-white whitespace-nowrap",
                                                sortCol === "winRate" && "text-role-gold"
                                            )}
                                        >
                                            <span className="xs:hidden">WR</span>
                                            <span className="hidden xs:inline">Win Rate</span>
                                            {sortCol === "winRate" &&
                                                (sortAsc ? (
                                                    <ArrowUp className="h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="h-3 w-3" />
                                                ))}
                                        </button>
                                    </th>
                                    <th
                                        scope="col"
                                        aria-sort={getAriaSort("banRate")}
                                        className="hidden sm:table-cell py-3 px-2 text-right whitespace-nowrap"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => handleSort("banRate")}
                                            className={cn(
                                                "inline-flex items-center justify-end gap-0.5 uppercase hover:text-white whitespace-nowrap",
                                                sortCol === "banRate" && "text-role-gold"
                                            )}
                                        >
                                            <span>Ban</span>
                                            {sortCol === "banRate" &&
                                                (sortAsc ? (
                                                    <ArrowUp className="h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="h-3 w-3" />
                                                ))}
                                        </button>
                                    </th>
                                    <th
                                        scope="col"
                                        aria-sort={getAriaSort("pickRate")}
                                        className="hidden md:table-cell py-3 pl-2 pr-3.5 text-right whitespace-nowrap"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => handleSort("pickRate")}
                                            className={cn(
                                                "inline-flex items-center justify-end gap-0.5 uppercase hover:text-white whitespace-nowrap",
                                                sortCol === "pickRate" && "text-role-gold"
                                            )}
                                        >
                                            <span>Pick</span>
                                            {sortCol === "pickRate" &&
                                                (sortAsc ? (
                                                    <ArrowUp className="h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="h-3 w-3" />
                                                ))}
                                        </button>
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-white/5.5 text-xs">
                                {tableHeroes.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="py-10 text-center text-xs text-ink-muted">
                                            Tidak ada hero yang cocok dengan filter saat ini.
                                        </td>
                                    </tr>
                                ) : (
                                    tableHeroes.slice(0, limit).map((hero, idx) => {
                                        const wrBarWidth = Math.min(
                                            100,
                                            Math.max(12, ((hero.stats.winRate - 44) / 16) * 100)
                                        );
                                        const isHighWr = hero.stats.winRate >= 52;

                                        return (
                                            <tr
                                                key={hero.slug}
                                                onClick={() => router.push(`/heroes/${hero.slug}`)}
                                                className="group cursor-pointer transition-colors hover:bg-white/3"
                                            >
                                                <td className="hidden sm:table-cell py-2.5 pl-3 pr-1 text-center font-mono text-[11px] text-ink-muted tabular-nums">
                                                    {idx + 1}
                                                </td>
                                                <td className="py-2.5 px-2.5">
                                                    <Link
                                                        href={`/heroes/${hero.slug}`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="flex items-center gap-2.5 min-w-0"
                                                    >
                                                        <HeroAvatar hero={hero} size="sm" />
                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-1.5">
                                                                <span className="truncate font-semibold text-ink-primary group-hover:text-role-gold transition-colors">
                                                                    {hero.name}
                                                                </span>
                                                                <PatchBadge status={hero.patchStatus} compact />
                                                            </div>
                                                            <p className="truncate text-[10.5px] text-ink-muted">
                                                                {hero.classes.join(" / ")}
                                                                <span className="sm:hidden text-ink-secondary">
                                                                    {" "}
                                                                    · {ROLE_META[hero.roles[0]].shortLabel}
                                                                </span>
                                                            </p>
                                                        </div>
                                                    </Link>
                                                </td>
                                                <td className="hidden sm:table-cell py-2.5 px-2">
                                                    <RolePill role={hero.roles[0]} compact />
                                                </td>
                                                <td className="py-2.5 px-2 text-center">
                                                    <TierBadge tier={hero.tier} size="xs" />
                                                </td>
                                                <td className="py-2.5 px-2.5 text-right whitespace-nowrap">
                                                    <div className="inline-flex flex-col items-end gap-1">
                                                        <span
                                                            className={cn(
                                                                "font-mono text-xs font-bold tabular-nums",
                                                                isHighWr ? "text-positive" : "text-ink-primary"
                                                            )}
                                                        >
                                                            {hero.stats.winRate.toFixed(1)}%
                                                        </span>
                                                        <span className="sm:hidden font-mono text-[10px] text-enemy tabular-nums leading-none whitespace-nowrap">
                                                            Ban {hero.stats.banRate.toFixed(1)}%
                                                        </span>
                                                        <span className="hidden sm:block h-0.75 w-14 overflow-hidden rounded-full bg-white/8">
                                                            <span
                                                                className={cn(
                                                                    "block h-full",
                                                                    isHighWr ? "bg-positive" : "bg-role-mid"
                                                                )}
                                                                style={{ width: `${wrBarWidth}%` }}
                                                            />
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="hidden sm:table-cell py-2.5 px-2 text-right font-mono text-xs tabular-nums text-enemy whitespace-nowrap">
                                                    {hero.stats.banRate.toFixed(1)}%
                                                </td>
                                                <td className="hidden md:table-cell py-2.5 pl-2 pr-3.5 text-right font-mono text-xs tabular-nums text-ink-secondary whitespace-nowrap">
                                                    {hero.stats.pickRate.toFixed(1)}%
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>

                        {/* Pagination Bar */}
                        <div className="flex items-center justify-between gap-2 border-t border-white/8 bg-surface-0/70 px-3 py-2.5 text-[11px] text-ink-muted whitespace-nowrap">
                            <span className="font-mono tabular-nums">
                                {Math.min(limit, tableHeroes.length)}/{tableHeroes.length}
                                <span className="hidden xs:inline"> hero</span>
                            </span>
                            <div className="flex items-center gap-3.5">
                                {limit < tableHeroes.length && (
                                    <button
                                        type="button"
                                        onClick={() => setLimit((n) => n + 20)}
                                        className="font-semibold text-role-gold hover:underline"
                                    >
                                        +20 Lagi
                                    </button>
                                )}
                                <Link
                                    href="/heroes"
                                    className="font-semibold text-ink-primary hover:text-role-gold transition-colors"
                                >
                                    Semua<span className="hidden xs:inline"> {HEROES.length} Hero</span> →
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== RIGHT: QUICK DRAFT & PRIORITY BANS ==================== */}
                <aside aria-label="Pintasan draft dan daftar ban" className="min-w-0 lg:col-span-4 space-y-5">
                    {/* Quick Draft Launcher — Clean 5-row vertical list (no awkward stretched Roamer) */}
                    <section className="space-y-2.5">
                        <div className="flex items-center justify-between border-b border-white/8 pb-2">
                            <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-white">
                                <Swords className="h-3.5 w-3.5 text-role-gold shrink-0" />
                                <span>Quick Draft Counter</span>
                            </h2>
                            <span className="font-mono text-[10px] text-ink-muted">5V5</span>
                        </div>

                        <div className="divide-y divide-white/6 rounded-lg border border-white/8 bg-surface-1 overflow-hidden">
                            {ROLE_LIST.map((role) => (
                                <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => launchDraftWithRole(role.id)}
                                    className="group flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left transition-colors hover:bg-white/4"
                                >
                                    <span className="flex items-center gap-2.5 min-w-0">
                                        <LaneIcon
                                            role={role.id}
                                            className={cn("h-4 w-4 shrink-0", role.colorClass)}
                                        />
                                        <span className="text-xs font-semibold text-ink-primary group-hover:text-white truncate">
                                            {role.label}
                                        </span>
                                    </span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-role-gold shrink-0 transition-colors" />
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Priority Ban List (8 heroes to balance table height cleanly) */}
                    <section className="space-y-2.5">
                        <div className="flex items-center justify-between border-b border-white/8 pb-2">
                            <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-white">
                                <Ban className="h-3.5 w-3.5 text-enemy shrink-0" />
                                <span>Prioritas Ban ({activeRankMeta.shortLabel})</span>
                            </h2>
                            <Link
                                href="/draft?tab=ban"
                                className="text-[11px] font-semibold text-role-gold hover:underline whitespace-nowrap"
                            >
                                Semua →
                            </Link>
                        </div>

                        <div className="divide-y divide-white/5.5 rounded-lg border border-white/8 bg-surface-1 overflow-hidden">
                            {topBans.map((hero, idx) => (
                                <Link
                                    key={hero.slug}
                                    href={`/heroes/${hero.slug}`}
                                    className="group flex items-center gap-2.5 px-3 py-2 transition-colors hover:bg-white/4"
                                >
                                    <span className="w-4 font-mono text-[11px] text-ink-muted tabular-nums shrink-0 text-center">
                                        {idx + 1}
                                    </span>
                                    <HeroAvatar hero={hero} size="xs" />
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5">
                                            <span className="truncate text-xs font-semibold text-white group-hover:text-role-gold transition-colors">
                                                {hero.name}
                                            </span>
                                            <TierBadge tier={hero.tier} size="xs" />
                                        </div>
                                        <div className="mt-0.5 flex items-center gap-1.5 min-w-0">
                                            <p className="truncate text-[10px] text-ink-muted">
                                                {ROLE_META[hero.roles[0]].shortLabel} · WR{" "}
                                                <span className="tabular-nums">{hero.stats.winRate.toFixed(1)}%</span>
                                            </p>
                                            <PatchBadge status={hero.patchStatus} compact />
                                        </div>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <span className="font-mono text-xs font-bold text-enemy tabular-nums">
                                            {hero.stats.banRate.toFixed(1)}%
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Utility Links */}
                    <div className="grid grid-cols-2 gap-2.5">
                        <Link
                            href="/battlefield"
                            className="surface-panel group rounded-lg p-3 transition-colors hover:border-white/10"
                        >
                            <Compass className="h-4 w-4 text-role-mid" />
                            <p className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-white group-hover:text-role-mid transition-colors">
                                Sanctum Island
                            </p>
                            <p className="text-[11px] text-ink-muted">
                                Peta objektif &amp; timing
                            </p>
                        </Link>

                        <Link
                            href="/battlefield?tab=items"
                            className="surface-panel group rounded-lg p-3 transition-colors hover:border-positive/50"
                        >
                            <ShieldAlert className="h-4 w-4 text-positive" />
                            <p className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-white group-hover:text-positive transition-colors">
                                Database Item
                            </p>
                            <p className="text-[11px] text-ink-muted">
                                {ITEMS.length} item &amp; efek pasif
                            </p>
                        </Link>
                    </div>
                </aside>
            </div>
        </div>
    );
}
