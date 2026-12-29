import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createJiti } from "jiti";

const root = path.resolve(import.meta.dirname, "..");
const jiti = createJiti(import.meta.url, {
    alias: {
        "@": path.join(root, "src"),
    },
});

const { HEROES, HERO_MAP } = await jiti.import("../src/data/heroes.ts");
const { ITEMS, ITEM_MAP } = await jiti.import("../src/data/items.ts");
const { ITEM_COMPONENTS, ITEM_RECIPES } = await jiti.import("../src/data/item-recipes.ts");
const { EMBLEM_SETS, EMBLEM_TALENTS, BATTLE_SPELLS } = await jiti.import("../src/data/emblems.ts");
const {
    INDEXED_ITEM_MAP,
    hasDuplicateUniquePassive,
} = await jiti.import("../src/lib/semantic-analyzer.ts");
const {
    analyzeEnemyComposition,
    generateCounterBuildForDraft,
    hasSignificantHardCc,
    hasUnpurifiableCc,
    recommendDraftPicks,
    resolveBattleSpell,
    resolveRoamBlessing,
} = await jiti.import("../src/lib/draft-engine.ts");
const { mergeRankStatsByBracket, validateGmsRecords } = await jiti.import("../src/lib/live-meta-cache.ts");

const validEmblemNames = new Set(EMBLEM_SETS.map((e) => e.name));
const validTalentNames = new Set(EMBLEM_TALENTS.map((t) => t.name));
const validItemSlugs = new Set(ITEMS.map((i) => i.slug));

let passed = 0;
function check(name, fn) {
    fn();
    passed++;
    console.log(`PASS  ${name}`);
}

const getHero = (slug) => {
    const h = HERO_MAP[slug];
    assert.ok(h, `Hero ${slug} must exist`);
    return h;
};

check("Emblem T2 Jungler vs 2+ Tank picks Seasoned Hunter (NOT Wilderness Blessing)", () => {
    const jungleHero = HEROES.find(
        (h) => h.roles.includes("jungle") && h.emblem.talents[1] !== "Seasoned Hunter"
    ) ?? getHero("lancelot");
    const plan = generateCounterBuildForDraft(
        jungleHero,
        [getHero("tigreal"), getHero("fredrinn"), getHero("barats")],
        "jungle"
    );
    assert.equal(plan.recommendedEmblem.talents[1], "Seasoned Hunter");
    assert.equal(plan.battleSpell.spell, "Retribution");
    assert.match(plan.battleSpell.reason, /Bloody Retribution/i);
});

check("Emblem T3 EXP Concussive Blast swaps to Brave Smite (NOT Impure Rage)", () => {
    const concussiveHero = HEROES.find((h) =>
        h.emblem.talents.some((t) => /concussive/i.test(t))
    );
    assert.ok(concussiveHero, "Expected at least one hero with Concussive Blast");
    const plan = generateCounterBuildForDraft(
        concussiveHero,
        [getHero("yu-zhong"), getHero("tigreal")],
        "exp"
    );
    assert.equal(plan.recommendedEmblem.talents[2], "Brave Smite");
    assert.ok(
        plan.emblemTweaks.some((t) => /otomatis diganti ke Brave Smite/i.test(t)),
        `Expected synced Brave Smite tweak note, got: ${plan.emblemTweaks.join(" | ")}`
    );
});

check("Suppress/Frozen Moment heroes (Franco + Barats + Marcel) excluded from heavyCCCount and Purify; revamped Kaja is false", () => {
    assert.equal(hasUnpurifiableCc(getHero("franco")), true);
    assert.equal(hasUnpurifiableCc(getHero("barats")), true);
    assert.equal(hasUnpurifiableCc(getHero("marcel")), true);
    assert.equal(hasUnpurifiableCc(getHero("kaja")), false);
    assert.equal(hasUnpurifiableCc(getHero("jawhead")), false);
    assert.equal(hasUnpurifiableCc(getHero("tigreal")), false);

    const threat = analyzeEnemyComposition(["franco", "barats", "marcel"]);
    assert.equal(threat.suppressCount, 3);
    assert.equal(threat.heavyCCCount, 0);

    const claudeSpell = resolveBattleSpell({
        hero: getHero("claude"),
        role: "gold",
        enemyHeroes: [getHero("franco"), getHero("barats"), getHero("marcel")],
    });
    assert.notEqual(
        claudeSpell.spell,
        "Purify",
        "Suppress-only enemies must NOT trigger Purify recommendation"
    );
});

