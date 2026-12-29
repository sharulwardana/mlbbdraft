import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
    DEFAULT_META_RANK,
    HEROES,
    HERO_MAP,
    HERO_RANK_STATS,
    RANK_BRACKET_META,
    SYNC_INFO,
} from "@/data/heroes";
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
        return { title: "Hero Tidak Ditemukan" };
    }
    return {
        title: `${hero.name} Build, Emblem & Counter Patch ${SYNC_INFO.patchVersion} (Tier ${hero.tier})`,
        description: `Statistik ${RANK_BRACKET_META[DEFAULT_META_RANK].label}, skill Patch ${SYNC_INFO.patchVersion}, kurva power spike, counter, build item, dan emblem untuk ${hero.name}.`,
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

    const primaryRankShort =
        DEFAULT_META_RANK === "glory"
            ? "G+"
            : RANK_BRACKET_META[DEFAULT_META_RANK].shortLabel;
    const secondaryRankKey = DEFAULT_META_RANK === "glory" ? "mythic" : "legend";
    const secondaryStats = HERO_RANK_STATS[hero.slug]?.[secondaryRankKey];
    const secondaryLabel = RANK_BRACKET_META[secondaryRankKey].shortLabel;

    return (
        <div className="container-mlbb py-5 md:py-7 space-y-5">
            {/* Top Breadcrumb Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <Link
                    href="/heroes"
                    className="inline-flex items-center gap-1.5 font-semibold text-ink-muted transition-colors hover:text-white"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Direktori {HEROES.length} Hero</span>
                </Link>

                <Link
                    href={`/draft?enemy=${hero.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-role-gold/45 bg-role-gold/10 px-3 py-1.5 font-semibold text-role-gold transition-colors hover:bg-role-gold hover:text-[#090a0d]"
                >
                    <span>Counter {hero.name} di Draft</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
            </div>

            {/* Hero Dossier Header */}
            <header className="surface-panel overflow-hidden rounded-lg">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 p-4 sm:p-6">
                    {/* Identity (single TierBadge beside heading — no duplicate avatar badge) */}
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                        <HeroAvatar hero={hero} size="xl" />

                        <div className="min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                                <span>{hero.classes.join(" · ")}</span>
                                <span>/</span>
                                <span className="text-ink-primary">
                                    {DAMAGE_LABELS[hero.damageType]}
                                </span>
                                <PatchBadge status={hero.patchStatus} />
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                                <h1 className="font-display text-[clamp(2rem,4vw,2.6rem)] font-extrabold uppercase tracking-wide text-white leading-[0.95]">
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
                                        className="rounded-sm border border-white/10 bg-surface-2 px-2 py-0.5 text-[10px] font-medium text-ink-secondary"
                                    >
                                        {sp}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 4 Metrics Grid — 2x2 on mobile to prevent clipping, 4x1 on sm+ */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 lg:min-w-95 xl:min-w-110 shrink-0">
                        <div className="bg-surface-0 px-3.5 py-3 min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted whitespace-nowrap">
                                Win Rate ({primaryRankShort})
                            </p>
                            <p
                                className={cn(
                                    "mt-1 font-display text-2xl font-extrabold leading-none tabular-nums",
                                    hero.stats.winRate >= 52 ? "text-positive" : "text-white"
                                )}
                            >
                                {hero.stats.winRate.toFixed(1)}%
                            </p>
                            {secondaryStats && (
                                <p className="mt-1 font-mono text-[9.5px] text-ink-muted tabular-nums">
                                    {secondaryLabel} {secondaryStats.winRate.toFixed(1)}%
                                </p>
                            )}
                        </div>

                        <div className="bg-surface-0 px-3.5 py-3 min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted whitespace-nowrap">
                                Ban Rate
                            </p>
                            <p className="mt-1 font-display text-2xl font-extrabold leading-none text-enemy tabular-nums">
                                {hero.stats.banRate.toFixed(1)}%
                            </p>
                            {secondaryStats && (
                                <p className="mt-1 font-mono text-[9.5px] text-ink-muted tabular-nums">
                                    {secondaryLabel} {secondaryStats.banRate.toFixed(1)}%
                                </p>
                            )}
                        </div>

                        <div className="bg-surface-0 px-3.5 py-3 min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted whitespace-nowrap">
                                Pick Rate
                            </p>
                            <p className="mt-1 font-display text-2xl font-extrabold leading-none text-role-mid tabular-nums">
                                {hero.stats.pickRate.toFixed(1)}%
                            </p>
                            {secondaryStats && (
                                <p className="mt-1 font-mono text-[9.5px] text-ink-muted tabular-nums">
                                    {secondaryLabel} {secondaryStats.pickRate.toFixed(1)}%
                                </p>
                            )}
                        </div>

                        <div className="bg-surface-0 px-3.5 py-3 min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted whitespace-nowrap">
                                Kesulitan
                            </p>
                            <p className="mt-1.5 text-xs font-bold text-white leading-none">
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

                {/* Patch Summary Bar */}
                {hero.patchSummary && (
                    <div className="relative border-t border-white/8 bg-role-gold/[0.07] px-4 sm:px-6 py-2.5 text-xs text-ink-primary flex flex-wrap items-center gap-2">
                        <PatchBadge status={hero.patchStatus} />
                        <span className="font-mono text-[10px] font-bold uppercase text-role-gold">
                            Patch {SYNC_INFO.patchVersion}:
                        </span>
                        <span className="leading-relaxed">{hero.patchSummary}</span>
                    </div>
                )}

                {/* Priority Ban Note */}
                {hero.stats.mustBanReason && (
                    <div className="relative border-t border-white/8 bg-enemy/[0.07] px-4 sm:px-6 py-2.5 text-xs text-rose-100 leading-relaxed">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-enemy mr-2">
                            Prioritas Ban
                        </span>
                        <span>{hero.stats.mustBanReason}</span>
                    </div>
                )}
            </header>

            {/* Power Spike & Synergy Analytics */}
            <HeroAnalyticsPanel hero={hero} />

            {/* Main 2-Column Content */}
            <div className="grid gap-5 xl:grid-cols-12 xl:items-start">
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
                    <div className="surface-panel h-36 rounded-lg animate-pulse" />
                    <div className="surface-panel h-72 rounded-lg animate-pulse" />
                </div>
            }
        >
            <HeroDetailContent params={params} />
        </Suspense>
    );
}
