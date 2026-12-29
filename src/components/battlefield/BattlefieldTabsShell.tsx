"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ITEMS } from "@/data/items";
import { SYNC_INFO } from "@/data/heroes-lite";
import { InteractiveMap } from "@/components/battlefield/InteractiveMap";
import { PatchNotesList } from "@/components/battlefield/PatchNotesList";
import { ItemEncyclopedia } from "@/components/battlefield/ItemEncyclopedia";
import { EmblemReference } from "@/components/battlefield/EmblemReference";
import { GlossaryPanel } from "@/components/battlefield/GlossaryPanel";
import { MLBB_GLOSSARY } from "@/data/mlbb-glossary";
import { cn } from "@/lib/utils";

type BattlefieldTab = "map" | "patch" | "items" | "emblems" | "glossary";

function parseTab(param: string | null): BattlefieldTab {
    if (param === "items") return "items";
    if (param === "patch") return "patch";
    if (param === "emblems") return "emblems";
    if (param === "glossary") return "glossary";
    return "map";
}

const TABS: { id: BattlefieldTab; label: string; barClass: string }[] = [
    { id: "map", label: "Peta Map", barClass: "bg-role-gold" },
    { id: "patch", label: `Patch ${SYNC_INFO.patchVersion}`, barClass: "bg-role-mid" },
    { id: "items", label: `Item (${ITEMS.length})`, barClass: "bg-positive" },
    { id: "emblems", label: "Emblem & Spell", barClass: "bg-role-jungle" },
    { id: "glossary", label: `Kamus CC (${MLBB_GLOSSARY.length})`, barClass: "bg-sky-400" },
];

export function BattlefieldTabsShell() {
    const searchParams = useSearchParams();
    const router = useRouter();
    // Single source of truth from URL query param (supports back/forward & deep links cleanly)
    const activeTab = parseTab(searchParams.get("tab"));
    const initialQuery = searchParams.get("q") ?? "";

    const switchTab = (tab: BattlefieldTab) => {
        if (tab === activeTab) return;
        const params = new URLSearchParams(searchParams.toString());
        if (tab === "map") params.delete("tab");
        else params.set("tab", tab);
        if (tab !== "items" && tab !== "glossary") params.delete("q");
        const qs = params.toString();
        router.replace(qs ? `/battlefield?${qs}` : "/battlefield", { scroll: false });
    };

    return (
        <div className="space-y-4">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 border-b border-white/8">
                <div className="min-w-0 pb-2 lg:pb-3">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-role-gold">
                        Patch {SYNC_INFO.patchVersion} · Panduan Battlefield
                    </p>
                    <h1 className="mt-1 font-display text-[clamp(1.875rem,3.6vw,2.5rem)] font-extrabold uppercase tracking-wide text-white leading-[0.95]">
                        Map, Patch, Item &amp; Kamus
                    </h1>
                </div>

                {/* Single-row scrollable tabs so active underline always sits cleanly on the bottom border */}
                <div
                    role="tablist"
                    aria-label="Bagian panduan battlefield"
                    className="flex items-center gap-1 overflow-x-auto no-scrollbar -mx-1 px-1"
                >
                    {TABS.map((tab) => {
                        const active = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => switchTab(tab.id)}
                                className={cn(
                                    "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                                    active ? "text-white" : "text-ink-muted hover:text-ink-primary"
                                )}
                            >
                                <span>{tab.label}</span>
                                {active && (
                                    <motion.span
                                        layoutId="battlefield-active-tab"
                                        transition={{ type: "spring", stiffness: 460, damping: 36 }}
                                        aria-hidden="true"
                                        className={cn("absolute inset-x-0 bottom-0 h-0.5", tab.barClass)}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </header>

            <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
            >
                {activeTab === "map" && <InteractiveMap />}
                {activeTab === "patch" && <PatchNotesList />}
                {activeTab === "items" && <ItemEncyclopedia key={initialQuery} initialQuery={initialQuery} />}
                {activeTab === "emblems" && <EmblemReference />}
                {activeTab === "glossary" && <GlossaryPanel key={initialQuery} initialQuery={initialQuery} />}
            </motion.div>
        </div>
    );
}
