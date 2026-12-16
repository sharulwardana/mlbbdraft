"use client";

import { useMemo, useState } from "react";
import officialSync from "@/data/official-sync.json";
import { cn } from "@/lib/utils";
import { LaneRole } from "@/types/mlbb";

const OFFICIAL_LANES = (officialSync.lanes ?? {}) as Partial<
    Record<LaneRole, string>
>;

function LaneFallbackSvg({
    role,
    className,
}: {
    role: LaneRole;
    className: string;
}) {
    switch (role) {
        case "gold":
            return (
                <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
                    <path d="M8 1.5L13.5 8L8 14.5L2.5 8L8 1.5Z" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="8" cy="8" r="2" fill="currentColor" />
                </svg>
            );
        case "exp":
            return (
                <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
                    <path d="M3 3H13V8.2C13 11.4 10.7 13.5 8 14.5C5.3 13.5 3 11.4 3 8.2V3Z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 5.5V10.5M5.8 8H10.2" stroke="currentColor" strokeWidth="1.4" />
                </svg>
            );
        case "mid":
            return (
                <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
                    <path d="M2.5 13.5L13.5 2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                    <path d="M2.5 6V2.5H6M10 13.5H13.5V10" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
                </svg>
            );
        case "jungle":
            return (
                <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
                    <path d="M3.5 13L6 3.5L8 8.5L10 3.5L12.5 13" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
            );
        case "roam":
            return (
                <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
                    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M8 2.5V5M8 11V13.5M2.5 8H5M11 8H13.5" stroke="currentColor" strokeWidth="1.4" />
                    <circle cx="8" cy="8" r="1.4" fill="currentColor" />
                </svg>
            );
    }
}

function LaneIconImg({
    role,
    className,
}: {
    role: LaneRole;
    className: string;
}) {
    const candidates = useMemo(() => {
        const list = [
            `/images/lanes/${role}-official.png`,
            `/images/lanes/${role}.png`,
            OFFICIAL_LANES[role] ?? null,
        ].filter((v): v is string => Boolean(v));
        return [...new Set(list)];
    }, [role]);

    const [candidateIdx, setCandidateIdx] = useState(0);
    const activeSrc = candidates[candidateIdx];

    if (activeSrc && candidateIdx < candidates.length) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={activeSrc}
                alt=""
                aria-hidden="true"
                onError={() => setCandidateIdx((prev) => prev + 1)}
                className={cn("object-contain shrink-0", className)}
            />
        );
    }

    return <LaneFallbackSvg role={role} className={className} />;
}

export function LaneIcon({
    role,
    className = "h-3.5 w-3.5",
}: {
    role: LaneRole;
    className?: string;
}) {
    // Keying by role cleanly resets candidateIdx when role prop changes without useEffect.
    return <LaneIconImg key={role} role={role} className={className} />;
}
