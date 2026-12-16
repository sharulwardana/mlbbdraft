"use client";

import { cn } from "@/lib/utils";
import { SYNC_INFO } from "@/data/heroes";
import { PatchStatus } from "@/types/mlbb";

const STATUS_STYLE: Record<PatchStatus, { label: string; cls: string }> = {
    Revamp: {
        label: "REVAMP",
        cls: "border-role-gold/55 bg-[#12100a]/92 text-[#f0c774]",
    },
    Buff: {
        label: "BUFF",
        cls: "border-emerald-400/50 bg-[#071410]/92 text-emerald-300",
    },
    Nerf: {
        label: "NERF",
        cls: "border-rose-400/55 bg-[#18090c]/92 text-rose-300",
    },
    Adjust: {
        label: "ADJ",
        cls: "border-white/25 bg-[#0b0d12]/92 text-[#dce1ea]",
    },
    New: {
        label: "NEW",
        cls: "border-sky-400/50 bg-[#09121a]/92 text-sky-200",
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

    return (
        <span
            className={cn(
                "inline-flex items-center rounded border font-mono font-bold uppercase tracking-wider leading-none shrink-0",
                compact ? "px-1 py-0.5 text-[8px]" : "px-1.5 py-0.5 text-[9px]",
                meta.cls,
                className
            )}
            title={`Patch ${SYNC_INFO.patchVersion}: ${status}`}
        >
            {meta.label}
        </span>
    );
}
