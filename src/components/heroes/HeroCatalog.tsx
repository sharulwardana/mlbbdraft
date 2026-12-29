"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { HEROES_LITE as HEROES, type HeroSummary, SYNC_INFO, TIER_ORDER } from "@/data/heroes-lite";
import { HERO_PORTRAITS } from "@/data/hero-portraits";
import { ROLE_LIST, ROLE_META } from "@/data/emblems";
import { LaneIcon } from "@/components/icons/LaneIcons";
import { TierBadge } from "@/components/heroes/HeroAvatar";
import { PatchBadge } from "@/components/heroes/PatchBadge";
import { FilterSelect } from "@/components/ui/FilterSelect";
import { cn } from "@/lib/utils";
import { HeroClass, LaneRole } from "@/types/mlbb";

const CLASSES: (HeroClass | "all")[] = [
    "all",
    "Marksman",
    "Fighter",
    "Assassin",
    "Mage",
    "Tank",
    "Support",
];

type SortKey = "tier" | "winRate" | "banRate" | "name" | "newest";

function RosterCard({ hero }: { hero: HeroSummary }) {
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
            className="group surface-panel flex flex-col overflow-hidden rounded-lg transition-colors hover:border-role-gold/65"
        >
            {/* Portrait Area */}
            <div className="relative aspect-4/3 w-full overflow-hidden bg-surface-2">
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
                        <span className="font-display text-3xl font-extrabold tracking-wider text-ink-muted group-hover:text-ink-primary transition-colors">
                            {initials}
                        </span>
                    </div>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-surface-1 to-transparent" />

                {hero.patchStatus && (
                    <div className="absolute left-1.5 top-1.5">
                        <PatchBadge status={hero.patchStatus} compact />
                    </div>
                )}
                <div className="absolute right-1.5 top-1.5">
                    <TierBadge tier={hero.tier} size="xs" />
                </div>
            </div>

            {/* Info Footer */}
            <div className="flex flex-col gap-1.5 p-2.5">
                <div className="min-w-0">
                    <p className="truncate text-xs xs:text-[13px] font-bold text-white group-hover:text-role-gold transition-colors leading-tight">
                        {hero.name}
                    </p>
                    <p className="truncate text-[10.5px] text-ink-muted">
                        {hero.classes.join(" / ")}
                    </p>
                </div>

                <div className="flex items-center justify-between gap-1 border-t border-white/6 pt-1.5">
                    <span
                        className={cn(
                            "inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide",
                            roleMeta.colorClass
                        )}
                    >
                        <LaneIcon role={primaryRole} className="h-3 w-3 shrink-0" />
                        <span>{roleMeta.shortLabel}</span>
                    </span>
                    <span
                        className={cn(
                            "font-mono text-[11px] font-bold tabular-nums",
                            hero.stats.winRate >= 52 ? "text-positive" : "text-ink-secondary"
                        )}
                    >
                        {hero.stats.winRate.toFixed(1)}%
                    </span>
                </div>
            </div>
        </Link>
    );
}

export function HeroCatalog() {
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState<LaneRole | "all">("all");
    const [classFilter, setClassFilter] = useState<HeroClass | "all">("all");
    const [onlyPatch, setOnlyPatch] = useState(false);
    const [sortBy, setSortBy] = useState<SortKey>("tier");

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();

        const list = HEROES.filter((hero) => {
            if (roleFilter !== "all" && !hero.roles.includes(roleFilter)) return false;
            if (classFilter !== "all" && !hero.classes.includes(classFilter))
                return false;
            if (onlyPatch && !hero.patchStatus) return false;
            if (
                q &&
                !hero.name.toLowerCase().includes(q) &&
                !hero.classes.some((c) => c.toLowerCase().includes(q))
            ) {
                return false;
            }
            return true;
        });

        return [...list].sort((a, b) => {
            if (sortBy === "tier") {
                const diff = TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier);
                return diff !== 0 ? diff : b.stats.winRate - a.stats.winRate;
            }
            if (sortBy === "winRate") return b.stats.winRate - a.stats.winRate;
            if (sortBy === "banRate") return b.stats.banRate - a.stats.banRate;
            if (sortBy === "newest") return b.id - a.id;
            return a.name.localeCompare(b.name);
        });
    }, [search, roleFilter, classFilter, onlyPatch, sortBy]);

    return (
        <div className="space-y-4">
            {/* Toolbar */}
            <div className="surface-panel rounded-lg p-2.5">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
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
                            Semua ({HEROES.length})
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

                    <div className="flex flex-col md:flex-row md:items-center gap-2">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                            <button
                                type="button"
                                aria-pressed={onlyPatch}
                                onClick={() => setOnlyPatch((v) => !v)}
                                className={cn(
                                    "inline-flex h-9 items-center gap-1 rounded-md border px-2.5 font-mono text-[10px] font-bold uppercase transition-colors shrink-0",
                                    onlyPatch
                                        ? "border-role-gold/55 bg-role-gold/12 text-role-gold"
                                        : "border-white/10 bg-surface-0 text-ink-muted hover:text-white"
                                )}
                            >
                                <span className={cn("h-1.5 w-1.5 rounded-full", onlyPatch ? "bg-role-gold" : "bg-ink-muted/60")} aria-hidden="true" />
                                <span>{SYNC_INFO.patchVersion}</span>
                            </button>

                            <div className="relative flex-1 md:w-48 min-w-0">
                                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                                <label htmlFor="catalog-hero-search" className="sr-only">
                                    Cari hero di direktori
                                </label>
                                <input
                                    id="catalog-hero-search"
                                    name="catalogHeroSearch"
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
                        </div>

                        <div className="grid grid-cols-2 md:flex items-center gap-2 shrink-0">
                            <FilterSelect
                                value={classFilter}
                                onChange={(val) => setClassFilter(val)}
                                ariaLabel="Filter class"
                                className="w-full md:w-36"
                                options={CLASSES.map((cls) => ({
                                    value: cls,
                                    label: cls === "all" ? "Semua Class" : cls,
                                }))}
                            />
                            <FilterSelect
                                value={sortBy}
                                onChange={(val) => setSortBy(val)}
                                ariaLabel="Urutkan hero"
                                align="right"
                                className="w-full md:w-32"
                                options={[
                                    { value: "tier", label: "Tier Meta" },
                                    { value: "winRate", label: "Win Rate" },
                                    { value: "banRate", label: "Ban Rate" },
                                    { value: "newest", label: "Terbaru" },
                                    { value: "name", label: "Nama A–Z" },
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {filtered.length !== HEROES.length && (
                <p className="font-mono text-[11px] text-ink-muted tabular-nums">
                    MENAMPILKAN {filtered.length} / {HEROES.length} HERO
                </p>
            )}

            {filtered.length === 0 ? (
                <div className="surface-panel rounded-lg p-10 text-center text-xs text-ink-muted">
                    Hero tidak ditemukan.
                </div>
            ) : (
                <div className="grid grid-cols-2 xs:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-7 4k:grid-cols-10 gap-2.5">
                    {filtered.map((hero) => (
                        <RosterCard key={hero.slug} hero={hero} />
                    ))}
                </div>
            )}
        </div>
    );
}
