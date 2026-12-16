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
        badge: "bg-positive/12 text-emerald-300 border-positive/35",
        border: "border-positive/40",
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
        badge: "bg-role-gold/12 text-role-gold border-role-gold/40",
        border: "border-role-gold/50",
    },
    Combo: {
        short: "CMB",
        badge: "bg-enemy/12 text-rose-300 border-enemy/35",
        border: "border-enemy/45",
    },
};

function SkillIconBox({ skill }: { skill: HeroSkill }) {
    const [failed, setFailed] = useState(false);
    const style = SLOT_STYLE[skill.slot] ?? SLOT_STYLE.Combo;

    return (
        <div
            className={cn(
                "relative flex h-12 w-12 xs:h-14 xs:w-14 items-center justify-center overflow-hidden rounded-md border bg-surface-0 shrink-0",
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
                <span className="font-display text-sm font-extrabold uppercase tracking-wider text-ink-secondary">
                    {style.short}
                </span>
            )}
            <span className="absolute bottom-0 right-0 rounded-tl-sm bg-surface-0/92 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white leading-none">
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
                    <span className="h-3.5 w-1 bg-role-gold shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white truncate">
                        Skill &amp; Pasif ({skills.length})
                    </h2>
                </div>

                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                    <button
                        type="button"
                        aria-pressed={activeSlot === "all"}
                        onClick={() => setActiveSlot("all")}
                        className={cn(
                            "rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors shrink-0",
                            activeSlot === "all"
                                ? "bg-surface-3 text-white"
                                : "text-ink-muted hover:text-white"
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
                                aria-pressed={activeSlot === key}
                                onClick={() => setActiveSlot(key)}
                                className={cn(
                                    "rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors shrink-0",
                                    activeSlot === key
                                        ? "bg-surface-3 text-role-gold"
                                        : "text-ink-muted hover:text-white"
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
            <div className="divide-y divide-white/[0.06]">
                {visibleSkills.map((skill, idx) => {
                    const style = SLOT_STYLE[skill.slot] ?? SLOT_STYLE.Combo;
                    return (
                        <article
                            key={`${skill.slot}-${skill.name}-${idx}`}
                            className="flex items-start gap-3.5 p-3.5 sm:p-4 transition-colors hover:bg-white/[0.02]"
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
                                                "rounded-sm border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase leading-none",
                                                style.badge
                                            )}
                                        >
                                            {skill.slot}
                                        </span>
                                    </div>

                                    {skill.cooldown && (
                                        <span className="rounded-sm bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-ink-secondary tabular-nums">
                                            {skill.cooldown}
                                        </span>
                                    )}
                                </div>

                                <p className="text-xs text-ink-primary/90 leading-relaxed">
                                    {skill.usage}
                                </p>

                                {skill.tip && (
                                    <p className="rounded-r-sm border-l-2 border-role-gold bg-role-gold/[0.06] px-3 py-1.5 text-[11px] text-ink-primary leading-relaxed">
                                        <span className="font-bold uppercase tracking-wide text-role-gold mr-1.5">
                                            Tip:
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
