"use client";

import { useEffect, useId, useRef, useState } from "react";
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
    const [focusedIdx, setFocusedIdx] = useState(() =>
        Math.max(0, options.findIndex((o) => o.value === value))
    );
    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const listboxId = useId();
    const activeOption = options.find((opt) => opt.value === value) ?? options[0];

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (e: MouseEvent | TouchEvent) => {
            if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                triggerRef.current?.focus();
            }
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

    const toggleOpen = () => {
        if (!open) {
            setFocusedIdx(Math.max(0, options.findIndex((o) => o.value === value)));
        }
        setOpen((v) => !v);
    };

    const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!open) {
                setFocusedIdx(Math.max(0, options.findIndex((o) => o.value === value)));
                setOpen(true);
                return;
            }
            const delta = e.key === "ArrowDown" ? 1 : -1;
            setFocusedIdx((idx) => (idx + delta + options.length) % options.length);
        } else if (e.key === "Home" && open) {
            e.preventDefault();
            setFocusedIdx(0);
        } else if (e.key === "End" && open) {
            e.preventDefault();
            setFocusedIdx(options.length - 1);
        } else if ((e.key === "Enter" || e.key === " ") && open) {
            e.preventDefault();
            const picked = options[focusedIdx];
            if (picked) onChange(picked.value);
            setOpen(false);
        }
    };

    return (
        <div ref={rootRef} className={cn("relative", className)}>
            <button
                ref={triggerRef}
                type="button"
                role="combobox"
                aria-label={ariaLabel}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listboxId}
                aria-activedescendant={open ? `${listboxId}-opt-${focusedIdx}` : undefined}
                onClick={toggleOpen}
                onKeyDown={handleTriggerKeyDown}
                className={cn(
                    "flex h-9 w-full items-center justify-between gap-2 rounded-md border bg-surface-0 px-2.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-role-gold/60",
                    open
                        ? "border-role-gold text-white"
                        : "border-white/10 text-ink-primary hover:border-white/25 hover:text-white"
                )}
            >
                <span className="truncate">{activeOption?.label}</span>
                <ChevronDown
                    className={cn(
                        "h-3.5 w-3.5 text-ink-muted shrink-0 transition-transform duration-150",
                        open && "rotate-180 text-role-gold"
                    )}
                />
            </button>

            {open && (
                <div
                    id={listboxId}
                    role="listbox"
                    aria-label={ariaLabel}
                    className={cn(
                        "absolute top-full z-40 mt-1 min-w-40 max-w-[calc(100vw-2rem)] overflow-hidden rounded-md border border-white/12 bg-popover p-1 shadow-xl",
                        align === "right" ? "right-0" : "left-0"
                    )}
                >
                    {options.map((opt, idx) => {
                        const selected = opt.value === value;
                        const active = idx === focusedIdx;
                        return (
                            <button
                                key={opt.value}
                                id={`${listboxId}-opt-${idx}`}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onMouseEnter={() => setFocusedIdx(idx)}
                                onClick={() => {
                                    onChange(opt.value);
                                    setOpen(false);
                                    triggerRef.current?.focus();
                                }}
                                className={cn(
                                    "flex w-full items-center justify-between gap-2 rounded px-2.5 py-2 text-left text-xs transition",
                                    selected
                                        ? "bg-role-gold/15 font-semibold text-role-gold"
                                        : active
                                            ? "bg-white/8 text-white"
                                            : "font-medium text-ink-secondary hover:bg-white/6 hover:text-white"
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
