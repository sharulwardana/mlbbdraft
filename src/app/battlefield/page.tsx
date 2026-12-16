import { Suspense } from "react";
import type { Metadata } from "next";
import { SYNC_INFO } from "@/data/heroes";
import { ITEMS } from "@/data/items";
import { BattlefieldTabsShell } from "@/components/battlefield/BattlefieldTabsShell";

export const metadata: Metadata = {
    title: `Peta Sanctum Island, Patch ${SYNC_INFO.patchVersion}, Item & Kamus`,
    description: `Panduan battlefield Mobile Legends Patch ${SYNC_INFO.patchVersion}: peta interaktif Sanctum Island, catatan patch, katalog ${ITEMS.length} item, emblem & battle spell, serta kamus CC.`,
};

export default function BattlefieldPage() {
    return (
        <div className="container-mlbb py-5 md:py-7">
            <Suspense
                fallback={
                    <div className="surface-panel rounded-lg p-8 text-center font-mono text-xs text-ink-muted">
                        MEMUAT PETA LAND OF DAWN...
                    </div>
                }
            >
                <BattlefieldTabsShell />
            </Suspense>
        </div>
    );
}
