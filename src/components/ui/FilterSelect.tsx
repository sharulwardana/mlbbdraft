"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterSelectOption<T extends string> {
    value: T;
    label: string;
}

export function FilterSelect<T extends string>({
    value,
    onChange,
    options,
    ariaLabel,
    align = "left",
    className,
}: {
    value: T;
    onChange: (value: T) => void;
    options: readonly FilterSelectOption<T>[];
    ariaLabel: string;
    align?: "left" | "right";
    className?: string;
}) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const activeOption = options.find((opt) => opt.value === value) ?? options[0];

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (e: MouseEvent | TouchEvent) => {
            if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onPointerDown);
        document.addEventListener("touchstart", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("mousedown", onPointerDown);
            document.removeEventListener("touchstart", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    return (
        <div ref={rootRef} className={cn("relative", className)}>
            <button
                type="button"
                aria-label={ariaLabel}
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-md border bg-[#080a0f] px-2.5 py-1.5 text-xs font-semibold transition focus:outline-none",
                    open
                        ? "border-role-gold text-white"
                        : "border-white/10 text-[#d5dce8] hover:border-white/25 hover:text-white"
                )}
            >
                <span className="truncate">{activeOption?.label}</span>
                <ChevronDown
                    className={cn(
                        "h-3.5 w-3.5 text-[#7c8698] shrink-0 transition-transform duration-150",
                        open && "rotate-180 text-role-gold"
                    )}
                />
            </button>

            {open && (
                <div
                    role="listbox"
                    aria-label={ariaLabel}
                    className={cn(
                        "absolute top-full z-40 mt-1.5 min-w-40 overflow-hidden rounded-lg border border-white/12 bg-[#0d111a]/98 p-1 shadow-2xl backdrop-blur-xl",
                        align === "right" ? "right-0" : "left-0"
                    )}
                >
                    {options.map((opt) => {
                        const selected = opt.value === value;
                        return (
                            <button
                                key={opt.value}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => {
                                    onChange(opt.value);
                                    setOpen(false);
                                }}
                                className={cn(
                                    "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition",
                                    selected
                                        ? "bg-role-gold/15 font-bold text-role-gold"
                                        : "font-medium text-[#c5cddb] hover:bg-white/6 hover:text-white"
                                )}
                            >
                                <span className="truncate">{opt.label}</span>
                                {selected && <Check className="h-3.5 w-3.5 text-role-gold shrink-0" />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}