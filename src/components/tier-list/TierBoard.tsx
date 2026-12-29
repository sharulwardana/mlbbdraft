"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, RefreshCw, Search, Table2, X } from "lucide-react";
import {
    DEFAULT_META_RANK,
    HEROES,
    HERO_MAP,
    RANK_BRACKET_HEALTH,
    RANK_BRACKET_META,
    RANK_BRACKET_ORDER,
    type RankBracket,
    SYNC_INFO,
    TIER_ORDER,
    computeTierFromLiveStats,
} from "@/data/heroes";
import { useLiveMetaStats } from "@/hooks/useLiveMetaStats";
import { HERO_PORTRAITS } from "@/data/hero-portraits";
import { ROLE_LIST, ROLE_META } from "@/data/emblems";
import { LaneIcon } from "@/components/icons/LaneIcons";
import {
    HeroAvatar,
    RolePill,
    TIER_STYLES,
    TierBadge,
} from "@/components/heroes/HeroAvatar";
import { PatchBadge } from "@/components/heroes/PatchBadge";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { cn } from "@/lib/utils";
import { Hero, HeroClass, LaneRole } from "@/types/mlbb";

const HERO_CLASSES: (HeroClass | "all")[] = [
    "all",
    "Marksman",
    "Fighter",
    "Assassin",
    "Mage",
    "Tank",
    "Support",
];

function getQuickCounters(hero: Hero): Hero[] {
    const direct = hero.counters.weakAgainst
        .map((ref) => HERO_MAP[ref.heroSlug])
        .filter((h): h is Hero => Boolean(h));
    if (direct.length > 0) return direct.slice(0, 3);

    return HEROES.filter(
        (other) =>
            other.slug !== hero.slug &&
            other.tags.some((tag) => hero.weakAgainstTags.includes(tag))
    )
        .sort((a, b) => b.stats.winRate - a.stats.winRate)
        .slice(0, 3);
}

