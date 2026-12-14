import { HEROES, SYNC_INFO } from "@/data/heroes";
import { HeroCatalog } from "@/components/heroes/HeroCatalog";

export const metadata = {
    title: `Direktori ${HEROES.length} Hero Mobile Legends Patch ${SYNC_INFO.patchVersion} — MLBBDRAFT`,
    description:
        "Katalog lengkap seluruh hero Mobile Legends Patch 2.2.23 beserta statistik Mythical Glory+, panduan skill, build item, emblem, dan counter.",
};

export default function HeroesPage() {
    return (
        <div className="container-mlbb py-5 md:py-7 space-y-4">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/8 pb-4">
                <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-role-gold">
                        PATCH {SYNC_INFO.patchVersion} · {HEROES.length} HERO
                    </p>
                    <h1 className="font-display text-3xl xs:text-4xl font-extrabold uppercase tracking-wide text-white leading-none mt-1">
                        Direktori {HEROES.length} Hero
                    </h1>
                </div>
            </header>

            <HeroCatalog />
        </div>
    );
}
