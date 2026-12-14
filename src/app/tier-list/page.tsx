import { Suspense } from "react";
import { HEROES, SYNC_INFO } from "@/data/heroes";
import { TierBoard } from "@/components/tier-list/TierBoard";

export const metadata = {
    title: `MLBB Meta Tier List Patch ${SYNC_INFO.patchVersion} (S+ hingga C) — MLBBDRAFT`,
    description:
        "Peringkat hero Mobile Legends Patch 2.2.23 dari Tier S+ hingga C dengan Matrix View, perbandingan Mythic vs Glory+, dan Tabel Counter.",
};

export default function TierListPage() {
    return (
        <div className="container-mlbb py-5 md:py-7 space-y-4">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/8 pb-4">
                <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-role-gold">
                        PATCH {SYNC_INFO.patchVersion} · STATISTIK RANKED
                    </p>
                    <h1 className="font-display text-3xl xs:text-4xl font-extrabold uppercase tracking-wide text-white leading-none mt-1">
                        Meta Tier List
                    </h1>
                </div>
                <p className="font-mono text-[11px] text-[#7f899c]">
                    {HEROES.length} HERO · 5 LANE
                </p>
            </header>

            <Suspense
                fallback={
                    <div className="surface-panel rounded-lg p-8 text-center font-mono text-xs text-[#7c8698]">
                        MEMUAT DATA TIER LIST...
                    </div>
                }
            >
                <TierBoard />
            </Suspense>
        </div>
    );
}
