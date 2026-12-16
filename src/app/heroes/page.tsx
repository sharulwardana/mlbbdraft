import type { Metadata } from "next";
import { HEROES, SYNC_INFO } from "@/data/heroes";
import { HeroCatalog } from "@/components/heroes/HeroCatalog";

export const metadata: Metadata = {
    title: `Direktori ${HEROES.length} Hero Patch ${SYNC_INFO.patchVersion}`,
    description: `Katalog lengkap seluruh ${HEROES.length} hero Mobile Legends Patch ${SYNC_INFO.patchVersion} beserta statistik Mythical Glory+, panduan skill, build item, emblem, dan counter.`,
};

export default function HeroesPage() {
    return (
        <div className="container-mlbb py-5 md:py-7 space-y-4">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/8 pb-4">
                <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-role-gold">
                        Patch {SYNC_INFO.patchVersion} · {HEROES.length} Hero
                    </p>
                    <h1 className="font-display text-[clamp(1.875rem,3.6vw,2.5rem)] font-extrabold uppercase tracking-wide text-white leading-[0.95] mt-1">
                        Direktori {HEROES.length} Hero
                    </h1>
                </div>
            </header>

            <HeroCatalog />
        </div>
    );
}
