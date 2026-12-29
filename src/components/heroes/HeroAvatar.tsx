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
        badge: "bg-role-gold text-[#090a0d] font-extrabold border border-[#e6be6c]",
        spine: "bg-role-gold text-[#090a0d]",
        rowBg: "bg-surface-1",
        border: "border-role-gold/40",
        label: "OP / Prioritas Ban",
    },
    S: {
        badge: "bg-[#261418] text-[#ee7c88] font-bold border border-[#ee7c88]/35",
        spine: "bg-[#b84453] text-white",
        rowBg: "bg-surface-1",
        border: "border-white/10",
        label: "Meta Kuat",
    },
    A: {
        badge: "bg-[#132030] text-[#73b4ed] font-bold border border-[#73b4ed]/35",
        spine: "bg-[#3875ad] text-white",
        rowBg: "bg-surface-1",
        border: "border-white/10",
        label: "Solid Pick",
    },
    B: {
        badge: "bg-[#11221c] text-[#5cc49f] font-semibold border border-[#5cc49f]/30",
        spine: "bg-[#2d7e63] text-white",
        rowBg: "bg-surface-1",
        border: "border-white/10",
        label: "Situasional",
    },
    C: {
        badge: "bg-[#171a22] text-ink-secondary font-semibold border border-white/12",
        spine: "bg-[#292f3d] text-[#d4dae4]",
        rowBg: "bg-surface-1",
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
        xs: "min-w-6 px-1.5 py-0.5 text-[11px] rounded-sm",
        sm: "min-w-7 px-1.5 py-0.5 text-xs rounded-sm",
        md: "min-w-8 px-2 py-1 text-sm rounded",
        lg: "min-w-10 px-2.5 py-1 text-base rounded",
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
                "inline-flex items-center gap-1 rounded-sm border font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 leading-none",
                compact ? "px-1.5 py-0.5 text-[9.5px]" : "px-2 py-1 text-[10px]",
                "bg-surface-2 border-white/10",
                meta.colorClass,
                className
            )}
        >
            <LaneIcon role={role} className={compact ? "h-2.5 w-2.5" : "h-3 w-3"} />
            <span>{compact ? meta.shortLabel : meta.label}</span>
        </span>
    );
}

export type HeroAvatarData = Pick<
    Hero,
    "slug" | "name" | "image" | "accentColor" | "tier"
>;

export function HeroAvatar({
    hero,
    size = "md",
    showTier = false,
    className,
}: {
    hero: HeroAvatarData;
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
        xs: "h-8 w-8 text-xs rounded",
        sm: "h-9 w-9 text-xs rounded",
        md: "h-11 w-11 text-sm rounded-md",
        lg: "h-14 w-14 text-lg rounded-md",
        xl: "h-20 w-20 sm:h-22 sm:w-22 text-2xl rounded-lg",
    }[size];

    return (
        <div className={cn("relative shrink-0", className)}>
            <div
                className={cn(
                    "relative flex items-center justify-center overflow-hidden border border-white/12 bg-surface-2 font-display font-extrabold tracking-wider text-ink-primary select-none",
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
                        className="h-full w-full object-cover object-top"
                    />
                ) : (
                    <span className="relative text-ink-secondary">{initials}</span>
                )}

                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 opacity-90"
                    style={{ backgroundColor: hero.accentColor }}
                />
            </div>

            {showTier && (
                <TierBadge
                    tier={hero.tier}
                    size="xs"
                    className="absolute -right-1.5 -top-1.5 ring-2 ring-surface-0"
                />
            )}
        </div>
    );
}
