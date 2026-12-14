import { BATTLE_SPELLS, EMBLEM_SETS, TALENT_MAP } from "@/data/emblems";
import { cn } from "@/lib/utils";
import { HeroEmblemSetup } from "@/types/mlbb";

const TALENT_TIERS = ["Tier 1", "Tier 2", "Tier 3"];

export function EmblemTree({ emblem }: { emblem: HeroEmblemSetup }) {
    const matchedSet = EMBLEM_SETS.find(
        (set) => set.name.toLowerCase() === emblem.mainEmblem.toLowerCase()
    );

    return (
        <section className="surface-panel overflow-hidden rounded-lg">
            <div className="surface-header flex items-center justify-between gap-2 px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                    <span
                        className="h-3.5 w-1 rounded-full bg-role-jungle shrink-0"
                        aria-hidden="true"
                    />
                    <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white truncate">
                        Emblem &amp; Battle Spell
                    </h2>
                </div>
                {matchedSet && (
                    <span className="hidden xs:inline font-mono text-[10px] text-[#848e9f] truncate">
                        {matchedSet.name}
                    </span>
                )}
            </div>

            <div className="p-3.5 xs:p-4 space-y-3.5">
                {/* Main Emblem Summary dengan Ikon Resmi */}
                <div className="surface-inset rounded-lg p-3 space-y-2.5">
                    <div className="flex items-center gap-3">
                        {matchedSet?.image && (
                            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-role-jungle/40 bg-[#121622] p-1 shrink-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={matchedSet.image}
                                    alt={matchedSet.name}
                                    className="h-full w-full object-contain"
                                />
                            </span>
                        )}
                        <div className="min-w-0 flex-1">
                            <h3 className="text-xs xs:text-sm font-bold text-white truncate">
                                {emblem.mainEmblem}
                            </h3>
                            {matchedSet && (
                                <p className="text-[10px] font-medium text-[#8d97aa]">
                                    {matchedSet.roleFocus}
                                </p>
                            )}
                        </div>
                    </div>

                    {matchedSet && (
                        <div className="flex flex-wrap gap-1.5">
                            {matchedSet.attributes.map((attr) => (
                                <span
                                    key={attr}
                                    className="rounded border border-white/10 bg-white/4 px-2 py-0.5 font-mono text-[10px] text-[#dce2ee]"
                                >
                                    {attr}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* 3 Talent Slots dengan Ikon Resmi & Efek */}
                <div className="space-y-2">
                    {emblem.talents.map((talentName, index) => {
                        const talent = TALENT_MAP[talentName.toLowerCase()];
                        return (
                            <div
                                key={`${talentName}-${index}`}
                                className="flex items-start gap-2.5 rounded-lg border border-white/8 bg-[#0b0e16] p-2.5"
                            >
                                <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-md border border-white/12 bg-[#141824] p-1 shrink-0">
                                    {talent?.image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={talent.image}
                                            alt={talentName}
                                            className="h-full w-full object-contain"
                                        />
                                    ) : (
                                        <span className="font-mono text-[10px] font-bold text-[#7c8698]">
                                            T{index + 1}
                                        </span>
                                    )}
                                </span>

                                <div className="min-w-0 flex-1 space-y-0.5">
                                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                                        <div className="flex items-center gap-1.5 min-w-0">
                                            <span className="font-mono text-[9px] font-bold uppercase text-[#7f899c]">
                                                {TALENT_TIERS[index] ?? `Tier ${index + 1}`}
                                            </span>
                                            <span className="text-xs font-bold text-white truncate">
                                                {talentName}
                                            </span>
                                        </div>
                                        {talent?.patchNote && (
                                            <span className="rounded bg-role-gold/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-role-gold">
                                                {talent.patchNote}
                                            </span>
                                        )}
                                    </div>
                                    {talent?.effect && (
                                        <p className="text-[11px] text-[#9aa5b8] leading-snug">
                                            {talent.effect}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Battle Spells dengan Ikon Resmi */}
                <div className="space-y-1.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7f899c]">
                        Battle Spell
                    </p>
                    <div className="divide-y divide-white/6 rounded-lg border border-white/8 bg-[#0b0e16]">
                        {emblem.battleSpells.map((spellName, idx) => {
                            const spell = BATTLE_SPELLS[spellName];
                            return (
                                <div key={spellName} className="flex items-start gap-2.5 p-2.5">
                                    {spell?.image && (
                                        <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-md border border-white/14 bg-[#141824] shrink-0">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={spell.image}
                                                alt={spellName}
                                                className="h-full w-full object-cover"
                                            />
                                        </span>
                                    )}
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                                                <span className="text-xs font-bold text-white">
                                                    {spellName}
                                                </span>
                                                {idx === 0 && (
                                                    <span className="rounded bg-role-gold/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-role-gold">
                                                        Utama
                                                    </span>
                                                )}
                                                {spell?.patchNote && (
                                                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-emerald-300">
                                                        {spell.patchNote}
                                                    </span>
                                                )}
                                            </div>
                                            {spell && (
                                                <span
                                                    className={cn(
                                                        "font-mono text-[10px] tabular-nums shrink-0",
                                                        spell.patchNote ? "font-bold text-emerald-300" : "text-[#848e9f]"
                                                    )}
                                                >
                                                    CD {spell.cooldown}
                                                </span>
                                            )}
                                        </div>
                                        {spell && (
                                            <p className="text-[11px] text-[#9aa5b8] leading-snug">
                                                {spell.usage}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {emblem.note && (
                    <p className="rounded-r-md border-l-2 border-role-jungle/60 bg-role-jungle/8 px-3 py-2 text-[11px] text-[#c3ccdc] leading-relaxed">
                        {emblem.note}
                    </p>
                )}
            </div>
        </section>
    );
}
