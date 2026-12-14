"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { HeroSkill } from "@/types/mlbb";

const SLOT_STYLE: Record<
    HeroSkill["slot"],
    { short: string; badge: string; border: string }
> = {
    Passive: {
        short: "P",
        badge: "bg-emerald-500/12 text-emerald-300 border-emerald-400/35",
        border: "border-emerald-400/40",
    },
    "Skill 1": {
        short: "S1",
        badge: "bg-role-mid/12 text-role-mid border-role-mid/35",
        border: "border-role-mid/40",
    },
    "Skill 2": {
        short: "S2",
        badge: "bg-role-jungle/12 text-role-jungle border-role-jungle/35",
        border: "border-role-jungle/40",
    },
    "Skill 3": {
        short: "S3",
        badge: "bg-cyan-500/12 text-cyan-300 border-cyan-400/35",
        border: "border-cyan-400/40",
    },
    Ultimate: {
        short: "ULT",
        badge: "bg-role-gold/15 text-role-gold border-role-gold/45",
        border: "border-role-gold/55",
    },
    Combo: {
        short: "CMB",
        badge: "bg-rose-500/12 text-rose-300 border-rose-400/35",
        border: "border-rose-400/45",
    },
};

function SkillIconBox({ skill }: { skill: HeroSkill }) {
    const [failed, setFailed] = useState(false);
    const style = SLOT_STYLE[skill.slot] ?? SLOT_STYLE.Combo;

    return (
        <div
            className={cn(
                "relative flex h-12 w-12 xs:h-14 xs:w-14 items-center justify-center overflow-hidden rounded-lg border bg-[#090b10] shadow-md shrink-0",
                style.border
            )}
        >
            {skill.icon && !failed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={skill.icon}
                    alt={skill.name}
                    loading="lazy"
                    onError={() => setFailed(true)}
                    className="h-full w-full object-cover"
                />
            ) : (
                <span className="font-display text-sm font-extrabold uppercase tracking-wider text-[#8d97aa]">
                    {style.short}
                </span>
            )}
            <span className="absolute bottom-0 right-0 rounded-tl bg-[#080a0f]/92 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#e6eaf2] leading-none">
                {style.short}
            </span>
        </div>
    );
}

export function SkillCard({
    skills,
}: {
    skills: HeroSkill[];
    dataStatus?: "complete" | "basic";
}) {
    const [activeSlot, setActiveSlot] = useState<string>("all");

    const visibleSkills =
        activeSlot === "all"
            ? skills
            : skills.filter((skill, idx) => `${skill.slot}-${idx}` === activeSlot);

    return (
        <section className="surface-panel overflow-hidden rounded-lg">
            {/* Header + Segmented Slot Filter */}
            <div className="surface-header flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                    <span className="h-3.5 w-1 rounded-full bg-role-gold shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white truncate">
                        Skill &amp; Pasif ({skills.length})
                    </h2>
                </div>

                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                    <button
                        type="button"
                        onClick={() => setActiveSlot("all")}
                        className={cn(
                            "rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition shrink-0",
                            activeSlot === "all"
                                ? "bg-white/12 text-white"
                                : "text-[#7c8698] hover:text-white"
                        )}
                    >
                        Semua
                    </button>
                    {skills.map((skill, idx) => {
                        const style = SLOT_STYLE[skill.slot] ?? SLOT_STYLE.Combo;
                        const key = `${skill.slot}-${idx}`;
                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setActiveSlot(key)}
                                className={cn(
                                    "rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition shrink-0",
                                    activeSlot === key
                                        ? "bg-white/12 text-role-gold"
                                        : "text-[#7c8698] hover:text-white"
                                )}
                            >
                                <span className="xs:hidden">{style.short}</span>
                                <span className="hidden xs:inline">
                                    {skill.slot === "Combo" ? skill.name : skill.slot}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Skill Rows */}
            <div className="divide-y divide-white/6">
                {visibleSkills.map((skill, idx) => {
                    const style = SLOT_STYLE[skill.slot] ?? SLOT_STYLE.Combo;
                    return (
                        <article
                            key={`${skill.slot}-${skill.name}-${idx}`}
                            className="flex items-start gap-3.5 p-3.5 xs:p-4 transition-colors hover:bg-white/[0.025]"
                        >
                            <SkillIconBox skill={skill} />

                            <div className="min-w-0 flex-1 space-y-1.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                                        <h3 className="text-sm xs:text-[15px] font-bold text-white leading-snug">
                                            {skill.name}
                                        </h3>
                                        <span
                                            className={cn(
                                                "rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase leading-none",
                                                style.badge
                                            )}
                                        >
                                            {skill.slot}
                                        </span>
                                    </div>

                                    {skill.cooldown && (
                                        <span className="rounded bg-white/4 px-2 py-0.5 font-mono text-[10px] text-[#9aa5b8] tabular-nums">
                                            {skill.cooldown}
                                        </span>
                                    )}
                                </div>

                                <p className="text-xs text-[#c8d0de] leading-relaxed">
                                    {skill.usage}
                                </p>

                                {skill.tip && (
                                    <p className="rounded-r-md border-l-2 border-role-gold bg-role-gold/6 px-3 py-1.5 text-[11px] text-[#e6eaf2] leading-relaxed">
                                        <span className="font-bold uppercase tracking-wide text-role-gold mr-1.5">
                                            Pro Tip:
                                        </span>
                                        {skill.tip}
                                    </p>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
