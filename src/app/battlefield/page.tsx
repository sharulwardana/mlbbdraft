"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ITEMS } from "@/data/items";
import { SYNC_INFO } from "@/data/heroes";
import { InteractiveMap } from "@/components/battlefield/InteractiveMap";
import { PatchNotesList } from "@/components/battlefield/PatchNotesList";
import { ItemEncyclopedia } from "@/components/battlefield/ItemEncyclopedia";
import { EmblemReference } from "@/components/battlefield/EmblemReference";
import { GlossaryPanel } from "@/components/battlefield/GlossaryPanel";
import { MLBB_GLOSSARY } from "@/data/mlbb-glossary";
import { cn } from "@/lib/utils";

type BattlefieldTab = "map" | "patch" | "items" | "emblems" | "glossary";

function BattlefieldTabsContent() {
    const searchParams = useSearchParams();
    const paramTab = searchParams.get("tab");
    const initialQuery = searchParams.get("q") ?? "";

    const initialTab: BattlefieldTab =
        paramTab === "items"
            ? "items"
            : paramTab === "patch"
                ? "patch"
                : paramTab === "emblems"
                    ? "emblems"
                    : paramTab === "glossary"
                        ? "glossary"
                        : "map";

    const [activeTab, setActiveTab] = useState<BattlefieldTab>(initialTab);

    return (
        <div className="space-y-4">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 border-b border-white/8">
                <div className="min-w-0 pb-3">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-role-gold">
                        PATCH {SYNC_INFO.patchVersion} · PANDUAN BATTLEFIELD
                    </p>
                    <h1 className="mt-1 font-display text-3xl xs:text-4xl font-extrabold uppercase tracking-wide text-white leading-none">
                        Map, Patch, Item &amp; Kamus
                    </h1>
                </div>

                <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
                    <button
                        type="button"
                        onClick={() => setActiveTab("map")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "map"
                                ? "text-white"
                                : "text-[#7c8698] hover:text-[#d8dee9]"
                        )}
                    >
                        <span>Peta Map</span>
                        {activeTab === "map" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-role-gold" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("patch")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "patch"
                                ? "text-white"
                                : "text-[#7c8698] hover:text-[#d8dee9]"
                        )}
                    >
                        <span>Patch {SYNC_INFO.patchVersion}</span>
                        {activeTab === "patch" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-role-mid" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("items")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "items"
                                ? "text-white"
                                : "text-[#7c8698] hover:text-[#d8dee9]"
                        )}
                    >
                        <span>Item ({ITEMS.length})</span>
                        {activeTab === "items" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-400" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("emblems")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "emblems"
                                ? "text-white"
                                : "text-[#7c8698] hover:text-[#d8dee9]"
                        )}
                    >
                        <span>Emblem &amp; Spell</span>
                        {activeTab === "emblems" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-role-jungle" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("glossary")}
                        className={cn(
                            "relative px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0",
                            activeTab === "glossary"
                                ? "text-white"
                                : "text-[#7c8698] hover:text-[#d8dee9]"
                        )}
                    >
                        <span>Kamus CC ({MLBB_GLOSSARY.length})</span>
                        {activeTab === "glossary" && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-sky-400" />
                        )}
                    </button>
                </div>
            </header>

            {activeTab === "map" && <InteractiveMap />}
            {activeTab === "patch" && <PatchNotesList />}
            {activeTab === "items" && (
                <ItemEncyclopedia initialQuery={initialQuery} />
            )}
            {activeTab === "emblems" && <EmblemReference />}
            {activeTab === "glossary" && (
                <GlossaryPanel initialQuery={initialQuery} />
            )}
        </div>
    );
}

export default function BattlefieldPage() {
    return (
        <div className="container-mlbb py-5 md:py-7">
            <Suspense
                fallback={
                    <div className="surface-panel rounded-lg p-8 text-center font-mono text-xs text-[#7c8698]">
                        MEMUAT PETA LAND OF DAWN...
                    </div>
                }
            >
                <BattlefieldTabsContent />
            </Suspense>
        </div>
    );
}
