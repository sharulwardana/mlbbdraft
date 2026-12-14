"use client";

import { useMemo, useState } from "react";
import { ITEM_MAP } from "@/data/items";
import { ItemIcon } from "@/components/items/ItemIcon";
import { GoldPrice } from "@/components/icons/GoldCoinIcon";
import { cn } from "@/lib/utils";
import { HeroBuild, Item } from "@/types/mlbb";

export function BuildPath({ builds }: { builds: HeroBuild[] }) {
    const [buildIdx, setBuildIdx] = useState(0);
    const currentBuild = builds[buildIdx] ?? builds[0];

    const coreItems = useMemo(
        () =>
            currentBuild.itemSlugs
                .map((slug) => ITEM_MAP[slug])
                .filter((item): item is Item => Boolean(item)),
        [currentBuild]
    );

    const situationalItems = currentBuild.situationalSlugs
        .map((slug) => ITEM_MAP[slug])
        .filter((item): item is Item => Boolean(item));

    const [selectedSlug, setSelectedSlug] = useState<string>(
        coreItems[1]?.slug ?? coreItems[0]?.slug ?? ""
    );

    const inspectedItem =
        ITEM_MAP[selectedSlug] ?? coreItems[0] ?? situationalItems[0];

    const totalGold = coreItems.reduce((sum, item) => sum + item.price, 0);

    // Hitung agregat statistik mentah dari 6 Core Item
    const buildStatSummary = useMemo(() => {
        const totals = {
            physicalAttack: 0,
            magicPower: 0,
            hp: 0,
            physicalDefense: 0,
            magicDefense: 0,
            attackSpeed: 0,
            cdr: 0,
            moveSpeed: 0,
        };
        for (const item of coreItems) {
            const st = item.statTotals;
            if (!st) continue;
            totals.physicalAttack += st.physicalAttack ?? 0;
            totals.magicPower += st.magicPower ?? 0;
            totals.hp += st.hp ?? 0;
            totals.physicalDefense += st.physicalDefense ?? 0;
            totals.magicDefense += st.magicDefense ?? 0;
            totals.attackSpeed += st.attackSpeed ?? 0;
            totals.cdr += st.cdr ?? 0;
            totals.moveSpeed += st.moveSpeed ?? 0;
        }
        const pills: { label: string; value: string; cls: string }[] = [];
        if (totals.physicalAttack > 0)
            pills.push({ label: "PHY ATK", value: `+${totals.physicalAttack}`, cls: "text-role-exp" });
        if (totals.magicPower > 0)
            pills.push({ label: "MAG PWR", value: `+${totals.magicPower}`, cls: "text-role-mid" });
        if (totals.hp > 0)
            pills.push({ label: "HP", value: `+${totals.hp}`, cls: "text-emerald-400" });
        if (totals.physicalDefense > 0)
            pills.push({ label: "P.DEF", value: `+${totals.physicalDefense}`, cls: "text-amber-300" });
        if (totals.magicDefense > 0)
            pills.push({ label: "M.DEF", value: `+${totals.magicDefense}`, cls: "text-sky-300" });
        if (totals.attackSpeed > 0)
            pills.push({ label: "ATK SPD", value: `+${totals.attackSpeed}%`, cls: "text-role-gold" });
        if (totals.cdr > 0)
            pills.push({ label: "CDR", value: `+${Math.min(45, totals.cdr)}%`, cls: "text-role-jungle" });
        if (totals.moveSpeed > 0)
            pills.push({ label: "SPD", value: `+${totals.moveSpeed}`, cls: "text-role-roam" });
        return pills;
    }, [coreItems]);

    return (
        <section className="surface-panel overflow-hidden rounded-lg">
            {/* Header */}
            <div className="surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                    <span className="h-3.5 w-1 rounded-full bg-role-gold shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white truncate">
                        Rekomendasi Build
                    </h2>
                </div>

                <GoldPrice amount={totalGold} localeFormat className="rounded bg-role-gold/12 px-2 py-0.5 font-mono text-xs font-bold text-role-gold shrink-0" />
            </div>

            <div className="p-3.5 xs:p-4 space-y-4">
                {builds.length > 1 && (
                    <div className="flex items-center gap-1 border-b border-white/8 pb-2.5 overflow-x-auto no-scrollbar">
                        {builds.map((b, i) => (
                            <button
                                key={b.label}
                                type="button"
                                onClick={() => {
                                    setBuildIdx(i);
                                    const next = ITEM_MAP[b.itemSlugs[1] ?? b.itemSlugs[0]];
                                    if (next) setSelectedSlug(next.slug);
                                }}
                                className={cn(
                                    "rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition shrink-0",
                                    buildIdx === i
                                        ? "bg-role-gold text-[#080a0f] font-bold"
                                        : "text-[#848e9f] hover:bg-white/5 hover:text-white"
                                )}
                            >
                                {b.label}
                            </button>
                        ))}
                    </div>
                )}

                <div className="space-y-0.5">
                    <p className="text-xs font-bold text-white">{currentBuild.label}</p>
                    <p className="text-[11px] text-[#8d97aa] leading-relaxed">
                        {currentBuild.description}
                    </p>
                </div>

                {/* Live Build Stat Totals Strip */}
                {buildStatSummary.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 rounded-md border border-white/8 bg-[#080a0f]/70 p-2">
                        {buildStatSummary.map((st) => (
                            <span
                                key={st.label}
                                className="inline-flex items-center gap-1 rounded bg-white/4 px-2 py-0.5 font-mono text-[10px] tabular-nums"
                            >
                                <span className="text-[#7c8698]">{st.label}</span>
                                <span className={cn("font-bold", st.cls)}>{st.value}</span>
                            </span>
                        ))}
                    </div>
                )}

                {/* 6 Core Items Grid dengan Ikon Resmi */}
                <div className="grid grid-cols-2 ml:grid-cols-3 gap-2">
                    {coreItems.map((item, idx) => {
                        const active = inspectedItem?.slug === item.slug;

                        return (
                            <button
                                key={`${item.slug}-${idx}`}
                                type="button"
                                onClick={() => setSelectedSlug(item.slug)}
                                className={cn(
                                    "group relative min-w-0 flex flex-col justify-between gap-2 rounded-lg border p-2.5 text-left transition-all",
                                    active
                                        ? "border-role-gold/70 bg-role-gold/10 shadow-[0_0_20px_-8px_rgba(224,175,84,0.45)]"
                                        : "border-white/8 bg-[#0b0e16] hover:border-white/20 hover:bg-white/4"
                                )}
                            >
                                <div className="flex items-start justify-between gap-1.5">
                                    <ItemIcon
                                        name={item.name}
                                        image={item.image}
                                        category={item.category}
                                        size="sm"
                                        active={active}
                                    />
                                    <span className="rounded bg-white/6 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#9aa5b8] tabular-nums">
                                        {idx + 1}
                                    </span>
                                </div>

                                <div className="min-w-0">
                                    <p className="line-clamp-2 text-[11px] xs:text-xs font-bold text-white leading-snug">
                                        {item.name}
                                    </p>
                                    <div className="mt-0.5 flex items-center justify-between gap-1">
                                        <GoldPrice amount={item.price} iconClassName="h-3 w-3" className="font-mono text-[10px] text-role-gold" />
                                        {item.patchNote && (
                                            <span className="rounded bg-role-gold/20 px-1 py-0.25 font-mono text-[8px] font-bold text-role-gold">
                                                2.2.23
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Situational Strip */}
                {situationalItems.length > 0 && (
                    <div className="space-y-1.5">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                            Situasional (Slot 5–6)
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {situationalItems.map((item) => {
                                const active = inspectedItem?.slug === item.slug;

                                return (
                                    <button
                                        key={item.slug}
                                        type="button"
                                        onClick={() => setSelectedSlug(item.slug)}
                                        className={cn(
                                            "group inline-flex items-center gap-2 rounded-md border px-2 py-1.5 text-[11px] font-semibold transition-all",
                                            active
                                                ? "border-role-gold/70 bg-role-gold/10 text-white"
                                                : "border-white/10 bg-[#0b0e16] text-[#c3ccdc] hover:border-white/25 hover:text-white"
                                        )}
                                    >
                                        <ItemIcon
                                            name={item.name}
                                            image={item.image}
                                            category={item.category}
                                            size="xs"
                                            active={active}
                                        />
                                        <span>{item.name}</span>
                                        <span className="font-mono text-[10px] text-[#7c8698] tabular-nums">
                                            <GoldPrice amount={item.price} suffix="" iconClassName="h-2.5 w-2.5" className="font-mono text-[9px] text-[#a7b0c2]" />
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Crisp Item Inspector */}
                {inspectedItem && (
                    <div className="surface-inset rounded-lg p-3.5 space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 min-w-0">
                                <ItemIcon
                                    name={inspectedItem.name}
                                    image={inspectedItem.image}
                                    category={inspectedItem.category}
                                    size="md"
                                    active
                                />
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <h3 className="text-xs xs:text-sm font-bold text-white">
                                            {inspectedItem.name}
                                        </h3>
                                        {inspectedItem.formerName && (
                                            <span className="rounded bg-white/6 px-1.5 py-0.5 font-mono text-[9px] text-[#9aa5b8]">
                                                ex {inspectedItem.formerName}
                                            </span>
                                        )}
                                        {inspectedItem.patchNote && (
                                            <span className="rounded bg-role-gold/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-role-gold">
                                                {inspectedItem.patchNote}
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-0.5 text-[11px] font-semibold text-emerald-400">
                                        {inspectedItem.statsSummary}
                                    </p>
                                    {inspectedItem.uniqueAttribute && (
                                        <p className="text-[11px] font-semibold text-role-mid">
                                            Atribut Unik: {inspectedItem.uniqueAttribute}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <GoldPrice amount={inspectedItem.price} className="font-mono text-xs font-bold text-role-gold shrink-0" />
                        </div>

                        <div className="border-t border-white/8 pt-2 space-y-1">
                            {inspectedItem.passiveName && (
                                <p className="text-[11px] font-bold text-role-gold">
                                    {inspectedItem.effectType === "active"
                                        ? "Aktif Unik"
                                        : "Pasif Unik"}{" "}
                                    — {inspectedItem.passiveName}
                                </p>
                            )}
                            <p className="text-[11px] text-[#c3ccdc] leading-relaxed">
                                {inspectedItem.passiveDesc}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
