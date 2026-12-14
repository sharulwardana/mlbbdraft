"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, LayoutGrid, Search, Table2, X } from "lucide-react";
import {
    HEROES,
    HERO_MAP,
    HERO_RANK_STATS,
    RANK_BRACKET_META,
    RANK_BRACKET_ORDER,
    type RankBracket,
    TIER_ORDER,
    computeTierFromLiveStats,
} from "@/data/heroes";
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
            className="group relative block aspect-square overflow-hidden rounded-md border border-white/10 bg-[#121622] transition-all duration-200 hover:-translate-y-0.5 hover:border-role-gold/70 hover:shadow-[0_8px_20px_-6px_rgba(224,175,84,0.3)]"
        >
            {src && !imgFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={src}
                    alt={hero.name}
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-108"
                />
            ) : (
                <div className="relative flex h-full w-full items-center justify-center bg-[#141822]">
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                            backgroundImage:
                                "repeating-linear-gradient(135deg, #2b3346 0px, #2b3346 1px, transparent 1px, transparent 7px)",
                        }}
                    />
                    <span className="font-display text-2xl font-extrabold tracking-wider text-[#4b556b] group-hover:text-[#9aa5b8] transition-colors">
                        {initials}
                    </span>
                </div>
            )}

            {/* Bottom Scrim */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#07090e] via-[#07090e]/75 to-transparent" />

            {/* Top Left: Lane Symbol */}
            <span
                className={cn(
                    "absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded border border-white/10 bg-[#080a0f]/85 backdrop-blur-sm",
                    roleMeta.colorClass
                )}
                title={roleMeta.label}
            >
                <LaneIcon role={primaryRole} className="h-3 w-3" />
            </span>

            {/* Top Right: Patch Status or Ban Warning */}
            <div className="absolute right-1.5 top-1.5 flex flex-col items-end gap-1">
                {hero.patchStatus && <PatchBadge status={hero.patchStatus} compact />}
                {hero.stats.banRate >= 35 && (
                    <span
                        className="rounded bg-rose-500/90 px-1 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-white leading-none"
                        title={`Ban Rate ${hero.stats.banRate}%`}
                    >
                        BAN {Math.round(hero.stats.banRate)}%
                    </span>
                )}
            </div>

            {/* Bottom Info Strip */}
            <div className="absolute inset-x-0 bottom-0 px-1.5 pb-1.5 pt-2">
                <p className="truncate text-[11px] xs:text-xs font-bold text-white leading-tight group-hover:text-role-gold transition-colors">
                    {hero.name}
                </p>
                <div className="mt-0.5 flex items-center justify-between gap-1 font-mono text-[9px] xs:text-[10px] tabular-nums leading-none">
                    <span className="truncate text-[#8d97aa]">{hero.classes[0]}</span>
                    <span
                        className={cn(
                            "font-bold shrink-0",
                            hero.stats.winRate >= 52 ? "text-emerald-400" : "text-[#c5cddb]"
                        )}
                    >
                        {hero.stats.winRate.toFixed(1)}%
                    </span>
                </div>
            </div>

            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 opacity-80"
                style={{ backgroundColor: hero.accentColor }}
            />
        </Link>
    );
}

