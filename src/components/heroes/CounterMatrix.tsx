import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HEROES, HERO_MAP } from "@/data/heroes";
import { HeroAvatar, RolePill, TierBadge } from "@/components/heroes/HeroAvatar";
import { Hero } from "@/types/mlbb";

interface ResolvedCounter {
    hero: Hero;
    reason: string;
}

interface GroupedCounter {
    heroes: Hero[];
    reason: string;
}

function resolveCounters(hero: Hero, mode: "strong" | "weak"): GroupedCounter[] {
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

    const sourceList: ResolvedCounter[] =
        resolvedDirect.length > 0
            ? resolvedDirect.slice(0, 6)
            : HEROES.filter(
                  (other) =>
                      other.slug !== hero.slug &&
                      other.tags.some((tag) =>
                          (mode === "strong"
                              ? hero.strongAgainstTags
                              : hero.weakAgainstTags
                          ).includes(tag)
                      )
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

    // Group heroes that share the exact same verbatim official API reason to prevent duplicate paragraphs.
    const groups: GroupedCounter[] = [];
    for (const entry of sourceList) {
        const normalized = entry.reason.trim();
        const existing = groups.find((g) => g.reason.trim() === normalized);
        if (existing) {
            if (!existing.heroes.some((h) => h.slug === entry.hero.slug)) {
                existing.heroes.push(entry.hero);
            }
        } else {
            groups.push({ heroes: [entry.hero], reason: normalized });
        }
    }

    return groups.slice(0, 4);
}

function CounterColumn({
    title,
    tone,
    groups,
}: {
    title: string;
    tone: "positive" | "enemy";
    groups: GroupedCounter[];
}) {
    const headerCls =
        tone === "positive"
            ? "border-b border-white/8 bg-positive/[0.08] text-emerald-300"
            : "border-b border-white/8 bg-enemy/[0.08] text-rose-300";

    return (
        <div className="min-w-0">
            <div className={`px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-wider ${headerCls}`}>
                {title}
            </div>
            <div className="divide-y divide-white/[0.06]">
                {groups.map((group) => (
                    <div
                        key={group.heroes.map((h) => h.slug).join("-")}
                        className="p-3 space-y-2.5"
                    >
                        <div className="flex flex-wrap gap-2">
                            {group.heroes.map((target) => (
                                <Link
                                    key={target.slug}
                                    href={`/heroes/${target.slug}`}
                                    className="group inline-flex items-center gap-2 rounded-md border border-white/8 bg-surface-0 pr-2.5 p-1 transition-colors hover:border-role-gold/55"
                                >
                                    <HeroAvatar hero={target} size="xs" />
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-xs font-bold text-white group-hover:text-role-gold transition-colors whitespace-nowrap">
                                                {target.name}
                                            </span>
                                            <TierBadge tier={target.tier} size="xs" />
                                        </div>
                                        <div className="mt-0.5">
                                            <RolePill role={target.roles[0]} compact />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <p className="text-[11px] text-ink-secondary leading-relaxed">
                            {group.reason}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function CounterMatrix({ hero }: { hero: Hero }) {
    const strongAgainst = resolveCounters(hero, "strong");
    const weakAgainst = resolveCounters(hero, "weak");

    return (
        <section className="surface-panel overflow-hidden rounded-lg">
            <div className="surface-header flex items-center justify-between gap-2 px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                    <span
                        className="h-3.5 w-1 bg-enemy shrink-0"
                        aria-hidden="true"
                    />
                    <h2 className="font-display text-sm xs:text-base font-bold uppercase tracking-wider text-white truncate">
                        Matchup &amp; Counter
                    </h2>
                </div>

                <Link
                    href={`/draft?enemy=${hero.slug}`}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-role-gold hover:underline shrink-0"
                >
                    <span>Uji di Draft 5v5</span>
                    <ArrowUpRight className="h-3 w-3" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/8">
                <CounterColumn title="Kuat Melawan" tone="positive" groups={strongAgainst} />
                <CounterColumn title="Lemah Melawan" tone="enemy" groups={weakAgainst} />
            </div>
        </section>
    );
}