check("Heavy non-Suppress CC (Tigreal + Khufra + Atlas) yields identical Purify across API and UI", () => {
    const enemySlugs = ["tigreal", "khufra", "atlas"];
    const enemyHeroes = enemySlugs.map(getHero);
    const recs = recommendDraftPicks({ userRole: "gold", enemySlugs });
    for (const rec of recs.slice(0, 6)) {
        const plan = generateCounterBuildForDraft(rec.hero, enemyHeroes, "gold");
        assert.equal(
            rec.recommendedSpell,
            plan.battleSpell.spell,
            `Spell mismatch for ${rec.hero.slug}: recommend=${rec.recommendedSpell} vs plan=${plan.battleSpell.spell}`
        );
    }
    const miyaRec = recs.find((r) => r.hero.slug === "miya");
    if (miyaRec) {
        assert.equal(miyaRec.recommendedSpell, "Inspire");
    }
    const brunoRec = recs.find((r) => r.hero.slug === "bruno");
    if (brunoRec) {
        assert.equal(brunoRec.recommendedSpell, "Purify");
    }
    const ixiaRec = recs.find((r) => r.hero.slug === "ixia");
    if (ixiaRec) {
        assert.equal(ixiaRec.recommendedSpell, "Purify");
    }
});

check("Zero-CC team replaces default Purify with flexible alternative spell", () => {
    const purifyDefaultHero = HEROES.find(
        (h) => h.emblem.battleSpells[0] === "Purify" && h.roles.includes("gold")
    );
    assert.ok(purifyDefaultHero, "Expected at least one Gold hero defaulting to Purify");
    const enemies = ["miya", "layla", "hanabi"].map(getHero).filter((h) => !h.tags.includes("heavy-cc") && !hasUnpurifiableCc(h));
    if (enemies.length > 0) {
        const spell = resolveBattleSpell({
            hero: purifyDefaultHero,
            role: "gold",
            enemyHeroes: enemies,
        });
        assert.notEqual(spell.spell, "Purify", `Expected ${purifyDefaultHero.slug} to avoid wasted Purify vs zero CC`);
    }
});

check("5 Magic team swaps Warrior Boots to Tough Boots and eliminates dead Phys Def slots", () => {
    const tank = getHero("tigreal");
    const fiveMagic = ["kagura", "pharsa", "vexana", "nana", "harith"].map(getHero);
    const plan = generateCounterBuildForDraft(tank, fiveMagic, "roam");
    assert.equal(plan.itemSlugs[0], "tough-boots");
    assert.ok(
        plan.itemSlugs.some((s) => s === "valkyries-shield" || s === "radiant-armor"),
        `Expected Magic Defense item, got ${plan.itemSlugs.join(", ")}`
    );
});

check("5 Physical team swaps away dead Magic Def slots on Frontliner", () => {
    const tank = getHero("tigreal");
    const fivePhys = ["miya", "bruno", "hayabusa", "paquito", "brody"].map(getHero);
    const plan = generateCounterBuildForDraft(tank, fivePhys, "roam");
    assert.ok(
        !plan.itemSlugs.includes("valkyries-shield") && !plan.itemSlugs.includes("radiant-armor"),
        `Unexpected Magic Defense vs 5 Physical: ${plan.itemSlugs.join(", ")}`
    );
});

check("Unique passive groups detect Lifebane, Armor Buster, and Impulse", () => {
    assert.equal(hasDuplicateUniquePassive(["sea-halberd"], "dominance-ice"), true);
    assert.equal(hasDuplicateUniquePassive(["glowing-wand"], "sea-halberd"), true);
    assert.equal(hasDuplicateUniquePassive(["malefic-roar"], "malefic-gun"), true);
    assert.equal(hasDuplicateUniquePassive(["corrosion-scythe"], "feather-of-heaven"), true);
    assert.equal(hasDuplicateUniquePassive(["immortality"], "winter-crown"), false);
    assert.ok(INDEXED_ITEM_MAP["malefic-roar"].uniquePassiveGroups.has("armor buster"));
    assert.ok(INDEXED_ITEM_MAP["corrosion-scythe"].uniquePassiveGroups.has("impulse"));
});