export function TierBoard() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialRole = searchParams.get("role") as LaneRole | null;

    const [rankBracket, setRankBracket] = useState<RankBracket>("glory");
    const [roleFilter, setRoleFilter] = useState<LaneRole | "all">(
        initialRole && ROLE_META[initialRole] ? initialRole : "all"
    );
    const [classFilter, setClassFilter] = useState<HeroClass | "all">("all");
    const [onlyPatch2223, setOnlyPatch2223] = useState(false);
    const [search, setSearch] = useState("");
    const [viewMode, setViewMode] = useState<"matrix" | "table">("matrix");

    const activeRankMeta = RANK_BRACKET_META[rankBracket];

    const rankedHeroes = useMemo(() => {
        return HEROES.map((hero) => {
            if (rankBracket !== "glory") {
                const rs = HERO_RANK_STATS[hero.slug]?.[rankBracket];
                if (rs) {
                    return {
                        ...hero,
                        stats: { ...hero.stats, ...rs },
                        tier: computeTierFromLiveStats(rs.winRate, rs.banRate, hero.tier, rs.pickRate),
                    };
                }
            }
            return hero;
        });
    }, [rankBracket]);

    const filteredHeroes = useMemo(() => {
        const q = search.trim().toLowerCase();
        return rankedHeroes
            .filter((hero) => {
                if (roleFilter !== "all" && !hero.roles.includes(roleFilter)) return false;
                if (classFilter !== "all" && !hero.classes.includes(classFilter))
                    return false;
                if (onlyPatch2223 && !hero.patchStatus) return false;
                if (q && !hero.name.toLowerCase().includes(q)) return false;
                return true;
            })
            .sort((a, b) => {
                const tierDiff = TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier);
                return tierDiff !== 0 ? tierDiff : b.stats.winRate - a.stats.winRate;
            });
    }, [rankedHeroes, roleFilter, classFilter, onlyPatch2223, search]);

    const groupedByTier = useMemo(() => {
        return TIER_ORDER.map((tier) => ({
            tier,
            heroes: filteredHeroes.filter((h) => h.tier === tier),
        })).filter((group) => group.heroes.length > 0);
    }, [filteredHeroes]);

    return (
        <div className="space-y-4">
            {/* Control Bar */}
            <div className="surface-panel flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 rounded-lg p-2.5">
                {/* Left: Lane Tabs */}
                <div className="flex flex-wrap items-center gap-1">
                    <button
                        type="button"
                        onClick={() => setRoleFilter("all")}
                        className={cn(
                            "rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition shrink-0",
                            roleFilter === "all"
                                ? "bg-role-gold text-[#080a0f] font-bold"
                                : "text-[#8a94a6] hover:bg-white/5 hover:text-white"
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
                                onClick={() => setRoleFilter(role.id)}
                                className={cn(
                                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition shrink-0",
                                    active
                                        ? cn("bg-white/10 ring-1 ring-inset ring-white/10", role.colorClass)
                                        : "text-[#8a94a6] hover:bg-white/5 hover:text-white"
                                )}
                            >
                                <LaneIcon role={role.id} className="h-3.5 w-3.5 shrink-0" />
                                <span>{role.shortLabel}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Right: Rank + Patch Filter + Search + Class + View Switcher */}
                <div className="flex flex-wrap items-center gap-2">
                    {/* Rank Bracket (5 Tier Resmi Moonton) */}
                    <div className="inline-flex flex-wrap items-center rounded-md border border-white/10 bg-[#080a0f] p-0.5">
                        {RANK_BRACKET_ORDER.map((bracket) => {
                            const meta = RANK_BRACKET_META[bracket];
                            const active = rankBracket === bracket;
                            return (
                                <button
                                    key={bracket}
                                    type="button"
                                    onClick={() => setRankBracket(bracket)}
                                    title={meta.label + " (" + meta.range + ")"}
                                    className={cn(
                                        "rounded px-2 py-1 font-mono text-[10px] font-bold uppercase whitespace-nowrap transition",
                                        active
                                            ? meta.isHonorBattlefield
                                                ? "bg-role-gold text-[#080a0f]"
                                                : "bg-white/15 text-white"
                                            : "text-[#7c8698] hover:text-white"
                                    )}
                                >
                                    {meta.shortLabel}
                                </button>
                            );
                        })}
                    </div>

                    <button
                        type="button"
                        onClick={() => setOnlyPatch2223((v) => !v)}
                        className={cn(
                            "inline-flex items-center gap-1 rounded-md border px-2 py-1.5 font-mono text-[10px] font-bold uppercase transition shrink-0",
                            onlyPatch2223
                                ? "border-role-gold/50 bg-role-gold/15 text-role-gold"
                                : "border-white/10 bg-[#080a0f] text-[#8a94a6] hover:text-white"
                        )}
                    >
                        <Flame className="h-3 w-3" />
                        <span>2.2.23</span>
                    </button>

                    <div className="relative flex-1 min-w-36 xl:flex-none xl:w-44">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7485]" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari hero..."
                            className="w-full rounded-md border border-white/10 bg-[#080a0f] py-1.5 pl-8 pr-7 text-xs text-white placeholder:text-[#636c7d] focus:border-role-gold focus:outline-none"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Hapus pencarian"
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6b7485] hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>

                    <FilterSelect
                        value={classFilter}
                        onChange={(val) => setClassFilter(val)}
                        ariaLabel="Filter class hero"
                        align="right"
                        className="w-36 shrink-0"
                        options={HERO_CLASSES.map((cls) => ({
                            value: cls,
                            label: cls === "all" ? "Semua Class" : cls,
                        }))}
                    />

                    {/* Matrix / Table Toggle */}
                    <div className="inline-flex rounded-md border border-white/10 bg-[#080a0f] p-0.5 shrink-0">
                        <button
                            type="button"
                            onClick={() => setViewMode("matrix")}
                            className={cn(
                                "inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold transition",
                                viewMode === "matrix"
                                    ? "bg-white/12 text-white"
                                    : "text-[#7c8698] hover:text-white"
                            )}
                            title="Visual Tier Matrix"
                        >
                            <LayoutGrid className="h-3.5 w-3.5" />
                            <span className="hidden xs:inline">Matrix</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setViewMode("table")}
                            className={cn(
                                "inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold transition",
                                viewMode === "table"
                                    ? "bg-white/12 text-white"
                                    : "text-[#7c8698] hover:text-white"
                            )}
                            title="Tabel Statistik & Counter"
                        >
                            <Table2 className="h-3.5 w-3.5" />
                            <span className="hidden xs:inline">Tabel</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Info Aturan Battlefield & Penyesuaian Skill per Rank */}
            <div
                className={cn(
                    "rounded-lg border px-3 py-2 text-[11px] leading-snug flex flex-col sm:flex-row sm:items-center justify-between gap-2",
                    activeRankMeta.isHonorBattlefield
                        ? "border-role-gold/35 bg-role-gold/8 text-[#eceff6]"
                        : "border-white/8 bg-[#0b0e16] text-[#aeb7c8]"
                )}
            >
                <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                        <span
                            className={cn(
                                "rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase",
                                activeRankMeta.isHonorBattlefield
                                    ? "bg-role-gold/20 text-role-gold"
                                    : "bg-white/10 text-white"
                            )}
                        >
                            {activeRankMeta.label}
                        </span>
                        <span className="font-mono text-[10px] text-[#8d97aa]">
                            {activeRankMeta.range} · {activeRankMeta.banRule}
                        </span>
                    </div>
                    <p>{activeRankMeta.battlefieldNote} {activeRankMeta.skillNote}</p>
                </div>
            </div>

            {filteredHeroes.length === 0 ? (
                <div className="surface-panel rounded-lg p-10 text-center text-xs text-[#848e9f]">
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
                                        "flex md:flex-col items-center justify-between md:justify-center gap-1 px-3.5 py-2.5 md:w-24 lg:w-28 md:py-4 shrink-0",
                                        style.spine
                                    )}
                                >
                                    <span className="font-display text-2xl md:text-4xl font-extrabold tracking-wide leading-none">
                                        {tier}
                                    </span>
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-85">
                                        {heroes.length} Hero
                                    </span>
                                </div>

                                <motion.div
                                    layout
                                    className="flex-1 min-w-0 grid grid-cols-2 xs:grid-cols-3 ml:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-9 4k:grid-cols-11 gap-2.5 p-3"
                                >
                                    <AnimatePresence mode="popLayout">
                                        {heroes.map((hero) => (
                                            <motion.div
                                                key={hero.slug}
                                                layout
                                                initial={{ opacity: 0, scale: 0.96 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                transition={{ duration: 0.15 }}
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
                            <tr className="surface-header text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                                <th className="hidden xs:table-cell w-9 py-3 pl-3 pr-1 text-center">#</th>
                                <th className="py-3 px-2">Hero</th>
                                <th className="hidden xs:table-cell py-3 px-2">Lane</th>
                                <th className="py-3 px-2 text-center">Tier</th>
                                <th className="py-3 px-2 text-right">Win Rate</th>
                                <th className="hidden sm:table-cell py-3 px-2 text-right">
                                    Ban Rate
                                </th>
                                <th className="hidden md:table-cell py-3 px-2 text-right">
                                    Pick Rate
                                </th>
                                <th className="hidden lg:table-cell py-3 pl-3 pr-3.5">
                                    Counter Terkuat
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-white/5 text-xs">
                            {filteredHeroes.map((hero, idx) => {
                                const counters = getQuickCounters(hero);
                                const isHighWr = hero.stats.winRate >= 52;
                                const wrBar = Math.min(
                                    100,
                                    Math.max(12, ((hero.stats.winRate - 44) / 15) * 100)
                                );

                                return (
                                    <tr
                                        key={hero.slug}
                                        onClick={() => router.push(`/heroes/${hero.slug}`)}
                                        className="group cursor-pointer transition-colors hover:bg-white/4"
                                    >
                                        <td className="hidden xs:table-cell py-2.5 pl-3 pr-1 text-center font-mono text-[11px] text-[#6d7789] tabular-nums">
                                            {idx + 1}
                                        </td>
                                        <td className="py-2.5 px-2">
                                            <Link
                                                href={`/heroes/${hero.slug}`}
                                                onClick={(e) => e.stopPropagation()}
                                                className="flex items-center gap-2.5 min-w-0"
                                            >
                                                <HeroAvatar hero={hero} size="sm" />
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-1.5">
                                                        <p className="truncate font-semibold text-white group-hover:text-role-gold transition-colors">
                                                            {hero.name}
                                                        </p>
                                                        <PatchBadge status={hero.patchStatus} compact />
                                                    </div>
                                                    <p className="truncate text-[10px] text-[#7f899c]">
                                                        {hero.classes.join(" / ")}<span className="xs:hidden text-[#9aa5b8]"> · {ROLE_META[hero.roles[0]].shortLabel}</span>
                                                    </p>
                                                </div>
                                            </Link>
                                        </td>
                                        <td className="hidden xs:table-cell py-2.5 px-2">
                                            <RolePill role={hero.roles[0]} compact />
                                        </td>
                                        <td className="py-2.5 px-2 text-center">
                                            <TierBadge tier={hero.tier} size="xs" />
                                        </td>
                                        <td className="py-2.5 px-2 text-right">
                                            <div className="inline-flex flex-col items-end gap-1">
                                                <span
                                                    className={cn(
                                                        "font-mono font-bold tabular-nums",
                                                        isHighWr ? "text-emerald-400" : "text-[#d5dce8]"
                                                    )}
                                                >
                                                    {hero.stats.winRate.toFixed(1)}%
                                                </span>
                                                <span className="sm:hidden font-mono text-[10px] text-rose-400/90 tabular-nums leading-none">
                                                    Ban {hero.stats.banRate.toFixed(1)}%
                                                </span>
                                                <span className="hidden sm:block h-1 w-14 overflow-hidden rounded-full bg-white/10">
                                                    <span
                                                        className={cn(
                                                            "block h-full rounded-full",
                                                            isHighWr ? "bg-emerald-400" : "bg-role-mid"
                                                        )}
                                                        style={{ width: `${wrBar}%` }}
                                                    />
                                                </span>
                                            </div>
                                        </td>
                                        <td className="hidden sm:table-cell py-2.5 px-2 text-right font-mono tabular-nums text-rose-400">
                                            {hero.stats.banRate.toFixed(1)}%
                                        </td>
                                        <td className="hidden md:table-cell py-2.5 px-2 text-right font-mono tabular-nums text-[#9aa5b8]">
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
                                                        className="transition hover:scale-110"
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
