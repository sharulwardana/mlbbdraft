import { Suspense } from "react";
import type { Metadata } from "next";
import { HEROES, SYNC_INFO } from "@/data/heroes";
import { TierBoard } from "@/components/tier-list/TierBoard";

export const metadata: Metadata = {
    title: `Meta Tier List Patch ${SYNC_INFO.patchVersion} (S+ hingga C)`,
    description: `Peringkat ${HEROES.length} hero Mobile Legends Patch ${SYNC_INFO.patchVersion} dari Tier S+ hingga C lintas rank Epic hingga Glory+, lengkap dengan Matrix View dan Tabel Counter.`,
};

export default function TierListPage() {
    return (
        <div className="container-mlbb py-5 md:py-7 space-y-4">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/8 pb-4">
                <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-role-gold">
                        Patch {SYNC_INFO.patchVersion} · Statistik Ranked
                    </p>
                    <h1 className="font-display text-[clamp(1.875rem,3.6vw,2.5rem)] font-extrabold uppercase tracking-wide text-white leading-[0.95] mt-1">
                        Meta Tier List
                    </h1>
                </div>
                <p className="font-mono text-[11px] text-ink-muted">
                    {HEROES.length} Hero · 5 Lane
                </p>
            </header>

            <Suspense
                fallback={
                    <div className="surface-panel rounded-lg p-8 text-center font-mono text-xs text-ink-muted">
                        MEMUAT DATA TIER LIST...
                    </div>
                }
            >
                <TierBoard />
            </Suspense>
        </div>
    );
}
