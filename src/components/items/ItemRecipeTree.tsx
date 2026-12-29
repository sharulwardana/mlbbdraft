"use client";

import { CornerDownRight } from "lucide-react";
import { ITEM_COMPONENTS, getItemRecipe } from "@/data/item-recipes";
import { ItemIcon } from "@/components/items/ItemIcon";
import { GoldPrice } from "@/components/icons/GoldCoinIcon";
import { cn } from "@/lib/utils";
import type { Item, ItemComponent } from "@/types/mlbb";

interface GroupedComponent {
    component: ItemComponent;
    count: number;
}

function groupComponents(slugs: string[]): GroupedComponent[] {
    const map = new Map<string, GroupedComponent>();
    for (const slug of slugs) {
        const comp = ITEM_COMPONENTS[slug];
        if (!comp) continue;
        const existing = map.get(slug);
        if (existing) {
            existing.count += 1;
        } else {
            map.set(slug, { component: comp, count: 1 });
        }
    }
    return [...map.values()];
}

export function ItemRecipeTree({
    itemSlug,
    category = "attack",
    compact = false,
}: {
    itemSlug: string;
    category?: Item["category"];
    compact?: boolean;
}) {
    const recipe = getItemRecipe(itemSlug);
    if (!recipe || recipe.recipe.length === 0) return null;

    const groups = groupComponents(recipe.recipe);
    if (groups.length === 0) return null;

    return (
        <div
            className={cn(
                "space-y-2 border-t border-white/8 pt-2.5",
                compact && "pt-2"
            )}
        >
            <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    Resep Komponen
                </p>
                {recipe.upgradePrice > 0 && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-secondary tabular-nums">
                        <span>Biaya gabung</span>
                        <GoldPrice
                            amount={recipe.upgradePrice}
                            localeFormat
                            iconClassName="h-2.5 w-2.5"
                            className="font-bold text-role-gold"
                        />
                    </span>
                )}
            </div>

            <div className={cn("grid gap-1.5", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
                {groups.map(({ component, count }) => {
                    const subGroups = groupComponents(component.recipe);

                    return (
                        <div
                            key={component.slug}
                            className="min-w-0 rounded-md border border-white/8 bg-surface-0 px-2.5 py-2 space-y-1.5"
                        >
                            <div className="flex items-center justify-between gap-2 min-w-0">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="relative shrink-0">
                                        <ItemIcon
                                            name={component.name}
                                            image={component.image}
                                            category={category}
                                            size="xs"
                                        />
                                        {count > 1 && (
                                            <span className="absolute -right-1 -top-1 rounded-sm bg-role-gold px-1 py-px font-mono text-[8.5px] font-bold leading-none text-[#090a0d] tabular-nums">
                                                ×{count}
                                            </span>
                                        )}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate text-[11px] font-semibold text-white leading-tight">
                                            {component.name}
                                        </p>
                                        {component.bonus && (
                                            <p className="truncate text-[10px] text-ink-muted leading-tight">
                                                {component.bonus}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <GoldPrice
                                    amount={component.price}
                                    suffix=""
                                    iconClassName="h-2.5 w-2.5"
                                    className="font-mono text-[10px] font-semibold text-role-gold shrink-0 tabular-nums"
                                />
                            </div>

                            {subGroups.length > 0 && (
                                <div className="flex flex-wrap items-center gap-1.5 border-t border-white/6 pt-1.5 text-[10px] text-ink-secondary">
                                    <CornerDownRight
                                        className="h-3 w-3 shrink-0 text-ink-muted"
                                        aria-hidden="true"
                                    />
                                    {subGroups.map((sub) => (
                                        <span
                                            key={sub.component.slug}
                                            className="inline-flex items-center gap-1 rounded-sm bg-surface-1 px-1.5 py-0.5 font-mono text-[9.5px] tabular-nums"
                                        >
                                            {sub.component.image && (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={sub.component.image}
                                                    alt={sub.component.name}
                                                    loading="lazy"
                                                    className="h-3.5 w-3.5 rounded-xs object-cover"
                                                />
                                            )}
                                            <span className="text-ink-primary">
                                                {sub.component.name}
                                                {sub.count > 1 ? ` ×${sub.count}` : ""}
                                            </span>
                                            <span className="text-ink-muted">
                                                {sub.component.price}G
                                            </span>
                                        </span>
                                    ))}
                                    {component.upgradePrice > 0 && (
                                        <span className="font-mono text-[9.5px] text-ink-muted tabular-nums">
                                            +{component.upgradePrice}G
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
