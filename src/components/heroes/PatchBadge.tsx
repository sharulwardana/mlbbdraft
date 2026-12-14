"use client";

import { ArrowDownRight, ArrowUpRight, RefreshCw, SlidersHorizontal, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { PatchStatus } from "@/types/mlbb";

const STATUS_STYLE: Record<
    PatchStatus,
    { label: string; cls: string; icon: typeof ArrowUpRight }
> = {
    Revamp: {
        label: "REVAMP",
        cls: "border-role-gold/50 bg-role-gold/15 text-role-gold",
        icon: RefreshCw,
    },
    Buff: {
        label: "BUFF",
        cls: "border-emerald-400/40 bg-emerald-500/12 text-emerald-300",
        icon: ArrowUpRight,
    },
    Nerf: {
        label: "NERF",
        cls: "border-rose-400/40 bg-rose-500/12 text-rose-300",
        icon: ArrowDownRight,
    },
    Adjust: {
        label: "ADJ",
        cls: "border-role-mid/40 bg-role-mid/12 text-role-mid",
        icon: SlidersHorizontal,
    },
    New: {
        label: "NEW",
        cls: "border-role-jungle/45 bg-role-jungle/15 text-role-jungle",
        icon: Sparkles,
    },
};

export function PatchBadge({
    status,
    compact = false,
    className,
}: {
    status?: PatchStatus;
    compact?: boolean;
    className?: string;
}) {
    if (!status) return null;
    const meta = STATUS_STYLE[status];
    const Icon = meta.icon;

    return (
        <span
            className={cn(
                "inline-flex items-center gap-0.5 rounded border font-mono font-bold uppercase tracking-wider leading-none shrink-0",
                compact ? "px-1 py-0.5 text-[8px]" : "px-1.5 py-0.5 text-[9px]",
                meta.cls,
                className
            )}
            title={`Patch 2.2.23: ${status}`}
        >
            <Icon className={compact ? "h-2.5 w-2.5" : "h-2.5 w-2.5"} />
            <span>{meta.label}</span>
        </span>
    );
}