check("All 134 heroes produce valid builds, emblems, talents, spells & zero duplicate unique passives vs healer+tank comp", () => {
    const testEnemies = ["estes", "tigreal", "fredrinn", "harith", "hayabusa"].map(getHero);
    for (const hero of HEROES) {
        const role = hero.roles[0];
        const plan = generateCounterBuildForDraft(hero, testEnemies, role);
        const minItems = hero.slug === "floryn" ? 5 : 6;
        assert.ok(plan.itemSlugs.length >= minItems, `${hero.slug} should have at least ${minItems} items (got ${plan.itemSlugs.length})`);
        for (const slug of plan.itemSlugs) {
            assert.ok(validItemSlugs.has(slug), `${hero.slug} invalid item slug: ${slug}`);
            assert.ok(ITEM_MAP[slug], `${hero.slug} missing ITEM_MAP entry: ${slug}`);
        }
        for (let i = 0; i < plan.itemSlugs.length; i++) {
            const others = plan.itemSlugs.filter((_, idx) => idx !== i);
            assert.equal(
                hasDuplicateUniquePassive(others, plan.itemSlugs[i]),
                false,
                `${hero.slug} duplicate unique passive with ${plan.itemSlugs[i]} in [${plan.itemSlugs.join(", ")}]`
            );
        }
        assert.ok(BATTLE_SPELLS[plan.battleSpell.spell], `${hero.slug} invalid spell: ${plan.battleSpell.spell}`);
        assert.ok(validEmblemNames.has(plan.recommendedEmblem.mainEmblem), `${hero.slug} invalid emblem: ${plan.recommendedEmblem.mainEmblem}`);
        assert.equal(plan.recommendedEmblem.talents.length, 3, `${hero.slug} must have 3 talents`);
        for (const talent of plan.recommendedEmblem.talents) {
            assert.ok(validTalentNames.has(talent), `${hero.slug} invalid talent: ${talent}`);
        }
    }
});

check("mergeRankStatsByBracket preserves failed brackets instead of wiping them", () => {
    const base = {
        harith: {
            epic: { winRate: 51.0, pickRate: 1.0, banRate: 5.0 },
            glory: { winRate: 52.0, pickRate: 0.4, banRate: 0.2 },
        },
    };
    const incoming = {
        harith: {
            glory: { winRate: 53.5, pickRate: 0.6, banRate: 0.8 },
        },
    };
    const merged = mergeRankStatsByBracket(base, incoming, new Set(["glory"]));
    assert.deepEqual(merged.harith.epic, base.harith.epic);
    assert.deepEqual(merged.harith.glory, incoming.harith.glory);
});

check("recommendDraftPicks & generateCounterBuildForDraft produce identical spells across mixed comps", () => {
    const scenarios = [
        { role: "gold", enemies: ["estes", "tigreal", "fredrinn"] },
        { role: "jungle", enemies: ["ling", "fanny", "tigreal"] },
        { role: "roam", enemies: ["miya", "bruno", "hayabusa"] },
        { role: "mid", enemies: ["khufra", "franco", "harith"] },
        { role: "exp", enemies: ["yu-zhong", "uranus", "atlas"] },
    ];
    for (const sc of scenarios) {
        const recs = recommendDraftPicks({ userRole: sc.role, enemySlugs: sc.enemies });
        const enemyHeroes = sc.enemies.map(getHero);
        for (const rec of recs.slice(0, 8)) {
            const plan = generateCounterBuildForDraft(rec.hero, enemyHeroes, sc.role);
            assert.equal(
                rec.recommendedSpell,
                plan.battleSpell.spell,
                `Mismatch role=${sc.role} hero=${rec.hero.slug}: api=${rec.recommendedSpell} ui=${plan.battleSpell.spell}`
            );
        }
    }
});

