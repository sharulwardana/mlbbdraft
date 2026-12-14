"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { HEROES, SYNC_INFO } from "@/data/heroes";
import { DraftAssistant } from "@/components/draft/DraftAssistant";
import { BanPriorityBoard } from "@/components/draft/BanPriorityBoard";
import { cn } from "@/lib/utils";

function DraftTabsContent() {
    const searchParams = useSearchParams();
    const initialTab = searchParams.get("tab") === "ban" ? "ban" : "counter";
    const [activeTab, setActiveTab] = useState<"counter" | "ban">(initialTab);

    return (
        <div className="space-y-4">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/8">
                <div className="min-w-0 pb-3">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-role-gold">
                        PATCH {SYNC_INFO.patchVersion} · DRAFT 5V5
                    </p>
                    <h1 className="mt-1 font-display text-3xl xs:text-4xl font-extrabold uppercase tracking-wide text-white leading-none">
                        Draft Counter &amp; Priority Ban
                    </h1>
                </div>

                <div className="grid grid-cols-2 w-full md:flex md:w-auto items-center gap-1">
                    <button
                        type="button"
                        onClick={() => setActiveTab("counter")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "counter"
                                ? "text-white"
                                : "text-[#7c8698] hover:text-[#d8dee9]"
                        )}
                    >
                        <span className="sm:hidden">Counter 5v5</span><span className="hidden sm:inline">Counter &amp; Sinergi 5v5</span>
                        {activeTab === "counter" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-role-gold" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("ban")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "ban"
                                ? "text-white"
                                : "text-[#7c8698] hover:text-[#d8dee9]"
                        )}
                    >
                        <span className="sm:hidden">Priority Ban</span><span className="hidden sm:inline">Priority Ban ({HEROES.length})</span>
                        {activeTab === "ban" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-rose-400" />
                        )}
                    </button>
                </div>
            </header>

            {activeTab === "counter" ? <DraftAssistant /> : <BanPriorityBoard />}
        </div>
    );
}

export default function DraftPage() {
    return (
        <div className="container-mlbb py-5 md:py-7">
            <Suspense
                fallback={
                    <div className="surface-panel rounded-lg p-8 text-center font-mono text-xs text-[#7c8698]">
                        MEMUAT DRAFT ENGINE...
                    </div>
                }
            >
                <DraftTabsContent />
            </Suspense>
        </div>
    );
}
