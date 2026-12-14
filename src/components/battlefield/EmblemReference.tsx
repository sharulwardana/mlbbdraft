"use client";

import { useState } from "react";
import { BATTLE_SPELLS, EMBLEM_SETS, EMBLEM_TALENTS } from "@/data/emblems";
import { cn } from "@/lib/utils";

export function EmblemReference() {
    const [tierFilter, setTierFilter] = useState<1 | 2 | 3 | "all">("all");

    const visibleTalents =
        tierFilter === "all"
            ? EMBLEM_TALENTS
            : EMBLEM_TALENTS.filter((t) => t.tier === tierFilter);

    const spells = Object.values(BATTLE_SPELLS);

    return (
        <div className="space-y-6">
            {/* 7 Custom Emblem Sets */}
            <section className="space-y-3">
                <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                    7 Set Emblem Utama
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                    {EMBLEM_SETS.map((emblem) => (
                        <article
                            key={emblem.id}
                            className="surface-panel rounded-lg p-3.5 space-y-2.5"
                        >
                            <div className="flex items-center gap-3">
                                {emblem.image && (
                                    <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-role-jungle/35 bg-[#0b0e16] p-1 shrink-0">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={emblem.image}
                                            alt={emblem.name}
                                            className="h-full w-full object-contain"
                                        />
                                    </span>
                                )}
                                <div className="min-w-0">
                                    <h3 className="text-xs xs:text-sm font-bold text-white leading-tight">
                                        {emblem.name}
                                    </h3>
                                    <p className="text-[10px] text-[#8d97aa]">{emblem.roleFocus}</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-1">
                                {emblem.attributes.map((attr) => (
                                    <span
                                        key={attr}
                                        className="rounded border border-white/10 bg-[#080a0f] px-2 py-0.5 font-mono text-[10px] text-[#dce2ee]"
                                    >
                                        {attr}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Talent Emblem Tier 1 - 3 */}
            <section className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                        Katalog Talent Emblem ({EMBLEM_TALENTS.length} Talent)
                    </h2>

                    <div className="surface-panel inline-flex rounded-lg p-1 gap-1">
                        {(["all", 1, 2, 3] as const).map((tier) => (
                            <button
                                key={tier}
                                type="button"
                                onClick={() => setTierFilter(tier)}
                                className={cn(
                                    "rounded-md px-3 py-1 text-xs font-semibold transition",
                                    tierFilter === tier
                                        ? "bg-role-gold text-[#080a0f] font-bold"
                                        : "text-[#8a94a6] hover:text-white"
                                )}
                            >
                                {tier === "all" ? "Semua Tier" : `Tier ${tier}`}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {visibleTalents.map((talent) => (
                        <article
                            key={talent.slug}
                            className={cn(
                                "surface-panel flex items-start gap-3 rounded-lg p-3.5",
                                talent.patchNote && "border-role-gold/45"
                            )}
                        >
                            {talent.image && (
                                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-[#0b0e16] p-1 shrink-0">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={talent.image}
                                        alt={talent.name}
                                        className="h-full w-full object-contain"
                                    />
                                </span>
                            )}
                            <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center justify-between gap-1.5">
                                    <div className="flex items-center gap-1.5 min-w-0">
                                        <span className="rounded bg-white/6 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#9aa5b8]">
                                            T{talent.tier}
                                        </span>
                                        <h3 className="text-xs xs:text-sm font-bold text-white truncate">
                                            {talent.name}
                                        </h3>
                                    </div>
                                    {talent.patchNote && (
                                        <span className="rounded bg-role-gold/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-role-gold">
                                            {talent.patchNote}
                                        </span>
                                    )}
                                </div>
                                <p className="text-[11px] text-[#c3ccdc] leading-relaxed">
                                    {talent.effect}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* 12 Battle Spells */}
            <section className="space-y-3">
                <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                    12 Battle Spell (Patch 2.2.23)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {spells.map((spell) => (
                        <article
                            key={spell.id}
                            className={cn(
                                "surface-panel flex items-start gap-3 rounded-lg p-3.5",
                                spell.patchNote && "border-emerald-400/40"
                            )}
                        >
                            {spell.image && (
                                <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-[#0b0e16] shrink-0">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={spell.image}
                                        alt={spell.name}
                                        className="h-full w-full object-cover"
                                    />
                                </span>
                            )}
                            <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5 min-w-0">
                                        <h3 className="text-xs xs:text-sm font-bold text-white truncate">
                                            {spell.name}
                                        </h3>
                                        {spell.patchNote && (
                                            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-300">
                                                {spell.patchNote}
                                            </span>
                                        )}
                                    </div>
                                    <span className="font-mono text-[10px] font-bold text-role-gold tabular-nums shrink-0">
                                        {spell.cooldown}
                                    </span>
                                </div>
                                <p className="text-[11px] text-[#c3ccdc] leading-relaxed">
                                    {spell.usage}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}