check("DPS Fighter Carry (Aulus/Freya) in Jungle picks Sea Halberd when team has Tank frontline", () => {
    const enemies = ["tigreal", "fredrinn", "barats"].map(getHero);
    const alliesWithTank = ["atlas", "vexana"].map(getHero);
    const aulusPlan = generateCounterBuildForDraft(getHero("aulus"), enemies, "jungle", alliesWithTank);
    assert.ok(
        aulusPlan.itemSlugs.includes("sea-halberd"),
        `Expected Aulus Jungle with Tank ally to pick sea-halberd, got ${aulusPlan.itemSlugs.join(", ")}`
    );
    assert.ok(!aulusPlan.itemSlugs.includes("dominance-ice"));

    // True frontline Fighter (Yu Zhong in EXP) still gets Dominance Ice
    const yzPlan = generateCounterBuildForDraft(getHero("yu-zhong"), enemies, "exp", alliesWithTank);
    assert.ok(
        yzPlan.itemSlugs.includes("dominance-ice"),
        `Expected Yu Zhong EXP to pick dominance-ice, got ${yzPlan.itemSlugs.join(", ")}`
    );
});

check("validateGmsRecords flags schema drift and rejects out-of-range rates", () => {
    const badSchema = validateGmsRecords({ data: {} }, "glory");
    assert.equal(badSchema.entries.length, 0);
    assert.ok(badSchema.warnings.length > 0);

    const outOfRange = validateGmsRecords(
        {
            data: {
                records: [
                    { data: { main_heroid: 1, main_hero_win_rate: 150, main_hero_appearance_rate: 1, main_hero_ban_rate: 1 } },
                    { data: { main_heroid: 1, main_hero_win_rate: 0.52, main_hero_appearance_rate: 0.02, main_hero_ban_rate: 0.1 } },
                ],
            },
        },
        "epic"
    );
    assert.equal(outOfRange.entries.length, 1);
    assert.equal(outOfRange.entries[0][1].winRate, 52);
    assert.ok(outOfRange.warnings.some((w) => /only 1 valid hero/i.test(w)));
});

check("Zero-CC 0-Magic comp (Miya/Bruno/Hayabusa/Ling/Argus) yields 0 Purify & 0 Tough Boots across all 134 heroes", () => {
    const slugs = ["miya", "bruno", "hayabusa", "ling", "argus"];
    const enemies = slugs.map(getHero);
    const threat = analyzeEnemyComposition(slugs);
    assert.equal(threat.magicCount, 0);
    assert.equal(threat.heavyCCCount, 0);
    for (const s of slugs) {
        assert.equal(hasSignificantHardCc(getHero(s)), false, `${s} must not count as significant heavy CC`);
    }
    for (const hero of HEROES) {
        const plan = generateCounterBuildForDraft(hero, enemies, hero.roles[0]);
        assert.notEqual(plan.battleSpell.spell, "Purify", `${hero.slug} wrongly got Purify vs zero-CC`);
        assert.notEqual(plan.itemSlugs[0], "tough-boots", `${hero.slug} wrongly got Tough Boots vs 0-Magic 0-CC`);
    }
    const tigrealPlan = generateCounterBuildForDraft(getHero("tigreal"), enemies, "roam");
    assert.equal(tigrealPlan.itemSlugs[0], "warrior-boots");
});

check("Non-frontline carries keep base boots vs moderate CC & mixed damage (1 Magic, 1 Heavy CC)", () => {
    const enemies = ["tigreal", "bruno", "hayabusa", "pharsa", "yu-zhong"].map(getHero);
    for (const slug of ["pharsa", "dori", "fanny", "ling", "floryn", "angela"]) {
        const h = getHero(slug);
        const plan = generateCounterBuildForDraft(h, enemies, h.roles[0]);
        assert.equal(
            plan.itemSlugs[0],
            h.builds[0].itemSlugs[0],
            `${slug} base boots (${h.builds[0].itemSlugs[0]}) should not be overwritten vs moderate CC, got ${plan.itemSlugs[0]}`
        );
    }
});

