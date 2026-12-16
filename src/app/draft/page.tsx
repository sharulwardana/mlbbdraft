import { Suspense } from "react";
import type { Metadata } from "next";
import { SYNC_INFO } from "@/data/heroes";
import { DraftTabsShell } from "@/components/draft/DraftTabsShell";

export const metadata: Metadata = {
    title: `Draft Counter 5v5 & Priority Ban Patch ${SYNC_INFO.patchVersion}`,
    description: `Simulasi draft pick 5v5 Mobile Legends Patch ${SYNC_INFO.patchVersion} dengan analisis tempo Early/Mid/Late, rekomendasi counter hero, build item adaptif, emblem, spell, dan daftar priority ban.`,
};

export default function DraftPage() {
    return (
        <div className="container-mlbb py-5 md:py-7">
            <Suspense
                fallback={
                    <div className="surface-panel rounded-lg p-8 text-center font-mono text-xs text-ink-muted">
                        MEMUAT DRAFT ENGINE...
                    </div>
                }
            >
                <DraftTabsShell />
            </Suspense>
        </div>
    );
}