function PortraitTile({ hero }: { hero: Hero }) {
    const [imgFailed, setImgFailed] = useState(false);
    const src = hero.image ?? HERO_PORTRAITS[hero.slug];
    const primaryRole = hero.roles[0];
    const roleMeta = ROLE_META[primaryRole];

    const initials = hero.name
        .split(/[\s.-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("");

    return (
        <Link
            href={`/heroes/${hero.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-md border border-white/10 bg-surface-2 transition-colors hover:border-role-gold/75"
        >
            {/* Square Artwork Area — kept clear of center face */}
            <div className="relative aspect-square w-full overflow-hidden bg-surface-1">
                {src && !imgFailed ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={src}
                        alt={hero.name}
                        loading="lazy"
                        onError={() => setImgFailed(true)}
                        className="h-full w-full object-cover object-[50%_18%] transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-surface-2">
                        <span className="font-display text-2xl font-extrabold tracking-wider text-ink-muted group-hover:text-ink-primary transition-colors">
                            {initials}
                        </span>
                    </div>
                )}

                {/* Bottom legibility scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-[#090a0d] via-[#090a0d]/70 to-transparent" />

                {/* Top Left: Lane Symbol (opaque backing) */}
                <span
                    className={cn(
                        "absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-sm border border-white/15 bg-[#090a0d]/88",
                        roleMeta.colorClass
                    )}
                    title={roleMeta.label}
                >
                    <LaneIcon role={primaryRole} className="h-3 w-3" />
                </span>

                {/* Top Right: Opaque Patch Status (kept high-contrast, no collision with BAN%) */}
                {hero.patchStatus && (
                    <div className="absolute right-1.5 top-1.5">
                        <PatchBadge status={hero.patchStatus} compact />
                    </div>
                )}

                {/* Bottom Name Overlay */}
                <div className="absolute inset-x-0 bottom-0 px-1.5 pb-1.5 pt-2">
                    <p className="truncate text-[11px] xs:text-xs font-bold text-white leading-tight group-hover:text-role-gold transition-colors">
                        {hero.name}
                    </p>
                </div>
            </div>

            {/* Clean Footer Telemetry Strip (keeps BAN% off hero faces!) */}
            <div className="flex items-center justify-between gap-1 border-t border-white/6 bg-surface-0 px-1.5 py-1 font-mono text-[9.5px] tabular-nums leading-none">
                <span
                    className={cn(
                        "font-bold shrink-0",
                        hero.stats.winRate >= 52 ? "text-positive" : "text-ink-secondary"
                    )}
                >
                    {hero.stats.winRate.toFixed(1)}%
                </span>
                {hero.stats.banRate >= 25 ? (
                    <span className="truncate font-bold text-enemy" title={`Ban Rate ${hero.stats.banRate}%`}>
                        B {Math.round(hero.stats.banRate)}%
                    </span>
                ) : (
                    <span className="truncate text-ink-muted">{hero.classes[0]}</span>
                )}
            </div>
        </Link>
    );
}

export function TierBoard() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialRole = searchParams.get("role") as LaneRole | null;

    const [rankBracket, setRankBracket] = useState<RankBracket>(DEFAULT_META_RANK);
    const [roleFilter, setRoleFilter] = useState<LaneRole | "all">(
        initialRole && ROLE_META[initialRole] ? initialRole : "all"
    );
    const [classFilter, setClassFilter] = useState<HeroClass | "all">("all");
    const [onlyPatch, setOnlyPatch] = useState(false);
    const [search, setSearch] = useState("");
    const [viewMode, setViewMode] = useState<"matrix" | "table">("matrix");

    const { rankStats, source: metaSource, isRefreshing, refresh } = useLiveMetaStats();
    const activeRankMeta = RANK_BRACKET_META[rankBracket];
    const activeRankHealth = RANK_BRACKET_HEALTH[rankBracket];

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

    const filteredHeroes = useMemo(() => {
        const q = search.trim().toLowerCase();
        return rankedHeroes
            .filter((hero) => {
                if (roleFilter !== "all" && !hero.roles.includes(roleFilter)) return false;
                if (classFilter !== "all" && !hero.classes.includes(classFilter))
                    return false;
                if (onlyPatch && !hero.patchStatus) return false;
                if (q && !hero.name.toLowerCase().includes(q)) return false;
                return true;
            })
            .sort((a, b) => {
                const tierDiff = TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier);
                return tierDiff !== 0 ? tierDiff : b.stats.winRate - a.stats.winRate;
            });
    }, [rankedHeroes, roleFilter, classFilter, onlyPatch, search]);

    const groupedByTier = useMemo(() => {
        return TIER_ORDER.map((tier) => ({
            tier,
            heroes: filteredHeroes.filter((h) => h.tier === tier),
        })).filter((group) => group.heroes.length > 0);
    }, [filteredHeroes]);

    return (
        <div className="space-y-4">
            {activeRankHealth.isLowSample && (
                <div
                    role="status"
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-md border border-role-gold/35 bg-role-gold/8 px-3.5 py-2.5 text-xs text-ink-primary"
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
                        onClick={() => setRankBracket(DEFAULT_META_RANK)}
                        className="self-start sm:self-auto rounded border border-role-gold/50 bg-role-gold/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-role-gold hover:bg-role-gold hover:text-[#090a0d] transition-colors shrink-0"
                    >
                        Gunakan {RANK_BRACKET_META[DEFAULT_META_RANK].shortLabel}
                    </button>
                </div>
            )}

            {/* Control Bar */}
            <div className="surface-panel space-y-2.5 rounded-lg p-2.5">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
                    {/* Lane Tabs */}
                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                        <button
                            type="button"
                            aria-pressed={roleFilter === "all"}
                            onClick={() => setRoleFilter("all")}
                            className={cn(
                                "rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors shrink-0",
                                roleFilter === "all"
                                    ? "bg-role-gold text-[#090a0d] font-bold"
                                    : "text-ink-muted hover:bg-white/5 hover:text-white"
                            )}
                        >
                            Semua
                        </button>

                        {ROLE_LIST.map((role) => {
                            const active = roleFilter === role.id;
                            return (
                                <button
                                    key={role.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setRoleFilter(role.id)}
                                    className={cn(
                                        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors shrink-0",
                                        active
                                            ? cn("bg-surface-2 ring-1 ring-inset ring-white/12", role.colorClass)
                                            : "text-ink-muted hover:bg-white/5 hover:text-white"
                                    )}
                                >
                                    <LaneIcon role={role.id} className="h-3.5 w-3.5 shrink-0" />
                                    <span>{role.shortLabel}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Rank Switch + Patch + Search + Class + View */}
                    <div className="flex flex-wrap items-center gap-2">
                        <div
                            role="group"
                            aria-label="Filter rank"
                            className="hidden sm:inline-flex items-center rounded-md border border-white/10 bg-surface-0 p-0.5"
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
                                            "rounded-sm px-2 py-1 font-mono text-[10px] font-bold uppercase whitespace-nowrap transition-colors",
                                            active
                                                ? meta.isHonorBattlefield
                                                    ? "bg-role-gold text-[#090a0d]"
                                                    : "bg-surface-3 text-white"
                                                : "text-ink-muted hover:text-white"
                                        )}
                                    >
                                        {meta.shortLabel}
                                    </button>
                                );
                            })}
                        </div>

                        <FilterSelect
                            value={rankBracket}
                            onChange={(val) => setRankBracket(val)}
                            ariaLabel="Pilih tier rank"
                            className="sm:hidden w-28 shrink-0"
                            options={RANK_BRACKET_ORDER.map((b) => ({
                                value: b,
                                label: RANK_BRACKET_META[b].shortLabel,
                            }))}
                        />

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
                                "inline-flex h-9 items-center gap-1 rounded-md border px-2 font-mono text-[10px] font-bold uppercase transition-colors shrink-0 disabled:opacity-60",
                                metaSource === "live"
                                    ? "border-positive/40 bg-positive/10 text-positive hover:bg-positive/20"
                                    : "border-white/10 bg-surface-0 text-ink-secondary hover:text-white"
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

                        <button
                            type="button"
                            aria-pressed={onlyPatch}
                            onClick={() => setOnlyPatch((v) => !v)}
                            className={cn(
                                "inline-flex h-9 items-center gap-1 rounded-md border px-2 font-mono text-[10px] font-bold uppercase transition-colors shrink-0",
                                onlyPatch
                                    ? "border-role-gold/55 bg-role-gold/12 text-role-gold"
                                    : "border-white/10 bg-surface-0 text-ink-muted hover:text-white"
                            )}
                        >
                            <span className={cn("h-1.5 w-1.5 rounded-full", onlyPatch ? "bg-role-gold" : "bg-ink-muted/60")} aria-hidden="true" />
                            <span>{SYNC_INFO.patchVersion}</span>
                        </button>

                        <div className="relative flex-1 min-w-32 sm:min-w-40 xl:flex-none xl:w-44">
                            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                            <label htmlFor="tier-hero-search" className="sr-only">
                                Cari hero di tier list
                            </label>
                            <input
                                id="tier-hero-search"
                                name="tierHeroSearch"
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari hero..."
                                className="h-9 w-full rounded-md border border-white/10 bg-surface-0 pl-8 pr-7 text-xs text-white placeholder:text-ink-muted focus:border-role-gold focus:outline-none"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    aria-label="Hapus pencarian"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-muted hover:text-white"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <FilterSelect
                                value={classFilter}
                                onChange={(val) => setClassFilter(val)}
                                ariaLabel="Filter class hero"
                                className="flex-1 sm:flex-none sm:w-36"
                                options={HERO_CLASSES.map((cls) => ({
                                    value: cls,
                                    label: cls === "all" ? "Semua Class" : cls,
                                }))}
                            />

                            {/* Matrix / Table Toggle */}
                            <div className="inline-flex h-9 items-center rounded-md border border-white/10 bg-surface-0 p-0.5 shrink-0">
                                <button
                                    type="button"
                                    aria-pressed={viewMode === "matrix"}
                                    onClick={() => setViewMode("matrix")}
                                    className={cn(
                                        "inline-flex h-full items-center gap-1 rounded-sm px-2.5 text-[11px] font-semibold transition-colors",
                                        viewMode === "matrix"
                                            ? "bg-surface-3 text-white"
                                            : "text-ink-muted hover:text-white"
                                    )}
                                    title="Visual Tier Matrix"
                                >
                                    <LayoutGrid className="h-3.5 w-3.5" />
                                    <span className="hidden xs:inline">Matrix</span>
                                </button>
                                <button
                                    type="button"
                                    aria-pressed={viewMode === "table"}
                                    onClick={() => setViewMode("table")}
                                    className={cn(
                                        "inline-flex h-full items-center gap-1 rounded-sm px-2.5 text-[11px] font-semibold transition-colors",
                                        viewMode === "table"
                                            ? "bg-surface-3 text-white"
                                            : "text-ink-muted hover:text-white"
                                    )}
                                    title="Tabel Statistik & Counter"
                                >
                                    <Table2 className="h-3.5 w-3.5" />
                                    <span className="hidden xs:inline">Tabel</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Active Rank Summary Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-y border-white/8 px-1 py-2 text-[11px] text-ink-secondary">
                <div className="flex flex-wrap items-center gap-2">
                    <span
                        className={cn(
                            "rounded-sm px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase",
                            activeRankMeta.isHonorBattlefield
                                ? "bg-role-gold/15 text-role-gold"
                                : "bg-surface-2 text-white"
                        )}
                    >
                        {activeRankMeta.label}
                    </span>
                    <span className="font-mono text-[10.5px] text-ink-secondary">
                        {activeRankMeta.range.replace(/\s*\(bigrank \d+\)/gi, "")} · {activeRankMeta.banRule}
                    </span>
                </div>
                {activeRankMeta.isHonorBattlefield && (
                    <span className="font-mono text-[10px] text-role-gold">
                        Honor Battlefield · Gold Lane +60%
                    </span>
                )}
            </div>

            {filteredHeroes.length === 0 ? (
                <div className="surface-panel rounded-lg p-10 text-center text-xs text-ink-muted">
                    Tidak ada hero yang sesuai dengan filter saat ini.
                </div>
            ) : viewMode === "matrix" ? (
                <div className="space-y-3">
                    {groupedByTier.map(({ tier, heroes }) => {
                        const style = TIER_STYLES[tier];
                        return (
                            <section
                                key={tier}
                                className="surface-panel flex flex-col md:flex-row overflow-hidden rounded-lg"
                            >
                                <div
                                    className={cn(
                                        "flex md:flex-col items-center justify-between md:justify-center gap-1 px-3.5 py-2 md:w-20 lg:w-24 md:py-4 shrink-0",
                                        style.spine
                                    )}
                                >
                                    <span className="font-display text-2xl md:text-4xl font-extrabold tracking-wide leading-none">
                                        {tier}
                                    </span>
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-85 whitespace-nowrap">
                                        {heroes.length} Hero
                                    </span>
                                </div>

                                <motion.div
                                    layout
                                    className="flex-1 min-w-0 grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-10 4k:grid-cols-12 gap-2.5 p-3"
                                >
                                    <AnimatePresence mode="popLayout">
                                        {heroes.map((hero) => (
                                            <motion.div
                                                key={hero.slug}
                                                layout
                                                initial={{ opacity: 0, scale: 0.97 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.96 }}
                                                transition={{ duration: 0.14 }}
                                                className="min-w-0"
                                            >
                                                <PortraitTile hero={hero} />
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </motion.div>
                            </section>
                        );
                    })}
                </div>
            ) : (
                <div className="surface-panel overflow-x-auto rounded-lg">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="surface-header text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                                <th scope="col" className="hidden sm:table-cell w-10 py-3 pl-3 pr-1 text-center">#</th>
                                <th scope="col" className="py-3 px-2.5">Hero</th>
                                <th scope="col" className="hidden sm:table-cell py-3 px-2 whitespace-nowrap">Lane</th>
                                <th scope="col" className="py-3 px-2 text-center whitespace-nowrap">Tier</th>
                                <th scope="col" className="py-3 px-2.5 text-right whitespace-nowrap">Win Rate</th>
                                <th scope="col" className="hidden sm:table-cell py-3 px-2 text-right whitespace-nowrap">
                                    Ban Rate
                                </th>
                                <th scope="col" className="hidden md:table-cell py-3 px-2 text-right whitespace-nowrap">
                                    Pick Rate
                                </th>
                                <th scope="col" className="hidden lg:table-cell py-3 pl-3 pr-3.5 whitespace-nowrap">
                                    Counter Terkuat
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-white/5.5 text-xs">
                            {filteredHeroes.map((hero, idx) => {
                                const counters = getQuickCounters(hero);
                                const isHighWr = hero.stats.winRate >= 52;
                                const wrBar = Math.min(
                                    100,
                                    Math.max(12, ((hero.stats.winRate - 44) / 16) * 100)
                                );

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
                                                        <span className="truncate font-semibold text-white group-hover:text-role-gold transition-colors">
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
                                                        "font-mono font-bold tabular-nums",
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
                                                        style={{ width: `${wrBar}%` }}
                                                    />
                                                </span>
                                            </div>
                                        </td>
                                        <td className="hidden sm:table-cell py-2.5 px-2 text-right font-mono tabular-nums text-enemy whitespace-nowrap">
                                            {hero.stats.banRate.toFixed(1)}%
                                        </td>
                                        <td className="hidden md:table-cell py-2.5 px-2 text-right font-mono tabular-nums text-ink-secondary whitespace-nowrap">
                                            {hero.stats.pickRate.toFixed(1)}%
                                        </td>
                                        <td
                                            className="hidden lg:table-cell py-2.5 pl-3 pr-3.5"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <div className="flex items-center gap-1.5">
                                                {counters.map((counter) => (
                                                    <Link
                                                        key={counter.slug}
                                                        href={`/heroes/${counter.slug}`}
                                                        title={`Counter: ${counter.name}`}
                                                        className="transition-transform hover:scale-105"
                                                    >
                                                        <HeroAvatar hero={counter} size="xs" />
                                                    </Link>
                                                ))}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