check("Roam Blessings recommend Favor, Conceal, Dire Hit, and Encourage accurately", () => {
    assert.equal(resolveRoamBlessing({ hero: getHero("estes"), role: "roam" })?.blessing, "Favor");
    assert.equal(resolveRoamBlessing({ hero: getHero("angela"), role: "roam" })?.blessing, "Favor");
    assert.equal(resolveRoamBlessing({ hero: getHero("tigreal"), role: "roam" })?.blessing, "Conceal");
    assert.equal(resolveRoamBlessing({ hero: getHero("natalia"), role: "roam" })?.blessing, "Dire Hit");
    const burstEnemies = ["pharsa", "kagura", "hayabusa", "ling", "harith"].map(getHero);
    assert.equal(
        resolveRoamBlessing({ hero: getHero("belerick"), role: "roam", enemyHeroes: burstEnemies })?.blessing,
        "Encourage"
    );
    assert.equal(resolveRoamBlessing({ hero: getHero("claude"), role: "gold" }), null);
});

check("Draft recommendation scores are calibrated (no flat 99 saturation)", () => {
    const topGold = recommendDraftPicks({ userRole: "gold", enemySlugs: ["tigreal", "fredrinn", "barats"] }).slice(0, 6);
    assert.ok(topGold.every((r) => r.score <= 97), `Expected scores <= 97, got ${topGold.map((r) => r.score).join(",")}`);
    assert.ok(new Set(topGold.map((r) => r.score)).size >= 2, `Expected score differentiation in top 6 Gold picks, got ${topGold.map((r) => `${r.hero.slug}:${r.score}`).join(",")}`);
});

check("All 54 item recipes & 35 components satisfy exact gold invariant and have valid icons", () => {
    for (const item of ITEMS) {
        const recipe = ITEM_RECIPES[item.slug];
        assert.ok(recipe, `Missing recipe for item ${item.slug}`);
        assert.ok(recipe.recipe.length > 0, `Empty recipe for item ${item.slug}`);
        const sum = recipe.recipe.reduce((acc, slug) => {
            const comp = ITEM_COMPONENTS[slug];
            assert.ok(comp, `Unknown component ${slug} in ${item.slug}`);
            return acc + comp.price;
        }, 0);
        assert.equal(
            sum + recipe.upgradePrice,
            item.price,
            `Gold mismatch on ${item.slug}: ${sum} + ${recipe.upgradePrice} !== ${item.price}`
        );
    }
    for (const comp of Object.values(ITEM_COMPONENTS)) {
        assert.ok(comp.image, `Missing image path on component ${comp.slug}`);
        const diskPath = path.join(root, "public", comp.image.replace(/^\//, ""));
        assert.ok(fs.existsSync(diskPath), `Missing component icon on disk: ${diskPath}`);
        if (comp.recipe.length > 0) {
            const sum = comp.recipe.reduce((acc, childSlug) => {
                const child = ITEM_COMPONENTS[childSlug];
                assert.ok(child, `Unknown child component ${childSlug} in ${comp.slug}`);
                return acc + child.price;
            }, 0);
            assert.equal(
                sum + comp.upgradePrice,
                comp.price,
                `Gold mismatch on component ${comp.slug}: ${sum} + ${comp.upgradePrice} !== ${comp.price}`
            );
        }
    }
});

check("All 134 hero default builds respect item CDR cap (<=40%, or <=45% with Enchanted Talisman)", () => {
    for (const hero of HEROES) {
        for (const build of hero.builds) {
            const hasTalisman = build.itemSlugs.includes("enchanted-talisman");
            const cap = hasTalisman ? 45 : 40;
            const totalCdr = build.itemSlugs.reduce(
                (acc, slug) => acc + (ITEM_MAP[slug]?.statTotals?.cdr ?? 0),
                0
            );
            assert.ok(
                totalCdr <= cap,
                `${hero.slug} (${build.label}) overflows CDR cap: ${totalCdr}% > ${cap}%`
            );
        }
    }
    assert.equal(getHero("alpha").builds[0].itemSlugs.includes("immortality"), true);
    assert.equal(getHero("diggie").builds[0].itemSlugs[0], "tough-boots");
    assert.equal(getHero("diggie").emblem.talents[0], "Agility");
});

console.log(`\nALL ${passed} DRAFT & CACHE ASSERTIONS PASSED (${HEROES.length} heroes checked).`);
