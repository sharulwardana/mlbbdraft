import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { HEROES, HERO_MAP, HERO_MYTHIC_STATS, SYNC_INFO } from "@/data/heroes";
import { HeroAvatar, RolePill, TierBadge } from "@/components/heroes/HeroAvatar";
import { PatchBadge } from "@/components/heroes/PatchBadge";
import { SkillCard } from "@/components/heroes/SkillCard";
import { BuildPath } from "@/components/heroes/BuildPath";
import { EmblemTree } from "@/components/heroes/EmblemTree";
import { CounterMatrix } from "@/components/heroes/CounterMatrix";
import { HeroAnalyticsPanel } from "@/components/heroes/HeroAnalyticsPanel";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
    return HEROES.map((hero) => ({ slug: hero.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const hero = HERO_MAP[slug];
    if (!hero) {
        return { title: "Hero Tidak Ditemukan — MLBBDRAFT" };
    }
    return {
        title: `${hero.name} Build, Emblem & Counter Patch ${SYNC_INFO.patchVersion} (Tier ${hero.tier}) — MLBBDRAFT`,
        description: `Statistik Mythical Glory+, skill Patch ${SYNC_INFO.patchVersion}, kurva power spike, counter, build item, dan emblem untuk ${hero.name}.`,
    };
}

const DAMAGE_LABELS = {
    physical: "Physical",
    magic: "Magic",
    true: "True DMG",
    mixed: "Hybrid",
};

const DIFFICULTY_LABELS: Record<1 | 2 | 3, string> = {
    1: "Rendah",
    2: "Menengah",
    3: "Tinggi",
};

async function HeroDetailContent({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const hero = HERO_MAP[slug];

    if (!hero) {
        notFound();
    }

    const mythicStats = HERO_MYTHIC_STATS[hero.slug];

    return (
        <div className="container-mlbb py-5 md:py-7 space-y-5">
            {/* Top Breadcrumb Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <Link
                    href="/heroes"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#8a94a6] transition hover:text-white"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Direktori {HEROES.length} Hero</span>
                </Link>

                <Link
                    href={"/draft?enemy=" + hero.slug}
                    className="inline-flex items-center gap-1.5 rounded-md border border-role-gold/40 bg-role-gold/10 px-3 py-1.5 font-semibold text-role-gold transition hover:bg-role-gold hover:text-[#080a0f]"
                >
                    <span>Counter {hero.name} di Draft</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
            </div>

            {/* HERO DOSSIER HEADER dengan Atmospheric Backdrop */}
            <header className="relative surface-panel overflow-hidden rounded-xl">
                {hero.image && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-72 sm:w-96 opacity-20"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={hero.image}
                            alt=""
                            className="h-full w-full object-cover object-top blur-[2px] scale-110"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-[#10131c] via-[#10131c]/70 to-transparent" />
                    </div>
                )}

                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5 p-4 xs:p-6">
                    {/* Identity */}
                    <div className="flex items-start xs:items-center gap-4 min-w-0">
                        <HeroAvatar hero={hero} size="xl" showTier />

                        <div className="min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#8a94a6]">
                                <span>{hero.classes.join(" · ")}</span>
                                <span>/</span>
                                <span className="text-[#dce2ee]">
                                    {DAMAGE_LABELS[hero.damageType]}
                                </span>
                                <PatchBadge status={hero.patchStatus} />
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                                <h1 className="font-display text-3xl xs:text-4xl font-extrabold uppercase tracking-wide text-white leading-none">
                                    {hero.name}
                                </h1>
                                <TierBadge tier={hero.tier} size="md" />
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                {hero.roles.map((r) => (
                                    <RolePill key={r} role={r} />
                                ))}
                                {hero.specialty.slice(0, 3).map((sp) => (
                                    <span
                                        key={sp}
                                        className="rounded border border-white/10 bg-white/4 px-2 py-0.5 text-[10px] font-medium text-[#b5bfd1]"
                                    >
                                        {sp}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 4 Live Metrics Strip (Glory+ + perbandingan Mythic) */}
                    <div className="grid grid-cols-2 xs:grid-cols-4 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 lg:min-w-95 xl:min-w-110 shrink-0 backdrop-blur-sm">
                        <div className="bg-[#0b0e16]/90 px-3.5 py-3">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7f899c]">
                                Win Rate (G+)
                            </p>
                            <p
                                className={cn(
                                    "mt-1 font-display text-2xl font-extrabold leading-none tabular-nums",
                                    hero.stats.winRate >= 52 ? "text-emerald-400" : "text-white"
                                )}
                            >
                                {hero.stats.winRate.toFixed(1)}%
                            </p>
                            {mythicStats && (
                                <p className="mt-1 font-mono text-[9px] text-[#7c8698]">
                                    Mythic {mythicStats.winRate.toFixed(1)}%
                                </p>
                            )}
                        </div>

                        <div className="bg-[#0b0e16]/90 px-3.5 py-3">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7f899c]">
                                Ban Rate
                            </p>
                            <p className="mt-1 font-display text-2xl font-extrabold leading-none text-rose-400 tabular-nums">
                                {hero.stats.banRate.toFixed(1)}%
                            </p>
                            {mythicStats && (
                                <p className="mt-1 font-mono text-[9px] text-[#7c8698]">
                                    Mythic {mythicStats.banRate.toFixed(1)}%
                                </p>
                            )}
                        </div>

                        <div className="bg-[#0b0e16]/90 px-3.5 py-3">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7f899c]">
                                Pick Rate
                            </p>
                            <p className="mt-1 font-display text-2xl font-extrabold leading-none text-role-mid tabular-nums">
                                {hero.stats.pickRate.toFixed(1)}%
                            </p>
                            {mythicStats && (
                                <p className="mt-1 font-mono text-[9px] text-[#7c8698]">
                                    Mythic {mythicStats.pickRate.toFixed(1)}%
                                </p>
                            )}
                        </div>

                        <div className="bg-[#0b0e16]/90 px-3.5 py-3">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7f899c]">
                                Kesulitan
                            </p>
                            <p className="mt-1 text-xs font-bold text-white leading-none">
                                {DIFFICULTY_LABELS[hero.difficulty]}
                            </p>
                            <div className="mt-2.5 flex gap-1">
                                {[1, 2, 3].map((lvl) => (
                                    <span
                                        key={lvl}
                                        className={cn(
                                            "h-1.5 flex-1 rounded-full",
                                            lvl <= hero.difficulty ? "bg-role-gold" : "bg-white/10"
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Patch 2.2.23 Summary Bar */}
                {hero.patchSummary && (
                    <div className="relative border-t border-white/8 bg-role-gold/8 px-4 xs:px-6 py-2.5 text-xs text-[#eceff6] flex flex-wrap items-center gap-2">
                        <PatchBadge status={hero.patchStatus} />
                        <span className="font-mono text-[10px] font-bold uppercase text-role-gold">
                            Patch {SYNC_INFO.patchVersion}:
                        </span>
                        <span>{hero.patchSummary}</span>
                    </div>
                )}

                {/* Priority Ban Note (hanya muncul jika memang high-ban di meta Glory+) */}
                {hero.stats.mustBanReason && (
                    <div className="relative border-t border-white/8 bg-rose-500/8 px-4 xs:px-6 py-2.5 text-xs text-rose-200">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-400 mr-2">
                            Prioritas Ban
                        </span>
                        <span>{hero.stats.mustBanReason}</span>
                    </div>
                )}
            </header>

            {/* Recharts Power Spike & Synergy Analytics */}
            <HeroAnalyticsPanel hero={hero} />

            {/* Main 2-Column Content */}
            <div className="grid gap-5 xl:grid-cols-12 lg:items-start">
                <div className="min-w-0 space-y-5 xl:col-span-7">
                    <SkillCard skills={hero.skills} dataStatus={hero.dataStatus} />
                    <CounterMatrix hero={hero} />
                </div>

                <div className="min-w-0 space-y-5 xl:col-span-5">
                    <BuildPath builds={hero.builds} />
                    <EmblemTree emblem={hero.emblem} />
                </div>
            </div>
        </div>
    );
}

export default function HeroDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <Suspense
            fallback={
                <div className="container-mlbb py-6 space-y-4">
                    <div className="surface-panel h-36 rounded-xl animate-pulse" />
                    <div className="surface-panel h-72 rounded-xl animate-pulse" />
                </div>
            }
        >
            <HeroDetailContent params={params} />
        </Suspense>
    );
}
