import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HEROES, HERO_MAP } from "@/data/heroes";
import { HeroAvatar, RolePill, TierBadge } from "@/components/heroes/HeroAvatar";
import { Hero } from "@/types/mlbb";

interface ResolvedCounter {
    hero: Hero;
    reason: string;
}

function resolveCounters(hero: Hero, mode: "strong" | "weak"): ResolvedCounter[] {
    const directList =
        mode === "strong"
            ? hero.counters.strongAgainst
            : hero.counters.weakAgainst;

    const resolvedDirect: ResolvedCounter[] = directList
        .map((ref) => {
            const target = HERO_MAP[ref.heroSlug];
            if (!target) return null;
            return { hero: target, reason: ref.reason };
        })
        .filter((item): item is ResolvedCounter => Boolean(item));

    if (resolvedDirect.length > 0) return resolvedDirect.slice(0, 4);

    const targetTags =
        mode === "strong" ? hero.strongAgainstTags : hero.weakAgainstTags;

    return HEROES.filter(
        (other) =>
            other.slug !== hero.slug &&
            other.tags.some((tag) => targetTags.includes(tag))
    )
        .sort((a, b) => b.stats.winRate - a.stats.winRate)
        .slice(0, 3)
        .map((other) => ({
            hero: other,
            reason:
                mode === "strong"
                    ? `Unggul menghadapi karakter ${other.specialty[0] ?? other.classes[0]}.`
                    : `Waspadai tekanan ${other.specialty[0] ?? other.classes[0]} milik ${other.name}.`,
        }));
}

export function CounterMatrix({ hero }: { hero: Hero }) {
    const strongAgainst = resolveCounters(hero, "strong");
    const weakAgainst = resolveCounters(hero, "weak");

    return (
        <section className="surface-panel overflow-hidden rounded-lg">
            <div className="surface-header flex items-center justify-between gap-2 px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                    <span
                        className="h-3.5 w-1 rounded-full bg-rose-400 shrink-0"
                        aria-hidden="true"
                    />
                    <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white truncate">
                        Matchup &amp; Counter
                    </h2>
                </div>

                <Link
                    href="/draft"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-role-gold hover:underline shrink-0"
                >
                    <span>Uji di Draft 5v5</span>
                    <ArrowUpRight className="h-3 w-3" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/8">
                {/* Kuat Melawan */}
                <div className="min-w-0">
                    <div className="border-b border-white/8 bg-emerald-500/8 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                        Kuat Melawan
                    </div>
                    <div className="divide-y divide-white/5">
                        {strongAgainst.map(({ hero: target, reason }) => (
                            <Link
                                key={target.slug}
                                href={`/heroes/${target.slug}`}
                                className="group flex items-start gap-2.5 p-3 transition-colors hover:bg-white/4"
                            >
                                <HeroAvatar hero={target} size="sm" />
                                <div className="min-w-0 flex-1 space-y-0.5">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="truncate text-xs font-bold text-white group-hover:text-role-gold transition-colors">
                                            {target.name}
                                        </span>
                                        <TierBadge tier={target.tier} size="xs" />
                                        <RolePill role={target.roles[0]} compact />
                                    </div>
                                    <p className="text-[11px] text-[#9aa5b8] leading-snug">
                                        {reason}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Lemah Melawan */}
                <div className="min-w-0">
                    <div className="border-b border-white/8 bg-rose-500/8 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300">
                        Lemah Melawan
                    </div>
                    <div className="divide-y divide-white/5">
                        {weakAgainst.map(({ hero: target, reason }) => (
                            <Link
                                key={target.slug}
                                href={`/heroes/${target.slug}`}
                                className="group flex items-start gap-2.5 p-3 transition-colors hover:bg-white/4"
                            >
                                <HeroAvatar hero={target} size="sm" />
                                <div className="min-w-0 flex-1 space-y-0.5">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="truncate text-xs font-bold text-white group-hover:text-role-gold transition-colors">
                                            {target.name}
                                        </span>
                                        <TierBadge tier={target.tier} size="xs" />
                                        <RolePill role={target.roles[0]} compact />
                                    </div>
                                    <p className="text-[11px] text-[#9aa5b8] leading-snug">
                                        {reason}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
