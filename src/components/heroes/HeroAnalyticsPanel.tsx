"use client";

import Link from "next/link";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ReferenceLine,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { TrendingUp, Users } from "lucide-react";
import { HERO_LITE_MAP as HERO_MAP } from "@/data/heroes-lite";
import { HeroAvatar, RolePill, TierBadge } from "@/components/heroes/HeroAvatar";
import { Hero } from "@/types/mlbb";

export function HeroAnalyticsPanel({ hero }: { hero: Hero }) {
    const durationData = hero.winRateByDuration ?? [];
    const rawSynergies = (hero.synergies ?? [])
        .map((s) => {
            const ally = HERO_MAP[s.heroSlug];
            return ally ? { ally, ...s } : null;
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const crossLaneSynergies = rawSynergies.filter(
        ({ ally }) => !ally.roles.some((r) => hero.roles.includes(r))
    );
    const usingCrossLane = crossLaneSynergies.length >= 2;
    const synergies = (usingCrossLane ? crossLaneSynergies : rawSynergies).slice(0, 4);
    const hasSameLaneFallback =
        !usingCrossLane &&
        synergies.some(({ ally }) => ally.roles.some((r) => hero.roles.includes(r)));

    if (durationData.length === 0 && synergies.length === 0) return null;

    const earlyWr = durationData[0]?.winRate ?? hero.stats.winRate;
    const lateWr = durationData[durationData.length - 1]?.winRate ?? hero.stats.winRate;
    const spikeProfile =
        earlyWr - lateWr >= 2.5
            ? "Early–Mid Snowball"
            : lateWr - earlyWr >= 2.5
                ? "Late Game Scaling"
                : "Stabil Semua Fase";

    return (
        <section className="grid gap-5 md:grid-cols-12">
            {/* Recharts Power Spike Curve */}
            {durationData.length > 0 && (
                <div className="surface-panel overflow-hidden rounded-lg md:col-span-7">
                    <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                            <TrendingUp className="h-4 w-4 text-role-gold shrink-0" />
                            <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white">
                                Power Spike / Menit
                            </h2>
                            <span className="hidden xs:inline font-mono text-[10px] text-ink-muted">
                                GLORY+
                            </span>
                        </div>
                        <span className="rounded-sm bg-role-gold/12 border border-role-gold/30 px-2 py-0.5 font-mono text-[10px] font-semibold text-role-gold shrink-0">
                            {spikeProfile}
                        </span>
                    </div>

                    <div className="p-3.5 sm:p-4">
                        <div className="h-48 w-full min-w-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart
                                    data={durationData}
                                    margin={{ top: 10, right: 12, left: -18, bottom: 2 }}
                                >
                                    <defs>
                                        <linearGradient id="wrCurveFill" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#d9ab57" stopOpacity={0.28} />
                                            <stop offset="95%" stopColor="#d9ab57" stopOpacity={0.01} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="rgba(255,255,255,0.06)"
                                        vertical={false}
                                    />
                                    <XAxis
                                        dataKey="phase"
                                        tick={{ fill: "#848f9f", fontSize: 10 }}
                                        axisLine={false}
                                        tickLine={false}
                                        minTickGap={18}
                                        interval="preserveStartEnd"
                                    />
                                    <YAxis
                                        domain={["dataMin - 3", "dataMax + 3"]}
                                        tick={{ fill: "#848f9f", fontSize: 10 }}
                                        axisLine={false}
                                        tickLine={false}
                                        tickFormatter={(v) => `${Math.round(v)}%`}
                                    />
                                    <ReferenceLine
                                        y={50}
                                        stroke="rgba(255,255,255,0.2)"
                                        strokeDasharray="4 4"
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#12151c",
                                            border: "1px solid rgba(255,255,255,0.12)",
                                            borderRadius: "6px",
                                            fontSize: "12px",
                                            color: "#eef0f4",
                                        }}
                                        formatter={(value) => [`${Number(value).toFixed(1)}%`, "Win Rate"]}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="winRate"
                                        stroke="#d9ab57"
                                        strokeWidth={2}
                                        fill="url(#wrCurveFill)"
                                        activeDot={{ r: 4, fill: "#d9ab57", stroke: "#090a0d" }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            )}

            {/* Best Teammate Synergies (faithful to API Glory+ data) */}
            {synergies.length > 0 && (
                <div className="surface-panel overflow-hidden rounded-lg md:col-span-5">
                    <div className="surface-header flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-4 py-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                            <Users className="h-4 w-4 text-role-roam shrink-0" />
                            <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white">
                                Rekan Sinergi Tertinggi
                            </h2>
                        </div>
                        <span className="font-mono text-[10px] text-ink-muted shrink-0">
                            {usingCrossLane
                                ? "API GLORY+ · BEDA LANE"
                                : hasSameLaneFallback
                                    ? "API GLORY+ · SAMPEL MENTAH"
                                    : "API GLORY+"}
                        </span>
                    </div>

                    {hasSameLaneFallback && (
                        <p className="border-b border-white/6 bg-surface-0/60 px-3.5 py-2 text-[11px] text-ink-muted leading-snug">
                            API menampilkan pasangan se-lane (sampel terbatas), bukan jaminan combo dual-lane ideal.
                        </p>
                    )}

                    <div className="divide-y divide-white/6">
                        {synergies.map(({ ally, winRate, delta }) => (
                            <Link
                                key={ally.slug}
                                href={`/heroes/${ally.slug}`}
                                className="group flex items-center justify-between gap-2.5 px-3.5 py-2.5 transition-colors hover:bg-white/3"
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <HeroAvatar hero={ally} size="sm" />
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-1.5">
                                            <span className="truncate text-xs font-bold text-white group-hover:text-role-gold transition-colors">
                                                {ally.name}
                                            </span>
                                            <TierBadge tier={ally.tier} size="xs" />
                                        </div>
                                        <div className="mt-0.5 flex items-center gap-1.5">
                                            <RolePill role={ally.roles[0]} compact />
                                            <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                                                WR {winRate.toFixed(1)}%
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <span className="rounded-sm border border-positive/35 bg-positive/10 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300 tabular-nums shrink-0">
                                    +{delta.toFixed(1)}%
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
