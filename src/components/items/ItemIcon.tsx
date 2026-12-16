"use client";

import { useState } from "react";
import { Footprints, Shield, Swords, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Item } from "@/types/mlbb";

const FALLBACK_META: Record<
    Item["category"],
    { icon: typeof Swords; color: string }
> = {
    attack: { icon: Swords, color: "text-role-exp" },
    magic: { icon: Wand2, color: "text-role-mid" },
    defense: { icon: Shield, color: "text-positive" },
    movement: { icon: Footprints, color: "text-role-roam" },
};

export function ItemIcon({
    name,
    image,
    category = "attack",
    size = "md",
    active = false,
    className,
}: {
    name: string;
    image?: string;
    category?: Item["category"];
    size?: "xs" | "sm" | "md" | "lg";
    active?: boolean;
    className?: string;
}) {
    const [failed, setFailed] = useState(false);
    const meta = FALLBACK_META[category];
    const Icon = meta.icon;

    const sizeClass = {
        xs: "h-7 w-7 rounded-sm",
        sm: "h-9 w-9 rounded",
        md: "h-11 w-11 rounded-md",
        lg: "h-13 w-13 rounded-md",
    }[size];

    return (
        <span
            className={cn(
                "relative inline-flex items-center justify-center overflow-hidden border bg-surface-0 shrink-0 transition-colors",
                sizeClass,
                active
                    ? "border-role-gold ring-1 ring-role-gold/30"
                    : "border-white/12 group-hover:border-white/25",
                className
            )}
        >
            {image && !failed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    onError={() => setFailed(true)}
                    className="h-full w-full object-cover scale-105"
                />
            ) : (
                <Icon className={cn("h-4 w-4", meta.color)} />
            )}
        </span>
    );
}
