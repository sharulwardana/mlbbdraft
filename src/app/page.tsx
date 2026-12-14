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
  Flame,
  Search,
  ShieldAlert,
  Sparkles,
  Swords,
} from "lucide-react";
import {
  HEROES,
  HERO_MYTHIC_STATS,
  SYNC_INFO,
  TIER_ORDER,
  computeTierFromLiveStats,
} from "@/data/heroes";
import { ITEMS } from "@/data/items";
import { ROLE_LIST, ROLE_META } from "@/data/emblems";
import { useDraftStore } from "@/store/useDraftStore";
import { LaneIcon } from "@/components/icons/LaneIcons";
import {
  HeroAvatar,
  RolePill,
  TierBadge,
} from "@/components/heroes/HeroAvatar";
import { PatchBadge } from "@/components/heroes/PatchBadge";
import { cn } from "@/lib/utils";
import { LaneRole } from "@/types/mlbb";

type SortCol = "tier" | "winRate" | "banRate" | "pickRate";
type RankBracket = "glory" | "mythic";

const PATCH_HIGHLIGHTS = [
  {
    tag: "REVAMP",
    label: "Popol & Kupa — Tunggangi Kupa (+250 SPD)",
    href: "/heroes/popol-kupa",
    cls: "border-role-gold/35 bg-role-gold/10 text-role-gold",
  },
  {
    tag: "ITEM 2.2.23",
    label: "Antique Cuirass Buff (8%) · Chastise Nerf (80%)",
    href: "/battlefield?tab=items",
    cls: "border-role-mid/35 bg-role-mid/10 text-role-mid",
  },
  {
    tag: "SPELL 75s",
    label: "Sprint Cooldown 100s → 75s · Concussive -50% Minion",
    href: "/battlefield?tab=patch",
    cls: "border-emerald-400/35 bg-emerald-500/10 text-emerald-300",
  },
  {
    tag: "GOLD +60%",
    label: "Siege Gold Lane +60% · Healing Turtle & Golden Turret",
    href: "/battlefield?tab=map",
    cls: "border-role-exp/35 bg-role-exp/10 text-role-exp",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { setSelectedRole } = useDraftStore();

  const [rankBracket, setRankBracket] = useState<RankBracket>("glory");
  const [roleFilter, setRoleFilter] = useState<LaneRole | "all">("all");
  const [onlyPatch2223, setOnlyPatch2223] = useState(false);
  const [sortCol, setSortCol] = useState<SortCol>("winRate");
  const [sortAsc, setSortAsc] = useState(false);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(15);

  const rankedHeroes = useMemo(() => {
    return HEROES.map((hero) => {
      if (rankBracket === "mythic" && HERO_MYTHIC_STATS[hero.slug]) {
        const ms = HERO_MYTHIC_STATS[hero.slug];
        return {
          ...hero,
          stats: { ...hero.stats, ...ms },
          tier: computeTierFromLiveStats(ms.winRate, ms.banRate, hero.tier, ms.pickRate),
        };
      }
      return hero;
    });
  }, [rankBracket]);

  const tableHeroes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = rankedHeroes.filter((hero) => {
      if (roleFilter !== "all" && !hero.roles.includes(roleFilter)) return false;
      if (onlyPatch2223 && !hero.patchStatus) return false;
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
  }, [rankedHeroes, roleFilter, onlyPatch2223, sortCol, sortAsc, query]);

  const topBans = useMemo(
    () =>
      [...rankedHeroes]
        .sort((a, b) => b.stats.banRate - a.stats.banRate)
        .slice(0, 6),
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

  return (
    <div className="container-mlbb py-5 md:py-7 space-y-5">
      {/* Command Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/8 pb-5">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#8a94a6]">
            <span className="inline-flex items-center gap-1.5 rounded bg-role-gold/15 px-2 py-0.5 font-bold text-role-gold">
              <Sparkles className="h-3 w-3" />
              PATCH {SYNC_INFO.patchVersion}
            </span>
            <span className="rounded bg-white/6 px-2 py-0.5 font-semibold text-[#c5cddb]">{HEROES.length} HERO</span>
            <span className="text-emerald-400">
              {rankBracket === "glory" ? "MYTHICAL GLORY+" : "MYTHIC"}
            </span>
          </div>
          <h1 className="font-display text-3xl xs:text-4xl md:text-[42px] font-extrabold uppercase tracking-wide text-white leading-none">
            MLBB Meta Leaderboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Rank Bracket Switcher */}
          <div className="inline-flex rounded-lg border border-white/10 bg-[#0d1018] p-0.5">
            <button
              type="button"
              onClick={() => setRankBracket("glory")}
              className={cn(
                "rounded-md px-3 py-1.5 font-mono text-[11px] font-bold uppercase transition",
                rankBracket === "glory"
                  ? "bg-role-gold text-[#080a0f]"
                  : "text-[#8a94a6] hover:text-white"
              )}
            >
              Glory+
            </button>
            <button
              type="button"
              onClick={() => setRankBracket("mythic")}
              className={cn(
                "rounded-md px-3 py-1.5 font-mono text-[11px] font-bold uppercase transition",
                rankBracket === "mythic"
                  ? "bg-white/12 text-white"
                  : "text-[#8a94a6] hover:text-white"
              )}
            >
              Mythic
            </button>
          </div>

          <Link
            href="/draft"
            className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-role-gold to-[#cfa044] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-[#080a0f] shadow-[0_4px_18px_-4px_rgba(224,175,84,0.45)] transition hover:brightness-110"
          >
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span>Draft 5v5</span>
          </Link>
          <Link
            href="/tier-list"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/4 px-3.5 py-2 text-xs font-semibold uppercase tracking-wide text-[#dce2ee] transition hover:border-white/25 hover:bg-white/8 hover:text-white"
          >
            <span>Tier List</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </header>

      {/* Patch 2.2.23 Live Pulse Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
        {PATCH_HIGHLIGHTS.map((item) => (
          <Link
            key={item.tag}
            href={item.href}
            className="group surface-panel flex items-center justify-between gap-2.5 rounded-lg px-3 py-2.5 transition hover:border-role-gold/40"
          >
            <div className="min-w-0 space-y-0.5">
              <span
                className={cn(
                  "inline-block rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase leading-none",
                  item.cls
                )}
              >
                {item.tag}
              </span>
              <p className="line-clamp-2 text-xs font-semibold text-[#e6eaf2] leading-snug group-hover:text-white">
                {item.label}
              </p>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#6b7485] group-hover:text-role-gold shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        ))}
      </div>

      {/* Main Tactical Grid: 8 Kolom Tabel Meta + 4 Kolom Panel Draft & Ban */}
      <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
        {/* ==================== KOLOM KIRI: META LEADERBOARD TABLE ==================== */}
        <section className="min-w-0 lg:col-span-8 space-y-3">
          {/* Toolbar Filter Lane + Patch + Search */}
          <div className="surface-panel flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 rounded-lg p-2">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => setRoleFilter("all")}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition shrink-0",
                  roleFilter === "all"
                    ? "bg-white/12 text-white"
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

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setOnlyPatch2223((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase transition shrink-0",
                  onlyPatch2223
                    ? "border-role-gold/50 bg-role-gold/15 text-role-gold"
                    : "border-white/10 bg-[#080a0f] text-[#8a94a6] hover:text-white"
                )}
                title="Filter hero yang disesuaikan di Patch 2.2.23"
              >
                <Flame className="h-3 w-3" />
                <span>2.2.23</span>
              </button>

              <div className="relative flex-1 xl:w-48 shrink-0">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7485]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter hero..."
                  className="w-full rounded-md border border-white/10 bg-[#080a0f] py-1.5 pl-8 pr-2.5 text-xs text-white placeholder:text-[#636c7d] focus:border-role-gold focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Crisp Data Table */}
          <div className="surface-panel overflow-x-auto rounded-lg">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="surface-header text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                  <th className="hidden xs:table-cell w-9 py-3 pl-3 pr-1 text-center">#</th>
                  <th className="py-3 px-2">Hero</th>
                  <th className="hidden xs:table-cell py-3 px-2">Lane</th>
                  <th className="py-3 px-2 text-center">
                    <button
                      type="button"
                      onClick={() => handleSort("tier")}
                      className={cn(
                        "inline-flex items-center gap-0.5 uppercase hover:text-white",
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
                  <th className="py-3 px-2 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("winRate")}
                      className={cn(
                        "inline-flex items-center justify-end gap-0.5 uppercase hover:text-white",
                        sortCol === "winRate" && "text-role-gold"
                      )}
                    >
                      <span>Win Rate</span>
                      {sortCol === "winRate" &&
                        (sortAsc ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : (
                          <ArrowDown className="h-3 w-3" />
                        ))}
                    </button>
                  </th>
                  <th className="hidden sm:table-cell py-3 px-2 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("banRate")}
                      className={cn(
                        "inline-flex items-center justify-end gap-0.5 uppercase hover:text-white",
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
                  <th className="hidden md:table-cell py-3 pl-2 pr-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("pickRate")}
                      className={cn(
                        "inline-flex items-center justify-end gap-0.5 uppercase hover:text-white",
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

              <tbody className="divide-y divide-white/5 text-xs">
                {tableHeroes.slice(0, limit).map((hero, idx) => {
                  const wrBarWidth = Math.min(
                    100,
                    Math.max(12, ((hero.stats.winRate - 44) / 15) * 100)
                  );
                  const isHighWr = hero.stats.winRate >= 52;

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
                              <p className="truncate font-semibold text-[#eef2f8] group-hover:text-role-gold transition-colors">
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
                              "font-mono text-xs font-bold tabular-nums",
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
                              style={{ width: `${wrBarWidth}%` }}
                            />
                          </span>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell py-2.5 px-2 text-right font-mono text-xs tabular-nums text-rose-400">
                        {hero.stats.banRate.toFixed(1)}%
                      </td>
                      <td className="hidden md:table-cell py-2.5 pl-2 pr-3.5 text-right font-mono text-xs tabular-nums text-[#9aa5b8]">
                        {hero.stats.pickRate.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Footer Table Pagination */}
            <div className="flex items-center justify-between gap-2 border-t border-white/8 bg-[#0b0e16] px-3 py-2.5 text-[11px] text-[#8a94a6] whitespace-nowrap">
              <span className="font-mono tabular-nums">
                {Math.min(limit, tableHeroes.length)}/{tableHeroes.length}<span className="hidden xs:inline"> hero</span>
              </span>
              <div className="flex items-center gap-3">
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
                  className="font-semibold text-[#dce2ee] hover:text-white"
                >
                  Semua<span className="hidden xs:inline"> {HEROES.length} Hero</span> →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== KOLOM KANAN: QUICK DRAFT & TOP BAN ==================== */}
        <aside className="min-w-0 lg:col-span-4 space-y-4">
          {/* Quick Draft Launcher */}
          <div className="surface-panel rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-white/8 pb-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <Swords className="h-4 w-4 text-role-gold shrink-0" />
                <h2 className="font-display text-base font-bold uppercase tracking-wider text-white">
                  Quick Draft Counter
                </h2>
              </div>
            </div>

            <p className="text-xs text-[#949eb0] leading-relaxed">
              Pilih lane untuk langsung buka simulasi draft 5v5.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-2 gap-2">
              {ROLE_LIST.map((role, idx) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => launchDraftWithRole(role.id)}
                  className={cn(
                    "flex items-center justify-between rounded-md border border-white/10 bg-[#0b0e16] px-2.5 py-2 text-left text-xs font-semibold text-[#dfe5f0] transition hover:border-role-gold/60 hover:bg-white/6",
                    idx === ROLE_LIST.length - 1 && "col-span-2 sm:col-span-1 lg:col-span-2"
                  )}
                >
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <LaneIcon
                      role={role.id}
                      className={cn("h-3.5 w-3.5 shrink-0", role.colorClass)}
                    />
                    <span className={cn("truncate", role.colorClass)}>
                      {role.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#667082] shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Priority Ban Compact List */}
          <div className="surface-panel rounded-lg overflow-hidden">
            <div className="surface-header flex items-center justify-between px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <Ban className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  Prioritas Ban ({rankBracket === "glory" ? "Glory+" : "Mythic"})
                </h2>
              </div>
              <Link
                href="/draft?tab=ban"
                className="text-[11px] font-semibold text-role-gold hover:underline"
              >
                Semua →
              </Link>
            </div>

            <div className="divide-y divide-white/5">
              {topBans.map((hero, idx) => (
                <Link
                  key={hero.slug}
                  href={`/heroes/${hero.slug}`}
                  className="group flex items-center gap-2.5 px-3.5 py-2.5 transition-colors hover:bg-white/4"
                >
                  <span className="w-4 font-mono text-[11px] text-[#6d7789] tabular-nums shrink-0">
                    {idx + 1}
                  </span>
                  <HeroAvatar hero={hero} size="xs" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-semibold text-white group-hover:text-role-gold transition-colors">
                        {hero.name}
                      </span>
                      <TierBadge tier={hero.tier} size="xs" />
                      <PatchBadge status={hero.patchStatus} compact />
                    </div>
                    <p className="truncate text-[10px] text-[#7f899c]">
                      {ROLE_META[hero.roles[0]].label} · WR {hero.stats.winRate.toFixed(1)}%
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-xs font-bold text-rose-400 tabular-nums">
                      {hero.stats.banRate.toFixed(1)}%
                    </span>
                    <span className="block text-[9px] uppercase text-[#6b7485]">
                      Ban
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Battlefield & Item Shortcut */}
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href="/battlefield"
              className="surface-panel rounded-lg p-3.5 transition hover:border-role-mid/50"
            >
              <Compass className="h-4 w-4 text-role-mid" />
              <p className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-white">
                Peta Sanctum Island
              </p>
              <p className="text-[11px] text-[#7f899c]">
                Healing Turtle &amp; Golden Turret
              </p>
            </Link>

            <Link
              href="/battlefield?tab=items"
              className="surface-panel rounded-lg p-3.5 transition hover:border-emerald-400/50"
            >
              <ShieldAlert className="h-4 w-4 text-emerald-400" />
              <p className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-white">
                Database Item
              </p>
              <p className="text-[11px] text-[#7f899c]">
                {ITEMS.length} item &amp; efek pasif
              </p>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
