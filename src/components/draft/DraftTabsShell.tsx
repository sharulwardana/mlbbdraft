"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { HEROES_LITE as HEROES, SYNC_INFO } from "@/data/heroes-lite";
import { DraftAssistant } from "@/components/draft/DraftAssistant";
import { BanPriorityBoard } from "@/components/draft/BanPriorityBoard";
import { cn } from "@/lib/utils";

type DraftTab = "counter" | "ban";

export function DraftTabsShell() {
    const searchParams = useSearchParams();
    const router = useRouter();
    // Single source of truth from URL query param (supports back/forward & deep links with zero effect sync)
    const activeTab: DraftTab = searchParams.get("tab") === "ban" ? "ban" : "counter";

    const switchTab = (tab: DraftTab) => {
        if (tab === activeTab) return;
        const params = new URLSearchParams(searchParams.toString());
        if (tab === "ban") params.set("tab", "ban");
        else params.delete("tab");
        const qs = params.toString();
        router.replace(qs ? `/draft?${qs}` : "/draft", { scroll: false });
    };

    return (
        <div className="space-y-4">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/8">
                <div className="min-w-0 pb-3">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-role-gold">
                        Patch {SYNC_INFO.patchVersion} · Draft 5v5
                    </p>
                    <h1 className="mt-1 font-display text-[clamp(1.875rem,3.6vw,2.5rem)] font-extrabold uppercase tracking-wide text-white leading-[0.95]">
                        Draft Counter &amp; Priority Ban
                    </h1>
                </div>

                <div
                    role="tablist"
                    aria-label="Mode draft"
                    className="grid grid-cols-2 w-full md:flex md:w-auto items-center gap-1"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "counter"}
                        onClick={() => switchTab("counter")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "counter"
                                ? "text-white"
                                : "text-ink-muted hover:text-ink-primary"
                        )}
                    >
                        <span className="sm:hidden">Counter 5v5</span>
                        <span className="hidden sm:inline">Counter &amp; Sinergi 5v5</span>
                        {activeTab === "counter" && (
                            <span
                                aria-hidden="true"
                                className="absolute inset-x-0 bottom-0 h-0.5 bg-role-gold"
                            />
                        )}
                    </button>

                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "ban"}
                        onClick={() => switchTab("ban")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "ban"
                                ? "text-white"
                                : "text-ink-muted hover:text-ink-primary"
                        )}
                    >
                        <span className="sm:hidden">Priority Ban</span>
                        <span className="hidden sm:inline">Priority Ban ({HEROES.length})</span>
                        {activeTab === "ban" && (
                            <span
                                aria-hidden="true"
                                className="absolute inset-x-0 bottom-0 h-0.5 bg-enemy"
                            />
                        )}
                    </button>
                </div>
            </header>

            {activeTab === "counter" ? <DraftAssistant /> : <BanPriorityBoard />}
        </div>
    );
}
