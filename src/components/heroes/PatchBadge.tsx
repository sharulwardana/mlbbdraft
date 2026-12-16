"use client";

import { cn } from "@/lib/utils";
import { SYNC_INFO } from "@/data/heroes";
import { PatchStatus } from "@/types/mlbb";

const STATUS_STYLE: Record<PatchStatus, { label: string; cls: string }> = {
    Revamp: { label: "REVAMP", cls: "border-role-gold/40 bg-role-gold/12 text-role-gold" },
    Buff: { label: "BUFF", cls: "border-emerald-400/35 bg-emerald-500/10 text-emerald-300" },
    Nerf: { label: "NERF", cls: "border-rose-400/35 bg-rose-500/10 text-rose-300" },
    Adjust: { label: "ADJ", cls: "border-white/15 bg-white/6 text-[#c5cddb]" },
    New: { label: "NEW", cls: "border-white/20 bg-white/10 text-white" },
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

    return (
        <span
            className={cn(
                "inline-flex items-center rounded border font-mono font-bold uppercase tracking-wider leading-none shrink-0",
                compact ? "px-1 py-0.5 text-[8px]" : "px-1.5 py-0.5 text-[9px]",
                meta.cls,
                className
            )}
            title={"Patch " + SYNC_INFO.patchVersion + ": " + status}
        >
            {meta.label}
        </span>
    );
}