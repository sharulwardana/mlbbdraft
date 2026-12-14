"use client";

import { useState } from "react";
import { ROLE_META } from "@/data/emblems";
import { HERO_PORTRAITS } from "@/data/hero-portraits";
import { LaneIcon } from "@/components/icons/LaneIcons";
import { cn } from "@/lib/utils";
import { Hero, LaneRole, TierRank } from "@/types/mlbb";

export const TIER_STYLES: Record<
    TierRank,
    { badge: string; spine: string; rowBg: string; border: string; label: string }
> = {
    "S+": {
        badge: "bg-linear-to-br from-role-gold to-[#c48d2d] text-[#080a0f] font-extrabold border border-[#f2c879]/70 shadow-[0_0_12px_-3px_rgba(224,175,84,0.45)]",
        spine: "bg-linear-to-b from-role-gold via-[#d49d3b] to-[#b57f24] text-[#080a0f]",
        rowBg: "bg-[#10131c]",
        border: "border-role-gold/40",
        label: "OP / Prioritas Ban",
    },
    S: {
        badge: "bg-[#2c151c] text-[#f47c8a] font-bold border border-[#f47c8a]/40",
        spine: "bg-linear-to-b from-[#d14d5c] to-[#a93342] text-white",
        rowBg: "bg-[#10131c]",
        border: "border-white/10",
        label: "Meta Kuat",
    },
    A: {
        badge: "bg-[#142234] text-[#73baf2] font-bold border border-[#73baf2]/35",
        spine: "bg-linear-to-b from-[#3f82bf] to-[#2c6294] text-white",
        rowBg: "bg-[#10131c]",
        border: "border-white/10",
        label: "Solid Pick",
    },
    B: {
        badge: "bg-[#132620] text-[#5ec7a2] font-semibold border border-[#5ec7a2]/30",
        spine: "bg-linear-to-b from-[#2f8b6d] to-[#226952] text-white",
        rowBg: "bg-[#10131c]",
        border: "border-white/10",
        label: "Situasional",
    },
    C: {
        badge: "bg-[#171b26] text-[#8d97aa] font-semibold border border-white/10",
        spine: "bg-linear-to-b from-[#2c3345] to-[#212736] text-[#c3ccdc]",
        rowBg: "bg-[#10131c]",
        border: "border-white/8",
        label: "Di Bawah Meta",
    },
};

export function TierBadge({
    tier,
    size = "sm",
    className,
}: {
    tier: TierRank;
    size?: "xs" | "sm" | "md" | "lg";
    className?: string;
}) {
    const sizeClass = {
        xs: "min-w-6 px-1.5 py-0.5 text-[11px] rounded",
        sm: "min-w-7 px-1.5 py-0.5 text-xs rounded",
        md: "min-w-8 px-2 py-0.5 text-sm rounded",
        lg: "min-w-10 px-2.5 py-1 text-base rounded-md",
    }[size];

    return (
        <span
            className={cn(
                "inline-flex items-center justify-center font-display tracking-wider leading-none shrink-0",
                sizeClass,
                TIER_STYLES[tier].badge,
                className
            )}
        >
            {tier}
        </span>
    );
}

export function RolePill({
    role,
    compact = false,
    className,
}: {
    role: LaneRole;
    compact?: boolean;
    className?: string;
}) {
    const meta = ROLE_META[role];
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1 rounded border font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 leading-none",
                compact ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-1 text-[10px]",
                "bg-white/4 border-white/10",
                meta.colorClass,
                className
            )}
        >
            <LaneIcon role={role} className={compact ? "h-2.5 w-2.5" : "h-3 w-3"} />
            <span>{compact ? meta.shortLabel : meta.label}</span>
        </span>
    );
}

export function HeroAvatar({
    hero,
    size = "md",
    showTier = false,
    className,
}: {
    hero: Hero;
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    showTier?: boolean;
    className?: string;
}) {
    const [imgFailed, setImgFailed] = useState(false);
    const src = hero.image ?? HERO_PORTRAITS[hero.slug];

    const initials = hero.name
        .split(/[\s.-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase())
        .join("");

    const sizeClass = {
        xs: "h-8 w-8 text-xs rounded-md",
        sm: "h-9 w-9 text-xs rounded-md",
        md: "h-11 w-11 text-sm rounded-lg",
        lg: "h-14 w-14 text-lg rounded-lg",
        xl: "h-20 w-20 sm:h-22 sm:w-22 text-2xl rounded-xl",
    }[size];

    return (
        <div className={cn("relative shrink-0", className)}>
            <div
                className={cn(
                    "relative flex items-center justify-center overflow-hidden border border-white/14 bg-[#141824] font-display font-extrabold tracking-wider text-[#d8dee9] select-none shadow-sm",
                    sizeClass
                )}
            >
                {src && !imgFailed ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={src}
                        alt={hero.name}
                        loading="lazy"
                        onError={() => setImgFailed(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <>
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-20"
                            style={{
                                backgroundImage:
                                    "repeating-linear-gradient(135deg, #2a3244 0px, #2a3244 1px, transparent 1px, transparent 6px)",
                            }}
                        />
                        <span className="relative">{initials}</span>
                    </>
                )}

                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5"
                    style={{ backgroundColor: hero.accentColor }}
                />
            </div>

            {showTier && (
                <TierBadge
                    tier={hero.tier}
                    size="xs"
                    className="absolute -right-1.5 -top-1.5 ring-2 ring-[#080a0f]"
                />
            )}
        </div>
    );
}
